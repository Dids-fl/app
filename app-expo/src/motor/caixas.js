/* calcula o lugar e o tamanho de cada caixa da tela: blocos, texto em linhas, fileiras (flex), grades, tabelas e o que fica solto ou preso.
   Entra o documento com os estilos; sai uma árvore de caixas com x, y, w e h em pontos, relativos à caixa de fora. O celular só pinta */
import { embrulho, medidaDaFoto } from "./navegador.js";

const INLINE = new Set(["inline", "inline-block", "inline-flex", "inline-grid", "inline-table"]);
/* o tamanho de uma foto está nos primeiros bytes dela */
function tamanhoNatural(el) {
  const u = el.at.src || "", i = u.indexOf(";base64,"); if (el._natDe === u) return el._nat; el._natDe = u; el._nat = null; if (!u.startsWith("data:image/") || i < 0) return null;
  for (const n of [4096, 131072, Infinity]) { const m = medidaDaFoto(embrulho.deB64(u.slice(i + 8, i + 8 + n))); if (m) return el._nat = m; } return null;
}
const SUBST = new Set(["svg", "img", "input", "textarea", "select", "video", "canvas", "iframe"]);
const max = Math.max, min = Math.min, NADA = { p: 0, n: 0 };
const junta = (a, b) => ({ p: max(a.p, b.p), n: min(a.n, b.n) }), soma = m => m.p + m.n, marg = v => v >= 0 ? { p: v, n: 0 } : { p: 0, n: v };
const ok = v => v === v && v !== undefined && v !== null;   // não é NaN

