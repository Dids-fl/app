/* ---------- aba Amigos: a turma, as 10 disputas da semana e os treinos de quem está nela ----------
   Tudo recomeça na segunda. As disputas são só entre as pessoas da turma e não mexem no pote nem na meta.
   Sem o servidor de contas, um celular não vê os treinos do outro: na conta de verdade, a turma tem só você.
   Pedro, Júlia e Rafa são de mentira e só aparecem na conta de exemplo e nos dados simulados */
const TURMA_EXEMPLO = { nome: "Turma da manhã", ex: true };
/* [dia, tipo, minutos, kg, séries, km, recordes, nome, hora, comemorações] */
const AMIGOS_EXEMPLO = [
  { k: "a1", nome: "Pedro", sobre: "Lima", base: 4150,
    sem: [[0, "g", 50, 2600, 14, 0, 0, "Peito", 18, 2], [2, "b", 70, 0, 0, 24, 1, "Pedal", 6, 3], [4, "g", 45, 2300, 13, 0, 1, "Pernas", 18, 1], [5, "c", 20, 0, 0, 2.4, 1, "Corrida", 8, 1]],
    ant: [[1, "g", 45, 2200, 12, 0, 0, "Peito", 18, 1], [3, "b", 60, 0, 0, 20, 0, "Pedal", 6, 2], [5, "g", 45, 2100, 12, 0, 0, "Pernas", 9, 1]] },
  { k: "a2", nome: "Júlia", sobre: "Souza", base: 1700,
    sem: [[1, "n", 40, 0, 0, 0, 1, "Natação", 7, 2], [2, "g", 35, 1500, 9, 0, 0, "Costas", 19, 1], [2, "c", 45, 0, 0, 7.2, 0, "Corrida", 7, 2], [3, "p", 40, 0, 0, 0, 0, "Pilates", 12, 1], [5, "c", 50, 0, 0, 8.3, 1, "Corrida", 17, 2], [6, "b", 45, 0, 0, 13, 0, "Pedal", 9, 1]],
    ant: [[1, "c", 50, 0, 0, 8, 1, "Corrida", 7, 2], [3, "p", 40, 0, 0, 0, 0, "Pilates", 12, 1], [4, "c", 52, 0, 0, 8, 0, "Corrida", 7, 1], [6, "n", 45, 0, 0, 0, 0, "Natação", 9, 1]] },
  { k: "a3", nome: "Rafa", sobre: "Costa", base: 16500,
    sem: [[0, "g", 60, 3900, 18, 0, 0, "Pernas", 20, 1], [1, "g", 55, 3600, 17, 0, 0, "Peito", 20, 2], [2, "c", 35, 0, 0, 5.1, 0, "Corrida", 20, 1], [3, "g", 60, 4100, 19, 0, 0, "Costas", 20, 3], [5, "g", 50, 3300, 15, 0, 0, "Costas", 16, 1], [5, "b", 50, 0, 0, 19, 0, "Pedal", 18, 1]],
    ant: [[0, "g", 65, 3600, 17, 0, 1, "Pernas", 20, 2], [1, "g", 60, 3400, 16, 0, 0, "Peito", 20, 1], [2, "b", 100, 0, 0, 26, 0, "Pedal", 18, 3], [3, "g", 65, 3500, 17, 0, 0, "Costas", 20, 1], [4, "g", 55, 3300, 16, 0, 0, "Pernas", 20, 1]] }];
/* a sua semana na conta de exemplo: os treinos de antes de hoje */
const EU_EXEMPLO = { base: 11700,
  sem: [[0, "g", 45, 3200, 16, 0, 1, "Pernas", 18, 2], [0, "c", 25, 0, 0, 3.1, 0, "Corrida", 7, 1], [1, "g", 40, 2700, 14, 0, 0, "Peito", 18, 1], [1, "n", 30, 0, 0, 0, 0, "Natação", 12, 1], [1, "p", 30, 0, 0, 0, 0, "Pilates", 7, 2], [3, "g", 50, 3600, 17, 0, 0, "Costas", 18, 2], [4, "c", 30, 0, 0, 4.2, 1, "Corrida", 7, 1], [4, "b", 40, 0, 0, 11, 0, "Pedal", 19, 2], [5, "g", 45, 2900, 15, 0, 0, "Peito", 9, 3], [5, "n", 35, 0, 0, 0, 0, "Natação", 11, 2]],
  ant: [[0, "g", 45, 3000, 15, 0, 0, "Pernas", 18, 1], [1, "c", 28, 0, 0, 3.4, 0, "Corrida", 7, 1], [2, "g", 45, 3100, 15, 0, 0, "Peito", 18, 2], [4, "g", 40, 2800, 14, 0, 1, "Costas", 18, 2], [5, "b", 45, 0, 0, 12, 0, "Pedal", 9, 1], [6, "c", 40, 0, 0, 5, 0, "Corrida", 9, 1]] };
