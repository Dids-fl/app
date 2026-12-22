// Prévia local: node servidor-nuvem/local.mjs (as cópias somem ao fechar).
import { createServer } from "node:http";
import worker from "./src/index.js";
import { bancoTeste } from "./banco-teste.mjs";
const PORTA = 8768, env = { DB: bancoTeste(), ORIGENS: "http://127.0.0.1:8766,http://localhost:8766" };
createServer(async (req, res) => {
  const partes = []; for await (const p of req) partes.push(p);
  const headers = new Headers({ "Content-Type": "application/json" }); if (req.headers.origin) headers.set("Origin", req.headers.origin);
  const r = await worker.fetch(new Request(new URL(req.url, "http://127.0.0.1:" + PORTA), { method: req.method, headers, body: req.method === "POST" ? Buffer.concat(partes) : undefined }), env);
  res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text());
}).listen(PORTA, "127.0.0.1", () => console.log("cópia na nuvem, prévia local em 127.0.0.1:" + PORTA));
