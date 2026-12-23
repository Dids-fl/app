import test from "node:test";
import assert from "node:assert/strict";
import srv from "./src/index.js";
import { bancoTeste } from "./banco-teste.mjs";
const ORIGEM = "https://dids-fl.github.io", id = "a".repeat(32), prova = "b".repeat(64), outra = "c".repeat(64), dados = "1.1.QUJD";
const amb = (mais = {}) => ({ ORIGENS: ORIGEM, DB: bancoTeste(), ...mais });
const pede = async (env, rota, corpo, origem = ORIGEM) => { const r = await srv.fetch(new Request("https://x.workers.dev/" + rota, { method: "POST", headers: { "Content-Type": "application/json", Origin: origem }, body: JSON.stringify(corpo) }), env); return [r.status, await r.json()]; };
test("guarda, lê, atualiza e apaga", async () => {
  const e = amb();
  assert.equal((await pede(e, "guardar", { id, prova, base: 0, dados }))[1].versao, 1);
  assert.equal((await pede(e, "guardar", { id, prova, base: 1, dados: "1.0.REVG" }))[1].versao, 2);
  const [st, r] = await pede(e, "ler", { id, prova }); assert.equal(st, 200); assert.equal(r.dados, "1.0.REVG"); assert.equal(r.versao, 2);
  assert.equal((await pede(e, "apagar", { id, prova }))[0], 200); assert.equal((await pede(e, "ler", { id, prova }))[0], 404);
});
test("dois aparelhos: quem partiu de uma versão antiga recebe conflito e não apaga a outra", async () => {
  const e = amb(); await pede(e, "guardar", { id, prova, base: 0, dados }); await pede(e, "guardar", { id, prova, base: 1, dados: "1.0.REVG" });
  const [st, r] = await pede(e, "guardar", { id, prova, base: 1, dados }); assert.equal(st, 409); assert.equal(r.versao, 2);
  assert.equal((await pede(e, "guardar", { id, prova, base: 0, dados }))[0], 409);
  assert.equal((await pede(e, "ler", { id, prova }))[1].dados, "1.0.REVG");
});
test("sem a prova certa não lê, não troca e não apaga; o banco não guarda a prova", async () => {
  const e = amb(); await pede(e, "guardar", { id, prova, base: 0, dados });
  assert.equal((await pede(e, "ler", { id, prova: outra }))[0], 404); assert.equal((await pede(e, "guardar", { id, prova: outra, base: 1, dados }))[0], 403);
  await pede(e, "apagar", { id, prova: outra }); assert.equal((await pede(e, "ler", { id, prova }))[0], 200);
  assert.notEqual(e.DB.db.prepare("SELECT prova FROM copias").get().prova, prova);
});
test("recusa origem, formato, tamanho e excesso de cópias novas", async () => {
  const e = amb({ NOVAS_DIA: "1" });
  assert.equal((await pede(e, "ler", { id, prova }, "https://outro.site"))[0], 403);
  for (const c of [{ id: "x", prova, base: 0, dados }, { id, prova: "x", base: 0, dados }, { id, prova, base: -1, dados }, { id, prova, base: 0, dados: "<b>" }]) assert.equal((await pede(e, "guardar", c))[0], 400);
  assert.equal((await pede(e, "guardar", { id, prova, base: 0, dados: "1.0." + "A".repeat(1_500_000) }))[0], 413);
  assert.equal((await pede(e, "guardar", { id, prova, base: 0, dados }))[0], 200); assert.equal((await pede(e, "guardar", { id: "d".repeat(32), prova, base: 0, dados }))[0], 503);
});

test("/up diz que está de pé, sem origem e sem segredo", async () => {
  const r = await srv.fetch(new Request("https://pote.teste/up"), {});
  assert.equal(r.status, 200); assert.equal(await r.text(), "ok");
});
