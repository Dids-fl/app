// Junta o protótipo num texto só, para o app abrir a página de dentro dele, sem baixar um site.
// Rode depois de mudar a página: node gera-pagina.mjs   (com --confere, só avisa se falta rodar)
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
const raiz = new URL("../prototipo-pote-em-movimento/", import.meta.url), saida = new URL("src/pagina/pagina.ts", import.meta.url);
const le = f => readFileSync(new URL(f, raiz), "utf8").replaceAll("\r\n", "\n");
const hashes = [];
let css = le("estilo.css").replace(/url\(["']?(fontes\/[\w-]+\.woff2)["']?\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(new URL(f, raiz)).toString("base64")})`);
let html = le("index.html")
  .replace(/<link rel="(?:icon|apple-touch-icon)"[^>]*>\n?/g, "")
  .replace(/<link rel="stylesheet" href="estilo\.css[^>]*>/, () => `<style>${css}</style>`)
  .replace(/<script src="([\w/-]+\.js)[^>]*><\/script>/g, (_, f) => {
    // um "</script" ou "<!--" dentro do código encerraria o bloco antes da hora
    const codigo = le(f).replace(/<\/script/gi, "<\\/script").replaceAll("<!--", "<\\!--");
    hashes.push(`'sha256-${createHash("sha256").update(codigo).digest("base64")}'`);
    return `<script>${codigo}</script>`;
  });
// a política de conteúdo continua valendo: só rodam os blocos com estes códigos
html = html.replace("script-src 'self'", () => `script-src 'self' ${hashes.join(" ")}`).replace("font-src 'self'", "font-src 'self' data:");
if (hashes.length !== le("index.html").split("<script ").length - 1 || !html.includes("<style>") || /url\(["']?fontes/.test(html)) throw new Error("A página mudou de formato: revise gera-pagina.mjs");
const novo = `/* gerado por gera-pagina.mjs: não edite */\nexport const PAGINA = ${JSON.stringify(html).replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029")};\n`;
let antes = ""; try { antes = readFileSync(saida, "utf8").replaceAll("\r\n", "\n"); } catch {}
if (process.argv.includes("--confere")) { if (antes !== novo) { console.error("Rode: node gera-pagina.mjs (em app-expo)"); process.exit(1); } }
else if (antes !== novo) writeFileSync(saida, novo);