/* nas bolinhas: primeira letra do nome e do sobrenome, com ponto (P.L.). Quem escreveu tudo no nome vale pela última palavra */
const iniciais = (nome, sobre) => { const n = String(nome || "").trim().split(/\s+/), l = t => (String(t || "").match(/\p{L}/u)?.[0] || "").toUpperCase();
  return [l(n[0]), l(sobre) || (n.length > 1 ? l(n.at(-1)) : "")].filter(Boolean).map(x => x + ".").join(""); };
const turmaDemo = () => !!S.contaExemplo || simAnos;
/* turma guardada: { nome, ex } (ex = com as pessoas de exemplo). null = saiu; sem nada = nunca mexeu */
const turma = () => { const t = S.turma === undefined ? turmaDemo() ? TURMA_EXEMPLO : null : S.turma; return t && t.ex && !turmaDemo() ? null : t; };
/* até 4 pessoas por turma: é quanto cabe na cena. O servidor de contas terá de conferir o mesmo limite ao aceitar um convite.
   S.turma é a aberta e S.turma2 a outra: 1 no Básico e sem plano, 2 no Pro e no Solidário */
const TURMA_MAX = 4;
/* quem criou a turma muda o nome e tira pessoas. Na conta de exemplo, foi você */
const turmaMinha = () => { const t = turma(); return !!t && t.criou !== false; };
/* código do convite, sem letras que se confundem (0 e O, 1 e I) */
const TM_LETRAS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const turmaCodigo = () => { const t = turma(); if (!t) return ""; if (t.cod) return t.cod;
  const n = crypto.getRandomValues(new Uint8Array(6)); S.turma = { ...t, cod: t.ex ? "MANHA7" : [...n].map(x => TM_LETRAS[x % 32]).join("") }; return S.turma.cod; };
const turma2 = () => { const t = S.turma2; return turma() && t && !(t.ex && !turmaDemo()) ? t : null; };
const turmasMax = () => temPro() ? 2 : 1;
const turmasCheias = () => !!turma() && (turma2() ? 2 : 1) >= turmasMax();
const turmaCheia = () => turmaPessoas(false).length >= TURMA_MAX;
/* a turma nova fica aberta e a de antes vira a outra. troca: sai da que está aberta */
function turmaPoe(t, troca) { const de = turma(); S.turma2 = troca || !de ? turma2() : de; S.turma = t; T.tmI = 0; T.tmAnt = false; }
const TM_CONVITE = '<button class="btn b2" data-a="tmCodigo">Tenho um convite</button>';
const avisoTurmas = () => abrir(temPro() ? "Você já está em 2 turmas" : semAcesso() ? "Sem plano, é 1 turma" : "O Básico tem 1 turma",
  `<p class="mt">${temPro() ? "Para participar de outra, saia de uma delas." : `Você está na ${esc(turma().nome)}. Com o Pro ou o Solidário, dá para participar de 2.`}</p>${temPro() ? "" : semAcesso() ? '<button class="btn" data-a="reativar">Reativar o plano</button>' : '<button class="btn" data-a="limPlanos">Ver planos</button>'}${TM_CONVITE}${FECHAR}`);
