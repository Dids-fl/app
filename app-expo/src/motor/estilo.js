/* acha o estilo de cada elemento a partir do estilo.css (já em lista, em nucleo/estilo.js): cascata, herança, variáveis e contas */
import { le, casa, olhou } from "./seletor.js";
import { casaMidia } from "./ambiente.js";

const HERDA = ["color", "font-family", "font-size", "font-weight", "font-style", "line-height", "letter-spacing", "text-align", "text-transform", "white-space", "word-break", "overflow-wrap", "text-indent", "font-variant-numeric", "visibility", "list-style-type", "pointer-events", "fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-dashoffset", "stroke-miterlimit", "fill-rule", "clip-rule", "fill-opacity", "stroke-opacity", "text-anchor", "text-wrap", "text-fill-color", "border-spacing", "user-select", "dominant-baseline", "paint-order"];
/* o que o navegador faz sem ninguém pedir */
const AGENTE = `
html,body,div,p,h1,h2,h3,h4,h5,ul,ol,li,section,header,footer,nav,main,form,fieldset,legend,details,summary,dialog,article,aside,figure,dl,dt,dd,hr,pre,blockquote,address,hgroup,search{display:block}
head,script,style,template,title,meta,link,source,datalist,noscript{display:none}
b,strong{font-weight:700}i,em{font-style:italic}small{font-size:.8333em}code,pre,kbd{font-family:monospace}
h1{font-size:2em;font-weight:700;margin:.67em 0}h2{font-size:1.5em;font-weight:700;margin:.83em 0}h3{font-size:1.17em;font-weight:700;margin:1em 0}h4{font-weight:700;margin:1.33em 0}
p,ul,ol,dl{margin:1em 0}ul,ol{padding-left:40px;list-style-type:disc}ol{list-style-type:decimal}li{display:list-item}
a[href]{color:#0000EE;text-decoration:underline}u{text-decoration:underline}s,del{text-decoration:line-through}sub{vertical-align:sub;font-size:.8333em}sup{vertical-align:super;font-size:.8333em}
button,input,select,textarea{display:inline-block;font-family:system-ui;font-size:13.3333px;font-weight:400;line-height:normal;letter-spacing:0;text-transform:none;text-indent:0;text-align:left;color:var(--txt);white-space:normal}
button{text-align:center;padding:1px 6px;border:2px outset #767676;background:#EFEFEF}input,select{white-space:pre;overflow:hidden;padding:1px 2px;border:2px inset #767676;background:#fff}textarea{white-space:pre-wrap;padding:2px;border:1px solid #767676;background:#fff;overflow:auto}
input[type=checkbox],input[type=radio]{margin:3px 3px 3px 4px;padding:0;border:0;background:none}input[type=range]{margin:2px;padding:0;border:0;background:none}input[type=hidden]{display:none}
fieldset{margin:0 2px;padding:.35em .75em .625em;border:2px groove #C0C0C0;min-width:min-content}legend{padding:0 2px}
dialog{display:none;position:absolute;inset-inline-start:0;inset-inline-end:0;width:fit-content;height:fit-content;margin:auto;padding:1em;border:3px solid;background:#fff;color:#000}dialog[open]{display:block}dialog:modal{position:fixed;top:0;bottom:0;overflow:auto;max-width:calc(100% - 6px - 2em);max-height:calc(100% - 6px - 2em)}
table{display:table;border-spacing:2px;text-indent:0}thead,tbody,tfoot{display:table-row-group}tr{display:table-row}td,th{display:table-cell;padding:1px;vertical-align:middle}th{font-weight:700;text-align:center}caption{display:table-caption;text-align:center}
svg{overflow:hidden}svg:not(:root){overflow:hidden}img,video,canvas,iframe,svg{display:inline}iframe{border:2px inset}hr{border:1px inset;margin:.5em auto}
[hidden]{display:none}option,optgroup{display:none}summary{display:list-item}`;
const LADOS = ["top", "right", "bottom", "left"], ESTILOS_B = /^(none|hidden|solid|dashed|dotted|double|groove|ridge|inset|outset)$/;
const APELIDO = { "-webkit-backdrop-filter": "backdrop-filter", "-webkit-background-clip": "background-clip", "-webkit-text-fill-color": "text-fill-color", "-webkit-mask": "mask", "-webkit-mask-image": "mask-image", "-webkit-appearance": "appearance", "-webkit-user-select": "user-select", "-webkit-line-clamp": "line-clamp", "word-wrap": "overflow-wrap", "margin-inline-start": "margin-left", "margin-inline-end": "margin-right", "margin-block-start": "margin-top", "margin-block-end": "margin-bottom", "padding-inline-start": "padding-left", "padding-inline-end": "padding-right", "padding-block-start": "padding-top", "padding-block-end": "padding-bottom", "inset-inline-start": "left", "inset-inline-end": "right", "inset-block-start": "top", "inset-block-end": "bottom", "border-inline-start": "border-left", "border-inline-end": "border-right", "border-start-start-radius": "border-top-left-radius", "inline-size": "width", "block-size": "height", "min-inline-size": "min-width", "max-inline-size": "max-width", "min-block-size": "min-height", "grid-gap": "gap" };