export function fazCaixas({ doc, est, med, tela }) {
  const len = est.len;
  /* ---------- letra ---------- */
  const fontes = new Map();
  const fonte = cs => cs.fonte ||= (() => { const f = cs["font-family"] || "", fam = /ui-rounded/i.test(f.split(",")[0]) ? "redonda" : /barlow/i.test(f.split(",")[0]) ? "Barlow Condensed" : /caveat/i.test(f.split(",")[0]) ? "Caveat" : /mono/i.test(f.split(",")[0]) ? "monospace" : "", p = +cs["font-weight"] || 400, k = `${fam}|${p}|${cs["font-style"] === "italic" ? 1 : 0}|${+cs.fs.toFixed(3)}|${/tabular/.test(cs["font-variant-numeric"] || "") ? 1 : 0}`; let r = fontes.get(k); if (!r) fontes.set(k, r = { k, fam, peso: p, ital: cs["font-style"] === "italic", tam: +cs.fs.toFixed(3), tab: /tabular/.test(cs["font-variant-numeric"] || "") }); return r; })();
  const metr = cs => cs.metr ||= med.metrica(fonte(cs));
  const esp = cs => cs.esp ??= (ok(parseFloat(cs["letter-spacing"])) ? parseFloat(cs["letter-spacing"]) : 0);
  const larg = (cs, s) => s ? med.largura(fonte(cs), s) + esp(cs) * [...s].length : 0;
  const altl = cs => cs.altl ??= (() => { const v = cs["line-height"]; if (!v || v === "normal") { const m = metr(cs); return m.a + m.d + (m.g || 0); } return v.endsWith("px") ? parseFloat(v) : est.valor(cs, v) * cs.fs; })();
  est.medeCh = cs => med.largura(fonte(cs), "0");

  /* ---------- árvore ---------- */
  const transf = (s, t) => t === "uppercase" ? s.toUpperCase() : t === "lowercase" ? s.toLowerCase() : t === "capitalize" ? s.replace(/(^|[\s(·-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()) : s;
  let ordem = 0; const nova = (el, cs, d) => ({ o: ++ordem, el, cs, d, x: 0, y: 0, w: 0, h: 0, pt: 0, pr: 0, pb: 0, pl: 0, bt: 0, br: 0, bb: 0, bl: 0, mt: 0, mr: 0, mb: 0, ml: 0, filhos: [], abs: [], pai: null });
  /* quem não mudou, nem por dentro, devolve a caixa de antes, com as contas já feitas. f: o que mudou em volta (ver estilo.js) */
  function constroi(el, csPai, f = 0) {
    const mudou = est.renova(el, csPai, f), tinha = el._cxR, fi = f | el._fil, cs = el._cs;
    if (!mudou && !el._mud && tinha !== undefined) {
      if (!fi && !el._den) return tinha; if (tinha === null) { el._fil = fi; el._den = false; return null; }
      if (tinha.sub) { if (el.localName === "svg") estilaDesenho(el, cs, fi); el._fil = 0; el._den = false; return tinha; }
      let igual = true; for (const n of el.children) { if (tinha.fechado && n.localName !== "summary") { n._s = 1; n._fil |= fi; continue; } const a = n._cxR; if (n.localName !== "br" && constroi(n, cs, fi) !== a) igual = false; }
      el._fil = 0; el._den = false; if (igual) return tinha; return el._cxR = refeita(el, cs, 0);
    }
    el._mud = 0; el._den = false; const r = refeita(el, cs, fi); el._fil = r ? 0 : fi; if (!r && tinha !== null) limpa(el); /* quem está dentro de algo escondido também não tem caixa */ return el._cxR = r;
  }
  function refeita(el, cs, fi) {
    let d = cs.display || "inline"; el._cx2 = null;
    if (d === "none") return null;
    if (d === "contents") { const b = nova(el, cs, "contents"); enche(b, fi); return b; }
    const pos = cs.position || "static", b = nova(el, cs, d); b.pos = pos; b.solto = pos === "absolute" || pos === "fixed";
    if (b.solto) d = b.d = d.replace(/^inline-?/, "") || "block";
    el._cx2 = b; b.sub = SUBST.has(el.localName);
    if (b.sub) { if (el.localName === "svg") estilaDesenho(el, cs, fi); return b; }
    if (el.localName === "details" && !el.open) b.fechado = true;
    enche(b, fi); return b;
  }
  /* desenho parado que voltou ao mesmo lugar, com tudo igual em volta: as cores de dentro já estão certas */
  const arredores = el => { let s = est.geracao + "|" + est.leva; for (let p = el; p && p.nodeType === 1; p = p.parentNode) { s += "|" + p.localName + (p.parentNode?.children?.indexOf(p) ?? 0); for (const k in p.at) s += " " + k + "=" + p.at[k]; } return s; };
  function estilaDesenho(el, cs, fi) { if (!("data-parado" in el.at) || el._mexido) return estilaSvg(el, cs, fi); const a = arredores(el); if (el._arr === a && el._arrCs === cs) return; estilaSvg(el, cs, fi | 1); el._arr = a; el._arrCs = cs; }
  /* dentro do desenho, só cor e traço importam; quem pinta lê _cs */
  function estilaSvg(el, cs, fi) { for (const f of el.children) { const m = est.renova(f, cs, fi), g = fi | f._fil; if (m) for (let p = f; p && p.svg; p = p.parentNode) p._forma = null; if (!m && !g && !f._den) continue; f._fil = 0; f._den = false; f._mud = 0; estilaSvg(f, f._cs, g); } }
  const falso = (b, pe) => { const c = est.pseudo(b.el, pe, b.cs); if (!c || c.display === "none") return null; const p = nova(null, c, c.display || "inline"); p.pe = pe; p.dono = b.el; p.pos = c.position || "static"; p.solto = p.pos === "absolute" || p.pos === "fixed"; if (p.solto) p.d = p.d.replace(/^inline-?/, "") || "block"; const t = conteudo(c.content, b.el); if (t) p.filhos.push({ t: "txt", s: transf(t, c["text-transform"]), cs: c }); return p; };
  const conteudo = (v, el) => { let r = ""; for (const m of v.matchAll(/"((?:\\.|[^"])*)"|'((?:\\.|[^'])*)'|attr\(([\w-]+)\)|counter\([^)]*\)/g)) r += m[3] ? el.getAttribute(m[3]) || "" : (m[1] ?? m[2] ?? "").replace(/\\([0-9a-f]{1,6}) ?/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\(.)/g, "$1"); return r; };
  function enche(b, fi) {
    const el = b.el, out = b.filhos, add = f => { if (!f) return; if (f.d === "contents") for (const x of f.filhos) { if (!x.t) x.o = ++ordem; out.push(x); } else { f.o = ++ordem; out.push(f); } };
    add(falso(b, "before"));
    for (const n of el.childNodes) {
      if (n.nodeType === 3) { if (n.t && !b.fechado) out.push({ t: "txt", s: transf(n.t, b.cs["text-transform"]), cs: b.cs }); continue; }
      if (b.fechado && n.localName !== "summary") { limpa(n); n._s = 1; n._fil |= fi; continue; }
      if (n.localName === "br") { n._cs = b.cs; out.push({ t: "br", cs: b.cs, el: n }); continue; }
      add(constroi(n, b.cs, fi));
    }
    add(falso(b, "after"));
  }
  const limpa = n => { n._cx2 = null; n._cxR = undefined; for (const f of n.children || []) limpa(f); };
  const ehTxt = f => f.t === "txt" || f.t === "br", ehInl = f => ehTxt(f) || (!f.solto && INLINE.has(f.d)) || (f.sub && !f.solto && !BLOCO.has(f.d));
  const BLOCO = new Set(["block", "flex", "grid", "list-item", "table", "-webkit-box"]);
  const vazio = f => f.t === "txt" && !/[^ \t\n\r]/.test(f.s) && !/pre/.test(f.cs["white-space"] || "");

  /* ---------- medidas de uma caixa ---------- */
  const dpr = tela.dpr || 1, fio = v => v <= 0 ? 0 : max(1, Math.floor(v * dpr + .001)) / dpr;   // traço sempre em pontos inteiros da tela
  function bordas(b, cw) {
    const cs = b.cs; b.cw0 = cw; if (b.anon) return;
    const p = k => { const v = len(cs, k, cw); return ok(v) ? v : 0; };
    b.pt = p("padding-top"); b.pr = p("padding-right"); b.pb = p("padding-bottom"); b.pl = p("padding-left");
    const bo = l => { const s = cs[`border-${l}-style`]; if (!s || s === "none" || s === "hidden") return 0; const v = cs[`border-${l}-width`]; return v === "thin" ? 1 : v === undefined || v === "medium" ? 3 : v === "thick" ? 5 : fio(p(`border-${l}-width`)); };
    b.bt = bo("top"); b.br = bo("right"); b.bb = bo("bottom"); b.bl = bo("left");
    const m = k => { const v = cs[k]; if (v === undefined) return 0; if (v === "auto") return NaN; return p(k); };
    b.mt = m("margin-top"); b.mr = m("margin-right"); b.mb = m("margin-bottom"); b.ml = m("margin-left");
  }
  const ph = b => b.pl + b.pr + b.bl + b.br, pv = b => b.pt + b.pb + b.bt + b.bb, z = v => ok(v) ? v : 0;
  const rolaY = b => { const v = b.cs["overflow-y"]; return v === "auto" || v === "scroll"; }, rolaX = b => { const v = b.cs["overflow-x"]; return v === "auto" || v === "scroll"; };
  const corta = b => { const c = b.cs, x = c["overflow-x"], y = c["overflow-y"]; return (x && x !== "visible") || (y && y !== "visible"); };
  const d1 = b => b.d.replace(/^inline-/, "");
  const ehBfc = b => b.item || b.solto || corta(b) || b.d !== "block" && b.d !== "list-item" || b.el?.localName === "button" || b.el?.localName === "fieldset" || b.raiz;
  const contBox = b => b.cs["box-sizing"] === "content-box";

  /* largura pedida pelo estilo (caixa inteira), ou NaN */
  function pedida(b, k, base, avail) {
    const v = b.cs[k]; if (v === undefined || v === "auto" || v === "none") return NaN;
    if (v === "max-content" || v === "min-content" || v === "fit-content") { if (k.includes("height")) return NaN; const [mi, ma] = intr(b); return v === "max-content" ? ma : v === "min-content" ? mi : min(ma, max(mi, avail ?? Infinity)); }
    const r = est.valor(b.cs, v, base); if (!ok(r)) return NaN; return contBox(b) ? r + (k.includes("width") ? ph(b) : pv(b)) : max(r, k.startsWith("m") ? 0 : 0);
  }
  const limW = (b, w, cw) => { const a = pedida(b, "max-width", cw, cw), i = pedida(b, "min-width", cw, cw); if (ok(a)) w = min(w, a); if (ok(i)) w = max(w, i); return max(w, ph(b)); };
  const limH = (b, h, ch) => { const a = pedida(b, "max-height", ch), i = pedida(b, "min-height", ch); if (ok(a)) h = min(h, a); if (ok(i)) h = max(h, i); return max(h, pv(b)); };
  const razao = b => { const v = b.cs["aspect-ratio"]; if (!v || v === "auto") return NaN; const [x, y] = v.replace("auto", "").split("/"); return +x / +(y || 1); };

  /* ---------- largura mínima e máxima do conteúdo (caixa inteira, sem margem) ---------- */
  function intr(b) {
    if (b.intr) return b.intr; if (b.w0 === undefined) { bordas(b, 0); b.w0 = 1; }
    let r; const e = ph(b), wf = semPct(b, "width");
    if (b.sub) { const t = substituido(b, NaN, NaN, NaN); const pct = /%/.test(b.cs.width || "") || (b.el.localName === "svg" && !ok(pedida(b, "width")) && !b.el.at.width && !ok(pedida(b, "height"))); r = [pct ? e : t.w, t.w]; if (pct && b.el.localName === "svg" && !b.el.at.width) r = [0, ok(t.w) ? t.w : 300]; }
    else if (ok(wf)) r = [wf, wf];
    else { const c = intrC(b); r = [c[0] + e, c[1] + e]; }
    const a = semPct(b, "max-width"), i = semPct(b, "min-width"); r = r.map(v => { if (ok(a)) v = min(v, a); if (ok(i)) v = max(v, i); return v; });
    return b.intr = r;
  }
  const semPct = (b, k) => { const v = b.cs[k]; if (!v || /%/.test(v)) return NaN; if (/content/.test(v)) { if (k !== "width") return NaN; const c = intrC(b), e = ph(b); return v === "min-content" ? c[0] + e : NaN; } return pedida(b, k); };
  const comM = f => { const i = intr(f), m = z(f.ml) + z(f.mr); return [i[0] + m, i[1] + m]; };
  function intrC(b) {
    if (b.intrC) return b.intrC; let mi = 0, ma = 0; const d = d1(b);
    if (d === "flex") {
      const fs = itens(b), col = /^column/.test(b.cs["flex-direction"] || ""), g = z(len(b.cs, "column-gap", 0)), quebra = /^wrap/.test(b.cs["flex-wrap"] || "");
      for (const f of fs) { let [x, y] = comM(f); const bs = f.cs["flex-basis"]; if (!col && bs && bs !== "auto" && !/%/.test(bs) && bs !== "content") { const v = est.valor(f.cs, bs); if (ok(v) && +(f.cs["flex-grow"] || 0) === 0) y = max(x, v + z(f.ml) + z(f.mr)); } if (col) { mi = max(mi, x); ma = max(ma, y); } else { ma += y; mi = quebra ? max(mi, x) : mi + (+(f.cs["flex-shrink"] ?? 1) === 0 ? y : minAuto(f, x)); } }
      if (!col && fs.length) { ma += g * (fs.length - 1); if (!quebra) mi += g * (fs.length - 1); }
    } else if (d === "grid") { const c = colunas(b, NaN, itens(b)); mi = c.mi; ma = c.ma; }
    else if (d === "table") { const t = colTabela(b); mi = t.reduce((a, c) => a + c[0], 0) + t.g; ma = t.reduce((a, c) => a + c[1], 0) + t.g; }
    else {
      prepara(b);
      if (b.inl) { const r = quebraLinhas(b, null); mi = r.mi; ma = r.ma; }
      else for (const f of b.filhos) { if (f.solto) continue; const [x, y] = comM(f); mi = max(mi, x); ma = max(ma, y); }
    }
    return b.intrC = [mi, ma];
  }
  /* numa fileira, o mínimo de um item é o conteúdo dele, a não ser que o estilo diga outro */
  const minAuto = (f, mi) => corta(f) ? 0 : mi;

  /* ---------- svg, imagem, campo ---------- */
  function substituido(b, cw, fw, fh, chb) {
    const el = b.el, cs = b.cs, n = el.localName; let w = ok(fw) ? fw : pedida(b, "width", cw, cw), h = ok(fh) ? fh : pedida(b, "height", chb), r = razao(b); const ex = ph(b), ey = pv(b);
    const at = k => { const v = el.at[k]; return v && !v.endsWith("%") && ok(parseFloat(v)) ? parseFloat(v) : NaN; };
    if (n === "svg" || n === "img" || n === "video" || n === "canvas" || n === "iframe") {
      let iw = at("width"), ih = at("height"); const vb = n === "svg" && el.at.viewBox ? el.viewBox.baseVal : null; const nat = n === "img" && !ok(iw) && !ok(ih) ? tamanhoNatural(el) : null; if (nat) { iw = nat[0]; ih = nat[1]; }
      if (!ok(r)) r = vb && vb.height ? vb.width / vb.height : ok(iw) && ok(ih) && ih ? iw / ih : NaN;
      if (!nat) { if (!ok(w) && cs.width === undefined && ok(iw)) w = iw + ex; if (!ok(h) && cs.height === undefined && ok(ih)) h = ih + ey; }
      const mxW = pedida(b, "max-width", cw), mxH = pedida(b, "max-height", chb);
      if (!ok(w) && !ok(h)) { if (ok(iw)) { w = iw + ex; h = ok(ih) ? ih + ey : NaN; } else if (n === "svg" && ok(r)) w = ok(cw) ? cw - z(b.ml) - z(b.mr) : 300; else if (n === "img") { w = ex; h = ey; } else { w = 300 + ex; h = 150 + ey; } }
      if (ok(mxW) && ok(w) && w > mxW) { w = mxW; if (!ok(fh) && !ok(pedida(b, "height", chb))) h = NaN; }
      if (!ok(w)) w = ok(r) ? (h - ey) * r + ex : 300 + ex; if (!ok(h)) h = ok(r) ? (w - ex) / r + ey : 150 + ey;
      if (ok(mxH) && h > mxH && !ok(fh)) { h = mxH; if (!ok(fw) && !ok(pedida(b, "width", cw)) && ok(r)) w = (h - ey) * r + ex; }
      w = ok(fw) ? w : limW(b, w, cw); return { w, h: ok(fh) ? h : limH(b, h, chb) };
    }
    const t = el.type, lh = altl(cs);
    if (n === "input" && (t === "checkbox" || t === "radio")) return { w: ok(w) ? w : 13, h: ok(h) ? h : 13 };
    if (n === "input" && t === "range") return { w: ok(w) ? w : limW(b, 129, cw), h: ok(h) ? h : limH(b, 16, chb) };
    let iw = n === "textarea" ? 20 * med.largura(fonte(cs), "0") + 15 : n === "select" ? max(0, ...el.querySelectorAll("option").map(o => larg(cs, o.textContent.trim()))) + 21 : t === "file" ? 250 : t === "time" ? larg(cs, "00:00") + 32 : t === "date" ? larg(cs, "00/00/0000") + 32 : (+el.at.size || 20) * med.largura(fonte(cs), "0") * 1.0;
    if (!ok(w)) w = iw + ex; if (!ok(h)) h = (n === "textarea" ? (+el.at.rows || 2) * lh : max(lh, t === "file" ? 21 : 0)) + ey;
    return { w: ok(fw) ? w : limW(b, w, cw), h: ok(fh) ? h : limH(b, h, chb) };
  }

  /* ---------- arruma uma caixa. cw: largura de quem contém; o: { w, h } já decididos; chb: altura conhecida de quem contém ---------- */
  function dispoe(b, cw, o = {}, chb) {
    const ch = `${cw}|${o.w}|${o.h}|${chb}|${o.def}`; if (b.feito === ch) return b; 
    bordas(b, cw); b.w0 = 1; if (chb !== undefined) b.chb = chb;
    if (b.sub) { const t = substituido(b, cw, o.w, o.h, chb); b.w = t.w; b.h = t.h; b.base = b.el.localName === "input" || b.el.localName === "select" ? b.h / 2 + metr(b.cs).a / 2 - metr(b.cs).d / 2 : null; b.mtE = marg(z(b.mt)); b.mbE = marg(z(b.mb)); b.feito = ch; return b; }
    let w = o.w; if (!ok(w)) { w = pedida(b, "width", cw, cw - z(b.ml) - z(b.mr)); const r = razao(b), hh = o.h ?? pedida(b, "height", chb); if (!ok(w) && ok(r) && ok(hh)) w = hh * r; if (!ok(w)) w = o.justa ? encolhe(b, cw) : cw - z(b.ml) - z(b.mr); w = limW(b, w, cw); }
    b.w = w; const iw = w - ph(b); b.iw = iw;
    let hd = o.h; if (!ok(hd)) { hd = pedida(b, "height", chb); const r = razao(b); if (!ok(hd) && ok(r)) hd = w / r; if (ok(hd)) hd = limH(b, hd, chb); }
    /* altura de quem está dentro, para contas por cento */
    const ih = ok(hd) ? hd - pv(b) : undefined; b.ih = ih;
    if (b.cs["container-type"] === "inline-size" && b.el) { if (b.el._cont !== iw) { b.el._cont = iw; refaz = true; b.el._s = 1; b.el._fil |= 1; for (let p = b.el; p; p = p.parentNode) p._den = true; } }
    b.abs = []; b.base = null; b.ult = null; const d = d1(b); let hc;
    if (d === "flex") hc = flex(b, iw, ih, chb); else if (d === "grid") hc = grade(b, iw, ih); else if (d === "table") hc = tabela(b, iw); else hc = fluxo(b, iw, ih);
    b.hc = hc; let h = ok(hd) ? hd : limH(b, hc + pv(b), chb);
    if (b.el?.localName === "button" && (d === "block") && h > hc + pv(b) + .01) { const dy = (h - pv(b) - hc) / 2; for (const f of b.filhos) f.y += dy; if (b.linhas) for (const l of b.linhas) l.y += dy; if (b.base !== null) { b.base += dy; b.ult += dy; } desloc(b, dy); }
    b.h = h; if (ok(hd) || h > hc + pv(b) + .01) b.mbE2 = null;
    for (const f of b.filhos) if (f.pos === "relative" || f.pos === "sticky") relativa(f, iw, ih);
    b.feito = ch; return b;
  }
  const desloc = (b, dy) => { for (const a of b.abs) a.sy += dy; for (const i of b.inlEl || []) { i.y += dy; } };
  const encolhe = (b, cw) => { const [mi, ma] = intr(b); return min(ma, max(mi, cw - z(b.ml) - z(b.mr))); };
  function relativa(f, iw, ih) { if (f.pos === "sticky") return; const l = len(f.cs, "left", iw), r = len(f.cs, "right", iw), t = len(f.cs, "top", ih), q = len(f.cs, "bottom", ih); f.x += ok(l) ? l : ok(r) ? -r : 0; f.y += ok(t) ? t : ok(q) ? -q : 0; }

  /* separa os filhos de um bloco: só texto e peças de linha, ou blocos (com os textos soltos embrulhados) */
  function prepara(b) {
    if (b.pronto) return; b.pronto = true; const f = b.filhos;
    if (!f.some(x => !ehInl(x) && !x.solto)) { if (f.some(x => !x.solto && !vazio(x)) || f.some(x => x.solto)) b.inl = true; else b.filhos = []; if (b.inl) { b.pecas = f; b.filhos = []; } return; }
    const r = []; let an = null;
    for (const x of f) { if (ehInl(x) || (x.solto && an)) { if (!an) { if (vazio(x)) continue; an = nova(null, anonimo(b.cs), "block"); an.anon = true; an.pronto = true; an.inl = true; an.pecas = []; r.push(an); } an.pecas.push(x); } else { an = null; r.push(x); } }
    b.filhos = r;
  }
  const anonimo = cs => cs._an ||= (() => { const c = { vars: cs.vars, fs: cs.fs, ctx: cs.ctx, display: "block" }; for (const k of ["color", "font-family", "font-size", "font-weight", "font-style", "line-height", "letter-spacing", "text-align", "text-transform", "white-space", "word-break", "overflow-wrap", "text-indent", "font-variant-numeric", "visibility", "pointer-events", "text-wrap", "text-fill-color", "user-select"]) if (cs[k] !== undefined) c[k] = cs[k]; return c; })();

  /* ---------- blocos um embaixo do outro, com as margens que se juntam ---------- */
  function fluxo(b, iw, ih) {
    prepara(b); const bfc = ehBfc(b), x0 = b.bl + b.pl, y0 = b.bt + b.pt;
    if (b.inl) {
      const r = quebraLinhas(b, iw); b.linhas = r.linhas; b.base = r.base === null ? null : r.base; b.ult = r.ult; const vz = !r.linhas.length && !b.pt && !b.pb && !b.bt && !b.bb && !ok(ih) && !(semPct(b, "min-height") > 0);
      b.mtE = marg(z(b.mt)); b.mbE = marg(z(b.mb)); b.some = vz && !bfc; return r.h;
    }
    b.linhas = null; let y = 0, pend = NADA, primeiro = true; let mt = marg(z(b.mt)); const colaT = !bfc && !b.pt && !b.bt, colaB = !bfc && !b.pb && !b.bb && !ok(ih);
    for (const f of b.filhos) {
      if (f.solto) { f.sx = x0; f.sy = y0 + y + soma(pend); b.abs.push(f); continue; }
      dispoe(f, iw, {}, ih); pend = junta(pend, f.mtE);
      if (f.some) { pend = junta(pend, f.mbE); f.x = x0; f.y = y0 + y; continue; }
      if (primeiro && colaT) { mt = junta(mt, pend); } else y += soma(pend); primeiro = false;
      const livre = iw - f.w; f.x = x0 + (!ok(f.ml) ? max(0, !ok(f.mr) ? livre / 2 : livre - f.mr) : f.ml); f.y = y0 + y;
      if (b.cs["text-align"] === "-webkit-center") f.x = x0 + livre / 2;
      if (f.base !== null && b.base === null) b.base = f.y + f.base; if (f.ult ?? f.base) b.ult = f.y + (f.ult ?? f.base);
      y += f.h; pend = f.mbE;
    }
    let mb = marg(z(b.mb)); if (primeiro) { if (colaT && colaB) { mt = junta(junta(mt, pend), mb); b.mtE = mt; b.mbE = mt; b.some = true; return 0; } y += soma(pend); } else if (colaB) mb = junta(mb, pend); else y += soma(pend);
    b.some = false; b.mtE = mt; b.mbE = mb; return y;
  }

  /* ---------- texto em linhas ---------- */
  const ATOMO = "\uFFFC";
  function junta1(b) {   // achata o conteúdo: um texto só, com o estilo de cada pedaço
    if (b.plano) return b.plano; let s = ""; const tr = [], at = [], el = [], orl = [], abs = []; let sobra = true;   // sobra: o espaço seguinte some
    const poe = (x, cs, pilha) => {
      const ws = cs["white-space"] || "normal"; let r = "";
      if (ws === "pre" || ws === "pre-wrap" || ws === "break-spaces") { r = x.replace(/\r/g, ""); if (r) sobra = false; }
      else for (const c of ws === "pre-line" ? x.replace(/[ \t]*\n[ \t]*/g, "\n") : x) { if (c === "\n" && ws === "pre-line") { r += "\n"; sobra = true; } else if (c === " " || c === "\n" || c === "\t" || c === "\r") { if (!sobra) { r += " "; sobra = true; } } else { r += c; sobra = false; } }
      if (r) { tr.push({ i: s.length, f: s.length + r.length, cs, pilha }); s += r; }
    };
    const anda = (l, pilha) => { for (const f of l) {
      if (f.t === "txt") poe(f.s, f.cs, pilha);
      else if (f.t === "br") { tr.push({ i: s.length, f: s.length + 1, cs: f.cs, pilha }); s += "\n"; sobra = true; }
      else if (f.solto) abs.push([s.length, f]);
      else if (f.d === "inline" && !f.sub) { bordas(f, 0); const ab = z(f.ml) + f.bl + f.pl, fe = z(f.mr) + f.br + f.pr; f.ini = s.length; if (ab) orl.push({ i: s.length, w: ab, abre: true, f }); const p = [...pilha, f]; el.push(f); anda(f.filhos, p); f.fim = s.length; if (fe) orl.push({ i: s.length, w: fe, abre: false, f }); }
      else { at.push({ i: s.length, f, pilha }); tr.push({ i: s.length, f: s.length + 1, cs: pilha.at(-1)?.cs || b.cs, at: f, pilha }); s += ATOMO; sobra = false; }
    } };
    anda(b.pecas, []);
    /* espaço no fim da caixa não ocupa lugar */
    const k = tr.at(-1); if (k && !k.at && s.endsWith(" ") && !/pre|break/.test(k.cs["white-space"] || "")) { s = s.slice(0, -1); k.f--; if (k.f <= k.i) tr.pop(); }
    return b.plano = { s, tr, at, el, orl, abs };
  }
  const ehLetra = c => /[\p{L}\p{N}]/u.test(c);
  function pedacos(pl) {   // onde a linha pode quebrar
    if (pl.ped) return pl.ped; const { s, tr } = pl, r = []; let ini = 0; const nw = new Uint8Array(s.length);
    for (const t of tr) if (/^(nowrap|pre)$/.test(t.cs["white-space"] || "") && !t.at) nw.fill(1, t.i, t.f);
    for (let i = 0; i < s.length; i++) {
      const c = s[i], n = s[i + 1]; let q = false;
      if (c === "\n") q = true; else if (n === undefined) q = true;
      else if (c === " ") q = n !== " " && n !== "\n" && !nw[i];
      else if (c === ATOMO || n === ATOMO) q = n !== " " && n !== "\n" && c !== "\u00a0" && n !== "\u00a0" && !(nw[i] && nw[i + 1]) && !(c === ATOMO ? /[.,;:!?)\]}%]/.test(n) : /[([{]/.test(c)) ;
      else if (nw[i]) q = false;
      else if (c === "-" || c === "\u2010") q = n !== " " && /\p{L}/u.test(n) && i > 0 && ehLetra(s[i - 1]);
      else if (c === "–" || c === "—") q = n !== " " && n !== "\n" && ehLetra(n); else if (c === "/") q = /\p{L}/u.test(n) && i > 0; else if (c === "?" ) q = /\p{L}/u.test(n) ; else if (c === "…") q = ehLetra(n); else if (c === "\u200b") q = true;
      if (q) { let f = i + 1; while (f > ini && s[f - 1] === " ") f--; r.push({ i: ini, t: c === "\n" ? i : f, f: i + 1, forca: c === "\n" }); ini = i + 1; }
    }
    return pl.ped = r;
  }
  /* largura do trecho [i, f): textos, peças e as bordas de quem abre ou fecha no meio */
  function trecho(pl, i, f, cw) {
    let w = 0; if (f <= i) return 0;
    for (const t of pl.tr) { if (t.f <= i) continue; if (t.i >= f) break; if (t.at) { const a = t.at; w += atomo(a, cw); } else { const x = pl.s.slice(max(i, t.i), min(f, t.f)); w += larg(t.cs, x.replace(/\n/g, "")); } }
    for (const o of pl.orl) if (o.abre ? o.i >= i && o.i < f : o.i > i && o.i <= f) w += o.w;
    return w;
  }
  const atomo = (a, cw) => { if (cw === undefined) return comM(a)[a._mi ? 0 : 1]; if (a.acw !== cw) { a.acw = cw; dispoe(a, cw, { justa: true }); } return a.w + z(a.ml) + z(a.mr); };
  function quebraLinhas(b, cw) {
    const pl = junta1(b), ped = pedacos(pl), cs = b.cs, x0 = b.bl + b.pl, y0 = b.bt + b.pt;
    if (cw === null) {   // só as larguras
      if (b.lm) return b.lm; let mi = 0, ma = 0, l = 0; const ow = cs["overflow-wrap"] === "anywhere" || cs["word-break"] === "break-all" || cs["word-break"] === "break-word";
      for (const p of ped) { let w = trecho(pl, p.i, p.t); for (const t of pl.tr) if (t.at && t.i >= p.i && t.i < p.t) w += comM(t.at)[0] - comM(t.at)[1]; const so = ow && !pl.tr.some(t => t.at && t.i >= p.i && t.i < p.t); mi = max(mi, so ? max(0, ...[...pl.s.slice(p.i, p.t)].map(c => larg(cs, c))) : w); const cheio = trecho(pl, p.i, p.f); ma = max(ma, l + trecho(pl, p.i, p.t)); l = p.forca ? 0 : l + cheio; }
      const ti = z(len(cs, "text-indent", 0)); return b.lm = { mi: mi + ti, ma: ma + ti };
    }
    const nowrap = /^(nowrap|pre)$/.test(cs["white-space"] || ""), anyw = /anywhere|break-word/.test(cs["overflow-wrap"] || "") || /break/.test(cs["word-break"] || ""), ind = z(len(cs, "text-indent", cw));
    const separa = lim => { const ls = []; let at = null; const nova = i => { at = { i, t: i, f: i, w: 0, cheio: 0 }; ls.push(at); };
      for (const p of ped) {
        const wt = trecho(pl, p.i, p.t, cw), wf = p.f > p.t ? trecho(pl, p.i, p.f, cw) : wt, av = lim - (ls.length <= 1 ? ind : 0);
        if (!at) nova(p.i); if (at.cheio > 0 && at.t > at.i && at.cheio + wt > av + .02) nova(p.i);
        if (wt > av + .02 && anyw && !nowrap && at.cheio === 0) { let i = p.i; while (i < p.t) { let f = i + 1, w = trecho(pl, i, f, cw); while (f < p.t) { const w2 = trecho(pl, i, f + 1, cw); if (w2 > av + .02) break; f++; w = w2; } at.t = at.f = f; at.w = at.cheio = w; i = f; if (i < p.t) nova(i); } at.f = p.f; at.cheio += wf - wt; }
        else { at.w = p.t > p.i ? at.cheio + wt : at.w; at.cheio += wf; if (p.t > p.i) at.t = p.t; at.f = p.f; }
        if (p.forca) { at.forca = true; at = null; }
      }
      return ls; };
    let ls = separa(cw);
    if (cs["text-wrap"] === "balance" && ls.length > 1 && ls.length < 7) { let a = 0, z1 = cw; const n = ls.length; while (z1 - a > .5) { const m = (a + z1) / 2, t = separa(m); if (t.length <= n && t.every(l => l.w <= m + .02)) z1 = m; else a = m; } ls = separa(z1); }
    /* uma linha só com espaço não existe */
    if (ls.length && ls.at(-1).f === ls.at(-1).i && !ls.at(-1).forca) ls.pop();
    const clamp = +cs["line-clamp"] || 0; let cortou = false; if (clamp && ls.length > clamp) { ls = ls.slice(0, clamp); cortou = true; }
    const elip = cs["text-overflow"] === "ellipsis" && corta(b);
    /* as linhas, com a altura de cada uma */
    const linhas = []; let y = 0, base = null, ult = null; const e0 = metr(cs), lh0 = altl(cs), al = cs["text-align"]; const caixasDe = new Map(pl.el.map(f => [f, []]));
    for (let n = 0; n < ls.length; n++) {
      const l = ls[n], fr = []; let x = n === 0 ? ind : 0, asc = e0.a + Math.floor((lh0 - e0.a - e0.d) / 2), desc = lh0 - asc; const topos = []; const abre = new Map();
      let pos = l.i; const bordaEm = (i, abre1) => { for (const o of pl.orl) if (o.i === i && o.abre === abre1) { if (abre1) { abre.set(o.f, x + z(o.f.ml)); x += o.w; } else x += o.w; } };
      const altEl = new Map();
      for (const t of pl.tr) {
        const i = max(t.i, l.i), f = min(t.f, l.t); if (f <= i) continue;
        while (pos <= i) { if (pos > l.i) bordaEm(pos, false); bordaEm(pos, true); pos++; } 
        const ini = x; let v = 0; for (const p of t.pilha) v += vertical(p, b.cs);
        if (t.at) {
          const a = t.at; atomo(a, cw); const tot = a.h + z(a.mt) + z(a.mb), bs = linhaBase(a), va = a.cs["vertical-align"] || "baseline"; let up;   // quanto a peça sobe acima da linha de base
          const pm = metr(t.cs), em = t.cs.fs;
          if (va === "middle") up = tot / 2 + xis(t.cs) / 2; else if (va === "text-bottom") up = tot - pm.d; else if (va === "text-top") up = pm.a; else if (va === "top" || va === "bottom") up = null; else { up = bs === null ? tot : bs + z(a.mt); if (va === "sub") up -= em / 5; else if (va === "super") up += em / 3; else if (va !== "baseline") { const q = est.valor(a.cs, va, altl(a.cs)); if (ok(q)) up += q; } }
          fr.push({ at: a, x: x + z(a.ml), up: up === null ? null : up + v, tot, va }); if (up === null) topos.push(tot); else { asc = max(asc, up + v); desc = max(desc, tot - up - v); } x += a.w + z(a.ml) + z(a.mr);
        } else {
          const s = pl.s.slice(i, f).replace(/\n/g, ""); const m = metr(t.cs), lh = altl(t.cs), A = m.a + Math.floor((lh - m.a - m.d) / 2); 
          for (const p of t.pilha) { const m2 = metr(p.cs), l2 = altl(p.cs), a2 = m2.a + Math.floor((l2 - m2.a - m2.d) / 2); let v2 = 0; for (const q of t.pilha) { v2 += vertical(q, b.cs); if (q === p) break; } asc = max(asc, a2 + v2); desc = max(desc, l2 - a2 - v2); }
          asc = max(asc, A + v); desc = max(desc, lh - A - v); const w = larg(t.cs, s); if (s) fr.push({ s, cs: t.cs, x, w, v, pilha: t.pilha }); x += w;
        }
        for (const p of t.pilha) { const q = altEl.get(p); if (q) q[1] = x; else altEl.set(p, [abre.get(p) ?? ini, x]); }
        pos = max(pos, i + 1); while (pos < f) { pos++; } 
      }
      if (l.t > l.i) { bordaEm(l.t, false); for (const o of pl.orl) if (!o.abre && o.i === l.t) { const q = altEl.get(o.f); if (q) q[1] = max(q[1], x - z(o.f.mr)); } } else for (const o of pl.orl) if (o.i >= l.i && o.i <= l.t) x += 0;
      let larguraL = x; const av = cw;
      const soVazio = !fr.length && !l.forca && l.f === l.i; if (soVazio) continue;
      let lh = asc + desc; for (const t of topos) if (t > lh) { desc += t - lh; lh = t; }
      if (elip && larguraL > av + .5 || (cortou && n === ls.length - 1)) encurta(fr, av, cortou);
      const dx = al === "center" ? (av - larguraL) / 2 : al === "right" || al === "end" ? av - larguraL : 0, ddx = larguraL > av ? (al === "center" || al === "right" || al === "end" ? 0 : 0) : dx;
      const by = y + asc; const L = { x: x0, y: y0 + y, w: larguraL, h: lh, fr: [], forca: l.forca };
      for (const q of fr) { q.x += ddx; if (q.at) { const a = q.at; a.x = x0 + q.x; a.y = y0 + (q.up === null ? (q.va === "top" ? y : y + lh - q.tot) : by - q.up) + z(a.mt); if (a.pos === "relative") relativa(a, cw); } else { q.b = asc - q.v; L.fr.push(q); } }
      for (const [p, [a, c]] of altEl) { const m = metr(p.cs); let v = 0; const pil = pilhaDe(pl, p); for (const q of pil) v += vertical(q, b.cs); caixasDe.get(p).push({ x: x0 + ddx + a, y: y0 + by - v - m.a - p.pt - p.bt, w: c - a, h: m.a + m.d + p.pt + p.pb + p.bt + p.bb }); }
      L.ats = fr.filter(q => q.at).map(q => q.at); linhas.push(L);
      if (base === null) base = y0 + by; ult = y0 + by; y += lh;
    }
    /* caixas dos pedaços de texto com elemento próprio (span, b): para fundo, borda e toque */
    b.inlEl = []; for (const [f, r] of caixasDe) { f.rets = r; f.inlDe = b; if (r.length) { const x = min(...r.map(q => q.x)), yy = min(...r.map(q => q.y)); f.x = x; f.y = yy; f.w = max(...r.map(q => q.x + q.w)) - x; f.h = max(...r.map(q => q.y + q.h)) - yy; } else { f.x = x0; f.y = y0; f.w = f.h = 0; } b.inlEl.push(f); }
    b.filhos = pl.at.map(a => a.f);
    for (const [i, f] of pl.abs) { const li = linhas.findIndex((_, k) => ls[k] && i < ls[k].f) , L = linhas[li < 0 ? linhas.length - 1 : li]; f.sx = x0; f.sy = L ? L.y : y0; if (L && INLINE.has(f.cs.display || "inline")) { const l0 = ls[li < 0 ? linhas.length - 1 : li]; f.sx = x0 + (al === "center" ? max(0, (cw - L.w) / 2) : 0) + trecho(pl, l0.i, min(i, l0.t), cw); } b.abs.push(f); }
    return { linhas, h: y, base, ult };
  }
  const pilhaDe = (pl, p) => { for (const t of pl.tr) { const k = t.pilha.indexOf(p); if (k >= 0) return t.pilha.slice(0, k + 1); } return [p]; };
  const xis = cs => (metr(cs).x ?? cs.fs * .5);
  const vertical = (p, cb) => { const v = p.cs["vertical-align"]; if (!v || v === "baseline" || v === "top" || v === "bottom") return 0; if (v === "middle") { const m = metr(p.cs); return xis(cb) / 2 - (m.a - m.d) / 2; } if (v === "super") return cb.fs / 3; if (v === "sub") return -cb.fs / 5; if (v === "text-bottom" || v === "text-top") return 0; const q = est.valor(p.cs, v, altl(p.cs)); return ok(q) ? q : 0; };
  const linhaBase = a => corta(a) && !a.sub && d1(a) === "block" ? null : a.ult ?? a.base;
  function encurta(fr, av, sempre) {   // reticências no que não coube
    let u = fr.at(-1); while (fr.length && !u.at) { const e = larg(u.cs, "…"); if (u.x + e <= av || fr.length === 1) { let s = u.s; if (!(sempre && u.x + u.w + e <= av)) { while (s && u.x + larg(u.cs, s) + e > av) s = s.slice(0, -1); } u.s = s.trimEnd() + "…"; u.w = larg(u.cs, u.s); return; } fr.pop(); u = fr.at(-1); }
  }

  /* ---------- itens de fileira e de grade ---------- */
  function itens(b) {
    if (b.its) return b.its; const r = []; let an = null; b.soltos = [];
    for (const f of b.filhos) {
      if (f.solto) { b.soltos.push(f); continue; }
      if (ehTxt(f)) { if (!an) { if (vazio(f)) continue; an = nova(null, anonimo(b.cs), "block"); an.anon = an.pronto = an.inl = true; an.pecas = []; r.push(an); } an.pecas.push(f); continue; }
      an = null; f.d = f.d === "inline" || f.d === "list-item" ? "block" : f.d.replace(/^inline-/, ""); r.push(f);
    }
    for (const f of r) { f.item = true; if (!f.cs) continue; }
    r.sort((a, c) => (+a.cs.order || 0) - (+c.cs.order || 0)); b.filhos = r; return b.its = r;
  }
  const alinha = (f, b) => { const s = f.cs["align-self"]; return s && s !== "auto" ? s : b.cs["align-items"] || "stretch"; };
  const fimA = a => /end$/.test(a);
  function reparte(tipo, livre, n) {   // espaço antes do primeiro e entre eles
    if (n < 1) return [0, 0]; switch (tipo) { case "center": return [livre / 2, 0]; case "flex-end": case "end": case "right": return [livre, 0]; case "space-between": return n > 1 ? [0, max(0, livre) / (n - 1)] : [0, 0]; case "space-around": return [max(0, livre) / n / 2, max(0, livre) / n]; case "space-evenly": return [max(0, livre) / (n + 1), max(0, livre) / (n + 1)]; default: return [0, 0]; }
  }
  function flex(b, iw, ih) {
    const cs = b.cs, dir = cs["flex-direction"] || "row", col = dir.startsWith("column"), inv = dir.endsWith("reverse"), its = itens(b), quebra = /^wrap/.test(cs["flex-wrap"] || ""), x0 = b.bl + b.pl, y0 = b.bt + b.pt;
    const gC = z(len(cs, "column-gap", iw)), gL = z(len(cs, "row-gap", ih)), gm = col ? gL : gC, gt = col ? gC : gL;
    /* numa coluna sem altura certa, mas com teto, o conteúdo ainda é limitado por ele */
    let P = col ? ih : iw; const teto = col && !ok(ih) ? pedida(b, "max-height", b.chb) - pv(b) : NaN, piso = col && !ok(ih) ? pedida(b, "min-height", b.chb) - pv(b) : NaN;
    for (const f of its) {
      bordas(f, iw); const bs = f.cs["flex-basis"]; let v = NaN; f.mi = 0;
      if (bs && bs !== "auto" && bs !== "content") { v = est.valor(f.cs, bs, P); if (/%/.test(bs) && !ok(P)) v = NaN; } else if (!bs || bs === "auto") v = pedida(f, col ? "height" : "width", P, iw);
      const bm = col ? z(f.mt) + z(f.mb) : z(f.ml) + z(f.mr); f.bm = bm;
      if (col) {
        const al = alinha(f, b), estica = (al === "stretch" || al === "normal") && ok(f.ml) && ok(f.mr); f.lw = NaN; if (!estica && !ok(pedida(f, "width", iw, iw))) { f.lw = limW(f, encolhe(f, iw), iw); }
        const auto = () => { f.feito = null; dispoe(f, iw, ok(f.lw) ? { w: f.lw } : {}, ih); return f.h; };
        if (!ok(v)) v = auto(); const mn = pedida(f, "min-height", ih); f.min = ok(mn) ? mn : corta(f) || rolaY(f) ? 0 : (() => { const hh = pedida(f, "height", ih); const c = f.sub ? v : (f.feito ? f.h : auto()); return ok(hh) ? min(hh, c) : c; })(); const mx = pedida(f, "max-height", ih); f.max = ok(mx) ? mx : Infinity; v = max(v, pv(f));
      } else {
        const r = razao(f), hh = pedida(f, "height", ih); if (!ok(v) && ok(r) && ok(hh) && !f.sub) v = hh * r;
        if (f.sub && !ok(v)) v = substituido(f, iw, NaN, NaN, ih).w; if (!ok(v)) v = intr(f)[1];
        const mn = pedida(f, "min-width", iw, iw), mx = pedida(f, "max-width", iw, iw); f.max = ok(mx) ? mx : Infinity; const wd = pedida(f, "width", iw, iw); f.min = ok(mn) ? mn : corta(f) && !f.sub ? 0 : min(f.sub ? (/%/.test(f.cs.width || "") || (f.el.localName === "svg" && !f.el.at.width) ? 0 : v) : intr(f)[0], ok(wd) ? max(wd, ph(f)) : Infinity, f.max); v = max(v, ph(f));
      }
      f.bas = v; f.hip = max(f.min, min(f.max, v));
    }
    /* linhas */
    const ls = []; let l = null; for (const f of its) { const t = f.hip + f.bm; if (!l || (quebra && ok(P) && l.t + gm + t > P + .02)) ls.push(l = { its: [], t: 0 }); l.t += (l.its.length ? gm : 0) + t; l.its.push(f); }
    const natural = ls.length ? max(...ls.map(q => q.t)) : 0; let semP = !ok(P); if (semP) { P = natural; if (ok(teto)) P = min(P, teto); if (ok(piso)) P = max(P, piso); }
    /* crescer e encolher */
    for (const q of ls) {
      const tot = q.its.reduce((a, f) => a + f.hip + f.bm, 0) + gm * (q.its.length - 1), cresce = tot < P; const livres = new Set(q.its); for (const f of q.its) { const k = +(f.cs[cresce ? "flex-grow" : "flex-shrink"] ?? (cresce ? 0 : 1)); f.tp = f.hip; if (!k || (cresce ? f.bas > f.hip : f.bas < f.hip)) livres.delete(f); }
      const usado = () => q.its.reduce((a, f) => a + (livres.has(f) ? f.bas : f.tp) + f.bm, 0) + gm * (q.its.length - 1); const ini = P - usado();
      for (let g = 0; livres.size && g < 30; g++) {
        let livre = P - usado(); let sk = 0; for (const f of livres) sk += +(f.cs[cresce ? "flex-grow" : "flex-shrink"] ?? (cresce ? 0 : 1)); if (sk < 1) { const k = ini * sk; if (Math.abs(k) < Math.abs(livre)) livre = k; }
        const sb = cresce ? 0 : [...livres].reduce((a, f) => a + +(f.cs["flex-shrink"] ?? 1) * (f.bas - (col ? pv(f) : ph(f))), 0); let viol = 0;
        for (const f of livres) { let t = f.bas; if (cresce) t += sk ? livre * +(f.cs["flex-grow"] ?? 0) / sk : 0; else t += sb ? livre * +(f.cs["flex-shrink"] ?? 1) * (f.bas - (col ? pv(f) : ph(f))) / sb : 0; const c = max(f.min, min(f.max, t)); f.v = c - t; f.tp = c; viol += f.v; }
        if (Math.abs(viol) < .001) break; for (const f of [...livres]) if (viol > 0 ? f.v > 0 : f.v < 0) livres.delete(f);
      }
    }
    /* tamanho no outro sentido */
    for (const q of ls) {
      let c = 0, sub = 0, des = 0;
      for (const f of q.its) {
        if (col) { dispoe(f, iw, { ...(ok(f.lw) ? { w: f.lw } : {}), h: f.tp }, ih); f.ct = f.w + z(f.ml) + z(f.mr); }
        else { dispoe(f, iw, { w: f.tp }, ih); f.ct = f.h + z(f.mt) + z(f.mb); }
        if (!col && alinha(f, b) === "baseline" && ok(f.mt) && ok(f.mb)) { f.bl1 = f.base ?? f.h; sub = max(sub, f.bl1 + z(f.mt)); des = max(des, f.h - f.bl1 + z(f.mb)); } else c = max(c, f.ct);
      }
      q.c = max(c, sub + des); q.sub = sub;
    }
    const C = col ? iw : ih; const totC = () => ls.reduce((a, q) => a + q.c, 0) + gt * (ls.length - 1);
    if (!quebra && ls.length) { if (ok(C)) ls[0].c = C; else if (!col) { const mh = pedida(b, "min-height", b.chb), mx = pedida(b, "max-height", b.chb); if (ok(mh)) ls[0].c = max(ls[0].c, mh - pv(b)); if (ok(mx)) ls[0].c = min(ls[0].c, mx - pv(b)); } }
    let cAlvo = C; if (quebra && !col && !ok(C)) { const mh = pedida(b, "min-height", b.chb); if (ok(mh) && mh - pv(b) > totC()) cAlvo = mh - pv(b); }
    let sC = [0, 0]; if (quebra && ok(cAlvo)) { const livre = cAlvo - totC(), ac = cs["align-content"] || "stretch"; if ((ac === "stretch" || ac === "normal") && livre > 0) ls.forEach(q => { q.c += livre / ls.length; }); else sC = reparte(ac, livre, ls.length); }
    /* esticar e posicionar */
    let yc = sC[0]; if (/reverse/.test(cs["flex-wrap"] || "")) ls.reverse();
    for (const q of ls) {
      let autos = 0; for (const f of q.its) { if (col ? !ok(f.mt) : !ok(f.ml)) autos++; if (col ? !ok(f.mb) : !ok(f.mr)) autos++; }
      let livre = P - q.its.reduce((a, f) => a + f.tp + f.bm, 0) - gm * (q.its.length - 1); const ga = autos && livre > 0 ? livre / autos : 0; if (autos) livre = 0; const jc = cs["justify-content"] || "flex-start", [a0, en] = reparte(inv ? { "flex-end": "start", "flex-start": "end", start: "end" }[jc] || (jc === "normal" ? "end" : jc) : jc, livre, q.its.length);
      let p = a0; for (const f of inv ? [...q.its].reverse() : q.its) {
        const al = alinha(f, b), autoC = col ? !ok(f.ml) || !ok(f.mr) : !ok(f.mt) || !ok(f.mb);
        if ((al === "stretch" || al === "normal") && !autoC && !col && !ok(pedida(f, "height", ih)) && !(f.sub && f.el.localName !== "textarea" && f.el.localName !== "input" && f.el.localName !== "svg") ) { const alvo = limH(f, q.c - z(f.mt) - z(f.mb), ih); if (Math.abs(alvo - f.h) > .01) dispoe(f, iw, { w: f.tp, h: alvo }, ih); }
        if (col) p += ok(f.mt) ? f.mt : ga; else p += ok(f.ml) ? f.ml : ga;
        const tam = col ? f.w : f.h, m1 = col ? f.ml : f.mt, m2 = col ? f.mr : f.mb, lv = q.c - tam - z(m1) - z(m2); let c;
        if (autoC) c = !ok(m1) ? (!ok(m2) ? max(0, lv) / 2 : max(0, lv)) : m1; else c = z(m1) + (al === "center" ? lv / 2 : fimA(al) ? lv : al === "baseline" && !col ? q.sub - f.bl1 - z(f.mt) : 0);
        if (col) { f.x = x0 + yc + c; f.y = y0 + p; p += f.h + (ok(f.mb) ? f.mb : ga); } else { f.x = x0 + p; f.y = y0 + yc + c; p += f.w + (ok(f.mr) ? f.mr : ga); }
        p += gm + en;
      }
      yc += q.c + gt + sC[1];
    }
    { const f = its.find(q => alinha(q, b) === "baseline") || its[0]; if (f) b.base = f.y + (f.base ?? f.h); } b.ult = b.base;
    const hc = col ? P : (ls.length ? ls.reduce((a, q) => a + q.c, 0) + gt * (ls.length - 1) : 0);
    soltosDe(b, iw, hc, x0, y0, ih, col); b.mtE = marg(z(b.mt)); b.mbE = marg(z(b.mb)); b.some = false; return semP || !col ? hc : P;
  }
  /* o que está solto dentro de fileira ou grade: sem posição pedida, fica onde o alinhamento manda */
  function soltosDe(b, iw, hc, x0, y0, ih, col) { const H = ok(ih) ? ih : hc; for (const f of b.soltos || []) { f.sx = x0; f.sy = y0; const grd = d1(b) === "grid", al = alinha(f, b), jc = grd ? f.cs["justify-self"] || b.cs["justify-items"] : b.cs["justify-content"]; f.ax = col ? al : jc; f.ay = col ? jc : al; f.aw = iw; f.ah = H; b.abs.push(f); } }

  /* ---------- grade ---------- */
  const trilhas = new Map();
  function leTrilhas(v) {
    let r = trilhas.get(v); if (r) return r; r = []; const p = []; let n = 0, a = ""; for (const c of v) { if (c === "(") n++; else if (c === ")") n--; if (c === " " && !n) { if (a) p.push(a); a = ""; } else a += c; } if (a) p.push(a);
    for (const t of p) { const m = t.match(/^repeat\(\s*([^,]+),(.+)\)$/); if (m) r.push({ rep: m[1].trim(), its: leTrilhas(m[2].trim()) }); else r.push(trilha1(t)); } trilhas.set(v, r); return r;
  }
  const trilha1 = t => { const m = t.match(/^minmax\((.+)\)$/); if (m) { let n = 0, k = 0; for (; k < m[1].length; k++) { const c = m[1][k]; if (c === "(") n++; else if (c === ")") n--; else if (c === "," && !n) break; } return { a: m[1].slice(0, k).trim(), b: m[1].slice(k + 1).trim() }; } return /fr$/.test(t) ? { a: "auto", b: t } : { a: t, b: t }; };
  function modelo(b, k, base, n) {
    const v = b.cs[k]; if (!v || v === "none") return []; const g = z(len(b.cs, k === "grid-template-columns" ? "column-gap" : "row-gap", base)), r = [];
    for (const t of leTrilhas(v)) { if (!t.rep) { r.push(t); continue; } let q; if (/^auto/.test(t.rep)) { const w = t.its.reduce((a, x) => { const mx = /fr|auto|content/.test(x.b) ? NaN : est.valor(b.cs, x.b, base), mi = /auto|content/.test(x.a) ? 0 : est.valor(b.cs, x.a, base); return a + (ok(mx) ? max(mx, mi) : mi); }, 0); q = ok(base) ? max(1, Math.floor((base + g + .01) / (w + g * t.its.length))) : 1; if (t.rep === "auto-fit") q = min(q, max(1, Math.ceil(n / t.its.length))); } else q = +t.rep; for (let i = 0; i < q; i++) r.push(...t.its); }
    return r;
  }
  function lugares(b, its, nc) {   // em que coluna e linha cada item cai
    const num = (v, n) => { if (!v || v === "auto") return null; const m = v.match(/^span\s+(\d+)$/); if (m) return { s: +m[1] }; const k = +v; return ok(k) ? { l: k < 0 ? n + 2 + k : k } : null; };
    const fluxoCol = /column/.test(b.cs["grid-auto-flow"] || ""), nl = leTrilhas(b.cs["grid-template-rows"] && b.cs["grid-template-rows"] !== "none" ? b.cs["grid-template-rows"] : "").length; const cheio = new Set(), livre = (c, l, sc, sl) => { for (let i = 0; i < sc; i++) for (let j = 0; j < sl; j++) if (cheio.has(`${c + i},${l + j}`)) return false; return true; }, marca = (f, c, l) => { f.gc = c; f.gl = l; for (let i = 0; i < f.gsc; i++) for (let j = 0; j < f.gsl; j++) cheio.add(`${c + i},${l + j}`); };
    const faixa = (a, z1, n) => { const x = num(a, n), y = num(z1, n); let ini = null, sp = 1; if (x?.l && y?.l) { ini = min(x.l, y.l); sp = max(1, Math.abs(y.l - x.l)); } else if (x?.l) { ini = x.l; sp = y?.s || 1; } else if (y?.l) { sp = x?.s || 1; ini = y.l - sp; } else sp = x?.s || y?.s || 1; return [ini === null ? null : ini - 1, sp]; };
    for (const f of its) { [f.pc, f.gsc] = faixa(f.cs["grid-column-start"], f.cs["grid-column-end"], nc); [f.pl1, f.gsl] = faixa(f.cs["grid-row-start"], f.cs["grid-row-end"], nl); if (nc && f.pc === null) f.gsc = min(f.gsc, nc); }
    for (const f of its) if (f.pc !== null && f.pl1 !== null) marca(f, f.pc, f.pl1);
    const N = max(nc, 1, ...its.map(f => (f.pc ?? 0) + f.gsc));
    if (fluxoCol) { let c = 0, l = 0; const M = max(nl, 1); for (const f of its) { if (f.gc !== undefined && f.pc !== null && f.pl1 !== null) continue; if (f.pl1 !== null) { let k = 0; while (!livre(k, f.pl1, f.gsc, f.gsl)) k++; marca(f, k, f.pl1); continue; } while (l + f.gsl > M || !livre(c, l, f.gsc, f.gsl)) { l++; if (l + f.gsl > M) { l = 0; c++; } } marca(f, c, l); } return; }
    for (const f of its) if (f.pc === null && f.pl1 !== null) { let c = 0; while (!livre(c, f.pl1, f.gsc, f.gsl)) c++; marca(f, c, f.pl1); }
    let c = 0, l = 0; for (const f of its) { if (f.pl1 !== null) continue; if (f.pc !== null) { if (f.pc < c) l++; c = f.pc; while (!livre(c, l, f.gsc, f.gsl)) l++; marca(f, c, l); } else { for (;;) { if (c + f.gsc > N) { c = 0; l++; } if (livre(c, l, f.gsc, f.gsl)) break; c++; } marca(f, c, l); } }
  }
  /* tamanho de cada trilha. contrib(f) devolve [mínimo, máximo] do item naquele sentido */
  function medeTrilhas(b, ts, its, ci, sp, contrib, avail, g, estica) {
    const fr = t => /fr$/.test(t.b) ? parseFloat(t.b) : 0, fixo = v => /auto|content|fr$/.test(v) ? NaN : est.valor(b.cs, v, avail); 
    const T = ts.map(t => { const a = fixo(t.a), c = fixo(t.b); return { t, fr: fr(t), base: ok(a) ? a : 0, lim: ok(c) ? max(c, ok(a) ? a : 0) : Infinity, aMin: !ok(a), aMax: !ok(c) && !fr(t), mc: t.b === "max-content", mi: t.b === "min-content" }; });
    for (const x of T) x.gr = x.lim === Infinity ? x.base : x.lim;
    const gmax = T.map(() => 0);
    for (const f of its) { if (f[sp] !== 1) continue; const x = T[f[ci]], i = contrib(f); if (!x) continue; if (x.aMin) x.base = max(x.base, x.t.a === "max-content" ? i[1] : i[0]); if (x.aMax) gmax[f[ci]] = max(gmax[f[ci]], x.mi ? i[0] : i[1]); }
    for (const f of [...its].filter(q => q[sp] > 1).sort((p, q) => p[sp] - q[sp])) { const fa = T.slice(f[ci], f[ci] + f[sp]), i = contrib(f), gs = g * (f[sp] - 1); const temFr = fa.some(x => x.fr), ax = temFr ? [] : fa.filter(x => x.aMin), alvo = ax.length ? ax : fa.filter(x => x.aMin && x.fr), falta = i[0] - gs - fa.reduce((a, x) => a + x.base, 0); if (falta > 0 && alvo.length && !(temFr && ok(avail))) for (const x of alvo) x.base += falta / alvo.length; const mx = fa.filter(x => x.aMax); if (mx.length && !fa.some(x => x.fr)) { const fl = i[1] - gs - fa.reduce((a, x) => a + max(x.base, gmax[T.indexOf(x)] || (x.lim === Infinity ? 0 : x.lim)), 0); if (fl > 0) for (const x of mx) gmax[T.indexOf(x)] = max(x.base, gmax[T.indexOf(x)]) + fl / mx.length; } }
    T.forEach((x, i) => { if (x.aMax) x.lim = max(x.base, gmax[i]); else if (x.lim !== Infinity) x.lim = max(x.lim, x.base); });
    const gs = g * max(0, T.length - 1), mi = T.reduce((a, x) => a + x.base, 0) + gs; let ma;
    { const ff = T.filter(x => x.fr); let u = 0; for (const f of its) { const fa = T.slice(f[ci], f[ci] + f[sp]), q = fa.filter(x => x.fr); if (q.length) { const s = contrib(f)[1] - g * (f[sp] - 1) - fa.filter(x => !x.fr).reduce((a, x) => a + (x.lim === Infinity ? x.base : x.lim), 0); u = max(u, s / max(1, q.reduce((a, x) => a + x.fr, 0))); } } ma = T.reduce((a, x) => a + (x.fr ? max(x.base, u * x.fr) : x.lim === Infinity ? x.base : x.lim), 0) + gs; if (ff.length) for (const x of T) x.u = u; }
    let livre = ok(avail) ? avail - mi : Infinity;
    if (livre === Infinity) { for (const x of T) if (!x.fr && x.lim !== Infinity) x.base = max(x.base, x.lim); }
    else if (livre > 0) { let cres = T.filter(x => !x.fr && x.lim > x.base + .001); while (cres.length && livre > .001) { const q = livre / cres.length; let usou = 0; for (const x of cres) { const d = min(q, x.lim - x.base); x.base += d; usou += d; } livre -= usou; cres = cres.filter(x => x.lim > x.base + .001); if (usou < .001) break; } }
    const ff = T.filter(x => x.fr);
    if (ff.length) { if (ok(avail)) { let tr = new Set(ff); for (;;) { const resto = avail - gs - T.reduce((a, x) => a + (tr.has(x) ? 0 : x.base), 0), s = [...tr].reduce((a, x) => a + x.fr, 0), u = max(0, resto) / max(1, s), pior = [...tr].filter(x => x.base > u * x.fr + .001); if (!pior.length) { for (const x of tr) x.base = u * x.fr; break; } pior.forEach(x => tr.delete(x)); if (!tr.size) break; } } else for (const x of ff) x.base = max(x.base, x.u * x.fr); }
    else if (estica && ok(avail)) { const l2 = avail - gs - T.reduce((a, x) => a + x.base, 0), au = T.filter(x => x.t.b === "auto"); if (l2 > 0 && au.length) for (const x of au) x.base += l2 / au.length; }
    return { ts: T.map(x => x.base), mi, ma };
  }
  function colunas(b, iw, its) {
    for (const f of its) bordas(f, 0); let ts = modelo(b, "grid-template-columns", iw, its.length); lugares(b, its, ts.length); const n = max(ts.length, 1, ...its.map(f => f.gc + f.gsc)), au = leTrilhas(b.cs["grid-auto-columns"] || "auto")[0]; while (ts.length < n) ts.push(ts.length ? au : b.cs["grid-auto-columns"] ? au : trilha1("auto"));
    const g = z(len(b.cs, "column-gap", iw)), jc = b.cs["justify-content"]; return { g, ...medeTrilhas(b, ts, its, "gc", "gsc", f => { const i = f.sub ? (() => { const t = intr(f); return t; })() : intr(f), m = z(f.ml) + z(f.mr); const mn = pedida(f, "min-width", NaN), pct = /%/.test(f.cs.width || ""); return [(corta(f) && !f.sub && !ok(semPct(f, "width")) ? (ok(mn) ? mn : 0) : mn === 0 && !ok(semPct(f, "width")) && !f.sub ? 0 : pct && f.sub ? 0 : i[0]) + m, i[1] + m]; }, iw, g, !jc || jc === "normal" || jc === "stretch") };
  }
  function grade(b, iw, ih) {
    const its = itens(b), cs = b.cs, x0 = b.bl + b.pl, y0 = b.bt + b.pt, C = colunas(b, iw, its), g = C.g, gl = z(len(cs, "row-gap", ih)); const jc = cs["justify-content"] || "normal"; const livreC = iw - C.ts.reduce((a, v) => a + v, 0) - g * (C.ts.length - 1), [cx0, cen] = reparte(jc, livreC, C.ts.length);
    const px = []; { let x = cx0; for (const t of C.ts) { px.push(x); x += t + g + cen; } }
    const larguraDe = f => { let w = 0; for (let i = f.gc; i < f.gc + f.gsc; i++) w += C.ts[i] || 0; return w + (g + cen) * (f.gsc - 1); };
    const ji = cs["justify-items"], just = f => { const s = f.cs["justify-self"]; return s && s !== "auto" ? s : ji || "stretch"; };
    for (const f of its) { const cw = larguraDe(f); f.gw = cw; bordas(f, cw); const e = just(f), auto = !ok(f.ml) || !ok(f.mr); f.justa = !((e === "stretch" || e === "normal") && !auto); f.ow = f.sub ? undefined : f.justa && !ok(pedida(f, "width", cw, cw)) ? limW(f, encolhe(f, cw), cw) : undefined; if (f.sub && !f.justa && !ok(pedida(f, "width", cw)) && f.el.localName !== "svg" && f.el.localName !== "img") f.ow = cw - z(f.ml) - z(f.mr); dispoe(f, cw, ok(f.ow) ? { w: f.ow } : {}); }
    const tl = modelo(b, "grid-template-rows", ih, its.length), nl = max(tl.length, 0, ...its.map(f => f.gl + f.gsl)), au = leTrilhas(cs["grid-auto-rows"] || "auto"); let k = 0; while (tl.length < nl) tl.push(au[k++ % au.length]);
    let H = ih; const ac = cs["align-content"] || "normal"; if (!ok(H)) { const mh = pedida(b, "min-height", b.chb) - pv(b); if (ok(mh)) H = undefined; }
    /* alinhados pela linha de base: a sobra de cima de cada um conta na altura da fileira */
    const bl = new Map(); for (const f of its) if (alinha(f, b) === "baseline") { const q = f.base ?? f.h; f.bl1 = q; bl.set(f.gl, max(bl.get(f.gl) || 0, q + z(f.mt))); }
    const alt = f => { const h = f.h + z(f.mt) + z(f.mb) + (f.bl1 !== undefined && alinha(f, b) === "baseline" ? bl.get(f.gl) - f.bl1 - z(f.mt) : 0); return [h, h]; };
    let L = medeTrilhas(b, tl, its, "gl", "gsl", alt, ok(H) ? H : undefined, gl, ac === "normal" || ac === "stretch"); let tot = L.ts.reduce((a, v) => a + v, 0) + gl * max(0, L.ts.length - 1);
    if (!ok(H)) { const mh = pedida(b, "min-height", b.chb) - pv(b); if (ok(mh) && tot < mh) { H = mh; L = medeTrilhas(b, tl, its, "gl", "gsl", alt, H, gl, ac === "normal" || ac === "stretch"); tot = L.ts.reduce((a, v) => a + v, 0) + gl * max(0, L.ts.length - 1); } }
    const [ly0, len1] = ok(H) ? reparte(ac, H - tot, L.ts.length) : [0, 0], py = []; { let y = ly0; for (const t of L.ts) { py.push(y); y += t + gl + len1; } }
    for (const f of its) {
      let h = 0; for (let i = f.gl; i < f.gl + f.gsl; i++) h += L.ts[i] || 0; h += (gl + len1) * (f.gsl - 1); const al = alinha(f, b), autoM = !ok(f.mt) || !ok(f.mb), cw = f.gw;
      if ((al === "stretch" || al === "normal") && !autoM && !ok(pedida(f, "height", h)) && !(f.sub && /^(svg|img|video|canvas)$/.test(f.el.localName)) && !ok(razao(f))) { const alvo = limH(f, h - z(f.mt) - z(f.mb), h); if (Math.abs(alvo - f.h) > .01) dispoe(f, cw, { ...(ok(f.ow) ? { w: f.ow } : {}), h: alvo }, h); } else if (/%/.test((f.cs.height || "") + (f.cs["max-height"] || "") + (f.cs["min-height"] || ""))) dispoe(f, cw, ok(f.ow) ? { w: f.ow } : {}, h);
      const e = just(f), lx = cw - f.w - z(f.ml) - z(f.mr), lv = h - f.h - z(f.mt) - z(f.mb);
      f.x = x0 + px[f.gc] + (!ok(f.ml) ? (!ok(f.mr) ? max(0, lx) / 2 : max(0, lx)) : f.ml + (!ok(f.mr) ? 0 : e === "center" ? lx / 2 : /end$|right/.test(e) ? lx : 0));
      f.y = y0 + py[f.gl] + (autoM ? (!ok(f.mt) ? (!ok(f.mb) ? max(0, lv) / 2 : max(0, lv)) : f.mt) : f.mt + (al === "center" ? lv / 2 : fimA(al) ? lv : al === "baseline" ? bl.get(f.gl) - f.bl1 - f.mt : 0));
      if (b.base === null && f.base !== null && f.base !== undefined && f.gl === 0) b.base = f.y + f.base;
    }
    b.ult = b.base; soltosDe(b, iw, tot, x0, y0, ih, false); b.mtE = marg(z(b.mt)); b.mbE = marg(z(b.mb)); b.some = false; return tot;
  }

  /* ---------- tabela simples: colunas pelo conteúdo ---------- */
  function linhasT(b) { if (b.trs) return b.trs; const r = [], anda = l => { for (const f of l) { if (f.t) continue; if (f.d === "table-row") r.push(f); else if (f.d === "table-row-group") anda(f.filhos); else if (f.d === "table-caption") b.cap = f; } }; anda(b.filhos); for (const t of r) { t.cel = t.filhos.filter(f => !f.t && f.d === "table-cell"); t.cel.forEach(c => { c.item = true; c.d = "block"; c.cs = c.cs; }); } return b.trs = r; }
  function colTabela(b) { const t = linhasT(b), col = b.cs["border-collapse"] === "collapse", s = col ? 0 : z(len(b.cs, "border-spacing", 0)); const r = []; for (const l of t) l.cel.forEach((c, i) => { bordas(c, 0); const v = intr(c); r[i] = [max(r[i]?.[0] || 0, v[0]), max(r[i]?.[1] || 0, v[1])]; }); r.g = s * (r.length + 1); r.s = s; return r; }
  function tabela(b, iw) {
    const cs = colTabela(b), s = cs.s, ma = cs.reduce((a, c) => a + c[1], 0), mi = cs.reduce((a, c) => a + c[0], 0), av = iw - cs.g, ws = cs.map(c => av >= ma ? c[1] + (ma ? (av - ma) * c[1] / ma : 0) : c[0] + (ma > mi ? (av - mi) * (c[1] - c[0]) / (ma - mi) : 0)); const x0 = b.bl + b.pl; let y = b.bt + b.pt; const out = [];
    if (b.cap) { b.cap.item = true; b.cap.d = "block"; dispoe(b.cap, iw); b.cap.x = x0; b.cap.y = y; y += b.cap.h; out.push(b.cap); } y += s;
    for (const t of linhasT(b)) { let x = s, h = 0; bordas(t, iw); t.cel.forEach((c, i) => { dispoe(c, ws[i], { w: ws[i] }); h = max(h, c.h); }); const ph1 = pedida(t, "height"); if (ok(ph1)) h = max(h, ph1); t.cel.forEach((c, i) => { const d = h - c.h; c.h = h; if (d > 0 && !/top|baseline/.test(c.cs["vertical-align"] || "middle")) { for (const l of c.linhas || []) l.y += d / 2; for (const f of c.filhos) f.y += d / 2; } c.x = x; c.y = 0; x += ws[i] + s; }); t.x = x0; t.y = y; t.w = iw; t.h = h; t.filhos = t.cel; t.abs = []; y += h + s; out.push(t); }
    b.filhos = out; b.mtE = marg(z(b.mt)); b.mbE = marg(z(b.mb)); b.some = false; return y - b.bt - b.pt;
  }

  /* ---------- o que está solto (absolute, fixed), depois que o resto achou lugar ---------- */
  function soltos(b, cb, ox, oy) {   // cb: caixa de referência; ox, oy: onde b começa dentro dela
    const ref = b.pos && b.pos !== "static" || b.raiz || (b.cs.transform && b.cs.transform !== "none") ? { b, x: 0, y: 0 } : { b: cb, x: ox, y: oy };
    for (const f of b.abs) {
      const fixo = f.pos === "fixed", R = fixo ? null : ref.b, W = fixo ? tela.w : R.w - R.bl - R.br, H = fixo ? tela.h : R.h - R.bt - R.bb; bordas(f, W); f.chb = H;
      const l = len(f.cs, "left", W), r = len(f.cs, "right", W), t = len(f.cs, "top", H), q = len(f.cs, "bottom", H); let w = pedida(f, "width", W, W - z(l) - z(r) - z(f.ml) - z(f.mr)), h = pedida(f, "height", H); const rz = razao(f);
      if (!ok(w) && !f.sub) { if (ok(l) && ok(r)) w = W - l - r - z(f.ml) - z(f.mr); else if (ok(rz) && ok(h)) w = h * rz; else { const [mi, ma] = intr(f); w = min(ma, max(mi, W - z(l) - z(r) - z(f.ml) - z(f.mr))); } } if (!f.sub) w = limW(f, w, W);
      if (!ok(h) && ok(t) && ok(q) && !f.sub && !(f.cs.height && /content/.test(f.cs.height))) h = H - t - q - z(f.mt) - z(f.mb); if (ok(h) && !f.sub) h = limH(f, h, H);
      f.item = true; dispoe(f, W, { ...(ok(w) ? { w } : {}), ...(ok(h) ? { h } : {}) }, H);
      /* posição dentro da referência; depois volta para a conta de quem o contém */
      const bx = fixo ? 0 : R.bl, by = fixo ? 0 : R.bt; let x, y;
      const lx = W - z(l) - z(r) - f.w, ly = H - z(t) - z(q) - f.h; const ml = ok(f.ml) ? f.ml : ok(l) && ok(r) ? (ok(f.mr) ? lx - f.mr : max(0, lx / 2)) : 0, mt = ok(f.mt) ? f.mt : ok(t) && ok(q) ? (ok(f.mb) ? ly - f.mb : max(0, ly / 2)) : 0;
      const estX = ref.x + f.sx + z(f.ml) + (f.ax ? (/center/.test(f.ax) ? (f.aw - f.w) / 2 : /end$/.test(f.ax) ? f.aw - f.w : 0) : 0), estY = ref.y + f.sy + z(f.mt) + (f.ay ? (/center/.test(f.ay) ? (f.ah - f.h) / 2 : /end$/.test(f.ay) ? f.ah - f.h : 0) : 0);
      if (fixo) { const p = absoluto(b); x = ok(l) ? l + ml : ok(r) ? W - r - z(f.mr) - f.w : p[0] + f.sx + ml; y = ok(t) ? t + mt : ok(q) ? H - q - z(f.mb) - f.h : p[1] + f.sy + mt; f.fx = x; f.fy = y; f.x = x - p[0]; f.y = y - p[1]; }
      else { x = ok(l) ? bx + l + ml : ok(r) ? bx + W - r - z(f.mr) - f.w : estX; y = ok(t) ? by + t + mt : ok(q) ? by + H - q - z(f.mb) - f.h : estY; f.x = x - ref.x; f.y = y - ref.y; }
      f.pai = b; soltos(f, f, 0, 0);
    }
    for (const f of b.filhos) { f.pai = b; soltos(f, ref.b, ref.x + f.x, ref.y + f.y); }
    for (const f of b.inlEl || []) { f.pai = b; }
  }
  /* position: sticky. Até onde ela anda, e quanto anda com a rolagem de agora */
  function presa(b) {
    let s = b.pai, x = b.x, y = b.y; while (s && !(s.el && (rolaY(s) || rolaX(s)))) { if (!s.pai) return null; x += s.x; y += s.y; s = s.pai; } if (!s) return null;
    const H = s.h - s.bt - s.bb - s.pt - s.pb, W = s.w - s.bl - s.br - s.pl - s.pr, t = len(b.cs, "top", H), q = len(b.cs, "bottom", H), l = len(b.cs, "left", W), p = b.pai, cy = y - b.y + p.bt + p.pt - s.bt - s.pt, cf = y - b.y + p.h - p.bb - p.pb - s.bt - s.pt;
    return { s, y: y - s.bt - s.pt, x: x - s.bl - s.pl, H, W, top: ok(t) ? t : null, bottom: ok(q) ? q : null, left: ok(l) ? l : null, min: p === s ? cy : cy, max: p === s ? max(cf, s.sh - s.pb - s.pt) : cf };
  }
  function grudou(b) { const k = presa(b); if (!k) return [0, 0]; const sy = k.s.el._sy || 0, sx = k.s.el._sx || 0; let d = 0, e = 0; if (k.top !== null && k.y < sy + k.top) d = min(sy + k.top - k.y, max(0, k.max - b.h - z(b.mb) - k.y)); if (k.bottom !== null && k.y + b.h > sy + k.H - k.bottom) d = max(sy + k.H - k.bottom - b.h - k.y, min(0, k.min - k.y)); if (k.left !== null && k.x < sx + k.left) e = sx + k.left - k.x; return [e, d]; }
  const absoluto = b => { let x = 0, y = 0; for (let p = b; p; p = p.pai) { x += p.x; y += p.y; if (p.pos === "sticky") { const g = grudou(p); x += g[0]; y += g[1]; } if (p.pai && p.pai.el && p.pos !== "fixed") { x -= p.pai.el._sx || 0; y -= p.pai.el._sy || 0; } } return [x, y]; };

  /* até onde o conteúdo de uma caixa que rola chega */
  function alcance(b) {
    let mx = 0, my = 0; const ve = (f, x, y, sobe) => { if (f.pos === "fixed") return; mx = max(mx, x + f.w + (sobe ? z(f.mr) : 0)); my = max(my, y + f.h + (sobe ? z(f.mb) : 0)); if (corta(f) || f.sub) return; for (const l of f.linhas || []) { mx = max(mx, x + l.x + l.w); my = max(my, y + l.y + l.h); } for (const g of f.filhos) ve(g, x + g.x, y + g.y); for (const g of f.abs) ve(g, x + g.x, y + g.y); };
    for (const l of b.linhas || []) { mx = max(mx, l.x + l.w + (rolaX(b) ? b.pr : 0)); my = max(my, l.y + l.h); } for (const f of b.filhos) ve(f, f.x, f.y, true); for (const f of b.abs) ve(f, f.x, f.y);
    b.sw = max(b.w - b.bl - b.br, mx - b.bl); b.sh = max(b.h - b.bt - b.bb, my - b.bt, b.hc + b.pt + b.pb); if (rolaX(b) && b.filhos.length) { const u = max(...b.filhos.map(f => f.x + f.w + z(f.mr))); b.sw = max(b.sw, u + b.pr - b.bl); } if (rolaY(b) && b.filhos.length) b.sh = max(b.sh, max(...b.filhos.map(f => f.y + f.h + z(f.mb))) + b.pb - b.bt);
    for (const f of b.filhos) alcance(f); for (const f of b.abs) alcance(f);
  }

  let refaz = false, raiz = null;
  function arruma() {
    est.confere(med.versao); est.estados(); est.desenhos.clear();
    let n = 0; do { refaz = false; raiz = constroi(doc.documentElement, null, est.temMudou()); raiz.raiz = true; raiz.pos = "relative"; dispoe(raiz, tela.w, { w: tela.w, h: tela.h }, tela.h); } while (refaz && est.conteiner && ++n < 3);
    soltos(raiz, raiz, 0, 0); alcance(raiz); doc.raizCaixa = raiz; return raiz;
  }
  /* só desenhos mudaram por dentro: nenhuma caixa sai do lugar */
  function arrumaDesenhos() { for (const s of est.desenhos) { if (!s.isConnected || !s._cx2) continue; estilaSvg(s, s._cs, s._fil); s._fil = 0; } est.desenhos.clear(); }
  return { arruma, arrumaDesenhos, absoluto, presa, grudou, corta, rolaY, rolaX, fonte, metr, altl, esp, larg };
}