/* os seus treinos, do mais antigo ao mais novo, com as medidas que valem nas disputas */
/* a conta fica guardada enquanto os treinos forem os mesmos: a assinatura tem tudo o que ela lê de cada treino */
let meusProntos = { dia: "", de: [], l: [] };   // dia: o de hoje e o tipo de conta, que mudam a data dos registros antigos
const MEUS_CAMPOS = ["dia", "data", "tipo", "parcial", "vol", "exs", "t", "dur", "m", "manual", "medida", "nser", "nrec", "nome"];
function turmaMeus() {
  const de = (S.novos || []).flatMap(n => MEUS_CAMPOS.map(c => n[c]));
  const dia = DATA_TREINO_ISO + !!S.contaExemplo;
  if (meusProntos.dia !== dia || meusProntos.de.length !== de.length || de.some((v, i) => v !== meusProntos.de[i])) meusProntos = { dia, de, l: turmaMeusConta() };
  return meusProntos.l;
}
function turmaMeusConta() {
  const maior = {}, vols = []; let velhos = 0;
  return (S.novos || []).filter(n => !n.parcial).map((n, i) => ({ n, i, dia: diaDe(n) })).sort((a, b) => a.dia.localeCompare(b.dia) || a.i - b.i).map(({ n, i, dia }) => {
    const t = CENAS.TIPO[n.tipo] || "g", md = medidasSessao(n), km = Math.round(md.m / 10) / 100, ini = isoMais(dia, -28);
    let kg = Math.round(volDe(n));
    /* erro de digitação não ganha disputa: treino com mais que o dobro do seu maior volume das últimas 4 semanas fica de fora */
    while (velhos < vols.length && vols[velhos][0] < ini) velhos++;   // os treinos vêm em ordem: o que passou de 4 semanas não volta
    const perto = vols.slice(velhos).filter(v => v[0] < dia).map(v => v[1]);
    if (perto.length > 2 && kg > 2 * Math.max(...perto)) kg = 0;
    if (kg) vols.push([dia, kg]);
    /* recorde: os da ficha, contados no fim do treino, ou a maior distância daquela atividade */
    const rec = (n.nrec || 0) + (km && maior[t] && km > maior[t] ? 1 : 0);
    if (km > (maior[t] || 0)) maior[t] = km;
    return { dia, t, min: Math.round(md.t / 60), kg, ser: n.nser || 0, km, rec, nome: n.nome, id: "V-" + dia + "-" + i };
  });
}
/* as pessoas da turma com a semana que começa em `seg`: a chave "V" é você */
function turmaPessoas(ant) {
  const seg = ant ? isoMais(SEGUNDA, -7) : SEGUNDA, tu = turma(), meus = turmaMeus(), ate = ant ? 6 : HOJE_D;
  const linhas = (k, l) => l.map(([d, t, min, kg, ser, km, rec, nome, hora, palmas], i) => ({ dia: isoMais(seg, d), d, t, min, kg, ser, km, rec, nome, hora, palmas, id: `${k}-${isoMais(seg, d)}-${i}` })).filter(x => x.d <= ate);
  const soma = (de, a) => meus.filter(x => x.dia >= de && x.dia < a).reduce((s, x) => s + x.kg, 0);
  const semanas = [1, 2, 3, 4].map(n => soma(isoMais(seg, -7 * n), isoMais(seg, 7 - 7 * n))).filter(Boolean);
  const media = semanas.length ? semanas.reduce((a, b) => a + b, 0) / semanas.length : 0;
  const ex = S.contaExemplo && EU_EXEMPLO;
  const eu = { k: "V", nome: "Você", eu: true, criou: true, base: ex ? ex.base : media,
    treinos: (ex ? linhas("V", ant ? ex.ant : ex.sem.filter(t => t[0] < HOJE_D)) : []).concat(meus.filter(x => x.dia >= seg && x.dia < isoMais(seg, 7)).map(x => ({ ...x, d: diaSem(x.dia) }))) };
  return [eu].concat((tu?.ex ? AMIGOS_EXEMPLO.filter(a => !tu.fora?.includes(a.k)) : []).map(a => ({ k: a.k, nome: a.nome, sobre: a.sobre, criou: a.criou, base: a.base, treinos: linhas(a.k, ant ? a.ant : a.sem) })))
    .map((p, i) => ({ ...p, letra: p.eu ? iniciais(S.nome, S.sobrenome) || "V" : iniciais(p.nome, p.sobre), cor: CENAS.COR[i ? 1 + (i - 1) % 3 : 0], sem: p.treinos.map(x => [x.d, x.t, x.min, x.kg, x.ser, x.km, x.rec]) }));
}
const somaT = (p, c, f = () => true) => +p.treinos.filter(f).reduce((a, x) => a + (x[c] || 0), 0).toFixed(1);
const plural = (v, s, p) => `${v} ${v === 1 ? s : p}`;
const tempoTx = m => { const h = Math.floor(m / 60), r = Math.round(m % 60); return h ? `${h}h${r ? String(r).padStart(2, "0") : ""}` : `${r} min`; };
const kmTx = v => `${CENAS.num(v)} km`, pcTx = v => `${v}%`;
/* [chave, nome, medida de uma pessoa, como se escreve, regra] */
const DISPUTAS = [
  ["treinos", "Treinos", p => p.treinos.length, v => plural(v, "treino", "treinos"), "Conta cada treino registrado na semana."],
  ["dias", "Dias ativos", p => new Set(p.treinos.map(x => x.d)).size, v => plural(v, "dia", "dias"), "Conta os dias com pelo menos um treino."],
  ["tempo", "Tempo", p => somaT(p, "min"), tempoTx, "Soma o tempo de todos os treinos."],
  ["volume", "Volume", p => somaT(p, "kg"), v => CENAS.kg(v), "Peso vezes repetições. Cargas muito acima do seu normal ficam de fora.", "Sua primeira carga"],
  ["series", "Séries", p => somaT(p, "ser"), v => plural(v, "série", "séries"), "Conta as séries concluídas.", "Sua primeira série"],
  ["recordes", "Recordes", p => somaT(p, "rec"), v => plural(v, "recorde", "recordes"), "Cada recorde pessoal batido vale uma medalha.", "Seu primeiro recorde"],
  ["evolucao", "Evolução", p => p.base ? Math.round(somaT(p, "kg") / p.base * 100) : 0, pcTx, "Compara com a sua média das últimas 4 semanas. 100% é igualar a média.", "Sua primeira carga"],
  ["ape", "A pé", p => somaT(p, "km", x => x.t === "c"), kmTx, "Soma caminhada e corrida.", "Seu primeiro km a pé"],
  ["pedal", "Pedal", p => somaT(p, "km", x => x.t === "b"), kmTx, "Soma os quilômetros de bicicleta.", "Seu primeiro pedal"],
  ["percurso", "Maior percurso", p => Math.max(0, ...p.treinos.filter(x => x.t === "c").map(x => x.km)), kmTx, "Vale a maior distância a pé de uma vez só.", "Seu primeiro percurso"]];
