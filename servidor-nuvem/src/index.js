// Servidor da cópia na nuvem do Pote (Cloudflare Worker + D1).
// Guarda um pacote já criptografado no aparelho. O servidor não recebe o código da pessoa nem a chave,
// então não consegue ler treinos, refeições, trajetos ou dados de saúde.
//   id: identifica a cópia; prova: mostra que quem pede tem o código. Os dois são derivados do código no aparelho.
//   versao: sobe a cada gravação. Quem grava diz de qual versão partiu; se outro aparelho gravou antes, recebe 409.
//
// Acompanhamento (/acompanha/...): o aluno autoriza o personal a ver um resumo dos treinos, também criptografado no aparelho.
//   leitura: só abre o resumo, vai no link que o aluno envia. dono: troca e apaga, e nunca sai do aparelho do aluno.
//   Sem atualização por 90 dias, o resumo deixa de ser entregue e é apagado.

export const MAX_DADOS = 1_500_000;      // a linha do D1 aceita até 2 MB
const NOVAS_DIA_PADRAO = 500;            // teto de cópias novas por dia, contra abuso
const MAX_RESUMO = 200_000, VALE = 90 * 86400000;
const ID = /^[0-9a-f]{32}$/, PROVA = /^[0-9a-f]{64}$/, DADOS = /^1\.[01]\.[A-Za-z0-9+/]+=*$/;

const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const resumo = async t => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));

function cors(req, env) {
  const origem = req.headers.get("Origin") || "", ok = (env.ORIGENS || "").split(",").map(s => s.trim()).filter(Boolean);
  return { permitida: ok.includes(origem), h: { "Access-Control-Allow-Origin": ok.includes(origem) ? origem : ok[0] || "null", "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400", "Vary": "Origin" } };
}

/* conta as criações do dia e diz se passou do teto */
async function passouDoDia(env, chave) {
  const { n } = await env.DB.prepare("INSERT INTO novas (dia, n) VALUES (?, 1) ON CONFLICT(dia) DO UPDATE SET n = n + 1 RETURNING n").bind(chave).first();
  return n > (Number(env.NOVAS_DIA) || NOVAS_DIA_PADRAO);
}

async function acompanha(rota, c, env, json) {
  const agora = Date.now();
  if (rota === "ler") {
    if (!PROVA.test(c.leitura)) return json({ erro: "invalido" }, 400);
    // link errado, encerrado ou vencido dão a mesma resposta
    const r = await env.DB.prepare("SELECT dados, em FROM acompanha WHERE id = ? AND leitura = ? AND em > ?").bind(c.id, await resumo(c.leitura), agora - VALE).first();
    return r ? json({ dados: r.dados, em: r.em }, 200) : json({ erro: "nao_encontrada" }, 404);
  }
  if (!PROVA.test(c.dono)) return json({ erro: "invalido" }, 400);
  const dono = await resumo(c.dono);
  if (rota === "apagar") {
    await env.DB.prepare("DELETE FROM acompanha WHERE id = ? AND dono = ?").bind(c.id, dono).run();
    return json({ apagada: true }, 200);
  }
  if (rota !== "guardar") return json({ erro: "rota" }, 404);
  if (!PROVA.test(c.leitura) || typeof c.dados !== "string") return json({ erro: "invalido" }, 400);
  if (c.dados.length > MAX_RESUMO) return json({ erro: "grande" }, 413);
  if (!DADOS.test(c.dados)) return json({ erro: "invalido" }, 400);
  const troca = await env.DB.prepare("UPDATE acompanha SET dados = ?, em = ? WHERE id = ? AND dono = ? RETURNING em").bind(c.dados, agora, c.id, dono).first();
  if (troca) return json({ em: agora }, 200);
  if (await env.DB.prepare("SELECT 1 AS ha FROM acompanha WHERE id = ?").bind(c.id).first()) return json({ erro: "codigo" }, 403);
  if (await passouDoDia(env, "a-" + new Date(agora).toISOString().slice(0, 10))) return json({ erro: "cheio" }, 503);
  await env.DB.prepare("DELETE FROM acompanha WHERE em <= ?").bind(agora - VALE).run();
  const nova = await env.DB.prepare("INSERT INTO acompanha (id, leitura, dono, dados, em) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING RETURNING em").bind(c.id, await resumo(c.leitura), dono, c.dados, agora).first();
  return nova ? json({ em: agora }, 200) : json({ erro: "codigo" }, 403);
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
  if (await passouDoDia(env, dia)) return json({ erro: "cheio" }, 503);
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
    const rota = new URL(req.url).pathname, acomp = /^\/acompanha\/(\w+)$/.exec(rota);
    if (!c || !ID.test(c.id) || (!acomp && !PROVA.test(c.prova))) return json({ erro: "invalido" }, 400);
    try {
      if (acomp) return await acompanha(acomp[1], c, env, json);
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
