import { requireOptionalNativeModule } from "expo";
import { Platform } from "react-native";

/* As roletas de "Sobre você" são as do próprio celular, por cima do lugar que a página reserva.
   No iPhone, a roleta da Apple (SwiftUI). No Android, a rolagem do sistema, com encaixe: o Material 3 não tem roleta.
   Sem o módulo da Apple, a página mostra as dela. */
export const TEM_ROLETAS = Platform.OS === "android" || (Platform.OS === "ios" && !!requireOptionalNativeModule("ExpoUI"));

export type Roleta = { c: string; x: number; y: number; w: number; h: number; i: number; fs: number; nome: string; itens: string[]; vaga: boolean };
export type PropsRoleta = { r: Roleta; escuro: boolean; aoEscolher: (i: number) => void };

const num = (v: unknown, reserva: number) => (typeof v === "number" && Number.isFinite(v) ? v : reserva);

/* A página manda tudo ao desenhar e só o lugar ao rolar: o que não veio continua como estava. */
export function leRoletas(lista: unknown, antes: Roleta[]): Roleta[] {
  if (!Array.isArray(lista)) return antes;
  return lista.slice(0, 8).flatMap((n: Partial<Roleta> | null) => {
    if (!n || typeof n.c !== "string" || !/^[a-z]{1,12}$/.test(n.c)) return [];
    const a = antes.find(r => r.c === n.c);
    const itens = Array.isArray(n.itens) ? n.itens.slice(0, 400).map(String) : a?.itens;
    if (!itens?.length) return [];
    const i = Math.round(num(n.i, a?.i ?? 0));
    return [{
      c: n.c, itens, x: num(n.x, a?.x ?? 0), y: num(n.y, a?.y ?? 0), w: num(n.w, a?.w ?? 0), h: num(n.h, a?.h ?? 0),
      fs: num(n.fs, a?.fs ?? 16), nome: typeof n.nome === "string" ? n.nome : a?.nome ?? "", vaga: typeof n.vaga === "boolean" ? n.vaga : a?.vaga ?? false,
      i: Math.max(0, Math.min(itens.length - 1, i)),
    }];
  });
}
