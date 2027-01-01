const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const brl = v => "R$ " + v.toFixed(2).replace(".", ",");
const kgf = v => String(v).replace(".", ",");
const km2 = m => (m / 1000).toFixed(2).replace(".", ",");
const mmss = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
/* no app publicado nas lojas (o app nativo avisa com loja: true) não há demonstração, ferramentas de teste nem botões que ainda não funcionam */
const LOJA = window.poteNativo?.loja === true;
/* cada loja só aceita o próprio nome nos textos; no navegador valem as duas */
const LOJA_NOME = { ios: "App Store", android: "Google Play" }[window.poteNativo?.sistema] || "App Store ou Google Play";
const qs = new URLSearchParams(LOJA ? "" : location.search), temaFixo = qs.get("tema");
const modoDemo = ["exemplo", "cadastro"].concat(window.POTE_SIM ? "anos" : []).includes(qs.get("demo")) ? qs.get("demo") : "";
const simAnos = modoDemo === "anos";
document.body.classList.toggle("moldura-demo", self === top && (!!modoDemo || qs.has("lado")));
const chaveNoModo = nome => modoDemo ? nome + "-demo-" + modoDemo : nome;
const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/* base de exercícios (para os exercícios possíveis em cada equipamento da Minha Academia) */
const BASE = window.POTE_EX || { lista: [], REGS: {} }, EX = {};
BASE.lista.forEach(x => { EX[x.id] = x; });
/* a base escreve Cada Palavra Com Maiúscula; o app mostra só a primeira, menos nomes próprios e siglas */
const NOME_PROPRIO = /^\(?(Arnold|Scott|Zottman|Zercher|Pendlay|Meadows|Svend|Copenhague|Bayesian|Smith|Landmine|Bosu|Graviton|Pilates|T-Bar|Kroc|Helms|Tate|Kaz|Lu|Reformer|Cadillac|Bradford|Jefferson|Yates|Pallof|Tabata|Spoto|Larsen|Fartlek|Powell|Kang|Viking|McGill|Janda|Conan|Tyson|Marichi|SkiErg|Magá|Tai|Chi:?|Qi|Gong:?|Ped-o-Pull)\b/;
const frase = n => n.split(" ").map((w, i) => i === 0 || NOME_PROPRIO.test(w) || /^\(?[A-Z0-9][A-Z0-9-]+\)?[,:]?$/.test(w) || /^\(?[TYLZVIWX]\)?$/.test(w) ? w : w.toLowerCase()).join(" ");
const exName = id => frase(exNomeBase(id));
const exNomeBase = id => {
  const e = EX[id]; if (!e) return id;
  const eq = e.equipNome || "", n = norm(e.nome);
  if (!eq || e.equip === "pc" || eq.split("/").some(p => n.includes(norm(p).replace("halteres", "halter"))) || (e.equip === "mq" && /maquina|graviton|leg press|cadeira|mesa|voador|banco romano|capitao/.test(n))) return e.nome;
  return e.nome.endsWith(")") ? `${e.nome.slice(0, -1)}, ${eq.toLowerCase()})` : `${e.nome} (${eq})`;
};

/* ---------- dados fixos, com as regras do protótipo atual ----------
   conta própria: o calendário é o do aparelho. Conta de exemplo, demonstração e ?hoje=0..6: dia fixo, sábado 14/11/2026 (ou de segunda 09/11 a domingo 15/11).
   A semana vai de segunda a domingo e entra no mês em que termina; o mês fecha no último domingo */
/* ?hoje=0..6 muda o dia da semana do cenário (segunda 09/11 a domingo 15/11), para testar cadastros em qualquer dia */
const DIA_CEN = (h => Number.isInteger(h) && h >= 0 && h <= 6 ? h : 5)(qs.get("hoje") === null ? NaN : Number(qs.get("hoje")));
const DIA_FORCADO = /^[0-6]$/.test(qs.get("hoje") || "");
const dd = n => String(n).padStart(2, "0");
const ISO_CENARIO = `2026-11-${dd(9 + DIA_CEN)}`;
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const cap = x => x[0].toUpperCase() + x.slice(1);
const diaReal = (d = new Date()) => `${d.getFullYear()}-${dd(d.getMonth() + 1)}-${dd(d.getDate())}`;
/* contas com datas ISO (aaaa-mm-dd) em UTC, para o horário de verão não mexer no dia */
const isoMais = (iso, n) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diaSem = iso => (new Date(iso + "T00:00:00Z").getUTCDay() + 6) % 7;
/* o domingo de cada dia é pedido milhares de vezes por tela (todos os treinos, em cada conta): fica guardado */
const domGuarda = new Map();
const domDe = iso => { let d = domGuarda.get(iso); if (d === undefined) { d = isoMais(iso, 6 - diaSem(iso)); if (domGuarda.size > 5000) domGuarda.clear(); domGuarda.set(iso, d); } return d; };
const mesMais = (iso, n) => { const [a, m, d] = iso.split("-").map(Number), f = new Date(Date.UTC(a, m + n, 0)); return `${f.getUTCFullYear()}-${dd(f.getUTCMonth() + 1)}-${dd(Math.min(d, f.getUTCDate()))}`; };
const dataBr = iso => iso.split("-").reverse().join("/"), dataCurta = iso => dataBr(iso).slice(0, 5);
/* data como se fala: "21 de dezembro"; o ano só aparece quando não é o de hoje */
const MESES_L = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dataLonga = iso => `${+iso.slice(8, 10) === 1 ? "1º" : +iso.slice(8, 10)} de ${MESES_L[iso.slice(5, 7) - 1]}${iso.slice(0, 4) === DATA_TREINO_ISO.slice(0, 4) ? "" : ` de ${iso.slice(0, 4)}`}`;
/* data curta para a tela: "15 nov". Aceita a chave dos dados ("15/11") ou o dia ISO; o espaço não quebra */
const diaMes = d => { const [a, b] = d.includes("-") ? [d.slice(8, 10), d.slice(5, 7)] : d.split("/"); return `${+a}\u00a0${MESES[b - 1].slice(0, 3)}`; };
const domingosDe = mes => { let d = domDe(mes + "-01"), n = 0, ult = d; while (d.slice(0, 7) === mes) { ult = d; n++; d = isoMais(d, 7); } return [n, ult]; };
/* hoje no app: dia da semana (0 = segunda), datas da semana, semanas do mês e nomes dos meses */
let HOJE_D, DATA_CENARIO, DATA_TREINO_ISO, DIA_ANO, SEGUNDA, DOMINGO, MES_ISO, MES_CENARIO, SEMS, SEMS_DEZ, FECHA, FECHA_L, DIAS_ENTRADA, MES_N, MES_P, MES_D;
function poeCalendario(iso) {
  if (iso === DATA_TREINO_ISO) return;
  DATA_TREINO_ISO = iso; DATA_CENARIO = dataBr(iso); HOJE_D = diaSem(iso); DIAS_ENTRADA = 7 - HOJE_D;
  DIA_ANO = Math.round((Date.parse(iso) - Date.parse("2025-12-31")) / 86400000);   // segue contando depois de 2026, para o gráfico não voltar
  DOMINGO = domDe(iso); SEGUNDA = isoMais(DOMINGO, -6); MES_ISO = DOMINGO.slice(0, 7); MES_CENARIO = MES_ISO.split("-").reverse().join("/");
  const ultimo = domingosDe(MES_ISO); SEMS = ultimo[0]; FECHA = dataCurta(ultimo[1]); FECHA_L = dataLonga(ultimo[1]);
  SEMS_DEZ = domingosDe(mesMais(MES_ISO + "-01", 1).slice(0, 7))[0];
  const m = +MES_ISO.slice(5) - 1; MES_N = MESES[m]; MES_P = MESES[(m + 1) % 12]; MES_D = MESES[(m + 2) % 12];
}
poeCalendario(ISO_CENARIO);
/* fim do teste grátis: 7 dias depois do cadastro */
const fimTesteIso = () => S.testeAte === null || calFixo() ? isoMais(DATA_TREINO_ISO, 7) : diaReal(new Date(S.testeAte)), fimTeste = () => dataLonga(fimTesteIso());
/* o pote só enche depois do teste, e cada semana entra no mês do domingo dela: o teste pode acabar já no mês seguinte */
const mesDoTeste = () => domDe(fimTesteIso()).slice(0, 7), semsDoTeste = () => domingosDe(mesDoTeste())[0];
/* próxima renovação: conta um mês a partir da 1ª cobrança, no fim do teste; a conta de exemplo já pagava antes */
const renovaIso = () => {
  const base = S.pagoDe || (S.testeAte === null ? DATA_TREINO_ISO : fimTesteIso());
  let n = 1; while (mesMais(base, n) <= DATA_TREINO_ISO) n++;
  return mesMais(base, n);
};
const renova = () => dataLonga(S.cancel && S.cancelAte ? S.cancelAte : renovaIso());
/* quem cancelou continua usando o app depois do fim do acesso pago, mas o pote para de encher até reativar */
const semAcesso = () => !!S.ob && !!S.cancel && !!S.cancelAte && S.cancelAte <= DATA_TREINO_ISO && !emTeste();
const acessoTx = () => semAcesso() ? `O acesso terminou em ${renova()}.` : `O acesso continua até ${renova()}.`;
const ONGS = {
  patas: { nome: "Patas Felizes", para: "para a Patas Felizes", causa: "Causa animal", faz: "Resgata, trata e encaminha para adoção cães e gatos abandonados." },
  prato: { nome: "Prato Cheio", para: "para o Prato Cheio", causa: "Combate à fome", faz: "Distribui refeições e cestas básicas para famílias em situação de fome." },
  mar: { nome: "Mar Limpo", para: "para o Mar Limpo", causa: "Oceanos", faz: "Organiza mutirões de limpeza de praias e recolhe plástico do mar." },
  livro: { nome: "Livro Aberto", para: "para o Livro Aberto", causa: "Educação", faz: "Monta bibliotecas e oferece reforço escolar em bairros sem acesso." }
};
/* fica aqui porque o relógio de desenhar.js pode rodar antes de inicio.js chegar */
const campoDeTexto = el => el && el.matches && el.matches("input:not([type=radio]):not([type=checkbox]):not([type=range]),textarea");
const PLANOS = {
  solidario: { nome: "Solidário", m: 39, pote: 20, prot: 2 },
  pro: { nome: "Pro", m: 29, pote: 10, prot: 1 },
  basico: { nome: "Básico", m: 23, pote: 5, prot: 0 }
};
/* a lista dos planos: [recurso, primeiro plano que o traz], com 1 = Básico, 2 = Pro e 3 = Solidário.
   O texto é o mesmo nos três planos: só o ✓ e o ✕ mudam. O que o Básico traz em menor quantidade está no glossário */
const BENEF = [
  ["As 9 atividades", 1],
  ["Certificado da doação", 1],
  ["Todos os treinos prontos", 2],
  ["Treinos seus sem limite", 2],
  ["Progressão de carga", 2],
  ["3 fotos ou rótulos por dia", 2],
  ["2 turmas de amigos", 2],
  ["Proteção de sequência", 2],
  ["Proteção extra todo mês", 3],
  ["Selo Solidário", 3]
];
/* compromisso de novembro na conta de exemplo: 6 de academia + 6 de corrida / caminhada por semana, mais 6 de cada outra atividade (S.mods) */
const META_EXEMPLO = { g: 6, r: 6 };
/* o que cada termo dos planos quer dizer, a um toque */
const GLOSSARIO = {
  "Treinos prontos": "Fichas e treinos montados pelo app, prontos para começar. O Básico traz os de iniciante; o Pro e o Solidário, todos.",
  "Montar o meu": "Criar os seus próprios treinos, escolhendo exercícios ou etapas. Até 3 no Básico, sem limite no Pro e no Solidário.",
  "Progressão de carga": "Quando você bate a meta de repetições, o app sugere a próxima carga. Mostra também o gráfico de cada exercício e a estimativa do máximo para 1 repetição.",
  "Foto do prato": "Fotografe o prato inteiro: uma IA lista os alimentos, as porções e estima as calorias. É uma estimativa e pode errar. Fotografar um rótulo gasta o mesmo limite: 1 por dia no Básico e 3 no Pro e no Solidário.",
  "Turmas de amigos": "Grupos de até 4 pessoas que disputam a semana na aba Amigos. Você participa de 1 no Básico e de 2 no Pro e no Solidário.",
  "Proteção de sequência": "Se uma semana não fechar a meta, a proteção cobre essa semana e a sequência não zera. É 1 por mês no Pro e 2 no Solidário; o Básico não tem.",
  "Certificado": "Um comprovante mensal do valor que os seus treinos somaram na doação da Pote. Traz o valor e a ONG.",
  "Selo Solidário": "Uma marca extra no certificado de quem assina o Solidário.",
  "Pote, times e liga": "Pote: quanto os seus treinos somam na doação da empresa Pote para a ONG. Times: as pessoas que apoiam a mesma ONG. Liga: um ranking semanal de pontos por treino."
};
/* treinos de novembro antes de hoje; cada um guarda a ONG do momento */
/* a conta de exemplo tem 6 de cada uma das 7 atividades por semana em todo o mês de novembro (42):
   na semana até 01/11 fez as 42; na semana até 08/11 fez 40 (faltou 1 de natação e 1 de dança, e a proteção de sequência cobriu);
   na semana atual, segue o mesmo ritmo (6 por dia) nos dias antes de hoje, conforme o dia escolhido em ?hoje */
const SEM_ATUAL = new Set(Array.from({ length: 7 }, (_, i) => `${dd(9 + i)}/11`));
const FEITOS = (() => {
  const A = [["gym", ["Corpo todo A", "Corpo todo B", "Pernas pesado"]], ["run", ["Corrida leve", "Corrida longa"]], ["bike", ["Pedal contínuo"]],
    ["pilates", ["Pilates"]], ["natacao", ["Técnica de crawl"]], ["funcional", ["Funcional"]], ["danca", ["Aula de dança fitness"]]];
  /* cada atividade folga no mesmo dia em que o plano da semana dá folga (ver semPadrao) */
  const folga = j => [0, 2, 4, 1, 3, 5, 6][(j * 2 + 6) % 7];
  const semana = (dias, faltou) => dias.flatMap((d, i) => A.filter(([t], j) => folga(j) !== i && !(faltou[t] === i)).map(([t, ns]) => [d, ns[i % ns.length], t]));
  return semana(["26/10", "27/10", "28/10", "29/10", "30/10", "31/10", "01/11"], {})
    .concat(semana(["02/11", "03/11", "04/11", "05/11", "06/11", "07/11", "08/11"], { natacao: 1, danca: 2 }))
    .concat(semana(Array.from({ length: DIA_CEN }, (_, i) => `${dd(9 + i)}/11`), {}));
})();
/* [semana até, feitos, meta, marca]. n = null: sem dados (ainda não usava o app) */
const SEMANAS = [["27/09", null, null], ["04/10", 2, 2, "teste"], ["11/10", 2, 2], ["18/10", 0, 2, "pausa"], ["25/10", 2, 2], ["01/11", 42, 42], ["08/11", 40, 42, "prot"], ["15/11", 0, 42, "atual"]];
/* treinos da conta de exemplo já feitos na semana atual */
const exSem = tipo => S.contaExemplo ? FEITOS.filter(f => SEM_ATUAL.has(f[0]) && (!tipo || f[2] === tipo)).length : 0;
/* pessoas de exemplo da liga: a fração diz quanto cada uma fez perto dos seus pontos (mínimo de 300), para a disputa parecer real */
const PESSOAS = [["Marina S.", 1.18], ["Rafa Lima", 1.07], ["Júlia M.", .98], ["Pedro H.", .93], ["Carol B.", .85], ["Thiago R.", .74], ["Bia Costa", .69],
  ["Lucas P.", .64], ["Ana Clara", .56], ["Gui F.", .48], ["Fernanda O.", .42], ["Caio T.", .33], ["Duda N.", .27], ["Vini A.", .18]];
const TIMES = { prato: [2633.70, 812], patas: [2412.30, 768], mar: [2340.10, 741], livro: [1905.50, 590] };
const REPASSES_EXEMPLO = {
  patas: [
    { mes: "Outubro", valor: 4912.40, data: "31/10" },
    { mes: "Setembro", valor: 4377.10, data: "30/09" }
  ]
};
/* ant = séries da última vez; hist = [data, dia do ano, kg, reps] da série mais pesada */
const EXS = [
  { id: "leg", nome: "Leg press 45°", desc: 120, n: 3, passo: 5, ant: [[160, 12], [180, 10], [180, 10]],
    hist: [["03/10", 276, 150, 10], ["10/10", 283, 160, 10], ["24/10", 297, 170, 10], ["31/10", 304, 180, 10]],
    passos: ["Apoie as costas e o quadril no encosto, com os pés na largura dos ombros.", "Desça a plataforma devagar, até onde o quadril continuar encostado.", "Empurre com o pé inteiro e pare antes de travar os joelhos."] },
  { id: "pux", nome: "Puxada frente", desc: 120, n: 3, passo: 5, ant: [[60, 12], [70, 10], [70, 10]],
    hist: [["03/10", 276, 60, 10], ["10/10", 283, 65, 10], ["24/10", 297, 70, 9], ["31/10", 304, 70, 10]],
    passos: ["Prenda as coxas no apoio e segure a barra um pouco além dos ombros.", "Puxe até a parte alta do peito, levando os cotovelos para baixo.", "Volte devagar até quase esticar os braços."] },
  { id: "sup", nome: "Supino inclinado com halteres", desc: 90, n: 3, passo: 2, ant: null, hist: [],
    passos: ["Deixe o banco entre 30 e 45 graus e os pés firmes no chão.", "Desça os halteres até a linha do peito, com controle.", "Empurre para cima sem bater um no outro."] },
  { id: "ele", nome: "Elevação lateral", desc: 60, n: 3, passo: 1, ant: [[8, 12], [8, 12], [8, 10]], hist: [["24/10", 297, 7, 12], ["31/10", 304, 8, 12]],
    passos: ["Fique em pé, com um halter em cada mão.", "Suba os braços para os lados até a altura dos ombros.", "Desça devagar, sem balançar o corpo."] },
  { id: "abd", nome: "Abdominal supra", desc: 60, n: 3, so: true, ant: [[0, 15], [0, 15], [0, 12]], hist: [],
    passos: ["Deite com os joelhos dobrados e os pés no chão.", "Suba os ombros, sem puxar o pescoço.", "Desça devagar."] }
];
/* atividades com exercícios usam a mesma tela da academia, cada uma com a sua ficha */
const FICHAS = {
  academia: { nome: "Corpo todo B", min: 25, exs: EXS },
  funcional: { nome: "Funcional A", min: 30, exs: [
    { id: "kbs", nome: "Kettlebell swing", desc: 60, n: 3, passo: 2, ant: null, hist: [],
      passos: ["Pés um pouco além dos ombros, kettlebell no chão à frente.", "Leve o quadril para trás e balance o peso entre as pernas.", "Estenda o quadril com força e deixe o peso subir até a altura do peito."] },
    { id: "gob", nome: "Agachamento goblet", desc: 60, n: 3, passo: 2, ant: null, hist: [],
      passos: ["Segure o kettlebell junto ao peito, com os cotovelos para baixo.", "Agache mantendo o peito aberto e os calcanhares no chão.", "Suba empurrando o chão."] },
    { id: "rkb", nome: "Remada com kettlebell", desc: 60, n: 3, passo: 2, ant: null, hist: [],
      passos: ["Incline o tronco com as costas retas e o peso numa das mãos.", "Puxe o kettlebell até a cintura, levando o cotovelo para trás.", "Desça devagar e troque de lado na série seguinte."] },
    { id: "afu", nome: "Afundo alternado", desc: 45, n: 3, so: true, ant: null, hist: [],
      passos: ["Dê um passo à frente e desça até os dois joelhos dobrarem.", "Empurre com o pé da frente para voltar.", "Alterne as pernas."] },
    { id: "pto", nome: "Prancha com toque no ombro", desc: 45, n: 3, so: true, ant: null, hist: [],
      passos: ["Fique em prancha alta, com as mãos abaixo dos ombros.", "Toque o ombro oposto com uma das mãos sem girar o quadril.", "Alterne as mãos."] }] },
  pilates: { nome: "Pilates solo", min: 30, exs: [
    { id: "cem", nome: "Hundred", desc: 30, n: 3, so: true, ant: null, hist: [],
      passos: ["Deite, suba a cabeça e os ombros e estique os braços ao lado do corpo.", "Balance os braços para cima e para baixo, curtinho.", "Inspire em 5 batidas e solte o ar em 5."] },
    { id: "rol", nome: "Rolamento para cima", desc: 30, n: 3, so: true, ant: null, hist: [],
      passos: ["Deite com os braços estendidos acima da cabeça.", "Enrole a coluna, uma vértebra por vez, até sentar.", "Desça do mesmo jeito, devagar."] },
    { id: "cir", nome: "Círculos com uma perna", desc: 30, n: 3, so: true, ant: null, hist: [],
      passos: ["Deite e estique uma perna para o teto.", "Desenhe círculos pequenos com a perna, sem mexer o quadril.", "Inverta o sentido e depois troque de perna."] },
    { id: "pon", nome: "Ponte", desc: 30, n: 3, so: true, ant: null, hist: [],
      passos: ["Deite com os joelhos dobrados e os pés no chão.", "Suba o quadril até alinhar joelhos, quadril e ombros.", "Desça devagar, uma vértebra por vez."] },
    { id: "tes", nome: "Tesoura", desc: 30, n: 3, so: true, ant: null, hist: [],
      passos: ["Deite, suba a cabeça e as duas pernas.", "Puxe uma perna em direção ao rosto e baixe a outra.", "Troque as pernas no ritmo da respiração."] }] },
  calistenia: { nome: "Calistenia inicial", min: 30, exs: [
    { id: "remada-australiana-invertida-barra-fixa-paralelas", nome: "Remada australiana", desc: 60, n: 3, so: true, ant: null, hist: [],
      passos: ["Segure uma barra baixa e estique o corpo por baixo dela, com os calcanhares no chão.", "Puxe o peito até a barra, com o corpo reto.", "Desça devagar. Quanto mais em pé você fica, mais fácil é."] },
    { id: "flexao", nome: "Flexão de braço", desc: 60, n: 3, so: true, ant: null, hist: [],
      passos: ["Apoie as mãos um pouco além dos ombros e deixe o corpo reto.", "Desça o peito até perto do chão, com os cotovelos meio para trás.", "Empurre o chão. Para facilitar, apoie os joelhos."] },
    { id: "agachapc", nome: "Agachamento livre", desc: 60, n: 3, so: true, ant: null, hist: [],
      passos: ["Fique em pé, com os pés na largura dos ombros.", "Leve o quadril para trás e desça com os calcanhares no chão.", "Suba empurrando o chão."] },
    { id: "mergulho-no-banco-banco", nome: "Mergulho no banco", desc: 60, n: 3, so: true, ant: null, hist: [],
      passos: ["Apoie as mãos na beira de um banco firme, com o quadril à frente dele.", "Desça dobrando os cotovelos, só até onde o ombro ficar confortável.", "Empurre o banco para subir."] },
    { id: "prancha", nome: "Prancha", desc: 45, n: 3, so: true, tempo: true, ant: null, hist: [],
      passos: ["Apoie os antebraços no chão, com os cotovelos abaixo dos ombros.", "Deixe o corpo reto, da cabeça aos calcanhares.", "Respire normalmente e pare quando o quadril começar a cair."] }] }
};
/* exercícios que dá para incluir em cada atividade: os da base (exercicios.js) do tipo certo */
const TIPOS_DE = { academia: ["M", "C"], funcional: ["F"], pilates: ["P"], calistenia: ["C"] };
/* a flexão simples é da calistenia, mas quem busca flexão no Funcional quer essa, e não só a com medicine ball */
const daAtiv = (k, e) => TIPOS_DE[k].includes(e.tipo) || k === "funcional" && e.id === "flexao";
/* mobilidade entra em qualquer treino e cardio só na Academia, quando a pessoa escolhe: o app não troca um exercício de força por eles */
const TIPOS_EXTRA = { B: "Mobilidade", K: "Cardio" };
const tiposExtra = k => Object.entries(TIPOS_EXTRA).filter(([t]) => t !== "K" || k === "academia");
/* cada exercício na sua atividade. Os do cross training saem do Funcional, menos os que os treinos prontos do Funcional usam */
const EQ_CROSS = new Set(["Trenó", "Remo ergômetro", "SkiErg", "Air bike", "Caixa pliométrica", "Slam ball"]), FUNC_FICA = new Set(["burpee", "boxjump", "thrusterha"]);
const ehCross = e => e.tipo === "F" ? EQ_CROSS.has(e.equipNome) || /cross training|wall ball|burpee|thruster|\bclean\b|snatch|arremesso|arranque|devil/.test(norm(e.nome)) : e.tipo === "K" && (EQ_CROSS.has(e.equipNome) || e.equipNome === "Corda de pular" || /cross training/.test(norm(e.nome)));
/* cardio: a Academia fica com os aparelhos (bicicleta parada, esteira, remo, elíptico), a corda e os esportes; o que é de rua, água ou dança fica na atividade própria */
const CARDIO_DE = {};
const cardioDe = e => CARDIO_DE[e.id] ||= (n => {
  if (ehCross(e)) return ["crosstraining", "academia"];
  if (["Elíptico", "Escada", "Máquina"].includes(e.equipNome)) return ["academia"];
  if (/^natacao|hidrogin|na agua\b|com prancha/.test(n)) return ["natacao"];
  if (/^danca|videogame de danca|samba|ginastica aerobica|bambole|cama elastica/.test(n) || e.equipNome === "Step") return ["danca"];
  if (/em sequencia|cicloturismo|^bmx|mountain bike/.test(n) || e.equipNome === "Bicicleta" && /ao ar livre|na rua|subida de/.test(n)) return ["bike"];
  if (e.equipNome === "Bicicleta") return ["academia"];
  if (e.equipNome === "Esteira") return [...(/^caminhada/.test(n) ? ["caminhada"] : /^(corrida|tiros)/.test(n) ? ["corrida"] : ["corrida", "caminhada"]), "academia"];
  if (/^caminhada|trilha|marcha atl|escadas|plogging|passeio rapido/.test(n)) return ["caminhada"];
  return /corrida|tiros|teste do bronco/.test(n) ? ["corrida"] : ["academia"];
})(norm(e.nome));
const naLista = (k, e) => e.tipo === "B" || (e.tipo === "K" ? cardioDe(e).includes(k) : daAtiv(k, e) && (k !== "funcional" || !ehCross(e) || FUNC_FICA.has(e.id)));
/* o app só recomenda o que é da atividade (ou do mesmo tipo do exercício trocado), não é perigoso e não é variação (exercicios-variacoes.js e exercicios-modalidades.js) */
const podeRecomendar = (k, b, x) => !!b && naLista(k, b) && !b.perigo && !b.variacao && (TIPOS_DE[k].includes(b.tipo) || b.tipo === x?.tipo);
/* triângulo vermelho dos exercícios perigosos: na lista vai só o sinal; no treino, com o motivo */
const perigoDe = id => EX[FICHA_BASE[id] || id]?.perigo || "";
const seloPerigo = id => perigoDe(id) ? `<span class="perigo" role="img" aria-label="Exercício perigoso">${I.perigo}</span>` : "";
const avisoPerigo = id => perigoDe(id) ? `<p class="avperigo">${I.perigo}<span><b>Exercício perigoso.</b> ${perigoDe(id)}</span></p>` : "";
/* como cada exercício é anotado: carga (kg e reps), só repetições ou tempo */
const regDe = x => x.reg || (x.tempo ? "tempo" : x.so ? "reps" : "carga");
const daBase = id => { const e = EX[id]; if (!e) return null;
  const reg = e.registro === "carga" || e.registro === "assist" ? "carga" : ["tempo", "cardio", "dist"].includes(e.registro) ? "tempo" : "reps";
  return { id, nome: exName(id), desc: e.tipo === "M" ? 90 : e.tipo === "B" ? 30 : 60, n: e.tipo === "K" ? 1 : e.tipo === "B" ? 2 : 3, ...(e.tipo === "K" ? { min: true } : {}), so: reg !== "carga", tempo: reg === "tempo", reg, passo: 2.5, ant: null, hist: [], grupo: `${e.grupoNome} · ${e.equipNome}`,
    passos: e.passos.some(p => p.includes("Pare se")) ? e.passos : [...e.passos, "Pare se sentir dor."] }; };
const exPor = (k, id) => FICHAS[k].exs.find(q => q.id === id) || daBase(id) || exProprio(k, id);
/* os exercícios da ficha padrão são os mesmos da base: a base guarda o nome comprido, usado como sinônimo na busca */
const baseNome = (nome, eq) => (BASE.lista.find(e => e.nome === nome && (!eq || e.equip === eq)) || {}).id;
const FICHA_BASE = { leg: "legpress", pux: "puxada", sup: "supinc", ele: "elevlat", abd: "supra", kbs: "kbswing", gob: "gobletkb",
  rkb: baseNome("Remada Unilateral", "kb"), afu: baseNome("Afundo", "pc"), pto: baseNome("Prancha com Toque no Ombro"),
  cem: baseNome("O Cem (The Hundred)"), rol: baseNome("Enrolar (Roll Up)"), cir: baseNome("Círculos com a Perna (Single Leg Circles)"), pon: baseNome("Ponte (Shoulder Bridge)") };
const BASE_FICHA = Object.fromEntries(Object.entries(FICHA_BASE).filter(([, b]) => b).map(([f, b]) => [b, f]));
const exCanon = id => BASE_FICHA[id] || id;
const exProprios = k => ((S.exProp || {})[k] || []);
const exProprio = (k, id) => { const p = exProprios(k).find(x => x.id === id); const reg = p?.reg === "carga" || p?.reg === "tempo" ? p.reg : "reps";
  return p && { id, nome: p.nome, desc: reg === "carga" ? 90 : 60, n: 3, so: reg !== "carga", tempo: reg === "tempo", reg, passo: reg === "carga" ? 2.5 : 1, ant: null, hist: [], grupo: "Criado por você",
  passos: ["Exercício criado por você.", "Faça o movimento devagar e com controle.", "Pare se sentir dor."] }; };
/* a base não muda com o app aberto: a lista de cada atividade é montada uma vez. Primeiro os da atividade (na Academia, musculação e depois peso do corpo), depois mobilidade, cardio e as variações; os perigosos ficam no fim */
const LISTA_BASE = {};
const daListaBase = k => LISTA_BASE[k] ||= [...TIPOS_DE[k].map(t => e => e.tipo === t && !e.perigo && !e.variacao), e => daAtiv(k, e) && !TIPOS_DE[k].includes(e.tipo), e => e.tipo === "B" && !e.perigo && !e.variacao, e => e.tipo === "K" && !e.perigo && !e.variacao, e => TIPOS_DE[k].includes(e.tipo) && !e.perigo && e.variacao, e => TIPOS_EXTRA[e.tipo] && !e.perigo && e.variacao, e => e.perigo && (TIPOS_DE[k].includes(e.tipo) || TIPOS_EXTRA[e.tipo])]
  .flatMap(f => BASE.lista.filter(e => f(e) && naLista(k, e) && !BASE_FICHA[e.id] && !FICHAS[k].exs.some(x => x.id === e.id)))
  .map(e => ({ id: e.id, nome: exName(e.id), grupo: `${e.grupoNome} · ${e.equipNome}`, tipo: e.tipo, mu: e.grupoNome, eq: e.equipNome, sin: `${e.outros || ""}${TIPOS_EXTRA[e.tipo] ? ` ${e.tipoNome}` : ""}` }));
const exsDaAtiv = k => FICHAS[k].exs.map(x => { const b = EX[FICHA_BASE[x.id] || x.id]; return { id: x.id, nome: x.nome, grupo: b ? `${b.grupoNome} · ${b.equipNome}` : "Do treino padrão", mu: b?.grupoNome, eq: b?.equipNome, sin: b ? `${b.nome} ${b.outros || ""}` : "" }; })
  .concat(daListaBase(k))
  .concat(exProprios(k).filter(p => !p.fora).map(p => ({ id: p.id, nome: p.nome, grupo: "Criado por você" })));
/* busca na lista: todas as palavras precisam aparecer, em qualquer ordem ("agachamento halter"); o texto pronto fica guardado no item */
const BUSCA_FORA = new Set(["com", "de", "da", "do", "dos", "das", "no", "na", "nos", "nas", "em", "e", "a", "o", "ao"]);
const palavrasBusca = q => norm(String(q || "").trim()).split(/\s+/).filter(p => p && !BUSCA_FORA.has(p)).map(p => p.length > 4 ? p.replace(/s$/, "") : p);
/* erro de digitação: a palavra que não existe em nenhum nome vira a mais parecida ("agachamnto" acha agachamento) */
function distancia(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let ant = Array.from({ length: b.length + 1 }, (_, j) => j), ant2 = null;
  for (let i = 1; i <= a.length; i++) {
    const l = [i];
    for (let j = 1; j <= b.length; j++) {
      l[j] = Math.min(ant[j] + 1, l[j - 1] + 1, ant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (ant2 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) l[j] = Math.min(l[j], ant2[j - 2] + 1);
    }
    if (Math.min(...l) > max) return max + 1;
    ant2 = ant; ant = l;
  }
  return ant[b.length];
}
let VOCAB = null;
const vocabEx = () => VOCAB ||= (() => { const v = new Map(); BASE.lista.forEach(e => norm(`${e.nome} ${e.grupoNome} ${e.equipNome} ${e.outros || ""}`).split(/[^a-z0-9]+/).forEach(p => { if (p.length > 3) v.set(p, (v.get(p) || 0) + 1); })); return [...v]; })();
const corrigePalavra = (p, vocab = vocabEx()) => {
  if (p.length < 4 || vocab.some(([v]) => v.startsWith(p))) return p;
  const max = p.length > 7 ? 2 : 1; let m = null;
  for (const [v, n] of vocab) {
    /* quem ainda está digitando: compara também com o começo da palavra */
    const d = Math.min(distancia(p, v, max), v.length > p.length + 1 ? distancia(p, v.slice(0, p.length), max) + .5 : 9);
    if (d <= max && (!m || d < m.d || d === m.d && n > m.n)) m = { v, d, n };
  }
  return m ? m.v.replace(/s$/, "") : p;
};
/* filtros da lista de exercícios: músculo e equipamento */
const temFiltroEx = () => !!(T.fMu || T.fEq);
const passaFiltro = x => (!T.fMu || x.mu === T.fMu) && (!T.fEq || x.eq === T.fEq);
function filtroEx(cat) {
  const op = (c, outro, tx) => { const vs = [...new Set(cat.filter(x => x[c] && (!T[outro] || x[c === "mu" ? "eq" : "mu"] === T[outro])).map(x => x[c]))].sort((a, b) => a.localeCompare(b, "pt")), sel = T[c === "mu" ? "fMu" : "fEq"];
    return `<select class="campo" id="f${c}" data-f="f${c}" aria-label="Filtrar por ${tx.toLowerCase()}"><option value="">${tx}</option>${vs.map(v => `<option${v === sel ? " selected" : ""}>${esc(v)}</option>`).join("")}</select>`; };
  return `<div class="filtros mt">${op("mu", "fEq", "Músculo")}${op("eq", "fMu", "Equipamento")}</div>`;
}
const buscaEx = q => {
  const t = norm(String(q || "").trim()), ps = palavrasBusca(q).map(p => corrigePalavra(p));
  return x => { if (!t) return true; const b = x.busca ||= norm(`${x.nome} ${x.grupo} ${x.sin || ""}`); return ps.length ? ps.every(p => b.includes(p)) : b.includes(t); };
};
const copia = v => JSON.parse(JSON.stringify(v));
const segDe = t => { const m = String(t).match(/^(\d+):(\d{1,2})$/); return m ? +m[1] * 60 + +m[2] : parseInt(t, 10) || 0; };
/* rotina de um exercício: descanso, nota, reps ou faixa de repetições e as séries planejadas */
const serPadrao = x => Array.from({ length: x.n }, (_, i) => { const anteriores = antDe(x), a = anteriores?.[Math.min(i, anteriores.length - 1)];
  return regDe(x) === "tempo" ? { t: x.min ? "10:00" : "00:40" } : { kg: !x.so && a ? kgf(a[0]) : "", r: a ? String(a[1]) : "10", r2: "" }; });
const itPadrao = x => ({ id: x.id, desc: x.desc, nota: "", faixa: false, ser: serPadrao(x) });
/* itens salvos no formato antigo ({id, n}) viram rotina */
const itNorm = (k, it) => { if (it.ser) return it; const x = exPor(k, it.id); return x ? { ...itPadrao(x), ser: serPadrao({ ...x, n: it.n || x.n }) } : it; };
/* treino de hoje: HOJE_D e DATA_CENARIO ficam junto das datas do cenário (padrão: sábado, 14/11) */
/* treinos: uma lista só, S.treinos = [{ id, pk, nome, de, l, orig }]; o primeiro de cada atividade é o principal, e S.semTr[dia][atividade] escolhe o treino de cada dia */
const persPadrao = pk => FICHAS[pk] ? FICHAS[pk].exs.map(itPadrao) : ETAPAS[pk].l.map(etNorm);
/* catálogo de etapas de cada atividade, sem repetir nome */
const ET_BASE = {};
/* os exercícios da base que são da atividade viram etapas, com uma medida inicial: básicos, variações e, no fim, os perigosos */
const etBase = pk => ET_BASE[pk] ||= (L => {
  const nomes = L.reduce((m, e) => m.set(norm(exName(e.id)), (m.get(norm(exName(e.id))) || 0) + 1), new Map());
  const med = e => e.tipo === "K" ? pk === "natacao" && e.registro === "dist" ? [200, "m"] : [10, "min"] : e.registro === "tempo" ? [1, "min"] : e.registro === "dist" ? [25, "m"] : [10, "reps"];
  return L.map(e => { const [v, u] = med(e), n = exName(e.id); return { nome: nomes.get(norm(n)) > 1 ? `${n} (${e.equipNome.toLowerCase()})` : n, v, u, ex: e.id, eq: e.equipNome, sin: `${e.outros || ""} ${e.equipNome}` }; });
})([0, 1, 2].flatMap(p => BASE.lista.filter(e => (e.perigo ? 2 : e.variacao ? 1 : 0) === p && (e.tipo === "K" ? cardioDe(e).includes(pk) : pk === "crosstraining" && ehCross(e)))));
const exDaEt = (pk, nome) => etBase(pk).find(e => e.nome === nome)?.ex || "";
const etCat = pk => { const visto = new Set(); return ETAPAS[pk].l.concat(ETAPAS[pk].mais, ((S.etProp || {})[pk] || []), etBase(pk)).filter(e => { const n = norm(e.nome); return !visto.has(n) && visto.add(n); }); };
/* nome e tipo de anotação de um item da lista: exercício (pela base) ou etapa (dela mesma) */
const itInfo = (pk, it) => FICHAS[pk] ? exPor(pk, it.id) || { nome: it.id, so: true } : { nome: it.nome, reg: it.reg };
const itNormK = (pk, it) => FICHAS[pk] ? itNorm(pk, it) : etNorm(it);
const exsDaLista = (k, l) => l.map(it => { it = itNorm(k, it); const x = exPor(k, it.id); return x && { ...x, n: it.ser.length, desc: it.desc ?? x.desc, plano: it, pula: 0 }; }).filter(Boolean)
  /* o mesmo exercício duas vezes no treino: o segundo começa onde o primeiro parou */
  .map((x, i, L) => { const antes = L.slice(0, i).filter(q => q.id === x.id); return antes.length ? { ...x, pula: antes.reduce((n, q) => n + serTrab(q), 0) } : x; });
const serTrab = x => x.plano ? x.plano.ser.filter(q => q.tp !== "a").length : x.n;
/* cardio dentro do treino: conta o tempo planejado, não 30 s por série */
const segSeries = x => x.min && x.plano ? x.plano.ser.reduce((a, q) => a + (segDe(q.t) || 0), 0) : x.n * 30;
const minEx = l => { const m = l.reduce((a, x) => a + segSeries(x) + x.n * (x.desc || 60), 0) / 60; return m < 15 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; };
const fichaK = () => S.wk && S.wk.k || (FICHAS[S.sub.treino] ? S.sub.treino : "academia");
const XS = () => exsDaLista(fichaK(), S.wk?.lista || trDoDia(fichaK(), HOJE_D)?.l || persPadrao(fichaK()));
const nSer = () => XS().reduce((a, e) => a + e.n, 0);
/* tempo mínimo: 30 s por série + descansos entre séries, com margem de 70% */
const tMinL = l => Math.round(l.reduce((a, e) => a + segSeries(e) + (e.n - 1) * e.desc, 0) * .7);
const AULA_MIN = 1800;
/* piso de academia, calistenia, pilates e funcional: um treino curto demais não conta como treino cheio, por menor que seja a ficha */
const PISO_FICHA = 900;
const tMin = () => S.wk?.aula ? AULA_MIN : Math.max(PISO_FICHA, tMinL(XS()));
const tMinDe = k => Math.max(PISO_FICHA, tMinL(exsDaLista(k, persPadrao(k))));
/* e um mínimo de trabalho: 6 séries (aquecimento não entra), ou 10 min planejados em exercícios por tempo (esteira, prancha) */
const SER_MIN = 6;
const faltaSerL = l => l.reduce((a, x) => a + (regDe(x) === "tempo" && x.plano ? x.plano.ser.reduce((t, q) => t + (segDe(q.t) || 0), 0) : 0), 0) >= 600 ? 0 : Math.max(0, SER_MIN - l.reduce((a, x) => a + serTrab(x), 0));
const faltaSer = () => S.wk?.aula ? 0 : faltaSerL(XS());
const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const DIAS_L = ["segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado", "domingo"];


