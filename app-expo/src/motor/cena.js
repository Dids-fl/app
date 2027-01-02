/* transforma as caixas calculadas na lista do que pintar: peças simples (caixa, texto, desenho, campo, área que rola), já em pontos.
   Peça igual à da última vez volta a ser a mesma: o celular só mexe no que mudou */
import { cor, parte, pinta, rgba } from "./estilo.js";
import { caixaDaForma, comprimento, doAtributo, IDENT, vezes } from "./caminho.js";
import { doCodigo, leAnimacao, linhaDoTempo, matriz, transicao } from "./anima.js";

const r2 = v => Math.round(v * 100) / 100, ok = v => v === v && v !== undefined && v !== null, LADOS = ["Top", "Right", "Bottom", "Left"], CANTOS = ["top-left", "top-right", "bottom-right", "bottom-left"];
const PAPEIS = { button: "button", a: "link", summary: "button", h1: "header", h2: "header", h3: "header", h4: "header" }, ARIA = { button: "button", switch: "switch", radio: "radio", checkbox: "checkbox", tab: "tab", link: "link", img: "image", slider: "adjustable", progressbar: "progressbar", option: "button", heading: "header", menuitem: "menuitem", radiogroup: "radiogroup", tablist: "tablist", alert: "alert" };

export function fazCena({ doc, est, cx, tela, QUADROS }) {
  const linhas = new Map();   // animações já calculadas
  const SEM = { t: "nada" };
  /* ---------- peça igual volta a mesma ---------- */
  const FORA = new Set(["f", "mesa", "pronta"]);   // não contam na comparação
  const igual = (a, b, topo) => {
    if (a === b) return true; if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a)) { if (!Array.isArray(b) || a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (!igual(a[i], b[i])) return false; return true; }
    for (const k in a) if (!(topo && FORA.has(k)) && a[k] !== b[k] && !igual(a[k], b[k])) return false; for (const k in b) if (a[k] === undefined && b[k] !== undefined && !(topo && FORA.has(k))) return false; return true;
  };
  const fecha = (no, velho) => {
    if (no.pronta) return no; const f = no.f, v = velho?.t === no.t ? velho : null;
    if (f) { const a = v?.f, n = a?.length || 0; let m = null; for (let i = 0; i < f.length; i++) { const k = f[i].k; let x = i < n && a[i].k === k ? a[i] : undefined; if (!x && n) { if (!m) { m = new Map(); for (const y of a) m.set(y.k, y); } x = m.get(k); } f[i] = fecha(f[i], x); } }
    no.pronta = 1; let r = no; if (v && (f?.length || 0) === (v.f?.length || 0) && igual(no, v, true)) { r = v; if (f) for (let i = 0; i < f.length; i++) if (f[i] !== v.f[i]) { r = no; break; } }
    const g = guardadas.get(no); if (g) { guardadas.delete(no); g.no = r; guardadas.set(r, g); }
    if (r.mesa) { r.mesa.no = r; const el = deQuem.get(no); if (el) el._mesa = r.mesa; }
    if (r.f && r.t !== "svg") for (let i = 0; i < r.f.length; i++) { const q = r.f[i].mesa; if (q) { q.lista = r.f; q.i = i; } }
    return r;
  };
  /* cada desenho tem a sua "mesa": quando só ele muda (o porquinho se mexendo), a peça nova vai direto para quem o pinta, sem passar pela tela inteira */
  const guardadas = new WeakMap(), deQuem = new WeakMap();
  const fazMesa = no => { const l = new Set(), q = { no, lista: null, i: 0, assina: f => { l.add(f); return () => l.delete(f); }, pega: () => q.no, avisa() { for (const f of l) f(); } }; return q; };
  /* ---------- pintura de uma caixa ---------- */
  function raios(b) {
    const cs = b.cs; if (!cs["border-top-left-radius"] && !cs["border-bottom-left-radius"] && !cs["border-top-right-radius"] && !cs["border-bottom-right-radius"]) return null;
    const r = CANTOS.map(k => { const v = est.len(cs, `border-${k}-radius`, Math.min(b.w, b.h)); return ok(v) ? Math.max(0, v) : 0; }); if (!r.some(Boolean)) return null;
    const f = Math.min(1, b.w / (r[0] + r[1] || 1), b.w / (r[2] + r[3] || 1), b.h / (r[0] + r[3] || 1), b.h / (r[1] + r[2] || 1)); return r.map(v => r2(v * f));
  }
  /* o vidro embaçado vira a cor cheia que ele tem sobre o fundo da tela */
  const semVidro = (cs, c) => { const f = rgba(est.troca("var(--fundo)", cs.vars)) || [0, 0, 0]; return [0, 1, 2].map(i => c[i] * c[3] + f[i] * (1 - c[3])).concat(1); };
  const transparente = c => !c || c[3] === 0;
  function pele(b, s) {
    const cs = b.cs; let g = null; const fundo = cor(cs, cs["background-color"]), texto = cs["background-clip"] === "text"; if (!transparente(fundo) && !texto) s.backgroundColor = pinta(cs["backdrop-filter"] && cs["backdrop-filter"] !== "none" && fundo[3] < 1 ? semVidro(cs, fundo) : fundo);
    const im = cs["background-image"]; if (im && im !== "none" && !texto) g = im;
    const bo = [b.bt, b.br, b.bb, b.bl]; if (bo.some(Boolean)) {
      const cl = ["top", "right", "bottom", "left"].map(l => pinta(cor(cs, cs[`border-${l}-color`] || "currentcolor"))), e = cs["border-top-style"]; if (bo.every(v => v === bo[0]) && cl.every(c => c === cl[0])) { s.borderWidth = bo[0]; s.borderColor = cl[0]; if (e === "dashed" || e === "dotted") s.borderStyle = e; } else LADOS.forEach((l, i) => { if (bo[i]) { s[`border${l}Width`] = bo[i]; s[`border${l}Color`] = cl[i]; } }); }
    const r = raios(b); if (r) { if (r.every(v => v === r[0])) s.borderRadius = r[0]; else { s.borderTopLeftRadius = r[0]; s.borderTopRightRadius = r[1]; s.borderBottomRightRadius = r[2]; s.borderBottomLeftRadius = r[3]; } }
    const so = cs["box-shadow"]; if (so && so !== "none") { const l = parte(so, ",").map(x => sombra(x, cs)).filter(Boolean); if (l.length) s.boxShadow = l.join(", "); }
    const fi = cs.filter?.match(/brightness\(([\d.]+)\)/); if (fi && !texto && fundo?.[3] === 1) s.filter = [{ brightness: +fi[1] }]; else if (fi) s.opacity = r2((s.opacity ?? 1) * .7);   // no iPhone, o brilho pinta um retângulo em quem não tem fundo
    if (cs.opacity !== undefined && +cs.opacity !== 1) s.opacity = +cs.opacity;
    const ou = cs["outline-style"]; if (ou && ou !== "none" && !/focus/.test(ou)) { const w = est.len(cs, "outline-width"); if (w > 0) { s.outlineWidth = w; s.outlineStyle = "solid"; s.outlineColor = pinta(cor(cs, cs["outline-color"])); s.outlineOffset = est.len(cs, "outline-offset") || 0; } }
    return g;
  }
  /* contorno feito com sombra sem borrão: vira uma moldura atrás do conteúdo. No iPhone, a sombra é pintada por cima do que está dentro e cobria o texto */
  function aneis(b, s) {
    if (!s.boxShadow) return []; const f = [], resta = []; parte(s.boxShadow, ",").forEach((x, i) => {
      const m = x.match(/^(inset )?0px 0px 0px ([\d.]+)px (.+)$/), d = m && !m[1] ? +m[2] : 0; if (!m || (d && cx.corta(b))) return resta.push(x);
      const r = raios(b) || [0, 0, 0, 0], q = { borderWidth: +m[2], borderColor: m[3] }; CANTOS.forEach((_, j) => { q["border" + ["TopLeft", "TopRight", "BottomRight", "BottomLeft"][j] + "Radius"] = r[j] ? r2(r[j] + d) : 0; });
      f.unshift({ k: "an" + i, t: "v", x: r2(-d - b.bl), y: r2(-d - b.bt), w: r2(b.w + 2 * d), h: r2(b.h + 2 * d), s: q, pn: 1 }); });
    if (resta.length) s.boxShadow = resta.join(", "); else delete s.boxShadow; return f;
  }
  const sombra = (x, cs) => { const p = parte(x), c = p.find(y => !/^(inset|-?[\d.]+[a-z]*|calc\(.*)$/.test(y)) || "currentcolor", k = cor(cs, c), n = p.filter(y => /^-?[\d.]|^calc/.test(y)).map(y => est.valor(cs, y)); return transparente(k) || !n.some(Boolean) ? null : `${p.includes("inset") ? "inset " : ""}${[0, 1, 2, 3].map(i => r2(n[i] || 0) + "px").join(" ")} ${pinta(k)}`; };
  /* fundo em degradê ou anel: vira desenho */
  function degrade(v) {
    const m = v.match(/^linear-gradient\((.*)\)$/s); if (!m) return null; const p = parte(m[1], ","); let ang = 180; if (/deg$/.test(p[0])) ang = parseFloat(p.shift()); else if (/^to /.test(p[0])) ang = { "to right": 90, "to left": 270, "to top": 0 }[p.shift()] ?? 180;
    const q = p.map(x => { const y = parte(x), k = y.find(z => /%$/.test(z)); return [y.filter(z => z !== k).join(" "), k ? parseFloat(k) / 100 : null]; }); q.forEach((x, i) => { if (x[1] === null) x[1] = i === 0 ? 0 : i === q.length - 1 ? 1 : i / (q.length - 1); });
    const a = (ang - 90) * Math.PI / 180; return { de: [r2(.5 - Math.cos(a) / 2), r2(.5 - Math.sin(a) / 2), r2(.5 + Math.cos(a) / 2), r2(.5 + Math.sin(a) / 2)], c: q.map(([c, o]) => { const k = rgba(c) || [0, 0, 0, 0]; return [r2(o), pinta([k[0], k[1], k[2], 1]), r2(k[3])]; }) };
  }
  function fundoDesenhado(b, g, s) {
    const w = b.w - b.bl - b.br, h = b.h - b.bt - b.bb, cn = g.match(/conic-gradient\((.+?) ([\d.]+(?:deg|turn|%)|calc\([^)]*\)),\s*(.+?) 0/);
    if (cn) { const v = cn[2], q = v.endsWith("%") ? parseFloat(v) / 100 : (est.valor(b.cs, v) || 0) / 360, e = 3, r = Math.min(w, h) / 2 - e / 2, c = 2 * Math.PI * r; s.borderRadius = undefined; const cf = { cx: r2(w / 2), cy: r2(h / 2), r: r2(r), fill: "none", strokeWidth: e }, dentro = parte(g.match(/radial-gradient\(([^]*?)\),\s*conic/)?.[1] || "", ",")[1], f = [];
      if (dentro) f.push({ k: "0", t: "circle", p: { ...cf, r: r2(Math.min(w, h) / 2 - e), fill: pinta(rgba(parte(dentro)[0])) } }); f.push({ k: "1", t: "circle", p: { ...cf, stroke: pinta(rgba(cn[3])) } }); if (q > 0) f.push({ k: "2", t: "circle", p: { ...cf, stroke: pinta(rgba(cn[1])), strokeDasharray: [r2(c * Math.min(1, q)), r2(c + 1)], transform: `matrix(0 -1 1 0 ${r2(w / 2 - h / 2)} ${r2(h / 2 + w / 2)})`.replace("0 -1 1 0", "0 -1 1 0") } });
      return { k: "bg", t: "svg", x: 0, y: 0, w: r2(w), h: r2(h), vb: `0 0 ${r2(w)} ${r2(h)}`, f }; }
    const d = degrade(parte(g, ",")[0].startsWith("linear") ? parte(g, ",")[0] : ""); if (!d) return null; const nome = "g" + [...JSON.stringify(d)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
    return { k: "bg", t: "svg", x: 0, y: 0, w: r2(w), h: r2(h), vb: `0 0 ${r2(w)} ${r2(h)}`, f: [{ k: "d", t: "defs", f: [{ k: "g", t: "linearGradient", p: { id: nome, x1: d.de[0], y1: d.de[1], x2: d.de[2], y2: d.de[3] }, f: paradas(d) }] }, { k: "r", t: "rect", p: { x: 0, y: 0, width: r2(w), height: r2(h), fill: `url(#${nome})` } }] };
  }
  const paradas = d => d.c.map(([o, c, a], i) => ({ k: "" + i, t: "stop", p: { offset: o, stopColor: c, stopOpacity: a } }));

  /* ---------- transform, animação e mudança suave ---------- */
  const origem = (cs, w, h, d = ["50%", "50%"], x0 = 0, y0 = 0) => { const v = cs["transform-origin"]; let [a, b] = v ? parte(v) : d; if (b === undefined) { if (/top|bottom/.test(a)) { b = a; a = "50%"; } else b = "50%"; } const n = (x, t) => ({ left: 0, top: 0, center: t / 2, right: t, bottom: t })[x] ?? est.valor(cs, x, t); return [x0 + n(a, w), y0 + n(b, h)]; };
  const aoCentro = (m, w, h) => { const x = w / 2, y = h / 2; return [m[0], m[1], m[2], m[3], m[4] + m[0] * x + m[2] * y - x, m[5] + m[1] * x + m[3] * y - y].map(v => Math.round(v * 1e4) / 1e4); };
  const arruma = (an, w, h) => { if (!an) return an; for (const q of [an.antes, an.depois]) if (q?.m) q.m = q.m.map(m => aoCentro(m, w, h)); return an; };
  const guardada = (ch, f) => { let r = linhas.get(ch); if (r === undefined) { if (linhas.size > 300) linhas.clear(); linhas.set(ch, r = f()); } return r; };
  const AVISA = []; // animações que terminam e precisam avisar as regras do app
  /* base: { transform, opacity… } parados; c: contexto de medida; volta: o que o celular toca */
  function movimento(dono, sufixo, cs, c, base, final) {
    const l = leAnimacao(cs, est); let an = null;
    if (l.length) { const ch = [cs.animation, cs["animation-delay"], cs["animation-duration"], r2(c.w), r2(c.h), c.o.map(r2), r2(c.ph || 0), JSON.stringify(base), l.map(a => a.dur + "," + a.atraso)].join("|"); an = guardada(ch, () => final(linhaDoTempo(l, QUADROS, c, base))); if (an) { an = { id: `${dono.uid}${sufixo}|${cs.animation}|${l[0].atraso}`, ...an }; if (an.P && !an.L) AVISA.push([dono, an.id, an.P, "animationend"]); } }
    /* mudança suave: só quando é o mesmo elemento de antes */
    const ja = dono._pint ||= {}, a = ja[sufixo]; ja[sufixo] = base;
    if (cs.transition && cs.transition !== "none" && a && !an) { const t = transicao(a, base, cs.transition, c); if (t) { ja[sufixo + "t"] = { id: `${dono.uid}${sufixo}t${++vez}`, ...final(t) }; ja[sufixo + "f"] = agora() + t.P; AVISA.push([dono, ja[sufixo + "t"].id, t.P, "transitionend"]); } }
    if (!an && ja[sufixo + "t"]) { if (agora() < ja[sufixo + "f"]) an = ja[sufixo + "t"]; else delete ja[sufixo + "t"]; }
    return an;
  }
  let vez = 0; const agora = () => Date.now();

  /* ---------- acessibilidade ---------- */
  const fala = el => { let t = ""; for (const n of el.childNodes) { if (n.nodeType === 3) t += n.t; else if (n.at["aria-hidden"] === "true" || n._cs?.display === "none") continue; else if (n.at["aria-label"]) t += " " + n.at["aria-label"] + " "; else t += (n._cx2 && n._cx2.d !== "inline" ? " " : "") + fala(n) + (n._cx2 && n._cx2.d !== "inline" ? " " : ""); } return t; };
  const limpo = t => t.replace(/\s+/g, " ").trim();
  function acesso(el) {
    if (!el || el.svg && el.nome !== "svg") return null; const a = el.at, r = ARIA[a.role] || PAPEIS[el.localName], toca = /^(button|a|summary)$/.test(el.localName) || "data-a" in a || /^(button|switch|radio|checkbox|tab|option)$/.test(a.role || "");
    if (a["aria-hidden"] === "true" || "inert" in a) return { esconde: 1 }; if (!toca && !(a["aria-label"] && r) && r !== "header") return a["aria-live"] || a.role === "status" || a.role === "alert" ? { viva: a["aria-live"] || "polite" } : null;
    const q = { papel: r || (toca ? "button" : undefined), nome: limpo(a["aria-label"] || (a["aria-labelledby"] && doc.getElementById(a["aria-labelledby"])?.textContent) || fala(el)) }; if (toca) q.toca = el.uid; const e = {}; if (el.disabled || a["aria-disabled"] === "true") e.disabled = true; if (a["aria-selected"]) e.selected = a["aria-selected"] === "true"; if (a["aria-checked"]) e.checked = a["aria-checked"] === "true"; if (a["aria-pressed"]) e.selected = a["aria-pressed"] === "true"; if (a["aria-expanded"]) e.expanded = a["aria-expanded"] === "true"; if (a["aria-current"]) e.selected = true; if (Object.keys(e).length) q.estado = e; return q;
  }

  /* ---------- a ordem em que as peças ficam por cima umas das outras ---------- */
  const altura = f => { const z = f.cs?.["z-index"]; if (z && z !== "auto" && (f.pos && f.pos !== "static" || f.item)) return +z || .5; return f.pos && f.pos !== "static" || (f.cs?.transform && f.cs.transform !== "none") || (f.cs?.opacity !== undefined && +f.cs.opacity < 1) ? .5 : 0; };
  const pecas = b => { const l = [...b.filhos.filter(f => f.pos !== "fixed"), ...b.abs.filter(f => f.pos !== "fixed")]; const z = l.map((f, i) => [altura(f), f.o, i, f]); z.sort((a, c) => a[0] - c[0] || a[1] - c[1]); return z; };   // na ordem do documento
  const invisivel = b => b.cs["clip-path"] === "inset(50%)" || (b.w <= 1.01 && b.h <= 1.01 && cx.corta(b));

  let fixos = null;
  /* peça de uma caixa e tudo dentro dela. ox, oy: canto de dentro de quem a contém */
  function caixa(b, k, ox, oy, deco) {
    const cs = b.cs, el = b.el, s = {}; if (invisivel(b)) { const a = el && acesso(el); return a && !a.esconde && a.nome ? { k, t: "v", x: r2(b.x - ox), y: r2(b.y - oy), w: 1, h: 1, s: { opacity: 0 }, ac: a } : null; }
    const oculta = cs.visibility === "hidden", no = { k, t: "v", x: r2(b.x - ox), y: r2(b.y - oy), w: r2(b.w), h: r2(b.h), s }; if (b.anon) return conteudo(b, no, deco) ? no : null;
    let g = oculta ? null : pele(b, s); const dono = el || b.dono;
    const tr = cs.transform && cs.transform !== "none", c = { cs, est, w: b.w, h: b.h, o: null, pw: b.cw0, ph: b.pai?.h || 0 }; c.o = origem(cs, b.w, b.h);
    if (tr) { const m = aoCentro(matriz(cs, cs.transform, est, b.w, b.h, c.o), b.w, b.h); if (m.some((v, i) => v !== IDENT[i])) s.m = m; }
    if ((cs.animation && cs.animation !== "none") || (cs.transition && cs.transition !== "none")) { const fx = cs["background-color"] || "transparent", base = { transform: tr ? cs.transform : "none", opacity: cs.opacity ?? "1", "background-color": s.backgroundColor || "transparent", width: r2(b.w) + "px" }; if (b.solto && cs.top) base.top = cs.top; void fx; no.an = movimento(dono, b.pe || "", cs, c, base, a => arruma(a, b.w, b.h)) || undefined; no.vivo = 1; }
    if (el?.localName === "dialog" || el?._usaAnima) no.vivo = 1; if (el?._anima && el._anima.fim > agora()) { el._usaAnima = 1; no.vivo = 1; no.an = el._anima.an ||= { id: "j" + el.uid + "|" + ++vez, ...arruma(doCodigo(el._anima.q, el._anima.op, c, { transform: tr ? cs.transform : "none", opacity: cs.opacity ?? "1" }), b.w, b.h) }; }
    const a = acesso(el); if (a) no.ac = a; if (cs["pointer-events"] === "none") no.pn = 1;
    if (b.pos === "sticky") { const q = cx.presa(b); if (q && (q.top !== null || q.bottom !== null)) { no.preso = { u: q.s.el.uid, y: r2(q.y), h: r2(b.h), H: r2(q.H), top: q.top, bottom: q.bottom, min: r2(q.min), max: r2(q.max) }; } }
    if (cx.corta(b) && !b.sub && !(el && (cx.rolaY(b) || cx.rolaX(b)))) s.overflow = "hidden";
    const f = no.t === "v" && !cx.rolaY(b) && !cx.rolaX(b) ? aneis(b, s) : []; if (g) { const q = fundoDesenhado(b, g, s); if (q) { f.push(q); if (s.borderRadius) s.overflow = "hidden"; } }
    if (b.sub) { if (!oculta) substituido(b, no, f, deco); no.f = f.length ? f : undefined; return no; }
    const ry = cx.rolaY(b) && b.sh > b.h - b.bt - b.bb + 1, rx = cx.rolaX(b) && b.sw > b.w - b.bl - b.br + 1;
    if (el && (ry || rx || (cx.rolaY(b) || cx.rolaX(b)))) { no.t = "rol"; no.u = el.uid; no.cw = r2(rx ? b.sw : b.w - b.bl - b.br); no.ch2 = r2(ry ? b.sh : b.h - b.bt - b.bb); if (cs["scrollbar-width"] === "none") no.semBarra = 1; no.rx = rx ? 1 : 0; no.ry = ry ? 1 : 0; const mx = Math.max(0, b.sw - b.w + b.bl + b.br), my = Math.max(0, b.sh - b.h + b.bt + b.bb); if (el._sy > my) el._sy = my; if (el._sx > mx) el._sx = mx; rolagens.set(el.uid, el); const sn = cs["scroll-snap-type"]; if (sn && sn !== "none" && (rx || ry)) no.para = paradasDe(b, /^x/.test(sn)); }
    conteudo(b, no, deco, f); if (el?._ilha) (no.f ||= f).push({ k: "ilha", t: "ilha", x: 0, y: 0, w: r2(b.w), h: r2(b.h), u: el.uid, ilha: el._ilha }); return no;
  }
  const rolagens = new Map();
  const paradasDe = (b, x) => { const r = new Set(), ve = (l, ox, oy) => { for (const f of l) { const a = f.cs?.["scroll-snap-align"]; if (a && a !== "none") { const V = x ? b.w - b.bl - b.br : b.h - b.bt - b.bb, p = x ? ox + f.x - b.bl : oy + f.y - b.bt, t = x ? f.w : f.h; r.add(r2(Math.max(0, Math.min((x ? b.sw : b.sh) - V, /center/.test(a) ? p + t / 2 - V / 2 : p)))); } else if (f.filhos) ve(f.filhos, ox + f.x, oy + f.y); } }; ve(b.filhos, 0, 0); return [...r].sort((p, q) => p - q); };
  const risca = (cs, d) => { const v = cs["text-decoration"]; return v && v !== "none" ? (/underline/.test(v) ? "underline" : /line-through/.test(v) ? "line-through" : d) : v === "none" ? null : d; };

  function conteudo(b, no, deco, f = []) {
    const ox = b.bl, oy = b.bt; deco = risca(b.cs, b.solto ? null : deco);
    for (const e of b.inlEl || []) { const s = {}; if (!e.rets?.length || e.cs.visibility === "hidden") continue; const q = { ...e, w: e.rets[0].w, h: e.rets[0].h }, g = pele(q, s), a = e.el && acesso(e.el); void g; if (Object.keys(s).length || a?.toca) e.rets.forEach((r, i) => f.push({ k: `i${b.inlEl.indexOf(e)}_${i}`, t: "v", x: r2(r.x - ox), y: r2(r.y - oy), w: r2(r.w), h: r2(r.h), s: { ...s, opacity: undefined }, ac: i ? undefined : a || undefined })); }
    let n = 0; for (const l of b.linhas || []) for (const q of l.fr) { if (q.cs.visibility === "hidden") { n++; continue; } const t = texto(q, b, deco, "t" + n++, l.x + q.x - ox, l.y + q.b - oy); if (t) f.push(t); }
    const ps = pecas(b); const neg = []; for (const [z, , i, x] of ps) { const p = caixa(x, (x.solto ? "a" : "c") + i, ox, oy, deco); if (p) (z < 0 ? neg : f).push(p); } if (neg.length) f.unshift(...neg);
    for (const x of [...b.abs, ...b.filhos]) if (x.pos === "fixed" && !fixos.includes(x)) fixos.push(x);
    if (b.el?.localName === "li" || b.el?.localName === "summary") marcador(b, f);
    no.f = f.length ? f : undefined; return f.length;
  }
  function marcador(b, f) { const t = b.cs["list-style-type"]; if (b.cs.display !== "list-item" || !t || t === "none" || b.el.localName !== "li") return; const m = cx.metr(b.cs), y = (b.linhas?.[0]?.y ?? b.pt) - b.bt + m.a + Math.floor((cx.altl(b.cs) - m.a - m.d) / 2), n = b.el.parentNode.children.filter(x => x.localName === "li").indexOf(b.el) + (+b.el.parentNode.at.start || 1), s = t === "decimal" ? n + "." : "•", w = cx.larg(b.cs, s); f.push(texto({ s, cs: b.cs, w }, b, null, "mk", -w - (t === "decimal" ? 5 : 8), y)); }
  const degradeDe = cs => cs["background-clip"] === "text" && cs["background-image"] && cs["background-image"] !== "none" ? cs["background-image"] : null;
  function texto(q, b, deco, k, x, base) {
    const cs = q.cs, fo = cx.fonte(cs), m = cx.metr(cs); if (!q.s.trim()) return null; for (const p of q.pilha || []) deco = risca(p.cs, deco);
    const no = { k, t: "tx", x: r2(x), y: r2(base - m.a), w: r2(q.w), h: r2(m.a + m.d), s: q.s, fo: { f: fo.fam, n: fo.tam, p: fo.peso, i: fo.ital ? 1 : 0, t: fo.tab ? 1 : 0, e: cx.esp(cs) } }; let g = cs === b.cs ? null : degradeDe(cs), dentro = !!g; for (const p of q.pilha || []) if (degradeDe(p.cs)) { g = degradeDe(p.cs); dentro = true; } if (!g) g = degradeDe(b.cs);
    const cheio = cs["text-fill-color"]; if (g) { no.t = "txg"; no.g = degrade(g); no.b = r2(m.a); no.g0 = dentro ? 0 : -no.y; no.gh = dentro ? no.h : r2(b.h); return no; }
    no.fo.c = pinta(cor(cs, cheio && cheio !== "currentcolor" ? cheio : cs.color)); if (deco) no.fo.d = deco; return no;
  }

  /* ---------- svg, foto, campo ---------- */
  function substituido(b, no, f) {
    const el = b.el, n = el.localName, cs = b.cs, w = b.w - b.bl - b.br - b.pl - b.pr, h = b.h - b.bt - b.bb - b.pt - b.pb;
    if (n === "svg") { f.push(desenho(el, b, r2(b.pl), r2(b.pt), r2(w), r2(h))); f.push(...b._txs); return; }
    if (n === "img") { if (el.at.src) f.push({ k: "im", t: "img", x: r2(b.pl), y: r2(b.pt), w: r2(w), h: r2(h), src: el.at.src, fit: cs["object-fit"] || "fill", u: el.uid, r: no.s.borderRadius }); if (no.s.borderRadius) no.s.overflow = "hidden"; if (el.at.alt) no.ac = { papel: "image", nome: el.at.alt }; else no.ac = { esconde: 1 }; return; }
    if (n === "canvas") { if (el._img) f.push({ k: "im", t: "img", x: r2(b.pl), y: r2(b.pt), w: r2(w), h: r2(h), src: el._img, fit: "fill", u: el.uid }); return; }
    if (n === "video") { if (el.srcObject) f.push({ k: "vd", t: "video", x: 0, y: 0, w: r2(b.w), h: r2(b.h), u: el.uid }); return; }
    if (n === "iframe") { f.push({ k: "vd", t: n, x: 0, y: 0, w: r2(b.w), h: r2(b.h), u: el.uid }); return; }
    campo(b, no, f, w, h);
  }
  function campo(b, no, f, w, h) {
    const el = b.el, cs = b.cs, t = el.localName === "input" ? el.type || "text" : el.localName, fo = cx.fonte(cs), nome = limpo(el.at["aria-label"] || rotulo(el) || el.at.placeholder || "");
    if (t === "checkbox" || t === "radio") { no.ac = { papel: t, nome, toca: el.uid, estado: { checked: el.checked, disabled: el.disabled || undefined } }; if (cs.appearance === "none" || +cs.opacity === 0) return; const c = pinta(rgba(est.troca("var(--acao)", cs.vars))), q = b.w; no.f = undefined; f.push({ k: "ck", t: "svg", x: 0, y: 0, w: r2(b.w), h: r2(b.h), vb: "0 0 20 20", f: t === "radio" ? [{ k: "0", t: "circle", p: { cx: 10, cy: 10, r: 8.5, fill: "none", stroke: el.checked ? c : pinta(cor(cs, cs.color)), strokeWidth: 1.6 } }, ...(el.checked ? [{ k: "1", t: "circle", p: { cx: 10, cy: 10, r: 5, fill: c } }] : [])] : [{ k: "0", t: "rect", p: { x: 1.2, y: 1.2, width: 17.6, height: 17.6, rx: 3, fill: el.checked ? c : "none", stroke: el.checked ? c : pinta(cor(cs, cs.color)), strokeWidth: 1.6 } }, ...(el.checked ? [{ k: "1", t: "path", p: { d: "M5 10.5l3.5 3.5L15 6.5", fill: "none", stroke: "#fff", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } }] : [])] }); void q; return; }
    if (t === "file" || t === "submit" || t === "button") { no.ac = { papel: "button", nome, toca: el.uid }; return; }
    const ph = est.pseudo(el, "placeholder", cs), cF = { f: fo.fam, n: fo.tam, p: fo.peso, i: 0, t: fo.tab ? 1 : 0, e: cx.esp(cs), c: pinta(cor(cs, cs.color)) };
    if (t === "select" || t === "date" || t === "time") { const v = t === "select" ? el.options.find(o => o.value === el.value)?.textContent || "" : t === "date" ? (el.value ? el.value.split("-").reverse().join("/") : "dd/mm/aaaa") : el.value || "--:--", m = cx.metr(cs), lw = Math.max(0, w - (t === "select" && cs.appearance !== "none" ? 18 : 0)); no.ac = { papel: "button", nome: limpo(`${nome} ${v}`), toca: el.uid }; f.push({ k: "vl", t: "tx", x: r2(b.pl + (cs["text-align"] === "center" ? Math.max(0, (w - cx.larg(cs, v.trim())) / 2) : 0)), y: r2(b.pt + (h - m.a - m.d) / 2), w: r2(Math.min(lw, cx.larg(cs, v.trim()) + 1)), h: r2(m.a + m.d), s: limpo(v), corta: 1, fo: cF }); if (t === "select" && cs.appearance !== "none") f.push({ k: "st", t: "svg", x: r2(b.w - b.bl - b.br - b.pr - 14), y: r2(b.pt + h / 2 - 7), w: 14, h: 14, vb: "0 0 14 14", f: [{ k: "0", t: "path", p: { d: "M2.5 5l4.5 4.5L11.5 5", fill: "none", stroke: cF.c, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } }] }); return; }
    campos.set(el.uid, el); f.push({ k: "cp", t: "campo", u: el.uid, x: r2(t === "textarea" ? 0 : b.pl), y: r2(t === "textarea" ? 0 : 0), w: r2(t === "textarea" ? b.w - b.bl - b.br : w), h: r2(b.h - b.bt - b.bb), pad: t === "textarea" ? [r2(b.pt), r2(b.pr), r2(b.pb), r2(b.pl)] : undefined, lh: t === "textarea" ? r2(cx.altl(cs)) : undefined, v: el.value, ph: el.at.placeholder || "", phe: ph ? cx.esp(ph) : 0, phn: ph ? r2(cx.fonte(ph).tam) : fo.tam, phc: pinta(cor(ph || cs, (ph || cs).color)), tipo: t, im: el.at.inputmode || "", ek: el.at.enterkeyhint || (t === "search" ? "search" : ""), mx: +el.at.maxlength || undefined, acp: el.at.autocomplete || "", ca: el.at.autocapitalize || "", des: el.disabled || el.readOnly ? 1 : 0, al: cs["text-align"], nome, cur: pinta(cor(cs, cs["caret-color"] && cs["caret-color"] !== "auto" ? cs["caret-color"] : cs.color)), fo: cF }); }
  const rotulo = el => { const l = el.id ? doc.querySelector(`label[for="${el.id}"]`) : null, p = l || el.closest("label"); return p ? fala(p) : ""; };
  const campos = new Map();

  /* atributos de desenho que o celular entende */
  const SVG_T = new Set(["g", "path", "circle", "ellipse", "line", "rect", "polyline", "polygon", "text", "tspan", "defs", "linearGradient", "radialGradient", "stop", "pattern", "clipPath", "a", "image", "svg"]);
  const GEO = { path: ["d"], circle: ["cx", "cy", "r"], ellipse: ["cx", "cy", "rx", "ry"], line: ["x1", "y1", "x2", "y2"], rect: ["x", "y", "width", "height", "rx", "ry"], polyline: ["points"], polygon: ["points"], text: ["x", "y", "dx", "dy", "textLength", "lengthAdjust"], tspan: ["x", "y", "dx", "dy"], image: ["x", "y", "width", "height", "href"], linearGradient: ["id", "x1", "y1", "x2", "y2", "gradientUnits", "gradientTransform"], radialGradient: ["id", "cx", "cy", "r", "fx", "fy", "gradientUnits", "gradientTransform"], pattern: ["id", "x", "y", "width", "height", "patternUnits", "patternTransform", "viewBox"], clipPath: ["id"], stop: ["offset"] };
  let usados = null, soltos = null, marca = "";
  const daqui = v => v && /^url\(/.test(v) ? v.replace(/["']/g, "").replace("#", "#" + marca) : null; // cada aba tem os seus degradês
  function desenho(el, b, x, y, w, h) {
    let i = 0; const f = []; usados = new Set(); soltos = []; const de = soltos, us = usados; for (const c of el.children) { const q = forma(c, "" + i++, el, true); if (q) f.push(...[].concat(q)); }
    const fora = []; for (const id of us) { const d = doc.getElementById(id); if (d && !el.contains(d)) { const q = forma(d, "x" + id, el); if (q) fora.push(q); } } if (fora.length) f.unshift({ k: "fora", t: "defs", p: {}, f: fora });
    const [s, tx, ty] = cena_escala(el, b); b._txs = de.map((t, j) => { const fo = { ...t.fo, n: t.fo.n * s, e: t.fo.e * s }, q = { k: "s" + j, t: "tx", s: t.s, fo, w: r2(t.w * s), h: r2(t.h * s) }; q.x = r2(x + tx + t.x * s - (t.an === "middle" ? q.w / 2 : t.an === "end" ? q.w : 0)); q.y = r2(y + ty + t.y * s - t.a * s); return q; });
    fontes.delete(el); for (const id of us) { const d = doc.getElementById(id); if (d && !el.contains(d)) { let s = d; while (s.parentNode?.svg) s = s.parentNode; fontes.set(el, s); } }
    const no = { k: "sv", t: "svg", x, y, w, h, vb: el.at.viewBox, par: el.at.preserveAspectRatio, parado: "data-parado" in el.at ? 1 : undefined, sobra: b.cs["overflow-x"] === "visible" ? 1 : undefined, f }; no.mesa = fazMesa(no); deQuem.set(no, el); return no; }
  const fontes = new Map();   // desenho -> outro desenho de onde vem uma cor dele
  /* refaz só estes desenhos. Devolve false se for preciso passar pela tela inteira */
  function redesenha(svgs, aba = "") {
    if (ultimaAba !== aba) return false; for (const s of fontes.values()) if (svgs.has(s)) return false; AVISA.length = 0; const prontos = [];
    for (const el of svgs) {
      const b = el._cx2, q = el._mesa; if (!el.isConnected || !b) continue; if (!q || q.lista?.[q.i] !== q.no) return false; const a = q.no, tx = b._txs || [], novo = desenho(el, b, a.x, a.y, a.w, a.h); if (b._txs.length !== tx.length || b._txs.some((x, i) => !igual(x, tx[i], true))) return false;
      b._txs = tx; novo.mesa = undefined; prontos.push([el, q, novo]);
    }
    for (const [el, q, novo] of prontos) { const a = q.no, r = fecha(novo, { ...a, mesa: undefined }); if (r.f?.length === a.f?.length && r.f?.every((x, i) => x === a.f[i]) && igual(r, a, true)) continue; r.mesa = q; q.no = r; q.lista[q.i] = r; el._mesa = q; q.avisa(); } return true;
  }
  let ultimaAba = null, suja = false;
  const numeros = (cs, k, vw) => { const v = cs[k]; if (!v || v === "none") return null; const r = v.split(/[\s,]+/).filter(Boolean).map(x => est.valor(cs, x, vw)); return r.every(ok) ? r : null; };
  const cssDoAtributo = s => [...(s || "").matchAll(/(\w+)\(([^)]*)\)/g)].map(([, n, a]) => { const v = a.split(/[\s,]+/).filter(Boolean); if (n === "rotate" && v.length > 2) return `translate(${v[1]}px,${v[2]}px) rotate(${v[0]}deg) translate(${-v[1]}px,${-v[2]}px)`; return `${n}(${v.map(q => n.startsWith("translate") ? q + "px" : /^(rotate|skew)/.test(n) ? q + "deg" : q).join(",")})`; }).join(" ") || "none";
  const cena_escala = (el, b) => escalaDo(el, b);
  /* forma parada que não mudou, nem por dentro, volta pronta. "suja": tem animação ou depende de fora, e é refeita sempre */
  function forma(el, k, svg, livre) {
    const g = el._forma; if (g && g.k === k && g.marca === marca && g.cs === el._cs && g.livre === !!livre) { for (const u of g.us) usados.add(u); return g.no; }
    const fora = usados, antes = suja; usados = new Set(); suja = false; const no = formaNova(el, k, svg, livre); if (!suja && no && !Array.isArray(no)) { el._forma = { k, marca, cs: el._cs, livre: !!livre, us: usados, no }; if (no.pronta) guardadas.delete(no); guardadas.set(no, el._forma); } else el._forma = null;
    for (const u of usados) fora.add(u); usados = fora; suja = suja || antes || Array.isArray(no); return no;
  }
  /* forma meio transparente com uma cor só: a transparência vai na cor, e o resultado é o mesmo. Solta, ela faz o celular abrir
     uma camada do tamanho do desenho inteiro para cada forma: nas cenas dos Amigos eram mais de 500, e a aba demorava para abrir */
  const PARADA = new Set(["path", "circle", "ellipse", "line", "rect", "polyline", "polygon"]), mexe = cs => (cs.animation && cs.animation !== "none") || (cs.transition && cs.transition !== "none");
  function formaNova(el, k, svg, livre) {
    const t = el.nome, cs = el._cs; if (!SVG_T.has(t) || !cs || cs.display === "none") return null; if (cs.visibility === "hidden" && t !== "g") return null; const p = {}, at = el.at; for (const v of [at.fill, at.stroke, at["clip-path"], cs.fill, cs.stroke]) { const m = v && /url\(["']?#([^"')]+)/.exec(v); if (m) usados.add(m[1]); }
    for (const a of GEO[t] || []) { const v = at[a]; if (v !== undefined) p[a] = a === "id" ? marca + v : /^-?[\d.]+(e-?\d+)?$/.test(v) ? +v : v; }
    if (t === "stop") { const c = rgba(cs["stop-color"] || "#000") || [0, 0, 0, 1]; p.stopColor = pinta([c[0], c[1], c[2], 1]); p.stopOpacity = (+(cs["stop-opacity"] ?? 1)) * c[3]; return { k, t, p }; }
    const pinturas = !/^(g|defs|linearGradient|radialGradient|pattern|clipPath|a|svg|image)$/.test(t); let esc = 1;
    if (pinturas) {
      const fi = cs.fill, st = cs.stroke, url = daqui; p.fill = url(fi) || (fi === "none" ? "none" : pinta(cor(cs, fi))); if (+(cs["fill-opacity"] ?? 1) !== 1) p.fillOpacity = +cs["fill-opacity"]; if (cs["fill-rule"] === "evenodd") p.fillRule = "evenodd";
      if (st && st !== "none") { p.stroke = url(st) || pinta(cor(cs, st)); p.strokeWidth = r2(est.valor(cs, cs["stroke-width"] || "1", 100)); if (cs["stroke-linecap"]) p.strokeLinecap = cs["stroke-linecap"]; if (cs["stroke-linejoin"]) p.strokeLinejoin = cs["stroke-linejoin"]; if (+(cs["stroke-opacity"] ?? 1) !== 1) p.strokeOpacity = +cs["stroke-opacity"]; if (at.pathLength && t === "path") esc = comprimento(at.d || "") / +at.pathLength; else if (at.pathLength && t === "circle") esc = 2 * Math.PI * +at.r / +at.pathLength; const da = numeros(cs, "stroke-dasharray", 100); if (da?.some(Boolean)) { p.strokeDasharray = da.map(v => r2(v * esc)); if (da.length % 2) p.strokeDasharray.push(...p.strokeDasharray); } const dof = est.valor(cs, cs["stroke-dashoffset"] || "0", 100); if (dof) p.strokeDashoffset = r2(dof * esc); if (!p.strokeWidth) delete p.stroke; }
      if (at["vector-effect"]) p.vectorEffect = at["vector-effect"];
    }
    if (cs.opacity !== undefined && +cs.opacity !== 1) p.opacity = +cs.opacity; if (at["clip-path"]) p.clipPath = daqui(at["clip-path"]);
    if (p.opacity !== undefined && PARADA.has(t) && !/^url/.test(p.fill) && !/^url/.test(p.stroke) && (p.fill === "none" || !p.stroke) && !mexe(cs)) { const k = p.stroke ? "strokeOpacity" : "fillOpacity"; p[k] = p.opacity * (p[k] ?? 1); delete p.opacity; livre = false; }
    const animado = (cs.animation && cs.animation !== "none") || (cs.transition && cs.transition !== "none"), css = cs.transform && cs.transform !== "none" ? cs.transform : null; if (css || animado || at.transform || at["clip-path"] || p.opacity !== undefined) livre = false; let no = { k, t, p };
    if (css || animado) { suja = true;
      const box = cs["transform-box"] === "fill-box" ? caixaDaForma(el) || [0, 0, 0, 0] : [0, 0, ...(svg.at.viewBox ? svg.at.viewBox.split(/[\s,]+/).slice(2).map(Number) : [0, 0])], bw = box[2] - box[0], bh = box[3] - box[1], naForma = cs["transform-box"] === "fill-box", o = cs["transform-origin"] || naForma ? origem(cs, bw, bh, naForma && !cs["transform-origin"] ? ["0", "0"] : undefined, naForma ? box[0] : 0, naForma ? box[1] : 0) : [0, 0];
      if (css) p.transform = "matrix(" + matriz(cs, css, est, bw, bh, o).map(v => Math.round(v * 1e4) / 1e4).join(" ") + ")"; else if (at.transform) p.transform = "matrix(" + doAtributo(at.transform).map(v => Math.round(v * 1e4) / 1e4).join(" ") + ")";
      if (animado) { const base = { transform: css || cssDoAtributo(at.transform), opacity: cs.opacity ?? "1" }; if (pinturas && cs["stroke-dasharray"]) base["stroke-dashoffset"] = cs["stroke-dashoffset"] || "0"; const an = movimento(el, "", cs, { cs, est, w: bw, h: bh, o }, base, a => { if (a && esc !== 1) for (const q of [a.antes, a.depois]) if (q?.d) q.d = q.d.map(v => [v[0] * esc]); return a; }); no.vivo = 1; if (an) no.an = an; }
    } else if (at.transform) p.transform = "matrix(" + doAtributo(at.transform).map(v => Math.round(v * 1e4) / 1e4).join(" ") + ")";
    if (t === "text" || t === "tspan") {
      const fo = cx.fonte(cs); if (t === "text") { p.fontFamily = fo.fam; p.fontSize = fo.tam; p.fontWeight = fo.peso; if (cs["text-anchor"] && cs["text-anchor"] !== "start") p.textAnchor = cs["text-anchor"]; const e = cx.esp(cs); if (e) p.letterSpacing = e; const db = cs["dominant-baseline"]; if (db === "middle" || db === "central") p.y = (+p.y || 0) + fo.tam * .35; }
      const f = []; let i = 0; for (const n of el.childNodes) if (n.nodeType === 3) { const x = n.t.replace(/\s+/g, " "); if (x.trim() || f.length) f.push({ k: "" + i++, t: "#", s: f.length ? x : x.trimStart() }); } else { const q = forma(n, "" + i++, svg); if (q) f.push(q); } if (!f.length) return null;
      /* a letra arredondada do sistema só existe no texto comum do celular: número de desenho parado vai como texto, no mesmo lugar */
      if (livre && t === "text" && fo.fam === "redonda" && !p.stroke && f.every(q => q.t === "#") && !/^(defs|pattern|clipPath)$/.test(el.parentNode.nome)) { suja = true; const s = f.map(q => q.s).join("").trimEnd(), m = cx.metr(cs); soltos.push({ s, x: +p.x || 0, y: +p.y || 0, a: m.a, h: m.a + m.d, w: cx.larg(cs, s), an: p.textAnchor, fo: { f: fo.fam, n: fo.tam, p: fo.peso, i: 0, t: fo.tab ? 1 : 0, e: cx.esp(cs), c: p.fill } }); return null; }
      if (f.at(-1).t === "#") f.at(-1).s = f.at(-1).s.trimEnd(); no.f = f;
      if (t === "text" && p.stroke && /^stroke/.test(cs["paint-order"] || "")) { const { stroke, strokeWidth, strokeLinejoin, ...resto } = p; no.p = resto; return [{ ...no, k: k + "b", p: { ...resto, fill: stroke, stroke, strokeWidth, strokeLinejoin }, f: f.map(q => ({ ...q })) }, no]; } return no;
    }
    if (el.children.length) { let i = 0; const f = []; for (const c of el.children) { const q = forma(c, "" + i++, svg, livre && t === "g"); if (q) f.push(...[].concat(q)); } no.f = f; } return no;
  }


  /* ---------- a tela inteira ---------- */
  const ultimas = new Map();   // a última tela de cada aba
  function monta(raiz, aba = "") {
    fixos = []; marca = aba ? aba + "_" : ""; ultimaAba = aba; fontes.clear(); rolagens.clear(); campos.clear(); AVISA.length = 0; const corpo = { k: "r", t: "v", x: 0, y: 0, w: tela.w, h: tela.h, s: {} }, f = []; const fundo = cor(raiz.cs, raiz.cs["background-color"]), b2 = doc.body._cx2, fb = b2 && cor(b2.cs, b2.cs["background-color"]); corpo.s.backgroundColor = pinta(!transparente(fundo) ? fundo : fb);
    const q = caixa(raiz, "h", 0, 0, null); if (q) { q.s = { ...q.s, backgroundColor: undefined }; f.push(q); }
    for (let i = 0; i < fixos.length; i++) { const x = fixos[i]; const e = x.el, z = altura(x); x._z = e?.localName === "dialog" ? 1000 : z; } const l = fixos.map((x, i) => [x._z, i, x]); l.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const feitos = new Set();
    for (const [, i, x] of l) { feitos.add(x); if (x.el?.localName === "dialog") { const v = est.pseudo(x.el, "backdrop", x.cs); f.push({ k: "veu", t: "v", x: 0, y: 0, w: tela.w, h: tela.h, s: { backgroundColor: v ? pinta(cor(v, v["background-color"])) : "rgba(0,0,0,.1)" }, ...(v?.animation && v.animation !== "none" ? { vivo: 1, an: movimento(x.el, "veu", v, { cs: v, est, w: tela.w, h: tela.h, o: [0, 0] }, { opacity: v.opacity ?? "1" }, a => a) || undefined } : {}) }); }
      const n = fixos.length, guard = { x: x.x, y: x.y }; x.x = x.fx; x.y = x.fy; const p = caixa(x, "f" + (x.el?.id || i), 0, 0, null); x.x = guard.x; x.y = guard.y; if (p) f.push(p); for (const y of fixos.slice(n)) if (!feitos.has(y)) { const g2 = { x: y.x, y: y.y }; y.x = y.fx; y.y = y.fy; const p2 = caixa(y, "ff" + (y.el?.id || ""), 0, 0, null); y.x = g2.x; y.y = g2.y; if (p2) f.push(p2); } }
    corpo.f = f; const q2 = fecha(corpo, ultimas.get(aba)); ultimas.set(aba, q2); return q2;
  }

  /* ---------- que elemento está debaixo do dedo ---------- */
  const mover = b => { const t = b.cs.transform; if (!t || t === "none") return [0, 0]; const m = matriz(b.cs, t, est, b.w, b.h, origem(b.cs, b.w, b.h)); return [m[4], m[5]]; };
  function acha(b, x, y) {   // x, y na conta de quem contém b
    const cs = b.cs; if (cs.display === "none") return null; const [tx, ty] = mover(b); let px = x - b.x - tx, py = y - b.y - ty; if (b.pos === "sticky") { const g = cx.grudou(b); px -= g[0]; py -= g[1]; }
    const dentro = px >= 0 && py >= 0 && px < b.w && py < b.h; if (!dentro && cx.corta(b)) return null; let qx = px, qy = py; if (b.el && (cx.rolaY(b) || cx.rolaX(b))) { qx += b.el._sx || 0; qy += b.el._sy || 0; }
    if (!b.sub) { const l = pecas(b); for (let i = l.length - 1; i >= 0; i--) { const r = acha(l[i][3], qx, qy); if (r) return r; } for (const e of [...b.inlEl || []].reverse()) if (e.el && e.cs["pointer-events"] !== "none" && e.rets?.some(r => qx >= r.x && qy >= r.y && qx < r.x + r.w && qy < r.y + r.h)) return e.el; }
    if (!dentro || cs["pointer-events"] === "none" || cs.visibility === "hidden") return null; if (b.el?.localName === "svg") { const r = naForma(b.el, b, px - b.pl, py - b.pt); if (r) return r; } return b.el || b.dono || (b.anon ? null : null);
  }
  function naForma(svg, b, x, y) { const l = svg.querySelectorAll("[data-a]"); if (!l.length) return null; const m = escalaDo(svg, b), px = (x - m[1]) / m[0], py = (y - m[2]) / m[0]; for (const e of l.reverse()) { const c = caixaDaForma(e); if (!c) continue; let q = IDENT; for (let n = e; n !== svg; n = n.parentNode) q = vezes(doAtributo(n.at.transform), q); if (px >= c[0] + q[4] - 2 && px <= c[2] + q[4] + 2 && py >= c[1] + q[5] - 2 && py <= c[3] + q[5] + 2) return e; } return null; }
  function escalaDo(svg, b) { const v = svg.viewBox.baseVal, w = b.w - b.pl - b.pr - b.bl - b.br, h = b.h - b.pt - b.pb - b.bt - b.bb; if (!v.width) return [1, 0, 0]; const s = Math.min(w / v.width, h / v.height); return [s, (w - v.width * s) / 2 - v.x * s, (h - v.height * s) / 2 - v.y * s]; }
  function alvoEm(x, y) {
    const l = []; const ve = b => { for (const f of [...b.filhos, ...b.abs]) { if (f.pos === "fixed") l.push(f); ve(f); } }; ve(doc.raizCaixa); const no = f => acha({ ...f, x: f.fx, y: f.fy }, x, y); l.sort((a, b) => (a.el?.localName === "dialog" ? 1000 : altura(a)) - (b.el?.localName === "dialog" ? 1000 : altura(b)));
    const d = l.findLast(f => f.el?.localName === "dialog"); if (d) return no(d) || d.el; for (let i = l.length - 1; i >= 0; i--) { const r = no(l[i]); if (r) return r; } return acha(doc.raizCaixa, x, y) || doc.body;
  }
  return { monta, redesenha, alvoEm, AVISA, rolagens, campos, escalaDo, mover, SEM, esquece() { ultimas.clear(); } };
}