/* menor régua possível de cada cena, para a primeira semana de uma turma */
const REGUA_MIN = { te: 60, ma: 1000, se: 10, pe: 3, bi: 5, pc: 3 };
const REGUA_DE = { te: "tempo", ma: "volume", se: "series", pe: "ape", bi: "pedal", pc: "percurso" };
/* na cena cabem quatro: quem lidera, você e quem está mais perto de você. Na lista vão todos */
function turmaNaCena(l) {
  if (l.length <= 4) return l;
  const i = l.findIndex(p => p.eu), fica = new Set([0, i]);
  for (let d = 1; fica.size < 4; d++) [i - d, i + d].forEach(j => { if (l[j] && fica.size < 4) fica.add(j); });
  return l.filter((_, j) => fica.has(j));
}
function disputa([id, nome, mede, fm, regra, falta = "Seu primeiro treino"], pessoas, ant) {
  const l = pessoas.map(p => ({ ...p, v: mede(p) })).sort((a, b) => b.v - a.v || !!b.eu - !!a.eu);
  l.forEach(p => { p.p = p.v ? 1 + l.filter(q => q.v > p.v).length : 0; p.tx = p.v ? fm(p.v) : ant ? "Não fez" : "Ainda não"; });
  const eu = l.find(p => p.eu), acima = l.filter(p => p.v > eu.v).at(-1), abaixo = l.find(p => p.v < eu.v), junto = l.filter(p => p.v === eu.v && !p.eu).map(p => p.nome);
  const dif = v => id === "evolucao" ? plural(Math.round(v), "ponto", "pontos") : fm(+v.toFixed(1));
  const frase = !eu.v ? id === "evolucao" && !eu.base ? "Aparece na próxima semana" : ant ? "Você não fez nesta semana" : `${falta} entra aqui`
    : acima ? `${dif(acima.v - eu.v)} atrás de ${acima.nome}` : junto.length ? `Empate com ${junto.join(" e ")}` : abaixo ? `${dif(eu.v - abaixo.v)} à frente de ${abaixo.nome}` : "Convide um amigo para disputar";
  return { id, nome, regra, l, eu, frase };
}
/* tudo da tela de uma vez. As cenas são pesadas de montar: ficam guardadas enquanto os números forem os mesmos */
let cenasProntas = { chave: "", svg: {} };
function turmaSemana(ant) {
  const passada = turmaPessoas(true), pessoas = ant ? passada : turmaPessoas(false), regua = {};
  Object.entries(REGUA_DE).forEach(([k, id]) => { const mede = DISPUTAS.find(d => d[0] === id)[2]; regua[k] = Math.max(REGUA_MIN[k], ...passada.map(mede)); });
  const dia = ant ? 6 : HOJE_D, L = DISPUTAS.map(d => disputa(d, pessoas, ant));
  const chave = JSON.stringify([dia, regua, pessoas.map(p => [p.k, p.letra, p.nome, p.base, p.sem])]);
  if (cenasProntas.chave !== chave) cenasProntas = { chave, svg: {} };
  const guarda = cenasProntas.svg;
  const cena = i => guarda[i] ||= (d => { const na = turmaNaCena(d.l), ks = pessoas.length > 4 ? na : pessoas; return CENAS.desenha(d.id, d.nome, ks, dia, regua); })(L[i]);
  return { L, cena, pessoas };
}
const ICM = ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>');
const tmBola = p => `<span class="tm-in${p.cor ? " c" : ""}"${p.cor ? ` style="background:${p.cor}"` : ""} aria-hidden="true">${esc(p.letra)}</span>`;
const tmPessoas = n => plural(n, "pessoa", "pessoas");
const tmTopo = subt => `<div class="tm-cab"><h1 tabindex="-1"><button data-a="tmTurma"><b>${esc(turma().nome)}${I.seta}</b><span class="p2">${subt}</span></button></h1>${turmaCheia() ? "" : `<button class="lk" data-a="tmConvida" aria-label="Convidar amigos">${I.mais}<span>Convidar</span></button>`}</div>
  <div class="abas" role="group" aria-label="Mostrar">${[["disputas", "Disputas"], ["treinos", "Treinos"]].map(([v, l]) => `<button data-a="tmAba" data-v="${v}" aria-pressed="${(T.tmAba || "disputas") === v}">${l}</button>`).join("")}</div>`;
