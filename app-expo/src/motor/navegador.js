/* as peças do navegador que as regras pedem e o celular não tem com o mesmo nome: arquivos, fotos, telas de desenho, criptografia, mapa, câmera.
   Nada aqui fala com o sistema: `casa` traz as funções dele, e `casa.ponte(operação, dados, aoAndar)` alcança a peça escondida */
import { fazEmbrulho } from "./embrulho.js";

/* largura e altura sem abrir a foto: estão no começo do arquivo */
export function medidaDaFoto(b) {
  if (b[0] === 0x89 && b[1] === 0x50) return [b[16] << 24 | b[17] << 16 | b[18] << 8 | b[19], b[20] << 24 | b[21] << 16 | b[22] << 8 | b[23]];
  if (b[0] !== 0xff || b[1] !== 0xd8) return null; let vira = false;
  for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) { i++; continue; } const m = b[i + 1], n = b[i + 2] << 8 | b[i + 3];
    if (m === 0xe1 && b[i + 4] === 0x45 && b[i + 5] === 0x78) { const t = i + 10, le = b[t] === 0x49, u = k => le ? b[k] | b[k + 1] << 8 : b[k] << 8 | b[k + 1], d = t + (le ? u(t + 4) : u(t + 6)); for (let k = 0, q = u(d); k < q; k++) if (u(d + 2 + k * 12) === 0x112) vira = u(d + 10 + k * 12) >= 5; }
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { const h = b[i + 5] << 8 | b[i + 6], w = b[i + 7] << 8 | b[i + 8]; return vira ? [h, w] : [w, h]; }
    if (m === 0xff || (m >= 0xd0 && m <= 0xd9)) { i += m === 0xff ? 1 : 2; continue; } i += 2 + n;
  }
  return null;
}

class Arquivo {
  constructor(partes = [], o = {}) { this._p = partes; this.type = o.type || ""; }
  /* os bytes só saem do texto quando alguém pede: a foto costuma ir e voltar como texto */
  get _by() {
    if (this._u8) return this._u8; if (this._b64) return this._u8 = E.deB64(this._b64);
    const l = this._p.map(x => typeof x === "string" ? new globalThis.TextEncoder().encode(x) : x instanceof Arquivo ? x._by : x instanceof ArrayBuffer ? new Uint8Array(x) : new Uint8Array(x.buffer, x.byteOffset, x.byteLength));
    if (l.length === 1) return this._u8 = l[0]; const r = new Uint8Array(l.reduce((a, x) => a + x.length, 0)); let i = 0; for (const x of l) { r.set(x, i); i += x.length; } return this._u8 = r;
  }
  get size() { return this._by.length; }
  async arrayBuffer() { const b = this._by; return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); }
  async text() { return this._p.length === 1 && typeof this._p[0] === "string" ? this._p[0] : new globalThis.TextDecoder().decode(this._by); }
  get _url() { this._b64 ||= E.b64(this._by); return `data:${this.type || "application/octet-stream"};base64,${this._b64}`; }
  stream() { return new Fluxo(async () => this._by); }
}
class ArquivoNome extends Arquivo { constructor(p, nome, o) { super(p, o); this.name = nome; if (p.length === 1 && p[0] instanceof Arquivo) { this._b64 = p[0]._b64; this._u8 = p[0]._u8; } } }
const E = fazEmbrulho(Arquivo);
export const embrulho = E;
export function daURL(url, nome) { const m = /^data:([^;,]*)(;base64)?,(.*)$/s.exec(url); if (!m) throw new Error("endereço"); const a = nome ? new ArquivoNome([], nome, { type: m[1] }) : new Arquivo([], { type: m[1] }); if (m[2]) a._b64 = m[3]; else a._p = [decodeURIComponent(m[3])]; return a; }
class Fluxo {
  constructor(f) { this._f = f; }
  pipeThrough(t) { return new Fluxo(async max => t._faz(await this._f(), max)); }
  getReader() { let foi = false; return { read: async () => foi ? { done: true } : (foi = true, { done: false, value: await this._f() }), cancel: async () => {} }; }
}

