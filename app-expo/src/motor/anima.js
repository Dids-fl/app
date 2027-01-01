/* animações do estilo.css viradas em tabelas de quadros: aqui se calcula tudo antes; o celular só percorre a tabela.
   Linha do tempo de um elemento: { id, P, antes: {m, o, …}, L, depois: {…} }: toca `antes` uma vez (P ms) e, se houver, repete `depois` (L ms) */
import { parte, rgba, conta } from "./estilo.js";
import { IDENT, passo, vezes } from "./caminho.js";

const curvas = new Map();
function bezier(x1, y1, x2, y2) {
  const f = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  return x => { if (x <= 0) return 0; if (x >= 1) return 1; let a = 0, b = 1, t = x; for (let i = 0; i < 24; i++) { const v = f(x1, x2, t); if (Math.abs(v - x) < 1e-5) break; if (v < x) a = t; else b = t; t = (a + b) / 2; } return f(y1, y2, t); };
}
export function curva(s) {
  let r = curvas.get(s); if (r) return r;
  const m = s.match(/^cubic-bezier\(([^)]+)\)/), n = { linear: null, ease: [.25, .1, .25, 1], "ease-in": [.42, 0, 1, 1], "ease-out": [0, 0, .58, 1], "ease-in-out": [.42, 0, .58, 1] }, st = s.match(/^steps\((\d+)/);
  r = m ? bezier(...m[1].split(",").map(Number)) : st ? (k => x => Math.min(1, Math.floor(x * k) / k))(+st[1]) : s === "linear" ? x => x : bezier(...(n[s] || n.ease)); curvas.set(s, r); return r;
}
const tempo = (s, cs, est) => { const v = est.valor(cs, s); return v === v ? v : 0; };
/* "respira 3.2s ease-in-out .25s infinite" */
export function leAnimacao(cs, est) {
  const a = cs.animation; if (!a || a === "none") return []; const r = [];
  for (const p of parte(a, ",")) { const q = { dur: 0, atraso: 0, vezes: 1, dir: "normal", fica: "none", curva: "ease", nome: "" }; let t = 0;
    for (const x of parte(p)) { if (/^(-?[\d.]+m?s|calc\(.*)$/.test(x)) { if (t++) q.atraso = tempo(x, cs, est); else q.dur = tempo(x, cs, est); } else if (/^(ease|linear|ease-in|ease-out|ease-in-out)$|^(cubic-bezier|steps)\(/.test(x)) q.curva = x; else if (x === "infinite") q.vezes = Infinity; else if (/^[\d.]+$/.test(x)) q.vezes = +x; else if (/^(normal|reverse|alternate|alternate-reverse)$/.test(x)) q.dir = x; else if (/^(none|forwards|backwards|both)$/.test(x)) q.fica = x; else if (!/^(running|paused)$/.test(x)) q.nome = x; }
    if (q.nome && q.nome !== "none") r.push(q); }
  const d = cs["animation-delay"]; if (d && r[0]) r[0].atraso = tempo(d, cs, est); const u = cs["animation-duration"]; if (u && r[0]) r[0].dur = tempo(u, cs, est); return r;
}
/* transform do estilo em matriz, com a origem já dentro. w e h: tamanho da caixa; o: origem */
export function matriz(cs, v, est, w, h, o = [0, 0]) { if (!v || v === "none") return IDENT; return emVolta(lista(cs, v, est, w, h).reduce((m, [n, a]) => vezes(m, passo(n, a)), IDENT), o); }
export const emVolta = (m, [x, y]) => x || y ? vezes(vezes([1, 0, 0, 1, x, y], m), [1, 0, 0, 1, -x, -y]) : m;
const lista = (cs, v, est, w, h) => !v || v === "none" ? [] : parte(v).map(p => { const i = p.indexOf("("), n = p.slice(0, i); return [n, parte(p.slice(i + 1, -1), ",").map((x, k) => { const q = est.valor(cs, x, /^translate/.test(n) ? (n === "translateY" || k ? h : w) : undefined); return q === q ? q : 0; })]; });
function entre(a, b, k) {   // mistura de dois transforms: passo a passo quando são do mesmo tipo
  if (!a.length && !b.length) return IDENT; const base = (l, m) => l.length ? l : m.map(([n, v]) => [n, v.map(() => /^scale/.test(n) ? 1 : 0)]); a = base(a, b); b = base(b, a);
  const par = l => l.map(([n, v]) => n === "scale" ? [n, [v[0], v[1] ?? v[0]]] : n === "translate" ? [n, [v[0], v[1] || 0]] : [n, v]), x = par(a), y = par(b), L = Math.max(x.length, y.length); let m = IDENT, igual = true; for (let i = 0; i < L; i++) if (x[i] && y[i] && x[i][0] !== y[i][0]) igual = false;
  if (igual) { for (let i = 0; i < L; i++) { const p = x[i] || [y[i][0], y[i][1].map(() => /^scale/.test(y[i][0]) ? 1 : 0)], q = y[i] || [x[i][0], x[i][1].map(() => /^scale/.test(x[i][0]) ? 1 : 0)]; m = vezes(m, passo(p[0], p[1].map((v, j) => v + ((q[1][j] ?? v) - v) * k))); } return m; }
  const M = l => l.reduce((m, [n, v]) => vezes(m, passo(n, v)), IDENT), p = M(a), q = M(b); return p.map((v, i) => v + (q[i] - v) * k);
}
const mistura = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
/* o que se anima e como vira número */
const TIPOS = {
  transform: { c: "m", le: (v, c) => lista(c.cs, v, c.est, c.w, c.h), mix: (a, b, k, c) => emVolta(entre(a, b, k), c.o) },
  opacity: { c: "o", le: v => [+v], mix: mistura }, "stroke-dashoffset": { c: "d", le: (v, c) => [c.est.valor(c.cs, v, 100) || 0], mix: mistura },
  top: { c: "y", le: (v, c) => [c.est.valor(c.cs, v, c.ph) || 0], mix: mistura }, width: { c: "w", le: (v, c) => [c.est.valor(c.cs, v, c.pw) || 0], mix: mistura },
  "background-color": { c: "f", le: v => rgba(v) || [0, 0, 0, 0], mix: mistura }, "box-shadow": { c: "s", le: (v, c) => { const p = parte(v === "none" ? "inset 0 0 0 0 transparent" : v), q = rgba(p.find(x => /^(#|rgb|color|transp)/.test(x)) || "transparent") || [0, 0, 0, 0], n = p.filter(x => /^-?[\d.]/.test(x)).map(x => c.est.valor(c.cs, x)); return [n[3] || 0, ...q]; }, mix: mistura },
};
export const CANAIS = ["m", "o", "d", "y", "w", "f", "s"];
/* valores de um quadro-chave em uma fração da animação (0 a 1, já com a curva de cada trecho) */
function trilhas(q, quadros, c, base) {
  const t = {}; for (const [ons, ds] of quadros) { const dd = Object.fromEntries(ds.map(d => [d[0], d[1]])); for (const on of ons) for (const [k, v] of ds) if (TIPOS[k]) (t[k] ||= []).push([on / 100, TIPOS[k].le(c.est.troca(v, c.cs.vars), c), dd["animation-timing-function"] || q.curva]); }
  for (const k in t) { t[k].sort((a, b) => a[0] - b[0]); const b = TIPOS[k].le(base[k] ?? (k === "opacity" ? "1" : k === "transform" ? "none" : "0"), c); if (t[k][0][0] > 0) t[k].unshift([0, b, q.curva]); if (t[k].at(-1)[0] < 1) t[k].push([1, b, q.curva]); } return t;
}
const noPonto = (k, l, x, c) => { let i = 0; while (i < l.length - 2 && x >= l[i + 1][0]) i++; const a = l[i], b = l[i + 1] || a, s = b[0] - a[0]; return TIPOS[k].mix(a[1], b[1], s ? curva(a[2])(Math.max(0, Math.min(1, (x - a[0]) / s))) : 1, c); };
const PASSO = 1000 / 60;

/* junta as animações do estilo (nessa ordem, a última vence) em uma linha do tempo. c: { cs, est, w, h, o, pw, ph } ; base: valores parados */
export function linhaDoTempo(anims, QUADROS, c, base) {
  const l = anims.filter(a => QUADROS[a.nome] && a.dur > 0).map(a => ({ a, t: trilhas(a, QUADROS[a.nome], c, base), fim: a.atraso + a.dur * a.vezes })); if (!l.length) return null;
  const fixos = l.filter(x => x.fim !== Infinity), sem = l.filter(x => x.fim === Infinity), P = Math.max(0, ...fixos.map(x => x.fim), ...sem.map(x => x.a.atraso)), L = sem.length ? sem[0].a.dur * (/alternate/.test(sem[0].a.dir) ? 2 : 1) : 0, props = [...new Set(l.flatMap(x => Object.keys(x.t)))];
  const valor = (k, t) => { let v = null; for (const { a, t: tr, fim } of l) { if (!tr[k]) continue; let x = t - a.atraso; if (x < 0) { if (a.fica !== "backwards" && a.fica !== "both") continue; x = 0; } else if (t >= fim) { if (a.fica !== "forwards" && a.fica !== "both") continue; x = a.dur * a.vezes; }
    let n = Math.floor(x / a.dur), f = x / a.dur - n; if (n >= a.vezes) { n = a.vezes - 1; f = 1; } if (a.dir === "reverse" || (a.dir === "alternate" && n % 2) || (a.dir === "alternate-reverse" && !(n % 2))) f = 1 - f; v = noPonto(k, tr[k], f, c); }
    return v ?? TIPOS[k].mix(...(b => [b, b])(TIPOS[k].le(base[k] ?? (k === "opacity" ? "1" : k === "transform" ? "none" : "0"), c)), 0, c); };
  const faz = (ini, dur) => { const N = Math.max(1, Math.min(240, Math.ceil(dur / PASSO))), r = {}; for (const k of props) { const q = []; for (let i = 0; i <= N; i++) q.push(valor(k, ini + Math.min(dur * i / N, dur - (i === N && L && ini ? 1e-6 : 0))).map(v => Math.round(v * 1e4) / 1e4)); r[TIPOS[k].c] = q; } return r; };
  const r = { P, L }; if (P) { r.antes = faz(0, P); for (const k of props) if (!L) r.antes[TIPOS[k].c].push(valor(k, P + .01).map(v => Math.round(v * 1e4) / 1e4)); } if (L) r.depois = faz(P, L); return r;
}
/* mudança com "transition": do valor de antes para o de agora */
export function transicao(de, para, regra, c) {
  const l = []; for (const p of parte(regra, ",")) { const q = parte(p), ts = q.filter(x => /^[\d.]+m?s$/.test(x)).map(x => tempo(x, c.cs, c.est)), cv = q.find(x => /^(ease|linear|ease-in|ease-out|ease-in-out)$|^(cubic-bezier|steps)\(/.test(x)) || "ease"; l.push({ k: q[0] === "background" ? "background-color" : q[0], dur: ts[0] || 0, atraso: ts[1] || 0, cv }); }
  const r = {}; let P = 0; const us = []; for (const k in para) { const q = l.findLast(x => x.k === k || x.k === "all"); if (!q || !q.dur || de[k] === para[k] || !TIPOS[k]) continue; us.push([k, q]); P = Math.max(P, q.dur + q.atraso); } if (!us.length) return null;
  const N = Math.max(2, Math.min(120, Math.ceil(P / PASSO))); for (const [k, q] of us) { const a = TIPOS[k].le(de[k], c), b = TIPOS[k].le(para[k], c), f = curva(q.cv), v = []; for (let i = 0; i <= N; i++) v.push(TIPOS[k].mix(a, b, f(Math.max(0, Math.min(1, (P * i / N - q.atraso) / q.dur))), c).map(x => Math.round(x * 1e4) / 1e4)); r[TIPOS[k].c] = v; }
  return { P, L: 0, antes: r };
}
/* elemento.animate([...]) das regras do app */
export function doCodigo(quadros, op, c, base) { const n = quadros.length, q = quadros.map((x, i) => [[(x.offset ?? i / (n - 1)) * 100], Object.entries(x).filter(([k]) => TIPOS[k]).map(([k, v]) => [k, String(v)])]), o = typeof op === "number" ? { duration: op } : op; return linhaDoTempo([{ nome: "x", dur: o.duration, atraso: o.delay || 0, vezes: o.iterations || 1, dir: "normal", fica: o.fill || "none", curva: "linear" }].map(a => ({ ...a, curva: o.easing || "linear" })), { x: q }, c, base); }
void conta;
