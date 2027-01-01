/* ---------- estado ---------- */
const KEY = chaveNoModo("pote-movimento-v2");
const PASSOS_OB = ["obj", "nome", "exp", "personal", "metas", "time", "lemb", "planos", "conta"], PASSOS_DEMO = PASSOS_OB.filter(p => p !== "conta"), PASSOS_PROX = ["obj", "exp", "metas", "rec"];
/* a pergunta da gravação, logo depois de "exp", só existe no app que grava */
const comCamera = () => !!window.poteNativo?.gravar, lugarOb = p => { const i = PASSOS_OB.indexOf(p); return i > PASSOS_OB.indexOf("exp") && comCamera() ? i + 1 : i; };
/* plano começado e salvo quando a ordem das perguntas era outra: volta na mesma pergunta */
function migraQ(o) {
  const q = o.q; if (!q || q.v === 9) return;
  /* "Como você treina?" entrou antes das metas: quem já tinha passado dali segue na mesma pergunta */
  if (q.v === 7 || q.v === 8) { const v = q.v; if (q.modo === "ob" && q.i > PASSOS_OB.indexOf("exp") + (v === 8 && comCamera() ? 1 : 0)) q.i += v === 7 && comCamera() ? 2 : 1;
    if (v === 7) semMarcar(q); q.v = 9; return; }
  const ob = q.modo === "ob", v = q.v || 1, v2 = ["obj", "conta", "nome", "idade", "exp", "metas", "lim", "time", "lemb", "pronto", "cria", "previ", "planos"];
  const antiga = v === 6 ? ob ? ["obj", "nome", "exp", "metas", "time", "lemb", "previ", "planos", "conta"] : ["obj", "exp", "metas", "rec"]
    : v === 5 ? ob ? ["obj", "nome", "exp", "metas", "time", "lemb", "cria", "previ", "planos", "conta"] : ["obj", "exp", "metas", "rec"]
    : v === 4 ? ob ? ["obj", "idade", "nome", "exp", "metas", "lim", "time", "lemb", "cria", "previ", "planos", "conta"] : ["obj", "exp", "metas", "lim", "rec"]
    : v === 3 ? ob ? ["obj", "idade", "nome", "exp", "ativ", "vezes", "lim", "time", "lemb", "cria", "previ", "planos", "conta"] : ["obj", "exp", "ativ", "vezes", "lim", "rec"]
    : !ob ? ["obj", "exp", "metas", "lim", "rec"] : v !== 2 ? ["idade", "obj", "exp", "metas", "lim", "time", "planos", "lemb", "pronto"] : modoDemo ? v2.filter(p => p !== "conta") : v2;
  const antes = antiga[q.i] || "planos";
  const nova = antes === "conta" && v === 2 ? "nome" : antes === "planos" && v < 2 ? "lemb" : { ativ: "metas", vezes: "metas", idade: "nome", lim: ob ? "time" : "rec", pronto: "planos", cria: "planos", previ: "planos" }[antes] || antes;
  if (ob && (q.i || q.idade)) o.contaIniciada = true;
  /* a faixa de idade virou data de nascimento: quem ainda não disse volta à tela dos dados */
  const vai = ob && nova !== "obj" && !nascIso(q.nasc) ? "nome" : nova;
  q.i = Math.max(0, !ob ? PASSOS_PROX.indexOf(vai) : vai === "conta" && (modoDemo || semContas()) ? 0 : lugarOb(vai));
  ["idade", "lim", "limOk", "limOutra", "ativ", "ciclo"].forEach(k => delete q[k]);
  q.obj ||= "saude"; q.exp ||= "ini"; q.ong ||= "patas"; if (q.abre) q.abre = 1;
  semMarcar(q);
}
/* as três escolhas vinham marcadas: a que a pessoa ainda não confirmou volta em branco */
function semMarcar(q) { q.v = 9; if (q.modo !== "ob" || q.voltarResumo) return;
  [["obj", "obj"], ["exp", "exp"], ["time", "ong"]].forEach(([p, c]) => { if (q.i <= lugarOb(p)) q[c] = null; }); }
/* "25/03/1995" vira "1995-03-25"; data que não existe, futura ou de mais de 100 anos vira "" */
const nascIso = tx => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(tx || "").trim()); if (!m) return "";
  const iso = `${m[3]}-${m[2]}-${m[1]}`, d = new Date(iso + "T00:00:00Z"); return !isNaN(d) && d.toISOString().slice(0, 10) === iso && iso <= DATA_TREINO_ISO && anosDe(iso) <= 100 ? iso : ""; };
const anosDe = iso => +DATA_TREINO_ISO.slice(0, 4) - +iso.slice(0, 4) - (DATA_TREINO_ISO.slice(5) < iso.slice(5) ? 1 : 0);
/* só existe cobrança mensal: contas antigas do anual passam para o mensal */
function migraCiclo(o) { delete o.ciclo; delete o.cicloSel; delete o.tom; if (o.troca) { delete o.troca.ciclo; if (o.troca.plano === o.plano) o.troca = null; } }
const zero = () => ({ paleta2: true, ob: false, q: null, psIr: null, psDe: null, nota: false, tela: "inicio", sub: { treino: "academia", progresso: "semana", impacto: "pote" },
  tema: "sistema", fonte: 100, ong: "patas", ong0: "patas", plano: "pro", troca: null, cancel: false,
  prox: { g: 2, r: 1 }, progDez: null, fixo: true, pausa: null,
  lemb: {}, semAl: null, saude: null, corpo: null,
  mods: {}, novos: [], wk: null, rest: null, fim: null, run: null, tipoRun: "corrida", planoSel: null,
  met: "semana", exG: "leg", semG: 7, ptG: null, contaExemplo: true, testeAte: null, entrada: null });