/* separa por espaço (ou outro separador) fora de parênteses e aspas */
export function parte(s, sep = " ") {
  const r = []; let n = 0, a = "", at = "";
  for (let i = 0; i < s.length; i++) { const c = s[i]; if (a) { if (c === a) a = ""; } else if (c === '"' || c === "'") a = c; else if (c === "(") n++; else if (c === ")") n--;
    if (!n && !a && (c === sep || (sep === " " && c === "\n"))) { if (at) r.push(at); at = ""; } else at += c; }
  if (at) r.push(at); return r.map(x => x.trim()).filter(Boolean);
}
const quatro = v => { const p = parte(v); return [p[0], p[1] ?? p[0], p[2] ?? p[0], p[3] ?? p[1] ?? p[0]]; };
const CURTO = {
  margin: v => quatro(v).map((x, i) => ["margin-" + LADOS[i], x]), padding: v => quatro(v).map((x, i) => ["padding-" + LADOS[i], x]), inset: v => quatro(v).map((x, i) => [LADOS[i], x]),
  "margin-inline": v => dois(v, "margin-left", "margin-right"), "margin-block": v => dois(v, "margin-top", "margin-bottom"), "padding-inline": v => dois(v, "padding-left", "padding-right"), "padding-block": v => dois(v, "padding-top", "padding-bottom"), "inset-inline": v => dois(v, "left", "right"), "inset-block": v => dois(v, "top", "bottom"),
  "border-width": v => quatro(v).map((x, i) => [`border-${LADOS[i]}-width`, x]), "border-style": v => quatro(v).map((x, i) => [`border-${LADOS[i]}-style`, x]), "border-color": v => quatro(v).map((x, i) => [`border-${LADOS[i]}-color`, x]),
  border: v => LADOS.flatMap(l => borda(`border-${l}`, v)), "border-top": v => borda("border-top", v), "border-right": v => borda("border-right", v), "border-bottom": v => borda("border-bottom", v), "border-left": v => borda("border-left", v),
  "border-block": v => [...borda("border-top", v), ...borda("border-bottom", v)], "border-inline": v => [...borda("border-left", v), ...borda("border-right", v)],
  "border-radius": v => { const q = quatro(v.split("/")[0]); return ["top-left", "top-right", "bottom-right", "bottom-left"].map((k, i) => [`border-${k}-radius`, q[i]]); },
  outline: v => borda("outline", v), gap: v => dois(v, "row-gap", "column-gap"), overflow: v => dois(v, "overflow-x", "overflow-y"), "overscroll-behavior": () => [],
  flex: v => { if (v === "none") v = "0 0 auto"; else if (v === "auto") v = "1 1 auto"; else if (v === "initial") v = "0 1 auto"; const p = parte(v), n = p.filter(x => /^[\d.]+$/.test(x)), b = p.find(x => !/^[\d.]+$/.test(x)); return [["flex-grow", n[0] ?? "1"], ["flex-shrink", n[1] ?? "1"], ["flex-basis", b ?? (n[2] ? "0px" : "0px")]]; },
  "flex-flow": v => parte(v).map(x => [x.startsWith("row") || x.startsWith("col") ? "flex-direction" : "flex-wrap", x]),
  "place-items": v => dois(v, "align-items", "justify-items"), "place-content": v => dois(v, "align-content", "justify-content"), "place-self": v => dois(v, "align-self", "justify-self"),
  font: v => { const p = parte(v), r = [["font-style", "normal"], ["font-weight", "400"], ["line-height", "normal"]]; let i = 0; for (; i < p.length; i++) { if (p[i] === "italic") r[0][1] = "italic"; else if (/^(\d00|bold|normal)$/.test(p[i])) r[1][1] = p[i]; else break; } const [t, l] = parte(p[i], "/"); r.push(["font-size", t]); if (l) r[2][1] = l; r.push(["font-family", p.slice(i + 1).join(" ")]); return r; },
  background: v => { const cam = parte(v, ","), ult = cam.at(-1); const im = [], r = [["background-color", "transparent"], ["background-size", "auto"], ["background-position", "0% 0%"], ["background-repeat", "repeat"], ["background-clip", "border-box"]];
    for (const c of cam) { const g = parte(c).find(x => /gradient\(|^url\(/.test(x)); if (g) im.push(g); } r.push(["background-image", im.length ? im.join(",") : "none"]);
    const resto = parte(ult).filter(x => !/gradient\(|^url\(/.test(x)); const pos = []; let barra = false; for (const x of resto) { if (/^(no-repeat|repeat|repeat-x|repeat-y)$/.test(x)) r[3][1] = x; else if (/^(padding-box|border-box|content-box|text)$/.test(x)) r[4][1] = x; else if (x === "none") continue; else if (x === "/") barra = true; else if (/^(-?[\d.]+(px|%|rem|em)|0|center|left|right|top|bottom|calc\(.*|auto|cover|contain)(\/.+)?$/.test(x)) { const [a, b] = parte(x, "/"); if (barra) { r[1][1] = (r[1][1] === "auto" ? "" : r[1][1] + " ") + a; } else pos.push(a); if (b) { r[1][1] = b; barra = true; } } else r[0][1] = x; } if (pos.length) r[2][1] = pos.join(" "); return r; },
  "list-style": v => [["list-style-type", v.includes("none") ? "none" : v]], "text-decoration": v => [["text-decoration", v]],
  "grid-area": v => { const p = parte(v, "/"); return [["grid-row-start", p[0]], ["grid-column-start", p[1] ?? "auto"], ["grid-row-end", p[2] ?? "auto"], ["grid-column-end", p[3] ?? "auto"]]; },
  "grid-column": v => { const p = parte(v, "/"); return [["grid-column-start", p[0]], ["grid-column-end", p[1] ?? "auto"]]; }, "grid-row": v => { const p = parte(v, "/"); return [["grid-row-start", p[0]], ["grid-row-end", p[1] ?? "auto"]]; },
  transition: v => [["transition", v]], animation: v => [["animation", v], ["animation-delay", ""], ["animation-name", ""], ["animation-duration", ""]],
};
const dois = (v, a, b) => { const p = parte(v); return [[a, p[0]], [b, p[1] ?? p[0]]]; };
function borda(k, v) { let w = "medium", s = "none", c = "currentcolor"; for (const x of parte(v)) { if (ESTILOS_B.test(x)) s = x; else if (/^([\d.]+[a-z]*|thin|medium|thick|calc\(.*|max\(.*|min\(.*)$/.test(x)) w = x; else c = x; } return [[k + "-width", w], [k + "-style", s], [k + "-color", c]]; }
const expansoes = new Map();
function expande(k, v) { k = APELIDO[k] || k; const f = CURTO[k]; if (!f) return [[k, v]]; const ch = k + "|" + v; let r = expansoes.get(ch); if (!r) { r = /^(inherit|initial|unset|revert)$/.test(v) ? f(k === "font" ? "400 1px/1 x" : "0").map(([a]) => [a, v]) : f(v); expansoes.set(ch, r); } return r; }

/* ---------- contas: calc, min, max, clamp, env e as unidades. O resultado é uma função (ctx, base) ---------- */
const contas = new Map();
export function conta(s) {
  let r = contas.get(s); if (r !== undefined) return r;
  let i = 0; const pula = () => { while (s[i] === " " || s[i] === "\n") i++; };
  const num = () => {
    pula();
    if (s[i] === "(") { i++; const v = soma(); pula(); i++; return v; }
    if (s[i] === "-" && /[a-z(]/.test(s[i + 1])) { i++; const v = num(); return v && { f: (c, b) => -v.f(c, b), p: v.p }; }
    const f = s.slice(i).match(/^([a-z-]+)\(/i);
    if (f) { i += f[0].length; const n = f[1].toLowerCase();
      if (n === "env") { const k = s.slice(i).match(/^\s*([\w-]+)\s*/); i += k[0].length; let alt = null; if (s[i] === ",") { i++; alt = soma(); } pula(); i++; return { f: (c, b) => c.env[k[1]] ?? (alt ? alt.f(c, b) : 0), p: false }; }
      const a = []; do { a.push(soma()); pula(); } while (s[i++] === ","); if (a.some(x => !x)) return null; const p = a.some(x => x.p), M = (c, b) => a.map(x => x.f(c, b));
      if (n === "calc") return a[0]; if (n === "min") return { f: (c, b) => Math.min(...M(c, b)), p }; if (n === "max") return { f: (c, b) => Math.max(...M(c, b)), p };
      if (n === "clamp") return { f: (c, b) => { const [x, y, z] = M(c, b); return Math.max(x, Math.min(y, z)); }, p }; if (n === "round") return { f: (c, b) => { const [x, y] = M(c, b); return Math.round(x / y) * y; }, p }; if (n === "abs") return { f: (c, b) => Math.abs(a[0].f(c, b)), p };
      return null; }
    const m = s.slice(i).match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)([a-z%]*)/i); if (!m) return null; i += m[0].length; const n = +m[1];
    switch (m[2].toLowerCase()) { case "": case "px": case "ms": case "deg": return { f: () => n, p: false, u: m[2] === "" }; case "s": return { f: () => n * 1000, p: false }; case "%": return { f: (_, b) => b === undefined || b === null ? NaN : n * b / 100, p: true }; case "rem": return { f: c => n * c.rem, p: false }; case "em": return { f: c => n * c.fs, p: false }; case "ch": return { f: c => n * c.ch(), p: false }; case "ex": return { f: c => n * c.fs * .5, p: false }; case "pt": return { f: () => n * 4 / 3, p: false };
      case "vw": case "svw": case "dvw": return { f: c => n * c.vw / 100, p: false }; case "vh": case "dvh": case "svh": case "lvh": return { f: c => n * c.vh / 100, p: false }; case "vmin": return { f: c => n * Math.min(c.vw, c.vh) / 100, p: false }; case "vmax": return { f: c => n * Math.max(c.vw, c.vh) / 100, p: false }; case "cqw": case "cqi": return { f: c => n * c.cq() / 100, p: false }; case "turn": return { f: () => n * 360, p: false }; default: return null; } };
  const mult = () => { let a = num(); for (;;) { pula(); const o = s[i]; if (!a || (o !== "*" && o !== "/")) return a; i++; const x = a, b = num(); if (!b) return null; a = o === "*" ? { f: (c, q) => x.f(c, q) * b.f(c, q), p: x.p || b.p } : { f: (c, q) => x.f(c, q) / b.f(c, q), p: x.p || b.p }; } };
  const soma = () => { let a = mult(); for (;;) { pula(); const o = s[i]; if (!a || (o !== "+" && o !== "-")) return a; i++; const x = a, b = mult(); if (!b) return null; a = o === "+" ? { f: (c, q) => x.f(c, q) + b.f(c, q), p: x.p || b.p } : { f: (c, q) => x.f(c, q) - b.f(c, q), p: x.p || b.p }; } };
  r = soma(); pula(); if (i < s.length) r = null; contas.set(s, r); return r;
}

/* ---------- cores ---------- */
const NOMES = { transparent: [0, 0, 0, 0], black: [0, 0, 0, 1], white: [255, 255, 255, 1], red: [255, 0, 0, 1], none: null };
const cores = new Map();
export function rgba(s) {
  let r = cores.get(s); if (r !== undefined) return r; r = null; const t = s.trim().toLowerCase();
  if (t in NOMES) r = NOMES[t];
  else if (t[0] === "#") { const h = t.slice(1), l = h.length < 6 ? [...h].map(c => c + c).join("") : h; r = [0, 2, 4].map(i => parseInt(l.slice(i, i + 2), 16)).concat(l.length > 6 ? parseInt(l.slice(6, 8), 16) / 255 : 1); }
  else if (/^rgba?\(/.test(t)) { const p = t.slice(t.indexOf("(") + 1, -1).split(/[\s,/]+/).filter(Boolean).map(x => x.endsWith("%") ? parseFloat(x) / 100 : +x); r = [p[0], p[1], p[2], p[3] ?? 1]; }
  else if (t.startsWith("color-mix(")) {
    const [, a, b] = parte(t.slice(10, -1), ",").map(x => x.trim()), le = x => { const p = parte(x), k = p.find(y => y.endsWith("%")); return [rgba(p.filter(y => y !== k).join(" ")), k ? parseFloat(k) / 100 : null]; };
    let [ca, pa] = le(a), [cb, pb] = le(b); if (pa === null) pa = pb === null ? .5 : 1 - pb; if (pb === null) pb = 1 - pa; const al = ca[3] * pa + cb[3] * pb; r = [0, 1, 2].map(i => al ? (ca[i] * ca[3] * pa + cb[i] * cb[3] * pb) / al : 0).concat(al);
  }
  cores.set(s, r); return r;
}
export const pinta = c => !c ? "transparent" : c[3] >= 1 ? "#" + c.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, "0")).join("") : `rgba(${c.slice(0, 3).map(Math.round).join(",")},${+c[3].toFixed(4)})`;
/* cor de uma propriedade, com currentcolor resolvido */
export const cor = (cs, v) => { if (!v || v === "none") return null; if (/currentcolor/i.test(v)) v = v.replace(/currentcolor/gi, cs.color); return rgba(v); };

const ATRIBUTOS_SVG = new Set(["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "stroke-dashoffset", "fill-rule", "clip-rule", "fill-opacity", "stroke-opacity", "opacity", "text-anchor", "font-size", "font-weight", "font-family", "letter-spacing", "stop-color", "stop-opacity", "color", "visibility", "dominant-baseline", "paint-order", "display"]);

export function fazEstilos({ REGRAS, CONDICOES }, doc, tela, extra = "") {
  const regras = []; let ordem = 0;
  const mais = (sels, decls, cond, origem) => { for (const t of sels) { let l; try { l = le(t); } catch (e) { console.warn("[pote] seletor ignorado:", t, String(e.message)); continue; } for (const sel of l) { const u = sel.partes.at(-1); regras.push({ sel, decls, cond, origem, peso: sel.peso, ordem: ordem++, el: u.el }); } } };
  const avulsas = t => [...t.matchAll(/([^{}]+)\{([^}]*)\}/g)].map(m => [m[1].trim(), m[2].split(/;(?![^(]*\))/).filter(x => x.includes(":")).map(d => { const i = d.indexOf(":"); return [d.slice(0, i).trim(), d.slice(i + 1).trim(), 0]; })]);
  for (const [s, d] of avulsas(AGENTE)) mais([s], d, -1, 0);
  for (const [s, d, c] of REGRAS) mais(s, d, c, 1);
  for (const [s, d] of avulsas(extra)) mais([s], d, -1, 1);
  /* a ordem final de cada regra e o que ela exige de quem está em volta: sem isso por fora, nem vale testar */
  regras.sort((a, b) => a.origem - b.origem || a.peso - b.peso || a.ordem - b.ordem).forEach((r, i) => { r.ordem = i; r.fora = []; const { partes, ligas } = r.sel; for (let k = partes.length - 2; k >= 0; k--) if (ligas[k] !== "+" && ligas[k] !== "~") { if (partes[k].id) r.fora.push("#" + partes[k].id); for (const c of partes[k].cls) r.fora.push("." + c); } });
  /* índice pelo último pedaço: id, classe, etiqueta ou "todos". Regra de outra tela (largura, tema) nem entra */
  const poe = (m, k, r) => { const l = m.get(k); if (l) l.push(r); else m.set(k, [r]); }, indice = () => ({ id: new Map(), cls: new Map(), tag: new Map(), todos: [] }); let ind = null;
  const separa = () => { ind = {}; for (const r of regras) { if (r.cond >= 0 && !CONDICOES[r.cond].includes("@container") && !condVale(r.cond)) continue; const u = r.sel.partes.at(-1), q = ind[u.el || ""] ||= indice(); if (u.id) poe(q.id, u.id, r); else if (u.cls.length) poe(q.cls, u.cls.at(-1), r); else if (u.tag) poe(q.tag, u.tag, r); else q.todos.push(r); } };
  /* ---------- o que precisa ser refeito quando algo muda ----------
     De cada nome usado nos seletores (classe, atributo, estado): em que lugar do seletor ele aparece.
     "ult": muda o próprio elemento; "meio": muda quem está dentro ou ao lado; "tem": está num :has(), e quem olha para dentro confere de novo */
  const usos = new Map(), usa = (k, onde, c) => { let u = usos.get(k); if (!u) usos.set(k, u = { ult: [], meio: [], tem: [] }); u[onde].push(c); };
  const ve = (s, onde) => s.partes.forEach((c, i) => { const o = onde === "tem" ? "tem" : i === s.partes.length - 1 ? onde || "ult" : "meio"; if (c.id) usa("#" + c.id, o, c); for (const k of c.cls) usa("." + k, o, c); for (const a of c.at) usa("[" + a[0] + "]", o, c); for (const [n, a] of c.ps) { usa(":" + n, o, c); if (Array.isArray(a) && a[0]?.partes) for (const x of a) ve(x, n === "has" ? "tem" : o); } });
  for (const r of regras) ve(r.sel);
  const ESTADO = { disabled: [":disabled", ":enabled"], placeholder: [":placeholder-shown"], href: [":link", ":any-link"], open: [":modal"] };
  let temMudou = false, apertados = new Set(), foco = null;
  const caminho = el => { for (let p = el.parentNode; p && !p._den; p = p.parentNode) p._den = true; };
  const parecido = (el, c) => (!c.tag || c.tag === el.localName) && (!c.id || c.id === el.at.id) && c.cls.every(k => el.classes.has(k));
  function afeta(el, k, confere) {
    const u = usos.get(k); if (!u) return; if (u.tem.length) temMudou = true;
    if (u.ult.length && (!confere || u.ult.some(c => parecido(el, c)))) { el._s = 1; caminho(el); }
    if (u.meio.length && (!confere || u.meio.some(c => parecido(el, c)))) { const p = el.parentNode || el; p._fil |= 1; p._den = true; caminho(p); }
  }
  doc.aoSujar = (el, tipo, nome, velho) => {
    if (!el || el.nodeType !== 1) return void est.caixas++; const s = el.svg && !(el.localName === "svg" && !el.parentNode?.svg);   // dentro de um desenho, o lugar das caixas não muda
    if (s) { let r = el; r._forma = null; while (r.parentNode?.svg) { r = r.parentNode; r._forma = null; } r._mexido = true; est.desenhos.add(r); } else est.caixas++;
    if (tipo === "attributes") {
      el._s = 1; if (!s && !/^(class|style|id|tabindex|role|aria-.*)$/.test(nome) && (!nome.startsWith("data-") || el._achB?.length || el._achA?.length)) el._mud = 1;
      if (nome === "class") { const a = new Set((velho || "").split(/\s+/)), b = el.classes.set; for (const k of a) if (k && !b.has(k)) afeta(el, "." + k); for (const k of b) if (!a.has(k)) afeta(el, "." + k); }
      else if (nome === "id") { if (velho) afeta(el, "#" + velho); if (el.at.id) afeta(el, "#" + el.at.id); } else if (nome !== "style") { afeta(el, "[" + nome.toLowerCase() + "]"); for (const k of ESTADO[nome] || []) afeta(el, k); }
      if (nome === "class" || nome === "id") est.volta++;
    } else if (tipo === "childList") { el._s = 1; el._mud = 1; el._fil |= 2; temMudou = true; if (!s) est.volta++; else if (comTem(el)) est.caixas++; caminho(el); return; }
    else if (tipo === "valor") { el._s = 1; el._mud = 1; afeta(el, ":checked"); afeta(el, ":placeholder-shown"); }
    else if (tipo === "letra") est.letras = -1; else if (tipo === "abriu") est.limpo = ""; else if (tipo === "anima" || tipo === "x") return;
    if (s && temMudou) est.caixas++; caminho(el);
  };
  const comTem = el => { for (const f of el.children) { for (const k of f.classes.set) if (usos.get("." + k)?.tem.length) return true; if (comTem(f)) return true; } return false; };
  /* dedo e foco: compara com a última vez */
  function estados() {
    const a = doc.apertados; if (a !== apertados) { for (const e of apertados) if (!a.has(e)) afeta(e, ":active", true); for (const e of a) if (!apertados.has(e)) afeta(e, ":active", true); apertados = a; }
    const f = doc.activeElement; if (f !== foco) { for (const e of [foco, f]) if (e) { afeta(e, ":focus"); afeta(e, ":focus-visible"); for (let p = e; p && p.nodeType === 1; p = p.parentNode) afeta(p, ":focus-within", true); } foco = f; }
  }
  /* ids e classes de quem está em volta */
  const SO = new Set(); const emVolta = el => { const p = el.parentNode; if (!p || p.nodeType !== 1) return SO; if (p._volta && p._voltaV === est.volta) return p._volta; let s = emVolta(p); const c = p.classes.set; if (c.size || p.at.id) { s = new Set(s); if (p.at.id) s.add("#" + p.at.id); for (const k of c) s.add("." + k); } p._volta = s; p._voltaV = est.volta; return s; };
  let midias = null, ctxBase = null, raizes = new Map();
  const condVale = (c, el) => {
    if (c < 0) return true; if (midias[c] !== undefined && midias[c] !== null) return midias[c];
    const t = CONDICOES[c], ps = t.split(" && "), m = ps.filter(x => x.startsWith("@media")).every(x => casaMidia(x, tela)), k = ps.filter(x => x.startsWith("@container"));
    if (!k.length || !m) return midias[c] = m;
    midias[c] = null; est.conteiner = true; let p = el.parentNode; while (p && p._cont === undefined) p = p.parentNode; if (!p) return false;
    return k.every(x => { const q = x.match(/\((max|min)-width:([^)]+)\)/), lim = conta(q[2]).f(ctxBase); return q[1] === "max" ? p._cont <= lim : p._cont >= lim; });
  };
  const acha = (el, pe) => {
    const q = ind[pe || ""]; if (!q) return NENHUMA; const r = [], volta = emVolta(el);
    const ve = l => { if (l) fora: for (let i = 0; i < l.length; i++) { const x = l[i], f = x.fora; for (let j = 0; j < f.length; j++) if (!volta.has(f[j])) continue fora; if (condVale(x.cond, el) && casa(el, x.sel)) r.push(x); } };
    if (el.at.id) ve(q.id.get(el.at.id)); if (q.cls.size) for (const k of el.classes.set) ve(q.cls.get(k)); ve(q.tag.get(el.localName)); ve(q.todos);
    return r.length > 1 ? r.sort((a, b) => a.ordem - b.ordem) : r;
  }, NENHUMA = [], iguais = (a, b) => a && a.length === b.length && a.every((x, i) => x === b[i]);
  const troca = (v, vars, fundo = 0) => {
    if (fundo > 20) return null;
    for (let i; (i = v.indexOf("var(")) >= 0;) {
      let n = 1, k = i + 4; for (; n && k < v.length; k++) { if (v[k] === "(") n++; else if (v[k] === ")") n--; }
      const d = v.slice(i + 4, k - 1), vg = d.indexOf(","), nome = (vg < 0 ? d : d.slice(0, vg)).trim(); let x = vars[nome];
      if (x === undefined || x === "") { if (vg < 0) return null; x = troca(d.slice(vg + 1).trim(), vars, fundo + 1); } else if (x.includes("var(")) x = troca(x, vars, fundo + 1);
      if (x === null) return null; v = v.slice(0, i) + x + v.slice(k);
    }
    return v;
  };
  const ctx = cs => cs.ctx ||= { ...ctxBase, fs: cs.fs, ch: () => est.medeCh(cs), cq: () => { est.conteiner = true; return cs.cq ?? tela.w; } };
  function calcula(el, pai, achadas, pe) {
    const cs = {}, pv = pai ? pai.vars : {}; if (pai) for (const k of HERDA) cs[k] = pai[k]; else Object.assign(cs, { color: "#000", "font-family": "system-ui", "font-size": "16px", "font-weight": "400", "line-height": "normal", "text-align": "left", "white-space": "normal", fill: "black", stroke: "none", "stroke-width": "1", visibility: "visible" });
    const decls = [], imp = []; 
    if (el.svg && !pe) for (const k in el.at) if (ATRIBUTOS_SVG.has(k)) decls.push([k, el.at[k]]);
    for (const r of achadas) for (const d of r.decls) (d[2] ? imp : decls).push(d);
    if (!pe && el.at.style) for (const [k, [v, p]] of el.style.lista) (p ? imp : decls).push([k, v]);
    decls.push(...imp);
    let vars = pv; for (const [k, v] of decls) if (k[0] === "-" && k[1] === "-") { if (vars === pv) vars = Object.create(pv); vars[k] = v; }
    if (vars !== pv) for (const k of Object.keys(vars)) if (vars[k].includes("var(")) { const x = troca(vars[k], vars); vars[k] = x === null ? "" : x; }
    cs.vars = vars; cs.cq = pai?.cqf ?? pai?.cq;
    for (const [k, v0] of decls) {
      if (k[0] === "-" && k[1] === "-") continue; let v = v0; if (v.includes("var(")) { v = troca(v, vars); if (v === null) { for (const [a] of expande(k, "initial")) if (HERDA.includes(a)) { if (pai) cs[a] = pai[a]; } else delete cs[a]; continue; } }
      for (const [a, b] of expande(k, v)) { if (b === "inherit" || (b === "unset" && HERDA.includes(a))) { if (pai?.[a] === undefined) delete cs[a]; else cs[a] = pai[a]; } else if (b === "initial" || b === "unset" || b === "revert") delete cs[a]; else cs[a] = b; }
    }
    /* tamanho da letra primeiro: o resto pode depender dele */
    const pf = pai ? pai.fs : 16, q = cs["font-size"]; let fs = pf;
    if (q && !(pai && q === pai["font-size"])) { const c = q === "smaller" ? null : q === "larger" ? null : conta(q); fs = q === "smaller" ? pf / 1.2 : q === "larger" ? pf * 1.2 : q === "medium" ? 16 : c ? c.f({ ...ctxBase, fs: pf, ch: () => pf * .5, cq: () => cs.cq ?? tela.w }, pf) : pf; }
    cs.fs = fs; cs["font-size"] = fs + "px"; if (el === doc.documentElement && !pe) { ctxBase.rem = fs; cs.ctx = null; }
    for (const k of ["letter-spacing", "line-height", "text-indent"]) { const v = cs[k]; if (!v || v === "normal" || (pai && v === pai[k])) continue; const c = conta(v); if (!c) { cs[k] = undefined; continue; } if (k === "line-height" && c.u) continue; cs[k] = +c.f(ctx(cs), fs).toFixed(4) + "px"; }
    if (cs.color !== pai?.color && /currentcolor/i.test(cs.color)) cs.color = pai?.color || "#000"; 
    if (cs["font-weight"] === "bold") cs["font-weight"] = "700"; else if (cs["font-weight"] === "normal") cs["font-weight"] = "400"; else if (cs["font-weight"] === "bolder") cs["font-weight"] = +(pai?.["font-weight"] || 400) < 600 ? "700" : "900";
    return cs;
  }
  const est = {
    conteiner: false, caixas: 0, volta: 0, limpo: "", desenhos: new Set(), estados, medeCh: cs => cs.fs * .5, ctx, calcula, troca: (v, vars) => v.includes("var(") ? troca(v, vars) ?? "" : v,
    /* tela, tema ou letra mudou: nada do que foi guardado vale */
    confere(letras) {
      const k = JSON.stringify(tela), t = k !== est.limpo; if (!t && letras === est.letras) return; est.limpo = k; est.letras = letras; est.comeca(); raizes = new Map();
      if (t) { est.leva = (est.leva || 0) + 1; separa(); }   // leva: quando as regras que valem podem ter mudado. Letra medida muda só as contas
    },
    /* bits do que mudou em volta (1: tudo, 2: a fila de irmãos, 4: algo dentro de um :has). Devolve true se o estilo do elemento mudou */
    temMudou() { const v = temMudou; temMudou = false; return v ? 4 : 0; },
    renova(el, pai, f) {
      const ger = est.geracao, novo = el._ger !== ger; let mudou = false; el._ger = ger;
      if (el._leva !== est.leva || el._s || f & 1 || (f & 2 && el._usaIrm) || (f & 4 && el._usaTem)) {
        olhou.irmaos = olhou.tem = false; const a = acha(el, null), b = el.svg ? NENHUMA : acha(el, "before"), c = el.svg ? NENHUMA : acha(el, "after"); el._usaIrm = olhou.irmaos; el._usaTem = olhou.tem;
        if (!iguais(el._achB, b) || !iguais(el._achA, c)) { mudou = true; el._achB = b; el._achA = c; } el._ach = a; el._leva = est.leva; el._s = 0;
      } else if (!novo && el._csDe === pai) return false;
      const cs = est.de(el, pai, el._ach); el._csDe = pai; if (cs !== el._cs || novo) { el._cs = cs; mudou = true; } return mudou;
    },
    comeca() { midias = {}; est.conteiner = false; ctxBase = { rem: 16, fs: 16, ch: () => 8, vw: tela.w, vh: tela.h, env: { "safe-area-inset-top": tela.topo, "safe-area-inset-bottom": tela.pe, "safe-area-inset-left": tela.lados, "safe-area-inset-right": tela.lados } }; est.geracao = (est.geracao || 0) + 1; },
    /* irmãos iguais repartem o mesmo estilo: a conta é feita uma vez só */
    de(el, pai, a = acha(el, null)) {
      let ch = el.svg ? "s" : ""; for (const r of a) ch += r.ordem + ","; if (el.at.style) ch += "|" + el.at.style; if (el._cont !== undefined) ch += "|c" + el._cont; if (el.svg) for (const k in el.at) if (ATRIBUTOS_SVG.has(k)) ch += "|" + k + "=" + el.at[k];
      if (!pai) { let cs = raizes.get(ch); if (!cs) raizes.set(ch, cs = calcula(el, null, a)); ctxBase.rem = cs.fs; return cs; }
      const m = pai._f ||= new Map(); let cs = m.get(ch); if (!cs) { m.set(ch, cs = calcula(el, pai, a)); if (cs["container-type"] === "inline-size") cs.cqf = el._cont; } return cs;
    },
    pseudo(el, pe, cs) { const a = (pe === "before" ? el._achB : pe === "after" ? el._achA : null) || acha(el, pe); if (!a.length) return null; const m = cs._f2 ||= new Map(), ch = pe + a.map(x => x.ordem); let r = m.get(ch); if (!r) m.set(ch, r = calcula(el, cs, a, pe)); return (pe === "before" || pe === "after") && (!r.content || r.content === "none" || r.content === "normal") ? null : r; },
    /* comprimento em pontos. Sem valor, "auto" ou por cento sem base: NaN */
    len(cs, k, base) { const v = cs[k]; if (v === undefined || v === "auto" || v === "none") return NaN; const c = conta(v); return c ? c.f(ctx(cs), base) : NaN; },
    valor(cs, v, base) { const c = conta(v); return c ? c.f(ctx(cs), base) : NaN; },
  };
  return est;
}
