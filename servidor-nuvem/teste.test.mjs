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

const leitura = "e".repeat(64), dono = "f".repeat(64);
test("acompanhamento: quem tem o link lê, e só o aluno troca e apaga", async () => {
  const e = amb(), linhas = () => e.DB.db.prepare("SELECT * FROM acompanha").all();
  assert.equal((await pede(e, "acompanha/guardar", { id, dono, leitura, dados }))[0], 200);
  assert.equal((await pede(e, "acompanha/guardar", { id, dono, leitura, dados: "1.0.REVG" }))[0], 200); assert.equal(linhas().length, 1);
  const [st, r] = await pede(e, "acompanha/ler", { id, leitura }); assert.equal(st, 200); assert.equal(r.dados, "1.0.REVG");
  assert.equal((await pede(e, "acompanha/ler", { id, leitura: outra }))[0], 404);
  for (const intruso of [leitura, outra]) { assert.equal((await pede(e, "acompanha/guardar", { id, dono: intruso, leitura, dados }))[0], 403); await pede(e, "acompanha/apagar", { id, dono: intruso }); }
  assert.equal(linhas()[0].dados, "1.0.REVG"); assert.ok(!JSON.stringify(linhas()).includes(leitura) && !JSON.stringify(linhas()).includes(dono), "o banco não guarda as provas");
  assert.equal((await pede(e, "ler", { id, prova: leitura }))[0], 404, "o link do personal não abre a cópia dos dados");
  await pede(e, "acompanha/apagar", { id, dono }); assert.equal((await pede(e, "acompanha/ler", { id, leitura }))[0], 404); assert.equal(linhas().length, 0);
});
test("acompanhamento: vence em 90 dias, recusa formato e excesso, e não gasta o teto das cópias", async () => {
  const e = amb({ NOVAS_DIA: "1" }), id2 = "d".repeat(32);
  for (const c of [{ id: "x", dono, leitura, dados }, { id, dono: "x", leitura, dados }, { id, dono, dados }, { id, dono, leitura, dados: "<b>" }]) assert.equal((await pede(e, "acompanha/guardar", c))[0], 400);
  assert.equal((await pede(e, "acompanha/guardar", { id, dono, leitura, dados: "1.0." + "A".repeat(200_000) }))[0], 413);
  assert.equal((await pede(e, "acompanha/outra", { id, dono, leitura }))[0], 404); assert.equal((await pede(e, "acompanha/ler", { id, leitura }, "https://outro.site"))[0], 403);
  assert.equal((await pede(e, "acompanha/guardar", { id, dono, leitura, dados }))[0], 200); assert.equal((await pede(e, "acompanha/guardar", { id: id2, dono, leitura, dados }))[0], 503);
  assert.equal((await pede(e, "guardar", { id, prova, base: 0, dados }))[0], 200);
  e.DB.db.exec("UPDATE acompanha SET em = em - 91 * 86400000; DELETE FROM novas"); assert.equal((await pede(e, "acompanha/ler", { id, leitura }))[0], 404);
  assert.equal((await pede(e, "acompanha/guardar", { id: id2, dono, leitura, dados }))[0], 200); assert.equal(e.DB.db.prepare("SELECT count(*) n FROM acompanha").get().n, 1, "o vencido é apagado");
});