/* conta de exemplo: todas as atividades com 6 por semana, em novembro e em dezembro */
/* a conta de exemplo continua com as 7 atividades do histórico dela (42 treinos por semana) */
const todas6 = () => Object.fromEntries(["bike", "pilates", "natacao", "funcional", "danca"].map(k => [k, 6]));
const exemplo = () => Object.assign(zero(), { ob: true, mods: todas6(), prox: { ...META_EXEMPLO, x: todas6() },
  semAl: { 0: { academia: "18:00" }, 2: { academia: "18:00" }, 4: { academia: "18:00" }, 5: { academia: "18:00" } }, salvos: [
  { id: "s0", pk: "academia", nome: "Corpo todo A", de: "26/10", orig: "prog:Corpo todo A/B", l: [{ id: "gobletkb", n: 3 }, { id: "remuni", n: 3 }, { id: "supreto", n: 3 }, { id: "desenv", n: 3 }, { id: "prancha", n: 3 }] },
  { id: "s1", pk: "academia", nome: "Pernas pesado", de: "07/11", l: [{ id: "agacha", n: 4 }, { id: "extensora", n: 3 }, { id: "flexora", n: 3 }, { id: "pantu", n: 4 }] },
  { id: "s2", pk: "corrida", nome: "Corrida longa", de: "08/11", l: [{ nome: "Caminhada para aquecer", v: 5, u: "min" }, { nome: "Corrida leve", v: 40, u: "min" }, { nome: "Alongamento", v: 5, u: "min" }] },
  { id: "s3", pk: "natacao", nome: "Técnica de crawl", de: "08/11", l: [{ nome: "Aquecimento em crawl leve", v: 200, u: "m" }, { nome: "Borboleta educativo", v: 4, u: "× 25 m" }, { nome: "Pull buoy", v: 200, u: "m" }] }] });
let S = zero();
/* só a conta de exemplo e as demonstrações ficam no dia fixo */
const calFixo = () => (!!modoDemo && !simAnos) || DIA_FORCADO || !!(S.ob && S.contaExemplo);
const diaDe = n => n.dia || n.data ? evolData(n) : DATA_TREINO_ISO;
const novosHoje = () => S.novos.filter(n => diaDe(n) === DATA_TREINO_ISO);
const novosSem = () => S.novos.filter(n => domDe(diaDe(n)) === DOMINGO);
const mesDe = n => domDe(diaDe(n)).slice(0, 7);
const novosMes = () => S.novos.filter(n => mesDe(n) === MES_ISO);
/* semanas encerradas da conta própria: { ate, n, m, k: { atividade: [meta, feitos] }, e: teste | pausa | prot } */
const semHist = () => S.semHist || [];
const histSem = d => S.contaExemplo ? null : semHist().find(w => dataCurta(w.ate) === d);
const protUsadas = () => S.contaExemplo ? 1 : semHist().filter(w => w.e === "prot" && w.ate.slice(0, 7) === MES_ISO).length;
/* treino que atravessa a meia-noite, ou que ficou aberto por dias, fica no dia em que começou: o app só passa de dia depois que ele se resolve.
   A tela de fim desse treino também espera a pessoa ver */
function diaDoApp() {
  if (calFixo()) return ISO_CENARIO;
  const real = diaReal(), t = S.wk?.dia || S.run?.dia || (S.fimT?.real === real ? S.fimT.dia : null);
  return t && t < real && t >= (S.calDia || t) ? t : real;
}
/* dias em pausa já encerrada: [primeiro dia, dia da volta]. O dia da volta já vale */
const diaPausado = iso => (S.pausas || []).some(([de, ate]) => iso >= de && iso < ate);
/* conta feita antes de o app seguir o calendário real: os treinos do dia fixo passam para o dia do cadastro */
function migraCadastro() {
  if (!Number.isInteger(S.cadastroD)) return;
  S.cadastro = calFixo() ? `2026-11-${dd(S.cadastroD)}` : S.testeAte ? diaReal(new Date(S.testeAte - 7 * 86400000)) : diaDoApp();
  delete S.cadastroD;
  if (calFixo()) return;
  if (S.cadastro > diaDoApp()) S.cadastro = diaDoApp();
  S.novos.forEach(n => { if (n.dia === "2026-11-14" && n.dia !== S.cadastro) { n.dia = S.cadastro; n.data = dataCurta(S.cadastro); } });
}
function fechaSemana() {
  const k = Object.fromEntries(ATIV_KS().map(a => [a, [ativMeta(a), ativFeitas(a)]]).filter(([, [m, f]]) => m || f));
  const n = semN(), m = metaSemAtual(), w = { ate: DOMINGO, n, m, k };
  const antes = seqAnt();
  if (S.pausa || n < m && [0, 1, 2, 3, 4, 5, 6].some(d => diaPausado(isoMais(SEGUNDA, d)))) w.e = "pausa";
  else if (n < m) { if (seqAnt() > 0 && protUsadas() < protPlano()) w.e = "prot"; }
  else if (S.testeAte && DOMINGO <= fimTesteIso()) w.e = "teste";
  (S.semHist ||= []).push(w);
  /* a semana que não fechou a meta é contada uma vez, na próxima abertura do Início */
  if (n < m && w.e !== "pausa") { const v = S.virada?.sem;
    S.virada = { ...S.virada, sem: { ate: DOMINGO, n, m, prot: w.e === "prot", antes: Math.max(antes, v?.antes || 0), semanas: (v?.semanas || 0) + 1 } }; }
  S.entrada = null; S.perdasVistas = [];
  if (S.pausa === "semana") S.pausa = S.pausaDe = null;
}
/* passa os dias um a um até hoje: fecha semanas, troca as metas no mês novo e aplica a troca de plano na renovação */
function acertaCalendario() {
  const hoje = diaDoApp();
  if (S.ob) migraCadastro();
  if (calFixo() || !S.ob) return poeCalendario(hoje);
  if (S.wk && !S.wk.dia) S.wk.dia = DATA_TREINO_ISO;
  if (S.run && !S.run.dia) S.run.dia = DATA_TREINO_ISO;
  const antes = S.calDia || S.cadastro || hoje;
  if (antes < hoje) {
    poeCalendario(antes); fixarLancamentos();
    while (DOMINGO < hoje) {
      const mes = MES_ISO; aplicaTroca(DOMINGO); fechaSemana(); poeCalendario(isoMais(DOMINGO, 1));
      if (mes !== MES_ISO) { const v = centavosDoMes(mes); if (Object.keys(v).length) S.virada = { ...S.virada, mes: { mes, v } };
        S.metasAtuais = { g: S.prox.g || 0, r: S.prox.r || 0 }; S.mods = { ...S.prox.x }; }
    }
    S.semG = semHist().length; S.pulHoje = [];
  }
  poeCalendario(hoje); aplicaTroca(hoje);
  if (S.cancel && !S.cancelAte) S.cancelAte = emTeste() ? fimTesteIso() : renovaIso();
  if (S.troca && !S.troca.em) S.troca.em = emTeste() ? fimTesteIso() : renovaIso();
  /* a fala sobre o último treino vale até o fim do dia em que apareceu */
  if (S.ultimoTreino) { if (S.ultimoTreino.visto && S.ultimoTreino.visto !== hoje) S.ultimoTreino = null; else S.ultimoTreino.visto = hoje; }
  if (S.calDia !== hoje) { S.calDia = hoje; salvar(); }
}
function aplicaTroca(dia) {
  const x = S.troca; if (!x?.em || S.cancel || x.em > dia || emTeste()) return;
  fixarLancamentos(); S.plano = x.plano; S.pagoDe = x.em; S.troca = null;
}
const demoHistorico = () => modoDemo === "exemplo" && S.contaExemplo;
/* refeições fictícias: calculadas na hora, só nas demonstrações */
const demoComida = () => demoHistorico() || simAnos;
const demoComidaDe = hoje => simAnos ? window.POTE_SIM.inicio : demoHistorico() ? demoInicioHistorico(hoje) : null;
function demoInicioHistorico(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const ultimo = new Date(Date.UTC(ano - 2, mes, 0)).getUTCDate();
  return new Date(Date.UTC(ano - 2, mes - 1, Math.min(dia, ultimo))).toISOString().slice(0, 10);
}
const DIAS_SILENCIO = 7;
const silencioSemanal = () => ({
  silencioAte: Date.now() + DIAS_SILENCIO * 86400000,
  silencioData: dataCurta(isoMais(calFixo() ? DATA_TREINO_ISO : diaReal(), DIAS_SILENCIO))
});
const alarmesSilenciados = c => c.lemb?.silencioAte > Date.now();
function migraSilencio(lemb) {
  if (!lemb || !Object.hasOwn(lemb, "mudo")) return false;
  if (lemb.mudo && lemb.silencioAte == null) Object.assign(lemb, silencioSemanal());
  delete lemb.mudo;
  return true;
}
const KEY_AVARIA = KEY + "-avaria";
/* o Hyrox virou Cross training (01/01/2027). Troca a chave da atividade, os exercícios e os nomes que o app deu; o que a pessoa escreveu fica como está */
const NOMES_HYROX = { "Hyrox": "Cross training", "Hyrox inicial": "Treino inicial", "Circuito Hyrox em casa": "Circuito de cross training em casa", "Treino de transição do Hyrox": "Treino de transição do cross training" };
const IDS_HYROX = { "circuito-hyrox-em-casa": "circuito-de-cross-training-em-casa", "treino-de-transicao-do-hyrox": "treino-de-transicao-do-cross-training", "hyrox-simulado-de-meia-prova": "cross-training-oito-estacoes-com-corrida", "hyrox-simulado-em-dupla": "cross-training-estacoes-em-dupla", "hyrox-pegada-para-a-prova": "cross-training-pegada-parada-com-peso" };
const txSemHyrox = t => !/hyrox/i.test(t) ? t : Object.hasOwn(NOMES_HYROX, t) ? NOMES_HYROX[t] : t.startsWith("Hyrox: ") ? t.replace("Hyrox", "Cross training") : !/^[a-z0-9:|._-]+$/.test(t) ? t
  : Object.keys(IDS_HYROX).reduce((a, k) => a.replace(k, IDS_HYROX[k]), t).replace(/hyrox(?=-[a-z-]+-peso-corporal)/, "cross-training").replace(/hyrox/g, "crosstraining");
