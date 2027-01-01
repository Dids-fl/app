/* pedidos para a peça escondida (Ponte.tsx): criptografia das cópias, GPS, recibo, ruas do mapa e reconhecimento de aparelhos.
   Ela só nasce no primeiro pedido, e quem nunca usa nada disso nunca a tem na memória */
type Espera = { ok: (v: unknown) => void; no: (e: unknown) => void; anda?: (p: unknown) => void; texto: string };
type Resposta = { n?: number; v?: unknown; anda?: unknown; erro?: string; code?: number; pronta?: number };
const espera = new Map<number, Espera>(), ouvintes = new Set<() => void>();
let n = 0, querem = false, manda: ((texto: string) => void) | null = null;

export const assinaPonte = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f); }; };
export const querPonte = () => querem;
export function pedePonte(op: string, a: unknown, anda?: (p: unknown) => void): Promise<unknown> {
  return new Promise((ok, no) => {
    const id = ++n, texto = JSON.stringify({ n: id, op, a });
    espera.set(id, { ok, no, anda, texto });
    if (manda) manda(texto); else if (!querem) { querem = true; for (const f of ouvintes) f(); }
  });
}
/* o acompanhamento do GPS continua mandando posições depois da primeira resposta */
const segue = new Map<number, (p: unknown) => void>();
export function chegouDaPonte(r: Resposta) {
  if (!r.n) return; const q = espera.get(r.n);
  if (r.anda !== undefined) { (q?.anda ?? segue.get(r.n))?.(r.anda); return; }
  if (!q) return; espera.delete(r.n); if (q.anda) segue.set(r.n, q.anda);
  if (r.erro) q.no(Object.assign(new Error(r.erro), { code: r.code })); else q.ok(r.v);
}
/* `f` leva o texto para lá; sem `f`, ela caiu: o que estava no meio falha, e o próximo pedido a acorda de novo */
export function ligaPonte(f: ((texto: string) => void) | null) {
  manda = f;
  if (f) { for (const q of espera.values()) f(q.texto); return; }
  for (const q of espera.values()) q.no(new Error("peça escondida reiniciou")); espera.clear(); segue.clear();
}
