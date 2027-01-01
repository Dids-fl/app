import { createContext, useContext } from "react";

/* Endereço da página. Por padrão, a versão publicada no GitHub Pages (HTTPS, que a câmera exige).
   Para testar a cópia local, defina EXPO_PUBLIC_POTE_URL, por exemplo http://192.168.0.10:8766/index.html */
export const POTE_URL =
  process.env.EXPO_PUBLIC_POTE_URL || "https://dids-fl.github.io/app/prototipo-pote-em-movimento/index.html";

/* No app das lojas, a página vem dentro do app: abre sem internet e só muda com uma versão nova.
   Enquanto se desenvolve, vale a publicada. Para testar a embutida no Expo Go: EXPO_PUBLIC_POTE_EMBUTIDA=sim */
export const EMBUTIDA = !process.env.EXPO_PUBLIC_POTE_URL && (!__DEV__ || process.env.EXPO_PUBLIC_POTE_EMBUTIDA === "sim");
const ORIGEM = /^https?:\/\/[^/?#]+/i.exec(POTE_URL)?.[0].toLowerCase() ?? "";
/* só o endereço do Pote abre dentro do app e só ele fala com o celular */
export const doPote = (url?: string) => !!ORIGEM && /^https?:\/\/[^/?#]+/i.exec(url ?? "")?.[0].toLowerCase() === ORIGEM;
/* Androids antigos não informam a origem da página embutida. A navegação já é travada no Pote */
export const mensagemDoPote = (url?: string) => doPote(url) || (EMBUTIDA && /^(about:blank|data:|$)/i.test(url ?? ""));

/* Dados simulados (3 anos), só para teste. __DEV__ é falso no app publicado: lá este valor é sempre "" e a página recusa o modo.
   Para abrir o Expo Go na conta de verdade, defina EXPO_PUBLIC_POTE_DEMO=nao */
export const DEV = __DEV__;
/* telas nativas (src/motor) no lugar da página embutida */
export const NATIVO = process.env.EXPO_PUBLIC_POTE_NATIVO === "sim";
export const DEMO_INICIAL = !DEV || process.env.EXPO_PUBLIC_POTE_DEMO === "nao" ? "" : process.env.EXPO_PUBLIC_POTE_DEMO === "exemplo" ? "exemplo" : "anos";
export const urlDo = (demo: string) => (DEV && demo ? `${POTE_URL}${POTE_URL.includes("?") ? "&" : "?"}demo=${encodeURIComponent(demo)}` : POTE_URL);

export const ABAS = [
  { t: "inicio", rota: "index", nome: "Início", sf: "house", sfSel: "house.fill", md: "home" },
  { t: "treino", rota: "treino", nome: "Treino", sf: "dumbbell", sfSel: "dumbbell.fill", md: "fitness_center" },
  { t: "amigos", rota: "amigos", nome: "Amigos", sf: "person.2", sfSel: "person.2.fill", md: "group" },
  { t: "calorias", rota: "calorias", nome: "Calorias", sf: "fork.knife", sfSel: "fork.knife", md: "restaurant" },
  { t: "perfil", rota: "perfil", nome: "Perfil", sf: "person.crop.circle", sfSel: "person.crop.circle.fill", md: "account_circle" },
] as const;
export type Aba = (typeof ABAS)[number]["t"];

/* a página pede para esconder a barra (questionário, sessão de treino) e para trocar de aba */
export type Barra = { barra: boolean; setBarra: (vis: boolean) => void; demo: string; setDemo: (modo: string) => void; temaEscuro: boolean | null; setTemaEscuro: (escuro: boolean) => void };
export const BarraCtx = createContext<Barra>({ barra: false, setBarra: () => {}, demo: "", setDemo: () => {}, temaEscuro: null, setTemaEscuro: () => {} });
export const useBarra = () => useContext(BarraCtx);
