// D1 de mentira para testes e para a prévia local: o mesmo SQL, num SQLite do próprio Node: em memória ou, no Docker, num arquivo.
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
export function bancoTeste(arquivo = ":memory:") {
  const db = new DatabaseSync(arquivo);
  db.exec(readFileSync(new URL("./esquema.sql", import.meta.url), "utf8"));
  return { db, prepare: sql => ({ bind: (...v) => ({ first: async () => db.prepare(sql).get(...v) ?? null, run: async () => db.prepare(sql).run(...v) }) }) };
}
