// Servidor de contas do Pote (Cloudflare Worker + D1): entrar com um código de 6 números enviado por e-mail, sem senha.
//   /codigo {email}            manda o código. A resposta é igual exista ou não a conta
//   /entrar {email, codigo}    confere e devolve a sessão. O código vale 10 minutos, uma vez, com 5 tentativas
//   /quem, /sair, /excluir {sessao}
// SEGREDO e RESEND_API_KEY entram com "wrangler secret put", nunca neste repositório.

export const VALE_CODIGO = 10 * 60_000, VALE_SESSAO = 30 * 86_400_000, TENTATIVAS = 5, ESPERA = 30_000;
export const POR_EMAIL = 6, POR_ORIGEM = 30, TOTAL_DIA_PADRAO = 300;
const EMAIL = /^[^\s@<>"',;:\\]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)+$/, SESSAO = /^[0-9a-f]{64}$/;

const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const sorteia = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const resumo = async t => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
async function selo(env, t) {   // com segredo: quem ler o banco não descobre o código testando um milhão de números
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.SEGREDO), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(t)));
}
export function novoCodigo() {
  let n; do n = crypto.getRandomValues(new Uint32Array(1))[0]; while (n >= 4_294_000_000);   // sem isso, alguns números sairiam mais
  return String(n % 1_000_000).padStart(6, "0");
}
const limpo = v => (typeof v === "string" ? v.trim().toLowerCase() : "");

/* soma um uso numa instrução só; null quando passou do limite ou da espera */
const usa = (env, chave, dia, max, agora, espera = 0) => env.DB.prepare("INSERT INTO usos (chave, dia, n, ult) VALUES (?, ?, 1, ?) ON CONFLICT(chave) DO UPDATE SET n = n + 1, ult = excluded.ult WHERE n < ? AND ult <= ? RETURNING n")
  .bind(chave, dia, agora, max, agora - espera).first();

async function mandaEmail(env, para, codigo) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" }, signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({ from: env.REMETENTE, to: [para], subject: `${codigo} é o seu código do Pote`,
      text: `Seu código para entrar no Pote: ${codigo}\n\nEle vale por 10 minutos e só pode ser usado uma vez. A equipe do Pote nunca pede este código.\n\nSe você não pediu, ignore este e-mail.` })
  });
  if (!r.ok) throw new Error("email " + r.status);
}

async function pedir(c, req, env, json) {
  const email = limpo(c.email), agora = Date.now(), dia = new Date(agora).toISOString().slice(0, 10);
  if (email.length > 254 || !EMAIL.test(email)) return json({ erro: "email" }, 400);
  const quem = await selo(env, `${dia}:${email}`), onde = await selo(env, `${dia}:${req.headers.get("CF-Connecting-IP") || "local"}`);   // nem o e-mail nem o IP ficam na contagem
  if (!await usa(env, `o:${onde}`, dia, POR_ORIGEM, agora)) return json({ erro: "limite" }, 429);
  if (!await usa(env, `e:${quem}`, dia, POR_EMAIL, agora, ESPERA)) return json({ erro: "espera" }, 429);
  const total = await usa(env, `t:${dia}`, dia, Number(env.TOTAL_DIA) || TOTAL_DIA_PADRAO, agora);
  if (!total) return json({ erro: "cheio" }, 503);
  if (total.n === 1) for (const [sql, v] of [["DELETE FROM usos WHERE dia < ?", dia], ["DELETE FROM codigos WHERE expira < ?", agora], ["DELETE FROM sessoes WHERE expira < ?", agora]]) await env.DB.prepare(sql).bind(v).run();
  const codigo = novoCodigo();
  await env.DB.prepare("INSERT INTO codigos (email, codigo, erros, expira) VALUES (?, ?, 0, ?) ON CONFLICT(email) DO UPDATE SET codigo = excluded.codigo, erros = 0, expira = excluded.expira")
    .bind(email, await selo(env, `${email}:${codigo}`), agora + VALE_CODIGO).run();
  try { await (env.MANDA || mandaEmail)(env, email, codigo); } catch { return json({ erro: "envio" }, 502); }
  return json({ ok: true, espera: ESPERA / 1000 }, 200);
}

