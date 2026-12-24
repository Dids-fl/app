// Prévia local: node servidor-contas/local.mjs e abra a página com ?contas=local
// Nenhum e-mail sai daqui: o código aparece neste terminal. As contas somem ao fechar.
import { createServer } from "node:http";
import worker from "./src/index.js";
import { bancoTeste } from "./banco-teste.mjs";
const PORTA = 8769, HOST = "127.0.0.1", web = process.env.PORTA_WEB || "8766";
const env = { DB: bancoTeste(), ORIGENS: `http://127.0.0.1:${web},http://localhost:${web}`, SEGREDO: crypto.randomUUID() + crypto.randomUUID(), MANDA: async (_, para, codigo) => console.log(`código para ${para}: ${codigo}`) };
createServer(async (req, res) => {
  const partes = []; let n = 0;
  for await (const p of req) { n += p.length; if (n > 5000) return res.writeHead(413, { Connection: "close" }).end(); partes.push(p); }
  const headers = new Headers({ "Content-Type": "application/json" }); if (req.headers.origin) headers.set("Origin", req.headers.origin);
  const r = await worker.fetch(new Request(new URL(req.url, `http://127.0.0.1:${PORTA}`), { method: req.method, headers, body: req.method === "POST" ? Buffer.concat(partes) : undefined }), env);
  res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text());
}).listen(PORTA, HOST, () => console.log(`contas em ${HOST}:${PORTA}`));
