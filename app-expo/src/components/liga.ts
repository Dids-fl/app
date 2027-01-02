import { Linking, PixelRatio, Platform, Share } from "react-native";
import { requireOptionalNativeModule } from "expo";
import { fazMedidor, type MedidorVivo } from "../motor/medida";
import { fazMaquina, type Maquina } from "../motor/Tela";
import { fazVivo } from "../motor/vivo";
import type { Nativo } from "../motor/tipos";
import { escolheArquivo } from "./arquivos";
import { camera } from "./Camera";
import { dataURL } from "./celular";
import { pedePonte } from "./pedidos";
import { daURL } from "../motor/navegador";
import { fazGuarda, guardaBanco, leBanco, leCache, poeCache } from "./cofre";
import { bytesAoAcaso, idAoAcaso } from "./sorteio";

/* Um Pote só para as cinco abas: as regras do app rodam uma vez, e cada aba desenha a sua parte.
   Quem recebe os recados (trocar de aba, vibrar, compartilhar…) é a aba que está à vista */
export type Recado = Record<string, unknown> & { tipo?: string };
export type Escolha = { rotulo: string; tipo: "lista" | "hora" | "data"; itens: string[]; i: number; valor: string; aoEscolher: (v: { i?: number; valor?: string }) => void };
export type Dono = { recado: (m: Recado) => void; escolhe: (e: Escolha) => void };
export type Ligado = { q: Maquina; med: MedidorVivo; chama: (f: string, ...a: unknown[]) => void; assume: (d: Dono) => () => void };
export type TelaDoCelular = { w: number; h: number; topo: number; pe: number; escuro: boolean; teclado: number; calmo: boolean; contraste: boolean };

const acordada = requireOptionalNativeModule<{ activate?: (t: string) => Promise<unknown>; deactivate?: (t: string) => Promise<unknown> }>("ExpoKeepAwake");
/* a área de copiar do próprio React Native: já vem no app, sem pacote novo */
const copia = async (t: string) => { if (Platform.OS === "web") return navigator.clipboard.writeText(t); (require("react-native/Libraries/Components/Clipboard/Clipboard") as { default: { setString: (t: string) => void } }).default.setString(t); }; // eslint-disable-line @typescript-eslint/no-require-imports

let guarda: ReturnType<typeof fazGuarda> | null = null;
export const cofre = () => guarda ??= fazGuarda();

export function liga(nativo: Nativo, tela: TelaDoCelular, demo: string, recarrega: () => void): Ligado {
  const med = fazMedidor(leCache("letras.json"), s => poeCache("letras.json", s));
  let dono: Dono | null = null; const fila: Recado[] = [];
  /* o pedido de trocar de aba só vale para quem o fez: se a pessoa já tocou em outra, ele a levaria embora */
  const recebe = (m: Recado, de?: string) => { if (m.tipo === "aba" && (!dono || de !== vivo.w.poteNativo.aba)) return; if (dono) dono.recado(m); else fila.push(m); };
   
  const casa: Record<string, any> = {
    busca: demo ? `?demo=${encodeURIComponent(demo)}` : "", guarda: cofre(), leBanco, guardaBanco, recarrega, tela: { ...tela, dpr: PixelRatio.get() }, pixel: PixelRatio.get(),
    pedeQuadro: (f: () => void) => requestAnimationFrame(f),
    rola: (uid: number, x: number, y: number, suave: boolean) => q.areas.get(uid)?.vai(x, y, !!suave),
    foca: (uid: number | null, antes?: number) => { if (uid !== null) q.campos.get(uid)?.focus(); else if (antes !== undefined) q.campos.get(antes)?.blur(); },
    aoSair: () => recebe({ tipo: "sair" }),
    escolhe: (e: any, pronto: () => void) => {
      const rotulo = e.getAttribute("aria-label") || "", poe = (v: string) => { if (v === e.value) return; e.value = v; pronto(); };
      if (e.localName === "select") { const l = e.options as any[]; dono?.escolhe({ rotulo, tipo: "lista", itens: l.map(o => o.textContent.trim()), i: Math.max(0, l.findIndex(o => o.value === e.value)), valor: e.value, aoEscolher: r => poe(l[r.i ?? 0].value) }); }
      else dono?.escolhe({ rotulo, tipo: e.type === "time" ? "hora" : "data", itens: [], i: 0, valor: e.value, aoEscolher: r => poe(r.valor ?? "") });
    },
    ponte: pedePonte, poeIA: () => pedePonte("poeIA", [(require("../nucleo/ia") as { IA: string }).IA]), // eslint-disable-line @typescript-eslint/no-require-imports
    sorteio: Platform.OS === "web" ? { getRandomValues: (a: Uint8Array<ArrayBuffer>) => globalThis.crypto.getRandomValues(a), randomUUID: () => globalThis.crypto.randomUUID() } : { getRandomValues: bytesAoAcaso, randomUUID: idAoAcaso },
    mapa: true, escolheArquivo, copia, abreLink: (u: string) => { Linking.openURL(u).catch(() => {}); }, compartilhaTexto: (message: string) => Share.share({ message }),
    acesa: (v: boolean) => { (v ? acordada?.activate : acordada?.deactivate)?.("pote-percurso")?.catch(() => {}); },
    camera: { ...camera, fotografa: async (lado: number, q?: number) => { const u = await camera.tira(lado, q); if (!u) throw new Error("foto"); return daURL(u); } },
    reduz: Platform.OS === "web" ? undefined : (u: string, w: number, _h: number, q?: number) => dataURL(u, w, q ?? 0.8),
    globais: {
      crypto: Platform.OS === "web" ? globalThis.crypto : { getRandomValues: bytesAoAcaso, randomUUID: idAoAcaso },
      TextEncoder: globalThis.TextEncoder, TextDecoder: globalThis.TextDecoder, URL: globalThis.URL, URLSearchParams: globalThis.URLSearchParams, Blob: globalThis.Blob, File: globalThis.File, Response: globalThis.Response, FileReader: globalThis.FileReader, fetch: globalThis.fetch?.bind(globalThis),
    },
  };
   
  const vivo = fazVivo(casa, med), q = fazMaquina(vivo);
  vivo.w.ReactNativeWebView = { postMessage: (s: string) => { const m = JSON.parse(s) as Recado, de = vivo.w.poteNativo.aba; setTimeout(() => recebe(m, de), 0); } };
  vivo.abre(nativo);
  return {
    q, med,
    chama: (f, ...a) => { const g = vivo.w[f]; if (typeof g === "function") try { g(...a); } catch (e) { console.error("[pote] " + f, e); } },
    assume(d) { dono = d; for (const m of fila.splice(0)) d.recado(m); return () => { if (dono === d) dono = null; }; },
  };
}
