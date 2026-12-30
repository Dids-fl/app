// Gera docs/catalogo-de-exercicios.csv a partir da base (abre no Excel e no Google Planilhas).
// Rode depois de mudar exercicios.js, exercicios-textos.js, exercicios-variacoes.js ou exercicios-modalidades.js: node catalogo.mjs   (com --confere, só avisa se falta rodar)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
globalThis.window = {};
const le = f => readFileSync(new URL(f, import.meta.url), "utf8");
for (const f of ["exercicios.js", "exercicios-textos.js", "exercicios-variacoes.js", "exercicios-modalidades.js"]) (0, eval)(le(f));
// animações que o app já tem (CORPO, em js/exercicio.js): leg press 45° e puxada
const ANIM = new Set(["legpress", "puxada"]), temAnim = id => ANIM.has(id);
const cel = v => /[;"\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
const linhas = [["id", "nome", "modalidade", "músculo principal", "músculos secundários", "equipamento", "nível", "anotação", "1. posição", "2. movimento", "3. cuidado", "outros nomes", "perigoso", "variação de", "animação"]]
  .concat(window.POTE_EX.lista.map(e => [e.id, e.nome, e.tipoNome, e.grupoNome, e.secundariosNomes.join(", "), e.equipNome, e.nivel, window.POTE_EX.REGS[e.registro].nome, ...e.passos, e.outros || "", e.perigo || "", e.variacao || "", temAnim(e.id) ? "feita" : "falta"]));
const novo = "\ufeff" + linhas.map(l => l.map(cel).join(";")).join("\n") + "\n", arq = new URL("../docs/catalogo-de-exercicios.csv", import.meta.url);
const antes = existsSync(arq) ? readFileSync(arq, "utf8").replaceAll("\r\n", "\n") : "";
if (process.argv.includes("--confere")) { if (antes !== novo) { console.error("Rode: node catalogo.mjs"); process.exit(1); } }
else if (antes !== novo) writeFileSync(arq, novo);
