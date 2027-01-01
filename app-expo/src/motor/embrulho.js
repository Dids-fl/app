/* leva bytes e arquivos por texto, de ida e de volta. O mesmo código roda no app e na peça escondida (gera-nucleo.mjs o copia para lá) */
export function fazEmbrulho(Arquivo) {
  const L = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", V = new Uint8Array(128); for (let i = 0; i < 64; i++) V[L.charCodeAt(i)] = i;
  const b64 = b => { const p = []; let t = ""; for (let i = 0; i < b.length; i += 3) { const n = b[i] << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0); t += L[n >> 18] + L[n >> 12 & 63] + (i + 1 < b.length ? L[n >> 6 & 63] : "=") + (i + 2 < b.length ? L[n & 63] : "="); if (t.length > 8000) { p.push(t); t = ""; } } p.push(t); return p.join(""); };
  const deB64 = s => { let n = s.length; while (n && s[n - 1] === "=") n--; const r = new Uint8Array(n * 3 >> 2); for (let i = 0, j = 0; i < n; i += 4) { const q = V[s.charCodeAt(i)] << 18 | V[s.charCodeAt(i + 1)] << 12 | (i + 2 < n ? V[s.charCodeAt(i + 2)] << 6 : 0) | (i + 3 < n ? V[s.charCodeAt(i + 3)] : 0); r[j++] = q >> 16; if (j < r.length) r[j++] = q >> 8 & 255; if (j < r.length) r[j++] = q & 255; } return r; };
  async function fecha(v) {
    if (v === null || typeof v !== "object") return v;
    if (v instanceof ArrayBuffer) v = new Uint8Array(v);
    if (ArrayBuffer.isView(v)) return { $b: b64(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)) };
    if (v instanceof Arquivo) return { $a: v._b64 || b64(new Uint8Array(await v.arrayBuffer())), type: v.type };
    if (Array.isArray(v)) return Promise.all(v.map(fecha));
    const r = {}; for (const k of Object.keys(v)) { const x = await fecha(v[k]); if (x !== undefined && typeof x !== "function") r[k] = x; } return r;
  }
  function abre(v) {
    if (v === null || typeof v !== "object") return v;
    if (typeof v.$b === "string") return deB64(v.$b);
    if (typeof v.$a === "string") { const a = new Arquivo([deB64(v.$a)], { type: v.type }); return a; }
    if (Array.isArray(v)) return v.map(abre);
    const r = {}; for (const k of Object.keys(v)) r[k] = abre(v[k]); return r;
  }
  return { b64, deB64, fecha, abre };
}
