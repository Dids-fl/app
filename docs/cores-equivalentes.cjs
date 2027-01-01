/* Calcula a cor do tema claro que o olho vê mais perto da cor do tema escuro. Uso: node docs/cores-equivalentes.cjs [#COR ...]
   Modelo: CAM16 (Li e outros, 2017), com o branco D65 da tela. Explicação em docs/cores.md */
const CARTAO_ESCURO = "#1E1E1E", FUNDO_CLARO = "#F4F4F4", BRILHO = 200; /* #F4F4F4 fica entre o cartão branco e a página #F2F2F2; BRILHO é o branco da tela em cd/m² */
const PARES = [["Laranja (ação)", "#FC9850", "#FF880D"], ["Amarelo (progresso)", "#F8D556", "#FFDA07"], ["Prata (doação)", "#E6E6E6", "#5C5C5C"]];

const linear = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const vezes = (m, v) => m.map(l => l[0] * v[0] + l[1] * v[1] + l[2] * v[2]);
const RGB_XYZ = [[.4124564, .3575761, .1804375], [.2126729, .7151522, .072175], [.0193339, .119192, .9503041]];
const XYZ_CONE = [[.401288, .650173, -.051461], [-.250268, 1.204414, .045854], [-.002079, .048952, .953127]];
const xyz = h => vezes(RGB_XYZ, [1, 3, 5].map(i => linear(parseInt(h.slice(i, i + 2), 16)))).map(v => v * 100);
const luz = h => xyz(h)[1];

/* o que o fundo faz com a visão: quanto mais claro, mais a cor parece escura e apagada */
function fundo(h) {
  const Yb = luz(h), La = BRILHO * Yb / 100, k = 1 / (5 * La + 1), FL = k ** 4 * La + .1 * (1 - k ** 4) ** 2 * (5 * La) ** (1 / 3), n = Yb / 100, Nbb = .725 * n ** -.2;
  const branco = vezes(XYZ_CONE, vezes(RGB_XYZ, [1, 1, 1]).map(v => v * 100)), D = branco.map(v => 100 / v);
  const resposta = x => { const t = (FL * Math.abs(x) / 100) ** .42; return Math.sign(x) * 400 * t / (t + 27.13) + .1; };
  const sinal = a => (2 * a[0] + a[1] + a[2] / 20 - .305) * Nbb;
  return { n, Nbb, D, resposta, sinal, expoente: .69 * (1.48 + Math.sqrt(n)), Aw: sinal(branco.map((v, i) => resposta(v * D[i]))) };
}
/* a cor como ela é vista: claridade (J), intensidade (C) e matiz (h, em radianos) */
function vista(cor, f) {
  const r = vezes(XYZ_CONE, xyz(cor)).map((v, i) => f.resposta(v * f.D[i])), a = r[0] - 12 * r[1] / 11 + r[2] / 11, b = (r[0] + r[1] - 2 * r[2]) / 9, h = Math.atan2(b, a);
  const J = 100 * (f.sinal(r) / f.Aw) ** f.expoente, t = 50000 / 13 * f.Nbb * .25 * (Math.cos(h + 2) + 3.8) * Math.hypot(a, b) / (r[0] + r[1] + 1.05 * r[2]);
  return { J, C: t ** .9 * Math.sqrt(J / 100) * (1.64 - .29 ** f.n) ** .73, h };
}
const distancia = (p, q) => Math.hypot(p.J - q.J, p.C * Math.cos(p.h) - q.C * Math.cos(q.h), p.C * Math.sin(p.h) - q.C * Math.sin(q.h));
/* procura, entre as cores que a tela mostra, a mais próxima da cor vista no escuro */
function equivalente(cor, de = fundo(CARTAO_ESCURO), para = fundo(FUNDO_CLARO)) {
  const alvo = vista(cor, de), hex = v => "#" + v.map(x => x.toString(16).padStart(2, "0")).join("").toUpperCase(), erro = v => distancia(alvo, vista(hex(v), para));
  const passos = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]]; let v = [200, 150, 100], e = erro(v);
  for (let s = 64; s >= 1;) { let melhorou = false; for (const p of passos) for (const g of [-1, 1]) { const w = v.map((x, i) => Math.min(255, Math.max(0, x + g * s * p[i]))), x = erro(w); if (x < e) { v = w; e = x; melhorou = true; } } if (!melhorou) s /= 2; }
  return { cor: hex(v), distancia: e };
}
const contraste = (a, b) => { const [x, y] = [a, b].map(c => luz(c) / 100 + .05).sort((p, q) => q - p); return x / y; };
module.exports = { equivalente, contraste, vista, fundo, distancia };

if (require.main === module) {
  const pedidas = process.argv.slice(2).map(c => [c, c.toUpperCase(), null]), esc = fundo(CARTAO_ESCURO), cla = fundo(FUNDO_CLARO);
  for (const [, c] of pedidas) if (!/^#[0-9A-F]{6}$/.test(c)) { console.error(`Cor inválida: ${c}. Use o formato #FC9850.`); process.exit(1); }
  for (const [nome, escuro, claro] of pedidas.length ? pedidas : PARES) {
    const q = equivalente(escuro);
    console.log(`${nome}: ${escuro} no escuro = ${q.cor} no claro (distância ${q.distancia.toFixed(0)}). Contraste com o branco ${contraste(q.cor, "#FFFFFF").toFixed(1)}, com o grafite ${contraste(q.cor, "#121212").toFixed(1)}.` + (claro ? ` No app: ${claro}, distância ${distancia(vista(escuro, esc), vista(claro, cla)).toFixed(0)}.` : ""));
  }
}
