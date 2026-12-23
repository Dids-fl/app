// Servidor da cópia na nuvem do Pote (Cloudflare Worker + D1).
// Guarda um pacote já criptografado no aparelho. O servidor não recebe o código da pessoa nem a chave,
// então não consegue ler treinos, refeições, trajetos ou dados de saúde.
//   id: identifica a cópia; prova: mostra que quem pede tem o código. Os dois são derivados do código no aparelho.
//   versao: sobe a cada gravação. Quem grava diz de qual versão partiu; se outro aparelho gravou antes, recebe 409.

export const MAX_DADOS = 1_500_000;      // a linha do D1 aceita até 2 MB
const NOVAS_DIA_PADRAO = 500;            // teto de cópias novas por dia, contra abuso
const ID = /^[0-9a-f]{32}$/, PROVA = /^[0-9a-f]{64}$/, DADOS = /^1\.[01]\.[A-Za-z0-9+/]+=*$/;

const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const resumo = async t => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));

function cors(req, env) {
  const origem = req.headers.get("Origin") || "", ok = (env.ORIGENS || "").split(",").map(s => s.trim()).filter(Boolean);
  return { permitida: ok.includes(origem), h: { "Access-Control-Allow-Origin": ok.includes(origem) ? origem : ok[0] || "null", "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400", "Vary": "Origin" } };
}

async function guardar(c, env, json) {
  if (!Number.isSafeInteger(c.base) || c.base < 0) return json({ erro: "invalido" }, 400);
  if (typeof c.dados !== "string") return json({ erro: "invalido" }, 400);
  if (c.dados.length > MAX_DADOS) return json({ erro: "grande" }, 413);
  if (!DADOS.test(c.dados)) return json({ erro: "invalido" }, 400);
  const prova = await resumo(c.prova), agora = Date.now();
  // uma instrução só: se duas gravações chegarem juntas, apenas uma parte da versão certa
  const nova = await env.DB.prepare("UPDATE copias SET dados = ?, versao = versao + 1, em = ? WHERE id = ? AND prova = ? AND versao = ? RETURNING versao")
    .bind(c.dados, agora, c.id, prova, c.base).first();
  if (nova) return json({ versao: nova.versao, em: agora }, 200);
  const ha = await env.DB.prepare("SELECT prova, versao, em FROM copias WHERE id = ?").bind(c.id).first();
  if (ha) return ha.prova === prova ? json({ erro: "conflito", versao: ha.versao, em: ha.em }, 409) : json({ erro: "codigo" }, 403);
  if (c.base !== 0) return json({ erro: "nao_encontrada" }, 404);
  const dia = new Date(agora).toISOString().slice(0, 10);
  const { n } = await env.DB.prepare("INSERT INTO novas (dia, n) VALUES (?, 1) ON CONFLICT(dia) DO UPDATE SET n = n + 1 RETURNING n").bind(dia).first();
  if (n > (Number(env.NOVAS_DIA) || NOVAS_DIA_PADRAO)) return json({ erro: "cheio" }, 503);
  const criada = await env.DB.prepare("INSERT INTO copias (id, prova, versao, dados, em) VALUES (?, ?, 1, ?, ?) ON CONFLICT(id) DO NOTHING RETURNING versao")
    .bind(c.id, prova, c.dados, agora).first();
  return criada ? json({ versao: 1, em: agora }, 200) : json({ erro: "conflito", versao: 1, em: agora }, 409);
}

export default {
  async fetch(req, env) {
    if (req.method === "GET" && new URL(req.url).pathname === "/up") return new Response("ok", { headers: { "Cache-Control": "no-store" } });
    const { permitida, h } = cors(req, env);
    const json = (corpo, status) => new Response(JSON.stringify(corpo), { status, headers: { ...h, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if (!permitida) return json({ erro: "origem" }, 403);
    if (req.method !== "POST") return json({ erro: "metodo" }, 405);
    if (Number(req.headers.get("Content-Length") || 0) > MAX_DADOS + 1000) return json({ erro: "grande" }, 413);
    let c;
    try { c = await req.json(); } catch { return json({ erro: "invalido" }, 400); }
    if (!c || !ID.test(c.id) || !PROVA.test(c.prova)) return json({ erro: "invalido" }, 400);
    try {
      const rota = new URL(req.url).pathname;
      if (rota === "/guardar") return await guardar(c, env, json);
      const prova = await resumo(c.prova);
      // código errado e cópia inexistente dão a mesma resposta
      if (rota === "/ler") {
        const r = await env.DB.prepare("SELECT versao, dados, em FROM copias WHERE id = ? AND prova = ?").bind(c.id, prova).first();
        return r ? json({ versao: r.versao, dados: r.dados, em: r.em }, 200) : json({ erro: "nao_encontrada" }, 404);
      }
      if (rota === "/apagar") {
        await env.DB.prepare("DELETE FROM copias WHERE id = ? AND prova = ?").bind(c.id, prova).run();
        return json({ apagada: true }, 200);
      }
      return json({ erro: "rota" }, 404);
    } catch { return json({ erro: "servidor" }, 500); }
  }
};
