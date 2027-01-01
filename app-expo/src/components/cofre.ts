import { AppState, Platform } from "react-native";
import { Directory, File, Paths } from "expo-file-system";
import { embrulho } from "../motor/navegador";

/* os dados do Pote em arquivos do próprio app. As regras pedem resposta na hora (como no navegador), então tudo fica na memória
   e vai para o disco logo depois: primeiro num arquivo provisório, que só então toma o lugar do bom. Se o celular desligar no meio, vale o anterior */
const WEB = Platform.OS === "web";
const casa = () => { const d = new Directory(Paths.document, "pote"); if (!d.exists) d.create({ intermediates: true }); return d; };
const nome = (k: string) => encodeURIComponent(k) + ".txt";

function escreve(arq: string, texto: string) {
  const d = casa(), novo = new File(d, arq + ".novo"), bom = new File(d, arq);
  novo.create({ overwrite: true });
  novo.writeSync(texto);
  novo.moveSync(bom, { overwrite: true });
}
const apaga = (arq: string) => { for (const a of [arq, arq + ".novo"]) { const f = new File(casa(), a); if (f.exists) f.delete(); } };

export type Guarda = { getItem: (k: string) => string | null; setItem: (k: string, v: string) => void; removeItem: (k: string) => void; vazia: () => boolean; agora: () => void };
export function fazGuarda(): Guarda {
  const m = new Map<string, string>(), sujas = new Set<string>(); let t: ReturnType<typeof setTimeout> | undefined;
  if (WEB) { const l = globalThis.localStorage; for (let i = 0; i < l.length; i++) { const k = l.key(i) as string; m.set(k, l.getItem(k) ?? ""); } }
  else for (const f of casa().list()) if (f instanceof File && f.name.endsWith(".txt")) m.set(decodeURIComponent(f.name.slice(0, -4)), f.textSync());
  const agora = () => {
    clearTimeout(t); t = undefined;
    for (const k of [...sujas]) { const v = m.get(k); if (WEB) { if (v === undefined) globalThis.localStorage.removeItem(k); else globalThis.localStorage.setItem(k, v); } else if (v === undefined) apaga(nome(k)); else escreve(nome(k), v); sujas.delete(k); }
  };
  const suja = (k: string) => { sujas.add(k); t ??= setTimeout(() => { try { agora(); } catch (e) { console.warn("[pote] não deu para guardar", e); t = setTimeout(agora, 2000); } }, 60); };
  AppState.addEventListener("change", e => { if (e !== "active") agora(); });
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => { v = String(v); if (m.get(k) === v) return; m.set(k, v); suja(k); }, removeItem: k => { if (m.delete(k)) suja(k); }, vazia: () => !m.size, agora };
}

/* o banco da Minha academia (fotos dos aparelhos): um arquivo por banco */
export async function leBanco(n: string) {
  if (WEB) return null;
  const f = new File(casa(), "banco-" + nome(n).replace(".txt", ".json")); if (!f.exists) return null;
  const o = embrulho.abre(JSON.parse(await f.text())) as Record<string, { id: string }[]>, r: Record<string, Map<string, unknown>> = {};
  for (const k in o) r[k] = new Map(o[k].map(x => [x.id, x]));
  return r;
}
export async function guardaBanco(n: string, m: Record<string, Map<string, unknown>>) {
  if (WEB) return;
  escreve("banco-" + nome(n).replace(".txt", ".json"), JSON.stringify(await embrulho.fecha(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, [...v.values()]])))));
}

/* contas que não são dados da pessoa (a medida das letras): podem sumir sem prejuízo */
export const leCache = (k: string) => { if (WEB) return null; try { const f = new File(Paths.cache, k); return f.exists ? f.textSync() : null; } catch { return null; } };
export const poeCache = (k: string, v: string) => { if (WEB) return; try { const f = new File(Paths.cache, k); f.create({ overwrite: true }); f.writeSync(v); } catch {} };