const TEXTO_LIVRE = new Set(["nome", "nota", "p", "n"]);
const semHyrox = (o, campo) => typeof o === "string" ? (TEXTO_LIVRE.has(campo) && /^hyrox/.test(o) ? o : txSemHyrox(o)) : Array.isArray(o) ? o.map(x => semHyrox(x, campo))
  : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [txSemHyrox(k), semHyrox(v, k)])) : o;
const ler = () => {
  let r = null;
  try {
    r = localStorage.getItem(KEY); const o = r ? /hyrox/i.test(r) ? semHyrox(JSON.parse(r)) : JSON.parse(r) : modoDemo === "exemplo" ? exemplo() : simAnos ? window.POTE_SIM.estado(diaReal()) : {};
    migraQ(o); migraCiclo(o);
    if (r && !o.paleta2 && o.tema === "sistema") o.tema = "escuro";
    S = Object.assign(zero(), o, { paleta2: true });
    /* quem fechou o app no Explorar ou no editor destas atividades volta na tela simples; Novo treino virou uma folha da aba Treino */
    if (S.tela === "novo" || /^(corrida|caminhada|bike)$/.test({ pers: S.persK, explorar: S.expK }[S.tela])) { S.tela = "treino"; S.edNovo = false; }
    if (!(qTot(S.prox || {}) >= META_MINIMA)) {
      const atuais = { ...metasAtuais(), x: { ...S.mods } };
      S.prox = qTot(atuais) >= META_MINIMA ? atuais : zero().prox;
    }
    /* aqui só abre no último dia usado; as viradas de semana e mês ficam para acertaCalendario, no primeiro desenho */
    if (S.ob) migraCadastro();
    poeCalendario(calFixo() ? ISO_CENARIO : S.ob && (S.calDia || S.cadastro) || diaDoApp());
    const valoresFixados = S.ob && fixarLancamentos();
    const silencioMigrado = migraSilencio(S.lemb);
    const silencioRascunhoMigrado = migraSilencio(S.semRasc?.lemb);
    if (valoresFixados || silencioMigrado || silencioRascunhoMigrado) salvar();
  } catch (e) {
    /* o que estava guardado não abre: fica uma cópia intacta ao lado, e a pessoa é avisada antes de recomeçar */
    if (r && !S.ob) { S = zero(); T.avaria = true; try { if (!localStorage.getItem(KEY_AVARIA)) localStorage.setItem(KEY_AVARIA, r); } catch (_) {} }
  }
  if (!S.ob && !S.q) S.q = novoQ("ob");
};
const salvar = () => {
  if (window.poteInativo) return;
  const dados = JSON.stringify(S);
  let ok = true;
  try { localStorage.setItem(KEY, dados); } catch (e) { ok = false; }
  $("#semsalvar").hidden = ok;   // a faixa some sozinha quando volta a gravar
  if (ok) { nuvemMarca(dados.length); acompMarca(); }
  return ok;
};
/* ---------- cópia dos dados: arquivo ou nuvem ----------
   A nuvem recebe um pacote criptografado aqui. A chave sai do código de recuperação, que nunca é enviado (veja servidor-nuvem) */
