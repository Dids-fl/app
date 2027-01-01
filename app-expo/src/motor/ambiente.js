/* o que as regras do app esperam achar "na janela": tamanho, histórico, guardados, relógio de quadros. Nada aqui depende do celular:
   o que depende (arquivos, mapa, câmera…) chega pelo objeto `casa` */
import { Documento, Evento, escuta, observadorDe } from "./dom.js";

/* o banco da Minha academia, com a mesma cara do IndexedDB; `guarda(nome, mapa)` leva para o arquivo */
function bancoDe(casa) {
  const pede = (fn, tx) => { const r = { result: undefined, error: null }; Promise.resolve().then(async () => { try { r.result = await fn(); r.onsuccess?.({ target: r }); tx?.feito(); } catch (e) { r.error = e; r.onerror?.({ target: r }); tx?.onerror?.(e); } }); return r; };
  return { open(nome) {
    const db = { m: null, objectStoreNames: { contains: k => k in db.m }, createObjectStore: k => { db.m[k] = new Map(); },
      transaction(loja, modo) {
        let n = 0; const tx = { error: null, feito() { if (!--n) { const fim = () => tx.oncomplete?.(); if (modo === "readwrite") Promise.resolve(casa.guardaBanco?.(nome, db.m)).then(fim, e => { tx.error = e; tx.onerror?.(e); }); else fim(); } } };
        const q = f => { n++; return pede(f, tx); };
        tx.objectStore = k => { const m = db.m[k]; return { get: id => q(() => m.get(id)), getAll: () => q(() => [...m.values()]), put: x => q(() => { m.set(x.id, x); return x.id; }), delete: id => q(() => { m.delete(id); }), clear: () => q(() => { m.clear(); }) }; };
        return tx;
      }, close() {} };
    const r = pede(async () => { db.m = (await casa.leBanco?.(nome)) || {}; r.result = db; r.onupgradeneeded?.({ target: r }); return db; }); return r;
  } };
}

