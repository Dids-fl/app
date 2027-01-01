// Junta as regras do app (os arquivos js/ do protótipo) numa função só, para rodarem no app sem página web, e passa o estilo.css para uma lista pronta.
// Rode depois de mudar o protótipo: node gera-nucleo.mjs   (com --confere, só avisa se falta rodar)
import { readFileSync, writeFileSync } from "node:fs";
const raiz = new URL("../prototipo-pote-em-movimento/", import.meta.url), nucleo = new URL("src/nucleo/", import.meta.url);
const le = f => readFileSync(new URL(f, raiz), "utf8").replaceAll("\r\n", "\n");
const html = le("index.html"), confere = process.argv.includes("--confere");

/* ---------- regras ---------- */
/* o que o navegador põe à mão e o app recebe do motor */
export const DO_NAVEGADOR = ["window", "self", "top", "document", "localStorage", "sessionStorage", "navigator", "location", "screen", "matchMedia", "indexedDB", "requestAnimationFrame", "cancelAnimationFrame", "getComputedStyle", "addEventListener", "MutationObserver", "ResizeObserver", "IntersectionObserver", "Element", "Event", "DOMMatrix", "crypto", "TextEncoder", "TextDecoder", "FileReader", "File", "Blob", "URL", "URLSearchParams", "CompressionStream", "DecompressionStream", "Response", "Image", "fetch", "createImageBitmap", "AbortSignal", "__importa", "__apoio"];
const FORA = new Set(["js/carga.js", "equipamentos-emb.js"]);   // a carga é da página; a tabela da câmera é do reconhecimento, que roda à parte
const nomes = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]).filter(n => !FORA.has(n));
if (nomes.length < 25 || nomes.at(-1) !== "js/inicio.js") throw new Error("A lista de arquivos da página mudou: revise gera-nucleo.mjs");
const codigo = nomes.map(n => `/* ${n} */\n` + le(n).replace(/^"use strict";\n/, "").replace(/\bimport\(/g, "__importa(").replace(/(?<![\w.$"'-])(innerWidth|innerHeight)\b(?!["'-])/g, "window.$1")).join("\n;\n");
const corpo = html.slice(html.indexOf("<body>") + 6, html.indexOf('<script src="exercicios.js')).trim();
const regras = `/* gerado por gera-nucleo.mjs: não edite */
/* eslint-disable */
export const CORPO = ${JSON.stringify(corpo)};
export function regras({ ${DO_NAVEGADOR.join(", ")} }) {
/* o que precisa de um navegador de verdade vai para a peça escondida (src/motor/escondida.js) */
if (__apoio) {
  const A = __apoio; reciboDesenha = A.recibo; ruaCalcula = A.ruas; samEncode = A.samEncode; samDecode = A.samDecode; clipProbs = A.clipProbs; lerPlaca = A.lerPlaca; prepararImagem = A.prepararImagem;
  samLoad = async p => { await A.samLoad(p); SAM = true; };
}
/* os dados fictícios usam funções e listas do app: ficam aqui dentro, com elas. Só no modo de demonstração */
if (/demo=/.test(location.search)) {
${le("dados-simulados.js")}
}
${codigo}
;return { S: () => S, T, AC, V, desenhar: t => desenhar(t), novoQ, ler, gravar, campoDeTexto, fechaE, trGarante, PSEC, passos };
}
`;

/* ---------- estilo ---------- */
const semNota = s => s.replace(/\/\*[\s\S]*?\*\//g, "");
if (/[;{]\s*(-webkit-)?mask(-image)?\s*:/.test(semNota(le("estilo.css")))) throw new Error("O celular não recorta com mask: use um <svg> no lugar");
/* corta num separador que não esteja dentro de parênteses nem de aspas */
function corta(s, sep) {
  const r = []; let n = 0, a = "", at = "";
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (a) { if (c === a && s[i - 1] !== "\\") a = ""; } else if (c === '"' || c === "'") a = c; else if (c === "(" || c === "[") n++; else if (c === ")" || c === "]") n--;
    if (c === sep && !n && !a) { r.push(at); at = ""; } else at += c; }
  r.push(at); return r.map(x => x.trim()).filter(Boolean);
}
function blocos(s) {   // [cabeça, miolo] de cada bloco do nível de cima
  const r = []; let i = 0;
  while (i < s.length) {
    let j = i, a = ""; for (; j < s.length; j++) { const c = s[j]; if (a) { if (c === a) a = ""; } else if (c === '"' || c === "'") a = c; else if (c === "{") break; }
    if (j >= s.length) break;
    let n = 1, k = j + 1; for (; k < s.length && n; k++) { const c = s[k]; if (a) { if (c === a) a = ""; } else if (c === '"' || c === "'") a = c; else if (c === "{") n++; else if (c === "}") n--; }
    r.push([s.slice(i, j).trim(), s.slice(j + 1, k - 1).trim()]); i = k;
  }
  return r;
}
const decls = s => corta(s, ";").map(d => { const i = d.indexOf(":"); let v = d.slice(i + 1).trim(); const imp = /\s*!\s*important$/.test(v); if (imp) v = v.replace(/\s*!\s*important$/, ""); const p = d.slice(0, i).trim(); return [p.startsWith("--") ? p : p.toLowerCase(), v, imp ? 1 : 0]; });
const lista = [], quadros = {}, conds = [];
const cond = c => { if (!c) return -1; const i = conds.indexOf(c); return i < 0 ? conds.push(c) - 1 : i; };
function percorre(s, c) {
  for (const [cab, miolo] of blocos(s)) {
    if (cab.startsWith("@font-face")) continue;
    if (cab.startsWith("@keyframes")) { quadros[cab.slice(10).trim()] = blocos(miolo).map(([k, d]) => [corta(k, ",").map(x => x === "from" ? 0 : x === "to" ? 100 : parseFloat(x)), decls(d)]); continue; }
    if (cab.startsWith("@supports")) { if (!/background-clip/.test(cab)) throw new Error("@supports novo: " + cab); percorre(miolo, c); continue; }
    if (cab.startsWith("@media") || cab.startsWith("@container")) { percorre(miolo, [c, cab].filter(Boolean).join(" && ")); continue; }
    if (cab.startsWith("@")) throw new Error("Regra que o motor não conhece: " + cab);
    lista.push([corta(cab, ","), decls(miolo), cond(c)]);
  }
}
percorre(semNota(le("estilo.css")), "");
const estilo = `/* gerado por gera-nucleo.mjs: não edite */\nexport const REGRAS = ${JSON.stringify(lista).replaceAll("],[[", "],\n[[")};\nexport const QUADROS = ${JSON.stringify(quadros)};\nexport const CONDICOES = ${JSON.stringify(conds)};\n`;

/* ---------- peça escondida ---------- */
/* uma declaração do nível de cima, do nome até a próxima linha que começa outra coisa */
function decl(arq, nome) {
  const l = le(arq).split("\n"), i = l.findIndex(x => new RegExp("^(?:async function|function|const|let) " + nome + "\\b").test(x)); if (i < 0) throw new Error(`Não achei ${nome} em ${arq}`);
  let j = i + 1; while (j < l.length && (/^[\s})\]]/.test(l[j]) || l[j] === "")) j++; return l.slice(i, j).join("\n").trim();
}
const motor = f => readFileSync(new URL("src/motor/" + f, import.meta.url), "utf8").replaceAll("\r\n", "\n").replace(/^export /gm, "");
const ruas = [["RUA_FONTE"], ["RUA_CLASSES"], ["metrosEntre"], ["ruasDoBloco"], ["encaixaRuas"], ["ruaFonte"], ["ruasPerto"], ["ruaAqui"]].map(([n]) => decl("js/percurso.js", n)).join("\n")
  + "\nonmessage = e => ruaAqui(e.data.tr).then(r => postMessage({ n: e.data.n, r }), () => postMessage({ n: e.data.n }));";
const letra = readFileSync(new URL("fontes/barlow-condensed-800.woff2", raiz)).toString("base64");
const escondida = `${motor("embrulho.js")}${motor("escondida.js")}
const RUAS = ${JSON.stringify(ruas)}, LETRA_RECIBO = '@font-face{font-family:"Barlow Condensed";font-weight:800;src:url(data:font/woff2;base64,${letra}) format("woff2")}';
${decl("js/desenhos.js", "LOGO")}
${decl("js/desenhos.js", "LOGO_NOME")}
${decl("js/fim.js", "reciboDesenha")}
return escondida;`;
/* o reconhecimento dos aparelhos da academia, com o catálogo e a tabela dele: só é carregado quando alguém usa */
const ia = `${le("equipamentos.js")}
${le("equipamentos-emb.js")}
const T = {}, S = {}, $ = () => null, render = () => {}, toast = () => {}, chaveNoModo = x => x, norm = s => String(s).normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
${le("minha-academia.js").replaceAll('"modelos/', '(globalThis.__poteBase || "") + "modelos/')}
const fotosIA = new Map(), fotoIA = q => { if (q.f) { fotosIA.clear(); fotosIA.set(q.n, q.f); } return fotosIA.get(q.n); };
return { samLoad: (_, p) => samLoad(p), samEncode: async ([q]) => { await samEncode(fotoIA(q)); }, samDecode: ([q, p]) => samDecode(fotoIA(q), p), clipProbs: ([A], p) => clipProbs(A, p), lerPlaca: ([b], p) => lerPlaca(b, p), prepararImagem: a => prepararImagem(...a) };`;
for (const [n, c] of [["escondida", escondida], ["ia", ia]]) try { new Function(c); } catch (e) { throw new Error(`${n}: ${e.message}`); }
const texto = (n, c) => `/* gerado por gera-nucleo.mjs: não edite */\n/* eslint-disable */\nexport const ${n} = ${JSON.stringify(c)};\n`;

let falta = false;
for (const [f, novo] of [["regras.js", regras], ["estilo.js", estilo], ["escondida.js", texto("ESCONDIDA", escondida)], ["ia.js", texto("IA", ia)]]) {
  let antes = ""; try { antes = readFileSync(new URL(f, nucleo), "utf8").replaceAll("\r\n", "\n"); } catch {}
  if (antes === novo) continue;
  if (confere) falta = true; else writeFileSync(new URL(f, nucleo), novo);
}
if (falta) { console.error("Rode: node gera-nucleo.mjs (em app-expo)"); process.exit(1); }