const NUVEM_URL = "";   // endereço do Worker publicado (….workers.dev). Vazio: a tela avisa que a nuvem ainda não foi ligada
const nuvemUrl = () => NUVEM_URL || (location.hostname === "127.0.0.1" || location.hostname === "localhost" ? "http://127.0.0.1:8768" : "");
const NUVEM_KEY = KEY + "-nuvem", ALFABETO = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const nuvemLe = () => { try { return JSON.parse(localStorage.getItem(NUVEM_KEY) || "null"); } catch (e) { return null; } };
const nuvemPoe = n => { try { if (n) localStorage.setItem(NUVEM_KEY, JSON.stringify(n)); else localStorage.removeItem(NUVEM_KEY); } catch (e) {} };
const codigoLimpo = t => String(t || "").toUpperCase().replace(/^\s*POTE/, "").replace(/O/g, "0").replace(/[IL]/g, "1").replace(/[^0-9A-Z]/g, "");
const codigoVale = c => c.length === 24 && [...c].every(x => ALFABETO.includes(x));
const codigoTx = c => "POTE-" + c.match(/.{4}/g).join("-");
const novoCodigo = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => ALFABETO[b & 31]).join("");
async function nuvemChaves(codigo, sal = "pote-copia-1") {
  const te = new TextEncoder(), base = await crypto.subtle.importKey("raw", te.encode(codigo), "HKDF", false, ["deriveBits", "deriveKey"]);
  const alg = info => ({ name: "HKDF", hash: "SHA-256", salt: te.encode(sal), info: te.encode(info) });
  const hx = async (info, n) => [...new Uint8Array(await crypto.subtle.deriveBits(alg(info), base, n))].map(b => b.toString(16).padStart(2, "0")).join("");
  return { id: await hx("id", 128), prova: await hx("prova", 256), chave: await crypto.subtle.deriveKey(alg("chave"), base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]) };
}
const passaFluxo = async (b, f) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(f)).arrayBuffer());
async function nuvemFecha(txt, chave) {
  let b = new TextEncoder().encode(txt), z = 0;
  if (typeof CompressionStream === "function") { b = await passaFluxo(b, new CompressionStream("gzip")); z = 1; }
  const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, chave, b)), t = new Uint8Array(12 + c.length);
  t.set(iv); t.set(c, 12);
  let bin = ""; for (let i = 0; i < t.length; i += 8192) bin += String.fromCharCode(...t.subarray(i, i + 8192));
  return `1.${z}.${btoa(bin)}`;
}
async function nuvemAbre(dados, chave) {
  const [, z, b64] = dados.split("."), t = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  let b = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: t.subarray(0, 12) }, chave, t.subarray(12)));
  if (z === "1") b = await passaFluxo(b, new DecompressionStream("gzip"));
  return JSON.parse(new TextDecoder().decode(b));
}
async function nuvemPede(rota, corpo) {
  const r = await fetch(`${nuvemUrl()}/${rota}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo), signal: AbortSignal.timeout(20000) });
  const o = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(o.erro || "servidor"), { cod: o.erro, versao: o.versao, em: o.em });
  return o;
}
/* ---------- conta por e-mail, com código e sem senha (veja servidor-contas) ---------- */
const CONTAS_URL = "";   // endereço do Worker publicado. Vazio: o app não pede e-mail
/* na loja, a conta só aparece quando o servidor de contas existir */
const semContas = () => LOJA && !contasUrl();
const contasUrl = () => CONTAS_URL || (/^(127\.0\.0\.1|localhost)$/.test(location.hostname) && /[?&]contas=local(&|$)/.test(location.search) ? "http://127.0.0.1:8769" : "");
const CONTA_KEY = KEY + "-conta";
const contaLe = () => { try { return JSON.parse(localStorage.getItem(CONTA_KEY) || "null"); } catch (e) { return null; } };
const contaPoe = c => { try { if (c) localStorage.setItem(CONTA_KEY, JSON.stringify(c)); else localStorage.removeItem(CONTA_KEY); } catch (e) {} };
async function contaPede(rota, corpo) {
  const r = await fetch(`${contasUrl()}/${rota}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo), signal: AbortSignal.timeout(15000) });
  const o = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(o.erro || "servidor"), { cod: o.erro });
  return o;
}
const CONTA_ERRO = { email: "Confira o e-mail.", codigo: "Código errado. Confira os 6 números.", vencido: "Este código não vale mais. Peça outro.", espera: "Espere um pouco para pedir outro código.", limite: "Muitos pedidos hoje. Tente amanhã.", cheio: "Muitos pedidos hoje. Tente amanhã." };
const contaErroTx = e => CONTA_ERRO[e.cod] || "Não deu para falar com o servidor. Confira a internet e tente de novo.";