export function fazNavegador(casa, w) {
  const doc = w.document, pede = async (op, a, anda) => { if (!casa.ponte) throw new Error("sem apoio"); return E.abre(await casa.ponte(op, await E.fecha(a), anda && (p => anda(E.abre(p))))); };

  /* ---------- arquivos e textos ---------- */
  class Leitor { readAsDataURL(b) { this._vai(() => b._url); } readAsText(b) { this._vai(() => b.text()); } readAsArrayBuffer(b) { this._vai(() => b.arrayBuffer()); } _vai(f) { Promise.resolve().then(f).then(r => { this.result = r; this.onload?.({ target: this }); this.onloadend?.({ target: this }); }, e => { this.error = e; this.onerror?.(e); }); } }
  class Resposta { constructor(c) { this._c = c; } async arrayBuffer() { const b = this._c instanceof Fluxo ? await this._c._f() : this._c instanceof Arquivo ? this._c._by : new globalThis.TextEncoder().encode(String(this._c)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); } async text() { return new globalThis.TextDecoder().decode(await this.arrayBuffer()); } }
  const Endereco = function (...a) { return new globalThis.URL(...a); }; Endereco.createObjectURL = b => b._url; Endereco.revokeObjectURL = () => {};
  const LIMITE = 64e6;
  class Aperta { _faz(b) { return pede("aperta", [b]); } } class Solta { _faz(b) { return pede("solta", [b, LIMITE]); } }
  const busca = (u, op) => typeof u === "string" && u.startsWith("data:") ? Promise.resolve({ ok: true, status: 200, blob: async () => daURL(u), text: () => daURL(u).text(), arrayBuffer: () => daURL(u).arrayBuffer() }) : globalThis.fetch(u, op);

  /* ---------- fotos e telas de desenho ---------- */
  const bitmap = async b => { const m = medidaDaFoto(b._by) || (casa.medeFoto && await casa.medeFoto(b._url)); if (!m) throw new Error("foto"); return { width: m[0], height: m[1], _foto: b, close() {} }; };
  const anota = x => x?._foto ? { foto: x._foto } : x?._lona ? x._lona() : x?.data && x.width ? { pontos: x.data, w: x.width, h: x.height } : x;
  function fazTela(e) {
    let cmds = [], lar = 300, alt = 150, aviso = 0; const limpa = () => { cmds = []; muda(); };
    Object.defineProperty(e, "width", { get: () => lar, set: v => { lar = v | 0; e.at.width = String(lar); limpa(); } }); Object.defineProperty(e, "height", { get: () => alt, set: v => { alt = v | 0; e.at.height = String(alt); limpa(); } });
    /* tela que está à vista: o desenho pronto vira imagem */
    const muda = () => { if (!e.isConnected) return; clearTimeout(aviso); aviso = setTimeout(async () => { const vez = e._vez = (e._vez || 0) + 1; try { const b = await pinta("image/png"); if (vez === e._vez && e.isConnected) { e._img = b._url; doc.mudou(e, "imagem"); } } catch (x) { void x; } }, 16); };
    const pinta = async (tipo, q) => {
      const [f, src, ...n] = cmds[0] || [];
      if (cmds.length === 1 && f === "drawImage") {
        if (src?.localName === "video") return casa.camera.fotografa(Math.max(lar, alt), q);
        if (src?._foto && casa.reduz && tipo === "image/jpeg" && n.length === 4 && !n[0] && !n[1] && n[2] === lar && n[3] === alt) { const u = await casa.reduz(src._foto._url, lar, alt, q); if (u) return daURL(u); }
      }
      return pede("pinta", [e._lona(), tipo, q]);
    };
    e._lona = () => ({ w: lar, h: alt, cmds: cmds.map(([f, ...a]) => [f, ...a.map(anota)]) }); e._video = () => cmds[0]?.[1]?.localName === "video" ? cmds[0][1] : null;
    const props = {}, ctx = new Proxy({ createImageData: (a, b) => ({ width: a, height: b, data: new Uint8ClampedArray(a * b * 4) }), canvas: e }, { get: (t, k) => k in t ? t[k] : k in props ? props[k] : (...a) => { cmds.push([k, ...a]); muda(); }, set: (t, k, v) => { props[k] = v; cmds.push(["=", k, v]); return true; } });
    e.getContext = t => t === "2d" ? ctx : null; e.toBlob = (f, tipo = "image/png", q) => { pinta(tipo, q).then(f, () => f(null)); };
  }

  /* ---------- criptografia: as contas são as do sistema, feitas na peça escondida; a chave nunca sai de lá ---------- */
  const u8 = x => x instanceof ArrayBuffer ? new Uint8Array(x) : x, buf = async p => { const b = await p; return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
  const subtle = {
    digest: (alg, b) => buf(pede("resumo", [alg, u8(b)])), importKey: (f, b, alg, s, usos) => pede("chaveImporta", [f, u8(b), alg, s, usos]), deriveBits: (alg, k, n) => buf(pede("chaveBits", [alg, k, n])),
    deriveKey: (...a) => pede("chaveDeriva", a), encrypt: (alg, k, b) => buf(pede("cifra", [alg, k, u8(b)])), decrypt: (alg, k, b) => buf(pede("decifra", [alg, k, u8(b)])),
  };

  /* ---------- câmera ---------- */
  const faixa = { stop() { casa.camera.fecha(); }, getCapabilities: () => ({ torch: !!casa.camera.temFlash?.() }), async applyConstraints(c) { casa.camera.flash(!!c?.advanced?.[0]?.torch); } };
  const fluxoCamera = { getTracks: () => [faixa], getVideoTracks: () => [faixa] };
  const tomaVideo = e => { let s = null; Object.defineProperty(e, "srcObject", { get: () => s, set: v => { s = v; doc.mudou(e, "video"); }, configurable: true }); Object.defineProperty(e, "readyState", { get: () => s && casa.camera.ligada() ? 4 : 0, configurable: true }); Object.defineProperty(e, "videoWidth", { get: () => e.readyState ? 1080 : 0, configurable: true }); Object.defineProperty(e, "videoHeight", { get: () => e.readyState ? 1920 : 0, configurable: true }); e.play = () => casa.camera.pronta(); return e; };
  class LeitorDeCodigo {
    static async getSupportedFormats() { return ["ean_13", "ean_8", "upc_a"]; }
    async detect(x) {
      const v = x?._video?.(); if (v) { const q = casa.camera.codigo?.(), m = doc.querySelector("#comida-mira"); if (!q) return []; if (q.x !== undefined && m && q.ha < 1200) { /* fora da moldura, só vale se a pessoa insistir: cada celular conta o lugar do código de um jeito */ const a = m.getBoundingClientRect(), b = v.getBoundingClientRect(), cx = b.x + q.x, cy = b.y + q.y; if (cx < a.x - 8 || cx > a.right + 8 || cy < a.y - 8 || cy > a.bottom + 8) return []; } return [{ rawValue: q.valor }]; }
      return x instanceof Arquivo && casa.leCodigo ? (await casa.leCodigo(x._url)).map(rawValue => ({ rawValue })) : [];
    }
  }

  /* ---------- lugar, tela acesa, copiar e compartilhar ---------- */
  let nv = 0; const vigias = new Map(), lembra = () => w.localStorage.setItem("pote-lugar", "1");
  const geolocation = {
    getCurrentPosition(ok, no, op) { pede("onde", [op]).then(p => { lembra(); ok(p); }, e => no?.({ code: e.code || 2 })); },
    watchPosition(ok, no, op) { const id = ++nv; vigias.set(id, 1); pede("segue", [id, op], q => { if (!vigias.has(id)) return; if (q.p) { lembra(); ok(q.p); } else { if (q.e.code === 1) w.localStorage.removeItem("pote-lugar"); no?.(q.e); } }).catch(() => vigias.has(id) && no?.({ code: 2 })); return id; },
    clearWatch(id) { if (vigias.delete(id)) pede("larga", [id]).catch(() => {}); },
  };
  Object.assign(w.navigator, {
    geolocation, mediaDevices: { async getUserMedia() { await casa.camera.abre(); return fluxoCamera; } }, permissions: { query: async () => ({ state: w.localStorage.getItem("pote-lugar") ? "granted" : "prompt" }) },
    wakeLock: { async request() { casa.acesa?.(true); return { release: async () => casa.acesa?.(false) }; } }, clipboard: { writeText: async t => { if (!casa.copia) throw new Error("sem cópia"); await casa.copia(t); } },
  });
  if (casa.compartilhaTexto) w.navigator.share = d => casa.compartilhaTexto([d.text, d.url].filter(Boolean).join(" "));
  w.escolheArquivo = async e => { const q = await casa.escolheArquivo?.({ tipos: e.at.accept || "", camera: "capture" in e.at }); if (!q || !e.isConnected) return; const a = q.url ? daURL(q.url, q.nome) : new ArquivoNome([q.texto], q.nome, { type: q.tipo }); e._arqs = [a]; for (const t of ["input", "change"]) { const v = new w.Event(t, { bubbles: true }); e.dispatchEvent(v); } e._arqs = null; };
  w.abreLink = a => { const u = a.at.href || ""; if (/^(https?|mailto|tel):/.test(u)) casa.abreLink?.(u); };
  w.BarcodeDetector = LeitorDeCodigo;

  /* ---------- mapa: as regras falam com ele como falavam com a biblioteca; quem desenha é a peça Mapa ---------- */
  class Mapa {
    constructor(o) {
      const { container: el, ...op } = o; this.el = el; this.op = op; this.ev = {}; this.fontes = new Map(); this.centro = op.center; this.zoom = op.zoom; this.fila = [];
      el._ilha = { tipo: "mapa", op, recebe: m => this._ouve(m), liga: f => { this.manda = f; for (const m of this.fila.splice(0)) f(m); } }; doc.mudou(el, "mapa");
      this.touchZoomRotate = { disableRotation() {} }; this.tela = { style: { width: el.clientWidth + "px" }, getContext: () => ({ isContextLost: () => false }) };
    }
    _vai(f, ...a) { const m = { f, a }; if (this.manda) this.manda(m); else this.fila.push(m); }
    _ouve(m) { if (m.ev === "style.load") this.fontes.clear(); if (m.centro) { this.centro = m.centro; this.zoom = m.zoom; } if (m.ev) for (const f of this.ev[m.ev] || []) try { f(); } catch (e) { void e; } }
    on(e, f) { (this.ev[e] ||= []).push(f); return this; }
    addSource(id, d) { const q = { setData: v => this._vai("setData", id, v) }; this.fontes.set(id, q); this._vai("addSource", id, d); } getSource(id) { return this.fontes.get(id); }
    addLayer(c) { this._vai("addLayer", c); } setStyle(s, o) { this.op.style = s; this.fontes.clear(); this._vai("setStyle", s, o); }
    jumpTo(o) { if (o.center) this.centro = o.center; if (o.zoom !== undefined) this.zoom = o.zoom; this._vai("jumpTo", o); } easeTo(o) { if (o.center) this.centro = o.center; if (o.zoom !== undefined) this.zoom = o.zoom; this._vai("easeTo", o); } fitBounds(b, o) { this._vai("fitBounds", b, o); }
    getZoom() { return this.zoom; } getCanvas() { return this.tela; } resize() { this._vai("resize"); } remove() { this.el._ilha = null; doc.mudou(this.el, "mapa"); }
    project(c) { const t = 512 * 2 ** this.zoom, x = p => (p[0] + 180) / 360 * t, y = p => (1 - Math.asinh(Math.tan(p[1] * Math.PI / 180)) / Math.PI) / 2 * t; return { x: x(c) - x(this.centro) + this.el.clientWidth / 2, y: y(c) - y(this.centro) + this.el.clientHeight / 2 }; }
  }
  const carregaScript = e => { let s = ""; Object.defineProperty(e, "src", { get: () => s, set: v => { s = v; setTimeout(() => { if (/maplibre/.test(v) && casa.mapa) { w.maplibregl = { Map: Mapa }; e.onload?.(); } else e.onerror?.(new Error("fora do app")); }, 0); } }); };

  doc.aoCriar = e => { if (e.localName === "canvas") fazTela(e); else if (e.localName === "script") carregaScript(e); };
  /* telas e vídeos que nascem do texto da página: ganham as funções na primeira vez que alguém os procura */
  const acha = doc.querySelector.bind(doc); doc.querySelector = s => { const e = acha(s); if (e && !e._feito) { if (e.localName === "canvas") { e._feito = 1; fazTela(e); } else if (e.localName === "video") { e._feito = 1; tomaVideo(e); } } return e; };

  /* ---------- as contas pesadas do app, na peça escondida ---------- */
  const ia = async (f, a, anda) => { if (!await pede("temIA", [])) await casa.poeIA(); return pede("ia", [f, a], anda); };
  /* a foto vai uma vez só; depois, basta o número dela */
  let nf = 0; const fotos = new WeakMap(), idDe = f => { let n = fotos.get(f); if (n) return { n }; fotos.set(f, n = ++nf); return { n, f }; };
  const apoio = casa.ponte && {
    recibo: (d, tr) => ({ toBlob: f => { pede("recibo", [d, tr]).then(f, () => f(null)); } }), ruas: tr => pede("ruas", [tr]),
    samLoad: p => ia("samLoad", [], p), samEncode: foto => ia("samEncode", [idDe(foto)]), samDecode: (foto, pontos) => ia("samDecode", [idDe(foto), pontos]), clipProbs: (A, p) => ia("clipProbs", [{ foto: A.foto, entrada: A.entrada }], p), lerPlaca: (b, p) => ia("lerPlaca", [b], p), prepararImagem: (i, m, c) => ia("prepararImagem", [i, m, c]),
  };
  const Sinal = globalThis.AbortSignal?.timeout ? globalThis.AbortSignal : { timeout: ms => { const c = new globalThis.AbortController(); setTimeout(() => c.abort(), ms); return c.signal; } };
  return { Blob: Arquivo, File: ArquivoNome, FileReader: Leitor, Response: Resposta, URL: Endereco, CompressionStream: casa.ponte && Aperta, DecompressionStream: casa.ponte && Solta, fetch: busca, createImageBitmap: bitmap, AbortSignal: Sinal, Image: undefined, crypto: { ...casa.sorteio, subtle }, __apoio: apoio };
}
