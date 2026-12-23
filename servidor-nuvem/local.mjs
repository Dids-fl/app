// Prévia local: node servidor-nuvem/local.mjs (as cópias somem ao fechar).
// No Docker, HOST e BANCO vêm do compose.yml e as cópias ficam num arquivo.
import { createServer } from "node:http";
import worker, { MAX_DADOS } from "./src/index.js";
import { bancoTeste } from "./banco-teste.mjs";
const PORTA = 8768, HOST = process.env.HOST || "127.0.0.1";
const env = { DB: bancoTeste(process.env.BANCO), ORIGENS: process.env.ORIGENS || "http://127.0.0.1:8766,http://localhost:8766" };
createServer(async (req, res) => {
  const partes = []; let n = 0;
  for await (const p of req) { n += p.length; if (n > MAX_DADOS + 1000) return res.writeHead(413, { Connection: "close" }).end(); partes.push(p); }
  const headers = new Headers({ "Content-Type": "application/json" }); if (req.headers.origin) headers.set("Origin", req.headers.origin);
  const r = await worker.fetch(new Request(new URL(req.url, "http://127.0.0.1:" + PORTA), { method: req.method, headers, body: req.method === "POST" ? Buffer.concat(partes) : undefined }), env);
  res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text());
}).listen(PORTA, HOST, () => console.log(`cópia na nuvem em ${HOST}:${PORTA}`));
process.on("SIGTERM", () => process.exit(0));