/* o treino em andamento fica fora da cópia: ele só existe neste aparelho */
const estadoCopia = () => ({ ...S, wk: null, run: null, rest: null });
let nuvemT = 0, nuvemIndo = null, nuvemTam = 0;
function nuvemMarca(tam) {
  if (!S.ob || S.q || S.run || (tam === nuvemTam && nuvemT)) return;
  const n = nuvemLe(); if (!n?.codigo || n.st === "conflito" || !nuvemUrl()) return;
  nuvemTam = tam; clearTimeout(nuvemT); nuvemT = setTimeout(() => { nuvemT = 0; nuvemEnvia(); }, 20000);
}
function nuvemEnvia(forca) {
  if (nuvemIndo) return nuvemIndo;
  return nuvemIndo = (async () => {
    const n = nuvemLe(); if (!n?.codigo || window.poteInativo) return false;
    try {
      const { id, prova, chave } = await nuvemChaves(n.codigo), txt = JSON.stringify(estadoCopia());
      const r = await nuvemPede("guardar", { id, prova, base: forca ?? n.versao ?? 0, dados: await nuvemFecha(txt, chave) });
      nuvemPoe({ codigo: n.codigo, versao: r.versao, em: r.em, st: "ok" }); return true;
    } catch (e) {
      nuvemPoe({ ...n, st: e.cod === "conflito" ? "conflito" : "erro", ...(e.cod === "conflito" ? { outra: e.versao, outraEm: e.em } : {}) }); return false;
    } finally { nuvemIndo = null; if (T.ps === "copia" && S.tela === "perfil" && !dlg.open) desenhar(); }
  })();
}
/* confere se o conteúdo é mesmo uma cópia do Pote, e se não mistura dados simulados com os de verdade */
function copiaErro(o) {
  if (!o || typeof o !== "object" || o.ob !== true || !Array.isArray(o.novos) || !o.prox || !PLANOS[o.plano] || !ONGS[o.ong]) return "Esta não é uma cópia do Pote.";
  if (!!o.simDia !== !!simAnos || calFixo()) return "Cópias de dados simulados não se misturam com a sua conta.";
  return "";
}
function copiaConfirma(o, volta = null) {
  const er = copiaErro(o); if (er) return abrir("Não deu para usar esta cópia", `<p class="mt">${er}</p>${FECHAR}`);
  T.copia = { o: semHyrox(o), volta };
  const n = o.novos.length, u = o.novos.map(diaDe).sort().at(-1);
  abrir("Usar esta cópia?", `<p class="mt"><b>${n} ${n === 1 ? "treino" : "treinos"}</b>${u ? `, até ${dataAno(u)}` : ""}.</p>${S.ob ? "<p class=\"mt\">Os dados deste aparelho serão trocados pelos da cópia.</p>" : ""}
    <button class="btn" data-a="copiaUsa">Usar a cópia</button><button class="btn b2" data-a="fechar">Voltar</button>`);
}
const NUVEM_ERRO = { nao_encontrada: "Não há cópia com este código. Confira cada letra.", codigo: "Este código não abre a cópia.", grande: "A cópia ficou grande demais.", cheio: "O servidor chegou ao limite de hoje. Tente amanhã." };
const nuvemErroTx = e => NUVEM_ERRO[e.cod] || "Não deu para falar com o servidor. Confira a internet e tente de novo.";
const quandoTx = em => { const d = new Date(em); return `${diaReal(d) === diaReal() ? "hoje" : dataLonga(diaReal(d))} às ${dd(d.getHours())}:${dd(d.getMinutes())}`; };
const copiaRecupera = () => `${nuvemUrl() ? `<label class="rot mt" for="copia-cod">Código de recuperação</label><input id="copia-cod" class="campo" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="POTE-0000-0000"><p id="copia-er" class="erro" role="alert" hidden></p><button class="btn" data-a="nuvemLer">Recuperar da nuvem</button>` : ""}
  <label class="btn b2 filebtn">Abrir arquivo de cópia<input type="file" accept="application/json,.json" data-f="copiaArq" aria-label="Abrir arquivo de cópia"></label>`;
function copiaTela() {
  const n = nuvemLe(), liga = n?.codigo, st = !nuvemUrl() ? ["pe", "Ainda não ligada"] : !liga ? ["pe", "Desligada"] : n.st === "conflito" ? ["pe", "Outro aparelho gravou depois"] : n.st === "erro" ? ["pe", "Sem conexão com a nuvem"] : n.em ? ["co", `Guardada em ${quandoTx(n.em)}`] : ["pe", "Guardando"];
  return `<section class="card" aria-labelledby="cp-n"><h2 id="cp-n">Na nuvem</h2><p class="est ${st[0]} mt" role="status">${st[0] === "co" ? I.certo : I.relogio}${st[1]}</p>
      ${!nuvemUrl() ? `<p class="s p2 mt">Falta publicar o servidor do Pote. Até lá, use a cópia em arquivo.</p>` : !liga ? `<p class="s p2 mt">Seus dados saem deste aparelho já criptografados. Só o seu código abre a cópia.</p><button class="btn" data-a="nuvemLiga">Ligar</button><button class="btn b2" data-a="copiaRec">Já tenho um código</button>`
      : n.st === "conflito" ? `<p class="s mt">A nuvem tem uma cópia de ${quandoTx(n.outraEm)}, feita por outro aparelho.</p><button class="btn" data-a="nuvemPega">Ver a cópia da nuvem</button><button class="btn b2" data-a="nuvemForca">Manter os dados daqui</button>`
      : `<button class="btn" data-a="nuvemJa">Guardar agora</button><button class="btn b2" data-a="nuvemCodigo">Ver meu código</button>`}
      ${liga ? '<button class="lk mt" style="color:var(--erro)" data-a="nuvemDesliga">Desligar e apagar da nuvem</button>' : ""}</section>
    <section class="card mt2" aria-labelledby="cp-a"><h2 id="cp-a">Em arquivo</h2><p class="s p2 mt">Guarde o arquivo e abra no outro celular. Ele não é criptografado.</p>
      <button class="btn b2" data-a="exportar">Salvar arquivo</button><label class="btn b2 filebtn">Abrir arquivo de cópia<input type="file" accept="application/json,.json" data-f="copiaArq" aria-label="Abrir arquivo de cópia"></label></section>
    <p class="s p2 mt">As fotos da Minha Academia não entram na nuvem nem voltam pelo arquivo.</p>`;
}
const P = () => PLANOS[S.plano], TETO = () => P().pote;
/* A parcela usa as condições atuais. Valores registrados ficam congelados no lançamento. */
const metasAtuais = () => S.metasAtuais || META_EXEMPLO;
/* as metas guardadas para o mês que vem são as mesmas deste mês? */
const proxIgual = () => { const a = metasAtuais(), p = S.prox || {}; return (p.g || 0) === (a.g || 0) && (p.r || 0) === (a.r || 0) && MODS.every(m => (p.x?.[m.k] || 0) === (S.mods?.[m.k] || 0)); };
/* nos 7 primeiros dias depois do cadastro, as metas do mês ainda podem ser corrigidas */
const carencia = () => !!S.ob && !S.contaExemplo && !!S.cadastro && DATA_TREINO_ISO <= isoMais(S.cadastro, 7);
const metaSem = () => metasAtuais().g + metasAtuais().r + modsTot(), nMes = () => metaSem() * SEMS;
const emTeste = () => S.testeAte !== null && Date.now() < S.testeAte;
const TESTE_SEM_VALOR = "No teste grátis, o treino conta para a meta e o pote fica igual.";
const TETO_SEM_VALOR = "O treino conta para a meta. O pote já atingiu o teto do mês.";
const ACESSO_SEM_VALOR = "O treino conta para a meta. O pote está parado até você reativar o plano.";
const semValorTx = () => semAcesso() ? ACESSO_SEM_VALOR : TETO_SEM_VALOR;
const centavosAte = k => Math.round(TETO() * 100 * k / Math.max(1, nMes()));
const parcelaEmCentavos = k => centavosAte(k) - centavosAte(k - 1);
const novosComLancamento = () => novosMes().filter(n => !n.teste && !n.extra && !n.manual && !n.semAcesso);
const exemplosDoPote = () => S.contaExemplo ? FEITOS : [];
const centavosAntigos = i => i < nMes() ? parcelaEmCentavos(i + 1) : 0;
function fixarLancamentos() {
  const exemplos = exemplosDoPote();
  let mudou = false;
  if (exemplos.length && !S.centavosExemplo) {
    S.centavosExemplo = exemplos.map((_, i) => centavosAntigos(i));
    mudou = true;
  }
  novosComLancamento().forEach((n, i) => {
    if (n.centavos !== undefined) return;
    n.centavos = centavosAntigos(exemplos.length + i);
    mudou = true;
  });
  return mudou;
}
const lancamentosDoMes = () => exemplosDoPote().map((f, i) => ({
  data: f[0], nome: f[1], tipo: f[2], ong: S.ong0, centavos: S.centavosExemplo?.[i] ?? centavosAntigos(i)
})).concat(novosComLancamento().map((n, i) => ({
  ...n, centavos: n.centavos ?? centavosAntigos(exemplosDoPote().length + i)
})));
const lancs = () => lancamentosDoMes().filter(l => l.centavos > 0).map(l => ({ ...l, v: l.centavos / 100 }));
/* quanto o pote está cheio (0 a 1): treinos do mês que contaram para a meta, sobre a meta do mês */
const nivelPote = () => Math.min(1, (exemplosDoPote().length + novosMes().filter(n => !n.extra && !n.parcial && !n.emPausa && !n.semAcesso && !n.teste && !n.manual).length) / Math.max(1, nMes()));
const pote = k => lancamentosDoMes().reduce((a, l) => a + (!k || l.ong === k ? l.centavos : 0), 0) / 100;
const feitosSem = (tipo, extras = true) => exSem(tipo) + novosSem().filter(n => n.tipo === tipo && (extras || !n.extra)).length;
const semN = () => ativsK().reduce((total, k) => total + ativFeitas(k), 0);
const gymHoje = () => novosHoje().some(n => n.tipo === "gym" && !n.parcial), runFeita = () => novosHoje().some(n => n.tipo === "run" && !n.parcial);
const semanas = () => (S.contaExemplo ? SEMANAS.slice(0, -1) : []).concat(S.contaExemplo ? [] : semHist().map(w => [dataCurta(w.ate), w.n, w.m, w.e])).concat([[dataCurta(DOMINGO), semN(), metaSemAtual(), "atual"]]);
// Os dados antigos guardavam só a melhor série da última sessão.
const cargasSalvas = () => S.cargas || Object.fromEntries(
  Object.entries(S.fim?.top || {}).map(([id, [kg, reps]]) => [id, [[DATA_CENARIO.slice(0, 5), DIA_ANO, kg, reps]]])
);
const numerosDeSerieValidos = (kg, r) => Number.isFinite(kg) && kg >= 0 && kg < 1000 && Number.isSafeInteger(r) && r > 0;
const numerosDaSerie = (x, s) => [x.so ? 0 : num(s.kg), num(s.reps)];
const serieFeita = (x, s) => s.ok && numerosDeSerieValidos(...numerosDaSerie(x, s)) && (x.tempo || repeticoesValidas(num(s.reps)));
const histDe = x => (S.contaExemplo ? x.hist || [] : []).concat(cargasSalvas()[x.id] || [])
  .filter(([, , kg, r]) => numerosDeSerieValidos(kg, r));