function amigosTela() {
  if (T.tmTela === "codigo") return tmCodigo();
  if (T.tmTela === "convite" && turmaDemo()) return tmConvite();
  if (!turma() || T.tmTela === "nova" && !turmasCheias()) return tmCriar();
  if (turma2() && turmasMax() < 2) return tmEscolhe();
  return T.tmTela === "turma" ? tmQuem() : T.tmAba === "treinos" ? tmTreinos() : tmDisputas();
}
const tmLetras = () => CENAS.abertura(["J.S.", "R.C.", "P.L.", iniciais(S.nome, S.sobrenome) || "V"]);
/* o plano mudou e sobrou uma turma: a pessoa escolhe com qual fica */
const tmEscolhe = () => `<h1 tabindex="-1">Com qual turma você fica?</h1><p class="p2">${semAcesso() ? "Sem plano, você participa" : "No Básico, você participa"} de 1 turma.</p>
  <div class="lis mt2">${linha("tmFica", "1", I.pessoas, esc(turma().nome))}${linha("tmFica", "2", I.pessoas, esc(turma2().nome))}</div>
  <button class="btn b2 mt2" data-a="${semAcesso() ? "reativar" : "planos"}">${semAcesso() ? "Reativar o plano" : "Ver planos"}</button>`;
const tmCriar = () => `${turma() ? tmVolta : ""}<h1 tabindex="-1">${turma() ? "Outra turma" : "Amigos"}</h1>${tmLetras()}<h2>Treine com a sua turma</h2><p class="p2">Até ${TURMA_MAX} pessoas, em 10 disputas por semana.</p>
  <label class="rot" for="tmNome">Nome da turma</label><input id="tmNome" class="campo" data-enter="*" maxlength="24" autocomplete="off" placeholder="Turma da manhã">
  <button class="btn mt2" data-a="tmCria">${I.mais}Convidar amigos</button><button class="btn b2 mt" data-a="tmCodigo">Tenho um convite</button>`;
