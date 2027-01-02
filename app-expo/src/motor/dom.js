/* o documento em memória: o pedaço do navegador que as regras do app usam, sem navegador.
   Quem mede (caixas.js) e quem desenha (Tela.tsx) leem daqui; quem escreve são as regras do app (nucleo/regras.js) */
import { casa, le } from "./seletor.js";

const VAZIOS = new Set(["br", "img", "input", "hr", "meta", "link", "source", "wbr", "col"]);
const FECHA_P = new Set(["div", "p", "ul", "ol", "li", "h1", "h2", "h3", "h4", "section", "table", "form", "fieldset", "details", "nav", "header", "footer", "main", "dl", "pre", "hr", "article", "aside", "figure"]);
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", middot: "·", hellip: "…", times: "×", minus: "−" };
const solta = s => s.includes("&") ? s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (t, h, d, n) => h ? String.fromCodePoint(parseInt(h, 16)) : d ? String.fromCodePoint(+d) : ENT[n] ?? t) : s;
const prende = (s, at) => s.replace(at ? /[&"\u00a0]/g : /[&<>\u00a0]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "\u00a0": "&nbsp;" }[c]));
const traco = k => k.startsWith("--") ? k : k.replace(/[A-Z]/g, c => "-" + c.toLowerCase());

let nUid = 0;
class No {
  constructor(doc) { this.ownerDocument = doc; this.parentNode = null; }
  get isConnected() { let n = this; while (n.parentNode) n = n.parentNode; return n === this.ownerDocument; }
  get parentElement() { return this.parentNode?.nodeType === 1 ? this.parentNode : null; }
  get nextSibling() { const l = this.parentNode?.childNodes; return l ? l[l.indexOf(this) + 1] || null : null; }
  get previousSibling() { const l = this.parentNode?.childNodes; return l ? l[l.indexOf(this) - 1] || null : null; }
  remove() { this.parentNode?.removeChild(this); }
  replaceWith(...n) { const p = this.parentNode; if (!p) return; n.forEach(x => p.insertBefore(typeof x === "string" ? new Texto(this.ownerDocument, x) : x, this)); this.remove(); }
  after(...n) { const p = this.parentNode, s = this.nextSibling; n.forEach(x => p.insertBefore(x, s)); }
  before(...n) { n.forEach(x => this.parentNode.insertBefore(x, this)); }
}
export class Texto extends No {
  nodeType = 3; nodeName = "#text";
  constructor(doc, t) { super(doc); this.t = String(t); }
  get nodeValue() { return this.t; } set nodeValue(v) { this.t = String(v); this.ownerDocument.mudou(this.parentNode, "childList"); }
  get data() { return this.t; } get textContent() { return this.t; } set textContent(v) { this.nodeValue = v; }
  cloneNode() { return new Texto(this.ownerDocument, this.t); }
  isEqualNode(o) { return o.nodeType === 3 && o.t === this.t; }
}

class Classes {
  constructor(e) { this.e = e; this.s = null; }
  get set() { return this.s ||= new Set((this.e.at.class || "").split(/\s+/).filter(Boolean)); }
  has(k) { return this.set.has(k); } contains(k) { return this.set.has(k); }
  grava() { const v = [...this.s].join(" "); if (v !== (this.e.at.class || "")) { const s = this.s; this.e.setAttribute("class", v); this.s = s; } }
  add(...k) { k.forEach(x => this.set.add(x)); this.grava(); }
  remove(...k) { k.forEach(x => this.set.delete(x)); this.grava(); }
  toggle(k, f) { const v = f === undefined ? !this.set.has(k) : !!f; this.set[v ? "add" : "delete"](k); this.grava(); return v; }
  get length() { return this.set.size; } [Symbol.iterator]() { return this.set[Symbol.iterator](); }
}
/* el.style: guarda o que está no atributo style, já separado */
function fazEstilo(e) {
  const lista = () => { if (e._st === undefined) { e._st = new Map(); for (const d of (e.at.style || "").split(/;(?![^(]*\))/)) { const i = d.indexOf(":"); if (i > 0) { let v = d.slice(i + 1).trim(), p = 0; if (/!\s*important$/.test(v)) { p = 1; v = v.replace(/\s*!\s*important$/, ""); } if (v) e._st.set(d.slice(0, i).trim(), [v, p]); } } } return e._st; };
  const grava = () => { const s = e._st; e._at("style", [...s].map(([k, [v, p]]) => `${k}:${v}${p ? "!important" : ""}`).join(";") || null); e._st = s; };
  const api = {
    setProperty(k, v, p) { const s = lista(), a = s.get(k); v = v == null ? "" : String(v).trim(); if (v === "" ? !a : a && a[0] === v && !p) return; if (v === "") s.delete(k); else s.set(k, [v, p ? 1 : 0]); grava(); },
    getPropertyValue: k => lista().get(k)?.[0] || "", removeProperty(k) { api.setProperty(k, ""); },
  };
  return new Proxy(api, { get: (o, k) => k === "lista" ? lista() : k === "cssText" ? e.at.style || "" : k in o ? o[k] : typeof k === "string" ? lista().get(traco(k))?.[0] || "" : undefined,
    set: (o, k, v) => { if (k === "cssText") e.setAttribute("style", v); else api.setProperty(traco(k), v); return true; } });
}
const dados = e => new Proxy({}, { get: (_, k) => typeof k === "string" ? e.at["data-" + traco(k)] : undefined, has: (_, k) => "data-" + traco(k) in e.at,
  set: (_, k, v) => { e.setAttribute("data-" + traco(k), v); return true; }, deleteProperty: (_, k) => { e.removeAttribute("data-" + traco(k)); return true; },
  ownKeys: () => Object.keys(e.at).filter(k => k.startsWith("data-")).map(k => k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())), getOwnPropertyDescriptor: (_, k) => ({ value: e.at["data-" + traco(k)], enumerable: true, configurable: true }) });

const ouvintes = o => ({
  addEventListener(t, f, op) { if (!f) return; const cap = op === true || !!op?.capture; (o._ev ||= {}); const l = o._ev[t] ||= []; if (!l.some(x => x.f === f && x.cap === cap)) l.push({ f, cap, uma: !!op?.once }); },
  removeEventListener(t, f, op) { const cap = op === true || !!op?.capture, l = o._ev?.[t]; if (l) o._ev[t] = l.filter(x => x.f !== f || x.cap !== cap); },
});
export class Evento {
  constructor(type, d = {}) { Object.assign(this, { type, bubbles: !!d.bubbles, cancelable: d.cancelable !== false, defaultPrevented: false, _para: false, _ja: false, isTrusted: false }, d); }
  preventDefault() { this.defaultPrevented = true; } stopPropagation() { this._para = true; } stopImmediatePropagation() { this._para = this._ja = true; }
}
export const escuta = (o, e, fase) => { const l = o._ev?.[e.type]; if (!l?.length) return; for (const x of [...l]) { if (fase !== undefined && x.cap !== fase) continue; if (x.uma) o.removeEventListener(e.type, x.f, x.cap); e.currentTarget = o; try { x.f.call(o, e); } catch (erro) { console.error("[pote] " + e.type, erro); } if (e._ja) return; } };

export class Elemento extends No {
  nodeType = 1;
  constructor(doc, tag, svg) {
    super(doc); this.localName = svg ? tag.toLowerCase() : tag; this.svg = svg; this.nome = tag; this.nodeName = this.tagName = svg ? tag : tag.toUpperCase();
    this.at = Object.create(null); this.childNodes = []; this.classes = new Classes(this); this._kids = null; this._st = undefined; this._sy = 0; this._sx = 0; this.uid = ++nUid;
  }
  get classList() { return this.classes; }
  get style() { return this._es ||= fazEstilo(this); }
  get dataset() { return this._ds ||= dados(this); }
  get children() { return this._kids ||= this.childNodes.filter(n => n.nodeType === 1); }
  get childElementCount() { return this.children.length; }
  get firstChild() { return this.childNodes[0] || null; } get lastChild() { return this.childNodes.at(-1) || null; }
  get firstElementChild() { return this.children[0] || null; } get lastElementChild() { return this.children.at(-1) || null; }
  get nextElementSibling() { const l = this.parentNode?.children; return l ? l[l.indexOf(this) + 1] || null : null; }
  get previousElementSibling() { const l = this.parentNode?.children; return l ? l[l.indexOf(this) - 1] || null : null; }
  get id() { return this.at.id || ""; } set id(v) { this.setAttribute("id", v); }
  get className() { return this.at.class || ""; } set className(v) { this.setAttribute("class", v); }
  get attributes() { return Object.keys(this.at).map(name => ({ name, value: this.at[name] })); }
  getAttribute(k) { return this.at[k.toLowerCase()] ?? this.at[k] ?? null; }
  hasAttribute(k) { return k in this.at || k.toLowerCase() in this.at; }
  _at(k, v) { const a = this.at[k]; if (v == null) { if (a === undefined) return; delete this.at[k]; } else { if (a === (v = String(v))) return; this.at[k] = v; } if (k === "class") this.classes.s = null; this._atrib?.(k, v); this.ownerDocument.mudou(this, "attributes", k, a); }
  setAttribute(k, v) { k = this.svg ? k : k.toLowerCase(); if (k === "style") this._st = undefined; this._at(k, String(v)); }
  removeAttribute(k) { if (k === "style") this._st = undefined; this._at(k in this.at ? k : k.toLowerCase(), null); }
  toggleAttribute(k, f) { const v = f === undefined ? !this.hasAttribute(k) : f; if (v) this.setAttribute(k, ""); else this.removeAttribute(k); return v; }
  get hidden() { return "hidden" in this.at; } set hidden(v) { this.toggleAttribute("hidden", !!v); }
  get disabled() { return "disabled" in this.at; } set disabled(v) { this.toggleAttribute("disabled", !!v); }
  get inert() { return "inert" in this.at; } set inert(v) { this.toggleAttribute("inert", !!v); }
  get title() { return this.at.title || ""; } set title(v) { this.setAttribute("title", v); }
  get type() { return this.localName === "button" ? this.at.type || "submit" : this.at.type || ""; } set type(v) { this.setAttribute("type", v); }
  get href() { return this.at.href || ""; } set href(v) { this.setAttribute("href", v); }
  get src() { return this.at.src || ""; } set src(v) { this.setAttribute("src", v); }
  get tabIndex() { return +(this.at.tabindex ?? -1); } set tabIndex(v) { this.setAttribute("tabindex", v); }
  get viewBox() { const [x, y, width, height] = (this.at.viewBox || "0 0 0 0").split(/[\s,]+/).map(Number); return { baseVal: { x, y, width, height } }; }

  contains(o) { for (; o; o = o.parentNode) if (o === this) return true; return false; }
  _filhos(tipo = "childList") { this._kids = null; this.ownerDocument.mudou(this, tipo); }
  insertBefore(n, ref) {
    if (n instanceof Pedaco) { [...n.childNodes].forEach(x => this.insertBefore(x, ref)); return n; }
    n.parentNode?.removeChild(n); const i = ref ? this.childNodes.indexOf(ref) : -1; if (i < 0) this.childNodes.push(n); else this.childNodes.splice(i, 0, n); n.parentNode = this; if (n.nodeType === 1) { n._s = 1; n._fil = 1; } this._filhos(); return n;
  }
  appendChild(n) { return this.insertBefore(n, null); }
  append(...l) { l.forEach(n => this.appendChild(typeof n === "string" ? new Texto(this.ownerDocument, n) : n)); }
  prepend(...l) { const r = this.firstChild; l.forEach(n => this.insertBefore(typeof n === "string" ? new Texto(this.ownerDocument, n) : n, r)); }
  removeChild(n) { const i = this.childNodes.indexOf(n); if (i >= 0) { this.ownerDocument.saiu(n); this.childNodes.splice(i, 1); n.parentNode = null; this._filhos(); } return n; }
  replaceChildren(...l) { this._limpa(); this._filhos(); this.append(...l); }
  _limpa() { for (const n of this.childNodes) { this.ownerDocument.saiu(n); n.parentNode = null; } this.childNodes = []; this._kids = null; }
  get innerHTML() { return this.childNodes.map(serializa).join(""); }
  set innerHTML(s) { this._limpa(); monta(this, String(s ?? "")); this._filhos(); }
  get outerHTML() { return serializa(this); }
  get textContent() { let t = ""; for (const n of this.childNodes) t += n.textContent; return t; }
  set textContent(v) { v = v == null ? "" : String(v); if (this.childNodes.length === 1 && this.childNodes[0].nodeType === 3 && this.childNodes[0].t === v) return; this._limpa(); if (v) { const t = new Texto(this.ownerDocument, v); t.parentNode = this; this.childNodes = [t]; } this._filhos(); }
  get innerText() { return this.textContent; } set innerText(v) { this.textContent = v; }
  insertAdjacentHTML(onde, s) {
    const p = new Pedaco(this.ownerDocument); monta(p, String(s), this.svg && this.nome !== "foreignObject");
    if (onde === "beforeend") this.appendChild(p); else if (onde === "afterbegin") this.insertBefore(p, this.firstChild); else this.parentNode?.insertBefore(p, onde === "beforebegin" ? this : this.nextSibling);
  }
  cloneNode(fundo) { const e = this.ownerDocument.cria(this.nome, this.svg); Object.assign(e.at, this.at); if (this._v !== undefined) e._v = this._v; if (fundo) for (const n of this.childNodes) { const c = n.cloneNode(true); c.parentNode = e; e.childNodes.push(c); } return e; }
  isEqualNode(o) {
    if (o.nodeType !== 1 || o.nome !== this.nome || o.childNodes.length !== this.childNodes.length) return false;
    const k = Object.keys(this.at); if (k.length !== Object.keys(o.at).length || k.some(x => this.at[x] !== o.at[x])) return false;
    return this.childNodes.every((n, i) => n.isEqualNode(o.childNodes[i]));
  }
  matches(s) { return le(s).some(x => casa(this, x)); }
  closest(s) { const l = le(s); for (let e = this; e && e.nodeType === 1; e = e.parentNode) if (l.some(x => casa(e, x))) return e; return null; }
  querySelectorAll(s) { const l = le(s), r = [], d = this.ownerDocument, antes = d.escopo; d.escopo = this; const anda = e => { for (const f of e.children) { if (l.some(x => casa(f, x))) r.push(f); anda(f); } }; anda(this); d.escopo = antes; return r; }
  /* procurar por "#nome" é o pedido mais comum das regras: lembra de quem achou */
  _porId(id) { const d = this.ownerDocument, g = d._ids.get(id); if (g && g.at.id === id && g !== this && g.isConnected && this.contains(g)) return g; const ve = e => { const l = e.children; for (let i = 0; i < l.length; i++) { if (l[i].at.id === id) return l[i]; const r = ve(l[i]); if (r) return r; } return null; }; const r = ve(this); if (r && this.isConnected) d._ids.set(id, r); return r; }
  querySelector(s) { if (s[0] === "#" && /^#[\w-]+$/.test(s)) return this._porId(s.slice(1)); const l = le(s), d = this.ownerDocument, antes = d.escopo; d.escopo = this; const anda = e => { for (const f of e.children) { if (l.some(x => casa(f, x))) return f; const r = anda(f); if (r) return r; } return null; }; const r = anda(this); d.escopo = antes; return r; }

  addEventListener(...a) { ouvintes(this).addEventListener(...a); } removeEventListener(...a) { ouvintes(this).removeEventListener(...a); }
  dispatchEvent(e) {
    e.target = this; const cam = []; for (let n = this; n; n = n.parentNode) cam.push(n); cam.push(this.ownerDocument.defaultView);
    for (let i = cam.length - 1; i > 0 && !e._para; i--) escuta(cam[i], e, true);
    if (!e._para) escuta(this, e);
    if (e.bubbles) for (let i = 1; i < cam.length && !e._para; i++) escuta(cam[i], e, false);
    return !e.defaultPrevented;
  }
  /* o toque, com o que o navegador faz sozinho depois dele: marcar caixinha, abrir "details", passar do rótulo para o campo */
  click(extra) {
    if (this.disabled || this.closest("[inert]")) return; const d = this.ownerDocument;
    const caixa = this.localName === "input" && /^(checkbox|radio)$/.test(this.type), antes = this.checked; if (caixa) this.checked = this.type === "radio" ? true : !antes;
    const e = new Evento("click", { bubbles: true, detail: 1, clientX: 0, clientY: 0, button: 0, ...extra });
    if (!this.dispatchEvent(e)) { if (caixa) this.checked = antes; return; }
    if (caixa && this.checked !== antes) { this.dispatchEvent(new Evento("input", { bubbles: true })); this.dispatchEvent(new Evento("change", { bubbles: true })); return; }
    const s = this.closest("summary"); if (s?.parentNode?.localName === "details") { s.parentNode.toggleAttribute("open"); s.parentNode.dispatchEvent(new Evento("toggle")); return; }
    const l = this.closest("label"); if (l && !this.closest("button,input,select,textarea,a")) { const c = l.at.for ? d.getElementById(l.at.for) : l.querySelector("input,select,textarea,button"); if (c) { if (/^(checkbox|radio|file)$/.test(c.type)) c.click(); else c.focus(); } return; }
    if (this.localName === "input" && this.type === "file") return d.defaultView.escolheArquivo?.(this);
    const a = this.closest("a[href]"); if (a) d.defaultView.abreLink?.(a);
  }
  focus() { this.ownerDocument.foca(this); } blur() { if (this.ownerDocument.activeElement === this) this.ownerDocument.foca(null); }
  animate(q, op) { return this.ownerDocument.anima(this, q, op); }
  getAnimations() { return []; }
  setPointerCapture() {} releasePointerCapture() {} hasPointerCapture() { return false; }

  /* medidas: vêm das caixas calculadas; se algo mudou, a conta é refeita na hora, como no navegador */
  get _cx() { return this.ownerDocument.caixaDe(this); }
  getBoundingClientRect() { return this.ownerDocument.lugar(this); }
  getClientRects() { return this._cx ? [this.getBoundingClientRect()] : []; }
  get offsetWidth() { return Math.round(this._cx?.w || 0); } get offsetHeight() { return Math.round(this._cx?.h || 0); }
  get offsetParent() { return this._cx?.pai?.el || null; }
  get offsetLeft() { return Math.round(this.ownerDocument.desvio(this)[0]); } get offsetTop() { return Math.round(this.ownerDocument.desvio(this)[1]); }
  get clientWidth() { const c = this._cx; return c ? Math.round(c.w - c.bl - c.br) : 0; } get clientHeight() { const c = this._cx; return c ? Math.round(c.h - c.bt - c.bb) : 0; }
  get scrollHeight() { const c = this._cx; return c ? Math.max(this.clientHeight, Math.round(c.sh || 0)) : 0; } get scrollWidth() { const c = this._cx; return c ? Math.max(this.clientWidth, Math.ceil((c.sw || 0) - .01)) : 0; }
  get scrollTop() { return this._sy; } set scrollTop(v) { this.scrollTo({ top: v }); }
  get scrollLeft() { return this._sx; } set scrollLeft(v) { this.scrollTo({ left: v }); }
  scrollTo(a, b) { const o = typeof a === "object" ? a : { left: a, top: b }, y = o.top === undefined ? this._sy : Math.max(0, Math.min(+o.top || 0, this.scrollHeight - this.clientHeight)), x = o.left === undefined ? this._sx : Math.max(0, Math.min(+o.left || 0, this.scrollWidth - this.clientWidth)); this.ownerDocument.rola(this, x, y, o.behavior === "smooth"); }
  scrollBy(a, b) { const o = typeof a === "object" ? a : { left: a, top: b }; this.scrollTo({ ...o, left: this._sx + (o.left || 0), top: this._sy + (o.top || 0) }); }
  scrollIntoView(o) { this.ownerDocument.mostra(this, o === false ? { block: "end" } : o || {}); }

  /* campos */
  get value() {
    if (this.localName === "select") { const o = this.querySelectorAll("option"), s = this._v !== undefined ? o.find(x => x.value === this._v) : o.find(x => "selected" in x.at) || o[0]; return s ? s.value : ""; }
    if (this.localName === "option") return this.at.value ?? this.textContent; if (this.localName === "textarea") return this._v ?? this.textContent; if (this.localName === "li") return +this.at.value || 0;
    return this._v ?? this.at.value ?? "";
  }
  set value(v) { v = v == null ? "" : String(v); if (this.type === "file") return; if (this.value === v && this._v !== undefined) return; this._v = v; this.ownerDocument.mudou(this, "valor"); }
  get defaultValue() { return this.localName === "textarea" ? this.textContent : this.at.value ?? ""; }
  get checked() { return this._ck ?? "checked" in this.at; } set checked(v) { v = !!v; if (v && this.type === "radio" && this.at.name) for (const r of this.ownerDocument.querySelectorAll(`input[name="${this.at.name}"]`)) if (r !== this && r.checked) r.checked = false; if (this.checked === v) return; this._ck = v; this.ownerDocument.mudou(this, "valor"); }
  get options() { return this.querySelectorAll("option"); } get selectedIndex() { const v = this.value; return this.options.findIndex(o => o.value === v); } set selectedIndex(i) { this.value = this.options[i]?.value; }
  get selectionStart() { return this._sel?.[0] ?? this.value.length; } get selectionEnd() { return this._sel?.[1] ?? this.value.length; }
  setSelectionRange(a, b) { this._sel = [a, b]; this.ownerDocument.aoSelecionar?.(this, a, b); } select() { this.setSelectionRange(0, this.value.length); }
  get files() { return this._arqs || null; }
  get readOnly() { return "readonly" in this.at; } get placeholder() { return this.at.placeholder || ""; } get name() { return this.at.name || ""; }

  /* janela (dialog) e details */
  get open() { return "open" in this.at; } set open(v) { this.toggleAttribute("open", !!v); }
  showModal() { const d = this.ownerDocument; this._antes = d.activeElement; this._modal = true; this.open = true; d.foca(this.querySelector("[autofocus]") || this); } show() { this._modal = false; this.open = true; }
  close() { if (!this.open) return; this.open = false; const a = this._antes; this._antes = null; if (a?.isConnected && a !== this.ownerDocument.body) a.focus(); setTimeout(() => this.dispatchEvent(new Evento("close")), 0); }
}
/* video, canvas e outras peças que não existem como texto: quem desenha põe as funções */
class Pedaco extends Elemento { constructor(doc) { super(doc, "#pedaco"); this.nodeType = 11; } }

const SEM = new Set(["_ck"]);
function serializa(n) {
  if (n.nodeType === 3) return prende(n.t);
  const a = Object.keys(n.at).map(k => SEM.has(k) ? "" : ` ${k}="${prende(n.at[k], true)}"`).join("");
  return VAZIOS.has(n.nome) ? `<${n.nome}${a}>` : `<${n.nome}${a}>${n.innerHTML}</${n.nome}>`;
}
const ATR = /([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
const PARADOS = 20;
function monta(raiz, s, svg = raiz.svg) {
  const doc = raiz.ownerDocument; let at = raiz, i = 0; const pilha = [raiz];
  const poe = n => { n.parentNode = at; at.childNodes.push(n); at._kids = null; };
  const sai = k => { pilha.length = k; at = pilha[k - 1]; };
  while (i < s.length) {
    const j = s.indexOf("<", i);
    if (j < 0) { poe(new Texto(doc, solta(s.slice(i)))); break; }
    if (j > i) { const u = at.childNodes.at(-1), t = solta(s.slice(i, j)); if (u?.nodeType === 3) u.t += t; else poe(new Texto(doc, t)); }
    if (s.startsWith("<!--", j)) { i = s.indexOf("-->", j) + 3; continue; }
    const c = s[j + 1];
    if (c === "/") { const f = s.indexOf(">", j), t = s.slice(j + 2, f).trim(); for (let k = pilha.length - 1; k > 0; k--) if (pilha[k].nome === t || pilha[k].nome.toLowerCase() === t.toLowerCase()) { sai(k); break; } i = f + 1; continue; }
    if (!/[a-zA-Z]/.test(c || "")) { const u = at.childNodes.at(-1); if (u?.nodeType === 3) u.t += "<"; else poe(new Texto(doc, "<")); i = j + 1; continue; }
    /* fim da etiqueta, pulando as aspas */
    let f = j + 1, a = ""; for (; f < s.length; f++) { const x = s[f]; if (a) { if (x === a) a = ""; } else if (x === '"' || x === "'") a = x; else if (x === ">") break; }
    const dentro = s.slice(j + 1, f), fecha = dentro.endsWith("/"), m = dentro.match(/^[\w-]+/)[0], eSvg = m === "svg" || (at.svg && at.nome !== "foreignObject") || (at === raiz && svg), tag = eSvg ? m : m.toLowerCase();
    i = f + 1;
    if (!eSvg) {
      if (FECHA_P.has(tag)) for (let k = pilha.length - 1; k > 0; k--) { if (pilha[k].nome === "p") { sai(k); break; } if (!["span", "b", "small", "i", "strong", "em", "a"].includes(pilha[k].nome)) break; }
      if (tag === "li") for (let k = pilha.length - 1; k > 0; k--) { if (pilha[k].nome === "li") { sai(k); break; } if (pilha[k].nome === "ul" || pilha[k].nome === "ol") break; }
      if (tag === "option" && at.nome === "option") sai(pilha.length - 1);
      if (tag === "tr" && at.nome === "table") { const t = doc.cria("tbody"); poe(t); pilha.push(t); at = t; }
    }
    /* desenho grande e parado, marcado com data-parado: se o mesmo texto já foi lido e saiu da tela, volta o que estava pronto */
    let guarda = ""; if (tag === "svg" && !at.svg && dentro.includes(" data-parado")) { const z = s.indexOf("</svg>", f); if (z > 0) { guarda = s.slice(j, z + 6); const p = doc.parados.get(guarda); if (p && !p._mexido && !p.isConnected && !raiz.contains(p)) { p._s = 1; p._cxR = undefined; poe(p); i = z + 6; continue; } } }
    const e = doc.cria(tag, eSvg); if (guarda) { const g = doc.parados; g.delete(guarda); g.set(guarda, e); if (g.size > PARADOS) g.delete(g.keys().next().value); } ATR.lastIndex = m.length; const resto = fecha ? dentro.slice(0, -1) : dentro;
    for (let r; (r = ATR.exec(resto));) { const k = eSvg ? r[1] : r[1].toLowerCase(); if (!(k in e.at)) e.at[k] = solta(r[2] ?? r[3] ?? r[4] ?? ""); }
    poe(e); if (eSvg ? fecha : VAZIOS.has(tag)) continue; pilha.push(e); at = e;
  }
}

export class Documento extends Elemento {
  constructor() { super(null, "#document"); this.ownerDocument = this; this._ids = new Map(); this.parados = new Map(); this.nodeType = 9; this.apertados = new Set(); this.versao = 0; this._obs = []; this._aviso = false; this.hidden_ = false; this._foco = null; this.defaultView = null; this.fonts = { ready: Promise.resolve() };
    const h = this.documentElement = this.cria("html"); this.head = this.cria("head"); this.body = this.cria("body"); h.at.lang = "pt-BR"; this.childNodes = [h]; h.parentNode = this; h.childNodes = [this.head, this.body]; this.head.parentNode = this.body.parentNode = h; }
  cria(tag, svg) { return new Elemento(this, tag, !!svg); }
  createElement(t) { const e = this.cria(t.toLowerCase()); this.aoCriar?.(e); return e; } createElementNS(_, t) { return this.cria(t, true); } createTextNode(t) { return new Texto(this, t); } createDocumentFragment() { return new Pedaco(this); }
  getElementById(id) { return this._porId(id); }
  get hidden() { return this.hidden_; } set hidden(v) { this.hidden_ = v; } get visibilityState() { return this.hidden_ ? "hidden" : "visible"; }
  get activeElement() { return this._foco?.isConnected ? this._foco : this.body; }
  get readyState() { return "complete"; }
  write() {} execCommand() { return false; } exitPointerLock() {}
  foca(e) {
    if (e && (e.localName === "input" || e.localName === "textarea" || e.localName === "select" || e.localName === "button" || e.localName === "a" || e.localName === "dialog" || "tabindex" in e.at || "contenteditable" in e.at) === false) return;
    const a = this._foco?.isConnected ? this._foco : null; if (e === a || (e && (!e.isConnected || e.disabled))) return;
    this._foco = e; if (a) { a.dispatchEvent(new Evento("blur", { relatedTarget: e })); a.dispatchEvent(new Evento("focusout", { bubbles: true, relatedTarget: e })); }
    if (e && this._foco === e) { e.dispatchEvent(new Evento("focus", { relatedTarget: a })); e.dispatchEvent(new Evento("focusin", { bubbles: true, relatedTarget: a })); }
    this.mudou(e || a, "foco"); this.aoFocar?.(this._foco, a);
  }
  saiu(n) { if (this._foco && n.nodeType === 1 && n.contains(this._foco)) { const f = this._foco; this._foco = null; this.aoFocar?.(null, f); } }
  /* toda mudança passa por aqui: marca para refazer a conta e avisa quem observa */
  mudou(alvo, tipo, nome, velho) {
    this.versao++; this.aoSujar?.(alvo, tipo, nome, velho); this.aoMudar?.();
    if (tipo === "childList" || tipo === "attributes") for (const o of this._obs) { for (const [no, op] of o.alvos) { if (!op[tipo] || !(no === alvo || (op.subtree && no.contains(alvo))) || (tipo === "attributes" && op.attributeFilter && !op.attributeFilter.includes(nome))) continue; o.fila.push({ type: tipo, target: alvo, attributeName: nome }); if (!o.espera) { o.espera = true; Promise.resolve().then(() => { o.espera = false; const f = o.fila; o.fila = []; if (f.length && o.alvos.length) try { o.f(f, o); } catch (e) { console.error("[pote]", e); } }); } break; } }
  }
  /* trocados por quem mede e por quem desenha */
  caixaDe() { return null; } lugar() { return ret(0, 0, 0, 0); } desvio() { return [0, 0]; } rola(e, x, y) { e._sx = x; e._sy = y; } mostra() {} anima() { return { cancel() {}, finish() {}, onfinish: null }; }
}
export const ret = (x, y, width, height) => ({ x, y, left: x, top: y, width, height, right: x + width, bottom: y + height });
export function observadorDe(doc) {
  return class { constructor(f) { this.f = f; this.alvos = []; this.fila = []; } observe(no, op) { this.alvos = this.alvos.filter(a => a[0] !== no).concat([[no, { ...op, attributes: op.attributes || !!op.attributeFilter }]]); if (!doc._obs.includes(this)) doc._obs.push(this); } disconnect() { this.alvos = []; this.fila = []; doc._obs = doc._obs.filter(o => o !== this); } takeRecords() { const f = this.fila; this.fila = []; return f; } };
}