/* resumo de um exercício numa sessão: a série mais pesada, o volume e as melhores marcas */
const assistido = id => exBase(id)?.registro === "assist";
/* uma série guardada: [kg, reps], mais o tipo quando é aquecimento ("a") ou drop set ("d", com as quedas) */
const volReg = ([k, q, , dr]) => k * q + (dr || []).reduce((t, [a, r]) => t + a * r, 0);
/* no aparelho que ajuda, a melhor série é a de menor ajuda, e a ajuda não é volume levantado */
const cargaResumo = (regs, id) => { const as = assistido(id), [kg, r] = regs.reduce((m, a) => (as ? a[0] < m[0] : a[0] > m[0]) || a[0] === m[0] && a[1] > m[1] ? a : m);
  return as ? [kg, r, 0, 0, 0] : [kg, r, Math.round(regs.reduce((t, s) => t + volReg(s), 0)), Math.max(...regs.map(([k, q]) => k * q)), Math.max(...regs.map(([k, q]) => rm1(k, q)))]; };
/* o que foi feito em cada exercício, para o Histórico: [id, nome, medida, séries]. Medida: c carga, r repetições, s segundos, m minutos */
const serMedida = x => regDe(x) === "tempo" ? x.min ? "m" : "s" : x.so ? "r" : "c";
const seriesFeitas = () => XS().map((x, e) => [x.id, x.nome, serMedida(x), S.wk.ser[e].filter(s => serieFeita(x, s)).map(s => serReg(x, s))]).filter(x => x[3].length);
const serReg = (x, s) => { const n = numerosDaSerie(x, s), dr = s.tp === "d" && !x.so ? (s.dr || []).map(q => [num(q.kg), num(q.reps)]).filter(q => numerosDeSerieValidos(...q)) : [];
  return s.tp === "a" ? [...n, "a"] : dr.length ? [...n, "d", dr] : n; };
/* as séries que valem de um exercício na sessão: sem aquecimento, somando as vezes em que ele aparece */
const srTrab = (sr, id) => (sr || []).filter(x => x[0] === id).flatMap(x => x[3]).filter(s => s[2] !== "a");
/* a última vez de cada exercício, depois de corrigir ou apagar um treino */
function refazUltimas(velhas) {
  [...new Set(velhas.map(x => x[0]))].forEach(id => {
    const ser = srTrab(velhas, id);
    const u = (S.novos || []).map((n, i) => [diaDe(n), i, srTrab(n.sr, id)]).filter(x => x[2].length).sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1]).at(-1);
    if (u) (S.ultimasSeries ||= {})[id] = copia(u[2]);
    else if (JSON.stringify((S.ultimasSeries?.[id] || []).filter(Boolean)) === JSON.stringify(ser)) delete S.ultimasSeries[id];
  });
}
/* acha na aba Carga o registro que veio desta sessão */
function cargaDaSessao(id, dia, ser) {
  if (!ser.length) return -1;
  const [kg, r] = cargaResumo(ser, id), L = cargasSalvas()[id] || [];
  return L.map(p => isoMais("2025-12-31", p[1]) === dia && p[2] === kg && p[3] === r).lastIndexOf(true);
}
function registraCargas(series) {
  const cargas = S.cargas = cargasSalvas(), ultimas = S.ultimasSeries ||= {};
  Object.entries(series).forEach(([id, registros]) => {
    const registradas = registros.filter(Boolean);
    if (!registradas.length) return;
    /* a série de maior volume e a de maior 1RM nem sempre são a mais pesada: ficam guardadas para o recorde não se repetir */
    (cargas[id] ||= []).push([DATA_CENARIO.slice(0, 5), DIA_ANO, ...cargaResumo(registradas, id)]);
    ultimas[id] = registros;
  });
}
const antDe = x => {
  const ultimas = S.ultimasSeries?.[x.id];
  const validas = ultimas?.map(s => s && numerosDeSerieValidos(...s) ? s : null);
  return validas?.some(Boolean) ? validas : S.contaExemplo ? x.ant : undefined;
};
/* o que foi feito da última vez, a partir da vez em que o exercício aparece no treino */
const antL = x => { const l = antDe(x), d = x.pula ? l?.slice(x.pula) : l; return d?.length ? d : l; };
/* próxima carga (Pro): se todas as séries de trabalho da última vez bateram a meta de repetições na mesma carga, sugere subir um passo.
   O passo vem do aparelho e a pessoa pode trocar em Opções. No aparelho que ajuda (assistido), evoluir é tirar peso da ajuda */
