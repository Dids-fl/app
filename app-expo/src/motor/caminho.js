/* formas dos desenhos: caminho em pontos, comprimento, caixa em volta e as contas de transformar */
export const IDENT = [1, 0, 0, 1, 0, 0];
export const vezes = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const G = Math.PI / 180;
/* um passo de transform: nome e números já em pontos e graus */
export function passo(n, a) {
  switch (n) {
    case "translate": return [1, 0, 0, 1, a[0], a[1] || 0]; case "translateX": return [1, 0, 0, 1, a[0], 0]; case "translateY": return [1, 0, 0, 1, 0, a[0]]; case "translate3d": return [1, 0, 0, 1, a[0], a[1]];
    case "scale": return [a[0], 0, 0, a[1] ?? a[0], 0, 0]; case "scaleX": return [a[0], 0, 0, 1, 0, 0]; case "scaleY": return [1, 0, 0, a[0], 0, 0];
    case "rotate": case "rotateZ": { const c = Math.cos(a[0] * G), s = Math.sin(a[0] * G), r = [c, s, -s, c, 0, 0]; return a.length > 2 ? vezes(vezes([1, 0, 0, 1, a[1], a[2]], r), [1, 0, 0, 1, -a[1], -a[2]]) : r; }
    case "skewX": return [1, 0, Math.tan(a[0] * G), 1, 0, 0]; case "skewY": return [1, Math.tan(a[0] * G), 0, 1, 0, 0]; case "skew": return [1, Math.tan((a[1] || 0) * G), Math.tan(a[0] * G), 1, 0, 0];
    case "rotateY": return [Math.cos(a[0] * G), 0, 0, 1, 0, 0]; case "rotateX": return [1, 0, 0, Math.cos(a[0] * G), 0, 0]; case "matrix": return a; default: return IDENT;
  }
}
/* o atributo transform dos desenhos */
export const doAtributo = s => { let m = IDENT; for (const x of (s || "").matchAll(/(\w+)\(([^)]*)\)/g)) m = vezes(m, passo(x[1], x[2].split(/[\s,]+/).filter(Boolean).map(Number))); return m; };

const guardados = new Map();
/* caminho em trechos retos: [[x, y, começa], …] */
export function pontos(d) {
  let r = guardados.get(d); if (r) return r; r = []; const t = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) || []; let i = 0, c = "", x = 0, y = 0, sx = 0, sy = 0, px = null, py = null, qx = null, qy = null;
  const bandeiras = []; const n = () => parseFloat(t[i++]);
  /* nos arcos, os dois sinais de 0 e 1 podem vir colados */
  const sinal = () => { const v = t[i]; if (v.length > 1 && /^[01]/.test(v)) { t[i] = v.slice(1); return +v[0]; } i++; return +v; };
  const cub = (x1, y1, x2, y2, x3, y3) => { const L = Math.hypot(x1 - x, y1 - y) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x3 - x2, y3 - y2), N = Math.max(4, Math.min(48, Math.ceil(L / 2))); for (let k = 1; k <= N; k++) { const u = k / N, v = 1 - u; r.push([v * v * v * x + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u * u * u * x3, v * v * v * y + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3]); } px = x2; py = y2; x = x3; y = y3; };
  void bandeiras;
  while (i < t.length) {
    if (/[a-zA-Z]/.test(t[i])) c = t[i++]; else if (c === "M") c = "L"; else if (c === "m") c = "l"; const a = i, rel = c === c.toLowerCase(), X = rel ? x : 0, Y = rel ? y : 0, C = c.toUpperCase();
    if (C === "M") { x = X + n(); y = Y + n(); sx = x; sy = y; r.push([x, y, 1]); }
    else if (C === "L") { x = X + n(); y = Y + n(); r.push([x, y]); } else if (C === "H") { x = X + n(); r.push([x, y]); } else if (C === "V") { y = Y + n(); r.push([x, y]); }
    else if (C === "Z") { x = sx; y = sy; r.push([x, y]); if (i === a && t[i] && !/[a-zA-Z]/.test(t[i])) break; }
    else if (C === "C") { const q = [n(), n(), n(), n(), n(), n()]; cub(X + q[0], Y + q[1], X + q[2], Y + q[3], X + q[4], Y + q[5]); }
    else if (C === "S") { const x1 = px === null ? x : 2 * x - px, y1 = py === null ? y : 2 * y - py, q = [n(), n(), n(), n()]; cub(x1, y1, X + q[0], Y + q[1], X + q[2], Y + q[3]); }
    else if (C === "Q" || C === "T") { let x1, y1; if (C === "Q") { x1 = X + n(); y1 = Y + n(); } else { x1 = qx === null ? x : 2 * x - qx; y1 = qy === null ? y : 2 * y - qy; } const ex = X + n(), ey = Y + n(); cub(x + 2 / 3 * (x1 - x), y + 2 / 3 * (y1 - y), ex + 2 / 3 * (x1 - ex), ey + 2 / 3 * (y1 - ey), ex, ey); qx = x1; qy = y1; }
    else if (C === "A") { const rx = Math.abs(n()), ry = Math.abs(n()), fi = n() * G, la = sinal(), sw = sinal(), ex = X + n(), ey = Y + n(); arco(r, x, y, rx, ry, fi, la, sw, ex, ey); x = ex; y = ey; }
    else break;
    if (!"CS".includes(C)) px = py = null; if (!"QT".includes(C)) qx = qy = null;
  }
  if (guardados.size > 400) guardados.clear(); guardados.set(d, r); return r;
}
function arco(r, x0, y0, rx, ry, fi, la, sw, x, y) {
  if (!rx || !ry || (x0 === x && y0 === y)) { r.push([x, y]); return; }
  const c = Math.cos(fi), s = Math.sin(fi), dx = (x0 - x) / 2, dy = (y0 - y) / 2, x1 = c * dx + s * dy, y1 = -s * dx + c * dy, l = x1 * x1 / (rx * rx) + y1 * y1 / (ry * ry); if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
  const k = (la === sw ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1) / (rx * rx * y1 * y1 + ry * ry * x1 * x1))), cx1 = k * rx * y1 / ry, cy1 = -k * ry * x1 / rx, cx = c * cx1 - s * cy1 + (x0 + x) / 2, cy = s * cx1 + c * cy1 + (y0 + y) / 2;
  const a0 = Math.atan2((y1 - cy1) / ry, (x1 - cx1) / rx); let da = Math.atan2((-y1 - cy1) / ry, (-x1 - cx1) / rx) - a0; if (sw && da < 0) da += 2 * Math.PI; if (!sw && da > 0) da -= 2 * Math.PI;
  const N = Math.max(4, Math.min(64, Math.ceil(Math.abs(da) * Math.max(rx, ry) / 2))); for (let i = 1; i <= N; i++) { const a = a0 + da * i / N, u = rx * Math.cos(a), v = ry * Math.sin(a); r.push([cx + c * u - s * v, cy + s * u + c * v]); }
}
export const comprimento = d => { const p = pontos(d); let t = 0; for (let i = 1; i < p.length; i++) if (!p[i][2]) t += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return t; };
export function pontoEm(d, l) { const p = pontos(d); for (let i = 1; i < p.length; i++) { if (p[i][2]) continue; const q = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (l <= q) { const k = q ? l / q : 0; return { x: p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k, y: p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k }; } l -= q; } const u = p.at(-1) || [0, 0]; return { x: u[0], y: u[1] }; }