const tmVolta = `<div class="qtopo"><button data-a="tmVolta" aria-label="Voltar aos Amigos">${I.voltar}</button></div>`;
const tmCodigo = () => `${tmVolta}<h1 tabindex="-1">Entrar na turma</h1><label class="rot" for="tmCod">Código do convite</label><input id="tmCod" class="campo" data-enter="*" aria-describedby="tmCodEr" maxlength="12" autocomplete="off" autocapitalize="characters" placeholder="MANHA7"><p id="tmCodEr" class="erro" role="alert" hidden></p>
  <button class="btn mt2" data-a="tmCodOk">Continuar</button><p class="p2 mt2">Se você recebeu um link, é só abrir.</p>`;
const tmConvite = () => `${tmVolta}${tmLetras()}<h1 tabindex="-1">${TURMA_EXEMPLO.nome}</h1><p class="p2">${listaE([1, 2, 0].map(i => `${AMIGOS_EXEMPLO[i].nome} ${AMIGOS_EXEMPLO[i].sobre}`))} já estão aqui</p>
  <button class="btn mt2" data-a="tmEntra">Entrar grátis</button><button class="btn b2 mt" data-a="tmVolta">Agora não</button><p class="p2 mt2">A turma vê seu nome, seus treinos e seus resultados.</p>`;