const PASSO_EQ = { ba: 2.5, ez: 2.5, ha: 2, kb: 4, an: 2.5, mq: 5, cb: 5, sm: 5 }, PASSOS_KG = [1, 2, 2.5, 4, 5, 10];
const passoDe = x => S.passos?.[exCanon(x.id)] || PASSO_EQ[exBase(x.id)?.equip] || x.passo || 2.5;
function cargaSugerida(x, e) {
  if (!temPro() || !S.wk || x.so || x.tempo) return null;
  const ult = S.ultimasSeries?.[x.id] && antL(x), plano = (x.plano?.ser || []).filter(p => p.tp !== "a"), ss = S.wk.ser[e];
  if (!ult || !ult.length || ult.some(s => !s || !numerosDeSerieValidos(...s)) || ult.length < plano.length) return null;
  const assist = assistido(x.id), kg = (assist ? Math.min : Math.max)(...ult.map(s => s[0])), trab = ult.filter(s => s[0] === kg);
  if (!(kg > 0) || trab.length < plano.length) return null;
  const meta = i => { const p = plano[Math.min(i, plano.length - 1)]; return p ? num(x.plano.faixa && p.r2 ? p.r2 : p.r) : 0; };
  if (!trab.every(([, r], i) => meta(i) > 0 && r >= meta(i))) return null;
  const novo = Math.round((assist ? kg - passoDe(x) : kg + passoDe(x)) * 100) / 100;
  if (novo <= 0 || novo >= 1000) return null;
  const faltam = ss.filter(q => q.tp !== "a" && !q.ok), jaFoi = q => { const v = num(q.kg); return assist ? v <= novo : v >= novo; };
  if (!faltam.length || faltam.every(jaFoi)) return null;
  const reps = trab.map(([, r]) => r), feito = reps.every(r => r === reps[0]) ? `${reps.length} × ${reps[0]}` : `${reps.slice(0, -1).join(", ")} e ${reps.at(-1)}`;
  return { kg: novo, de: kg, assist, porque: `Você fez ${feito} com ${kgf(kg)} kg${assist ? " de ajuda" : ""}`, tx: assist ? `Baixar a ajuda para ${kgf(novo)} kg` : `Subir para ${kgf(novo)} kg` };
}
/* nota do exercício: fica guardada pelo exercício, para voltar em qualquer treino; na rotina salva, muda na hora */
function guardaNota(it, t) {
  it.nota = t;
  const id = exCanon(it.id), S0 = S.notas ||= {}; if (t) S0[id] = t; else delete S0[id];
  const l = (S.treinos || []).find(q => q.id === S.wk?.tid)?.l, i = l ? l.findIndex(q => exCanon(q.id) === id) : -1;
  if (i >= 0) { l[i] = itNorm(fichaK(), l[i]); l[i].nota = t; }
}
/* treino parado: depois de 2 h sem registrar série, o relógio volta para a última série (ou para o tempo mínimo da ficha, se ela veio antes) */
const PARADO = 2 * 3600000;
const ultWk = () => S.wk.ult || S.wk.ini, wkParado = () => !!S.wk && Date.now() - ultWk() > PARADO;
const tempoWk = () => {
  if (!S.wk) return 0;
  const ate = em => (em - S.wk.ini) / 1000 + S.wk.mais, t = ate(Date.now());
  return Math.min(3600 * 5, wkParado() ? Math.max(ate(ultWk()), Math.min(t, tMin())) : t);
};
/* série registrada: quem volta depois de uma parada longa continua do tempo que estava na tela */
function tocaWk() {
  const agora = Date.now();
  if (wkParado()) S.wk.mais = tempoWk() - (agora - S.wk.ini) / 1000;
  S.wk.ult = agora;
}
/* ficou aberto de um dia para o outro e ninguém mexeu mais nele */
const abertoDeOutroDia = () => !calFixo() && (S.wk ? !!S.wk.dia && S.wk.dia < diaReal() && wkParado()
  : !!S.run?.dia && S.run.dia < diaReal() && S.run.st === "pausado" && Date.now() - (S.run.visto || S.run.anc) > PARADO);
const feitas = () => S.wk ? XS().reduce((n, x, e) => n + S.wk.ser[e].filter(s => serieFeita(x, s)).length, 0) : 0;
/* série nova começa com o que foi feito na mesma série da última vez; uma série a mais repete a última */
const novaSer = (x, i) => { const anteriores = antL(x), p = x.plano && x.plano.ser[i], w = x.plano ? x.plano.ser.slice(0, i).filter(q => q.tp !== "a").length : i, a = anteriores?.[Math.min(w, anteriores.length - 1)];
  return { kg: x.so ? "" : p && p.kg ? p.kg : a ? p?.tp === "a" ? kgf(Math.round(a[0] / 2 / 2.5) * 2.5) : kgf(a[0]) : "", reps: p ? (p.t ? String(x.min ? Math.max(1, Math.round(segDe(p.t) / 60)) : segDe(p.t)) : p.r || "") : a ? String(a[1]) : "", ok: false, ...(p && p.tp ? { tp: p.tp } : {}), ...(p && p.tp === "d" && !x.so ? { dr: novasQuedas() } : {}) }; };