async function entrar(c, env, json) {
  const email = limpo(c.email), agora = Date.now();
  if (!EMAIL.test(email) || typeof c.codigo !== "string" || !/^\d{6}$/.test(c.codigo)) return json({ erro: "codigo" }, 400);
  // a tentativa é contada antes de conferir: pedidos juntos não ganham chances extras
  const t = await env.DB.prepare("UPDATE codigos SET erros = erros + 1 WHERE email = ? AND erros < ? AND expira > ? RETURNING erros").bind(email, TENTATIVAS, agora).first();
  if (!t) return json({ erro: "vencido" }, 410);
  const certo = await env.DB.prepare("DELETE FROM codigos WHERE email = ? AND codigo = ? RETURNING email").bind(email, await selo(env, `${email}:${c.codigo}`)).first();
  if (!certo) return json({ erro: t.erros >= TENTATIVAS ? "vencido" : "codigo", restam: TENTATIVAS - t.erros }, 403);
  const criada = await env.DB.prepare("INSERT INTO contas (id, email, em) VALUES (?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING id").bind(sorteia(16), email, agora).first();
  const conta = criada || await env.DB.prepare("SELECT id FROM contas WHERE email = ?").bind(email).first(), sessao = sorteia(32);
  await env.DB.prepare("INSERT INTO sessoes (sessao, conta, expira) VALUES (?, ?, ?)").bind(await resumo(sessao), conta.id, agora + VALE_SESSAO).run();
  return json({ sessao, email, nova: !!criada }, 200);
}

export default {
  async fetch(req, env) {
    const rota = new URL(req.url).pathname;
    if (req.method === "GET" && rota === "/up") return new Response("ok", { headers: { "Cache-Control": "no-store" } });
    const origem = req.headers.get("Origin") || "", ok = (env.ORIGENS || "").split(",").map(s => s.trim()).filter(Boolean);
    const h = { "Access-Control-Allow-Origin": ok.includes(origem) ? origem : ok[0] || "null", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400", Vary: "Origin" };
    const json = (corpo, status) => new Response(JSON.stringify(corpo), { status, headers: { ...h, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    if (!ok.includes(origem)) return json({ erro: "origem" }, 403);
    if (req.method !== "POST") return json({ erro: "metodo" }, 405);
    if (!env.SEGREDO || env.SEGREDO.length < 32) return json({ erro: "servidor" }, 500);   // sem segredo, não funciona pela metade
    let c; try { const t = await req.text(); if (t.length > 2000) return json({ erro: "grande" }, 413); c = JSON.parse(t); } catch { return json({ erro: "invalido" }, 400); }
    if (!c || typeof c !== "object") return json({ erro: "invalido" }, 400);
    try {
      if (rota === "/codigo") return await pedir(c, req, env, json);
      if (rota === "/entrar") return await entrar(c, env, json);
      if (!["/quem", "/sair", "/excluir"].includes(rota)) return json({ erro: "rota" }, 404);
      if (!SESSAO.test(c.sessao)) return json({ erro: "sessao" }, 401);
      const s = await resumo(c.sessao), dono = await env.DB.prepare("SELECT c.id, c.email FROM sessoes s JOIN contas c ON c.id = s.conta WHERE s.sessao = ? AND s.expira > ?").bind(s, Date.now()).first();
      if (rota === "/sair") { await env.DB.prepare("DELETE FROM sessoes WHERE sessao = ?").bind(s).run(); return json({ ok: true }, 200); }
      if (!dono) return json({ erro: "sessao" }, 401);
      if (rota === "/quem") return json({ email: dono.email }, 200);
      await env.DB.prepare("DELETE FROM sessoes WHERE conta = ?").bind(dono.id).run();
      await env.DB.prepare("DELETE FROM codigos WHERE email = ?").bind(dono.email).run();
      await env.DB.prepare("DELETE FROM contas WHERE id = ?").bind(dono.id).run();
      return json({ ok: true }, 200);
    } catch { return json({ erro: "servidor" }, 500); }
  }
};