function tmQuem() {
  const l = turmaPessoas(false);
  return `${tmVolta}<h1 tabindex="-1">${esc(turma().nome)}</h1><p class="p2">${l.length} de ${TURMA_MAX} pessoas</p>
  <ul class="card tm-lista">${l.map(p => `<li class="tm-l f${p.eu ? " eu" : ""}">${tmBola(p)}<b>${esc(p.nome)}</b>${p.eu ? `<span class="p2">${turmaMinha() ? "Criou a turma" : ""}</span>` : turmaMinha() ? `<button class="ib" data-a="tmTira" data-v="${p.k}" aria-label="Tirar ${esc(p.nome)} da turma">${I.tirar}</button>` : "<span></span>"}</li>`).join("")}</ul>
  ${l.length < TURMA_MAX ? `<button class="btn mt" data-a="tmConvida">${I.mais}Convidar amigos</button>` : ""}
  <div class="lis mt2">${turmaMinha() ? linha("tmNomeAbre", "", IC_LAPIS, "Mudar o nome") : ""}${turma2() ? linha("tmMuda", "", I.pessoas, esc(turma2().nome), "Abrir") : linha("tmNova", "", I.mais, "Outra turma", temPro() ? "" : "No Pro")}</div><button class="btn b2 mt2" data-a="tmSai">Sair da turma</button>`;
}
function tmTreinos() {
  const L = turmaPessoas(false).concat(turmaPessoas(true)).flatMap(p => p.treinos.map(x => ({ ...x, p }))).filter(x => x.dia > isoMais(DATA_TREINO_ISO, -7))
    .sort((a, b) => b.dia.localeCompare(a.dia) || (b.hora ?? 24) - (a.hora ?? 24)), dias = [];
  L.forEach(x => { const g = dias.at(-1); if (g && g[0] === x.dia) g[1].push(x); else dias.push([x.dia, [x]]); });
  const item = x => { const on = !!S.palmas?.[x.id], n = (x.palmas || 0) + on, med = x.km ? kmTx(x.km) : x.min ? tempoTx(x.min) : "";
    return `<li class="tm-l f${x.p.eu ? " eu" : ""}">${tmBola(x.p)}<span><b>${esc(x.p.nome)}</b><span class="p2">${esc(x.nome)}${med ? `, ${med}` : ""}${x.hora === undefined ? "" : ` · ${x.hora}h`}</span></span>${x.p.eu ? n ? `<span class="tm-pal" aria-label="${plural(n, "pessoa comemorou", "pessoas comemoraram")}">${ICM}${n}</span>` : "<span></span>"
      : `<button class="tm-pal" data-a="palma" data-v="${x.id}" aria-pressed="${on}" aria-label="Comemorar o treino de ${esc(x.p.nome)}: ${esc(x.nome)}">${ICM}<span>${n || ""}</span></button>`}</li>`; };
  return `${tmTopo(tmPessoas(turmaPessoas(false).length))}${dias.length ? dias.map(([d, l]) => `<h2 class="tm-dia">${diaHumano(d)}</h2><ul class="card tm-lista">${l.map(item).join("")}</ul>`).join("") : vazioHtml("Nenhum treino nos últimos dias", "Os treinos da turma aparecem aqui.", BT_TREINAR)}`;
}
function tmDisputas() {
  const ant = !!T.tmAnt, { L, cena, pessoas } = turmaSemana(ant), onde = T.tmI = Math.min(T.tmI || 0, L.length - 1);
  const lidera = L.filter(d => d.eu.p === 1).length;
  const lin = p => `<li class="tm-l${p.eu ? " eu" : ""}"><b class="tm-po${p.p === 1 ? " um" : ""}">${p.p ? `${p.p}º` : ""}</b>${tmBola(p)}<b>${esc(p.nome)}</b><span class="tm-v${p.p ? "" : " p2"}">${p.tx}</span></li>`;
  const lam = (d, i) => { const na = pessoas.length > 4 ? turmaNaCena(d.l) : d.l, fora = na.filter(p => !p.eu), cor = p => p.eu || pessoas.length <= 4 ? p : { ...p, cor: fora.includes(p) ? CENAS.COR[1 + fora.indexOf(p)] : "" };
    return `<section class="tm-lam" aria-label="${d.nome}, ${i + 1} de ${L.length}"${i === onde ? "" : " inert"}><h2>${d.nome}</h2><div class="tm-k" data-i="${i}">${Math.abs(i - onde) < 2 ? cena(i) : ""}</div><p class="tm-dif">${d.frase}</p><ul class="card tm-lista">${d.l.map(cor).map(lin).join("")}</ul><p class="p2">${d.regra}</p></section>`; };
  return `${tmTopo(ant ? "Semana passada" : pessoas.length < 2 ? "Só você por enquanto" : lidera ? `Você lidera ${lidera} de ${L.length}` : `${L.length} disputas nesta semana`)}
  <div class="tm-cx"><div class="tm-setas"><button data-a="tmPasso" data-v="-1" aria-label="Disputa anterior"${onde ? "" : " disabled"}>${I.voltar}</button><button data-a="tmPasso" data-v="1" aria-label="Próxima disputa"${onde < L.length - 1 ? "" : " disabled"}>${I.voltar}</button></div>
  <div class="tm-car" tabindex="0" role="group" aria-label="Disputas da semana">${L.map(lam).join("")}</div><div class="tm-pts" aria-hidden="true">${L.map((_, i) => `<i${i === onde ? ' class="on"' : ""}></i>`).join("")}</div></div>
  <button class="btn b2 mt2" data-a="tmSemana">${ant ? "Voltar para esta semana" : "Ver semana passada"}</button>`;
}
/* depois de desenhar: volta para a disputa aberta e acompanha o dedo */
const tmPassoPx = c => c.children[1].offsetLeft - c.children[0].offsetLeft;
const tmVai = (c, i, suave) => c.scrollTo?.({ left: i * tmPassoPx(c), behavior: suave && !calmo.matches ? "smooth" : "instant" });
function amigosDepois() {
  const c = S.tela === "amigos" && $("#tela .tm-car"); if (!c?.children?.length || !c.offsetWidth) return;
  const lam = [...c.children], pts = $$("#tela .tm-pts i"), st = $$("#tela .tm-setas button"), { cena } = turmaSemana(!!T.tmAnt);
  const enche = i => [i - 1, i, i + 1].forEach(j => { const k = lam[j]?.querySelector(".tm-k"); if (k && !k.firstChild) k.innerHTML = cena(j); });
  const pinta = () => {
    const i = Math.max(0, Math.min(lam.length - 1, Math.round(c.scrollLeft / tmPassoPx(c)))); if (i === T.tmI) return;
    T.tmI = i; pts.forEach((p, j) => p.classList.toggle("on", j === i)); lam.forEach((s, j) => { s.inert = j !== i; });
    if (st[0]) st[0].disabled = !i; if (st[1]) st[1].disabled = i === lam.length - 1; enche(i);
  };
  tmVai(c, T.tmI || 0);
  c.addEventListener("scroll", pinta, { passive: true });
  c.addEventListener("keydown", e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); AC.tmPasso({ v: d }); } });
}
