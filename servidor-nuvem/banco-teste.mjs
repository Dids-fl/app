// D1 de mentira para testes e para a prévia local: o mesmo SQL, num SQLite em memória do próprio Node.
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
export function bancoTeste() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("./esquema.sql", import.meta.url), "utf8"));
  return { db, prepare: sql => ({ bind: (...v) => ({ first: async () => db.prepare(sql).get(...v) ?? null, run: async () => db.prepare(sql).run(...v) }) }) };
}
