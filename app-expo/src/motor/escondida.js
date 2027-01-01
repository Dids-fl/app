/* global fazEmbrulho, LETRA_RECIBO, RUAS, reciboDesenha */
/* eslint-disable no-unused-vars */
/* roda na peça escondida (Ponte.tsx): só o que o celular não oferece às regras sem um navegador. Não desenha nada na tela.
   gera-nucleo.mjs junta aqui fazEmbrulho, o recibo, as ruas e, à parte, o reconhecimento de aparelhos. `sai` manda a resposta para o app */
function escondida(sai, IA) {
  const { fecha, abre, b64 } = fazEmbrulho(Blob), chaves = new Map(), vigias = new Map(); let nC = 0, ia = null, obra = null, nO = 0; const obras = new Map(), G = globalThis, su = () => G.crypto.subtle;
  const guardaChave = k => { chaves.set(++nC, k); return { $k: nC }; }, chave = k => chaves.get(k.$k);
  const fluxo = async (b, t) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(t)).arrayBuffer());
  const lugar = p => ({ coords: { latitude: p.coords.latitude, longitude: p.coords.longitude, accuracy: p.coords.accuracy, altitude: p.coords.altitude, speed: p.coords.speed, heading: p.coords.heading }, timestamp: p.timestamp });
  const emJpeg = (c, tipo, q) => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("imagem")), tipo, q));
  async function tela({ w, h, cmds }) {   // repete os traços anotados pelo app
    const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
    for (const [f, ...a] of cmds) {
      if (f === "=") { g[a[0]] = a[1]; continue; }
      const q = []; for (const x of a) q.push(x?.foto ? await createImageBitmap(x.foto) : x?.cmds ? await tela(x) : x?.pontos ? new ImageData(new Uint8ClampedArray(x.pontos), x.w, x.h) : x);
      g[f](...q);
    }
    return c;
  }
  const poeLetra = async () => { if (!document.fonts?.load) return; if (!G.__letraRecibo) { G.__letraRecibo = 1; const e = document.createElement("style"); e.textContent = LETRA_RECIBO; document.head.appendChild(e); } await Promise.race([document.fonts.load('800 30px "Barlow Condensed"'), new Promise(ok => setTimeout(ok, 1500))]); };
  const ops = {
    resumo: ([alg, b]) => su().digest(alg, b), chaveImporta: async ([f, b, alg, sai, usos]) => guardaChave(await su().importKey(f, b, alg, sai, usos)),
    chaveBits: ([alg, k, n]) => su().deriveBits(alg, chave(k), n), chaveDeriva: async ([alg, k, para, s, usos]) => guardaChave(await su().deriveKey(alg, chave(k), para, s, usos)),
    cifra: ([alg, k, b]) => su().encrypt(alg, chave(k), b), decifra: ([alg, k, b]) => su().decrypt(alg, chave(k), b),
    aperta: ([b]) => fluxo(b, new CompressionStream("gzip")),
    /* para de abrir quando passa do limite: um link curto pode esconder um texto enorme */
    async solta([b, max]) { const r = new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(), p = []; let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > max) { r.cancel().catch(() => {}); throw new Error("grande"); } p.push(value); } const t = new Uint8Array(n); let i = 0; for (const x of p) { t.set(x, i); i += x.length; } return t; },
    onde: ([op]) => new Promise((ok, no) => navigator.geolocation.getCurrentPosition(p => ok(lugar(p)), e => no(Object.assign(new Error("lugar"), { code: e.code })), op)),
    segue: ([id, op], anda) => { vigias.set(id, navigator.geolocation.watchPosition(p => anda({ p: lugar(p) }), e => anda({ e: { code: e.code } }), op)); },
    larga: ([id]) => { navigator.geolocation.clearWatch(vigias.get(id)); vigias.delete(id); },
    pinta: async ([t, tipo, q]) => emJpeg(await tela(t), tipo, q),
    async recibo([d, tr]) { await poeLetra(); return emJpeg(reciboDesenha(d, tr), "image/png"); },
    ruas: ([tr]) => new Promise((ok, no) => {
      if (!obra) { obra = new Worker(URL.createObjectURL(new Blob([RUAS], { type: "text/javascript" }))); obra.onmessage = ({ data }) => { const q = obras.get(data.n); obras.delete(data.n); if (q && data.r) q.ok(data.r); else q?.no(new Error("ruas")); }; obra.onerror = () => { obra = null; for (const q of obras.values()) q.no(new Error("ruas")); obras.clear(); }; }
      obras.set(++nO, { ok, no }); obra.postMessage({ n: nO, tr });
    }),
    temIA: () => !!ia, poeIA: ([codigo]) => { ia ||= new Function(codigo)(); },
    async ia([f, a], anda) { if (!ia && IA) ia = IA(); return ia[f](a, anda); },
    /* os dados que a versão antiga (página dentro do app) deixou guardados neste endereço */
    async guardados() {
      const local = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); local[k] = localStorage.getItem(k); }
      const nomes = indexedDB.databases ? (await indexedDB.databases()).map(d => d.name).filter(n => /^pote-academia/.test(n)) : ["pote-academia"], bancos = {};
      for (const n of nomes) { const db = await new Promise((ok, no) => { const r = indexedDB.open(n); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); bancos[n] = {};
        for (const l of db.objectStoreNames) bancos[n][l] = await new Promise((ok, no) => { const r = db.transaction(l).objectStore(l).getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); db.close(); }
      return { local, bancos };
    },
  };
  void b64;
  return async ({ n, op, a }) => {
    try { const v = await ops[op](abre(a), p => sai({ n, anda: p })); sai({ n, v: await fecha(v) }); }
    catch (e) { sai({ n, erro: String(e?.message || e), code: e?.code }); }
  };
}
