// Servidor da "foto do prato" do Pote (Cloudflare Worker).
// Recebe a foto do prato inteiro, pede ao Gemma 4 (Workers AI) a lista de alimentos com gramas, calorias e macros
// e devolve só essa lista. A foto não é guardada: o Worker não grava a imagem em lugar nenhum.
// Limite por aparelho e por dia, conforme o plano: Básico 1, Pro e Solidário 3.
// No protótipo o plano vem do app e não é conferido; com contas de verdade, o plano deve vir do servidor de assinaturas.

export const MODELO = "@cf/google/gemma-4-26b-a4b-it";
export const LIMITE = { basico: 1, pro: 3, solidario: 3 };
const TOTAL_DIA_PADRAO = 350;          // teto do dia para todos os aparelhos juntos, para caber nos 10.000 neurons grátis
const MAX_BYTES = 2_000_000;            // a foto chega reduzida (cerca de 768 px), bem abaixo disso
const DOIS_DIAS = 2 * 24 * 60 * 60;     // a contagem de cada dia some sozinha depois de 2 dias

const PEDIDO = `Você analisa fotos de refeições para um app de treino no Brasil.
Liste cada alimento visível no prato, com:
- nome: curto, em português do Brasil (ex.: "arroz branco", "feijão carioca", "frango grelhado");
- gramas: quantidade estimada na foto, número inteiro;
- kcal: calorias estimadas para essa quantidade, número inteiro;
- carb, prot, gord: gramas de carboidrato, proteína e gordura nessa quantidade, números inteiros.
Use porções e preparos comuns no Brasil. Junte molhos e temperos ao alimento quando não der para separar.
Se a foto não mostrar comida, responda comida=false e itens vazio.
Responda só com JSON.`;

const ESQUEMA = {
  type: "object",
  properties: {
    comida: { type: "boolean" },
    itens: {
      type: "array",
      items: {
        type: "object",
        properties: { nome: { type: "string" }, gramas: { type: "integer" }, kcal: { type: "integer" }, carb: { type: "integer" }, prot: { type: "integer" }, gord: { type: "integer" } },
        required: ["nome", "gramas", "kcal", "carb", "prot", "gord"]
      }
    }
  },
  required: ["comida", "itens"]
};

/* data de hoje no Brasil (o limite vira à meia-noite de Brasília, não às 21h) */
export function diaBrasil(agora = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(agora);
}

/* lê o JSON da resposta do modelo, mesmo se vier dentro de ```json ... ``` */
export function lerItens(texto) {
  if (typeof texto !== "string") throw new Error("sem texto");
  const limpo = texto.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const ini = limpo.indexOf("{"), fim = limpo.lastIndexOf("}");
  const o = JSON.parse(ini >= 0 && fim > ini ? limpo.slice(ini, fim + 1) : limpo);
  const num = (v, max) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));
  const itens = (Array.isArray(o.itens) ? o.itens : [])
    .filter(x => x && typeof x.nome === "string" && x.nome.trim())
    .slice(0, 12)
    .map(x => ({ nome: x.nome.trim().slice(0, 40), gramas: num(x.gramas, 2000), kcal: num(x.kcal, 5000), carb: num(x.carb, 1000), prot: num(x.prot, 1000), gord: num(x.gord, 1000) }))
    .filter(x => x.gramas > 0);
  return { comida: o.comida !== false && itens.length > 0, itens };
}

function cors(req, env) {
  const origem = req.headers.get("Origin") || "";
  const ok = (env.ORIGENS || "").split(",").map(s => s.trim()).filter(Boolean);
  return {
    "Access-Control-Allow-Origin": ok.includes(origem) ? origem : ok[0] || "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

const json = (corpo, status, h) => new Response(JSON.stringify(corpo), { status, headers: { ...h, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export default {
  async fetch(req, env) {
    const h = cors(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if (req.method !== "POST") return json({ erro: "metodo" }, 405, h);
    const origem = req.headers.get("Origin") || "";
    if (env.ORIGENS && !env.ORIGENS.split(",").map(s => s.trim()).includes(origem)) return json({ erro: "origem" }, 403, h);
    if (Number(req.headers.get("Content-Length") || 0) > MAX_BYTES) return json({ erro: "grande" }, 413, h);

    let corpo;
    try { corpo = await req.json(); } catch { return json({ erro: "invalido" }, 400, h); }
    const img = corpo && corpo.img, aparelho = corpo && corpo.aparelho;
    if (typeof img !== "string" || !/^data:image\/(jpeg|png|webp);base64,/.test(img) || img.length > MAX_BYTES) return json({ erro: "invalido" }, 400, h);
    if (typeof aparelho !== "string" || !/^[\w-]{8,64}$/.test(aparelho)) return json({ erro: "invalido" }, 400, h);
    const plano = Object.hasOwn(LIMITE, corpo.plano) ? corpo.plano : "basico", lim = LIMITE[plano];

    const dia = diaBrasil(), chave = `${dia}:${aparelho}`, chaveTotal = `${dia}:total`;
    const usadas = Number(await env.LIMITES.get(chave)) || 0, total = Number(await env.LIMITES.get(chaveTotal)) || 0;
    if (usadas >= lim) return json({ erro: "limite", limite: lim, restantes: 0 }, 429, h);
    if (total >= (Number(env.TOTAL_DIA) || TOTAL_DIA_PADRAO)) return json({ erro: "cheio" }, 503, h);

    let resp;
    try {
      resp = await env.AI.run(MODELO, {
        messages: [
          { role: "system", content: PEDIDO },
          { role: "user", content: [{ type: "text", text: "Quais alimentos há neste prato?" }, { type: "image_url", image_url: { url: img } }] }
        ],
        response_format: { type: "json_schema", json_schema: { name: "prato", schema: ESQUEMA } },
        chat_template_kwargs: { enable_thinking: false },
        max_completion_tokens: 600,
        temperature: 0.2
      });
    } catch (e) {
      // 3036: acabaram os 10.000 neurons grátis do dia
      if (String(e && e.message).includes("3036")) return json({ erro: "cheio" }, 503, h);
      return json({ erro: "modelo" }, 502, h);
    }

    let res;
    try { res = lerItens(resp && resp.choices && resp.choices[0] && resp.choices[0].message && resp.choices[0].message.content); }
    catch { return json({ erro: "modelo" }, 502, h); }

    // só conta a foto quando deu certo
    await env.LIMITES.put(chave, String(usadas + 1), { expirationTtl: DOIS_DIAS });
    await env.LIMITES.put(chaveTotal, String(total + 1), { expirationTtl: DOIS_DIAS });
    return json({ ...res, limite: lim, restantes: lim - usadas - 1 }, 200, h);
  }
};
