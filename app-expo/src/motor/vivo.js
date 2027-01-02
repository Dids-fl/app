/* a tela viva: junta as regras do app, o documento, a conta das caixas e a lista do que pintar. Não sabe nada do celular:
   `casa` traz o que é dele (guardados, arquivos, câmera…) e `med` mede as letras */
import { CORPO, regras } from "../nucleo/regras.js";
import { CONDICOES, QUADROS, REGRAS } from "../nucleo/estilo.js";
import { fazJanela } from "./ambiente.js";
import { fazNavegador } from "./navegador.js";
import { Evento, ret } from "./dom.js";
import { fazEstilos } from "./estilo.js";
import { fazCaixas } from "./caixas.js";
import { fazCena } from "./cena.js";
import { comprimento, pontoEm } from "./caminho.js";

/* o app põe a altura da barra de abas no fim de cada tela */
const EXTRA = '.abas-nativas #app>main::after{content:"";display:block;height:var(--pad-abas,0px)}';
const ANDOU = 10;   // daqui em diante o dedo está arrastando, não tocando

export function fazVivo(casa, med) {
  const w = fazJanela(casa), navegador = fazNavegador(casa, w), doc = w.document, est = fazEstilos({ REGRAS, CONDICOES }, doc, w.tela, EXTRA), cx = fazCaixas({ doc, est, med, tela: w.tela }), cena = fazCena({ doc, est, cx, tela: w.tela, QUADROS });
  let espera = 0, desiste = 0, feita = -1, letras = 0, pedida = false, atual = null, dona = null, parada = false, r = null; const ouvintes = new Set(), avisados = new Set(), prontas = new Map(), vistas = new Set(), esperam = new Set(); let tocou = 0, preparo = 0, montando = 0;
  const garante = () => { if (feita === doc.versao && letras === med.versao) return; feita = doc.versao; if (arrumada === est.caixas && letras === med.versao) { for (const s of est.desenhos) paraPintar.add(s); cx.arrumaDesenhos(); return; } letras = med.versao; cx.arruma(); arrumada = est.caixas; };
  let arrumada = -1, pintada = -1; const paraPintar = new Set();   // pintada: a conta das caixas que já está na tela

  /* ---------- medidas pedidas pelas regras ---------- */
  doc.caixaDe = el => { if (!el.isConnected) return null; garante(); return el._cx2 || null; };
  const svgDe = el => { let s = el; while (s && !(s.localName === "svg" && !(s.parentNode?.svg))) s = s.parentNode; return s; };
  const movido = b => { let x = 0, y = 0; for (let p = b; p; p = p.pai) if (p.cs?.transform && p.cs.transform !== "none") { const m = cena.mover(p); x += m[0]; y += m[1]; } return [x, y]; };
  doc.lugar = el => {
    if (!el.isConnected) return ret(0, 0, 0, 0); garante(); const b = el._cx2; if (b) { const [x, y] = b.inlDe ? (q => [q[0] + b.x, q[1] + b.y])(cx.absoluto(b.inlDe)) : cx.absoluto(b), m = movido(b.inlDe || b); return ret(x + m[0], y + m[1], b.w, b.h); }
    if (el.svg) { const s = svgDe(el), c = s?._cx2; if (c) { const [x, y] = cx.absoluto(c), q = cena.escalaDo(s, c); void q; return ret(x, y, c.w, c.h); } } return ret(0, 0, 0, 0);
  };
  doc.desvio = el => { garante(); const b = el._cx2; if (!b) return [0, 0]; let x = b.x, y = b.y, p = b.pai; while (p && !(p.el && (p.pos && p.pos !== "static")) && p.pai) { x += p.x; y += p.y; p = p.pai; } return [x - (p?.bl || 0), y - (p?.bt || 0)]; };
  const rolando = new Map();
  doc.rola = (el, x, y, suave) => { if (Math.abs(x - el._sx) < .5 && Math.abs(y - el._sy) < .5) return; el._sx = x; el._sy = y; casa.rola?.(el.uid, x, y, suave); avisaRolou(el); };
  const avisaRolou = el => { if (rolando.has(el)) return; rolando.set(el, w.requestAnimationFrame(() => { rolando.delete(el); el.dispatchEvent(new Evento("scroll")); })); };
  doc.mostra = (el, o) => {
    garante(); let b = el._cx2; if (!b) return; const folga = k => { const v = est.len(b.cs, k, 0); return v === v ? v : 0; }, mt = folga("scroll-margin-top"), mb = folga("scroll-margin-bottom"); let x = b.x, y = b.y; const bl = o.block || "start", inl = o.inline || "nearest";
    for (let p = b.pai; p; p = p.pai) { if (p.el && (cx.rolaY(p) || cx.rolaX(p))) { const V = p.h - p.bt - p.bb, H = p.w - p.bl - p.br, py = y - p.bt, px = x - p.bl, s = p.el, pad = k => { const v = est.len(p.cs, k, V); return v === v ? v : 0; }, pt = pad("scroll-padding-top"), pb = pad("scroll-padding-bottom"); let ny = s._sy, nx = s._sx;
      const perto = (ini, tam, ver, at, a, z) => ini - a < at ? ini - a : ini + tam + z > at + ver ? Math.min(ini - a, ini + tam + z - ver) : at; ny = bl === "nearest" ? perto(py, b.h, V, s._sy, mt + pt, mb + pb) : bl === "center" ? py + b.h / 2 - V / 2 : bl === "end" ? py + b.h - V + mb + pb : py - mt - pt; nx = inl === "nearest" ? perto(px, b.w, H, s._sx, 0, 0) : inl === "center" ? px + b.w / 2 - H / 2 : inl === "end" ? px + b.w - H : px;
      s.scrollTo({ top: ny, left: nx, behavior: o.behavior }); y -= s._sy; x -= s._sx; } x += p.x; y += p.y; }
  };
  doc.anima = (el, q, op) => { const o = typeof op === "number" ? { duration: op } : op || {}, a = { onfinish: null, oncancel: null, cancel() { if (!vivo) return; vivo = false; clearTimeout(t); if (el._anima?.a === a) el._anima = null; doc.mudou(el, "anima"); a.oncancel?.(); }, finish() { clearTimeout(t); fim(); } }; let vivo = true; const fim = () => { if (!vivo) return; vivo = false; if (el._anima?.a === a && o.fill !== "both" && o.fill !== "forwards") { el._anima = null; doc.mudou(el, "anima"); } a.onfinish?.(); }, d = (o.duration || 0) + (o.delay || 0), t = setTimeout(fim, d); el._anima = { q, op: o, fim: Date.now() + d + 40, a }; doc.mudou(el, "anima"); return a; };
  doc.aoMudar = () => pede();
  doc.aoFocar = (e, antes) => { if (e && campoTexto(e)) e._vAntes = e.value; casa.foca?.(e && campoTexto(e) ? e.uid : null, antes?.uid); };
  const campoTexto = e => e.localName === "textarea" || (e.localName === "input" && !/^(checkbox|radio|file|button|submit|range|date|time|hidden)$/.test(e.type));
  const medidor = (el, pe) => { let cs; if (el === doc.documentElement && !pe) { est.confere(med.versao); cs = est.de(el, null); } else { garante(); cs = el._cs; } cs ||= { vars: {} }; return { getPropertyValue: k => String(k.startsWith("--") ? cs.vars[k] ?? "" : cs[k] ?? ""), fontSize: cs["font-size"], position: cs.position || "static", display: cs.display, color: cs.color, transform: cs.transform || "none", opacity: cs.opacity ?? "1", getPropertyPriority: () => "" }; };

  /* ---------- pintar ---------- */
  const pede = () => { if (pedida || parada) return; pedida = true; Promise.resolve().then(pinta); };
  function pinta() {
    pedida = false; if (parada || !r) return; garante(); /* letra ainda não medida: espera um instante em vez de mostrar a tela com a conta aproximada */
    if (med.faltam?.()) { espera ||= Date.now(); med.mede(() => { doc.mudou(doc.body, "letra"); pede(); }); const falta = espera + (atual ? 160 : 1500) - Date.now(); if (falta > 0) { clearTimeout(desiste); desiste = setTimeout(pede, falta); return; } } /* a medida pode não chegar, se a pessoa trocou de aba no meio */ else espera = 0;
    const aba = w.poteNativo?.aba, so = atual && pintada === arrumada && paraPintar.size && cena.redesenha(paraPintar, aba); paraPintar.clear(); pintada = arrumada;
    const nova = so ? atual : cena.monta(doc.raizCaixa, aba); for (const [el, id, ms, tipo] of cena.AVISA) if (!avisados.has(id)) { avisados.add(id); setTimeout(() => { avisados.delete(id); pintada = -1; if (el.isConnected) el.dispatchEvent(new Evento(tipo, { bubbles: true })); pede(); }, ms + 20); } if (nova === atual && aba === dona) return; atual = nova; dona = aba; vistas.add(aba); for (const f of ouvintes) f();
  }

  /* ---------- as outras abas ficam prontas antes do primeiro toque ---------- */
  /* uma por vez, e só com a pessoa parada: quem toca na tela sempre passa na frente */
  const SOSSEGO = 700, FOLGA = 250, PACIENCIA = 6000;   // PACIENCIA: quanto espera o celular montar a anterior
  function ensaia(aba) {
    if (parada || !r || pedida || dedo && !dedo.acabou || med.faltam?.()) return false; let feita1 = null;
    const foi = w.poteEnsaia?.(aba, () => { garante(); if (!med.faltam?.()) feita1 = cena.monta(doc.raizCaixa, aba); }); if (!foi) return false;
    pintada = -1; pinta(); /* a tela de agora volta a ser a que vale para os toques; se faltava medir letra, ela pede, e a aba tenta de novo */
    if (!feita1) return false; prontas.set(aba, feita1); if (esperam.size) montando = Date.now(); for (const f of esperam) f(aba); return true;
  }
  function prepara(abas) {
    clearTimeout(preparo); const falta = abas.filter(a => !vistas.has(a) && !prontas.has(a)); if (!falta.length) return;
    preparo = setTimeout(() => { if (Date.now() - tocou >= SOSSEGO && Date.now() - montando > PACIENCIA) try { ensaia(falta[0]); } catch (e) { console.error("[pote] ensaio de " + falta[0], e); abas = abas.filter(a => a !== falta[0]); } prepara(abas); }, Math.max(FOLGA, SOSSEGO - (Date.now() - tocou)));
  }

  /* ---------- toques ---------- */
  let dedo = null; const tocavel = e => e?.closest?.("button,a,summary,label,[data-a],input,select,textarea,[role=button]");
  const solta = () => { if (doc.apertados.size) { doc.apertados = new Set(); doc.mudou(doc.body, "toque"); } };
  const ponto = (t, x, y, alvo) => { const q = [{ clientX: x, clientY: y, pageX: x, pageY: y, identifier: 0, target: alvo }], e = new Evento(t, { bubbles: true, clientX: x, clientY: y, pageX: x, pageY: y, button: 0, buttons: 1, pointerId: 1, pointerType: "touch", isPrimary: true, touches: /end|cancel/.test(t) ? [] : q, changedTouches: q }); alvo.dispatchEvent(e); return e; };
  const cancela = () => { if (!dedo || dedo.acabou) return; dedo.acabou = true; solta(); if (dedo.alvo.isConnected) { ponto("pointercancel", dedo.x, dedo.y, dedo.alvo); ponto("touchcancel", dedo.x, dedo.y, dedo.alvo); } };
  const apagado = e => { const b = e?.closest?.("button,input,select,textarea"); return !!b && b.disabled; };
  const toque = {
    inicio(x, y, n = 1, embalado) { tocou = Date.now(); if (n > 1) return cancela(); garante(); let alvo = cena.alvoEm(x, y); if (apagado(alvo)) alvo = doc.body; /* controle apagado não sente o dedo */ dedo = { x, y, x0: x, y0: y, alvo, andou: !!embalado, acabou: false }; const t = tocavel(alvo); if (t && !t.disabled && !embalado) { const l = new Set(); for (let e = alvo; e && e.nodeType === 1; e = e.parentNode) l.add(e); doc.apertados = l; doc.mudou(doc.body, "toque"); } ponto("pointerdown", x, y, alvo); ponto("touchstart", x, y, alvo); },
    move(x, y) { tocou = Date.now(); if (!dedo || dedo.acabou) return; if (Math.abs(x - dedo.x) + Math.abs(y - dedo.y) < .5) return; dedo.x = x; dedo.y = y; if (!dedo.andou && Math.hypot(x - dedo.x0, y - dedo.y0) > ANDOU) { dedo.andou = true; solta(); } const a = dedo.alvo.isConnected ? dedo.alvo : doc.body; ponto("pointermove", x, y, a); if (dedo && !dedo.acabou) ponto("touchmove", x, y, a); },
    fim(x, y) { tocou = Date.now(); const d = dedo; if (!d || d.acabou) return; dedo = null; const a = d.alvo.isConnected ? d.alvo : doc.body; ponto("pointerup", x, y, a); ponto("touchend", x, y, a); const clicou = !d.andou && d.alvo.isConnected; if (clicou) { toca(d.alvo, x, y); } solta(); },
    cancela, arrastando: () => !!dedo && !dedo.acabou && dedo.andou,
  };
  function toca(el, x, y) { const e = el.nodeType === 1 ? el : el.parentNode; let f = e; while (f && f.nodeType === 1 && !(/^(input|textarea|select|button|a|dialog)$/.test(f.localName) || "tabindex" in f.at)) f = f.parentNode; doc.foca(f && f.nodeType === 1 && f.localName !== "dialog" ? f : null); if (e.localName === "select" || (e.localName === "input" && /^(date|time)$/.test(e.type))) { if (!e.disabled) casa.escolhe?.(e, () => { e.dispatchEvent(new Evento("input", { bubbles: true })); e.dispatchEvent(new Evento("change", { bubbles: true })); }); return; } e.click({ clientX: x, clientY: y }); }
  const porUid = uid => { let a = null; const ve = e => { if (a) return; if (e.uid === uid) a = e; else for (const f of e.children) ve(f); }; ve(doc.documentElement); return a; };

  const vivo = {
    /* para os testes: a mesma tela, com tudo calculado de novo */
    doZero() { est.limpo = ""; est.caixas++; feita = -1; garante(); pintada = arrumada; paraPintar.clear(); return atual = cena.monta(doc.raizCaixa, w.poteNativo?.aba); },
    w, doc, toque, garante, medidor, porUid, get r() { return r; },
    assina(f) { ouvintes.add(f); return () => ouvintes.delete(f); }, cena: () => atual, dona: () => dona, pronta: aba => prontas.get(aba) ?? null, aoPreparar(f) { esperam.add(f); return () => esperam.delete(f); }, prepara, ensaia, montou() { montando = 0; }, sossego: () => Date.now() - tocou >= SOSSEGO && !(dedo && !dedo.acabou),
    /* o dedo rolou uma área no celular */
    rolou(uid, x, y) { tocou = Date.now(); const el = cena.rolagens.get(uid); if (!el) return; el._sx = x; el._sy = y; avisaRolou(el); },
    tocaUid(uid) { const e = porUid(uid); if (e) { const q = doc.lugar(e); toca(e, q.x + q.width / 2, q.y + q.height / 2); } },
    escreve(uid, v) { const e = cena.campos.get(uid); if (!e || e.value === v) return; e._v = v; e.dispatchEvent(new Evento("input", { bubbles: true })); doc.mudou(e, "valor"); },
    tecla(uid, key) { const e = cena.campos.get(uid); if (!e) return; const ev = new Evento("keydown", { bubbles: true, key }); e.dispatchEvent(ev); if (key === "Enter" && e.localName !== "textarea" && !ev.defaultPrevented) { const f = e.closest("form"); if (f) { const b = f.querySelector("button:not([type=button]),input[type=submit]"); if (b) b.click(); else f.dispatchEvent(new Evento("submit", { bubbles: true })); } } },
    valor: uid => cena.campos.get(uid)?.value, focado: () => doc._foco && campoTexto(doc._foco) ? doc._foco.uid : null, area: uid => cena.rolagens.get(uid), letraNova() { doc.mudou(doc.body, "letra"); },
    carregou(uid, ok) { const e = porUid(uid); if (e) { e.complete = true; e.dispatchEvent(new Evento(ok ? "load" : "error")); } },
    focou(uid) { const e = cena.campos.get(uid); if (e) doc.foca(e); }, saiu(uid) { const e = porUid(uid); if (e) { if (e._vAntes !== undefined && e._vAntes !== e.value) e.dispatchEvent(new Evento("change", { bubbles: true })); e._vAntes = undefined; if (doc._foco === e) doc.foca(null); } },
    muda(n) { w.mudaTela(n); pede(); }, pausa(v) { const estava = parada; parada = v; if (estava && !v) { feita = -1; pede(); } }, pinta,
    abre(nativo) {
      doc.body.innerHTML = CORPO; w.poteNativo = nativo; if (nativo.sistema) doc.documentElement.dataset.sistema = nativo.sistema; const mapa = casa.globais || {};
      const g = { ...w, document: doc, getComputedStyle: medidor, ResizeObserver: undefined, IntersectionObserver: undefined, DOMMatrix: class { constructor(t) { const m = /matrix\(([^)]+)\)/.exec(t || ""); this.m41 = m ? +m[1].split(",")[4] : 0; } }, __importa: async u => { throw new Error("fora do app: " + u); }, ...mapa, ...navegador }; g.screen = w.screen;
      r = regras(g); w.dispatchEvent(new Evento("load")); doc.mudou(doc.body, "abriu"); return r;
    },
  };
  /* caminhos dos desenhos: ponto e comprimento */
  doc.createElementNS = (_, t) => { const e = doc.cria(t, true); if (t === "path") { e.getTotalLength = () => comprimento(e.at.d || ""); e.getPointAtLength = l => pontoEm(e.at.d || "", l); } return e; };
  return vivo;
}
