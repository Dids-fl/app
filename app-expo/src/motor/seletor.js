/* seletores do CSS: servem para o querySelector das regras do app e para achar o estilo de cada elemento */
const cache = new Map();
export function cortaSel(s) {
  const r = []; let n = 0, a = "", at = "";
  for (const c of s) { if (a) { if (c === a) a = ""; } else if (c === '"' || c === "'") a = c; else if (c === "(" || c === "[") n++; else if (c === ")" || c === "]") n--;
    if (c === "," && !n && !a) { r.push(at); at = ""; } else at += c; }
  r.push(at); return r.map(x => x.trim());
}
const nome = /^(?:\\.|[\w-]|[^\x00-\x7f])+/;
const PSEUDO_EL = new Set(["before", "after", "placeholder", "backdrop", "marker", "-webkit-details-marker", "-webkit-scrollbar", "-webkit-search-cancel-button", "-webkit-search-decoration", "-webkit-inner-spin-button", "-webkit-outer-spin-button", "-webkit-calendar-picker-indicator", "-webkit-date-and-time-value", "-webkit-slider-thumb", "-webkit-slider-runnable-track", "-webkit-resizer", "-webkit-file-upload-button", "file-selector-button", "-moz-range-thumb", "-moz-range-track", "-moz-range-progress", "selection"]);
function nth(a) {
  a = a.trim(); if (a === "odd") return [2, 1]; if (a === "even") return [2, 0];
  const m = a.replace(/\s/g, "").match(/^([+-]?\d*)n([+-]\d+)?$/); return m ? [m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : +m[1], +(m[2] || 0)] : [0, +a];
}
/* um pedaço simples ("button.pr[x]:disabled") por vez, da esquerda para a direita, com a ligação entre eles */
function le1(s) {
  const partes = [], ligas = []; let i = 0, liga = null;
  const espaco = () => { const k = i; while (s[i] === " " || s[i] === "\n") i++; return i > k; };
  espaco(); if (">+~".includes(s[i])) { liga = s[i++]; espaco(); }
  const inicio = liga;
  for (;;) {
    const c = { tag: null, id: null, cls: [], at: [], ps: [], el: null };
    for (;;) {
      const r = s[i];
      if (r === "*") { i++; continue; }
      if (r === "." || r === "#") { const m = s.slice(i + 1).match(nome)[0]; if (r === ".") c.cls.push(m); else c.id = m; i += m.length + 1; continue; }
      if (r === "[") { const f = s.indexOf("]", i), m = s.slice(i + 1, f).match(/^\s*([\w-]+)\s*(?:([~^$*|]?=)\s*(?:"([^"]*)"|'([^']*)'|([^\s\]]+)))?\s*i?$/); c.at.push([m[1].toLowerCase(), m[2] || "", m[3] ?? m[4] ?? m[5] ?? ""]); i = f + 1; continue; }
      if (r === ":") {
        const duplo = s[i + 1] === ":"; i += duplo ? 2 : 1; const m = s.slice(i).match(nome)[0]; i += m.length; let arg = null;
        if (s[i] === "(") { let n = 1, k = i + 1; for (; n; k++) { if (s[k] === "(") n++; else if (s[k] === ")") n--; } arg = s.slice(i + 1, k - 1); i = k; }
        if (duplo || PSEUDO_EL.has(m)) { c.el = m; continue; }
        c.ps.push([m, /^(is|not|where|has|matches)$/.test(m) ? le(arg) : m.startsWith("nth-") ? nth(arg.replace(/\s+of\s+.*/, "")) : arg]); continue;
      }
      const m = r && s.slice(i).match(nome); if (m) { c.tag = m[0].toLowerCase(); i += m[0].length; continue; }
      break;
    }
    partes.push(c);
    const sp = espaco(); if (i >= s.length) break;
    if (">+~".includes(s[i])) { ligas.push(s[i++]); espaco(); } else if (sp) ligas.push(" "); else throw new Error("Seletor que o motor não lê: " + s);
  }
  return { partes, ligas, inicio, peso: peso(partes) };
}
function peso(partes) {
  let a = 0, b = 0, c = 0;
  for (const p of partes) { if (p.id) a++; b += p.cls.length + p.at.length; if (p.tag) c++; if (p.el) c++;
    for (const [n, arg] of p.ps) { if (n === "where") continue; if (Array.isArray(arg) && arg[0]?.partes) { const m = Math.max(...arg.map(x => x.peso)); a += Math.floor(m / 1e6); b += Math.floor(m / 1e3) % 1e3; c += m % 1e3; } else b++; } }
  return a * 1e6 + b * 1e3 + c;
}
export const le = s => { let r = cache.get(s); if (!r) cache.set(s, r = cortaSel(s).map(le1)); return r; };

/* o que a última procura precisou olhar fora do próprio elemento e de quem o contém */
export const olhou = { irmaos: false, tem: false };
const irmaos = e => e.parentNode ? e.parentNode.children : [e];
const campo = e => e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.tagName === "SELECT";
const POR_LUGAR = new Set(["first-child", "last-child", "only-child", "first-of-type", "last-of-type", "nth-child", "nth-last-child", "empty"]);
function pseudo(e, n, arg, doc) {
  if (POR_LUGAR.has(n)) olhou.irmaos = true;
  switch (n) {
    case "not": return !arg.some(x => casa(e, x));
    case "is": case "where": case "matches": return arg.some(x => casa(e, x));
    case "has": olhou.tem = true; return arg.some(x => tem(e, x));
    case "first-child": return irmaos(e)[0] === e;
    case "last-child": return irmaos(e).at(-1) === e;
    case "only-child": return irmaos(e).length === 1;
    case "first-of-type": return irmaos(e).find(x => x.tagName === e.tagName) === e;
    case "last-of-type": return irmaos(e).findLast(x => x.tagName === e.tagName) === e;
    case "nth-child": { const i = irmaos(e).indexOf(e) + 1; return conta(arg, i); }
    case "nth-last-child": { const l = irmaos(e); return conta(arg, l.length - l.indexOf(e)); }
    case "empty": return !e.childNodes.length;
    case "root": return e === doc.documentElement;
    case "disabled": return e.hasAttribute("disabled");
    case "enabled": return !e.hasAttribute("disabled");
    case "checked": return !!e.checked;
    case "active": return doc.apertados.has(e);
    case "focus": return doc.activeElement === e;
    case "focus-visible": return doc.activeElement === e && campo(e);
    case "focus-within": return e.contains(doc.activeElement) && doc.activeElement !== doc.body;
    case "placeholder-shown": return e.hasAttribute("placeholder") && !e.value;
    case "modal": return e.tagName === "DIALOG" && e.open;
    case "scope": return doc.escopo === e;
    case "hover": case "fullscreen": case "target": case "visited": case "invalid": case "autofill": case "-webkit-autofill": case "user-invalid": return false;
    case "link": case "any-link": return e.tagName === "A" && e.hasAttribute("href");
    default: throw new Error("Pseudo que o motor não conhece: " + n);
  }
}
const conta = ([a, b], i) => a === 0 ? i === b : (i - b) % a === 0 && (i - b) / a >= 0;
export function casa1(e, c) {
  if (c.tag && c.tag !== e.localName) return false;
  if (c.id && c.id !== e.at.id) return false;
  const cl = c.cls, at = c.at, ps = c.ps;
  if (cl.length) { const s = e.classes.set; for (let i = 0; i < cl.length; i++) if (!s.has(cl[i])) return false; }
  if (at.length) for (const [n, op, v] of at) {
    const x = e.at[n]; if (x === undefined) return false;
    if (op === "=" ? x !== v : op === "^=" ? !x.startsWith(v) : op === "$=" ? !x.endsWith(v) : op === "*=" ? !x.includes(v) : op === "~=" ? !x.split(/\s+/).includes(v) : false) return false;
  }
  if (ps.length) for (const [n, arg] of ps) if (!pseudo(e, n, arg, e.ownerDocument)) return false;
  return true;
}
function sobe(e, sel, k) {
  if (k < 0) return true;
  const c = sel.partes[k], l = sel.ligas[k];
  if (l === ">") { const p = e.parentNode; return !!p && p.nodeType === 1 && casa1(p, c) && sobe(p, sel, k - 1); }
  if (l === " ") { for (let p = e.parentNode; p && p.nodeType === 1; p = p.parentNode) if (casa1(p, c) && sobe(p, sel, k - 1)) return true; return false; }
  olhou.irmaos = true; let p = e.previousElementSibling;
  if (l === "+") return !!p && casa1(p, c) && sobe(p, sel, k - 1);
  for (; p; p = p.previousElementSibling) if (casa1(p, c) && sobe(p, sel, k - 1)) return true;
  return false;
}
/* ":has(...)": procura a partir do próprio elemento */
function tem(e, sel) {
  const ult = sel.partes.length - 1, ini = sel.inicio || " ";
  const ok = x => { if (!casa1(x, sel.partes[ult])) return false; return desce(x, ult - 1); };
  const desce = (x, k) => {
    const l = k < 0 ? ini : sel.ligas[k], fim = y => k < 0 ? y === e : casa1(y, sel.partes[k]) && desce(y, k - 1);
    if (l === ">") return !!x.parentNode && fim(x.parentNode);
    if (l === " ") { for (let p = x.parentNode; p && p.nodeType === 1; p = p.parentNode) if (fim(p)) return true; return false; }
    if (l === "+") return !!x.previousElementSibling && fim(x.previousElementSibling);
    for (let p = x.previousElementSibling; p; p = p.previousElementSibling) if (fim(p)) return true; return false;
  };
  const anda = x => { for (const f of x.children) { if (ok(f) || anda(f)) return true; } return false; };
  if (ini === ">" || ini === " ") return anda(e);
  for (let s = e.nextElementSibling; s; s = s.nextElementSibling) { if (ok(s) || anda(s)) return true; if (ini === "+") break; }
  return false;
}
export const casa = (e, sel) => casa1(e, sel.partes.at(-1)) && sobe(e, sel, sel.partes.length - 2);
