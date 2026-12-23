// Serve o protótipo no Docker, com os cabeçalhos de segurança que o GitHub Pages não deixa configurar.
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const RAIZ = resolve(process.env.PASTA || "prototipo-pote-em-movimento"), PORTA = +process.env.PORTA || 8766, HOST = process.env.HOST || "127.0.0.1";
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".onnx": "application/octet-stream" };
const CDN = "https://cdn.jsdelivr.net https://fastly.jsdelivr.net", LOCAL = "http://127.0.0.1:8767 http://localhost:8767 http://127.0.0.1:8768 http://localhost:8768";
/* de onde a página pode carregar coisas; o resto o navegador bloqueia */
const CSP = [
  "default-src 'self'", `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob: ${CDN}`, "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net", "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://tiles.openfreemap.org",
  `connect-src 'self' data: blob: ${CDN} ${LOCAL} https://tiles.openfreemap.org https://world.openfoodfacts.org https://huggingface.co https://*.huggingface.co https://*.hf.co`,
  "object-src 'none'", "base-uri 'none'", "form-action 'self'", "frame-ancestors 'self'"].join("; ");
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
