// Servidor da "foto do prato" do Pote (Cloudflare Worker).
// Recebe a foto do prato inteiro, pede ao Gemma 4 (Workers AI) a lista de alimentos com gramas, calorias e macros
// e devolve só essa lista. A foto não é guardada: o Worker não grava a imagem em lugar nenhum.
// Limite por aparelho e por dia, conforme o plano: Básico 1, Pro e Solidário 3.
// O plano que o app informa só vale com PLANO_DO_APP=sim, para testes. Sem isso, todos têm o limite do Básico,
// até o plano vir do servidor de assinaturas.

export const MODELO = "@cf/google/gemma-4-26b-a4b-it";
export const LIMITE = { basico: 1, pro: 3, solidario: 3 };
export const LIMITE_ROTULO = 10;        // rótulos por aparelho e por dia, em qualquer plano; não gastam as fotos do prato
const TOTAL_DIA_PADRAO = 350;          // teto do dia para todos os aparelhos juntos, para caber nos 10.000 neurons grátis
const MAX_BYTES = 2_000_000;            // a foto chega reduzida (cerca de 768 px), bem abaixo disso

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

const PEDIDO_ROTULO = `Você lê tabelas nutricionais de embalagens brasileiras.
Na foto, ache a tabela de informação nutricional e copie os valores da coluna da PORÇÃO (não a de 100 g e não o %VD):
- porcao: tamanho da porção, número (ex.: 30);
- unidade: "g" ou "mL";
- kcal: valor energético da porção, em kcal (não em kJ);
- carb, prot, gord: carboidratos, proteínas e gorduras totais da porção, em gramas, com até 1 casa decimal;
- nome: nome do produto se aparecer na foto, senão texto vazio.
Se não houver tabela nutricional legível, responda rotulo=false.
Responda só com JSON.`;

const ESQUEMA_ROTULO = {
  type: "object",
  properties: {
    rotulo: { type: "boolean" }, nome: { type: "string" }, porcao: { type: "number" }, unidade: { type: "string", enum: ["g", "mL"] },
    kcal: { type: "number" }, carb: { type: "number" }, prot: { type: "number" }, gord: { type: "number" }
  },
  required: ["rotulo", "porcao", "unidade", "kcal", "carb", "prot", "gord"]
};

/* lê a tabela devolvida pelo modelo; valores fora do razoável viram "não leu" */
export function lerRotulo(texto) {
  if (typeof texto !== "string") throw new Error("sem texto");
  const limpo = texto.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const ini = limpo.indexOf("{"), fim = limpo.lastIndexOf("}");
  const o = JSON.parse(ini >= 0 && fim > ini ? limpo.slice(ini, fim + 1) : limpo);
  const num = (v, max) => { const n = Number(String(v ?? "").replace(",", ".")); return Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n * 10) / 10 : null; };
  const r = { nome: typeof o.nome === "string" ? o.nome.trim().slice(0, 40) : "", porcao: num(o.porcao, 2000), unidade: /^ml$/i.test(o.unidade) ? "mL" : "g",
    kcal: num(o.kcal, 3000), carb: num(o.carb, 500), prot: num(o.prot, 500), gord: num(o.gord, 500) };
  const ok = o.rotulo !== false && r.porcao > 0 && [r.kcal, r.carb, r.prot, r.gord].every(v => v !== null);
  return ok ? { rotulo: true, ...r } : { rotulo: false };
}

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
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