/* drop set: a série guarda a carga inicial e as quedas (kg e reps de cada uma) */
const novasQuedas = () => [{ kg: "", reps: "" }, { kg: "", reps: "" }];
const quedaSug = (q, n) => { const k = num(q.kg); return k > 0 ? kgf(Math.max(2.5, Math.round(k * Math.max(.2, 1 - .2 * (n + 1)) / 2.5) * 2.5)) : ""; };
/* sequência: semanas com a meta cumprida. A pausa congela; a proteção do plano cobre a semana até 08/11. No Básico, essa semana zerou */
const seqAnt = () => S.contaExemplo ? (P().prot ? 5 : 0) : semHist().reduce((a, w) => w.e === "pausa" ? a : w.e === "prot" || w.m > 0 && w.n >= w.m ? a + 1 : 0, 0);
/* a semana atual entra na sequência quando a meta dela é cumprida */
const seq = () => seqAnt() + (S.ob && !S.pausa && semN() >= metaSemAtual() && metaSemAtual() > 0 ? 1 : 0);
const ptsSem = () => 50 * (exSem() + novosSem().filter(n => !n.extra).length);
const proxValor = () => {
  if (semAcesso()) return 0;
  const lancamentos = lancamentosDoMes();
  const saldo = lancamentos.reduce((a, l) => a + l.centavos, 0);
  const disponivel = Math.max(0, Math.round(TETO() * 100) - saldo);
  return Math.min(disponivel, parcelaEmCentavos(lancamentos.length + 1)) / 100;
};
const ongDoTreino = treino => treino?.ong || S.ong;
const metaDaAtivCumprida = k => ativFeitas(k) >= ativMeta(k);
const META_ATIV_CUMPRIDA = "A meta da modalidade já foi atingida.";
function impactoDoTreino(teste, valor, ong, metaCumprida, parado = semAcesso()) {
  const impacto = teste ? (metaCumprida ? "O pote fica igual no teste grátis." : TESTE_SEM_VALOR)
    : parado ? (metaCumprida ? "O pote está parado até você reativar o plano." : ACESSO_SEM_VALOR)
    : valor === 0 ? (metaCumprida ? "O pote já atingiu o teto do mês." : TETO_SEM_VALOR)
    : `${brl(valor)} ${ONGS[ong].para}.`;
  return metaCumprida ? `${META_ATIV_CUMPRIDA} ${impacto}` : impacto;
}
function seriesDaFicha() {
  const o = {};
  XS().forEach((x, e) => (o[x.id] ||= []).push(...S.wk.ser[e].filter(s => s.tp !== "a").map(s => serieFeita(x, s) ? serReg(x, s) : null)));
  return o;
}
/* volume do treino aberto: kg × repetições, com as quedas. Aquecimento e aparelho que ajuda ficam fora */
const contaVol = (x, q) => q.tp !== "a" && !x.so && regDe(x) !== "tempo" && !assistido(x.id) && serieFeita(x, q);
const volumeWk = () => S.wk ? Math.round(XS().reduce((t, x, e) => t + S.wk.ser[e].filter(q => contaVol(x, q)).reduce((a, q) => a + volReg(serReg(x, q)), 0), 0)) : 0;
function encerraFicha(msg) {
  S.wk = S.rest = S.ptG = null;
  S.tela = "inicio"; desenhar(true); dizer(msg);
}
function registraTreino(nome, tipo, ong, teste = emTeste(), medicao = {}) {
  const k = tipo === "gym" ? "academia" : tipo === "run" ? "corrida" : tipo;
  if (feitoHoje(k) || !vale(k)) {
    const fora = !feitoHoje(k);
    S.novos.push({ data: DATA_CENARIO.slice(0, 5), dia: DATA_TREINO_ISO, nome, tipo, ong, teste, emPausa: !!S.pausa, extra: true, ...(fora ? { fora: true } : {}), ...medicao });
    S.ultimoTreino = { nome, valor: 0, ong, extra: true, fora };
    return fora ? "Hoje não estava combinado para esta atividade: entrou como extra. A meta e o pote ficam iguais." : "Treino extra registrado. A meta e o pote ficam iguais.";
  }
  fixarLancamentos();
  const valor = teste ? 0 : proxValor(), metaCumprida = metaDaAtivCumprida(k);
  S.novos.push({ data: DATA_CENARIO.slice(0, 5), dia: DATA_TREINO_ISO, nome, tipo, ong, teste, emPausa: !!S.pausa,
    centavos: Math.round(valor * 100), ...(semAcesso() ? { semAcesso: true } : {}), ...medicao });
  S.ultimoTreino = { nome, valor, ong, teste, metaCumprida, semAcesso: semAcesso() };
  return `Treino registrado. ${impactoDoTreino(teste, valor, ong, metaCumprida)}`;
}
/* plano encerrado: a pessoa segue registrando treinos e refeições, sem nenhum benefício dos planos */
const temPro = () => S.plano !== "basico" && !semAcesso();
const protPlano = () => semAcesso() ? 0 : P().prot;
const SO_COM_PLANO = "Seu plano terminou. Este recurso volta quando você reativar.";
const avisoSemPlano = oq => abrir(`${oq} faz parte dos planos`, `<p class="mt">${SO_COM_PLANO}</p><button class="btn" data-a="reativar">Reativar o plano</button>${FECHAR}`);
/* treino feito fora do app: só hoje, só atividade que ainda falta, sem valor para a ONG */
const REGRA_MANUAL = "Só dá para registrar o treino de hoje. Ele conta para a meta quando a atividade ainda falta na semana; se não, entra como extra. O pote só recebe treinos acompanhados pelo app.";
const regPendentes = () => ativsK().filter(k => vale(k) && !feitoHoje(k) && ativFeitas(k) < ativMeta(k));
/* dia livre, meta cumprida ou segundo treino do dia: dá para registrar, como extra */
const regConta = k => regPendentes().includes(k);
const regTodas = () => { const p = regPendentes(); return p.concat(ativsK().filter(k => !p.includes(k))); };
const regCampo = (k, modo) => FICHAS[k] ? { rot: "Duração (min)", min: Math.ceil(tMinDe(k) / 60), max: 360, un: "min" }
  : k === "bike" && modo === "indoor" ? { rot: "Tempo de bike parada (min)", min: 20, max: 360, un: "min" }
  : CARDIO[k].tempo ? { rot: "Duração (min)", min: CARDIO[k].min / 60, max: 360, un: "min" }
  : k === "natacao" ? { rot: "Distância (m)", min: CARDIO[k].min, max: 10000, un: "m" } : { rot: "Distância (km)", min: CARDIO[k].min / 1000, max: k === "bike" ? 300 : 100, un: "km" };