export function fazJanela(casa) {
  const document = new Documento(), ev = {};
  const ouv = { addEventListener(t, f, op) { if (!f) return; const cap = op === true || !!op?.capture; (w._ev ||= ev); (ev[t] ||= []).push({ f, cap, uma: !!op?.once }); }, removeEventListener(t, f) { if (ev[t]) ev[t] = ev[t].filter(x => x.f !== f); } };
  const guarda = casa.guarda || (() => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => { m.set(k, String(v)); }, removeItem: k => { m.delete(k); } }; })();
  const sessao = new Map();
  /* media queries: as mesmas perguntas valem para o CSS */
  const medias = new Map();
  const matchMedia = q => { let m = medias.get(q); if (!m) { m = { media: q, matches: false, l: [], addEventListener(_, f) { m.l.push(f); }, removeEventListener(_, f) { m.l = m.l.filter(x => x !== f); } }; m.matches = casaMidia(q, w.tela); medias.set(q, m); } return m; };
  const pilha = [{ estado: null }]; let onde = 0;
  const volta = n => setTimeout(() => { const k = onde + n; if (k < 0 || k >= pilha.length) return n < 0 ? casa.aoSair?.() : undefined; onde = k; const e = new Evento("popstate"); e.state = pilha[onde].estado; w.dispatchEvent(e); }, 0);
  const history = { get state() { return pilha[onde].estado; }, get length() { return pilha.length; }, pushState(s) { pilha.length = onde + 1; pilha.push({ estado: clona(s) }); onde++; }, replaceState(s) { pilha[onde] = { estado: clona(s) }; }, back: () => volta(-1), forward: () => volta(1), go: volta };
  let busca = casa.busca || "";
  const location = { get search() { return busca; }, set search(v) { busca = v; casa.recarrega?.(v); }, pathname: "/", hostname: "", origin: "https://pote.app", protocol: "https:", hash: "", href: "https://pote.app/", reload: () => casa.recarrega?.(busca) };
  let quadros = new Map(), nq = 0;
  const pedeQuadro = casa.pedeQuadro || (f => setTimeout(() => f(Date.now()), 16));
  const requestAnimationFrame = f => { const id = ++nq; quadros.set(id, f); if (quadros.size === 1) pedeQuadro(() => { const q = quadros; quadros = new Map(); const t = casa.agora?.() ?? Date.now(); for (const f of q.values()) try { f(t); } catch (e) { console.error("[pote]", e); } }); return id; };
  const vv = { _ev: {}, get width() { return w.tela.w; }, get height() { return w.tela.h - w.tela.teclado; }, scale: 1, offsetTop: 0, offsetLeft: 0, addEventListener(t, f) { (vv._ev[t] ||= []).push({ f }); }, removeEventListener() {} };
  const w = {
    ...ouv, _ev: ev, document, localStorage: guarda, sessionStorage: { getItem: k => sessao.get(k) ?? null, setItem: (k, v) => { sessao.set(k, String(v)); }, removeItem: k => { sessao.delete(k); } },
    tela: { w: 390, h: 844, escuro: true, calmo: false, contraste: false, teclado: 0, topo: 0, pe: 0, lados: 0, ...casa.tela },
    get innerWidth() { return w.tela.w; }, get innerHeight() { return w.tela.h; }, get screen() { return { width: w.tela.w, height: w.tela.h }; }, devicePixelRatio: casa.pixel || 3, scrollX: 0, scrollY: 0, scrollTo() {},
    visualViewport: vv, history, location, matchMedia, requestAnimationFrame, cancelAnimationFrame: id => { quadros.delete(id); },
    dispatchEvent(e) { e.target = e.target || w; escuta(w, e); return !e.defaultPrevented; },
    MutationObserver: observadorDe(document), indexedDB: bancoDe(casa), navigator: { onLine: true, userActivation: { hasBeenActive: true }, language: "pt-BR", userAgent: "Pote", ...casa.navegador },
    /* chamado quando a tela muda de tamanho, de tema ou quando o teclado abre */
    mudaTela(n) {
      const a = { ...w.tela }; Object.assign(w.tela, n); if (Object.keys(n).every(k => a[k] === w.tela[k])) return; document.mudou(document.documentElement, "tela");
      for (const m of medias.values()) { const v = casaMidia(m.media, w.tela); if (v !== m.matches) { m.matches = v; m.l.forEach(f => f({ matches: v, media: m.media })); } }
      if (a.w !== w.tela.w || a.h !== w.tela.h || a.teclado !== w.tela.teclado) { w.dispatchEvent(new Evento("resize")); vv._ev.resize?.forEach(x => x.f(new Evento("resize"))); }
    },
  };
  w.window = w.self = w.top = w; w.Element = class { }; w.Element.prototype.animate = () => {}; w.Event = Evento;
  document.defaultView = w; return w;
}
const clona = s => s == null ? s : JSON.parse(JSON.stringify(s));

/* "(max-width:374px) and (prefers-reduced-motion:reduce)", com vírgula valendo "ou" */
export function casaMidia(q, t) {
  return q.replace(/^@media\s*/, "").split(",").some(parte => parte.trim().split(/\s+and\s+/).every(c => {
    const m = c.replace(/[()\s]/g, "").match(/^([\w-]+)(?::(.+))?$/); if (!m) return true; const [, k, v] = m, n = parseFloat(v);
    switch (k) {
      case "max-width": return t.w <= n; case "min-width": return t.w >= n; case "max-height": return t.h <= n; case "min-height": return t.h >= n;
      case "orientation": return (v === "landscape") === t.w > t.h; case "hover": return v === "none"; case "pointer": return v === "coarse";
      case "prefers-color-scheme": return (v === "dark") === !!t.escuro; case "prefers-reduced-motion": return (v === "reduce") === !!t.calmo;
      case "prefers-contrast": return (v === "more") === !!t.contraste; case "prefers-reduced-transparency": return (v === "reduce") === !!t.semVidro; case "forced-colors": return v === "none";
      case "screen": case "all": return true; case "print": return false; default: return false;
    }
  }));
}