const num = (e, k, d = 0) => { const v = parseFloat(e.at[k]); return v === v ? v : d; };
/* caixa em volta de uma forma, sem a grossura do traço, como no navegador */
export function caixaDaForma(e) {
  let l = null; const poe = (x, y) => { if (!l) l = [x, y, x, y]; else { if (x < l[0]) l[0] = x; if (y < l[1]) l[1] = y; if (x > l[2]) l[2] = x; if (y > l[3]) l[3] = y; } };
  switch (e.nome) {
    case "circle": { const r = num(e, "r"); poe(num(e, "cx") - r, num(e, "cy") - r); poe(num(e, "cx") + r, num(e, "cy") + r); break; }
    case "ellipse": { const a = num(e, "rx"), b = num(e, "ry"); poe(num(e, "cx") - a, num(e, "cy") - b); poe(num(e, "cx") + a, num(e, "cy") + b); break; }
    case "rect": case "image": poe(num(e, "x"), num(e, "y")); poe(num(e, "x") + num(e, "width"), num(e, "y") + num(e, "height")); break;
    case "line": poe(num(e, "x1"), num(e, "y1")); poe(num(e, "x2"), num(e, "y2")); break;
    case "polyline": case "polygon": { const p = (e.at.points || "").split(/[\s,]+/).filter(Boolean).map(Number); for (let i = 0; i + 1 < p.length; i += 2) poe(p[i], p[i + 1]); break; }
    case "path": for (const [x, y] of pontos(e.at.d || "")) poe(x, y); break;
    case "text": { const f = e._cs?.fs || 16, w = e.textContent.length * f * .55, a = e._cs?.["text-anchor"], x = num(e, "x") - (a === "middle" ? w / 2 : a === "end" ? w : 0); poe(x, num(e, "y") - f * .8); poe(x + w, num(e, "y") + f * .2); break; }
    case "g": case "svg": case "a": for (const f of e.children) { if (f._cs?.display === "none") continue; const b = caixaDaForma(f); if (!b) continue; const m = doAtributo(f.at.transform); for (const [x, y] of [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]]) poe(m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]); } break;
  }
  return l;
}
