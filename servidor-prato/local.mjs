// Prévia local: só a consulta do código de barras. A foto do prato usa a IA da Cloudflare e só funciona publicada.
import { createServer } from "node:http";
import worker from "./src/index.js";

const PORTA = 8767, HOST = process.env.HOST || "127.0.0.1";
const env = { ORIGENS: process.env.ORIGENS || "http://127.0.0.1:8766,http://localhost:8766" };
createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1:" + PORTA);
  if (!["/alimento", "/up"].includes(url.pathname) || !["GET", "OPTIONS"].includes(req.method)) {
    res.writeHead(404).end();
    return;
  }
  const headers = new Headers();
  if (req.headers.origin) headers.set("Origin", req.headers.origin);
  const resposta = await worker.fetch(new Request(url, { method: req.method, headers }), env);
  res.writeHead(resposta.status, Object.fromEntries(resposta.headers)).end(await resposta.text());
}).listen(PORTA, HOST, () => console.log(`código de barras em ${HOST}:${PORTA}`));
process.on("SIGTERM", () => process.exit(0));
