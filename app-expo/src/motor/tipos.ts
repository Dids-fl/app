/* o que passa de vivo.js (contas) para Tela.tsx (desenho) */
export type Letra = { f: string; n: number; p: number; i: number; t: number; e: number; c?: string; d?: string };
export type Canais = Partial<Record<"m" | "o" | "d" | "y" | "w" | "f" | "s", number[][]>>;
export type An = { id: string; P: number; L: number; antes?: Canais; depois?: Canais };
export type Preso = { u: number; y: number; h: number; H: number; top: number | null; bottom: number | null; min: number; max: number };
export type Acesso = { papel?: string; nome?: string; toca?: number; estado?: object; esconde?: 1; viva?: string };
/* de onde um desenho recebe a peça nova quando só ele mudou (ver cena.js) */
export type Mesa = { assina: (f: () => void) => () => void; pega: () => No };
/* cada tipo de peça usa uma parte dos campos: a lista completa está em cena.js */
 
export type No = { k: string; t: string; f?: No[]; an?: An; ac?: Acesso; [campo: string]: any };
export type Medidor = { versao: number; largura: (f: FonteMedida, s: string) => number; metrica: (f: FonteMedida) => { a: number; d: number; x: number }; faltam?: () => boolean; mede?: (pronto: () => void) => void };
export type FonteMedida = { k: string; fam: string; peso: number; ital: boolean | number; tam: number; tab: boolean | number };
export type Nativo = Record<string, unknown>;
export type Vivo = {
  // a "janela" que as regras do app enxergam: aberta de propósito, são elas que põem funções nela
   
  w: any;
  toque: { inicio: (x: number, y: number, n?: number, embalado?: boolean) => void; move: (x: number, y: number) => void; fim: (x: number, y: number) => void; cancela: () => void };
  assina: (f: () => void) => () => void; cena: () => No | null; dona: () => string | null; pronta: (aba: string) => No | null; aoPreparar: (f: (aba: string) => void) => () => void; prepara: (abas: string[]) => void; montou: () => void; sossego: () => boolean; area: (uid: number) => { _sx: number; _sy: number } | undefined; rolou: (uid: number, x: number, y: number) => void;
  tocaUid: (uid: number) => void; escreve: (uid: number, v: string) => void; valor: (uid: number) => string | undefined; tecla: (uid: number, t: string) => void; focou: (uid: number) => void; saiu: (uid: number) => void; focado: () => number | null; carregou: (uid: number, ok: boolean) => void;
  muda: (n: object) => void; pausa: (v: boolean) => void; abre: (nativo: Nativo) => void; letraNova: () => void;
};
