// Serve o protótipo no Docker, com os cabeçalhos de segurança que o GitHub Pages não deixa configurar.
import { createReadStream, readFileSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const RAIZ = resolve(process.env.PASTA || "prototipo-pote-em-movimento"), PORTA = +process.env.PORTA || 8766, HOST = process.env.HOST || "127.0.0.1";
const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".onnx": "application/octet-stream" };
/* a mesma política da página, mais o que só vale como cabeçalho */
const CSP = readFileSync(resolve(RAIZ, "index.html"), "utf8").match(/Content-Security-Policy" content="([^"]+)"/)[1] + "; frame-ancestors 'self'";
const SEGURO = { "Content-Security-Policy": CSP, "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Permissions-Policy": "camera=(self), geolocation=(self), microphone=(self), payment=()", "Cache-Control": "no-cache" };

createServer(async (req, res) => {
  const fim = (n, t) => res.writeHead(n, { ...SEGURO, "Content-Type": "text/plain; charset=utf-8" }).end(t);
  if (req.method !== "GET" && req.method !== "HEAD") return fim(405, "método não aceito");
  let caminho;
  try { caminho = decodeURIComponent(new URL(req.url, "http://pote").pathname); } catch { return fim(400, "endereço inválido"); }
  if (caminho === "/up") return fim(200, "ok");
  const arq = resolve(RAIZ, "." + (caminho.endsWith("/") ? caminho + "index.html" : caminho)), tipo = TIPOS[extname(arq)];
  if (!arq.startsWith(RAIZ + sep) || !tipo || caminho.includes("/.")) return fim(404, "não encontrado");
  try {
    const s = await stat(arq); if (!s.isFile()) return fim(404, "não encontrado");
    res.writeHead(200, { ...SEGURO, "Content-Type": tipo, "Content-Length": s.size });
    if (req.method === "HEAD") return res.end();
    createReadStream(arq).on("error", () => res.destroy()).pipe(res);
  } catch { fim(404, "não encontrado"); }
}).listen(PORTA, HOST, () => console.log(`Pote em ${HOST}:${PORTA}`));
process.on("SIGTERM", () => process.exit(0));
