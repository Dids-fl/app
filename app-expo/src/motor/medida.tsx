/* quanto cada palavra ocupa, na letra de verdade do aparelho. As palavras novas de uma tela são medidas de uma vez, num texto escondido,
   e ficam guardadas para as próximas aberturas */
import { useState, useSyncExternalStore } from "react";
import { Platform, Text, View } from "react-native";
import { estiloLetra } from "./Tela";
import type { FonteMedida, Medidor } from "./tipos";

type Ficha = { f: FonteMedida; m: Map<string, number>; met?: { a: number; d: number; x: number }; faltam: Set<string> };
const LOTE = 120; // linhas por texto escondido: mais que isso, a folha fica alta demais
const estilo = (f: FonteMedida) => estiloLetra({ f: f.fam, n: f.tam, p: f.peso, i: f.ital ? 1 : 0, t: f.tab ? 1 : 0, e: 0 });
const NUMERO = /^[\d.,:%+\-−/]+$/;

export type MedidorVivo = Medidor & { assina: (f: () => void) => () => void; pedidos: () => Pedido[]; chegou: (p: Pedido, l: { width: number; ascender: number; descender: number; xHeight: number }[]) => void };
type Pedido = { id: string; f: FonteMedida; l: string[] };

const NADA: Pedido[] = [];
function noNavegador(): MedidorVivo {
  const c = (globalThis as unknown as { document: { createElement: (t: string) => { getContext: (t: string) => { font: string; letterSpacing: string; fontVariantCaps: string; measureText: (s: string) => { width: number; fontBoundingBoxAscent: number; fontBoundingBoxDescent: number; actualBoundingBoxAscent: number } } } } }).document.createElement("canvas").getContext("2d");
  const poe = (f: FonteMedida) => { const e = estilo(f); c.font = `${f.ital ? "italic " : ""}${f.peso} ${f.tam}px ${e.fontFamily}`; };
  const g = new Map<string, number>(), mt = new Map<string, { a: number; d: number; x: number }>();
  return {
    versao: 0, assina: () => () => {}, pedidos: () => NADA, chegou: () => {},
    largura(f, s) { const k = f.k + s; let v = g.get(k); if (v === undefined) { poe(f); if (f.tab) { const z = c.measureText("0").width; v = 0; for (const p of s.split(/(\d)/)) v += /^\d$/.test(p) ? z : c.measureText(p).width; } else v = c.measureText(s).width; g.set(k, v); } return v; },
    metrica(f) { let m = mt.get(f.k); if (!m) { poe(f); const q = c.measureText("x"); mt.set(f.k, m = { a: Math.round(q.fontBoundingBoxAscent), d: Math.round(q.fontBoundingBoxDescent), x: q.actualBoundingBoxAscent }); } return m; },
  };
}

export function fazMedidor(guardado?: string | null, guarda?: (s: string) => void): MedidorVivo {
  if (Platform.OS === "web") return noNavegador();
  const fichas = new Map<string, Ficha>(); let pedidos: Pedido[] = [], pronto: (() => void) | null = null, n = 0, salva: ReturnType<typeof setTimeout> | undefined; const ouvintes = new Set<() => void>();
  try { const g = JSON.parse(guardado || "{}"); for (const k in g) fichas.set(k, { f: g[k].f, met: g[k].met, m: new Map(Object.entries(g[k].m as Record<string, number>)), faltam: new Set() }); } catch {}
  const ficha = (f: FonteMedida) => { let q = fichas.get(f.k); if (!q) fichas.set(f.k, q = { f, m: new Map(), faltam: new Set(["x", "x x", ..."0123456789.,:%+-−/"]) }); return q; };
  const avisa = () => { for (const f of ouvintes) f(); };
  const med: MedidorVivo = {
    versao: 0,
    largura(f, s) {
      const q = ficha(f); let t = 0; const sp = (q.m.get("x x") ?? f.tam * 1.25) - 2 * (q.m.get("x") ?? f.tam * 0.5);
      for (const p of s.split(/( +)/)) { if (!p) continue; if (p[0] === " ") { t += sp * p.length; continue; }
        let v = q.m.get(p); if (v === undefined && NUMERO.test(p)) { v = 0; for (const c of p) v += q.m.get(c) ?? f.tam * 0.58; } // cronômetro e contagem mudam sempre: soma dos algarismos
        if (v === undefined) { q.faltam.add(p); v = p.length * f.tam * 0.54; } t += v; }
      return t;
    },
    metrica(f) { const q = ficha(f); return q.met ?? { a: Math.round(f.tam * 0.95), d: Math.round(f.tam * 0.24), x: f.tam * 0.52 }; },
    faltam() { for (const q of fichas.values()) if (q.faltam.size) return true; return false; },
    mede(fim) {
      pronto = fim; let novo = false;
      for (const q of fichas.values()) if (q.faltam.size) { const l = [...q.faltam]; q.faltam.clear(); for (const p of l) q.m.set(p, p.length * q.f.tam * 0.54); for (let i = 0; i < l.length; i += LOTE) pedidos = [...pedidos, { id: "m" + ++n, f: q.f, l: l.slice(i, i + LOTE) }]; novo = true; }
      if (novo) avisa();
    },
    assina: f => { ouvintes.add(f); return () => { ouvintes.delete(f); }; }, pedidos: () => pedidos,
    chegou(p, l) {
      if (!pedidos.includes(p)) return; const q = ficha(p.f); p.l.forEach((s, i) => { if (l[i]) q.m.set(s, l[i].width); }); if (l[0] && !q.met) q.met = { a: Math.round(l[0].ascender), d: Math.round(Math.abs(l[0].descender)), x: l[0].xHeight || p.f.tam * 0.52 };
      pedidos = pedidos.filter(x => x !== p); avisa(); if (pedidos.length) return; med.versao++; const f = pronto; pronto = null; f?.();
      clearTimeout(salva); salva = setTimeout(() => guarda?.(JSON.stringify(Object.fromEntries([...fichas].map(([k, v]) => [k, { f: v.f, met: v.met, m: Object.fromEntries(v.m) }])))), 1500);
    },
  };
  return med;
}
/* os textos escondidos */
export function Regua({ med }: { med: MedidorVivo }) {
  const l = useSyncExternalStore(med.assina, med.pedidos, med.pedidos), [larga] = useState({ position: "absolute", left: 0, top: 0, width: 4000, opacity: 0 } as const);
  if (!l.length) return null;
  return <View style={larga} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{l.map(p => <Text key={p.id} allowFontScaling={false} style={[estilo(p.f), { position: "absolute", left: 0, top: 0, width: 4000 }]} onTextLayout={e => med.chegou(p, e.nativeEvent.lines)}>{p.l.join("\n")}</Text>)}</View>;
}
