import test from "node:test";
import assert from "node:assert/strict";
import srv, { ESPERA, novoCodigo, POR_EMAIL, TENTATIVAS, VALE_CODIGO, VALE_SESSAO } from "./src/index.js";
import { bancoTeste } from "./banco-teste.mjs";
const ORIGEM = "https://dids-fl.github.io", EU = "eu@exemplo.com.br";
function amb(t, mais = {}) {
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 11, 23, 12) });
  const caixa = [], env = { ORIGENS: ORIGEM, DB: bancoTeste(), SEGREDO: "s".repeat(40), MANDA: async (_, para, codigo) => { caixa.push([para, codigo]); }, ...mais };
  const pede = async (rota, corpo, origem = ORIGEM, ip = "1.1.1.1") => { const r = await srv.fetch(new Request("https://x.workers.dev/" + rota, { method: "POST", headers: { Origin: origem, "CF-Connecting-IP": ip }, body: JSON.stringify(corpo) }), env); return [r.status, await r.json()]; };
  return { env, caixa, pede, passa: ms => t.mock.timers.tick(ms), linhas: tab => env.DB.db.prepare(`SELECT * FROM ${tab}`).all() };
}
const errado = c => (c === "000000" ? "111111" : "000000");
test("entra, sai e volta para a mesma conta; o banco não guarda código nem sessão", async t => {
  const a = amb(t), [st, r1] = await a.pede("codigo", { email: " Eu@Exemplo.com.br " }); assert.equal(st, 200); assert.equal(a.caixa[0][0], EU);
  assert.ok(!JSON.stringify(a.linhas("codigos")).includes(a.caixa[0][1]));
  const [s1, e1] = await a.pede("entrar", { email: EU, codigo: a.caixa[0][1] }); assert.equal(s1, 200); assert.equal(e1.nova, true);
  assert.ok(!JSON.stringify(a.linhas("sessoes")).includes(e1.sessao)); assert.ok(!JSON.stringify(a.linhas("usos")).includes(EU));
  assert.deepEqual(await a.pede("quem", { sessao: e1.sessao }), [200, { email: EU }]);
  await a.pede("sair", { sessao: e1.sessao }); assert.equal((await a.pede("quem", { sessao: e1.sessao }))[0], 401);
  a.passa(ESPERA); const [, r2] = await a.pede("codigo", { email: EU }); assert.deepEqual(r1, r2, "a resposta não conta se a conta existe");
  const [, e2] = await a.pede("entrar", { email: EU, codigo: a.caixa[1][1] }); assert.equal(e2.nova, false); assert.equal(a.linhas("contas").length, 1);
});
test("código: uma vez só, 10 minutos e 5 tentativas, mesmo com pedidos juntos", async t => {
  const a = amb(t); await a.pede("codigo", { email: EU }); const c = a.caixa[0][1];
  const juntos = await Promise.all(Array.from({ length: 12 }, () => a.pede("entrar", { email: EU, codigo: errado(c) })));
  assert.equal(juntos.filter(([s]) => s === 403).length, TENTATIVAS); assert.equal((await a.pede("entrar", { email: EU, codigo: c }))[0], 410);
  a.passa(ESPERA); await a.pede("codigo", { email: EU }); const c2 = a.caixa[1][1];
  const dois = await Promise.all([1, 2].map(() => a.pede("entrar", { email: EU, codigo: c2 }))); assert.equal(dois.filter(([s]) => s === 200).length, 1, "o mesmo código não abre duas sessões");
  a.passa(ESPERA); await a.pede("codigo", { email: EU }); a.passa(VALE_CODIGO); assert.equal((await a.pede("entrar", { email: EU, codigo: a.caixa[2][1] }))[0], 410);
});
test("envios: espera, limite por e-mail, por origem e no total", async t => {
  const a = amb(t); await a.pede("codigo", { email: EU }); assert.equal((await a.pede("codigo", { email: EU }))[1].erro, "espera");
  for (let i = 1; i < POR_EMAIL; i++) { a.passa(ESPERA); assert.equal((await a.pede("codigo", { email: EU }))[0], 200); }
  a.passa(ESPERA); assert.equal((await a.pede("codigo", { email: EU }))[0], 429); assert.equal(a.caixa.length, POR_EMAIL);
  let n = 0; for (let i = 0; i < 40; i++) if ((await a.pede("codigo", { email: `p${i}@exemplo.com` }, ORIGEM, "2.2.2.2"))[0] === 200) n++; assert.equal(n, 30);
  a.passa(86_400_000); assert.equal((await a.pede("codigo", { email: EU }))[0], 200); assert.ok(a.linhas("usos").length <= 3, "a contagem de ontem some");
});
test("teto do dia, falha no envio, origem, formato e falta de segredo", async t => {
  const a = amb(t, { TOTAL_DIA: "1" }); await a.pede("codigo", { email: EU }); assert.equal((await a.pede("codigo", { email: "b@exemplo.com" }))[0], 503);
  assert.equal((await a.pede("codigo", { email: EU }, "https://outro.site"))[0], 403);
  for (const email of ["", "x", "a@b", "a b@c.com", "a@c.com,b@c.com", null, 1]) assert.equal((await a.pede("codigo", { email }))[0], 400);
  for (const codigo of ["12345", 123456, "abcdef"]) assert.equal((await a.pede("entrar", { email: EU, codigo }))[0], 400);
  a.env.SEGREDO = ""; assert.equal((await a.pede("codigo", { email: EU }))[0], 500);
  a.env.SEGREDO = "s".repeat(40); a.env.TOTAL_DIA = "9"; a.env.MANDA = async () => { throw new Error("fora"); }; assert.equal((await a.pede("codigo", { email: "c@exemplo.com" }))[1].erro, "envio");
});
test("excluir apaga a conta e todas as sessões; a sessão vence em 30 dias", async t => {
  const a = amb(t), entra = async () => { await a.pede("codigo", { email: EU }); const r = (await a.pede("entrar", { email: EU, codigo: a.caixa.at(-1)[1] }))[1].sessao; a.passa(ESPERA); return r; };
  const s1 = await entra(), s2 = await entra(); assert.equal((await a.pede("excluir", { sessao: s1 }))[0], 200);
  assert.equal((await a.pede("quem", { sessao: s2 }))[0], 401); assert.equal(a.linhas("contas").length, 0);
  const s3 = await entra(); a.passa(VALE_SESSAO); assert.equal((await a.pede("quem", { sessao: s3 }))[0], 401);
});
test("o código tem sempre 6 números", () => { for (let i = 0; i < 500; i++) assert.match(novoCodigo(), /^\d{6}$/); });
