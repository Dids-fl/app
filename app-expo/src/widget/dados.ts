/* O que a página manda para o widget: os próximos 7 dias, um quadro por dia.
   Sem peso, refeições, limitações nem trajeto: a tela inicial do celular fica à vista de todos. */
export type QuadroWidget = { em: number; valor: string; cheio: number; dia: string; treino: string; detalhe: string; semana: string };

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
export function leQuadros(v: unknown): QuadroWidget[] {
  if (!Array.isArray(v)) return [];
  return v.slice(0, 7).filter(q => q && Number.isFinite(q.em)).map(q => ({
    em: q.em,
    valor: texto(q.valor, 16),
    cheio: Math.min(1, Math.max(0, Number(q.cheio) || 0)),
    dia: texto(q.dia, 20),
    treino: texto(q.treino, 40),
    detalhe: texto(q.detalhe, 40),
    semana: texto(q.semana, 30),
  }));
}
/* conta apagada ou app recém-instalado */
export const VAZIO: QuadroWidget = { em: 0, valor: "Pote", cheio: 0, dia: "", treino: "Abra o app", detalhe: "Seu treino aparece aqui", semana: "" };
