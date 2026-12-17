import { createContext, useContext } from "react";

/* Endereço da página. Por padrão, a versão publicada no GitHub Pages (HTTPS, que a câmera exige).
   Para testar a cópia local, defina EXPO_PUBLIC_POTE_URL, por exemplo http://192.168.0.10:8766/index.html */
export const POTE_URL =
  process.env.EXPO_PUBLIC_POTE_URL || "https://dids-fl.github.io/app/prototipo-pote-em-movimento/index.html";

export const ABAS = [
  { t: "inicio", rota: "index", nome: "Início", sf: "house", sfSel: "house.fill", md: "home" },
  { t: "treino", rota: "treino", nome: "Treino", sf: "dumbbell", sfSel: "dumbbell.fill", md: "fitness_center" },
  { t: "progresso", rota: "progresso", nome: "Progresso", sf: "chart.line.uptrend.xyaxis", sfSel: "chart.line.uptrend.xyaxis", md: "show_chart" },
  { t: "calorias", rota: "calorias", nome: "Calorias", sf: "fork.knife", sfSel: "fork.knife", md: "restaurant" },
  { t: "perfil", rota: "perfil", nome: "Perfil", sf: "person.crop.circle", sfSel: "person.crop.circle.fill", md: "account_circle" },
] as const;
export type Aba = (typeof ABAS)[number]["t"];

/* a página pede para esconder a barra (questionário, sessão de treino) e para trocar de aba */
export type Barra = { barra: boolean; setBarra: (vis: boolean) => void };
export const BarraCtx = createContext<Barra>({ barra: true, setBarra: () => {} });
export const useBarra = () => useContext(BarraCtx);