const json = (corpo, status, h) => new Response(JSON.stringify(corpo), { status, headers: { ...h, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

const OFF = "https://world.openfoodfacts.org/api/v3/product/";
const CAMPOS_OFF = [
  "code", "product_name_pt", "product_name", "brands", "quantity", "product_quantity_unit",
  "nutrition_data_per", "nutriments"
].join(",");
function gtinValido(codigo) {
  if (!/^(?:\d{8}|\d{12,14})$/.test(codigo)) return false;
  const soma = [...codigo.slice(0, -1)].reverse()
    .reduce((total, digito, i) => total + Number(digito) * (i % 2 ? 1 : 3), 0);
  return (10 - soma % 10) % 10 === Number(codigo.at(-1));
}
async function consultarAlimento(codigo, h) {
  if (!gtinValido(codigo)) return json({ erro: "codigo" }, 400, h);
  const url = new URL(codigo, OFF);
  url.searchParams.set("fields", CAMPOS_OFF);
  try {
    const resp = await fetch(url, {
      headers: { "User-Agent": "Pote/0.1 (https://github.com/Dids-fl/app)" },
      signal: AbortSignal.timeout(8000)
    });
    if (resp.status === 404) return json({ erro: "nao_encontrado" }, 404, h);
    if (resp.status === 429) return json({ erro: "limite" }, 429, h);
    if (!resp.ok) return json({ erro: "consulta" }, 502, h);
    const { product: p } = await resp.json();
    if (!p || typeof p.code !== "string" || p.code.padStart(14, "0") !== codigo.padStart(14, "0")) {
      return json({ erro: "nao_encontrado" }, 404, h);
    }
    const curto = v => typeof v === "string" ? v.trim().slice(0, 120) : "";
    const nome = curto(p.product_name_pt) || curto(p.product_name);
    if (!nome) return json({ erro: "nao_encontrado" }, 404, h);
    const rotulo = curto(p.quantity);
    const medida = (curto(p.product_quantity_unit) || rotulo.match(/\b(kg|g|ml|cl|l)\b/i)?.[1] || "").toLowerCase();
    const unidade = p.nutrition_data_per === "100ml" || ["ml", "cl", "l"].includes(medida) ? "mL"
      : ["g", "kg"].includes(medida) ? "g" : null;
    const nutriente = chave => {
      const valor = p.nutriments?.[chave];
      return Number.isFinite(valor) && valor >= 0 ? valor : null;
    };
    return json({ produto: { codigo, nome, marca: curto(p.brands), embalagem: rotulo, unidade,
      kcal: nutriente("energy-kcal_100g"), carb: nutriente("carbohydrates_100g"),
      prot: nutriente("proteins_100g"), gord: nutriente("fat_100g")
    } }, 200, h);
  } catch {
    return json({ erro: "consulta" }, 502, h);
  }
}

/* A vaga é reservada antes de chamar a IA, numa instrução só do banco: dois envios juntos não passam do limite.
   Se a IA falhar, a vaga volta. */
const soma = (env, chave, dia, max) => env.DB.prepare("INSERT INTO usos (chave, dia, n) VALUES (?, ?, 1) ON CONFLICT(chave) DO UPDATE SET n = n + 1 WHERE n < ? RETURNING n").bind(chave, dia, max).first();
const tira = (env, chave) => env.DB.prepare("UPDATE usos SET n = n - 1 WHERE chave = ? AND n > 0").bind(chave).run();
async function reserva(env, chave, dia, lim, h) {
  const total = `${dia}:total`, meu = await soma(env, chave, dia, lim);
  if (!meu) return { erro: json({ erro: "limite", limite: lim, restantes: 0 }, 429, h) };
  const geral = await soma(env, total, dia, Number(env.TOTAL_DIA) || TOTAL_DIA_PADRAO);
  if (!geral) { await tira(env, chave); return { erro: json({ erro: "cheio" }, 503, h) }; }
  if (geral.n === 1) await env.DB.prepare("DELETE FROM usos WHERE dia < ?").bind(dia).run();   // a contagem dos dias anteriores sai
  return { restantes: lim - meu.n, devolve: async () => { await tira(env, chave); await tira(env, total); } };
}

/* foto do rótulo: limite próprio por aparelho, mas entra no teto do dia de todos (custa o mesmo para o modelo) */
async function lerFotoRotulo(img, aparelho, env, h) {
  const dia = diaBrasil(), vaga = await reserva(env, `${dia}:${aparelho}:rotulo`, dia, LIMITE_ROTULO, h);
  if (vaga.erro) return vaga.erro;
  let resp;
  try {
    resp = await env.AI.run(MODELO, {
      messages: [
        { role: "system", content: PEDIDO_ROTULO },
        { role: "user", content: [{ type: "text", text: "Quais são os valores desta tabela nutricional, por porção?" }, { type: "image_url", image_url: { url: img } }] }
      ],
      response_format: { type: "json_schema", json_schema: { name: "rotulo", schema: ESQUEMA_ROTULO } },
      chat_template_kwargs: { enable_thinking: false },
      max_completion_tokens: 300,
      temperature: 0.1
    });
  } catch (e) {
    await vaga.devolve();
    if (String(e && e.message).includes("3036")) return json({ erro: "cheio" }, 503, h);
    return json({ erro: "modelo" }, 502, h);
  }
  let res;
  try { res = lerRotulo(resp && resp.choices && resp.choices[0] && resp.choices[0].message && resp.choices[0].message.content); }
  catch { await vaga.devolve(); return json({ erro: "modelo" }, 502, h); }
  return json({ ...res, limite: LIMITE_ROTULO, restantes: vaga.restantes }, 200, h);
}

export default {
  async fetch(req, env) {
    if (req.method === "GET" && new URL(req.url).pathname === "/up") return new Response("ok", { headers: { "Cache-Control": "no-store" } });
    const h = cors(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const origem = req.headers.get("Origin") || "";
    if (env.ORIGENS && !env.ORIGENS.split(",").map(s => s.trim()).includes(origem)) return json({ erro: "origem" }, 403, h);
    const url = new URL(req.url);
    if (req.method === "GET" && url.pathname === "/alimento") return consultarAlimento(url.searchParams.get("codigo") || "", h);
    if (req.method !== "POST") return json({ erro: "metodo" }, 405, h);
    if (Number(req.headers.get("Content-Length") || 0) > MAX_BYTES) return json({ erro: "grande" }, 413, h);

    let corpo;
    try { corpo = await req.json(); } catch { return json({ erro: "invalido" }, 400, h); }
    const img = corpo && corpo.img, aparelho = corpo && corpo.aparelho;
    if (typeof img !== "string" || !/^data:image\/(jpeg|png|webp);base64,/.test(img) || img.length > MAX_BYTES) return json({ erro: "invalido" }, 400, h);
    if (typeof aparelho !== "string" || !/^[\w-]{8,64}$/.test(aparelho)) return json({ erro: "invalido" }, 400, h);
    if (url.pathname === "/rotulo") return lerFotoRotulo(img, aparelho, env, h);
    const plano = env.PLANO_DO_APP === "sim" && Object.hasOwn(LIMITE, corpo.plano) ? corpo.plano : "basico", lim = LIMITE[plano];

    const dia = diaBrasil(), vaga = await reserva(env, `${dia}:${aparelho}`, dia, lim, h);
    if (vaga.erro) return vaga.erro;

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
      await vaga.devolve();   // só conta a foto que deu certo
      // 3036: acabaram os 10.000 neurons grátis do dia
      if (String(e && e.message).includes("3036")) return json({ erro: "cheio" }, 503, h);
      return json({ erro: "modelo" }, 502, h);
    }

    let res;
    try { res = lerItens(resp && resp.choices && resp.choices[0] && resp.choices[0].message && resp.choices[0].message.content); }
    catch { await vaga.devolve(); return json({ erro: "modelo" }, 502, h); }
    return json({ ...res, limite: lim, restantes: vaga.restantes }, 200, h);
  }
};
