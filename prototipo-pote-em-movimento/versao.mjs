// Marca cada arquivo do app com um código do conteúdo, para o navegador nunca misturar versões.
// Rode depois de mudar .js ou .css: node versao.mjs   (com --confere, só avisa se falta rodar)
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
const le = f => readFileSync(new URL(f, import.meta.url), "utf8"), codigo = f => createHash("sha256").update(le(f).replaceAll("\r\n", "\n")).digest("hex").slice(0, 8);
const antes = le("index.html"), depois = antes.replace(/(src|href)="((?:js\/)?[\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, a, f) => `${a}="${f}?v=${codigo(f)}"`);
if (process.argv.includes("--confere")) { if (antes !== depois) { console.error("Rode: node versao.mjs"); process.exit(1); } }
else if (antes !== depois) writeFileSync(new URL("index.html", import.meta.url), depois);
