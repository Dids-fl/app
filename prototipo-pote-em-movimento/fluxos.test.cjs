"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { abrirApp } = require("./fluxos-harness.cjs");

function novo(extra = "") {
  const a = abrirApp();
  a.rodar('S = Object.assign(zero(), { ob: true, contaExemplo: false, semG: 0, metasAtuais: { g: 1, r: 1 }, mods: { bike: 1, natacao: 1, danca: 1, funcional: 1, pilates: 1 } }); trGarante(); ' + extra);
  return a;
}
/* conta com algum treino e mais de uma semana: a partir daí o Início mostra Sua semana */
const comSemana = a => a.rodar("S.cadastro = isoMais(DATA_TREINO_ISO, -20); S.novos.push({ nome: 'Treino A', tipo: 'gym', dia: isoMais(DATA_TREINO_ISO, -15), data: '', ong: S.ong, centavos: 0 })");
const igual = (a, codigo, esperado) => assert.equal(a.rodar(codigo), esperado);
const render = (a, codigo, texto) => assert.match(a.rodar(codigo), texto);
const texto = a => a.no("#tela").innerHTML;
const modal = a => a.no("#dlg").innerHTML;
const min = (a, n) => a.avancar(n * 60000);
function agenda(a, semana, alarmes = {}, fichas = {}) {
  a.rodar("S.semana = " + JSON.stringify(semana) + "; S.semAl = " + JSON.stringify(alarmes) + "; S.semTr = " + JSON.stringify(fichas));
}
function editar(a, pk = "academia") { a.clicar("persOpen", { v: "t-" + pk }); }
function treino(a, pk) { a.clicar("tComeca", { v: "t-" + pk }); a.rodar("S.run?.cont && AC.runJa()"); }
function concluirFicha(a) {
  a.clicar("dmSer");
  min(a, 25);
  a.clicar("finalizar");
}
function concluirCardio(a, minutos) {
  min(a, minutos);
  a.clicar("runFim");
  a.clicar("runOk");
}
function novaSemana(a, metas = "{g:1,r:0,x:{bike:1,pilates:1}}") {
  a.rodar('S.q = Object.assign(novoQ("ob"), ' + metas + ', {ong:"patas",i:7,disp:[5,6]})');
  a.rodar("montaSemana(S.q)");
}

test("Cadastro · menor de idade é bloqueado e pode corrigir a resposta", () => {
  const a = abrirApp();
  a.rodar("S.contaIniciada = true; S.q.i = passos().indexOf('nome'); desenhar(true)");
  a.preencher({ f: "qDado", c: "nasc" }, "01/01/2015");
  a.clicar("qNext");
  assert.match(texto(a), /para maiores de 18 anos/);
  igual(a, "localStorage.getItem(KEY)", null);
  a.clicar("qNext");
  igual(a, "S.q.nasc", ""); igual(a, "passos()[S.q.i]", "nome");
});
test("Cadastro · conta nova conserva metas e horários escolhidos e começa sem histórico", () => {
  const a = abrirApp();
  novaSemana(a);
  a.rodar('S.q.i = passos().length - 1; S.q.semAl = {6:{bike:"07:10"}};');
  a.clicar("qNext");
  igual(a, "metaSem()", 3);
  igual(a, "alDe(6,'bike')", "07:10");
  assert.deepEqual(JSON.parse(a.rodar("JSON.stringify(S.disp)")), [5, 6]);
  igual(a, "S.novos.length", 0);
  igual(a, "pote()", 0);
  igual(a, "emTeste()", true);
});
test("Cadastro · mudar outro dia conserva a ordem e os alarmes já editados", () => {
  const a = novo();
  novaSemana(a, "{g:1,r:1,x:{bike:1,pilates:1}}");
  a.rodar('S.q.semana[6] = ["pilates","corrida"]; S.q.semAl = {6:{pilates:"08:50"}}');
  a.clicar("qDisp", { v: "0" });
  assert.deepEqual([a.rodar("semPlano(S.q)[6].join()"), a.rodar("alDe(6,'pilates',S.q)")], ["pilates,corrida", "08:50"]);
});
test("Cadastro · sugestão usa apenas os dias de disponibilidade escolhidos", () => {
  const a = novo();
  novaSemana(a);
  igual(a, "Object.values(S.q.semana).slice(0,5).flat().length", 0);
  igual(a, "Object.values(S.q.semana).flat().length", 3);
});
test("Perfil · refazer questionário carrega as metas já programadas", () => {
  const a = novo("S.prox = {g:3, r:1, x:{bike:2}}");
  a.clicar("refazer");
  igual(a, "qTot(S.q)", 6);
  igual(a, "S.q.x.bike", 2);
});
test("Perfil · edição abaixo do mínimo mantém a última meta válida", () => {
  const a = novo("S.prox = {g:1, r:1, x:{}}");
  a.clicar("meta", { k: "g", v: "-1" });
  igual(a, "S.prox.g", 1);
  igual(a, "qTot(S.prox)", 2);
});
test("Perfil · cadastro de limitação permite revisar a ficha sem gravar sessão antecipadamente", () => {
  const a = novo("S.saude = {lim:['joelho']}");
  treino(a, "academia");
  assert.match(modal(a), /Revise o treino antes de começar/);
  igual(a, "S.wk", null);
  igual(a, "S.novos.length", 0);
});

test("Agenda · Pular exige confirmação e pode trazer a modalidade de volta", () => {
  const a = novo();
  agenda(a, {5:["academia","bike"]});
  a.clicar("pular", { v: "academia" });
  igual(a, "hojeK()", "academia");
  a.clicar("pularOk");
  igual(a, "hojeK()", "bike");
  a.clicar("pularVolta");
  igual(a, "hojeK()", "academia");
});
test("Agenda · Cancelar descarta a recomendação, inclusive após recarregar", () => {
  let a = novo();
  agenda(a, {6:["natacao"]});
  a.clicar("semOpen");
  a.clicar("semAtalho", { i: "6", k: "natacao", v: "recs" });
  a.clicar("expAdd", { v: "r-natacao-0" });
  igual(a, "semRascunho().fichas.length", 1);
  a = a.recarregar();
  a.clicar("semCancel");
  igual(a, "trsDe('natacao').length", 1);
  igual(a, "trDoDia('natacao',6).nome", "Nado contínuo");
});
test("Agenda · Salvar confirma só a recomendação escolhida para o dia", () => {
  const a = novo();
  agenda(a, {6:["natacao"]});
  a.clicar("semOpen");
  for (const v of ["r-natacao-0","r-natacao-1"]) {
    a.avancar(100);
    a.clicar("semAtalho", { i: "6", k: "natacao", v: "recs" });
    a.clicar("expAdd", { v });
  }
  a.clicar("semSalva");
  igual(a, "trsDe('natacao').length", 2);
  igual(a, "trDoDia('natacao',6).orig", "r-natacao-1");
});
test("Agenda · desmarcar e remarcar preserva o alarme ainda em edição", () => {
  const a = novo();
  agenda(a, {6:["corrida","pilates","funcional"]}, {6:{pilates:"08:50"}});
  a.clicar("semOpen");
  a.clicar("semTog", { d: "6", v: "pilates" });
  a.clicar("semTog", { d: "6", v: "pilates" });
  a.clicar("semSalva");
  igual(a, "alDe(6,'pilates')", "08:50");
});
test("Agenda · desmarcar e remarcar preserva a posição anterior", () => {
  const a = novo();
  agenda(a, {6:["corrida","pilates","funcional"]});
  a.clicar("semOpen");
  a.clicar("semTog", { d: "6", v: "pilates" });
  a.clicar("semTog", { d: "6", v: "pilates" });
  a.clicar("semSalva");
  igual(a, "semPlano()[6].join()", "corrida,pilates,funcional");
});
test("Agenda · ordem de treino e horário são critérios distintos para o próximo alarme", () => {
  const a = novo();
  agenda(a, {6:["academia","pilates","bike"]}, {6:{academia:"11:00",pilates:"07:30",bike:"09:00"}});
  render(a, "alMotivo()", /07:30 \(pilates\)/);
});
test("Agenda · nova hora aparece no resumo sem sair do campo", () => {
  const a = novo();
  agenda(a, {6:["pilates"]}, {6:{pilates:"08:50"}});
  a.clicar("semOpen");
  a.preencher({ f: "semh", d: "6", v: "pilates" }, "10:20");
  assert.match(a.no("#sem-alarme-status").textContent, /10:20/);
  igual(a, "alDe(6,'pilates')", "08:50");
});
test("Agenda · hora vazia remove o alarme ao salvar", () => {
  const a = novo();
  agenda(a, {6:["pilates"]}, {6:{pilates:"08:50"}});
  a.clicar("semOpen");
  a.preencher({ f: "semh", d: "6", v: "pilates" }, "");
  a.clicar("semSalva");
  igual(a, "nAl(S)", 0);
});
test("Agenda · Cancelar depois de limpar a hora conserva o alarme", () => {
  const a = novo();
  agenda(a, {6:["pilates"]}, {6:{pilates:"08:50"}});
  a.clicar("semOpen");
  a.preencher({ f: "semh", d: "6", v: "pilates" }, "");
  a.clicar("semCancel");
  igual(a, "alDe(6,'pilates')", "08:50");
});
test("Agenda · próximo alarme ignora modalidade concluída e retoma na semana seguinte", () => {
  const a = novo();
  agenda(a, {0:["pilates"],5:["pilates","bike"],6:["pilates","bike"]}, {0:{pilates:"07:00"},6:{pilates:"08:15",bike:"10:00"}});
  a.rodar("registraTreino('Pilates solo','pilates','patas',true)");
  render(a, "alMotivo()", /domingo.*10:00 \(bicicleta\)/);
  a.rodar("registraTreino('Pedal','bike','patas',true)");
  render(a, "alMotivo()", /segunda.*07:00 \(pilates\)/);
});
test("Início · próximo treino ignora modalidade concluída mesmo quando aparece primeiro", () => {
  const a = novo();
  agenda(a, {5:["academia"],6:["academia","bike"]});
  a.rodar("registraTreino('Academia','gym','patas',true)");
  render(a, "hojeCard()", /Próximo · domingo · Bicicleta/);
});
test("Agenda · ultrapassar a meta de academia não preenche a meta de bicicleta", () => {
  const a = novo("S.metasAtuais.r=0; S.mods = {bike:1}");
  agenda(a, {5:["academia"],6:["bike"]}, {6:{bike:"10:00"}});
  a.rodar("registraTreino('Primeiro','gym','patas',true); registraTreino('Segundo','gym','patas',true)");
  igual(a, "semN()", 1);
  igual(a, "metaSem()", 2);
  render(a, "alMotivo()", /bicicleta/);
});
test("Agenda · criar primeira ficha para sábado conserva segunda planejada e seu alarme", () => {
  const a = novo();
  agenda(a, {0:["natacao"],5:["natacao"]}, {0:{natacao:"07:00"}});
  a.rodar("S.treinos = S.treinos.filter(t => t.pk !== 'natacao')");
  a.clicar("tNovoZero", { v: "natacao" });
  a.rodar("edTr().l = persPadrao('natacao')");
  a.clicar("persBack");
  a.clicar("tdTog", { v: "5" });
  a.clicar("tdSalva");
  igual(a, "semPlano()[0].join()", "natacao");
  igual(a, "alDe(0,'natacao')", "07:00");
  igual(a, "trDoDia('natacao',0) === undefined", true);
  igual(a, "trDoDia('natacao',5).nome", "Meu treino 1");
});
test("Agenda · alternar o catálogo entre corrida e caminhada não muda ficha escolhida", () => {
  const a = novo();
  agenda(a, {5:["corrida"]}, {}, {5:{corrida:"t-caminhada"}});
  a.clicar("tipoRun", { v: "corrida" });
  igual(a, "trDoDia('corrida',5).pk", "caminhada");
});
test("Agenda · remover ficha agendada avisa da substituição e Desfazer restaura", () => {
  const a = novo();
  agenda(a, {5:["natacao"]}, {5:{natacao:"09:20"}}, {5:{natacao:"t-natacao"}});
  a.clicar("tDup", { v: "t-natacao" });
  a.clicar("tDel", { v: "t-natacao" });
  assert.match(modal(a), /Nado contínuo \(cópia\)/);
  a.clicar("tDelOk", { v: "t-natacao" });
  igual(a, "trDoDia('natacao',5).nome", "Nado contínuo (cópia)");
  a.clicar("desfazer");
  igual(a, "trDoDia('natacao',5).id", "t-natacao");
  igual(a, "alDe(5,'natacao')", "09:20");
});
test("Treino · remover a última ficha permite escolher outra pelo Início", () => {
  const a = novo();
  agenda(a, {5:["natacao"]});
  a.clicar("tDelOk", { v: "t-natacao" });
  render(a, "hojeCard()", /Escolher treino/);
  a.clicar("hojeIr", { v: "natacao" });
  igual(a, "S.tela", "treino");
  igual(a, "S.sub.treino", "natacao");
});

test("Editor · novo treino vazio continua no editor e Cancelar limpa o rascunho", () => {
  const a = novo();
  a.clicar("tNovo", { v: "natacao" });
  a.clicar("tNovoZero", { v: "natacao" });
  a.clicar("persBack");
  igual(a, "S.tela", "pers");
  assert.match(texto(a), /pelo menos uma etapa/);
  a.clicar("persCancel");
  igual(a, "trsDe('natacao').length", 1);
});
for (const [pk, c, valor, mensagem] of [
  ["academia", "r", "0", /1 a 999 repetições/],
  ["bike", "t", "abc", /tempo maior que zero/],
  ["natacao", "m", "0", /distância em metros maior que zero/],
]) {
  test("Editor · rejeita " + c + " inválido em " + pk, () => {
    const a = novo();
    editar(a, pk);
    a.campoSerie(c, valor);
    a.clicar("persBack");
    igual(a, "S.tela", "pers");
    assert.match(texto(a), mensagem);
  });
}
test("Editor · rejeita faixa de repetições invertida", () => {
  const a = novo();
  editar(a);
  a.clicar("pFaixa", { i: "0" });
  a.campoSerie("r", "15");
  a.campoSerie("r2", "8");
  a.clicar("persBack");
  assert.match(texto(a), /máximo de repetições precisa ser igual ou maior/);
});
test("Editor · carga negativa deve ser barrada antes de salvar a ficha", () => {
  const a = novo();
  editar(a);
  a.campoSerie("kg", "-5");
  a.clicar("persBack");
  igual(a, "S.tela", "pers");
});
test("Editor · navegar para fora pede confirmação e mantém alterações se voltar", () => {
  const a = novo();
  editar(a);
  a.preencher({ f: "tnome" }, "Ficha em edição");
  a.clicar("ir", { v: "impacto" });
  assert.match(modal(a), /Sair da edição/);
  a.clicar("fechar");
  igual(a, "S.tela", "pers");
  igual(a, "edTr().nome", "Ficha em edição");
  a.clicar("persCancel");
  assert.match(modal(a), /Sair da edição/);
  a.clicar("persSai");
  igual(a, "trsDe('academia')[0].nome", "Corpo todo B");
});
test("Editor · Desfazer remoção preserva as outras alterações recentes", () => {
  const a = novo();
  editar(a);
  const antes = a.rodar("persLista().length");
  a.clicar("pTira", { i: String(antes - 1) });
  a.campoSerie("r", "17");
  a.clicar("desfazer");
  igual(a, "persLista().length", antes);
  igual(a, "persLista()[0].ser[0].r", "17");
});
test("Editor · Desfazer não reaplica mudanças de uma edição cancelada", () => {
  const a = novo();
  editar(a);
  const original = a.rodar("persLista()[0].ser[0].r");
  a.campoSerie("r", "17");
  a.clicar("pTira", { i: "4" });
  a.clicar("persCancel");
  a.clicar("persSai");
  if (!a.no("#toast").hidden) a.clicar("desfazer");
  editar(a);
  igual(a, "persLista()[0].ser[0].r", original);
});
test("Explorar · cartão apresenta a mesma ficha editada que o botão inicia", () => {
  const a = novo();
  editar(a, "danca");
  a.preencher({ f: "tnome" }, "Minha aula ajustada");
  a.campoSerie("t", "06:00");
  a.clicar("persBack");
  a.clicar("expOpen", { v: "danca" });
  assert.match(texto(a), /Minha aula ajustada[\s\S]*31 min/);
  treino(a, "danca");
  igual(a, "S.run.nome", "Minha aula ajustada");
});
test("Explorar · Voltar aos seus treinos leva à lista da modalidade", () => {
  const a = novo("S.sub.treino = 'natacao'");
  a.clicar("tNovo", { v: "natacao" });
  a.clicar("expOpen", { v: "natacao", de: "novo" });
  a.clicar("expVolta");
  igual(a, "S.tela", "treino");
  igual(a, "S.sub.treino", "natacao");
});
test("Básico · três fichas próprias bloqueiam outra cópia sem bloquear recomendados", () => {
  const a = novo("S.plano = 'basico'");
  for (let i = 0; i < 3; i++) { a.avancar(10); a.clicar("tDup", { v: "t-danca" }); }
  a.clicar("tDup", { v: "t-danca" });
  assert.match(modal(a), /Limite do plano Básico/);
  igual(a, "trsDe('danca').filter(t=>!t.orig).length", 3);
  a.clicar("fechar");
  a.clicar("expOpen", { v: "danca" });
  a.clicar("expAdd", { v: "r-danca-1" });
  igual(a, "trsDe('danca').some(t=>t.orig==='r-danca-1')", true);
});
test("Progresso · voltar da oferta de planos retoma a página do Progresso no Básico", () => {
  const a = novo("S.plano = 'basico'; S.tela = 'progresso'; S.sub.progresso = 'rec'");
  a.clicar("planos");
  const destino = a.rodar("V.planos()").match(/data-a="([^"]+)"(?: data-v="([^"]+)")?/);
  a.clicar(destino[1], destino[2] ? { v: destino[2] } : {});
  igual(a, "S.tela", "progresso");
  igual(a, "S.sub.progresso", "rec");
});

for (const [pk, tipo, minutos] of [
  ["academia","gym",0], ["pilates","pilates",0], ["funcional","funcional",0],
  ["corrida","run",8], ["caminhada","run",14], ["bike","bike",12],
  ["natacao","natacao",16], ["danca","danca",22],
]) {
  test("Sessões · inicia, conclui e contabiliza " + pk, () => {
    const a = novo("S.testeAte = Date.now() + 86400000");
    treino(a, pk);
    igual(a, "treinoAtivo()", pk === "caminhada" ? "corrida" : pk);
    if (pk === "natacao") { a.clicar("runPis", { v: "10" }); a.clicar("runPis", { v: "10" }); }
    if (minutos) concluirCardio(a, minutos); else concluirFicha(a);
    igual(a, "S.novos[0].tipo", tipo);
    igual(a, "S.novos.length", 1);
    igual(a, "semN()", 1);
    igual(a, "S.tela", "inicio");
    igual(a, "pote()", 0);
  });
}
test("Sessões · recarregar conserva séries feitas e permite retomar ficha", () => {
  let a = novo();
  treino(a, "academia");
  a.preencher({ k: "kg", e: "0", i: "0" }, "41");
  a.clicar("registrar", { e: "0", i: "0" });
  a = a.recarregar();
  igual(a, "feitas()", 1);
  igual(a, "S.wk.ser[0][0].kg", "41");
  igual(a, "S.tela", "treino");
});
test("Sessões · acabamento parcial oferece preservar o que foi registrado sem contar na meta", () => {
  const a = novo();
  treino(a, "academia");
  a.preencher({ k: "kg", e: "0", i: "0" }, "18");
  a.clicar("registrar", { e: "0", i: "0" });
  a.clicar("finalizar");
  igual(a, "feitas()", 1);
  assert.match(modal(a), /Salvar treino parcial/);
  a.clicar("salvarParcial");
  const voltou = a.recarregar();
  igual(voltou, "S.wk", null);
  igual(voltou, "S.novos[0].parcial", true);
  igual(voltou, "S.novos[0].series.leg.filter(Boolean).length", 1);
  igual(voltou, "histDe(FICHAS.academia.exs[0]).at(-1)[2]", 18);
  igual(voltou, "feitosSem('gym')", 1);
  igual(voltou, "semN()", 0);
  igual(voltou, "pote()", 0);
  igual(voltou, "feitoHoje('academia')", false);
  treino(voltou, "bike");
  igual(voltou, "treinoAtivo()", "bike");
});
test("Sessões · Anterior lê série efetivamente registrada após recarregar", () => {
  let a = novo();
  treino(a, "academia");
  a.preencher({ k: "kg", e: "0", i: "0" }, "41");
  a.clicar("registrar", { e: "0", i: "0" });
  concluirFicha(a);
  a = a.recarregar();
  treino(a, "academia");
  igual(a, "antDe(XS()[0])[0][0]", 41);
  render(a, "exercicio(XS()[0],0)", /placeholder="41"[^]*placeholder="10"/);
});
test("Sessões · valores antigos da melhor série continuam no histórico", () => {
  const a = novo("S.fim = { top: { leg: [50,8] } }");
  igual(a, "histDe(FICHAS.academia.exs[0])[0][2]", 50);
});
test("Sessões · histórico mostra segundos em exercício cronometrado", () => {
  const a = novo();
  render(a, "val({so:true,tempo:true},0,60)", /60 segundos/);
});
test("Sessões · etapa pode voltar da conclusão sem alterar o tempo e sobrevive ao reload", () => {
  let a = novo();
  treino(a, "natacao");
  min(a, 1);
  for (let i = 0; i < 4; i++) a.clicar("runEtapa", { v: "1" });
  igual(a, "S.run.etapa", 4);
  a.clicar("runEtapa", { v: "-1" });
  a.clicar("runPausa");
  igual(a, "tempoRun()", 60);
  a = a.recarregar();
  igual(a, "S.run.etapa", 3);
  igual(a, "tempoRun()", 60);
});
test("Sessões · a confirmação segura o resultado mostrado enquanto o relógio corre", () => {
  const a = novo();
  treino(a, "bike");
  a.clicar("runFim");
  assert.match(modal(a), /pelo menos 3 km/);
  min(a, 12);
  a.clicar("runOk");
  igual(a, "S.novos.length", 0);
});
test("Sessões · sessão extra curta não entra no histórico", () => {
  const a = novo();
  treino(a, "bike");
  concluirCardio(a, 12);
  treino(a, "bike");
  concluirCardio(a, 0.5);
  igual(a, "feitosSem('bike')", 1);
});
test("Sessões · sessão extra válida entra no histórico com meta e saldo intactos", () => {
  const a = novo("S.mods.bike=3");
  treino(a, "bike");
  concluirCardio(a, 12);
  const valor = a.rodar("pote()");
  treino(a, "bike");
  concluirCardio(a, 12);
  igual(a, "feitosSem('bike')", 2);
  igual(a, "semN()", 1);
  igual(a, "pote()", valor);
  render(a, "semDetalhe(semanas().at(-1))", /Bicicleta<\/td><td>1 de 3 e 1 extra<\/td><td>2<\/td>/);
});
test("Sessões · navegação durante gravação conserva atividade, etapa e relógio", () => {
  const a = novo();
  treino(a, "bike");
  a.clicar("runEtapa", { v: "1" });
  for (const v of ["inicio","perfil","amigos","calorias","impacto","treino"]) a.clicar("ir", { v });
  min(a, 2);
  igual(a, "S.run.k", "bike");
  igual(a, "S.run.etapa", 1);
  igual(a, "tempoRun()", 120);
});
test("Impacto · treino do teste grátis continua sem valor depois da expiração", () => {
  const a = novo("S.testeAte = Date.now() + 86400000");
  treino(a, "academia");
  concluirFicha(a);
  min(a, 60 * 25);
  igual(a, "emTeste()", false);
  igual(a, "S.novos[0].teste", true);
  igual(a, "pote()", 0);
});
test("Impacto · sessão mantém a ONG de início mesmo após trocar de time", () => {
  const a = novo();
  treino(a, "corrida");
  a.clicar("trocaOng");
  a.clicar("ongEscolhe", { v: "mar" });
  a.clicar("ongOk");
  concluirCardio(a, 8);
  igual(a, "S.novos[0].ong", "patas");
  assert.ok(a.rodar("pote('patas') > 0"));
  igual(a, "pote('mar')", 0);
});
test("Impacto · lançamento para no teto de cada plano sem bloquear histórico", () => {
  const a = novo("S.plano = 'basico'");
  a.rodar("for(let i=0;i<nMes()+5;i++) { registraTreino('X','gym','patas',false); Object.assign(S.novos[S.novos.length-1], { data: '0' + (i % 9 + 1) + '/11', dia: '2026-11-0' + (i % 9 + 1) }); }");
  igual(a, "pote()", 5);
  igual(a, "S.novos.length - nMes()", 5);
});
test("Impacto · comprovantes exibem exclusivamente o time selecionado", () => {
  const a = novo("S.ong='mar'");
  render(a, "times()", /Doações da Pote para o Mar Limpo/);
  assert.doesNotMatch(a.rodar("times()"), /Doações da Pote para a Patas Felizes/);
});
test("Pausa · oculta alarmes e congela os dias da sequência", () => {
  const a = novo();
  agenda(a, {6:["bike"]}, {6:{bike:"08:00"}});
  a.clicar("pausaOk", { v: "semana" });
  render(a, "alMotivo()", /Pausa ligada/);
  a.rodar("registraTreino('Durante a pausa','gym','patas',true)");
  igual(a, "diasTreinados()", 0);
  a.clicar("retomar");
  render(a, "alMotivo()", /08:00/);
});

test("Minha academia · edição manual pede proteção ao sair e se recupera após recarregar", async () => {
  let a = novo();
  a.rodar('S.tela="treino"');
  a.clicar("acOpen");
  await Promise.resolve();
  a.clicar("acManual");
  a.preencher({ f: "aclivre" }, "Estação do teste");
  a.clicar("acLivre");
  a.preencher({ f: "acobs" }, "Nota do rascunho");
  a.clicar("ir", { v: "inicio" });
  assert.match(modal(a), /Descartar alterações do equipamento/);
  a = a.recarregar();
  await a.rodar('T.ac = {st:"carregando"}; acadRestaurarCadastro()');
  igual(a, "T.ac.nome", "Estação do teste");
  igual(a, "T.ac.obs", "Nota do rascunho");
  a.clicar("acBack");
  a.clicar("acDescarta");
  await a.rodar('T.ac = {st:"carregando"}; acadRestaurarCadastro()');
  igual(a, "T.ac.st", "lista");
});

test("Agenda · Desfazer a ficha agendada preserva outro horário salvo depois", () => {
  const a = novo();
  agenda(a, {5:["natacao"],6:["pilates"]}, {6:{pilates:"09:00"}});
  a.clicar("tDup", { v: "t-natacao" });
  a.clicar("tDias", { v: a.rodar("trsDe('natacao')[1].id") });
  a.clicar("tdTog", { v: "6" });
  a.clicar("tdSalva");
  a.clicar("semOpen");
  a.preencher({ f: "semh", d: "6", v: "pilates" }, "10:15");
  a.rodar("T.volta = T.desf"); a.clicar("semSalva"); a.rodar("T.desf = T.volta"); // o aviso novo toma o lugar do Desfazer na tela
  a.clicar("desfazer");
  igual(a, "semPlano()[6].join()", "pilates");
  igual(a, "alDe(6,'pilates')", "10:15");
});
for (const plano of ["basico","pro","solidario"]) {
  for (const tema of ["claro","escuro"]) {
    for (const [estado, preparar] of [
      ["parado", () => {}], ["pausado", a => a.clicar("pausaOk", { v: "semana" })],
      ["ficha ativa", a => treino(a, "funcional")],
      ["cardio ativo", a => treino(a, "natacao")],
      ["cardio pausado", a => { treino(a, "danca"); a.clicar("runPausa"); }],
    ]) {
      test("Matriz · cinco abas em " + plano + " / " + tema + " / " + estado, () => {
        const a = novo("S.plano=" + JSON.stringify(plano));
        a.clicar("tema", { v: tema });
        preparar(a);
        const ativo = a.rodar("treinoAtivo()");
        for (const v of ["inicio", "treino", "amigos", "calorias", "perfil","treino"]) {
          a.clicar("ir", { v });
          igual(a, "S.tela", v);
          igual(a, "treinoAtivo()", ativo);
          assert.match(texto(a), /<h1\b/);
        }
      });
    }
  }
}

test("Agenda · silenciar em rascunho não altera o Perfil antes de salvar", () => {
  const a = novo();
  agenda(a, {6:["pilates"]}, {6:{pilates:"08:30"}});
  a.clicar("semOpen");
  a.clicar("mudo");
  render(a, "alMotivo(semRascunho())", /silenciadas/);
  render(a, "alMotivo()", /08:30/);
  a.clicar("semCancel");
  render(a, "alMotivo()", /08:30/);
});
test("Sessões · revisão usa somente o item escolhido e mantém a ficha original", () => {
  const a = novo("S.saude = {lim:['joelho']}");
  treino(a, "bike");
  const itens = a.rodar("trsDe('bike')[0].l.length");
  a.listas.set('[data-f="revItem"]:checked', [{ value: "1" }]);
  a.clicar("tRevisado");
  igual(a, "S.run.lista.length", 1);
  igual(a, "S.run.lista[0].nome", "Pedal em ritmo constante");
  igual(a, "trsDe('bike')[0].l.length", itens);
});
test("Impacto · total do mês é a soma dos saldos das ONGs, inclusive após trocar de time", () => {
  const a = novo();
  a.rodar("registraTreino('X','gym','patas',false); registraTreino('Y','bike','mar',false)");
  a.clicar("trocaOng");
  a.clicar("ongEscolhe", { v: "livro" });
  a.clicar("ongOk");
  igual(a, "pote()", a.rodar("+(pote('patas') + pote('mar')).toFixed(2)"));
  igual(a, "pote('livro')", 0);
  render(a, "seuPote()", /Patas Felizes[\s\S]*Mar Limpo/);
});
test("Ficha · novo nome automático é único mesmo depois de remover uma ficha", () => {
  const a = novo();
  for (const _ of [1, 2]) {
    a.avancar(100);
    a.clicar("tNovo", { v: "natacao" });
    a.clicar("tNovoZero", { v: "natacao" });
    a.rodar("edTr().l = persPadrao('natacao')");
    a.clicar("persBack");
    a.clicar("tdDepois");
  }
  a.clicar("tDelOk", { v: a.rodar("trsDe('natacao').find(t=>t.nome==='Meu treino 1').id") });
  a.avancar(100);
  a.clicar("tNovo", { v: "natacao" });
  a.clicar("tNovoZero", { v: "natacao" });
  igual(a, "trsDe('natacao').some(t=>t.nome===edTr().nome)", false);
});

for (const sair of ["salvar","descartar"]) {
  test("Agenda · navegar com alteração permite " + sair + " e ir para a aba solicitada", () => {
    const a = novo();
    agenda(a, {6:["bike"]}, {6:{bike:"09:00"}});
    a.clicar("semOpen");
    a.preencher({ f: "semh", d: "6", v: "bike" }, "10:30");
    a.clicar("ir", { v: "impacto" });
    assert.match(modal(a), /Salvar mudanças da semana/);
    igual(a, "S.tela", "semana");
    a.clicar("semSair", { v: sair });
    igual(a, "S.tela", "perfil");
    igual(a, "alDe(6,'bike')", sair === "salvar" ? "10:30" : "09:00");
  });
}
test("Treino · migração mantém ficha antiga, treino salvo e escolha por dia", () => {
  const a = novo();
  agenda(a, {5:["natacao"]});
  a.rodar("delete S.treinos; S.pers = {natacao:{nome:'Nado antigo', todos:persPadrao('natacao'), porDia:true, dias:{5:persPadrao('natacao').slice(1)}}}; S.salvos=[{id:'extra',pk:'natacao',nome:'Nado salvo',l:persPadrao('natacao')}]; trGarante()");
  igual(a, "trsDe('natacao').length", 3);
  igual(a, "trDoDia('natacao',5).nome", "Nado antigo (sáb)");
  igual(a, "trsDe('natacao').some(t=>t.nome==='Nado salvo')", true);
});
test("Impacto · certificado e compartilhamento mostram o saldo da ONG selecionada", () => {
  const a = novo();
  a.rodar("registraTreino('X','gym','patas',false); registraTreino('Y','bike','mar',false); registraTreino('Z','pilates','mar',false)");
  a.clicar("certOng", { v: "mar" });
  render(a, "seuPote()", /data-a="compartilhar" data-v="mar"/);
  a.clicar("compartilhar", { v: "mar" });
  assert.ok(/já somam/.test(modal(a)) && modal(a).includes(a.rodar("brl(pote('mar')) + ' para o Mar Limpo'")), "o texto pronto para enviar sai com o saldo");
});
test("Sessões · recarregar gravação ativa preserva o tempo transcorrido", () => {
  let a = novo();
  treino(a, "bike");
  min(a, 2);
  a = a.recarregar();
  igual(a, "tempoRun()", 120);
  igual(a, "S.run.st", "gravando");
});

test("Sessões · editar série feita exige novo registro e protege o histórico de cargas inválidas", () => {
  let a = novo("S.cargas={leg:[['13/11',317,30,10],['14/11',318,null,10]]}; S.ultimasSeries={leg:[[null,10]]}");
  treino(a, "academia");
  a.clicar("dmSer");
  min(a, 25);
  a.preencher({ k: "kg", e: "0", i: "0" }, "");
  igual(a, "S.wk.ser[0][0].ok", false);
  igual(a, "feitas()", a.rodar("nSer() - 1"));
  a.clicar("finalizar");
  igual(a, "S.novos.length", 0);
  igual(a, "pote()", 0);
  a.clicar("fechar");
  a.rodar("S.wk.ser[0][0].ok = true; salvar()"); // sessão antiga que marcou o valor vazio
  a = a.recarregar();
  a.clicar("finalizar");
  igual(a, "S.novos.length", 0);
  igual(a, "histDe(FICHAS.academia.exs[0]).length", 1);
  a.clicar("fechar");
  a.preencher({ k: "kg", e: "0", i: "0" }, "18");
  a.clicar("registrar", { e: "0", i: "0" });
  a.clicar("finalizar");
  igual(a, "S.novos.length", 1);
  igual(a, "histDe(FICHAS.academia.exs[0]).at(-1)[2]", 18);
});
test("Início e Impacto · o Pote explica a mesma regra do teste grátis", () => {
  const a = novo("S.testeAte = Date.now() + 86400000");
  a.clicar("potinho");
  assert.match(modal(a), /No teste grátis, o treino conta para a meta e o pote fica igual/);
  assert.doesNotMatch(modal(a), /Cada treino separa cerca de/);
  render(a, "seuPote()", /No teste grátis, o treino conta para a meta e o pote fica igual/);
  min(a, 60 * 25);
  a.clicar("potinho");
  assert.match(modal(a), /Cada treino separa cerca de/);
});
test("Início e Treino · Pular tira da ficha a indicação Hoje até trazer a atividade de volta", () => {
  const a = novo();
  agenda(a, {5:["academia","bike"]});
  render(a, "treinosAba('academia')", /treino de hoje/);
  a.clicar("pular", { v: "academia" });
  a.clicar("pularOk");
  igual(a, "hojeK()", "bike");
  assert.doesNotMatch(a.rodar("treinosAba('academia')"), /treino de hoje/);
  render(a, "treinosAba('bike')", /treino de hoje/);
  a.clicar("pularVolta");
  render(a, "treinosAba('academia')", /treino de hoje/);
});
test("Treino e agenda · duplicar duas vezes cria fichas que o seletor distingue", () => {
  const a = novo();
  agenda(a, {6:["natacao"]});
  for (const _ of [1, 2]) {
    a.avancar(100);
    a.clicar("tDup", { v: "t-natacao" });
  }
  igual(a, "new Set(trsDe('natacao').map(t=>t.nome)).size", 3);
  render(a, "semTrOp(6,'natacao')", /Nado contínuo \(cópia\)/);
  render(a, "semTrOp(6,'natacao')", /Nado contínuo \(cópia 2\)/);
});
test("Agenda · remarcar várias atividades conserva a ordem e o efeito das setas", () => {
  let a = novo();
  agenda(a, {6:["corrida","bike","pilates"]}, {6:{pilates:"08:50"}});
  a.clicar("semOpen");
  for (const v of ["corrida","bike","pilates"]) a.clicar("semTog", { d: "6", v });
  a = a.recarregar();
  for (const v of ["corrida","pilates","bike"]) a.clicar("semTog", { d: "6", v });
  igual(a, "semPlano(semRascunho())[6].join()", "corrida,bike,pilates");
  a.clicar("semTog", { d: "6", v: "bike" });
  a.clicar("semMov", { d: "6", v: "pilates", x: "-1" });
  a.clicar("semTog", { d: "6", v: "bike" });
  a.clicar("semSalva");
  igual(a, "semPlano()[6].join()", "pilates,bike,corrida");
  igual(a, "alDe(6,'pilates')", "08:50");
});


test("Demonstração · abrir e sair preserva ficha pessoal e separa o inventário", () => {
  const a = novo('S.treinos[0].nome = "Ficha pessoal"; salvar();');
  a.clicar("reiniciar");
  igual(a, "location.search", "demo=exemplo");
  const demo = a.recarregar("?demo=exemplo");
  igual(demo, "S.contaExemplo", true);
  igual(demo, 'chaveNoModo("pote-academia")', "pote-academia-demo-exemplo");
  demo.rodar('trGarante(); S.treinos[0].nome = "Ficha da demonstração"; salvar();');
  demo.clicar("sairDemo");
  igual(demo, "location.search", "");
  igual(a.recarregar(), "S.treinos[0].nome", "Ficha pessoal");
  const questionario = a.recarregar("?demo=cadastro");
  igual(questionario, "S.q.i", 0);
  igual(questionario, 'chaveNoModo("pote-academia")', "pote-academia-demo-cadastro");
});

test("Cadastro · conta antiga do anual passa para o mensal", () => {
  let a = novo("S.plano = 'pro'; S.troca = { plano: 'pro', ciclo: 'anual' }"); a.rodar("S.ciclo = 'anual'; salvar()");
  a = a.recarregar();
  igual(a, "S.ciclo", undefined); igual(a, "S.troca", null); igual(a, "precoPlano(P())", "R$ 29 por mês");
});

test("Cadastro · rascunho antigo perde a limitação e volta à tela dos dados", () => {
  let a = abrirApp();
  a.rodar('S.contaIniciada = true; S.q.i = 5; S.q.v = 4; S.q.idade = "maior"; S.q.lim = ["lombar"]; localStorage.setItem(KEY, JSON.stringify(S));');
  a = a.recarregar();
  igual(a, "passos()[S.q.i]", "nome"); igual(a, "S.q.lim", undefined); igual(a, "S.q.idade", undefined);
});

test("Cadastro · preço recorrente acompanha o plano no rodapé do teste", () => {
  const a = abrirApp();
  a.rodar("S.q.i = passos().indexOf('planos')");
  a.clicar("plSel", { v: "basico" });
  assert.match(texto(a), /7 dias grátis, depois R\$ 23 por mês/);
  assert.match(texto(a), /Começar o teste grátis/);
});


test("Minha academia · sair da análise e escolher pelo nome mantém a foto", () => {
  const a = novo('S.tela = "acad"; T.ac = { st: "analise", foto: new Blob(["teste"]), rodando: true };');
  const foto = a.rodar("T.ac.foto");
  a.clicar("acCorr");
  igual(a, "T.ac.st", "corrigir");
  assert.equal(a.rodar("T.ac.foto"), foto);
  assert.match(texto(a), /Foto da máquina mantida/);
});

test("Minha academia · uma análise que falha preserva a foto ao retomar manualmente", async () => {
  const a = novo('S.tela = "acad"; T.ac = { st: "analise", foto: new Blob(["teste"]) };');
  await a.rodar('clipProbs = async () => { throw new Error("Modelo indisponível para este teste"); }; analisar()');
  igual(a, "T.ac.st", "corrigir");
  assert.match(texto(a), /A IA de reconhecimento não carregou/);
  assert.match(texto(a), /Foto da máquina mantida/);
  a.rodar("salvar()");
  const retomado = a.recarregar();
  await retomado.rodar('T.ac = { st: "carregando" }; acadRestaurarCadastro()');
  igual(retomado, "T.ac.st", "corrigir");
  igual(retomado, "T.ac.foto.size", 5);
});

test("Planos · estimativa para dezembro inclui todas as modalidades, inclusive na troca agendada", () => {
  const a = novo('S.plano = "basico"; S.troca = {plano:"solidario"}; S.prox = {g:2,r:1,x:todas6()};');
  a.rodar("for (const k in S.prox.x) S.prox.x[k] = 1; T.ps = 'metas'");
  a.clicar("planos");
  render(a, 'plDuvidas()', /com 8 por semana \(32 no mês\), cada treino separa cerca de R\$ 0,63/);
  a.rodar("S.prox.x = {bike: 1}");
  render(a, 'plDuvidas()', /com 4 por semana \(16 no mês\), cada treino separa cerca de R\$ 1,25/);
});


test("Planos · confirmação inclui preço, vigência e simulação", () => {
  const a = novo();
  a.clicar("planos");
  a.clicar("plSel", { v: "basico" });
  a.clicar("plTroca");
  assert.match(modal(a), /R\$ 23 por mês.*na renovação, em 14 de dezembro/);
  a.clicar("plDuv"); assert.match(modal(a), /Versão de teste: nada é cobrado/);
  a.clicar("cancelar");
  assert.match(modal(a), /o pote para de encher/);
  a.clicar("sobre"); assert.match(modal(a), /Nada é cobrado[^]*fictícios[^]*Tudo fica neste aparelho/);
});

test("Perfil · selecionar ONG é reversível até confirmar", () => {
  const a = novo();
  a.clicar("trocaOng");
  a.clicar("ongEscolhe", { v: "mar" });
  igual(a, "S.ong", "patas");
  a.clicar("fechar");
  a.clicar("trocaOng");
  igual(a, "T.ongSel", "patas");
  a.clicar("ongEscolhe", { v: "mar" });
  a.clicar("ongOk");
  igual(a.recarregar(), "S.ong", "mar");
});

test("Início · compromisso pausado e única retomada do treino continuam visíveis", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  render(a, "V.inicio()", /aria-label="Iniciar treino · Corpo todo [AB] · Hoje"/);
  render(a, "semanaLista()", /data-a="semIr" data-v="corrida" aria-label="Corrida \/ caminhada: 0 de \d+ nesta semana\. Abrir"/);
  a.clicar("pausaOk", { v: "semana" });
  treino(a, "academia");
  a.clicar("ir", { v: "inicio" });
  assert.match(texto(a), /Pausa do compromisso ligada/);
  assert.match(texto(a), /Retomar compromisso/);
  assert.equal((texto(a).match(/aria-label="Retomar treino/g) || []).length, 1);
});

test("Demonstração · sair da comparação limpa o modo de dois painéis", () => {
  const a = abrirApp().recarregar("?demo=exemplo&lado=&tema=claro");
  a.clicar("sairDemo");
  igual(a, "location.search", "tema=claro");
});

test("Planos · manter o plano atual confirma e cancela uma troca mesmo no teste grátis", () => {
  const a = novo('S.plano = "solidario"; S.tela = "perfil"; S.testeAte = Date.now() + 100000;');
  a.clicar("planos");
  a.clicar("plSel", { v: "pro" });
  a.clicar("plTrocaOk");
  render(a, "perfil()", /Troca para Pro agendada/);
  a.clicar("planos");
  a.clicar("plSel", { v: "solidario" });
  assert.match(texto(a), /data-a="plCancelaTroca"[^>]*>Manter o Solidário/);
  a.clicar("plCancelaTroca");
  assert.match(modal(a), /Manter o Solidário\?/);
  a.clicar("fechar");
  igual(a, "S.troca.plano", "pro");
  a.clicar("plCancelaTroca");
  a.clicar("plCancelaTrocaOk");
  const recarregado = a.recarregar();
  igual(recarregado, "S.troca", null);
  recarregado.clicar("planos");
  igual(recarregado, "S.planoSel", "solidario");
});



test("Minha academia · salvamento restaura o detalhe e tolera identificador removido", async () => {
  const a = novo('S.tela = "acad"; T.ac = { st:"detalhe", nome:"Aparelho de teste", exercicios:[], musculos:[] };');
  await a.rodar("acadSalvar()");
  const reaberto = a.recarregar();
  await reaberto.rodar('idbOpen = async () => __db; acadLoad().then(() => { T.ac = { st:"carregando" }; return acadRestaurarCadastro(); })');
  igual(reaberto, "T.ac.st", "item");
  render(reaberto, "acad()", /Aparelho de teste/);
  await reaberto.rodar('acadDel(S.acItem);');
  reaberto.rodar('T.ac = { st:"carregando" };');
  await reaberto.rodar("acadRestaurarCadastro()");
  igual(reaberto, "T.ac.st", "lista");
  igual(reaberto, "S.acItem", null);
});

/* ---------- correções P1 da auditoria de UX ---------- */
test("P1-01 · cadastro no sábado tem semana de entrada possível e coerente", () => {
  const a = novo();
  a.rodar('S.q = Object.assign(novoQ("ob"), {g:3,r:2,x:{bike:1}}, {ong:"patas",i:7,disp:[0,1,2,3,4,5,6]})');
  a.rodar("montaSemana(S.q)");
  a.rodar("concluirQ(); desenhar(true)");
  igual(a, "metaSem()", 6);
  assert.ok(a.rodar("metaSemAtual()") <= 2 * 3, "a meta desta semana cabe em 2 dias");
  igual(a, "metaSemAtual()", 3);
  igual(a, "Object.values(semPlano()).flat().length", 6);
  assert.doesNotMatch(texto(a), /Semana de entrada/);
  assert.match(a.rodar("notaEntrada()"), /Semana de entrada/);
  assert.match(a.no("#tela").innerHTML, /Escolha seu primeiro treino/);
  igual(a, "semanas().at(-1)[2]", a.rodar("metaSemAtual()"));
});
test("P1-01 · confirmação do cadastro avisa a semana de entrada", () => {
  const a = novo();
  a.rodar('S.q = Object.assign(novoQ("ob"), {g:3,r:2,x:{}}, {ong:"patas",i:7,disp:[0,2,4,5]})');
  a.rodar("montaSemana(S.q)");
  a.rodar("S.q.i = passos().indexOf('lemb'); S.q.semana = semSugere(S.q, S.q.disp.length ? S.q.disp : [5, 6]); desenhar(true)");
  assert.match(texto(a), /Esta semana:<\/b> \d+ treinos? até domingo\. Depois, 5 por semana/);
});
test("P1-02 · Termos listam o mínimo das sete atividades como as sessões", () => {
  const a = novo();
  const t = a.rodar("regrasContagem()");
  for (const k of ["Academia", "Pilates", "Funcional", "Corrida / caminhada", "Bicicleta", "Natação", "Dança"]) assert.match(t, new RegExp(k.replace("/", "\/")));
  assert.match(t, /1 km/); assert.match(t, /1 km na rua ou 20 min na esteira/); assert.match(t, /500 m/); assert.match(t, /20 min ou mais de aula/);
  assert.match(t, new RegExp(a.rodar("Math.ceil(tMinDe('academia') / 60)") + " min"));
});
test("P1-03 · troca de plano no teste grátis aponta o fim do teste", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000");
  a.clicar("planos");
  a.clicar("plSel", { v: "basico" });
  a.clicar("plTroca");
  assert.match(modal(a), /fim do teste grátis, em 21 de novembro/);
  assert.doesNotMatch(modal(a), /14\/12\/2026/);
  const b = novo("S.testeAte = Date.now() + 7 * 86400000");
  igual(b, "renova()", "21 de dezembro");
});
test("P1-04 · registrar treino feito em até 3 toques conta na meta sem mexer no pote", () => {
  const a = novo();
  const pote0 = a.rodar("pote()");
  a.clicar("regFeito");
  a.clicar("regFeito", { v: "natacao" });
  assert.match(modal(a), /pelo menos 500 m/);
  a.no("#rgV").value = "1000";
  a.clicar("regFeitoOk", { v: "natacao" });
  igual(a, "S.novos.length", 1);
  igual(a, "S.novos[0].manual", true);
  igual(a, "ativFeitas('natacao')", 1);
  igual(a, "pote()", pote0);
  a.clicar("regFeito");
  assert.match(modal(a), /Como treino extra[^]*data-v="natacao"/, "a que já foi feita só entra de novo como extra");
});
test("P1-04 · registro abaixo do mínimo não conta", () => {
  const a = novo();
  a.clicar("regFeito", { v: "corrida" });
  a.no("#rgV").value = "0,5";
  a.clicar("regFeitoOk", { v: "corrida" });
  igual(a, "S.novos.length", 0);
  assert.match(a.no("#rgErr").textContent, /pelo menos 1 km/);
});
test("P1-05 · 1.000 m na piscina registram em metros e contam", () => {
  const a = novo();
  treino(a, "natacao");
  for (let i = 0; i < 4; i++) a.clicar("runPis", { v: "10" });
  min(a, 25);
  assert.match(texto(a), /min\/100 m/);
  a.clicar("runFim");
  assert.match(modal(a), /1000 m \(40 piscinas de 25 m\)/);
  a.clicar("runOk");
  igual(a, "S.novos[0].tipo", "natacao");
  igual(a, "ativFeitas('natacao')", 1);
});
test("P1-05 · a bicicleta é só na rua, em km/h; a parada é cardio da Academia, só com tempo", () => {
  const a = novo();
  treino(a, "bike");
  assert.match(texto(a), /km\/h/); assert.doesNotMatch(texto(a), /data-a="runModo"/);
  a.clicar("runModo", { v: "indoor" }); igual(a, "S.run.modo", undefined);
  a.rodar("S.run = null");
  const no = k => a.rodar("exsDaAtiv('" + k + "').some(e => e.id === 'bikeerg')");
  assert.equal(no("academia"), true); for (const k of ["funcional", "pilates", "calistenia"]) assert.equal(no(k), false, k);
  igual(a, "regDe(daBase('bikeerg'))", "tempo"); igual(a, "etBase('bike').some(e => e.ex === 'bikeerg')", false);
  igual(a, "etBase('bike').some(e => e.ex === 'bicicleta-ao-ar-livre-bicicleta')", true);
});
test("Exercícios · cada um na sua atividade, e nenhum some do app", () => {
  const a = novo(), R = c => a.rodar(c);
  igual(a, "BASE.lista.filter(e => !Object.keys(FICHAS).some(k => naLista(k, e)) && !Object.keys(ETAPAS).some(k => etBase(k).some(x => x.ex === e.id))).length", 0);
  for (const [k, min] of [["corrida", 50], ["caminhada", 45], ["bike", 10], ["natacao", 55], ["danca", 60], ["crosstraining", 440]]) assert.ok(R("etBase('" + k + "').length") >= min, k + " " + R("etBase('" + k + "').length"));
  for (const k of ["funcional", "pilates", "calistenia"]) igual(a, "exsDaAtiv('" + k + "').filter(e => e.tipo === 'K').length", 0);
  igual(a, "Object.keys(ETAPAS).filter(k => { const l = etCat(k).map(e => norm(e.nome)); return new Set(l).size < l.length; }).join()", "");
  igual(a, "['burpee', 'kbswing', 'escalador', 'boxjump', 'remreneg', 'thrusterha'].every(id => naLista('funcional', EX[id]))", true);
  igual(a, "naLista('funcional', EX.sledpush)", false);
  /* treino antigo com um exercício que mudou de lista continua abrindo */
  igual(a, "exsDaLista('pilates', [{ id: 'bikeerg', n: 1 }]).length", 1);
  R("(S.mods = { crosstraining: 2 }, trGarante(), AC.tNovoZero({ v: 'crosstraining' }), AC.pAddAbre({}), T.pq = 'trenó')");
  assert.match(R("pLista()"), /data-a="pAdd"[^>]*><span>[^<]*[Tt]renó/);
});
test("Esteira · sem GPS, conta com 20 min e guarda a distância do painel", () => {
  let a = novo("S.tela = 'treino'; S.sub.treino = 'corrida'");
  a.clicar("runOnde", { v: "esteira" }); assert.match(texto(a), /Conta a partir de 20&nbsp;min/);
  a.clicar("livreIni", { v: "corrida" }); igual(a, "cModo('corrida')", "esteira"); igual(a, "!!S.run.gps", false); a.rodar("AC.runJa()");
  min(a, 19); a.clicar("runFim"); assert.doesNotMatch(modal(a), /Finalizar e registrar/); a.clicar("fechar");
  min(a, 11); a.clicar("runFim"); assert.match(modal(a), /30:00 na esteira/); assert.match(modal(a), /id="rdist"/);
  a.no("#rdist").value = "90"; a.clicar("runOk"); igual(a, "S.novos.length", 0); assert.match(a.no("#rdErr").textContent, /grande demais/);
  a.no("#rdist").value = "5,2"; a.clicar("runOk");
  igual(a, "ativFeitas('corrida')", 1); igual(a, "[S.novos[0].m, S.novos[0].t, S.novos[0].medida].join('|')", "5200|1800|5,20 km em 30:00 na esteira");
  a = novo(); a.clicar("regFeito", { v: "corrida", m: "esteira" }); assert.match(modal(a), /Tempo na esteira/); a.no("#rgV").value = "25"; a.clicar("regFeitoOk", { v: "corrida", m: "esteira" }); igual(a, "ativFeitas('corrida')", 1);
});
test("Corrida e bicicleta · escolher um exercício é opcional e ele vira a etapa do treino", () => {
  const a = novo("S.tela = 'treino'; S.sub.treino = 'corrida'");
  a.clicar("livreExAbre"); assert.match(modal(a), /data-a="livreExPoe"/); assert.doesNotMatch(modal(a), /data-v="Esteira/);
  const nome = a.rodar("livreExs('corrida', 'rua')[1].nome");
  a.clicar("livreExPoe", { v: nome }); assert.ok(texto(a).includes(nome));
  a.clicar("livreIni", { v: "corrida" }); igual(a, "S.run.lista.map(e => e.nome).join()", nome); assert.match(texto(a), /Como fazer/);
  a.rodar("S.run = null"); a.clicar("tipoRun", { v: "caminhada" }); a.clicar("livreIni", { v: "caminhada" }); igual(a, "S.run.lista.length", 0);
});
test("P1-06 · etapas marcadas abaixo do mínimo podem virar sessão parcial", () => {
  const a = novo();
  treino(a, "danca");
  const n = a.rodar("S.run.lista.length");
  for (let i = 0; i < n; i++) a.clicar("runEtapa", { v: "1" });
  assert.match(texto(a), /só conta na semana a partir de 20 min/);
  min(a, 5);
  a.clicar("runFim");
  assert.match(modal(a), /Salvar treino parcial/);
  assert.match(modal(a), /apaga este treino/);
  a.clicar("runOk", { v: "parcial" });
  igual(a, "S.novos.length", 1);
  igual(a, "S.novos[0].parcial", true);
  igual(a, "ativFeitas('danca')", 0);
  igual(a, "cFeita('danca')", false);
});
test("Agenda · o horário mais cedo vai para o topo de Ordem e alarmes", () => {
  const a = novo();
  agenda(a, {6:["academia","corrida","pilates"]}, {6:{academia:"19:00"}});
  a.clicar("semOpen");
  a.clicar("semAl", { d: "6", v: "corrida" });
  igual(a, "semPlano(semCtx())[6].join()", "academia,corrida,pilates");
  a.preencher({ f: "semh", d: "6", v: "corrida" }, "06:00");
  igual(a, "semPlano(semCtx())[6].join()", "corrida,academia,pilates");
  a.preencher({ f: "semh", d: "6", v: "corrida" }, "20:30");
  igual(a, "semPlano(semCtx())[6].join()", "academia,corrida,pilates");
  a.preencher({ f: "semh", d: "6", v: "academia" }, "");
  igual(a, "semPlano(semCtx())[6].join()", "corrida,academia,pilates");
  a.clicar("semMov", { d: "6", v: "pilates", x: "-1" });
  igual(a, "semPlano(semCtx())[6].join()", "corrida,pilates,academia");
  a.clicar("semSalva");
  igual(a, "semPlano()[6].join()", "corrida,pilates,academia");
});
test("Personas · no teste grátis, o Início não mostra aviso nem Ver plano; o Plano segue no Perfil", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000;");
  a.clicar("ir", { v: "inicio" });
  assert.doesNotMatch(texto(a), /Teste grátis até|Ver plano/);
  a.clicar("psAbre", { v: "plano" });
  igual(a, "S.tela", "perfil");
  igual(a, "T.ps", "plano");
});
test("Personas · o peso da série feita passa para a seguinte vazia", () => {
  const a = novo();
  treino(a, "academia");
  a.preencher({ k: "kg", e: "0", i: "0" }, "20");
  a.clicar("registrar", { e: "0", i: "0" });
  igual(a, "S.wk.ser[0][1].kg", "20");
  a.preencher({ k: "kg", e: "0", i: "1" }, "22,5");
  a.clicar("registrar", { e: "0", i: "1" });
  igual(a, "S.wk.ser[0][2].kg", "22,5");
  igual(a, "S.wk.ser[1][0].kg", "");
});
test("Personas · Usar nos outros dias copia o alarme e o próximo dia já sugere o mesmo horário", () => {
  const a = novo();
  agenda(a, {0:["academia"],3:["academia","corrida"],5:["academia"]}, {3:{corrida:"07:00"}});
  a.clicar("semOpen");
  a.clicar("semAl", { d: "0", v: "academia" });
  a.preencher({ f: "semh", d: "0", v: "academia" }, "06:30");
  a.clicar("semAlTodos", { d: "0", v: "academia" });
  igual(a, "JSON.stringify([alDe(3,'academia',semCtx()), alDe(5,'academia',semCtx())])", '["06:30","06:30"]');
  igual(a, "semPlano(semCtx())[3].join()", "academia,corrida");
  a.clicar("semAl", { d: "5", v: "academia" });
  a.clicar("semAl", { d: "5", v: "academia" });
  igual(a, "alDe(5,'academia',semCtx())", "06:30");
});
test("Personas · Explorar põe iniciante primeiro e dá nome a cada Adicionar", () => {
  const a = novo("S.treinos = []; S.semTr = {};");
  a.clicar("expOpen", { v: "academia" });
  const t = texto(a);
  assert.ok(t.indexOf("Superiores para começar") < t.indexOf("Costas e bíceps"));
  assert.match(t, /<h2>Corpo todo<\/h2>/);
  assert.match(t, /aria-label="Adicionar Superiores para começar aos meus treinos"/);
});
test("Personas · cancelar no teste não fala de saldo e o Impacto diz quanto o treino separa", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000;");
  a.clicar("cancelar");
  assert.doesNotMatch(modal(a), /saldo da ONG/);
  a.clicar("fechar");
  a.clicar("ir", { v: "impacto" });
  assert.match(texto(a), /Depois do teste, cada treino da meta separa cerca de <b class="din">R\$ \d+,\d\d<\/b>/);
});
test("Cadastro · ganhar massa e treinar para competição entram no objetivo, com metas, calorias e porquinho próprios", () => {
  const a = novo();
  a.rodar(`S.q = Object.assign(novoQ("ob"), { abre: 0 }); desenhar(true)`);
  assert.match(texto(a), /data-v="massa"[^]*Ganhar massa muscular/); assert.match(texto(a), /data-v="competir"[^]*Treinar para competição/);
  a.clicar("qOp", { v: "massa" }); igual(a, "S.q.obj + qTot(S.q)", "massa0");
  igual(a, "calDoCorpo({ altura: 170, peso: 70, nasc: '1995-01-01', sexo: 'f' }, 'massa').perfil.obj", "ganhar");
  igual(a, "calDoCorpo({ altura: 170, peso: 70, nasc: '1995-01-01', sexo: 'f', alvo: 70 }, 'competir').perfil.obj", "render");
  assert.equal(a.rodar("new Set(['forca','gordura','saude','correr','massa','competir'].map(v => PORQ.pose(v))).size"), 6);
  assert.doesNotMatch(a.rodar("PORQ.pose('massa') + PORQ.pose('competir')"), /NaN|undefined/);
});
/* conta que acabou de sair do cadastro */
const recemChegada = q => {
  const a = novo();
  a.rodar(`S.q = Object.assign(novoQ("ob"), ${JSON.stringify({ exp: "volta", obj: "forca", ong: "patas", disp: [0, 1, 2, 3, 4, 5, 6], ...q })}); montaSemana(S.q); concluirQ(); desenhar(true)`);
  return a;
};
test("Início · a conta nova abre no Início, com 3 passos e sem treino sugerido; Escolher treino leva à aba Treino", () => {
  const a = recemChegada({ g: 2, r: 0, x: { pilates: 1 } });
  igual(a, "S.tela", "inicio"); igual(a, "$('nav').hidden", false);
  assert.match(texto(a), /<b>2 de 3<\/b> prontos para começar/); assert.match(texto(a), /Escolha seu primeiro treino/);
  assert.doesNotMatch(texto(a), /Sugerido para você|Faça o primeiro treino|id="hjT"/);
  assert.match(texto(a), /class="btn" data-a="primeiro">Escolher treino</);
  a.clicar("primeiro");
  igual(a, "S.tela + S.sub.treino", "treinoacademia"); igual(a, "S.treinos.length", 0);
  assert.match(texto(a), /Escolha seu primeiro treino[^]*Ver treinos recomendados[^]*Criar do zero[^]*Receber treino por link/); assert.doesNotMatch(texto(a), /class="btn"/, "sem botão verde na aba vazia");
  a.rodar("aplicaPrograma('Corpo todo A/B')"); a.clicar("ir", { v: "inicio" });
  assert.doesNotMatch(texto(a), /prontos para começar/, "com tudo pronto, a lista sai"); assert.doesNotMatch(texto(a), /data-a="primeiro"/);
});
test("Início · quem só corre ou pedala não tem treino para escolher", () => {
  const a = recemChegada({ g: 0, r: 1, x: { bike: 1 } });
  assert.doesNotMatch(texto(a), /prontos para começar/, "com tudo pronto, a lista sai"); assert.doesNotMatch(texto(a), /data-a="primeiro"/);
});
test("Início · Sua semana só aparece depois do primeiro treino e de 7 dias de conta", () => {
  const a = recemChegada({ g: 2, r: 0, x: {} }), ve = () => /Sua semana/.test(a.rodar("V.inicio()"));
  assert.equal(ve(), false, "conta nova"); a.rodar("S.cadastro = isoMais(DATA_TREINO_ISO, -20)"); assert.equal(ve(), false, "sem treino, nada a mostrar");
  comSemana(a); a.rodar("S.cadastro = isoMais(DATA_TREINO_ISO, -6)"); assert.equal(ve(), false, "primeira semana");
  a.rodar("S.cadastro = isoMais(DATA_TREINO_ISO, -7)"); assert.equal(ve(), true);
  a.rodar("S.tela = 'perfil'; T.ps = 'metas'; desenhar(true)"); assert.match(texto(a), /data-a="semOpen"[^]*Minha semana/, "os dias seguem no Perfil, em Meta da semana");
});
test("Início · sem dia combinado até domingo, Sua semana avisa que a meta começa na segunda", () => {
  const a = recemChegada({ g: 2, r: 0, x: {}, disp: [0, 2] });
  igual(a, "metaSemAtual()", 0);
  const h = a.rodar("semanaLista()"); assert.match(h, /A meta da semana começa na segunda-feira\./); assert.doesNotMatch(h, /<ul class="slista"><\/ul>/);
});
test("Pote · a etiqueta mostra o símbolo da ONG escolhida", () => {
  const a = novo(), simb = new Set(["patas", "prato", "mar", "livro"].map(k => a.rodar(`S.ong = "${k}"; potinho(10).match(/<g fill="var\\(--pata\\)">.*<\\/g>/)[0]`)));
  igual(a, "Object.keys(ONG_SIMB).join()", a.rodar("Object.keys(ONGS).join()"));
  assert.equal(simb.size, 4);
  a.rodar('S.q = novoQ("ob"); S.q.ong = "mar"');
  igual(a, "ongSimb() === ONG_SIMB.mar", true);
});
test("Apps · em Explorar, remover vira um link longe do lugar do Adicionar", () => {
  const a = novo("S.treinos = []; S.semTr = {};");
  a.clicar("expOpen", { v: "academia" });
  a.clicar("expAdd", { v: a.rodar("expOps('academia')[0].id") });
  a.clicar("tdDepois");
  const t = texto(a);
  assert.match(t, /<button class="btn mt" data-a="tComeca"[^>]*>Começar agora<\/button>/);
  assert.match(t, /<button class="lk mt" style="color:var\(--erro\)" data-a="expTira"[^>]*>Remover dos meus treinos<\/button>/);
  assert.doesNotMatch(t, /class="btn b2 mt" data-a="expTira"/);
});
test("Apps · Usar nos outros dias mostra um aviso na tela", () => {
  const a = novo();
  agenda(a, {0:["academia"],3:["academia"],5:["academia"]});
  a.clicar("semOpen");
  a.clicar("semAl", { d: "0", v: "academia" });
  a.preencher({ f: "semh", d: "0", v: "academia" }, "06:30");
  a.clicar("semAlTodos", { d: "0", v: "academia" });
  assert.equal(a.no("#toast").hidden, false);
  assert.match(a.no("#toast").textContent, /às 06:30 também na quinta-feira e no sábado/);
});
test("Personas · nomes da base com maiúscula só no começo, menos nomes próprios", () => {
  const a = novo();
  igual(a, "frase('Desenvolvimento Arnold (Halteres)')", "Desenvolvimento Arnold (halteres)");
  igual(a, "frase('Remada TRX Invertida')", "Remada TRX invertida");
  igual(a, "bid('cisne (swan)') === bid('Cisne (Swan)')", true);
});

test("Início simples · trilha de 3 passos e semana em linhas, sem botões repetidos", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  a.clicar("ir", { v: "inicio" });
  assert.match(texto(a), /aria-label="Como o Pote funciona"[\s\S]*Treine[\s\S]*Bata a meta[\s\S]*O pote enche/);
  assert.equal((texto(a).match(/>Iniciar treino</g) || []).length, 1);
  comSemana(a); a.rodar("desenhar(true)");
  assert.match(texto(a), /class="slin hoje" data-a="semIr" data-v="academia"/);
  assert.equal((texto(a).match(/>Iniciar treino</g) || []).length, 1);
  assert.doesNotMatch(texto(a), /A seguir hoje/);
  assert.match(texto(a), /data-a="semOpen">[\s\S]*?Editar semana/);
});
test("Porquinho · tocar não mostra fala; as moedas do pote sobem de novo até o nível dos treinos do mês", () => {
  const a = novo();
  a.clicar("ir", { v: "inicio" });
  assert.equal(a.rodar("nivelPote()"), 0);
  a.rodar("S.novos.push({ data: '14/11', nome: 'Um', tipo: 'gym' }, { data: '14/11', nome: 'Teste', tipo: 'gym', teste: true }, { data: '14/11', nome: 'Extra', tipo: 'gym', extra: true }); desenhar(true)");
  const n = a.rodar("nMes()");
  assert.equal(a.rodar("nivelPote()"), 1 / n, "só enche com o treino que somou valor: teste e extra ficam de fora");
  a.clicar("porco");
  const t = texto(a);
  assert.doesNotMatch(t, /fala-treino|O porquinho diz/);
  assert.equal(a.no("#moe").getAttribute("style"), `--de:${(8 + 38 / n).toFixed(1)}px`, "as moedas sobem do fundo até o nível do mês");
  assert.match(t, /<circle id="moeda"/);
  assert.match(t, /aria-label="Porquinho. Tocar para as moedas do mês entrarem nele"/);
  assert.doesNotMatch(t.match(/<svg class="cena vivo"[^]*?<\/svg>/)[0], /var\(--vidro\)|textLength/, "no Início, o porquinho é o pote");
  const b = abrirApp(undefined, "?demo=exemplo");
  assert.ok(b.rodar("nivelPote()") > 0 && b.rodar("nivelPote()") <= 1);
});
test("Início simples · tocar numa linha da semana abre a atividade sem começar o treino", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  a.clicar("ir", { v: "inicio" });
  a.clicar("semIr", { v: "corrida" });
  igual(a, "S.tela", "treino");
  igual(a, "S.sub.treino", "corrida");
  igual(a, "!!(S.wk || S.run)", false);
});
test("Progresso · tocar na semana abre cada atividade em linhas, sem os desenhos grandes", () => {
  const a = novo();
  a.rodar("S.novos.push({ data: '14/11', nome: 'Pilates', tipo: 'pilates', ong: S.ong })");
  a.clicar("ir", { v: "progresso" });
  assert.doesNotMatch(texto(a), /Por atividade/);
  assert.match(texto(a), /data-a="semInfo"/);
  a.clicar("semInfo");
  const t = modal(a);
  assert.match(t, /Por atividade/);
  assert.match(t, /class="gb mes ativ"/);
  assert.match(t, /role="listitem" aria-label="Academia: 0 de 1"/);
  assert.doesNotMatch(t, /class="visg"|<svg class="bar"/);
  assert.doesNotMatch(t, /data-a="hojeIr"/);
});
test("Início sem topo fixo · nem a faixa do protótipo aparece no Início", () => {
  const a = novo();
  a.clicar("ir", { v: "inicio" });
  assert.equal(a.no("#cenario").innerHTML, "");
  assert.doesNotMatch(texto(a), /dia simulado/);
  a.clicar("ir", { v: "perfil" });
  assert.match(a.no("#cenario").innerHTML, /Protótipo/);
  assert.doesNotMatch(a.no("#cenario").innerHTML, /dia simulado/);
  assert.doesNotMatch(texto(a), /class="cenario"/);
});
test("Minha semana · sem as dicas de toque e de alarme; o modelo semanal fica embaixo", () => {
  const a = novo();
  a.clicar("semOpen");
  const t = texto(a);
  assert.doesNotMatch(t, /Toque num dia|Para tirar um alarme/);
  assert.equal((t.match(/Modelo semanal/g) || []).length, 1);
  assert.ok(t.indexOf("Modelo semanal") > t.indexOf('data-a="mudo"'), "o modelo semanal vem depois do botão de silenciar");
});
test("Sem dicas · nenhuma tela mostra aviso que some com Entendi", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  for (const v of ["inicio", "treino", "amigos", "calorias", "perfil"]) { a.clicar("ir", { v }); assert.doesNotMatch(texto(a), /Entendi|data-a="dicaOk"/, v); }
  editar(a);
  assert.doesNotMatch(texto(a), /Entendi/);
  a.clicar("ir", { v: "treino" });
  a.clicar("expOpen", { v: "academia" });
  assert.doesNotMatch(texto(a), /Entendi/);
});
test("Treino · a grade mostra só as modalidades que a pessoa faz; a aberta entra sempre", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  a.clicar("ir", { v: "treino" });
  const grade = () => (texto(a).match(/data-a="sub" data-k="treino" data-v="([a-z]+)"/g) || []).map(x => x.match(/data-v="([a-z]+)"/)[1]);
  assert.deepEqual(grade(), ["academia", "corrida"]);
  a.clicar("semIr", { v: "pilates" });
  assert.deepEqual(grade(), ["academia", "corrida", "pilates"]);
  igual(a, "S.sub.treino", "pilates");
});
test("Início · o botão de pular diz que pula só a atividade atual", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  a.clicar("ir", { v: "inicio" });
  assert.match(texto(a), /data-a="pular" data-v="academia" aria-label="Pular atividade atual: academia, e ir para corrida \/ caminhada">[\s\S]*?Pular atividade atual<\/button>/);
});
test("Já treinei essa atividade · abre a aba com seus treinos, recomendados e avulso", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  a.clicar("ir", { v: "inicio" });
  assert.match(texto(a), /data-a="treinei" data-v="academia"[^>]*>[\s\S]*?Já treinei essa atividade<\/button>/);
  assert.doesNotMatch(texto(a), /Já treinei<\/button>/);
  a.clicar("treinei", { v: "academia" });
  igual(a, "S.tela", "treinei");
  const t = texto(a);
  assert.match(t, /O que você fez\?/);
  assert.match(t, /<h2 class="sech">Seus treinos<\/h2>/);
  assert.match(t, /<h2 class="sech">Recomendados<\/h2>/);
  assert.match(t, /Montar treino avulso/);
  assert.match(a.no("nav").innerHTML, /data-a="ir" data-v="inicio" aria-current="page"/);
  a.clicar("treineiVolta");
  igual(a, "S.tela", "inicio");
});
test("Já treinei essa atividade · treino salvo é anotado com o nome dele e conta para a meta", () => {
  const a = novo();
  agenda(a, {5:["academia"]});
  const antes = a.rodar("S.treinos.length"), g = a.rodar("gymSem()"), id = a.rodar("trsAtiv('academia')[0].id"), nome = a.rodar("trsAtiv('academia')[0].nome");
  a.clicar("treinei", { v: "academia" });
  a.clicar("regFeito", { v: "academia", t: id });
  assert.match(a.no("#dlg").innerHTML, new RegExp(nome));
  a.no("#rgV").value = "40";
  a.clicar("regFeitoOk", { v: "academia", t: id });
  igual(a, "S.tela", "inicio");
  igual(a, "S.novos.at(-1).nome", nome);
  igual(a, "S.novos.at(-1).manual", true);
  igual(a, "gymSem()", g + 1);
  igual(a, "S.treinos.length", antes);
});
test("Já treinei essa atividade · recomendado e avulso não entram nos seus treinos", () => {
  const a = novo();
  agenda(a, {5:["academia","corrida"]});
  const antes = a.rodar("S.treinos.length");
  const rec = { id: a.rodar("treineiRecs('academia')[0]?.id"), nome: a.rodar("treineiRecs('academia')[0]?.nome") };
  assert.ok(rec.id, "há recomendado");
  a.clicar("treinei", { v: "academia" });
  a.clicar("regFeito", { v: "academia", t: rec.id });
  a.no("#rgV").value = "40";
  a.clicar("regFeitoOk", { v: "academia", t: rec.id });
  igual(a, "S.novos.at(-1).nome", rec.nome);
  igual(a, "S.treinos.length", antes);
  a.clicar("treinei", { v: "corrida" });
  a.clicar("avAbre", { v: "corrida" });
  assert.match(a.no("#dlg").innerHTML, /Treino avulso/);
  assert.doesNotMatch(a.no("#dlg").innerHTML, /Nome/);
  a.no("#rgV").value = "5";
  a.clicar("regFeitoOk", { v: "corrida", t: "avulso" });
  igual(a, "S.novos.at(-1).nome", "Treino avulso");
  igual(a, "S.treinos.length", antes);
  assert.equal(a.rodar("regPendentes().some(k => k === 'academia' || k === 'corrida')"), false);
});
test("Compromisso · treino fora do combinado de hoje entra como extra, sem meta nem pote", () => {
  const a = novo("S.testeAte = 0");
  agenda(a, {5:["academia"]});
  igual(a, "vale('academia')", true);
  igual(a, "vale('corrida')", false);
  treino(a, "corrida");
  min(a, 31);
  a.clicar("runFim");
  assert.match(modal(a), /Hoje não está combinado para esta atividade/);
  a.clicar("runOk");
  igual(a, "runSem()", 0);
  igual(a, "S.novos.at(-1).extra", true);
  igual(a, "pote()", 0);
  igual(a, "regPendentes().includes('corrida')", false);
  a.clicar("ir", { v: "inicio" });
  assert.match(texto(a), /Hoje não estava combinado para essa atividade/);
  a.rodar("registraTreino('Academia','gym','patas',false)");
  igual(a, "gymSem()", 1);
  assert.ok(a.rodar("pote()") > 0, "o treino combinado separa valor");
});
test("Compromisso · dias fora da disponibilidade ficam apagados e não abrem em lugar nenhum", () => {
  const a = novo();
  a.rodar("S.disp = [0, 2, 5]");
  agenda(a, {0:["academia"],1:["corrida"],5:["academia"]});
  igual(a, "semPlano()[1].length", 0);
  a.clicar("semOpen");
  const t = texto(a);
  assert.match(t, /Dias disponíveis/);
  for (const d of ["Terça-feira", "Quinta-feira", "Sexta-feira", "Domingo"]) assert.match(t, new RegExp(`aria-label="${d}, fora dos seus dias"><button class="sdh" disabled>`), d);
  a.clicar("semDia", { i: "1" });
  igual(a, "T.semDia", null);
  a.clicar("semTog", { d: "1", v: "corrida" });
  igual(a, "semPlano(semRascunho())[1].length", 0);
  a.clicar("semDisp", { v: "1" });
  igual(a, "semRascunho().disp.join()", "0,2,5");
  assert.match(texto(a), /Travados até o mês acabar/);
  assert.doesNotMatch(texto(a), /data-a="semDisp"/);
  a.clicar("semCancel");
  igual(a, "S.disp.join()", "0,2,5");
  a.clicar("tDias", { v: "t-academia" });
  assert.match(modal(a), /aria-label="terça-feira, fora dos seus dias"/i);
  a.clicar("tdTog", { v: "1" });
  igual(a, "T.td.includes(1)", false);
});
test("Compromisso · mudar o dia de hoje vale só a partir da próxima semana", () => {
  const a = novo();
  agenda(a, {5:["academia"]});
  a.clicar("semOpen");
  a.clicar("semTog", { d: "5", v: "corrida" });
  a.clicar("semSalva");
  igual(a, "semPlano()[5].join()", "academia,corrida");
  igual(a, "vale('corrida')", false);
  igual(a, "vale('academia')", true);
  igual(a, "hojeFila().join()", "academia");
});
test("Já treinei essa atividade · treino avulso de academia pede duração e exercícios, kg opcional", () => {
  const a = novo();
  agenda(a, {5:["academia"]});
  const antes = a.rodar("S.treinos.length");
  a.clicar("treinei", { v: "academia" });
  a.clicar("avAbre", { v: "academia" });
  igual(a, "S.tela", "avulso");
  assert.doesNotMatch(texto(a), /Nome/);
  assert.match(texto(a), /Duração \(min\)/);
  assert.match(texto(a), /Kg<span class="sr"> \(opcional\)/);
  a.clicar("avOk");
  assert.match(texto(a), /id="avErr"[^>]*>[^<]*duração/);
  a.no("#avMin").value = "40";
  a.clicar("avOk");
  assert.match(texto(a), /id="avErr"[^>]*>[^<]*pelo menos um exercício/);
  const ex = a.rodar("exsDaAtiv('academia').find(x => !exPor('academia', x.id).so && regDe(exPor('academia', x.id)) !== 'tempo').id"), ex2 = a.rodar("exsDaAtiv('academia').filter(x => !exPor('academia', x.id).so && regDe(exPor('academia', x.id)) !== 'tempo')[1].id");
  a.clicar("avEscolhe", { i: "0" }); a.clicar("avPoe", { v: ex });
  a.clicar("avOk");
  assert.match(texto(a), /id="avErr"[^>]*>[^<]*repetições/);
  a.no("#avR0").value = "12"; a.no("#avK0").value = "20";
  a.clicar("avMais");
  igual(a, "T.av.exs.length", 2);
  igual(a, "T.av.exs[0].reps", "12");
  a.clicar("avEscolhe", { i: "1" }); a.clicar("avPoe", { v: ex2 }); a.no("#avR1").value = "10"; a.no("#avK1").value = "";
  a.clicar("avOk");
  igual(a, "S.tela", "inicio");
  igual(a, "S.novos.at(-1).nome", "Treino avulso");
  igual(a, "S.novos.at(-1).medida", "40 min");
  igual(a, "S.novos.at(-1).exs.length", 2);
  igual(a, "S.novos.at(-1).exs[0].kg", 20);
  igual(a, "'kg' in S.novos.at(-1).exs[1]", false);
  igual(a, "gymSem()", 1);
  igual(a, "S.treinos.length", antes);
});
test("Já treinei · fora do combinado para hoje, entra como treino extra e não conta na meta", () => {
  const a = novo();
  agenda(a, {4:["academia"]});
  a.clicar("ir", { v: "inicio" });
  assert.match(texto(a), /Já treinei/); assert.doesNotMatch(texto(a), /Já treinei essa atividade/);
  igual(a, "regPendentes().length", 0);
});
test("Cardio · Progresso mostra a evolução de cada sessão e compara com a anterior", () => {
  const a = novo("S.testeAte = 0");
  agenda(a, {5:["corrida"]});
  a.clicar("ir", { v: "progresso" });
  a.clicar("progAbre", { v: "rec" });
  a.clicar("cdK", { v: "corrida" });
  assert.match(texto(a), /Ainda sem treinos/);
  a.rodar("S.novos.push({ data: '07/11', nome: 'Corrida leve', tipo: 'run', ong: 'patas', t: 1800, m: 5000, medida: '5,00 km em 30:00' })");
  treino(a, "corrida"); min(a, 31); a.clicar("runFim"); a.clicar("runOk");
  a.clicar("ir", { v: "progresso" }); assert.match(texto(a), /data-v="rec"[^]*Recordes/); a.clicar("progAbre", { v: "rec" });
  const t = texto(a);
  assert.match(t, /<svg class="gl"[^>]*aria-label="Distância por treino, em km"/);
  assert.match(t, /Último treino · 14.nov/);
  assert.match(t, /Comparado ao anterior \(7.nov\)/);
  assert.match(t, /Seus recordes/);
  assert.match(t, /Melhor ritmo/);
  a.clicar("cdM", { v: "ritmo" });
  assert.match(texto(a), /aria-label="Ritmo por treino, em min\/km"/);
  assert.match(texto(a), /Mais alto no gráfico, mais rápido/);
  a.clicar("pt", { i: "0" });
  assert.match(texto(a), /aria-pressed="true" aria-label="7.nov: 6:00 min\/km"/);
  assert.doesNotMatch(texto(a), /id="lei"/);
});
test("Cardio · treino registrado depois entra com o número informado; dança mostra só o tempo", () => {
  const a = novo();
  agenda(a, {5:["danca"]});
  a.clicar("treinei", { v: "danca" });
  a.clicar("avAbre", { v: "danca" });
  a.no("#rgV").value = "45";
  a.clicar("regFeitoOk", { v: "danca", t: "avulso" });
  a.rodar("S.tela = 'progresso'; S.sub.progresso = 'rec'; S.cdK = 'danca'; desenhar(true)");
  const t = texto(a);
  assert.match(t, /<h2>Dança: 45 min/);
  assert.doesNotMatch(t, /data-a="cdM"/);
  assert.match(t, /Registrado depois: vale o número informado/);
});
test("Evolução · sem dados mostra o aviso; a conta de exemplo tem volume da academia e cardio", () => {
  const a = novo("S.metasAtuais = { g: 0, r: 0 }; S.mods = { pilates: 1 }");
  a.clicar("ir", { v: "progresso" });
  a.clicar("progAbre", { v: "rec" });
  assert.match(texto(a), /<h2>Pilates<\/h2><p>Ainda sem treinos/);
  assert.doesNotMatch(texto(a), /data-a="cdK"/);
  const b = abrirApp(undefined, "?demo=exemplo");
  assert.match(b.rodar("S.tela = 'progresso'; S.sub.progresso = 'rec'; desenhar(true); document.querySelector('#tela').innerHTML"), /class="abas grade"[\s\S]*data-v="academia"[\s\S]*<span>Academia<\/span>/);
  b.rodar("S.tela = 'progresso'; S.sub.progresso = 'rec'; S.cdK = null; desenhar(true)");
  assert.match(texto(b), /aria-label="Volume por treino, em kg"/);
  assert.match(texto(b), /Maior volume/);
  b.rodar("S.cdK = 'bike'; desenhar(true)");
  assert.match(texto(b), /Velocidade/);
  assert.match(texto(b), /Seus recordes/);
});
test("Dias por mês · Minha semana trava os dias; no começo do mês o app pergunta de novo", () => {
  const a = novo("S.dispMes = '11/2026'; S.disp = [0, 2, 5]");
  agenda(a, {0:["academia"],2:["corrida"],5:["academia"]});
  a.rodar("S.tela = 'inicio'; desenhar(true)");
  assert.doesNotMatch(texto(a), /Seus dias deste mês/);
  a.clicar("semOpen");
  assert.match(texto(a), /Travados até o mês acabar/);
  assert.match(texto(a), /class="rdias trava"/);
  a.clicar("simMes");
  assert.match(texto(a), /Dias do mês/);
  igual(a, "document.querySelector('nav').hidden", true);
  a.clicar("mesDisp", { v: "1" });
  a.clicar("mesOk");
  igual(a, "S.disp.join()", "0,1,2,5");
  igual(a, "S.dispMes", "11/2026");
  igual(a, "S.diasFixos", false);
  assert.doesNotMatch(texto(a), /Seus dias deste mês/);
  a.clicar("semOpen"); a.clicar("simMes");
  a.clicar("mesFixo");
  assert.match(texto(a), /nos próximos meses, os dias continuam os mesmos/);
  a.clicar("mesOk");
  igual(a, "S.diasFixos", true);
  a.rodar("S.dispMes = '10/2026'; desenhar(true)");
  assert.doesNotMatch(texto(a), /Seus dias deste mês/);
  a.clicar("semOpen");
  assert.doesNotMatch(texto(a), /data-a="simMes"/);
});
test("Treino perdido · pop-up com os treinos combinados que passaram, uma vez só", () => {
  const a = novo("S.cadastro = '2026-11-09'; S.testeAte = null");
  agenda(a, {0:["academia"],2:["corrida"],5:["academia"]});
  a.rodar("S.novos.push({ data: '11/11', nome: 'Corrida leve', tipo: 'run', ong: S.ong, t: 1800, m: 5000 }); S.tela = 'inicio'; desenhar(true)");
  igual(a, "dlg.open", true);
  assert.match(modal(a), /Treino perdido/);
  assert.match(modal(a), /Academia/);
  assert.match(modal(a), /Segunda-feira, 9 de novembro/);
  assert.doesNotMatch(modal(a), /Quarta/);
  assert.match(modal(a), /nem para o pote/);
  a.rodar("dlg.close(); desenhar(true)");
  igual(a, "dlg.open", false);
  const b = novo("S.cadastroD = 14");
  agenda(b, {0:["academia"],5:["academia"]});
  b.rodar("S.tela = 'inicio'; desenhar(true)");
  igual(b, "dlg.open", false);
});
test("Treino avulso · pode ser salvo nos seus treinos e o volume entra na Evolução", () => {
  const a = novo("S.plano = 'pro'");
  agenda(a, {5:["academia"]});
  const antes = a.rodar("S.treinos.length");
  a.clicar("treinei", { v: "academia" });
  assert.match(texto(a), /Dá para salvar nos seus treinos/);
  a.clicar("avAbre", { v: "academia" });
  const ex = a.rodar("exsDaAtiv('academia').find(({ id }) => { const e = exPor('academia', id); return !e.so && regDe(e) !== 'tempo'; }).id");
  a.no("#avMin").value = "45";
  a.clicar("avEscolhe", { i: "0" }); a.clicar("avPoe", { v: ex }); a.no("#avR0").value = "10"; a.no("#avK0").value = "32,5";
  a.clicar("avSalvar");
  assert.match(texto(a), /Nome do treino/);
  a.no("#avNome").value = "Treino do hotel";
  a.clicar("avOk");
  igual(a, "S.treinos.length", antes + 1);
  igual(a, "S.treinos.at(-1).nome", "Treino do hotel");
  igual(a, "S.treinos.at(-1).l[0].ser[0].kg", "32,5");
  igual(a, "S.treinos.at(-1).l[0].ser[0].r", "10");
  igual(a, "S.novos.at(-1).nome", "Treino do hotel");
  igual(a, `cargasSalvas()[${JSON.stringify(ex)}].at(-1)[2]`, 32.5);
  a.rodar("S.tela = 'progresso'; S.sub.progresso = 'rec'; S.cdK = 'academia'; desenhar(true)");
  assert.match(texto(a), /Academia: 325 kg/);
});
test("Histórico · lista todos os treinos por dia, com o que valeu, e filtra por atividade", () => {
  const a = novo("S.testeAte = null; S.cadastroD = 14");
  agenda(a, {5:["academia"]});
  a.clicar("ir", { v: "progresso" });
  a.clicar("progAbre", { v: "hist" });
  assert.match(texto(a), /Ainda sem treinos/);
  a.rodar("S.novos.push({ data: '14/11', nome: 'Corpo todo A', tipo: 'gym', ong: S.ong, centavos: 67 }, { data: '14/11', nome: 'Pilates', tipo: 'pilates', ong: S.ong, extra: true, fora: true }, { data: '14/11', nome: 'Treino avulso', tipo: 'danca', ong: S.ong, manual: true, medida: '45 min' }); desenhar(true)");
  const t = texto(a);
  assert.match(t, /3 treinos/);
  assert.match(t, /2 contaram para a meta/);
  assert.match(t, /class="hdia">Hoje</);
  assert.match(t, /\+R\$\s?0,67/);
  assert.equal((t.match(/>Não contou</g) || []).length, 1);
  assert.doesNotMatch(t, /Fora do dia|Registrado depois/);
  a.clicar("histAb", { v: "14/11-100001" });
  assert.match(texto(a), /Feito fora do dia combinado/);
  a.clicar("histAb", { v: "14/11-100002" });
  assert.match(texto(a), /Registrado depois: conta para a meta/);
  assert.doesNotMatch(texto(a), /Feito fora do dia combinado/);
  assert.match(t, /45 min/);
  a.clicar("histK", { v: "pilates" });
  assert.match(texto(a), /1 treino</);
  assert.doesNotMatch(texto(a), /Corpo todo A/);
});
test("Histórico · conta de exemplo mostra os treinos antigos aos poucos", () => {
  const b = abrirApp(undefined, "?demo=exemplo");
  b.rodar("S.tela = 'progresso'; S.sub.progresso = 'hist'; desenhar(true)");
  const n = (texto(b).match(/class="hit"/g) || []).length;
  assert.equal(n, 20);
  assert.match(texto(b), /data-a="histMais"/);
  b.clicar("histMais");
  assert.equal((texto(b).match(/class="hit"/g) || []).length, 40);
  assert.match(texto(b), /class="hdia">Ontem</);
});
test("Progresso · dentro do Perfil, com a semana antes das opções, sem abas, e a Liga no Impacto", () => {
  const a = novo("S.cadastro = '2026-11-09'; S.testeAte = null; S.plano = 'pro'");
  agenda(a, {0:["academia"],2:["corrida"],5:["academia"]});
  a.rodar("S.novos.push({ data: '11/11', nome: 'Corrida leve', tipo: 'run', ong: S.ong, t: 1800, m: 5000 }); S.perdasVistas = ['09/11:academia']");
  a.clicar("ir", { v: "progresso" });
  const t = texto(a);
  assert.match(t, /class="card rsem"/);
  assert.match(t, /aria-label="segunda-feira: perdido"/);
  assert.match(t, /aria-label="quarta-feira: feito"/);
  assert.match(t, /aria-label="sábado: hoje"/);
  assert.match(t, /aria-label="terça-feira: sem treino"/);
  assert.doesNotMatch(t, /data-k="progresso"/);
  assert.match(t, /Você já fez 1\. Cada treino que falta ainda conta\./, "não promete o que não cabe mais na semana");
  assert.match(t, /data-v="hist"[^]*Histórico<[^]*1 treino</);
  assert.doesNotMatch(t, /data-v="liga"/);
  a.clicar("ir", { v: "impacto" });
  a.clicar("sub", { k: "impacto", v: "liga" });
  assert.match(texto(a), /pontos/);
  a.rodar("S.sub.progresso = 'carga'; S.tela = 'progresso'; desenhar(true)");
  igual(a, "S.sub.progresso", "semana");   // aba salva por uma versão antiga
  assert.match(texto(a), /class="card rsem"/);
});
test("Progresso · conta nova mostra só o começo; as páginas voltam para a mesma tela", () => {
  const a = novo();
  a.clicar("ir", { v: "progresso" });
  igual(a, "S.tela", "perfil");
  assert.match(texto(a), /data-v="comida"/);
  assert.doesNotMatch(texto(a), /rsem|evolTroca|data-v="hist"|data-v="rec"/);
  a.rodar("S.novos.push({ data: '14/11', nome: 'Pilates', tipo: 'pilates', ong: S.ong, t: 1800 }); desenhar(true)");
  assert.match(texto(a), /class="card rsem"[^]*data-a="evolTroca"[^]*data-v="hist"/);
  for (const [v, h] of [["hist", "Histórico"], ["rec", "Recordes"], ["comida", "Alimentação"]]) {
    a.clicar("progAbre", { v });
    assert.match(texto(a), new RegExp(`aria-label="Voltar ao Perfil"[^]*<h1 tabindex="-1">${h}</h1>`));
    a.clicar("progVolta"); igual(a, "S.sub.progresso", "semana");
  }
  a.clicar("progAbre", { v: "hist" }); a.clicar("ir", { v: "inicio" }); a.clicar("ir", { v: "progresso" });
  igual(a, "S.sub.progresso", "semana");
});
test("Evolução · o cartão mostra a carga do exercício mais repetido, o ganho, e Trocar muda exercício, medida e período", () => {
  const a = novo();
  a.rodar("const dias = ['2026-10-12', '2026-10-26', '2026-11-09', '2026-11-11'], n = d => Math.round((Date.parse(d) - Date.parse('2025-12-31')) / 864e5); S.cargas = { leg: dias.map((d, i) => [dataCurta(d), n(d), 40 + i * 2.5, 10]), supreto: [['11/11', n('2026-11-11'), 20, 12]] }; S.novos = dias.map(dia => ({ dia, data: dataCurta(dia), nome: 'A', tipo: 'gym', ong: S.ong, vol: 1000 })); S.cdK = 'academia'");
  a.clicar("ir", { v: "progresso" });
  assert.match(texto(a), /Leg press[^]*<b>47,5 kg<\/b><span>\+7,5 kg em 4 semanas</);
  assert.equal((texto(a).match(/data-a="pt"/g) || []).length, 3, "duas sessões na mesma semana viram um ponto, o mais pesado");
  a.clicar("pt", { i: "0" }); assert.match(texto(a), /<b>40 kg<\/b><span>12.out a 18.out · 10 repetições</);
  a.clicar("evolTroca"); assert.match(modal(a), /O que você quer ver\?[^]*Volume total[^]*Leg press[^]*Período[^]*Pronto/);
  a.clicar("evolVisao", { v: "diario" }); igual(a, "S.ptG", null); assert.equal((texto(a).match(/data-a="pt"/g) || []).length, 4);
  a.clicar("evolMedida", { v: "ex:supreto" }); assert.match(texto(a), /<b>20 kg<\/b>[^]*Repita este exercício para ver o gráfico/);
  a.clicar("evolMedida", { v: "vol" }); assert.match(texto(a), /Volume total por dia/);
  assert.match(modal(a), /aria-checked="true"[^>]*data-v="vol"/, "a janela acompanha a escolha");
  a.clicar("fechar"); a.clicar("progAbre", { v: "rec" });
  assert.match(texto(a), /Seus recordes[^]*Leg press[^<]*<span class="s p2 vtab">11.nov<\/span><\/td><td>47,5 kg × 10</); assert.doesNotMatch(texto(a), /Supino reto[^<]*<\/td>/, "um treino só não é recorde");
});
test("Evolução · treino de academia concluído guarda o volume de kg × repetições", () => {
  const a = novo("S.plano = 'pro'");
  treino(a, "academia");
  a.rodar("XS().forEach((x, e) => S.wk.ser[e].forEach(s => { if (regDe(x) === 'tempo') s.t = '00:40'; else { if (!x.so) s.kg = '20'; s.reps = '10'; } s.ok = true; }))");
  const esperado = a.rodar("volumeWk()");
  assert.ok(esperado > 0);
  a.avancar(40 * 60000);
  a.clicar("finalizar");
  igual(a, "S.novos.at(-1).vol", esperado);
});
test("Liga · pontos de exemplo perto dos seus, só os 5 primeiros e você na lista curta", () => {
  const b = abrirApp(undefined, "?demo=exemplo");
  const l = b.rodar("JSON.stringify(ligaLista())"), L = JSON.parse(l);
  assert.equal(L.length, 15);
  assert.ok(L.every(p => p[1] % 50 === 0), "todos os pontos são múltiplos de 50");
  const eu = L.find(p => p[2])[1];
  assert.ok(L[0][1] <= eu * 1.25, "o primeiro não está muito longe de você");
  const t = b.rodar("liga()");
  assert.match(t, /Ver a liga inteira \(15\)/);
  assert.match(t, /Até o 5º sobem para a Liga Bronze/);
  const a = novo();
  const n = a.rodar("liga()");
  assert.match(n, /Liga Ferro · 15º lugar/);
  const curta = n.split("<details")[0];
  assert.match(curta, /<li class="zona" aria-hidden="true">…<\/li>[\s\S]*<b>14º [\s\S]*<li class="eu"><span class="nm"><b>15º Você<\/b>/);
  assert.doesNotMatch(curta, /<b>8º /);
});
test("Minha academia · no Treino é só uma linha; foto, texto e áudio ficam lá dentro, com as máquinas", () => {
  const a = novo();
  a.clicar("ir", { v: "treino" }); a.clicar("sub", { k: "treino", v: "academia" });
  assert.match(texto(a), /data-a="acOpen">[\s\S]*?<span>Minha academia<\/span>[\s\S]*Diga quais máquinas tem na sua academia para fazermos treinos direcionados para você/);
  assert.doesNotMatch(texto(a), /Fotografar máquina|Descrever um exercício/);
  a.clicar("acOpen"); a.rodar("T.ac = { st: 'lista' }; desenhar(true)");
  assert.match(texto(a), /Conte aqui os aparelhos e exercícios que você viu na sua academia\. Assim o app recomenda exercícios feitos para você\./);
  assert.match(texto(a), /data-a="acAdd">[\s\S]*?Fotografar máquina[\s\S]*?data-a="qualAbre" data-v="ex">[\s\S]*?Descrever um exercício em texto[\s\S]*data-a="acManual"/);
  assert.equal((texto(a).match(/data-a="qualAbre"/g) || []).length, 1); assert.doesNotMatch(texto(a), /Suas máquinas/);
  a.rodar("window.webkitSpeechRecognition = function () {}; ACAD.list.push({ id: 'eqT', nome: 'Leg press da academia', idEquipamento: 'leg45', exercicios: POTE_EQ.porId.leg45.exercicios.slice(), thumb: null, atualizado: 1 }); desenhar(true)");
  assert.match(texto(a), /data-voz="1">[\s\S]*?Descrever um exercício em áudio[\s\S]*Suas máquinas \(1\)[\s\S]*Leg press da academia/);
  a.rodar("S.tela = 'treino'"); a.clicar("sub", { k: "treino", v: "pilates" });
  assert.doesNotMatch(texto(a), /Minha academia/); assert.match(texto(a), /data-a="qualAbre"[^>]*>[\s\S]*?Descrever um exercício</);
});
test("Recomendados · respeitam as máquinas cadastradas, sem mexer em quem não cadastrou nem nos treinos salvos", () => {
  const a = novo(), ids = "JSON.stringify(expOps('academia').map(r => [r.id, r.l.map(i => exCanon(i.id))]))", antes = JSON.parse(a.rodar(ids)), salvos = a.rodar("JSON.stringify(S.treinos)");
  const poe = l => a.rodar(`ACAD.list = ${JSON.stringify(l)}.map(id => ({ id: "x" + id, nome: id, idEquipamento: id, exercicios: POTE_EQ.porId[id].exercicios.slice() }))`);
  assert.ok(antes.some(([, l]) => l.includes("leg")) && !antes.some(([id]) => id === "r-academia-maquinas"));
  poe(["halteres"]); const so = JSON.parse(a.rodar(ids)); assert.ok(!so.some(([, l]) => l.includes("leg") || l.includes("pux")), "sai o que pede máquina que não existe lá");
  const grupo = id => a.rodar(`exBase("${id}").grupo`);
  antes.forEach(([id, l]) => { const d = so.find(x => x[0] === id)[1]; assert.equal(new Set(d).size, l.length, id); l.forEach((x, i) => assert.equal(grupo(d[i]), grupo(x), `${id}: ${x} e ${d[i]}`)); });
  poe(["leg45", "supmaq", "remadamaq", "mesaflex"]); const com = JSON.parse(a.rodar(ids));
  assert.equal(com[0][0], "r-academia-maquinas"); assert.ok(com[0][1].length >= 4); assert.equal(a.rodar("recDasMaquinas()[0].l.every(i => exsMinhaAcad().has(i.id))"), true);
  assert.ok(com[1][1].includes("leg"), "a máquina que existe fica");
  assert.equal(a.rodar("JSON.stringify(S.treinos)"), salvos);
  a.clicar("expOpen", { v: "academia" }); assert.match(texto(a), /Ajustados às máquinas da sua academia/); a.clicar("expAdd", { v: "r-academia-maquinas" }); igual(a, "S.treinos.at(-1).nome", "Com as suas máquinas"); assert.equal(a.rodar("S.treinos.at(-1).l.every(i => i.ser.length === 3)"), true);
});
test("Qual é? · descrição em palavras traz os 5 mais prováveis, de exercício ou de aparelho", () => {
  const a = novo();
  const top = (q, m) => a.rodar(`qualTop(${JSON.stringify(q)}, "${m}").map(x => x.nome).join("|")`).split("|");
  assert.equal(top("deitado no banco empurrando a barra pra cima", "ex")[0], "Supino Reto");
  assert.match(top("agachamento com a barra nas costas", "ex")[0], /^Agachamento/);
  assert.equal(top("levantando os braços pro lado com halter", "ex")[0], "Elevação Lateral");
  assert.equal(top("deitado de barriga pra baixo dobrando a perna na máquina", "ex")[0], "Mesa Flexora");
  assert.equal(top("sentado esticando as pernas", "ex")[0], "Cadeira Extensora");
  assert.match(top("agachamento com mochila", "ex")[0], /Mochila$/);
  assert.match(top("remada na polia", "ex")[0], /^Remada/); assert.match(top("giro com macebell", "ex")[0], /Macebell/);
  assert.equal(a.rodar(`riscosDe("academia", { id: BASE.lista.find(e => e.nome === "Moinho com Clava").id }).length`), 0);
  assert.match(top("sentado, empurra uma plataforma com as pernas", "eq")[0], /^Leg press/);
  assert.equal(top("cadeira que estica a perna", "eq")[0], "Cadeira extensora");
  assert.ok(top("deitado no banco empurrando a barra pra cima", "ex").length <= 5);
  assert.equal(a.rodar("qualTop('xyzw qwerty', 'ex').length"), 0);
  a.clicar("qualAbre", { v: "ex" });
  assert.match(modal(a), /Como é o exercício\?/);
  a.preencher({ f: "qualq" }, "remada curvada com barra");
  assert.match(a.no("#qualr").innerHTML, /<ol class="qres">[\s\S]*Remada curvada/);
  a.clicar("qualModo", { v: "eq" });
  assert.match(modal(a), /Como é o aparelho\?/);
  a.preencher({ f: "qualq" }, "cadeira que estica a perna");
  assert.match(a.no("#qualr").innerHTML, /data-a="qualEq" data-v="extensora"/);
  a.clicar("qualEq", { v: "extensora" });
  assert.equal(a.rodar("S.tela + ' ' + T.ac.st + ' ' + T.ac.sel"), "acad detalhe extensora");
});
test("Minha academia · a identificação por foto mostra até 5 opções", () => {
  const a = novo();
  a.rodar("S.tela = 'acad'; const ids = POTE_EQ.lista.slice(0, 5).map(x => x.id); T.ac = { st: 'resultado', top: ids.map((id, i) => ({ id, conf: .5 - i * .05 })), sel: ids[0], res: [] }; desenhar(true)");
  assert.equal((texto(a).match(/data-a="acAlt"/g) || []).length, 4);
});
test("Foto do prato · aba Calorias no lugar do Impacto, com o limite do plano: Pro e Solidário 3 por dia, Básico 1", () => {
  const a = novo();
  assert.deepEqual(a.rodar("ABAS.map(x => x[0]).join()"), "inicio,treino,amigos,calorias,perfil");
  assert.doesNotMatch(texto(a), /pratofoto/);
  a.rodar("S.plano = 'pro'");
  a.clicar("ir", { v: "calorias" });
  assert.match(texto(a), /<h1 tabindex="-1">Calorias<\/h1>/);
  assert.doesNotMatch(texto(a), /calsub|Metas de macros de referência/);
  assert.match(texto(a), /aria-label="Macronutrientes do dia"[^]*<b>0<\/b><small> g[^]*Proteínas[^]*<b>0<\/b><small> g[^]*Carboidratos[^]*<b>0<\/b><small> g[^]*Gorduras/);
  assert.match(texto(a), /class="caltr"\/>[^]*data-a="calMetaAbrir">Definir meta/, "sem meta, o anel é contínuo e vazio, e o botão chama para definir");
  assert.match(a.no("nav").innerHTML, /aria-current="page"><svg[^]*?<rect x="12.5" y="13.5"[^]*?<\/svg>Calorias<\/button>/);
  assert.match(texto(a), /<div class="calhoje"><div class="caldia"[^]*class="calresumo"[^]*<section class="calrefeicoes[^]*<\/section><\/div>\s*<div class="caladd">/, "o resumo e as refeições do dia ficam no mesmo cartão");
  assert.match(texto(a), /id="calrefeicoes-t"[^]*id="caladd-t" tabindex="-1">Adicionar alimentos nas refeições<\/h2>\s*<section class="calcaixa"[^>]*><div class="calvias"[^]*data-modo="foto"[^>]*aria-label="Fotografar prato de comida"[^]*class="talheres"[^]*>Foto do prato<[^]*data-modo="codigo"[^]*>Código de barras<[^]*data-modo="rotulo"[^]*>Rótulo nutricional<[^]*class="calou">ou<[^]*id="calbusca"[^]*id="callista"/);
  a.clicar("pratoCamera");
  assert.match(modal(a), /<video id="barra-video"[^]*Fotografar prato de comida[^]*Ler código de barras/);
  assert.match(modal(a), /data-f="comida-galeria"[^]*data-a="comidaCapturar"[^]*data-a="comidaFlash"/);
  assert.match(a.no("#barra-status").textContent, /Câmera indisponível/);
  assert.match(modal(a), /Ler código de barras/);
  a.clicar("fechar");
  assert.equal((texto(a).match(/data-a="pratoDescrever"/g) || []).length, 1);
  assert.match(texto(a), />Rótulo nutricional<[^]*Texto<[^]*3 de 3 fotos ou rótulos disponíveis hoje<\/p><\/section>[^]*class="calou">ou<[^]*id="calcomidas">\s*<div class="calbusca">[^]*<section id="callista"/);
  assert.doesNotMatch(texto(a), /data-ref="/);
  assert.match(texto(a), /3 de 3 fotos ou rótulos disponíveis hoje/);
  a.rodar("S.plano = 'solidario'; desenhar(true)");
  assert.match(texto(a), /3 de 3 fotos ou rótulos disponíveis hoje/);
  a.rodar("S.plano = 'basico'; desenhar(true)");
  assert.match(texto(a), /1 de 1 foto ou rótulo disponível hoje/);
  a.rodar("S.pratoDia = { d: diaLocal(), n: 1 }; desenhar(true)");
  a.clicar("pratoCamera");
  assert.match(modal(a), /id="comida-foto"[^>]*disabled/); assert.match(modal(a), /id="comida-rotulo"[^>]*aria-label="Digitar rótulo nutricional">/);
  assert.match(modal(a), /id="comida-codigo"[^>]*aria-pressed="true"/);
  assert.match(modal(a), /id="comida-captura"[^>]*\bhidden\b/);
  assert.match(modal(a), /class="comida-base"[^]*id="comida-manual"[^>]*>Digitar código de barras<[^]*id="comida-flash"/);
  assert.match(modal(a), /data-a="barraAbrir"/);
  a.clicar("fechar");
  assert.match(texto(a), /Você já usou a foto ou o rótulo de hoje\. Amanhã tem de novo\. O rótulo você ainda pode digitar\. No Pro e no Solidário são 3 por dia\./);
  assert.match(texto(a), /0 de 1 foto ou rótulo disponível hoje/);
  assert.equal(a.rodar("BENEF.find(b => /fotos ou rótulos/.test(b[0])).join()"), "3 fotos ou rótulos por dia,2"); assert.match(a.rodar("GLOSSARIO['Foto do prato']"), /mesmo limite: 1 por dia no Básico e 3 no Pro e no Solidário/);
});
test("Foto do prato · pede consentimento, mostra alimentos, porção em toques e refeição, e deixa esconder os números", async () => {
  const a = novo();
  a.rodar("S.plano = 'pro'; T.pratoFrom = 'calorias'; S.tela = 'prato'; T.prato = { st: 'confirmar', img: 'data:image/jpeg;base64,AAAA', ref: 'jantar' }; desenhar(true)");
  assert.match(texto(a), /Enviar a foto\?[\s\S]*Cloudflare[\s\S]*não fica guardada[\s\S]*não substitui nutricionista ou médico/);
  a.clicar("pratoEnviar");
  assert.match(texto(a), /Analisando o prato/);
  assert.equal(a.rodar("S.pratoOk"), true);
  a.avancar(1000);
  await new Promise(r => setImmediate(r));
  const t = texto(a);
  assert.match(t, /Estimativa por IA · exemplo/);
  assert.match(t, /arroz branco[\s\S]*feijão carioca[\s\S]*frango grelhado[\s\S]*salada de alface e tomate/);
  assert.match(t, /<p class="prtot">400 a 540 kcal<\/p><p class="calmac">[^]*?Carbo 58 g[^]*?Prot 48 g[^]*?Gord 5 g/);   // 468 kcal ± 15%
  assert.match(t, /data-v="jantar" aria-pressed="true">Jantar<\/button>/);
  assert.equal((t.match(/data-a="pratoPor"/g) || []).length, 20);
  assert.doesNotMatch(t, /data-a="pratoG"/);
  assert.equal(a.rodar("pratoUsadas()"), 1);
  a.clicar("pratoPor", { v: "0", p: "3" });
  assert.match(texto(a), /<b>arroz branco<\/b><small>225 g · cerca de 285 kcal/);
  assert.match(texto(a), /data-v="0" data-p="3" aria-pressed="true">1½<\/button>/);
  a.clicar("pratoRef", { v: "almoco" });
  assert.match(texto(a), /data-v="almoco" aria-pressed="true">Almoço<\/button>/);
  a.clicar("pratoTira", { v: "3" });
  assert.doesNotMatch(texto(a), /salada de alface/);
  a.clicar("pratoKcal");
  assert.doesNotMatch(texto(a), /kcal/);
  assert.match(texto(a), /Mostrar as calorias/);
  a.clicar("pratoKcal");
  a.clicar("pratoBack");
  assert.equal(a.rodar("S.tela"), "calorias");
  const c = texto(a);
  assert.match(c, /class="caln"[^>]*>551<\/text><text[^>]*class="calr">kcal hoje<\/text>/);
  assert.match(c, /2 de 3 fotos ou rótulos disponíveis hoje/);
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "calorias" });
  assert.match(texto(a), /Almoço<\/b><span class="p2">551 kcal<\/span>[^]*?<button class="calit" data-a="pratoVer" data-v="r[^"]+"><span>arroz branco, feijão carioca, frango grelhado<\/span>/);
  assert.doesNotMatch(texto(a), /Jantar<\/b>/);
  assert.match(texto(a), /Calcular minha meta/);
  a.clicar("pratoVer", { v: a.rodar("calRegs()[0].id") });
  assert.match(texto(a), /225 g/);
  a.clicar("pratoTira", { v: "0" }); a.clicar("pratoTira", { v: "0" }); a.clicar("pratoTira", { v: "0" });
  assert.match(texto(a), /Você tirou todos os alimentos: este prato saiu das refeições de hoje\./);
  assert.equal(a.rodar("calRegs().length"), 0);
  assert.equal((a.rodar("JSON.stringify(DOCS)").match(/foto do prato/gi) || []).length >= 3, true);
});
test("Calorias · código digitado exige produto e porção confirmados", async () => {
  const a = novo();
  a.rodar("location.hostname = '127.0.0.1'; window.AbortController = class { abort() {} }; window.fetch = async () => ({ ok: true, json: async () => ({ produto:{ codigo:'3017620422003', nome:'Creme de avelã', marca:'Marca teste', embalagem:'400 g', unidade:'g', kcal:540, carb:58, prot:6, gord:31 } }) })");
  a.clicar("ir", { v: "calorias" });
  a.clicar("pratoCamera");
  a.clicar("barraAbrir");
  assert.match(modal(a), /Digite o código da embalagem/);
  a.no("#barra-codigo").value = "3017620422003";
  await a.rodar("AC.barraBuscar()");
  assert.match(modal(a), /Creme de avelã[^]*Marca teste · 400 g/);
  assert.match(modal(a), /Quantidade consumida \(g\)/);
  a.clicar("barraRegistrar");
  assert.equal(a.rodar("calRegs().length"), 0);
  a.no("#barra-porcao").value = "25,5";
  a.no("#barra-ref").value = "lanche";
  a.clicar("barraRegistrar");
  assert.equal(a.rodar("calRegs().length"), 1);
  assert.equal(a.rodar("pratoUsadas()"), 0);
  assert.equal(a.rodar("pratoKcal(calItens())"), 138);
  assert.equal(a.rodar("calItens()[0].codigo"), "3017620422003");
  assert.equal(a.rodar("calRegs()[0].ref"), "lanche");
  a.clicar("barraRegistrar");
  assert.equal(a.rodar("calRegs().length"), 1);
});

test("Calorias · câmera lê o código e produto indisponível permite preencher pelo rótulo", async () => {
  const a = novo();
  a.rodar("location.hostname = 'localhost'; window.AbortController = class { abort() {} }; navigator.mediaDevices = { getUserMedia: async () => { window.camerasAbertas = (window.camerasAbertas || 0) + 1; return { getTracks: () => [{ stop() { window.cameraEncerrada = true; } }], getVideoTracks: () => [{ getCapabilities: () => ({torch:true}), applyConstraints: async c => { window.flashLigado = c.advanced[0].torch; } }] }; } }; window.BarcodeDetector = class { static async getSupportedFormats() { return ['ean_13','ean_8','upc_a']; } async detect() { return window.codigoNaMira ? [{rawValue:'3017620422003'}] : []; } }; window.fetch = async () => ({ ok:false, json:async () => ({ erro:'nao_encontrado' }) })");
  a.no("#barra-video").play = async () => {};
  a.no("#barra-video").readyState = 2;
  a.no("#barra-video").videoWidth = 1560;
  a.no("#barra-video").videoHeight = 1624;
  const varredura = [];
  a.no("#comida-mira").classList.add = classe => varredura.push("+" + classe);
  a.no("#comida-mira").classList.remove = classe => varredura.push("-" + classe);
  a.no("#comida-mira").getBoundingClientRect = () => ({ left: 45, top: 356, width: 300, height: 100 });
  a.rodar("document.createElement = () => ({ getContext: () => ({ drawImage: (video, ...args) => { window.recorteLido = args; } }) })");
  a.clicar("ir", { v: "calorias" });
  a.clicar("pratoCamera");
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(a.rodar("camerasAbertas"), 1);
  assert.ok(a.no("#barra-video").srcObject);
  await a.rodar("AC.comidaFlash()");
  assert.equal(a.rodar("flashLigado"), true);
  assert.match(modal(a), /id="comida-mira"[^>]*hidden>/);
  a.clicar("comidaModo", { v: "codigo" });
  assert.equal(a.no("#comida-mira").hidden, false);
  assert.equal(a.no("#comida-captura").hidden, true);
  await new Promise(resolve => setImmediate(resolve));
  a.avancar(30000);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(varredura, ["+lendo"]);
  assert.equal(a.no("#barra-status").textContent, "");
  a.rodar("window.codigoNaMira = true");
  a.avancar(250);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(a.rodar("camerasAbertas"), 1);
  assert.deepEqual(varredura, ["+lendo", "-lendo"]);
  assert.equal(a.rodar("JSON.stringify(recorteLido)"), JSON.stringify([480, 712, 600, 200, 0, 0, 600, 200]));
  assert.equal(a.rodar("cameraEncerrada"), true);
  assert.equal(a.no("#barra-video").srcObject, null);
  assert.equal(a.rodar("T.barras.codigo"), "3017620422003");
  assert.match(modal(a), /Esse produto não foi encontrado/);
  assert.match(modal(a), /Preencher pelo rótulo/);
  assert.equal(a.rodar("calRegs().length"), 0);
});

test("Calorias · registra comida por texto com dados opcionais e sem usar fotos", () => {
  let a = novo();
  a.clicar("ir", { v: "calorias" });
  a.clicar("pratoDescrever");
  assert.match(modal(a), /Descrever uma comida em texto/);
  a.clicar("pratoSalvarDescricao");
  assert.equal(a.rodar("calRegs().length"), 0);
  a.no("#comida-desc").value = "Pão com queijo";
  a.no("#comida-ref").value = "lanche";
  a.no("#comida-gramas").value = "100";
  a.no("#comida-kcal").value = "250";
  a.no("#comida-prot").value = "12,5";
  a.clicar("pratoSalvarDescricao");
  a = a.recarregar();
  assert.equal(a.rodar("calRegs()[0].ref"), "lanche");
  assert.equal(a.rodar("calRegs()[0].origem"), "descricao");
  assert.equal(a.rodar("calItens()[0].p0"), 12.5);
  assert.equal(a.rodar("pratoKcal(calItens())"), 250);
  assert.equal(a.rodar("pratoUsadas()"), 0);
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "calorias" });
  assert.match(texto(a), /Pão com queijo/);
  a.clicar("pratoVer", { v: a.rodar("calRegs()[0].id") });
  assert.match(texto(a), /Registro por descrição/);
  assert.doesNotMatch(texto(a), /Estimativa por IA/);
  a.clicar("pratoBack");
  assert.match(texto(a), /Registros de hoje/);
});

test("Calorias · áudio transcreve para o mesmo campo editável", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  a.clicar("pratoDescrever", { voz: "1" });
  assert.match(modal(a), /Descrever uma comida em texto/, "sem ditado no aparelho, abre o texto"); assert.doesNotMatch(texto(a), />Áudio</);
  a.rodar("window.SpeechRecognition = class { start() {} abort() {} }");
  a.clicar("pratoDescrever", { voz: "1" });
  assert.equal(a.rodar("T.voz.lang"), "pt-BR");
  a.rodar("T.voz.onresult({ results: [[{transcript:'Uma banana'}]] })");
  assert.equal(a.no("#comida-desc").value, "Uma banana");
  a.clicar("pratoSalvarDescricao");
  assert.equal(a.rodar("calItens()[0].nome"), "Banana");
  assert.equal(a.rodar("T.voz"), null);
});

test("Calorias · meta inclui metade do gasto do treino e vira denominador do anel", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "calorias" });
  a.clicar("calMetaAbrir");
  assert.match(modal(a), /Sua meta de calorias[^]*Peso \(kg\)[^]*Altura \(cm\)[^]*Idade[^]*Feminino[^]*Não dizer[^]*Ficar mais forte[^]*Treinar para competição[^]*não substitui nutricionista ou médico/);
  a.rodar("dlg.querySelector('#cpeso').value = '12'");
  a.clicar("calMetaOk");
  assert.equal(a.rodar("dlg.querySelector('#calerr').textContent"), "Peso entre 30 e 300 kg.");
  assert.equal(a.rodar("dlg.querySelector('#calerr').hidden"), false);
  assert.equal(a.rodar("!!(S.cal && S.cal.perfil)"), false);
  a.rodar("dlg.querySelector('#cpeso').value = '70,0'; dlg.querySelector('#calt').value = '170'; dlg.querySelector('#cidade').value = '15'");
  a.clicar("calMetaOk");
  assert.equal(a.rodar("dlg.querySelector('#calerr').textContent"), "Idade entre 18 e 100 anos.");
  a.rodar("dlg.querySelector('#cidade').value = '30'; dlg.querySelector('#calvo').value = '70'; dlg.querySelector('input[name=\"cobj\"]:checked').value = 'manter'; dlg.querySelector('input[name=\"csexo\"]:checked').value = 'm'");
  a.clicar("calMetaOk");
  assert.equal(a.rodar("JSON.stringify(S.cal.perfil)"), JSON.stringify({ peso: 70, altura: 170, idade: 30, sexo: "m", alvo: 70, obj: "manter" }));
  assert.match(texto(a), /Ajustar meta/);
  a.clicar("ir", { v: "calorias" });
  assert.equal(a.rodar("calMeta()"), 1940);   // (700 + 1062,5 - 150 + 5) × 1,2
  a.rodar("Object.assign(S.cal.perfil, { obj: 'perder', alvo: 60 })");
  assert.equal(a.rodar("calMeta()"), 1540);
  a.rodar("S.cal.perfil = { peso: 45, altura: 150, idade: 60, sexo: 'f', alvo: 43, obj: 'perder' }");
  assert.equal(a.rodar("calMeta()"), 1200);   // piso
  a.rodar("S.cal.perfil = { peso: 70, altura: 170, idade: 30, sexo: 'm', alvo: 70, obj: 'manter' }");
  const antes = a.rodar("calTreino()");
  a.rodar("S.novos.push({ data: DATA_CENARIO.slice(0, 5), nome: 'Corrida', tipo: 'run', t: 1800 })");
  assert.equal(a.rodar("calTreino()") - antes, 140);   // 8 MET × 70 kg × 0,5 h, metade
  a.rodar("S.cal.dias[diaLocal()] = [{ id: 'x', ref: 'cafe', itens: [{ nome: 'pão com ovo', g0: 100, kcal0: 300, c0: 30, p0: 12, gd0: 10, por: 1 }] }]; desenhar(true)");
  const meta = a.rodar("calMeta() + calTreino()"), f = n => a.rodar(`fmtK(${n})`);
  let c = texto(a);
  assert.match(c, /class="caln"[^>]*>300<tspan[^>]*>kcal<\/tspan><\/text>\s*<line[^>]*class="calfracao-linha"/);
  assert.match(c, new RegExp(`class="calfracao-meta"[^>]*>${f(meta).replace(".", "\\.")}<tspan[^>]*>kcal</tspan>`));
  const vazio = a.rodar(`calAnel(0, ${meta})`);
  assert.match(vazio, /class="caln"[^>]*>0<tspan[^>]*>kcal/);
  assert.doesNotMatch(vazio, /class="calarc"/);
  assert.match(a.rodar("calAnel(300, 0)"), /class="calr">kcal hoje/);
  assert.doesNotMatch(c, /calsub|comidas · meta/);
  assert.match(c, /<b>12<\/b><small> \/ 112 g<\/small><\/span><span class="calmacro-nome">Proteínas[^]*<b>30<\/b><small> \/ 252 g<\/small><\/span><span class="calmacro-nome">Carboidratos[^]*<b>10<\/b><small> \/ 69 g<\/small><\/span><span class="calmacro-nome">Gorduras/);
  assert.match(c, /class="calarc"[^>]*r="67"[^>]*stroke="var\(--cal-kcal\)"[^>]*stroke-dasharray=/);
  a.rodar(`S.cal.dias[diaLocal()][0].itens[0].kcal0 = ${meta + 50}; desenhar(true)`);
  c = texto(a);
  assert.match(c, new RegExp(`class="caln"[^>]*>${f(meta + 50).replace(".", "\\.")}<tspan[^>]*>kcal`));
  const voltas = [...c.matchAll(/<circle class="calarc"[^>]*>/g)].map(m => m[0]);
  assert.equal(voltas.length, 2);
  assert.match(voltas[0], /r="67"[^>]*stroke="var\(--cal-kcal\)"/);
  assert.doesNotMatch(voltas[0], /stroke-dasharray/);
  assert.match(voltas[1], /r="60"[^>]*78%[^>]*stroke-dasharray=/);
  assert.match(c, /r="55" class="calbo"/);
  assert.equal(a.rodar("CAL_VOLTAS_KCAL.every(([r, w], i, aneis) => i === 0 || r + w/2 < aneis[i-1][0] - aneis[i-1][1]/2)"), true);
  assert.equal(a.rodar("CAL_VOLTAS_KCAL.at(-1)[0] - CAL_VOLTAS_KCAL.at(-1)[1]/2 > 55.75"), true);
});
test("Calorias · macros exibem registrado e meta ao lado e preservam voltas completas", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  const anel = (g, meta) => a.rodar(`calMacroAnel(${g}, ${meta})`);
  const voltas = g => [...anel(g, 100).matchAll(/<circle class="calmacro-volta"[^>]*>/g)].map(m => m[0]);
  assert.equal(voltas(0).length, 0);
  assert.match(voltas(50)[0], /r="20.625"[^]*stroke-dasharray="50.00 100"/);
  assert.equal(voltas(100).length, 1);
  assert.doesNotMatch(voltas(100)[0], /stroke-dasharray/);
  const [primeira, segunda, terceira] = voltas(225);
  assert.equal(primeira, voltas(100)[0]);
  assert.match(segunda, /r="16"[^]*78%/);
  assert.doesNotMatch(segunda, /stroke-dasharray/);
  assert.match(terceira, /r="11.5"[^]*61%[^]*stroke-dasharray="25.00 100"/);
  assert.equal(voltas(2000).length, 5);
  a.rodar("calDados().dias[diaLocal()] = [{ ref:'almoco', itens:[{ nome:'Prato', c0:125, p0:50, gd0:0, por:2.5 }] }]; desenhar(true)");
  assert.match(texto(a), /<b>125<\/b><small> g[^]*<b>313<\/b><small> g/, "sem meta, só os gramas");
  assert.doesNotMatch(texto(a), /class="calmacro-volta"/);
  a.rodar("S.cal.perfil = { peso: 70, altura: 170, idade: 30, sexo: 'm', alvo: 70, obj: 'manter' }");
  const c = a.rodar("calMacroCirculos(calRegs().flatMap(x => x.itens), 2000)");
  assert.match(c, /<b>125<\/b><small> \/ 112 g[^]*<b>313<\/b><small> \/ 238 g/);
  assert.match(c, /class="calmacro-volta"/);
});
test("Treino · um treino em destaque com o único Iniciar; os outros são linhas que abrem numa folha", () => {
  const a = novo("S.treinos.push({ ...S.treinos.find(t => t.pk === 'academia'), id: 'outro', nome: 'Outro <b>x</b>' })");
  a.clicar("ir", { v: "treino" }); a.clicar("sub", { k: "treino", v: "academia" });
  const t = texto(a), n = a.rodar("trsDe('academia').length"), onde = x => { const i = t.indexOf(x); assert.ok(i >= 0, x); return i; };
  assert.match(t, /<h1 tabindex="-1">Seus treinos<\/h1>/); assert.ok(n > 1);
  assert.ok(onde('data-a="tComeca"') < onde('</section>') && onde('</section>') < onde("Outros treinos") && onde("Outros treinos") < onde("Adicionar novo treino") && onde("Adicionar novo treino") < onde("Minha academia"));
  assert.match(t, /<ul class="slista">(?:(?!<\/ul>)[^])*data-a="tVer"(?:(?!<\/ul>)[^])*data-a="tNovo"[^>]*>(?:(?!<li>)[^])*<\/ul>/, "adicionar é a última linha da mesma lista");
  assert.equal(t.split('data-a="tComeca"').length - 1, 1); assert.equal(t.split('data-a="tVer"').length - 1, n - 1, "nenhum treino some nem repete");
  a.clicar("tVer", { v: "outro" });
  assert.match(modal(a), /Outro &lt;b&gt;x[^]*<ol class="tvl">[^]*data-a="tComeca" data-v="outro"/);
  for (const x of ["persOpen", "tDias", "tRenomear", "tDup", "tEnvia", "tDel"]) assert.ok(modal(a).includes(`data-a="${x}" data-v="outro"`), x);
  a.clicar("tDup", { v: "outro" }); igual(a, "dlg.open", false); igual(a, "trsDe('academia').length", n + 1);
  a.clicar("tVer", { v: "outro" }); a.clicar("persOpen", { v: "outro" }); igual(a, "S.tela + dlg.open", "persfalse"); a.clicar("persCancel"); igual(a, "S.tela", "treino");
  a.clicar("tNovo", { v: "academia" }); assert.match(modal(a), /Ver treinos recomendados[^]*Criar do zero[^]*Receber treino por link/);
  a.clicar("expOpen", { v: "academia", de: "treino" }); igual(a, "S.tela + dlg.open", "explorarfalse");
  a.rodar("S.tela = 'treino'"); a.clicar("tVer", { v: "outro" }); a.clicar("tComeca", { v: "outro" }); igual(a, "!!S.wk && !dlg.open", true);
});
test("Progresso · dia feito em parte mostra um arco do tamanho do que foi feito", () => {
  const a = novo();
  a.rodar("S.semana = { 0: ['academia', 'corrida'] }; S.disp = [0, 1, 2, 3, 4, 5, 6]; S.cadastro = ''; perdas = () => [{ d: 0 }]");
  assert.match(a.rodar("resumoSemana()"), /class="parte"[^>]*feito em parte, 1 de 2"><span aria-hidden="true" style="--parte:50%">1\/2/);
});

test("Calorias · prato da versão anterior fica nos registros e vai na exportação", () => {
  const a = novo();
  a.rodar("S.plano = 'pro'; S.pratoUlt = { d: diaLocal(), itens: [{ nome: 'arroz branco', gramas: 165, g0: 150, kcal0: 190 }] }");
  a.clicar("ir", { v: "calorias" });
  assert.equal(a.rodar("S.pratoUlt === undefined"), true);
  assert.equal(a.rodar("JSON.stringify(calItens(diaLocal()).map(x => [x.nome, gDe(x), kcalDe(x)]))"), JSON.stringify([["arroz branco", 165, 209]]));
  assert.doesNotMatch(texto(a), /data-ref=|data-a="pratoVer"/);
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "calorias" });
  assert.match(texto(a), /Almoço<\/b><span class="p2">209 kcal<\/span>/);
  assert.equal(a.rodar("[7, 12, 16, 20].map(h => refAgora(h)).join()"), "cafe,almoco,lanche,jantar");
  assert.equal(a.rodar("JSON.stringify(dadosLegiveis().calorias.dias[diaLocal()])"), JSON.stringify([{ refeicao: "Almoço", alimentos: [{ nome: "arroz branco", gramas: 165, kcal: 209 }] }]));
  assert.match(a.rodar("JSON.stringify(DOCS.priv)"), /data de nascimento[^]*altura, peso, peso desejado \(opcional\) e sexo/);
  a.rodar("S.pratoSemKcal = true; desenhar(true)");
  a.clicar("ir", { v: "calorias" });
  assert.doesNotMatch(texto(a), /kcal/);
  assert.match(texto(a), /As calorias estão escondidas\./);
  a.rodar("for (let i = 1; i <= 65; i++) S.cal.dias[`2020-01-${String(i).padStart(2, '0')}`] = []; calPoda()");
  assert.equal(a.rodar("Object.keys(S.cal.dias).length"), 60);
  assert.equal(a.rodar("!!S.cal.dias[diaLocal()]"), true);
});
test("Perfil · a pessoa no topo, lista curta e Configurações na engrenagem; quem levava ao Impacto abre essa página", () => {
  const a = novo("S.nome = 'Ana <b>'");
  a.clicar("ir", { v: "perfil" });
  const t = texto(a);
  assert.match(t, /<h1 tabindex="-1">Ana &lt;b&gt;<\/h1><p class="p2">Plano Pro</);
  assert.doesNotMatch(t, /class="nums"/, "sem treino, sem números");
  for (const k of ["config", "impacto", "metas", "plano", "time", "personal", "calorias"]) assert.match(t, new RegExp(`data-a="psAbre" data-v="${k}"`));
  for (const k of ["saude", "tema", "copia", "priv", "pausa"]) assert.doesNotMatch(t, new RegExp(`data-v="${k}"`));
  assert.ok(t.includes(`Seu pote</span><span class="v2">${a.rodar("brl(pote())")}<`));
  a.rodar("S.pausa = 'semana'; desenhar(true)"); assert.match(texto(a), /data-v="pausa"[^]*Ligada/, "pausa ligada aparece no Perfil"); a.rodar("S.pausa = null");
  a.rodar("S.novos.push({ data: '14/11', nome: 'Pilates', tipo: 'pilates', ong: S.ong, centavos: 1250 }); desenhar(true)");
  assert.match(texto(a), /class="nums"><div class="din"><b>R\$ 12<\/b><span>gerados<[^]*<b>1<\/b><span>treino</);
  a.clicar("psAbre", { v: "impacto" });
  assert.match(texto(a), /<h1 tabindex="-1">Seu pote<\/h1>[\s\S]*data-k="impacto" data-v="pote" aria-pressed="true"[\s\S]*Certificado de novembro/);
  a.clicar("sub", { k: "impacto", v: "liga" });
  assert.equal(a.rodar("T.ps"), "impacto");
  assert.match(texto(a), /data-k="impacto" data-v="liga" aria-pressed="true"/);
  a.clicar("psVolta");
  assert.equal(a.rodar("T.ps"), null);
  a.clicar("psAbre", { v: "config" });
  for (const k of ["conta", "saude", "tema", "pausa", "copia", "priv"]) assert.match(texto(a), new RegExp(`data-a="psAbre" data-v="${k}"`));
  assert.doesNotMatch(texto(a), /Tom do porquinho/);
  const acoes = [...texto(a).matchAll(/<button[^>]*data-a="(\w+)"/g)].map(m => m[1]);
  assert.equal(acoes.at(-1), "excluir", "excluir é a última opção das Configurações");
  a.clicar("psAbre", { v: "priv" });
  assert.match(texto(a), /Política de privacidade[\s\S]*Exportar meus dados/);
  assert.doesNotMatch(texto(a), /Excluir conta/);
  assert.match(texto(a), /aria-label="Voltar às Configurações"/);
  a.clicar("psVolta"); assert.equal(a.rodar("T.ps"), "config"); a.clicar("psVolta"); assert.equal(a.rodar("T.ps"), null);
  a.clicar("ir", { v: "inicio" });
  a.clicar("irImpacto");
  assert.equal(a.rodar("S.tela"), "perfil");
  assert.equal(a.rodar("T.ps"), "impacto");
  assert.equal(a.rodar("S.sub.impacto"), "pote");
  a.clicar("ir", { v: "perfil" });
  assert.equal(a.rodar("T.ps"), null);
  a.rodar("S.tela = 'impacto'; desenhar(true)");   // estado salvo por uma versão antiga
  assert.equal(a.rodar("S.tela"), "perfil");
  assert.equal(a.rodar("T.ps"), "impacto");
});
test("Loja · sem demonstração, sem ferramentas de teste e só com botões que funcionam", () => {
  const loja = (sistema = "ios", busca = "") => abrirApp({ ...aparelhoEm(Date.UTC(2026, 11, 14, 15)), nativo: { loja: true, sistema } }, busca);
  const a = loja();
  assert.match(texto(a), /data-a="copiaRec">Já uso o Pote/);
  assert.doesNotMatch(a.no("header").innerHTML, /data-v="entrar"/);
  assert.equal(a.no("#cenario").innerHTML, "");
  assert.equal(a.rodar("passos().includes('conta')"), false);
  assert.equal(a.rodar("contaMetodos('Criar conta com')").includes("contaMetodo"), false);
  /* com o servidor de contas ligado, a tela volta só com o e-mail */
  const c = abrirApp({ ...aparelhoEm(Date.UTC(2026, 11, 14, 15)), nativo: { loja: true, sistema: "ios" }, fetch: async () => ({}) }, "?contas=local");
  assert.equal(c.rodar("passos().includes('conta')"), true);
  assert.match(c.rodar("contaMetodos('Criar conta com')"), /data-v="email"/);
  assert.doesNotMatch(c.rodar("contaMetodos('Criar conta com')"), /google|apple|telefone/i);
  assert.equal(a.rodar("DOCS.termos[1].find(x => x[0].startsWith('Desistir'))[1].includes('Google Play')"), false);
  assert.equal(a.rodar("duvidasHtml(PLANOS.pro)").includes("Google Play"), false);
  assert.equal(loja("android").rodar("duvidasHtml(PLANOS.pro)").includes("App Store"), false);
  /* os endereços de teste não abrem nada, e o botão de exemplo não troca o app pela página da internet */
  const d = loja("ios", "?demo=exemplo&lado&hoje=2");
  assert.equal(d.rodar("modoDemo + DIA_FORCADO"), "false");
  d.rodar("Object.assign(S, exemplo(), { q: null, tela: 'perfil' }); desenhar(true)");
  assert.doesNotMatch(texto(d), /Sobre esta versão|Protótipo|Entrar/);
  /* as ferramentas de teste somem do treino e da corrida */
  const treinos = nativo => ["academia", "bike"].map(pk => { const x = abrirApp({ ...aparelhoEm(Date.UTC(2026, 11, 14, 15)), nativo });
    x.rodar("S = Object.assign(zero(), { ob: true, contaExemplo: false, mods: { bike: 1 } }); trGarante()"); treino(x, pk); return texto(x); });
  treinos({ loja: true, sistema: "ios" }).forEach(h => { assert.match(h, /data-a="finalizar"|id="rst"/); assert.doesNotMatch(h, /demonstração|dmSer|runVel/); });
  treinos({ dev: true, sistema: "ios" }).forEach(h => assert.match(h, /Ferramentas da demonstração/));
  assert.doesNotMatch(d.rodar("semanaTela()"), /Protótipo/);
  d.rodar("AC.reiniciar()");
  assert.equal(d.rodar("location.search"), "?demo=exemplo&lado&hoje=2");
  /* no navegador e no Expo Go, tudo continua como antes */
  const w = abrirApp({ ...aparelhoEm(Date.UTC(2026, 11, 14, 15)), nativo: { dev: true, sistema: "ios" } });
  assert.match(texto(w), /data-v="entrar">Já tem uma conta/);
  assert.match(w.no("#cenario").innerHTML, /Protótipo/);
  assert.equal(w.rodar("passos().includes('conta')"), true);
  assert.match(w.rodar("contaMetodos('Criar conta com')"), /Google[\s\S]*Apple/);
  assert.match(abrirApp().rodar("duvidasHtml(PLANOS.pro)"), /App Store ou Google Play/);
});
test("Calorias · alimentos avulsos: o + pergunta a refeição e soma uma porção nela", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  const t = texto(a);
  assert.match(t, /<h2 class="calalh" id="calalh">Alimentos<\/h2>/);
  assert.match(t, /Arroz branco cozido<\/b><small>4 colheres \(100 g\)<\/small><\/span><span class="kc">128 kcal<\/span><button class="calmais" data-a="calAvulso" data-v="0"/);
  const antes = a.rodar("pratoKcal(calItens())");
  a.clicar("calAvulso", { v: "0" });
  assert.equal(a.rodar("pratoKcal(calItens())"), antes, "só abre o menu");
  const m = a.rodar("dlg.innerHTML");
  assert.match(m, /<h2 id="dt">Adicionar arroz branco cozido<\/h2>/);
  assert.match(m, /Café da manhã[\s\S]*Almoço[\s\S]*Jantar[\s\S]*Refeição extra/);
  assert.equal((m.match(/data-a="calAvulsoRef"/g) || []).length, 4);
  a.clicar("calAvulsoRef", { v: "0", ref: "cafe" });
  a.clicar("calAvulso", { v: "9" });
  a.clicar("calAvulsoRef", { v: "9", ref: "lanche" });
  assert.equal(a.rodar("pratoKcal(calItens())"), antes + 128 + 123);
  const regs = a.rodar("JSON.stringify(calRegs().slice(-2))");
  assert.match(regs, /"ref":"cafe"[\s\S]*"ref":"lanche"/);
  assert.match(regs, /"origem":"avulso"/);
  assert.match(regs, /"unidade":"mL"/);
  assert.equal(a.rodar("refNa('lanche')"), "na refeição extra");
  a.clicar("calAvulsoRef", { v: "9999", ref: "cafe" });
  a.clicar("calAvulsoRef", { v: "0", ref: "ceia" });
  assert.equal(a.rodar("pratoKcal(calItens())"), antes + 128 + 123);
});
test("Calorias · recentes ficam no topo e desfazer restaura a quantidade anterior", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  a.clicar("calAvulsoRef", { v: "7", ref: "cafe" });
  a.avancar(1000);
  a.clicar("calAvulsoRef", { v: "8", ref: "almoco" });
  assert.match(texto(a), /class="calal"><li data-n="maca"[^]*<li data-n="banana"[^]*<li data-n="arroz branco cozido"/);
  assert.equal((texto(a).match(/<li data-n="banana"/g) || []).length, 1);
  assert.match(a.no("#toast").innerHTML, /Maçã entrou no almoço/);
  a.clicar("desfazer");
  assert.equal(a.rodar("refRegistros('almoco').length"), 0);
  const anterior = a.rodar("JSON.stringify(calRegs())");
  a.clicar("calAvulso", { v: "0", rec: "1" });
  assert.match(modal(a), /Adicionar banana[^]*70 g/);
  a.clicar("calAvulsoRef", { v: "0", rec: "1", ref: "cafe" });
  assert.equal(a.rodar("gDe(calItens()[0])"), 140);
  assert.match(a.no("#toast").innerHTML, /Banana entrou no café da manhã[^]*Desfazer/);
  a.clicar("desfazer");
  assert.equal(a.rodar("JSON.stringify(calRegs())"), anterior);
});

test("Calorias · o aviso para desfazer expira em quatro segundos", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  a.clicar("calAvulsoRef", { v: "7", ref: "cafe" });
  a.avancar(3999);
  assert.equal(a.no("#toast").hidden, false);
  a.avancar(1);
  assert.equal(a.no("#toast").hidden, true);
  a.clicar("desfazer");
  assert.equal(a.rodar("calRegs().length"), 1);
});

const evolucao = (a, parte = "periodo") => { a.clicar("ir", { v: "progresso" }); if (parte === "comida") return a.clicar("progAbre", { v: "comida" }); a.clicar("evolTroca"); a.clicar("evolVisao", { v: "diario" }); a.clicar("fechar"); };
test("Evolução · fica no Progresso e alterna treinos e alimentação", () => {
  const a = novo();
  a.rodar(`S.plano = "pro"; S.mods = { pilates: 2 };
    S.novos = [
      { data:"10/11", tipo:"gym", nome:"Academia", vol:1200, dur:2400 },
      { data:"11/11", tipo:"run", nome:"Corrida no parque", pk:"corrida", m:5000, t:1500 },
      { data:"12/11", tipo:"run", nome:"Caminhada no parque", pk:"caminhada", m:3000, t:1800 },
      { data:"13/11", tipo:"pilates", nome:"Pilates", dur:1800 }
    ];
    pratoGuardar({ id:"diaEvol", ref:"jantar", dia:diaLocal(), origem:"avulso", itens:[calItemAvulso(ALIMENTOS[0])] })`);
  evolucao(a); a.clicar("cdK", { v: "academia" });
  assert.match(texto(a), /1\.200 kg[^]*Volume total por dia[^]*Alimentação/);
  assert.doesNotMatch(texto(a), /data-a="cdK" data-v="bike"/);
  a.clicar("cdK", { v: "corrida" });
  assert.match(texto(a), /Ritmo médio por dia[^]*5:00 min\/km/);
  assert.doesNotMatch(texto(a), /10:00 min\/km/);
  a.clicar("evolRitmo", { v: "caminhada" });
  assert.match(texto(a), /Ritmo médio por dia[^]*10:00 min\/km/);
  a.clicar("cdK", { v: "pilates" });
  assert.match(texto(a), /Tempo total por dia[^]*30 min/);
  assert.doesNotMatch(texto(a), /data-v="tempo"/);
  a.clicar("progAbre", { v: "comida" });
  assert.match(texto(a), /Calorias por dia/);
  a.clicar("evolAlim", { v: "macros" });
  assert.match(texto(a), /Macros por dia[^]*14.nov: Proteínas 3 g, Carboidratos 28 g, Gorduras 0 g/);
  assert.equal(a.rodar('evolPeriodosAlim("diario", "macros").length'), 7);
  assert.equal(a.rodar("JSON.stringify(evolPeriodosAlim('diario', 'macros').at(-1).valores)"), "[3,28,0]");
  assert.equal(a.rodar("evolPeriodosAlim('diario', 'calorias')[0].valores"), null);
  a.clicar("evolAlimVisao", { v: "semanal" });
  assert.match(texto(a), /Macros por semana, últimas 4 semanas/);
  a.clicar("pratoKcal");
  assert.match(texto(a), /dados nutricionais estão escondidos/);
  assert.doesNotMatch(texto(a), /Macros por semana, últimas/);
});

test("Evolução · Dia a dia contém os sete dias e Semana a semana as quatro segundas", () => {
  const a = novo();
  a.rodar('S.novos = [{data:"21/10", tipo:"run", nome:"Corrida", pk:"corrida", m:5000, t:1500}, {data:"09/11", tipo:"run", nome:"Corrida", pk:"corrida", m:5000, t:1800}]');
  evolucao(a);
  a.clicar("cdK", { v: "corrida" });
  const marcas = () => {
    const svg = texto(a).match(/<svg class="gl evol-graf"[^]*?<\/svg>/)[0];
    assert.match(svg, /viewBox="0 0 326 168"/);
    assert.doesNotMatch(svg, /min-width/);
    return [...svg.matchAll(/<text [^>]*text-anchor="middle">([^<]+)<\/text>/g)].map(d => d[1]);
  };
  assert.match(texto(a), /evol-eixo-y">Ritmo \(min\/km\)<[^]*evol-eixo-x">Últimos 7 dias</);
  assert.deepEqual(marcas(), [8, 9, 10, 11, 12, 13, 14].map(d => `${d}\u00a0nov`));
  assert.match(texto(a), /Ritmo médio por dia[^]*9.nov: 6:00 min\/km/);
  assert.doesNotMatch(texto(a), /5:00 min\/km/);
  a.clicar("evolVisao", { v: "semanal" });
  assert.match(texto(a), /Ritmo médio por semana[^]*evol-eixo-x">Últimas 4 semanas<\/p>/);
  assert.deepEqual(marcas(), ["19 out", "26 out", "2 nov", "9 nov"].map(d => d.replace(" ", "\u00a0")));
  assert.match(texto(a), /19.out a 25.out: 5:00 min\/km[^]*9.nov a 15.nov: 6:00 min\/km/);
  assert.equal(a.rodar('evolInicio("2027-01-01", "semanal")'), "2026-12-28");
});

test("Evolução · Ano a ano agrupa as medidas e mantém o ano sem registros no eixo", () => {
  const a = novo();
  a.rodar('S.novos = [{data:"05/11", dia:"2024-11-05", tipo:"bike", nome:"Pedal", m:5000, t:900}, {data:"07/11", dia:"2026-11-07", tipo:"bike", nome:"Pedal", m:8000, t:1200}]');
  evolucao(a);
  a.clicar("cdK", { v: "bike" });
  a.clicar("evolVisao", { v: "anual" });
  assert.match(texto(a), /Velocidade média por ano[^]*>2024<[^]*>2025<[^]*>2026<[^]*evol-eixo-x">Anos</);
  assert.doesNotMatch(texto(a), /data-v="sessoes"|2025: 0/);
  a.clicar("evolMedida", { v: "dist" });
  assert.match(texto(a), /Distância total por ano[^]*2024: 5,00 km[^]*2026: 8,00 km/);
  assert.doesNotMatch(texto(a), /2025:|data-v="tempo"/);
});

test("Evolução · cartões de treino trocam a métrica e mostram os totais do mês", () => {
  const a = novo();
  a.rodar('S.novos = [{data:"03/10", tipo:"run", nome:"Corrida", pk:"corrida", m:4000, t:1200}, {data:"25/10", tipo:"run", nome:"Corrida", pk:"corrida", m:10000, t:3000}, {data:"10/11", tipo:"run", nome:"Corrida", pk:"corrida", m:5000, t:1500, extra:true}, {data:"05/11", tipo:"run", nome:"Corrida parcial", pk:"corrida", m:1000, t:300, parcial:true}]');
  evolucao(a);
  a.clicar("cdK", { v: "corrida" });
  assert.match(texto(a), /Ritmo médio[^]*5:00 min\/km/);
  assert.doesNotMatch(texto(a), /data-v="sessoes"/);
  a.clicar("evolMedida", { v: "dist" });
  assert.match(texto(a), /Distância total por dia/);
  a.clicar("evolVisao", { v: "mensal" });
  assert.match(texto(a), /Distância total por mês/);
  assert.match(texto(a), /outubro 2026: 14,00 km[^]*novembro 2026: 5,00 km/);
  assert.doesNotMatch(texto(a), /Comparação até|em relação ao período anterior/);
});

test("Evolução · mês a mês mostra janeiro até o mês atual e preserva lacunas de distância", () => {
  const a = novo();
  a.rodar('S.novos = [{data:"05/12", dia:"2025-12-05", tipo:"bike", nome:"Pedal antigo", m:50000, t:6000}, {data:"05/10", dia:"2026-10-05", tipo:"bike", nome:"Pedal", m:5000, t:900}, {data:"07/11", dia:"2026-11-07", tipo:"bike", nome:"Pedal indoor", t:1200}, {data:"08/12", dia:"2026-12-08", tipo:"bike", nome:"Pedal futuro", m:9000, t:1800}]');
  evolucao(a);
  a.clicar("cdK", { v: "bike" });
  a.clicar("evolVisao", { v: "mensal" });
  a.clicar("evolMedida", { v: "dist" });
  const svg = texto(a).match(/<svg class="gl evol-graf"[^]*?<\/svg>/)[0];
  const meses = [...svg.matchAll(/<text x="[^"]+" y="(\d+)" text-anchor="middle">(\d+)<\/text>/g)];
  assert.deepEqual(meses.map(m => Number(m[2])), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  assert.equal(new Set(meses.map(m => m[1])).size, 1);
  assert.doesNotMatch(texto(a), /id="lei"/);
  assert.equal(a.rodar('evolRotPeriodo("2026-12-01", "mensal", true)'), "12");
  assert.match(texto(a), /evol-eixo-x">Meses deste ano</);
  assert.match(texto(a), /outubro 2026: 5,00 km/);
  assert.doesNotMatch(texto(a), /setembro 2026:/);
  assert.doesNotMatch(texto(a), /novembro 2026: 0[,.]00 km|dezembro 202[56]:/);
  assert.match(texto(a), /viewBox="0 0 326 168"/);
});

test("Demonstração · dois anos de treino em todas as modalidades ficam fora da meta e do pote", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  const antes = a.rodar("JSON.stringify([semN(), pote(), S.novos])");
  igual(a, 'demoInicioHistorico(DATA_TREINO_ISO)', "2024-11-14");
  for (const k of ["academia", "corrida", "bike", "pilates", "natacao", "funcional", "danca"]) {
    const cobertura = a.rodar('new Set(evolSessoes("' + k + '").map(x => x.dia.slice(0, 7))).size');
    assert.equal(cobertura, 25, k);
    assert.ok(a.rodar('evolSessoes("' + k + '").every(x => x.t > 0)'), k);
  }
  igual(a, 'evolSessoes("corrida").filter(x => x.pk === "caminhada" && x.dia >= "2026-11-08").length > 0', true);
  igual(a, 'evolSessoes("funcional").every(x => x.vol > 0)', true);
  igual(a, 'historico().filter(h => h.demo).every(h => h.v === 0 && h.dia >= "2024-11-14" && h.dia < "2026-10-26")', true);
  igual(a, "JSON.stringify([semN(), pote(), S.novos])", antes);
  igual(a.recarregar(""), "historico().some(h => h.demo)", false);
  igual(a.recarregar("?demo=cadastro"), "historico().some(h => h.demo)", false);
});

test("Demonstração · alimentação tem quatro refeições por dia e mantém edições da conta de exemplo", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  igual(a, 'calRegs("2024-11-13").length', 0);
  igual(a, 'calRegs("2024-11-14").length', 4);
  igual(a, 'calRegs(diaLocal()).length', 4);
  igual(a, 'calRegs("2026-11-15").length', 0);
  igual(a, 'evolPeriodosAlim("semanal", "macros").every(d => d.valores.every(v => v > 0))', true);
  igual(a, 'Object.keys(calDados().dias).length', 0);
  evolucao(a, "comida");
  a.clicar("psAbre", { v: "calorias" });
  a.clicar("calDia", { v: "2025-02-01" });
  assert.match(texto(a), /2025-02-01[^]*calhist-totais[^]*Café da manhã[^]*Almoço[^]*Jantar/);
  a.rodar('calRegs().forEach(r => pratoGuardar({ id:r.id, dia:diaLocal(), itens:[] })); salvar()');
  igual(a.recarregar(), 'calRegs().length', 0);
  igual(a.recarregar(""), 'calRegs().length', 0);
});

test("Evolução · totais usam barras com zero e o ano anterior usa o mesmo corte do atual", () => {
  const a = novo();
  a.rodar('S.novos = [{data:"05/11", dia:"2025-11-05", tipo:"bike", nome:"Pedal", m:5000, t:900}, {data:"15/11", dia:"2025-11-15", tipo:"bike", nome:"Pedal", m:90000, t:18000}, {data:"13/11", tipo:"bike", nome:"Pedal", m:8000, t:1200}]');
  evolucao(a);
  a.clicar("cdK", {v:"bike"});
  const grafico = () => texto(a).match(/<svg class="gl evol-graf"[^]*?<\/svg>/)[0];
  assert.match(grafico(), /Velocidade \(km\/h\)[^]*class="evol-barra"/);
  assert.doesNotMatch(grafico(), /8.nov:|<polyline|<circle/);
  a.clicar("evolMedida", {v:"dist"});
  assert.match(grafico(), /class="evol-barra"[^>]*aria-label="13.nov: 8,00 km"/);
  assert.doesNotMatch(grafico(), /8.nov:|<polyline/);
  a.clicar("evolVisao", {v:"anual"});
  a.clicar("evolMedida", {v:"dist"});
  assert.match(grafico(), /2025: 5,00 km[^]*2026: 8,00 km/);
  assert.doesNotMatch(grafico(), /data-a=|tabindex=|aria-pressed=/);
  assert.match(texto(a), /<b>8,00 km<\/b><span>2026</);
  assert.match(texto(a), /evol-eixo-x">Anos<\/p>\s*<\/div>/);
  assert.doesNotMatch(texto(a), /Comparação até|em relação ao período anterior/);
  assert.doesNotMatch(texto(a), /id="lei"/);
});

test("Evolução · barras de alimentação são estáticas e a legenda identifica as cores", () => {
  const a = novo();
  a.rodar('pratoGuardar({id:"ontem", ref:"almoco", dia:evolInicio(diaLocal(),"diario",-1), origem:"avulso", itens:[calItemAvulso(ALIMENTOS[0])]}); pratoGuardar({id:"hoje", ref:"almoco", dia:diaLocal(), origem:"avulso", itens:[calItemAvulso(ALIMENTOS[2])]})');
  evolucao(a, "comida");
  const svg = () => texto(a).match(/<svg class="gl evol-graf"[^]*?<\/svg>/)[0];
  assert.match(svg(), /13.nov: Calorias 128 kcal/);
  assert.doesNotMatch(svg(), /data-a=|tabindex=|role="button"|<title>/);
  a.clicar("evolAlim", {v:"macros"});
  assert.match(texto(a), /aria-label="Macronutrientes"[^]*Proteínas<\/li>[^]*Carboidratos<\/li>[^]*Gorduras<\/li>/);
  assert.match(svg(), /13.nov: Proteínas 3 g, Carboidratos 28 g/);
  assert.doesNotMatch(texto(a), /evol-alim-data|data-a="evolMacro"|data-a="evolAlimPonto"/);
  assert.doesNotMatch(svg(), /data-a=|tabindex=|role="button"|<title>/);
});

test("Evolução · alimentação agrega os quatro períodos pela média dos dias com dados", () => {
  const a = novo();
  a.rodar('for (const [dia, i] of [["2025-11-05",0],["2025-11-15",3],["2026-11-12",0],["2026-11-14",2]]) pratoGuardar({id:dia, ref:"almoco", dia, origem:"avulso", itens:[calItemAvulso(ALIMENTOS[i])]})');
  const dados = p => JSON.parse(a.rodar('JSON.stringify(evolPeriodosAlim("' + p + '", "calorias"))'));
  assert.equal(dados("diario").length, 7);
  assert.deepEqual(dados("diario").at(-1).valores, [159]);
  assert.equal(dados("semanal").length, 4);
  assert.deepEqual(dados("semanal").at(-1).valores, [143.5]);
  assert.deepEqual(dados("mensal").map(m => m.marca), ["1","2","3","4","5","6","7","8","9","10","11"]);
  assert.deepEqual(dados("anual").map(x => [x.dia, x.valores]), [["2025",[128]],["2026",[143.5]]]);
  evolucao(a, "comida");
  a.clicar("progVolta"); assert.match(texto(a), /data-a="progAbre" data-v="comida"/); a.clicar("progAbre", { v: "comida" });
  for (const [v, eixo] of [["diario","Últimos 7 dias"],["semanal","Últimas 4 semanas"],["mensal","Meses deste ano"],["anual","Anos"]]) {
    a.clicar("evolAlimVisao", {v});
    const html = texto(a);
    assert.match(html, new RegExp('evol-eixo-x">' + eixo + '</p>\\s*</div>'));
    assert.doesNotMatch(html, /Ver valores por/);
  }
  a.clicar("evolAlim", {v:"macros"});
  assert.match(texto(a), /Macros por ano[^]*Macros \(g\)/);
  assert.doesNotMatch(texto(a), /Média por dia com registro/);
});

test("Evolução · escala automática amplia diferenças pequenas e mensuráveis nos treinos", () => {
  const a = novo();
  const escala = (v, passo) => JSON.parse(a.rodar('JSON.stringify(escalaDoGrafico(' + JSON.stringify(v) + ',' + passo + ',true))'));
  assert.deepEqual(escala([100, 102], 1), {lo:99, hi:103, ampliada:true});
  assert.deepEqual(escala([100, 100], 1), {lo:0, hi:108, ampliada:false});
  assert.equal(escala([100, 100.01], 1).ampliada, false);
  assert.equal(escala([0, 100], 1).ampliada, false);
  assert.equal(escala([5.01, 5.02], .01).ampliada, true);
  a.rodar('S.novos = [{data:"12/11",tipo:"gym",nome:"Academia",vol:1200},{data:"14/11",tipo:"gym",nome:"Academia",vol:1210}]');
  evolucao(a);
  assert.match(texto(a), /Volume \(kg\)<span class="evol-escala">Escala ampliada/);
  const svg = texto(a).match(/<svg class="gl evol-graf"[^]*?<\/svg>/)[0];
  assert.match(svg, /aria-label="12.nov: Volume 1\.200 kg"[^]*aria-label="14.nov: Volume 1\.210 kg"/);
  assert.doesNotMatch(svg, /<polyline|<circle/);
  const barras = [...svg.matchAll(/class="evol-alim-segmento"[^>]*height="([^"]+)"/g)].map(m => Number(m[1]));
  assert.equal(barras.length, 2);
  assert.ok(Math.abs(barras[0] - barras[1]) > 45);
});

test("Evolução · escala alimentar preserva valores e amplia macros em eixos separados", () => {
  const a = novo();
  a.rodar('for (const [i,dia] of ["2026-11-12","2026-11-14"].entries()) pratoGuardar({id:dia, ref:"almoco", dia, origem:"avulso", itens:[{nome:"Exemplo",g0:100,por:1,kcal0:900+i*4,c0:100+i,p0:60+i,gd0:25}]})');
  evolucao(a, "comida");
  assert.match(texto(a), /Calorias \(kcal\)<span class="evol-escala">Escala ampliada/);
  const svg = () => texto(a).match(/<svg class="gl evol-graf"[^]*?<\/svg>/)[0];
  assert.equal([...svg().matchAll(/class="evol-alim-segmento"/g)].length, 2);
  assert.doesNotMatch(svg(), /13.nov:|<circle|<polyline|<path/);
  a.clicar("evolAlim",{v:"macros"});
  assert.match(texto(a), /Macros \(g\)<span class="evol-escala">Escalas por nutriente/);
  assert.equal([...svg().matchAll(/class="evol-alim-segmento"/g)].length, 6);
  assert.doesNotMatch(svg(), /<circle|<polyline|<path/);
  assert.match(svg(), /12.nov: Proteínas 60 g/);
  const eixos = [...svg().matchAll(/x1="39" x2="39" y1="([^"]+)" y2="([^"]+)"/g)];
  assert.equal(eixos.length, 3);
  assert.ok(eixos.every((e, i) => i === 0 || +eixos[i - 1][2] < +e[1]));
  assert.doesNotMatch(svg(), /data-a=|tabindex=|role="button"/);
});

test("Evolução · macros ficam sempre em três faixas, com base zero quando variam muito", () => {
  const a = novo();
  a.rodar('for (const [i,dia] of ["2026-11-12","2026-11-14"].entries()) pratoGuardar({id:dia, ref:"almoco", dia, origem:"avulso", itens:[{nome:"Exemplo",g0:100,por:1,kcal0:900,c0:40+i*160,p0:20+i*60,gd0:10+i*50}]})');
  evolucao(a, "comida");
  a.clicar("evolAlim",{v:"macros"});
  for (const v of ["diario","semanal","mensal","anual"]) {
    a.clicar("evolAlimVisao", {v});
    const svg = texto(a).match(/<svg class="gl evol-graf"[^]*?<\/svg>/)[0];
    const eixos = [...svg.matchAll(/x1="39" x2="39" y1="([^"]+)" y2="([^"]+)"/g)];
    assert.equal(eixos.length, 3, v);
    const h = [...svg.matchAll(/class="evol-alim-segmento"[^>]*height="([^"]+)"/g)].map(m => +m[1]);
    assert.equal(h.length % 3, 0, v);
    if (v === "diario") assert.ok(Math.abs(h[0] / h[3] - 20 / 80) < .01 && Math.abs(h[1] / h[4] - 40 / 200) < .01);
  }
});

test("Perfil · histórico exibe macros, calorias e refeições da data selecionada", () => {
  const a = novo();
  a.rodar(`pratoGuardar({ id: "historico", ref:"jantar", dia:"2026-11-13", origem:"avulso", itens:[calItemAvulso(ALIMENTOS[0])] })`);
  a.clicar("ir", { v: "calorias" });
  assert.doesNotMatch(texto(a), /Histórico alimentar|calhist-data/);
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "calorias" });
  assert.match(texto(a), /Histórico alimentar/);
  a.clicar("calDia", { v: "2026-11-13" });
  assert.match(texto(a), /<dt>Calorias<\/dt><dd>128 kcal<\/dd>/);
  assert.match(texto(a), /<dt>Carboidratos<\/dt><dd>28 g<\/dd>/);
  assert.match(texto(a), /Refeições do dia[^]*Jantar[^]*Arroz branco cozido/);
  assert.doesNotMatch(texto(a), /data-a="refEdita"/);
  a.clicar("pratoKcal");
  assert.doesNotMatch(texto(a), /128 kcal|28 g/);
  assert.match(texto(a), /Arroz branco cozido/);
  a.clicar("calDia", { v: "2026-11-12" });
  assert.match(texto(a), /Nenhuma comida registrada neste dia/);
  a.clicar("calDia", { v: "2026-11-15" });
  assert.equal(a.rodar("T.calHistorico"), "2026-11-12");
});

test("Calorias · cartões agrupam só os alimentos de hoje e respeitam calorias escondidas", () => {
  const a = novo();
  a.rodar(`S.cal = { dias: {
    [diaLocal()]: [
      { ref: "cafe", origem: "descricao", itens: [{ nome: "Banana", g0: 0, kcal0: 0, por: 1 }] },
      { ref: "almoco", itens: [{ nome: "Arroz", g0: 80, kcal0: 110, por: 1.5 }] },
      { ref: "almoco", itens: [{ nome: "Suco", g0: 100, kcal0: 45, por: 2, unidade: "mL" }] },
      { ref: "lanche", origem: "descricao", itens: [{ nome: "Pão <caseiro>", g0: 50, kcal0: 130, por: 1 }] }
    ],
    "2020-01-01": [{ ref: "jantar", itens: [{ nome: "Registro antigo" }] }]
  } }`);
  a.clicar("ir", { v: "calorias" });
  const cards = () => [...texto(a).matchAll(/<details name="calrefeicoes">([\s\S]*?)<\/details>/g)].map(m => m[1]);
  const [cafe, almoco, jantar, livre] = cards();
  assert.equal(cards().length, 4);
  assert.match(cafe, /Café da manhã[^]*Calorias não informadas[^]*Banana/);
  assert.doesNotMatch(cafe, /0 (g|kcal)/);
  assert.match(almoco, /Almoço[^]*255 kcal[^]*Arroz[^]*120 g[^]*165 kcal[^]*Suco[^]*200 mL[^]*90 kcal/);
  assert.match(jantar, /Jantar[^]*Sem registros/);
  assert.doesNotMatch(jantar, /Registro antigo/);
  assert.match(livre, /Refeição extra[^]*Pão &lt;caseiro&gt;/);
  a.rodar("S.pratoSemKcal = true; desenhar(true)");
  assert.doesNotMatch(cards().join(""), /\bkcal\b|Calorias não informadas/);
  assert.match(cards()[1], /Arroz[^]*120 g/);
});

test("Calorias · edita porções, gramas e catálogo no cartão antes de salvar", () => {
  const a = novo();
  a.rodar(`[
    { id: 'arroz', ref: 'almoco', itens: [calItemAvulso(ALIMENTOS[0]), calItemAvulso(ALIMENTOS[1])] },
    { id: 'outro', ref: 'jantar', itens: [calItemAvulso(ALIMENTOS[2])] }
  ].forEach(r => pratoGuardar({ ...r, dia: diaLocal() }))`);
  a.clicar("ir", { v: "calorias" });
  const original = a.rodar("JSON.stringify(calRegs())");
  a.clicar("refEdita", { v: "almoco" });
  assert.match(texto(a), /<details name="calrefeicoes" open>[^]*Almoço/);
  assert.match(texto(a), /data-a="refCatalogo"[^]*data-a="refCancela"[^]*data-a="refSalva"/);
  a.clicar("refQuantidade", { r: "0", i: "0", v: "1" });
  assert.equal(a.rodar("T.calEd.registros[0].itens[0].peso"), "200");
  a.preencher({ f: "refpeso", r: "0", i: "0" }, "150");
  a.clicar("refQuantidade", { r: "0", i: "1", v: "-1" });
  assert.equal(a.rodar("T.calEd.registros[0].itens.length"), 1);
  a.clicar("refCatalogo");
  assert.equal((modal(a).match(/data-a="refAdiciona"/g) || []).length, 5);
  a.clicar("refMais");
  assert.equal((a.no("#refcatalogo").innerHTML.match(/data-a="refAdiciona"/g) || []).length, 10);
  a.preencher({ f: "refbusca" }, "maca");
  assert.match(a.no("#refcatalogo").innerHTML, /Maçã/);
  assert.doesNotMatch(a.no("#refcatalogo").innerHTML, /Banana/);
  a.clicar("refAdiciona", { v: "8" });
  assert.equal(a.rodar("JSON.stringify(calRegs())"), original);
  a.clicar("refSalva");
  assert.equal(a.rodar("T.calEd"), null);
  assert.equal(a.rodar("refRegistros('almoco').flatMap(r => r.itens).map(x => x.nome).join(', ')"), "Arroz branco cozido, Maçã");
  assert.equal(a.rodar("gDe(calRegs().find(r => r.id === 'arroz').itens[0])"), 150);
  assert.equal(a.rodar("kcalDe(calRegs().find(r => r.id === 'arroz').itens[0])"), 192);
  assert.equal(a.rodar("refRegistros('jantar')[0].id"), "outro");
  assert.match(texto(a), /<details name="calrefeicoes" open>[^]*Almoço[^]*265 kcal/);
});

test("Calorias · soma alimentos repetidos em uma porção com o peso e os nutrientes totais", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  a.clicar("calAvulsoRef", { v: "0", ref: "almoco" });
  a.clicar("calAvulsoRef", { v: "0", ref: "almoco" });
  assert.equal(a.rodar("refRegistros('almoco').length"), 1);
  assert.equal(a.rodar("calItens()[0].por"), 1);
  assert.equal(a.rodar("gDe(calItens()[0])"), 200);
  a.rodar("pratoGuardar({ id: 'anterior', dia: diaLocal(), ref: 'almoco', origem: 'avulso', itens: [calItemAvulso(ALIMENTOS[0])] }); desenhar()");
  assert.equal((texto(a).match(/class="refcomida">Arroz branco cozido/g) || []).length, 1);
  assert.match(texto(a), /class="refcomida">Arroz branco cozido<small>300 g/);
  a.clicar("refEdita", { v: "almoco" });
  assert.match(texto(a), /data-v="-1">[^]*?<span class="n">1<\/span>\s*<button[^>]*Aumentar porções[^>]*data-v="1"><svg/);
  a.preencher({ f: "refpeso", r: "0", i: "0" }, "225");
  a.clicar("refCatalogo");
  a.clicar("refAdiciona", { v: "0" });
  assert.equal(a.rodar("T.calEd.registros.flatMap(r => r.itens).length"), 1);
  assert.equal(a.rodar("T.calEd.registros[0].itens[0].item.por"), 1);
  assert.equal(a.rodar("T.calEd.registros[0].itens[0].peso"), "325");
  a.clicar("refSalva");
  assert.equal(a.rodar("calRegs().length"), 1);
  assert.equal(a.rodar("calItens()[0].por"), 1);
  assert.equal(a.rodar("gDe(calItens()[0])"), 325);
  assert.equal(a.rodar("pratoKcal(calItens())"), 416);
  assert.equal(a.rodar("JSON.stringify(calMacros(calItens()))"), JSON.stringify([91, 8, 1]));
  assert.doesNotMatch(texto(a), /325 g · \d+ porções/);
});

test("Calorias · edição de refeição permite cancelar e valida o peso antes de gravar", () => {
  const a = novo();
  a.rodar("pratoGuardar({ id: 'teste', dia: diaLocal(), ref: 'cafe', itens: [calItemAvulso(ALIMENTOS[7])] })");
  a.clicar("ir", { v: "calorias" });
  a.clicar("refEdita", { v: "cafe" });
  a.preencher({ f: "refpeso", r: "0", i: "0" }, "0");
  a.clicar("refSalva");
  assert.match(texto(a), /Digite um peso maior que zero/);
  a.clicar("refQuantidade", { r: "0", i: "0", v: "-1" });
  a.clicar("refCancela");
  assert.equal(a.rodar("calRegs()[0].itens[0].nome"), "Banana");
  a.clicar("refEdita", { v: "cafe" });
  a.clicar("refQuantidade", { r: "0", i: "0", v: "-1" });
  a.clicar("refSalva");
  assert.equal(a.rodar("calRegs().length"), 0);
  assert.match(texto(a), /Café da manhã[^]*Sem registros/);
});

test("Calorias · ao mudar o dia, as refeições mostradas são as daquele dia", () => {
  const a = novo();
  a.rodar("pratoGuardar({ id: 'h', dia: diaLocal(), ref: 'almoco', itens: [calItemAvulso(ALIMENTOS[7])] }); pratoGuardar({ id: 'o', dia: isoMais(diaLocal(), -1), ref: 'almoco', itens: [calItemAvulso(ALIMENTOS[0])] })");
  a.clicar("ir", { v: "calorias" });
  const cartao = () => texto(a).match(/<div class="calhoje">[^]*?<div class="caladd">/)[0];
  assert.match(cartao(), /Refeições de hoje[^]*Banana/); assert.doesNotMatch(cartao(), /Arroz branco/);
  a.clicar("calVai", { v: "-1" });
  assert.match(cartao(), /Ontem[^]*128[^]*Refeições de ontem[^]*Arroz branco/); assert.doesNotMatch(cartao(), /Banana/);
  a.clicar("calVai", { v: "-1" });
  assert.match(cartao(), /Refeições de \d+\u00a0[a-zç]{3}</); assert.doesNotMatch(cartao(), /Banana|Arroz branco/);
  a.clicar("calVai", { v: "1" }); a.clicar("calVai", { v: "1" });
  assert.match(cartao(), /Refeições de hoje[^]*Banana/);
});

test("Calorias · Adicionar dentro da refeição já deixa ela e o dia escolhidos", () => {
  const a = novo(); a.clicar("ir", { v: "calorias" });
  const titulo = () => texto(a).match(/id="caladd-t"[^>]*>([^<]*)</)[1];
  assert.equal(titulo(), "Adicionar alimentos nas refeições"); assert.doesNotMatch(texto(a), /Nenhum alimento registrado/);
  a.clicar("refPara", { v: "cafe" }); assert.equal(titulo(), "Adicionar ao café da manhã"); assert.match(texto(a), /Voltar às refeições/);
  a.clicar("calAvulso", { v: "5" }); a.clicar("calAvulso", { v: "0" });
  igual(a, "refRegistros('cafe').flatMap(r => r.itens).length", 2); igual(a, "document.querySelector('#dlg').open", false); assert.equal(titulo(), "Adicionar ao café da manhã");
  a.clicar("refVolta"); assert.equal(titulo(), "Adicionar alimentos nas refeições");
  a.clicar("calAvulso", { v: "0" }); assert.match(modal(a), /Em qual refeição/); a.clicar("fechar");
  a.clicar("calVai", { v: "-1" }); assert.equal(titulo(), "Adicionar alimentos de ontem");
  a.clicar("refPara", { v: "lanche" }); assert.equal(titulo(), "Adicionar à refeição extra de ontem"); a.clicar("calAvulso", { v: "0" });
  igual(a, "refRegistros('lanche', calRegs(isoMais(diaLocal(), -1))).length", 1); igual(a, "refPadrao()", "lanche");
  a.clicar("calVai", { v: "-1" }); assert.match(titulo(), /^Adicionar alimentos de \d/); a.clicar("refPara", { v: "jantar" });
  a.clicar("ir", { v: "inicio" }); a.clicar("ir", { v: "calorias" }); assert.equal(titulo(), "Adicionar alimentos nas refeições");
});

test("Calorias · a busca dos alimentos ignora acento e maiúscula e avisa quando não acha", () => {
  const a = novo();
  a.clicar("ir", { v: "calorias" });
  assert.match(texto(a), /<div class="calbusca"><svg[\s\S]*?placeholder="Pesquise uma comida"/);
  assert.equal(a.rodar("semAcento('Feijão COZIDO')"), "feijao cozido");
  a.rodar("T.calBusca = 'MACA'; desenhar()");
  const t = texto(a);
  assert.match(t, /<div id="calcomidas" class="busca">\s*<div class="calbusca">[^\n]*<\/div>\s*<section id="callista"/, "os alimentos ficam colados na pesquisa");
  assert.match(t, /<li data-n="maca"><span><b>Maçã/);
  assert.doesNotMatch(t, /<li data-n="arroz branco cozido"/, "a busca só monta o que combina");
  assert.match(t, /id="calnada" class="nota mt2" role="status" hidden/);
  a.rodar("T.calBusca = 'xqzw'; desenhar()");
  assert.doesNotMatch(texto(a), /id="calnada"[^>]*hidden/);
});
test("Limite do dia · prato e rótulo somam no mesmo limite do plano; o código de barras não gasta", async () => {
  const a = novo();
  a.rodar("globalThis.reduzir = reduzir = async f => f; globalThis.FileReader = class { readAsDataURL() { this.result = 'data:image/jpeg;base64,AA'; this.onload(); } }; globalThis.setTimeout = f => { f(); return 0; }; S.plano = 'pro'; S.pratoOk = true; S.pratoDia = null; S.tela = 'calorias'; desenhar(true)");
  await a.rodar("rotuloArquivo({})"); assert.equal(a.rodar("pratoRestam()"), 2, "o rótulo gasta uma vez"); assert.match(texto(a), /2 de 3 fotos ou rótulos disponíveis hoje/);
  assert.match(modal(a), /Confira o rótulo/); a.clicar("fechar");
  a.rodar("T.prato = { img: 'data:image/jpeg;base64,AA', ref: 'almoco' }"); await a.rodar("pratoEnviar()"); assert.equal(a.rodar("pratoRestam()"), 1, "o prato gasta do mesmo limite");
  await a.rodar("rotuloArquivo({})"); a.clicar("fechar"); assert.equal(a.rodar("pratoRestam()"), 0);
  await a.rodar("rotuloArquivo({})"); assert.equal(a.rodar("S.pratoDia.n"), 3, "sem vez, não lê outro rótulo");
  a.rodar("S.tela = 'calorias'; desenhar(true)");
  assert.match(texto(a), /data-modo="foto" disabled/); assert.match(texto(a), /data-modo="rotulo" aria-label="Digitar rótulo nutricional"/); assert.doesNotMatch(texto(a), /data-modo="codigo" disabled/);
  assert.match(texto(a), /Você já usou as 3 fotos ou rótulos de hoje/);
  // sem vez, o rótulo é digitado: pelo botão ou de dentro da câmera, sem gastar nada
  a.clicar("pratoCamera", { modo: "rotulo" }); assert.match(modal(a), /Digite o rótulo[^]*Copie os valores da tabela da embalagem[^]*id="rkcal"[^>]*value=""/); assert.doesNotMatch(modal(a), /Tirar outra foto/); a.clicar("fechar");
  a.clicar("pratoCamera", { modo: "codigo" }); a.clicar("comidaModo", { v: "foto" }); assert.equal(a.rodar("T.barras.modo"), "codigo"); a.clicar("comidaModo", { v: "rotulo" }); assert.match(modal(a), /Digite o rótulo/);
  assert.equal(a.rodar("S.pratoDia.n"), 3);
});
test("Calorias · rótulo nutricional: a câmera tem o modo Rótulo e a conferência salva a porção escolhida", () => {
  const a = novo();
  a.clicar("pratoCamera", { modo: "rotulo" });
  let m = a.rodar("dlg.innerHTML");
  assert.match(m, /id="comida-rotulo" data-a="comidaModo" data-v="rotulo" aria-pressed="true"/);
  assert.match(m, /class="comida-mira rotulo"/);
  assert.match(m, /aria-label="Fotografar rótulo"/);
  assert.doesNotMatch(m, /class="comida-galeria[^"]* off"/, "a galeria vale para o rótulo");
  a.rodar("barraFechar(); fechaE()");
  a.rodar("rotuloConferir(ROTULO_EXEMPLO, '', true)");
  m = a.rodar("dlg.innerHTML");
  assert.match(m, /<h2 id="dt">Confira o rótulo<\/h2>/);
  assert.match(m, /Exemplo: a leitura de rótulos ainda não está ligada/);
  assert.match(m, /id="rnome"[^>]*value="Biscoito integral"/);
  assert.match(m, /id="rcarb"[^>]*value="20,4"/);
  assert.match(m, /name="rqtd" value="1" checked/);
  const q = (sel, v) => a.rodar(`dlg.querySelector(${JSON.stringify(sel)}).value = ${JSON.stringify(v)}`);
  q("#rnome", ""); q("#rporcao", "30"); q("#rkcal", "128"); q("#rcarb", "20,4"); q("#rprot", "2,6"); q("#rgord", "4,1"); q("#runid", "g"); q("#rref", "cafe");
  q('input[name="rqtd"]:checked', "2");
  const antes = a.rodar("pratoKcal(calItens())");
  a.clicar("rotuloSalvar");
  assert.equal(a.rodar("dlg.querySelector('#rerr').textContent"), "Escreva o nome do produto.");
  q("#rnome", "Biscoito integral"); q("#rkcal", "9000");
  a.clicar("rotuloSalvar");
  assert.equal(a.rodar("dlg.querySelector('#rerr').textContent"), "Calorias da porção entre 0 e 3.000.");
  q("#rkcal", "128");
  a.clicar("rotuloSalvar");
  assert.equal(a.rodar("pratoKcal(calItens())"), antes + 256);
  const r = a.rodar("JSON.stringify(calRegs().slice(-1)[0])");
  assert.match(r, /"ref":"cafe"/);
  assert.match(r, /"origem":"rotulo"/);
  assert.match(r, /"g0":30,"kcal0":128,"c0":20.4,"p0":2.6,"gd0":4.1,"por":2/);
});
test("Faixa do topo só no Perfil", () => {
  const a = novo();
  for (const v of ["inicio", "treino", "amigos", "calorias"]) { a.clicar("ir", { v }); assert.equal(a.no("#cenario").innerHTML, "", v); }
  a.clicar("ir", { v: "perfil" });
  assert.match(a.no("#cenario").innerHTML, /Protótipo/);
  assert.doesNotMatch(a.no("#cenario").innerHTML, /dia simulado/);
});
test("Perfil · Metas não mostra mais o editor de dezembro", () => {
  const a = novo();
  a.rodar("T.ps = 'metas'");
  const h = a.rodar("perfil()");
  assert.doesNotMatch(h, /Dezembro, por semana|Outras atividades em dezembro|salvas automaticamente para dezembro/);
  assert.match(h, /Repetir as mesmas metas todo mês/);
});
test("Treino estilo musculação · tipos de série, nota, adicionar e remover séries e exercícios", () => {
  const a = novo();
  treino(a, "academia");
  const n0 = a.rodar("XS().length"), s0 = a.rodar("S.wk.ser[0].length");
  assert.match(texto(a), /data-a="exMenu" data-e="0"/);
  assert.match(texto(a), /data-a="serMais" data-e="0"/);
  assert.match(texto(a), /data-a="exAdd"/);
  a.clicar("serTipo", { e: "0", i: "0" });
  assert.match(modal(a), /Aquecimento[^]*Até a falha[^]*Drop set/);
  a.clicar("serTipoOk", { e: "0", i: "0", v: "a" });
  assert.match(texto(a), /<button class="n" data-a="serTipo" data-e="0" data-i="0" aria-label="Série 1, aquecimento\. Trocar o tipo"><span class="sertp ta">1: Aquecimento<\/span><\/button>/);
  assert.match(texto(a), /data-e="0" data-i="1" aria-label="Série 2, normal\. Trocar o tipo"><span class="sertp">2: Normal<\/span><\/button>/);
  a.clicar("serMais", { e: "0" });
  igual(a, "S.wk.ser[0].length", s0 + 1);
  igual(a, "nSer()", a.rodar("XS().reduce((t, x) => t + x.n, 0)"));
  a.clicar("serTipo", { e: "0", i: String(s0) });
  a.clicar("serRem", { e: "0", i: String(s0) });
  igual(a, "S.wk.ser[0].length", s0);
  a.clicar("exNota", { e: "0" });
  a.rodar("dlg.querySelector('#exnota-t').value = 'Banco na 3ª posição'");
  a.clicar("exNotaOk", { e: "0" });
  assert.match(texto(a), /class="exnota"[^]*Banco na 3ª posição/);
  a.clicar("exAdd");
  assert.match(modal(a), /Adicionar exercício[^]*data-a="exPick"/);
  const id = a.rodar("exsDaAtiv('academia').find(x => !S.wk.lista.some(it => it.id === x.id)).id");
  a.clicar("exPick", { v: id });
  igual(a, "XS().length", n0 + 1);
  igual(a, "S.wk.ser.length", n0 + 1);
  a.clicar("exMove", { e: String(n0), v: "-1" });
  igual(a, "S.wk.lista[" + (n0 - 1) + "].id", id);
  a.clicar("exRem", { e: String(n0 - 1) });
  a.clicar("exRemOk");
  igual(a, "XS().length", n0);
  igual(a, "S.wk.lista.some(it => it.id === " + JSON.stringify(id) + ")", false);
  a.clicar("exDescOk", { e: "0", v: "45" });
  igual(a, "XS()[0].desc", 45);
});
test("Treino estilo musculação · bi-set pula o descanso e o descanso mostra a próxima série", () => {
  const a = novo();
  treino(a, "academia");
  a.clicar("exBi", { e: "0" });
  assert.match(texto(a), /class="chip bi"[^]*Bi-set com/);
  a.rodar("S.wk.ser[0][0].kg = '20'; S.wk.ser[0][0].reps = '10'");
  a.clicar("registrar", { e: "0", i: "0" });
  igual(a, "S.rest", null);
  igual(a, "S.wk.ab", 1);
  a.rodar("S.wk.ser[1][0].kg = '20'; S.wk.ser[1][0].reps = '10'");
  a.clicar("registrar", { e: "1", i: "0" });
  assert.ok(a.rodar("S.rest > Date.now()"));
  assert.match(a.rodar("proxSerTx()"), /série 2$/);
});
test("Treino estilo musculação · recorde na hora, resumo ao finalizar e evolução com gráfico", () => {
  const a = novo("S.cargas = { leg: [['10/11', 314, 30, 10, 900], ['12/11', 316, 32, 10, 960]] }; S.plano = 'pro'");
  treino(a, "academia");
  const e = a.rodar("XS().findIndex(x => x.id === 'leg')");
  assert.ok(e >= 0);
  a.rodar(`S.wk.ser[${e}][0].kg = '35'; S.wk.ser[${e}][0].reps = '10'`);
  a.clicar("registrar", { e: String(e), i: "0" });
  assert.match(texto(a), /class="exrec"><span><svg[^]*?<\/svg>Recorde · carga/);
  a.clicar("hist", { e: String(e) });
  assert.match(modal(a), /Evolução:[^]*Carga máx\.[^]*1RM estimado[^]*Volume[^]*<svg class="gl"/);
  a.clicar("histM", { e: String(e), v: "rm" });
  assert.match(modal(a), /data-v="rm" data-e="\d+" aria-pressed="true"/);
  a.clicar("fechar");
  a.clicar("exAdd");
  a.clicar("exPick", { v: a.rodar("exsDaAtiv('academia').find(x => !S.wk.lista.some(it => it.id === x.id)).id") });
  concluirFicha(a);
  assert.equal(a.no("#dlg").open, false, "o resumo é uma tela, não uma janela");
  assert.match(texto(a), /Treino concluído!<\/h1>/);
  assert.match(texto(a), /Volume[^]*Tempo[^]*Séries/);
  assert.match(texto(a), /1 recorde/);
  assert.match(texto(a), /data-a="rotSalvar"/);
  const tid = a.rodar("S.fimT.r.tid");
  a.clicar("rotSalvar");
  igual(a, `S.treinos.find(t => t.id === ${JSON.stringify(tid)}).l.length`, a.rodar("S.fimT.r.lista.length"));
  assert.ok(a.rodar("S.novos.at(-1).dur > 0"));
  igual(a, "S.cargas.leg.at(-1).length", 7);
});
test("Treino · RPE, recordes por tipo, aquecimento automático e anilhas", () => {
  const a = novo("S.cargas = { leg: [['10/11', 314, 100, 10, 1000]] }");
  treino(a, "academia");
  const e = a.rodar("XS().findIndex(x => x.id === 'leg')");
  a.clicar("serTipo", { e: String(e), i: "0" });
  assert.match(modal(a), /Esforço \(RPE\)[^]*data-a="serRpe"[^]*>10</);
  a.clicar("serRpe", { e: String(e), i: "0", v: "8" });
  assert.match(texto(a), /aria-label="Série 1, normal, esforço RPE 8\. Trocar o tipo"><span class="sertp">1: Normal<\/span><\/button>/);
  a.rodar(`S.wk.ser[${e}][0].kg = '90'; S.wk.ser[${e}][0].reps = '15'`);
  a.clicar("registrar", { e: String(e), i: "0" });
  assert.match(texto(a), /Recorde · 1RM e volume da série/, "carga menor, mas 1RM e volume maiores");
  a.rodar(`S.wk.ser[${e}][1].kg = '100'`);
  const n = a.rodar(`S.wk.ser[${e}].length`);
  a.clicar("aquecer", { e: String(e) });
  igual(a, `S.wk.ser[${e}].length`, n + 3);
  igual(a, `S.wk.ser[${e}].slice(0, 3).map(q => q.tp + q.kg + 'x' + q.reps).join(' ')`, "a45x10 a62,5x5 a77,5x3");
  igual(a, `S.wk.lista[${e}].ser[0].tp`, "a");
  a.clicar("aquecer", { e: String(e) });
  igual(a, `S.wk.ser[${e}].length`, n + 3);
  igual(a, "anilhasTx(100, 20).replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim()", "Em cada lado: 1 × 25 kg, 1 × 15 kg 100 kg = barra de 20 kg + 40 kg em cada lado.");
  assert.match(a.rodar("anilhasTx(21, 20)"), /Sobram 1 kg/);
  assert.match(a.rodar("anilhasTx(15, 20)"), /menor que a barra/);
});
test("Treino · cronômetro anota o tempo da série e dá para criar exercício durante o treino", () => {
  const a = novo();
  treino(a, "academia");
  a.clicar("exAdd");
  a.rodar("dlg.querySelector('#expq').value = 'Prancha no banco'");
  assert.match(a.rodar("exPickLista('Prancha no banco')"), /Criar “Prancha no banco”[^]*data-a="exCriar" data-v="tempo"/);
  a.clicar("exCriar", { v: "tempo" });
  const e = a.rodar("XS().length - 1");
  igual(a, `XS()[${e}].nome`, "Prancha no banco");
  igual(a, `XS()[${e}].tempo`, true);
  assert.match(texto(a), new RegExp(`data-a="cronoAbre" data-e="${e}"`));
  a.clicar("cronoAbre", { e: String(e) });
  assert.match(modal(a), /<p class="crono" id="crn"/);
  a.clicar("cronoIr");
  a.avancar(42000);
  a.clicar("cronoIr");
  igual(a, `S.wk.ser[${e}][0].reps`, "42");
  igual(a, `S.wk.ser[${e}][0].ok`, true);
  igual(a, "S.exProp.academia.at(-1).reg", "tempo");
});
test("Treino · drop set tem carga inicial e quedas, que entram no volume", () => {
  const a = novo();
  treino(a, "academia");
  a.rodar("S.wk.ser[0][1].kg = '100'; S.wk.ser[0][1].reps = '8'");
  a.clicar("serTipoOk", { e: "0", i: "1", v: "d" });
  igual(a, "S.wk.ser[0][1].dr.length", 2);
  assert.match(texto(a), /↳ 1ª queda<\/span><span aria-hidden="true"><\/span><input data-e="0" data-i="1" data-q="0" data-k="dkg"[^>]*placeholder="80"/);
  assert.match(texto(a), /↳ 2ª queda[^]*placeholder="60"/);
  a.clicar("quedaMais", { e: "0", i: "1" });
  igual(a, "S.wk.ser[0][1].dr.length", 3);
  a.clicar("quedaRem", { e: "0", i: "1", q: "2" });
  igual(a, "S.wk.ser[0][1].dr.length", 2);
  a.rodar("S.wk.ser[0][1].dr[0].kg = '70'");
  const v0 = a.rodar("volumeWk()");
  a.clicar("registrar", { e: "0", i: "1" });
  igual(a, "S.wk.ser[0][1].dr.map(q => q.kg + 'x' + q.reps).join(' ')", "70x8 60x8");
  igual(a, "volumeWk()", v0 + 800 + 70 * 8 + 60 * 8);
  a.clicar("serTipoOk", { e: "0", i: "1", v: "" });
  igual(a, "S.wk.ser[0][1].dr", undefined);
});
test("Treino · drop set sem nenhuma queda volta a ser série normal; esforço vai de 1 a 10", () => {
  const a = novo();
  treino(a, "academia");
  a.clicar("serTipoOk", { e: "0", i: "1", v: "d" });
  assert.match(modal(a), /data-a="serRpe"[^>]*data-v="1"[^]*data-v="10"/);
  a.clicar("quedaRem", { e: "0", i: "1", q: "1" });
  igual(a, "S.wk.ser[0][1].tp", "d");
  a.clicar("quedaRem", { e: "0", i: "1", q: "0" });
  igual(a, "S.wk.ser[0][1].tp", undefined);
  igual(a, "S.wk.ser[0][1].dr", undefined);
  igual(a, "S.wk.lista[0].ser[1].tp", undefined);
  assert.match(texto(a), /<span class="sertp">2: Normal<\/span>/);
});
test("Treino · coluna do último kg mostra a carga da mesma série no treino passado", () => {
  const a = novo("S.ultimasSeries = { leg: [[150, 12], [170, 10]] }");
  treino(a, "academia");
  const e = a.rodar("XS().findIndex(x => x.id === 'leg')");
  const h = a.rodar(`exercicio(XS()[${e}], ${e})`);
  assert.match(h, /<span class="thu">Último<br>kg<\/span>/);
  assert.match(h, /<span class="ult" aria-label="Última vez: 150 kg">150<\/span>[^]*<span class="ult" aria-label="Última vez: 170 kg">170<\/span>/);
});

test("Conta de exemplo · alimentação usa o mesmo dia do cenário", () => {
  const a = abrirApp({ ...{ armazenamento: new Map(), banco: { inv: new Map(), rascunho: new Map() } }, agora: Date.UTC(2026, 11, 22, 17) }, "?demo=exemplo");
  igual(a, "diaLocal()", "2026-11-14");
  igual(a, "diaReal()", "2026-12-22");
  igual(a, "calRegs().length", 4);
  // o limite de fotos continua contando pelo dia real
  a.rodar('S.pratoDia = { d: "2026-12-22", n: 1 }');
  igual(a, "pratoUsadas()", 1);
});

test("Conta própria · alimentação usa o dia real", () => {
  const a = novo();
  igual(a, "diaLocal() === diaReal()", true);
});

test("Salvar · a faixa aparece quando o aparelho não grava e some quando volta", () => {
  const a = novo();
  a.rodar("var guarda = localStorage.setItem; localStorage.setItem = () => { throw new Error('cheio'); }");
  igual(a, "salvar()", false);
  assert.equal(a.no("#semsalvar").hidden, false);
  a.clicar("tentaSalvar");
  assert.match(a.no("#toast").textContent, /Ainda não deu para salvar/);
  a.rodar("localStorage.setItem = guarda");
  a.clicar("tentaSalvar");
  assert.equal(a.no("#semsalvar").hidden, true);
  assert.match(a.no("#toast").textContent, /Salvo/);
});

test("Lembretes · seguem o calendário real, na hora marcada", () => {
  const a = novo();   // relógio do teste: 14/11/2026, sábado
  agenda(a, [["bike"], [], [], [], [], ["bike"], []], { 0: { bike: "07:30" }, 5: { bike: "23:50" } });
  const L = JSON.parse(a.rodar("JSON.stringify(lembretesLista().filter(x => x.k).map(x => { const d = new Date(x.em); return [d.getDay(), d.getHours(), d.getMinutes(), x.titulo]; }))"));
  assert.equal(L.length, 8);
  assert.deepEqual(L[0], [6, 23, 50, "Bicicleta às 23:50"]);
  assert.deepEqual(L[1], [1, 7, 30, "Bicicleta às 07:30"]);
  igual(a, "lembretesLista().every((x, i, l) => x.em > Date.now() && (!i || l[i - 1].em <= x.em))", true);
});

test("Lembretes · pausa, silêncio, treino feito e meta cumprida", () => {
  const a = novo();
  agenda(a, [["bike"], [], [], [], [], ["bike"], []], { 0: { bike: "07:30" }, 5: { bike: "23:50" } });
  a.rodar("S.pausa = true"); igual(a, "lembretesLista().filter(x => x.k).length", 0); a.rodar("S.pausa = false");
  a.rodar("S.lemb = silencioSemanal()");
  igual(a, "lembretesLista()[0].em > S.lemb.silencioAte", true);
  a.rodar("S.lemb = {}; S.lembVisto = { hoje: { bike: diaReal() }, sem: {}, meta: null }");
  igual(a, "new Date(lembretesLista()[0].em).getDay()", 1);
  // semana cumprida: volta na segunda, e não some para sempre
  a.rodar("S.lembVisto = { hoje: {}, sem: {}, meta: diaReal() }");
  igual(a, "new Date(lembretesLista()[0].em).getDay()", 1);
  igual(a, "lembretesLista().filter(x => x.k).length", 7);
});

test("Lembretes · a marca de feito guarda só o primeiro dia", () => {
  const a = novo();
  agenda(a, [["bike"], [], [], [], [], ["bike"], []], { 5: { bike: "23:50" } });
  a.rodar('S.pulHoje = ["bike"]; lembMarcas(); var dia1 = S.lembVisto.hoje.bike');
  min(a, 24 * 60);
  a.rodar("lembMarcas()");
  igual(a, "S.lembVisto.hoje.bike === dia1", true);
  a.rodar("S.pulHoje = []; lembMarcas()");
  igual(a, '"bike" in S.lembVisto.hoje', false);
});

test("Lembretes · nunca passam de 60, abaixo do limite do iPhone", () => {
  const a = novo();
  const dia = ["bike", "natacao", "danca", "funcional", "pilates"], hora = Object.fromEntries(dia.map(k => [k, "19:00"]));
  agenda(a, Array(7).fill(dia), Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(d => [d, hora])));
  igual(a, "lembretesLista().length", 60);
});

test("Voltar do Android · fecha a folha, vai ao Início e depois sai", () => {
  const a = novo();
  a.rodar("var msgs = []; window.ReactNativeWebView = { postMessage: m => msgs.push(JSON.parse(m)) }; S.tela = 'calorias'; desenhar(true); abrir('Teste', '<p>oi</p>')");
  igual(a, "dlg.open", true);
  a.no("#dlg").querySelector = () => null;
  a.rodar("poteVoltar()");
  igual(a, "dlg.open", false);
  a.rodar("poteVoltar(); poteVoltar()");
  igual(a, "JSON.stringify(msgs)", JSON.stringify([{ tipo: "aba", t: "inicio" }, { tipo: "aba", t: "inicio" }]));
  a.rodar("S.tela = 'inicio'; msgs.length = 0; poteVoltar()");
  igual(a, "msgs[0].tipo", "sair");
});

/* ---------- calendário real nas contas próprias ---------- */
const meioDia = (y, m, d, h = 15) => Date.UTC(y, m - 1, d, h);
const aparelhoEm = agora => ({ armazenamento: new Map(), banco: { inv: new Map(), rascunho: new Map() }, agora });
/* conta própria criada em uma data, com academia todos os dias, 2 por semana */
function contaEm(agora, extra = "") {
  const ap = aparelhoEm(agora), a = abrirApp(ap);
  a.rodar(`S = Object.assign(zero(), { ob: true, contaExemplo: false, semG: 0, metasAtuais: { g: 2, r: 0 }, prox: { g: 2, r: 0, x: {} }, mods: {}, plano: "pro", cadastro: diaReal(), diasFixos: true,
    semana: { 0: ["academia"], 1: ["academia"], 2: ["academia"], 3: ["academia"], 4: ["academia"], 5: ["academia"], 6: ["academia"] } }); trGarante(); ${extra}; desenhar(true); salvar()`);
  return [a, ap];
}
const treinar = a => a.rodar('registraTreino("A", "gym", S.ong); desenhar(true); salvar()');
const vaiPara = (ap, agora) => { ap.agora = agora; return abrirApp(ap); };

test("Calendário · conta própria usa o dia do aparelho; exemplo e demonstração ficam em 14/11", () => {
  const [a] = contaEm(meioDia(2026, 12, 22));
  igual(a, "DATA_CENARIO", "22/12/2026");
  igual(a, "HOJE_D", 1);
  igual(a, "MES_N + SEMS + FECHA", "dezembro427/12");
  a.rodar("S.tela = 'inicio'; desenhar(true)");
  assert.match(texto(a), /Hoje · terça/);
  a.rodar("S.tela = 'perfil'; T.ps = 'impacto'; desenhar(true)");
  assert.match(texto(a), /Dezembro/); assert.match(texto(a), /Soma final em 27 de dezembro[^]*A Pote doa em 31 de dezembro/);
  assert.doesNotMatch(texto(a), /[Nn]ovembro|undefined|NaN/);
  for (const q of ["?demo=exemplo", "?demo=cadastro", "?hoje=5"]) igual(abrirApp(aparelhoEm(meioDia(2026, 12, 22)), q), "DATA_CENARIO", "14/11/2026");
});

test("Calendário · semanas do mês contam pelo domingo, inclusive na virada do ano", () => {
  const a = novo();
  const em = iso => JSON.parse(a.rodar(`poeCalendario("${iso}"); JSON.stringify([HOJE_D, SEGUNDA, DOMINGO, MES_N, MES_P, SEMS, SEMS_DEZ, FECHA])`));
  assert.deepEqual(em("2026-11-14"), [5, "2026-11-09", "2026-11-15", "novembro", "dezembro", 5, 4, "29/11"]);
  assert.deepEqual(em("2026-11-30"), [0, "2026-11-30", "2026-12-06", "dezembro", "janeiro", 4, 5, "27/12"]);
  assert.deepEqual(em("2026-12-31"), [3, "2026-12-28", "2027-01-03", "janeiro", "fevereiro", 5, 4, "31/01"]);
  igual(a, 'mesMais("2026-01-31", 1)', "2026-02-28");
  igual(a, 'mesMais("2026-12-15", 1)', "2027-01-15");
});

test("Calendário · no dia seguinte o treino pode contar de novo, e na segunda a semana recomeça", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 7));   // segunda
  treinar(a); igual(a, "feitoHoje('academia')", true); igual(a, "semN()", 1);
  a = vaiPara(ap, meioDia(2026, 12, 8));
  igual(a, "feitoHoje('academia')", false); igual(a, "semN()", 1);
  treinar(a); igual(a, "semN()", 2); igual(a, "seq()", 1);
  const saldo = a.rodar("pote()"); assert.ok(saldo > 0);
  a = vaiPara(ap, meioDia(2026, 12, 14));
  igual(a, "semN()", 0); igual(a, "seq()", 1); igual(a, "pote()", saldo); igual(a, "semHist().length", 1);
  a.rodar("S.tela = 'progresso'; S.sub.progresso = 'hist'; S.semG = 0; desenhar(true)");
  assert.match(texto(a), /Semana até 13.dez: 2 de 2 treinos/);
  assert.match(texto(a), /<td>Academia<\/td><td>2 de 2<\/td><td>0<\/td>/);
});

test("Calendário · vira o dia com o app aberto, sem recarregar", () => {
  const [a, ap] = contaEm(meioDia(2026, 12, 13));
  treinar(a);
  ap.agora = meioDia(2026, 12, 14); a.rodar("desenhar()");
  igual(a, "DATA_CENARIO", "14/12/2026"); igual(a, "semN()", 0); igual(a, "S.calDia", "2026-12-14");
});

test("Calendário · sequência: proteção cobre uma semana no mês, a segunda falta zera", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1));   // terça
  treinar(a); a = vaiPara(ap, meioDia(2026, 12, 2)); treinar(a);
  a = vaiPara(ap, meioDia(2026, 12, 14));   // a semana até 13/12 ficou sem treino
  igual(a, "seq()", 2); igual(a, "semHist().at(-1).e", "prot"); igual(a, "protUsadas()", 1);
  a = vaiPara(ap, meioDia(2026, 12, 21));
  igual(a, "seq()", 0); igual(a, "semHist().at(-1).e", undefined);
});

test("Calendário · pausa congela a sequência, e a pausa de uma semana termina sozinha", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1), "S.plano = 'basico'");
  treinar(a); a = vaiPara(ap, meioDia(2026, 12, 2)); treinar(a);
  a = vaiPara(ap, meioDia(2026, 12, 8)); a.rodar("S.pausa = 'semana'; salvar()");
  a = vaiPara(ap, meioDia(2026, 12, 15));
  igual(a, "S.pausa", null); igual(a, "seq()", 1); igual(a, "semHist().at(-1).e", "pausa");
});

test("Calendário · mês novo: pote recomeça, valor anterior continua à vista e as metas do mês entram", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 26), "S.prox = { g: 3, r: 1, x: { bike: 1 } }; S.diasFixos = false; S.dispMes = MES_CENARIO");
  treinar(a); const saldo = a.rodar("brl(pote())");
  a = vaiPara(ap, meioDia(2026, 12, 28));   // semana que termina em 03/01
  igual(a, "MES_N", "janeiro"); igual(a, "pote()", 0); igual(a, "metaSem()", 5); igual(a, "precisaDiasMes()", true);
  assert.match(texto(a), /Dias do mês/);
  a.clicar("mesOk"); igual(a, "precisaDiasMes()", false);
  a.rodar("S.tela = 'perfil'; T.ps = 'impacto'; desenhar(true)");
  assert.match(texto(a), /Meses anteriores[^]*Dezembro[^]*2026/); assert.ok(texto(a).includes(saldo));
  treinar(a); igual(a, "S.novos.length", 2); igual(a, "lancs().length", 1);
});

test("Calendário · semanas longe do app entram no histórico sem travar", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1)); treinar(a);
  a = vaiPara(ap, meioDia(2028, 1, 12));
  igual(a, "semHist().length", 58); igual(a, "seq()", 0); igual(a, "pote()", 0);
  for (const t of ["inicio", "treino", "amigos", "calorias", "perfil"]) { a.rodar(`T.ps = null; S.tela = "${t}"; desenhar(true)`); assert.doesNotMatch(texto(a), /undefined|NaN|Invalid/); }
});

test("Calendário · treino que passa da meia-noite conta no dia em que começou", () => {
  const [a, ap] = contaEm(new Date(2026, 11, 13, 23, 40).getTime());   // domingo à noite
  a.clicar("tComeca", { v: a.rodar("trsDe('academia')[0].id") });
  a.clicar("dmSer"); ap.agora = new Date(2026, 11, 14, 0, 20).getTime(); a.rodar("desenhar()");
  igual(a, "DATA_CENARIO", "13/12/2026");
  a.clicar("finalizar");
  igual(a, "S.novos[0].dia", "2026-12-13"); igual(a, "fimAtivo()", true);   // a comemoração também espera
  a.clicar("fimSai"); igual(a, "DATA_CENARIO", "14/12/2026"); igual(a, "semHist()[0].n", 1); igual(a, "semN()", 0);
});

test("Calendário · teste grátis, renovação, troca e cancelamento seguem as datas", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1), "S.testeAte = Date.now() + 7 * 86400000; S.troca = { plano: 'basico' }");
  igual(a, "fimTeste()", "8 de dezembro"); igual(a, "renova()", "8 de janeiro de 2027");
  a = vaiPara(ap, meioDia(2026, 12, 7)); igual(a, "S.plano", "pro"); igual(a, "fimTeste()", "8 de dezembro");
  a = vaiPara(ap, meioDia(2026, 12, 9)); igual(a, "emTeste()", false); igual(a, "S.plano", "basico"); igual(a, "S.troca", null); igual(a, "renova()", "8 de janeiro de 2027");
  a = vaiPara(ap, meioDia(2027, 1, 9)); igual(a, "renova()", "8 de fevereiro");
  a.clicar("cancelOk"); a.rodar("salvar()"); assert.match(a.rodar("acessoTx()"), /continua até 8 de fevereiro/);
  a = vaiPara(ap, meioDia(2027, 3, 1)); assert.match(a.rodar("acessoTx()"), /terminou em 8 de fevereiro/);
  a.clicar("reativar"); a.clicar("reativarOk"); igual(a, "renova()", "1º de abril");
});

test("Calendário · conta criada no dia fixo passa para o dia real do cadastro", () => {
  const ap = aparelhoEm(meioDia(2026, 12, 22)), a = abrirApp(ap);
  a.rodar(`localStorage.setItem(KEY, JSON.stringify(Object.assign(zero(), { ob: true, contaExemplo: false, paleta2: true, semG: 0, cadastroD: 14, testeAte: ${meioDia(2026, 12, 17)}, metasAtuais: { g: 2, r: 0 }, prox: { g: 2, r: 0, x: {} },
    novos: [{ data: "14/11", dia: "2026-11-14", nome: "A", tipo: "gym", ong: "patas", centavos: 100 }] })))`);
  const b = abrirApp(ap);
  igual(b, "S.cadastro", "2026-12-10"); igual(b, "S.novos[0].dia", "2026-12-10"); igual(b, "S.novos[0].data", "10/12");
  igual(b, "pote()", 1); igual(b, "'cadastroD' in S", false); igual(b, "semHist().length", 2);
});

test("Calendário · 200 dias seguidos: pote no teto, datas certas e telas inteiras", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1), "S.metasAtuais.g = 6; S.prox.g = 6");
  for (let i = 0; i < 200; i++) {
    ap.agora = meioDia(2026, 12, 1 + i); a.rodar("desenhar()");
    igual(a, "DATA_TREINO_ISO === diaReal()", true);
    if (i % 7 !== 3) treinar(a);
    assert.ok(a.rodar("pote() <= TETO() + 1e-9 && semN() <= metaSemAtual()"), "dia " + i);
  }
  const porMes = JSON.parse(a.rodar("JSON.stringify(S.novos.reduce((m, n) => (m[mesDe(n)] = (m[mesDe(n)] || 0) + n.centavos, m), {}))"));
  // dezembro começou numa terça: 23 dos 24 treinos do mês
  assert.deepEqual(Object.values(porMes).slice(0, -1), [958, 1000, 1000, 1000, 1000, 1000]);
  // só a primeira semana, com 5 de 6, ficou fora da sequência
  igual(a, "[0, 1].includes(semHist().length - seq())", true);
});

test("Calendário · a fala do último treino some no dia seguinte", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 22));
  a.rodar("S.tela = 'inicio'"); treinar(a); assert.match(texto(a), /fala-treino/);
  a = vaiPara(ap, meioDia(2026, 12, 23)); assert.doesNotMatch(texto(a), /fala-treino/);
});
test("Calendário · na última semana do mês, quem não repete as metas pode escolher as do próximo", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 14), "S.fixo = false; S.tela = 'inicio'");
  assert.doesNotMatch(texto(a), /Escolher as metas/);
  a = vaiPara(ap, meioDia(2026, 12, 22)); assert.match(texto(a), /Dezembro termina neste domingo[^]*data-a="refazer"[^]*metas de janeiro/);
  a.clicar("refazer"); igual(a, "S.q.modo", "prox");
});

/* ---------- cancelamento: depois do fim do acesso, o pote para ---------- */
function cancelada(extra = "") {   // conta de 01/12, paga; cancela em 02/12 e o acesso vai até 01/01
  let [a, ap] = contaEm(meioDia(2026, 12, 1), "S.pagoDe = '2026-12-01'; S.tela = 'inicio'; " + extra);
  treinar(a); a.clicar("cancelar"); assert.match(modal(a), /o pote para de encher/);
  a.clicar("cancelOk"); a.rodar("salvar()");
  return [a, ap];
}
test("Cancelamento · enquanto o acesso pago vale, o pote continua enchendo", () => {
  let [a, ap] = cancelada();
  igual(a, "S.cancelAte", "2027-01-01");
  a = vaiPara(ap, meioDia(2026, 12, 29)); igual(a, "semAcesso()", false);
  treinar(a); assert.ok(a.rodar("pote()") > 0); assert.doesNotMatch(texto(a), /pote está parado/);
});
test("Cancelamento · depois do fim, o treino conta para a meta e a sequência, sem valor no pote", () => {
  let [a, ap] = cancelada();
  a = vaiPara(ap, meioDia(2027, 1, 5)); igual(a, "semAcesso()", true); igual(a, "proxValor()", 0);
  assert.match(texto(a), /O pote está parado[^]*terminou em 1º de janeiro[^]*data-a="reativar"/);
  assert.match(a.rodar('registraTreino("A", "gym", S.ong)'), /O pote está parado até você reativar/);
  a.rodar("desenhar(true); salvar()");
  igual(a, "pote()", 0); igual(a, "nivelPote()", 0); igual(a, "semN()", 1); igual(a, "lancs().length", 0);
  assert.match(texto(a), /fala-treino[^]*O pote está parado/); assert.doesNotMatch(texto(a), /teto do mês/);
  assert.match(a.rodar("histMotivo(historico()[0])"), /Plano encerrado/);
  a.rodar("S.tela = 'perfil'; T.ps = 'impacto'; desenhar(true)");
  assert.match(texto(a), /O pote está parado/); assert.match(texto(a), /ao reativar/); assert.match(texto(a), /Meses anteriores/);
  a.rodar("T.ps = 'plano'; desenhar(true)"); assert.match(texto(a), /Sem plano[^]*acabou em 1º de janeiro/); assert.match(texto(a), /Reativar o plano/);
});
test("Cancelamento · reativar confirma o preço, renova a partir de hoje e o pote volta", () => {
  let [a, ap] = cancelada();
  a = vaiPara(ap, meioDia(2027, 1, 5)); treinar(a);
  a.clicar("reativar"); assert.match(modal(a), /R\$ 29 por mês[^]*a partir de hoje/); igual(a, "semAcesso()", true);
  a.clicar("reativarOk"); igual(a, "semAcesso()", false); igual(a, "renova()", "5 de fevereiro");
  igual(a, "pote()", 0);   // o treino feito sem plano não ganha valor depois
  a = vaiPara(ap, meioDia(2027, 1, 6)); treinar(a); igual(a, "lancs().length", 1); assert.ok(a.rodar("pote()") > 0);
});
test("Cancelamento · troca agendada entra ao reativar, e escolher outro plano também reativa", () => {
  let [a, ap] = cancelada("S.troca = { plano: 'basico' };");
  a = vaiPara(ap, meioDia(2027, 1, 5)); igual(a, "S.plano", "pro");
  a.clicar("reativar"); assert.match(modal(a), /Básico[^]*R\$ 23 por mês/); a.clicar("reativarOk");
  igual(a, "S.plano", "basico"); igual(a, "S.troca", null); igual(a, "renova()", "5 de fevereiro");
  [a, ap] = cancelada(); a = vaiPara(ap, meioDia(2027, 1, 5));
  a.clicar("planos"); a.clicar("plSel", { v: "solidario" }); a.clicar("plTroca"); assert.match(modal(a), /R\$ 39 por mês[^]*a partir de hoje/);
  a.clicar("plTrocaOk"); igual(a, "S.plano", "solidario"); igual(a, "semAcesso()", false); igual(a, "S.cancel", false);
});
test("Cancelamento · no teste grátis, o pote para quando o teste acaba", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1), "S.testeAte = Date.now() + 7 * 86400000");
  a.clicar("cancelOk"); a.rodar("salvar()"); igual(a, "semAcesso()", false);
  a = vaiPara(ap, meioDia(2026, 12, 9)); igual(a, "semAcesso()", true); treinar(a); igual(a, "pote()", 0);
});

/* ---------- 3 anos de dados simulados: só para teste, fora do app final ---------- */
const abreAnos = (agora, nativo) => { const ap = aparelhoEm(agora); if (nativo) ap.nativo = nativo; return [abrirApp(ap, "?demo=anos"), ap]; };
test("Dados simulados · 3 anos no calendário real, iguais em dois aparelhos", () => {
  const [a] = abreAnos(meioDia(2026, 12, 22)), [b] = abreAnos(meioDia(2026, 12, 22), { dev: true });
  igual(a, "DATA_CENARIO", "22/12/2026"); igual(a, "calFixo()", false); igual(a, "S.cadastro", "2023-12-18");
  assert.equal(a.rodar("JSON.stringify(S)"), b.rodar("JSON.stringify(S)"));
  assert.ok(a.rodar("S.novos.length") > 700); igual(a, "S.novos.some(n => n.dia >= DATA_TREINO_ISO)", false);
  igual(a, "[...new Set(S.novos.map(n => n.dia.slice(0, 4)))].join()", "2023,2024,2025,2026");
  igual(a, "[0, 1, 2].every(n => evolPeriodosAlim('anual', 'calorias')[n].valores[0] > 1000)", true);
  igual(a, "Object.keys(S.cargas).every(id => FICHAS.academia.exs.some(x => x.id === id) || !!daBase(id))", true);
});
test("Dados simulados · valores, semanas e sequência seguem as regras do app", () => {
  const [a] = abreAnos(meioDia(2026, 12, 22));
  igual(a, "semHist().length", 157); igual(a, "semHist().every(w => Object.values(w.k).every(([m, f]) => f <= m) && w.n <= w.m)", true);
  const meses = JSON.parse(a.rodar("JSON.stringify(S.novos.reduce((M, n) => (M[mesDe(n)] = (M[mesDe(n)] || 0) + (n.centavos || 0), M), {}))"));
  assert.equal(Object.keys(meses).length, 37); assert.ok(Object.values(meses).every(c => c <= 1000));
  /* os lançamentos do mês batem com a conta que o app faria */
  igual(a, "novosComLancamento().every((n, i) => n.centavos === parcelaEmCentavos(i + 1))", true);
  igual(a, "S.semHist.some(w => w.e === 'pausa') && S.semHist.some(w => w.e === 'prot') && S.semHist.some(w => w.n < w.m && !w.e)", true);
});
test("Dados simulados · ficam numa chave própria, seguem os dias e recomeçam", () => {
  let [a, ap] = abreAnos(meioDia(2026, 12, 22));
  a.rodar('registraTreino("Teste", "run", S.ong); salvar()');
  assert.deepEqual([...ap.armazenamento.keys()].filter(k => /movimento-v2/.test(k)), ["pote-movimento-v2-demo-anos"]);
  ap.agora = meioDia(2026, 12, 28); a = abrirApp(ap, "?demo=anos");
  igual(a, "S.novos.at(-1).nome", "Teste"); igual(a, "semHist().length", 158); igual(a, "S.novos.length > 700", true);
  a.clicar("simZera"); a.clicar("simZeraOk"); igual(a, "S.novos.some(n => n.nome === 'Teste')", false); igual(a, "S.calDia", "2026-12-28");
  igual(abrirApp(ap), "S.novos.length", 0);
});
test("Dados simulados · o app final não abre este modo", () => {
  const [a] = abreAnos(meioDia(2026, 12, 22), { abas: true });   // celular sem a marca de desenvolvimento
  igual(a, "typeof POTE_SIM", "undefined"); igual(a, "modoDemo", ""); igual(a, "KEY", "pote-movimento-v2"); igual(a, "S.novos.length", 0);
  igual(abrirApp(aparelhoEm(meioDia(2026, 12, 22))), "typeof POTE_SIM", "undefined");
});

/* ---------- gráficos de evolução com muitos treinos ---------- */
const nPontos = a => (texto(a).match(/data-a="pt"/g) || []).length;
test("Evolução · mostra os últimos 12 treinos e, em Tudo, a média de cada mês", () => {
  const [a] = abreAnos(meioDia(2026, 12, 22));
  a.rodar("S.tela = 'progresso'; S.sub.progresso = 'rec'; S.cdK = 'academia'; desenhar(true)");
  assert.equal(nPontos(a), 12); assert.match(texto(a), /Últimos 12/);
  a.clicar("pt", { i: "0" }); a.clicar("grafTudo", { v: "1", e: "" });
  assert.equal(nPontos(a), 37); assert.match(texto(a), />dez\/23</); assert.match(texto(a), />dez\/26</); assert.match(texto(a), /média do mês/); igual(a, "S.ptG", null);
  a.clicar("pt", { i: "1" }); assert.match(texto(a), /<b>jan\/24: /);
  a.clicar("cdK", { v: "corrida" }); assert.match(texto(a), /média do mês/); assert.doesNotMatch(texto(a), /NaN|undefined/);
  a.clicar("grafTudo", { v: "", e: "" }); assert.equal(nPontos(a), 12);
});
test("Evolução · com poucos treinos não há escolha de período; entre 13 e 40, Tudo mostra cada um", () => {
  const [a] = contaEm(meioDia(2026, 12, 22));
  const poe = n => a.rodar(`T.grafTudo = false; S.novos = Array.from({ length: ${n} }, (_, i) => { const dia = isoMais("2026-12-21", i - ${n}); return { dia, data: dataCurta(dia), nome: "A", tipo: "gym", ong: S.ong, vol: 1000 + i, centavos: 0 }; }); S.tela = 'progresso'; S.sub.progresso = 'rec'; S.cdK = 'academia'; desenhar(true)`);
  poe(12); assert.equal(nPontos(a), 12); assert.doesNotMatch(texto(a), /data-a="grafTudo"/);
  poe(30); assert.equal(nPontos(a), 12); a.clicar("grafTudo", { v: "1", e: "" }); assert.equal(nPontos(a), 30);
  poe(60); a.clicar("grafTudo", { v: "1", e: "" }); assert.match(texto(a), /média da semana/); assert.ok(nPontos(a) <= 10);
});
test("Evolução · histórico do exercício tem o ano nas datas antigas e lista de 20 em 20", () => {
  const [a] = abreAnos(meioDia(2026, 12, 22));
  a.rodar("S.wk = null; T.histE = 0; T.grafTudo = false");
  const h = () => a.rodar("histHtml(FICHAS.academia.exs[0])");
  assert.equal((h().match(/<circle/g) || []).length, 12); assert.equal((h().match(/<tr><td>/g) || []).length, 20); assert.match(h(), /data-a="tabMais"/);
  a.rodar("T.grafTudo = true; T.tabN = 999");
  assert.equal((h().match(/<circle/g) || []).length, 37); assert.match(h(), /Melhor de cada mês/); assert.match(h(), /<td>18.dez.2023<\/td>/); assert.doesNotMatch(h(), /tabMais/);
});

test("Evolução · rótulos do gráfico não dependem de transform do CSS, que o Safari posiciona errado", () => {
  const css = require("./fluxos-harness.cjs").css;
  assert.doesNotMatch(css, /\.evol-graf text\{[^}]*transform/);
  const [, d, f] = novo().rodar("rotuloSemEsticar(158, 0.75)").match(/^matrix\(1 0 0 (\S+) 0 (\S+)\)$/).map(Number);
  assert.equal(154 * d + f, 154);   // o meio do texto fica no lugar
});

/* ---------- GPS, músculos, doação, plano encerrado e cópia ---------- */
function comGps(hoje = meioDia(2026, 12, 22)) {
  const [a0, ap] = contaEm(hoje); void a0;
  const g = { ligado: 0, desligado: 0 };
  ap.navigator = { geolocation: { watchPosition(ok, no) { g.ok = ok; g.no = no; return ++g.ligado; }, clearWatch() { g.desligado++; } } };
  const a = abrirApp(ap);
  a.rodar("S.mods = {}; S.sub.treino = 'corrida'; S.tela = 'treino'; AC.runIni({ pk: 'corrida', nome: 'Corrida leve', l: [] }); AC.runJa()");
  /* anda para o norte: 1 grau de latitude = 111,19 km */
  let lat = -23.58; const anda = (m, s, accuracy = 6) => { a.avancar(s * 1000); lat += m / 111194.93; g.ok({ coords: { latitude: lat, longitude: -46.65, accuracy } }); };
  anda(0, 1);
  return { a, ap, g, anda };
}
const perto = (v, alvo, f) => assert.ok(Math.abs(v - alvo) <= f, `${v} longe de ${alvo}`);
test("GPS · a distância vem das posições, com o tempo de cada km", () => {
  const { a, g, anda } = comGps();
  for (let i = 0; i < 100; i++) anda(24, 8);
  perto(a.rodar("cDist('corrida', tempoRun())"), 2400, 6);
  const sp = JSON.parse(a.rodar("JSON.stringify(S.run.gps.sp)")); assert.equal(sp.length, 2); sp.forEach(x => perto(x, 333, 12));
  igual(a, "cConta('corrida', tempoRun(), cDist('corrida', tempoRun()))", true);
  a.clicar("runFim"); a.clicar("runOk"); assert.equal(g.desligado, 1);
  const n = JSON.parse(a.rodar("JSON.stringify(S.novos.at(-1))")); perto(n.m, 2400, 6); assert.equal(n.gps, true); assert.ok(n.rota.length < 60);
  assert.match(texto(a), /data-mapa="hfim"[^]*Km 1[^]*Km 2/);
  a.rodar("dlg.open = false; S.tela = 'progresso'; S.sub.progresso = 'hist'; desenhar(true)");
  a.clicar("histAb", { v: a.rodar("(h => h.data + '-' + h.o)(historico()[0])") });
  assert.match(texto(a), /Distância medida pelo GPS\.[^]*Ver no mapa/);
});
test("GPS · parado, sem precisão ou em salto não soma distância; o tempo sozinho também não", () => {
  const { a, anda } = comGps();
  for (let i = 0; i < 20; i++) anda(i % 2 ? 3 : -3, 5);
  igual(a, "S.run.gps.m", 0);
  anda(200, 60, 80); igual(a, "S.run.gps.m", 0);
  anda(900, 5); igual(a, "S.run.gps.m", 0);
  a.avancar(1800000); igual(a, "cDist('corrida', tempoRun())", 0); igual(a, "cConta('corrida', tempoRun(), 0)", false);
});
test("GPS · andar durante a pausa não conta, e o trajeto abre outro trecho", () => {
  const { a, anda } = comGps();
  for (let i = 0; i < 10; i++) anda(20, 6);
  a.clicar("runPausa"); for (let i = 0; i < 10; i++) anda(20, 6);
  a.clicar("runVolta"); for (let i = 0; i < 10; i++) anda(20, 6);
  perto(a.rodar("S.run.gps.m"), 380, 3); igual(a, "S.run.gps.tr.length", 2);
});
test("GPS · localização negada avisa, desliga e deixa tentar de novo", () => {
  const { a, g } = comGps(); g.no({ code: 1 });
  assert.match(a.rodar("corrida()"), /Localização bloqueada[^]*data-a="gpsTenta"/); assert.equal(g.ligado, 1);
  a.clicar("gpsTenta"); assert.equal(g.ligado, 2);
});
test("GPS · a rota compacta volta igual, com vários trechos", () => {
  const a = novo();
  const L = JSON.parse(a.rodar("JSON.stringify(rotaTrechos(rotaTexto([[[-23.58, -46.65], [-23.581, -46.652], [-23.579, -46.655]], [[0.00001, -0.00001], [10, 179.99999]]])))"));
  assert.deepEqual(L, [[[-23.58, -46.65], [-23.581, -46.652], [-23.579, -46.655]], [[0.00001, -0.00001], [10, 179.99999]]]);
});
test("GPS · a conta de exemplo segue simulada, e só os dados simulados têm Simular percurso", () => {
  const e = abrirApp({ ...aparelhoEm(meioDia(2026, 12, 22)), navigator: {} }, "?demo=exemplo");
  e.rodar("S.sub.treino = 'corrida'; AC.runIni({ pk: 'corrida', nome: 'X', l: [] })"); igual(e, "!!S.run.gps", false);
  assert.doesNotMatch(comGps().a.rodar("corrida()"), /gpsSimula|runVel/);
});
test("Evolução · volume dividido entre superiores e inferiores, somando o total do treino", () => {
  const [a] = abreAnos(meioDia(2026, 12, 22));
  a.rodar("S.tela = 'progresso'; S.sub.progresso = 'semana'; T.evolMedida = 'vol'; S.cdK = 'academia'; T.evolPeriodo = 'mensal'; desenhar(true)");
  assert.match(texto(a), /Partes do corpo[^]*Superiores[^]*Inferiores/); assert.match(texto(a), /Superiores [\d.]+ kg, Inferiores [\d.]+ kg/);
  igual(a, "evolSessoes('academia').every(x => x.vg.reduce((p, q) => p + q, 0) === x.vol)", true);
  igual(a, "['supreto', 'agacha', 'prancha'].map(regiaoDe).join()", "0,1,2");
});
test("Pote · o Perfil mostra o pote do mês e o total desde o começo", () => {
  const [a] = abreAnos(meioDia(2026, 12, 22));
  igual(a, "Math.round(poteTotal() * 100) === S.novos.reduce((t, n) => t + (n.centavos || 0), 0)", true);
  a.rodar("S.tela = 'perfil'; desenhar(true)"); assert.match(texto(a), /class="din"><b>R\$ [\d.]+<\/b><span>gerados<[^]*Seu pote<\/span><span class="v2">R\$\s\d+,\d\d/);
});
test("Plano encerrado · sem progressão, foto do prato, treino novo ou proteção; registrar continua", () => {
  const [a] = contaEm(meioDia(2026, 12, 22));
  a.rodar("S.plano = 'solidario'; S.testeAte = 0; S.cancel = true; S.cancelAte = '2026-12-01'; S.pratoDia = null");
  igual(a, "semAcesso()", true); igual(a, "temPro()", false); igual(a, "pratoRestam()", 0); igual(a, "limiteDeFichas()", true); igual(a, "protPlano()", 0); igual(a, "proxValor()", 0);
  a.rodar("S.tela = 'calorias'; desenhar(true)"); assert.match(texto(a), /foto do prato e a leitura de rótulo fazem parte dos planos[^]*data-a="reativar"/);
  const n = a.rodar("S.novos.length"); a.rodar("registraTreino('X', 'gym', S.ong)"); igual(a, "S.novos.length", n + 1);
  a.rodar("S.cancel = false; S.cancelAte = null"); igual(a, "temPro()", true); igual(a, "pratoRestam()", 3);
});
test("Cópia · a nuvem recebe só dados criptografados, e outro aparelho recupera com o código", async () => {
  const { default: srv } = await import("../servidor-nuvem/src/index.js"), { bancoTeste } = await import("../servidor-nuvem/banco-teste.mjs");
  const env = { DB: bancoTeste(), ORIGENS: "http://127.0.0.1:8766" }, enviados = [];
  const rede = (u, o) => { enviados.push(o.body); return srv.fetch(new Request(u, { ...o, signal: undefined, headers: { ...o.headers, Origin: "http://127.0.0.1:8766" } }), env); };
  const [, ap] = contaEm(meioDia(2026, 12, 22)); ap.fetch = rede; const a = abrirApp(ap);
  a.rodar("registraTreino('Treino secreto', 'gym', S.ong)"); await a.rodar("AC.nuvemLiga()");
  const cod = a.rodar("codigoTx(nuvemLe().codigo)"); assert.match(cod, /^POTE(-[0-9A-Z]{4}){6}$/);
  assert.ok(enviados.every(x => !x.includes("secreto") && !x.includes(a.rodar("nuvemLe().codigo"))));
  const apB = aparelhoEm(meioDia(2026, 12, 22)); apB.fetch = rede; const b = abrirApp(apB);
  b.no("#copia-cod").value = cod.toLowerCase(); await b.rodar("AC.nuvemLer()"); assert.match(b.no("#dlg").innerHTML, /Usar esta cópia/);
  b.clicar("copiaUsa"); igual(b, "S.novos.at(-1).nome", "Treino secreto"); igual(b, "S.ob", true);
  /* B grava; A, que partiu da versão antiga, não apaga a cópia de B */
  assert.equal(await b.rodar("nuvemEnvia()"), true); assert.equal(await a.rodar("nuvemEnvia()"), false); igual(a, "nuvemLe().st", "conflito");
  await a.rodar("AC.nuvemForcaOk()"); igual(a, "nuvemLe().st", "ok");
  await a.rodar("AC.nuvemDesligaOk()"); igual(a, "nuvemLe()", null); assert.equal(env.DB.db.prepare("SELECT count(*) n FROM copias").get().n, 0);
});
test("Cópia · arquivo estranho ou de dados simulados é recusado", () => {
  const [a] = contaEm(meioDia(2026, 12, 22));
  assert.match(a.rodar("copiaErro({ a: 1 })"), /não é uma cópia/); assert.match(a.rodar("copiaErro({ ...S, simDia: '2026-12-22' })"), /simulados/); igual(a, "copiaErro(S)", "");
});

/* ---------- corrida, caminhada e bicicleta sem ficha ---------- */
test("Corrida simples · a aba tem só o tipo, Iniciar e as últimas, sem treino para montar", () => {
  const a = novo();
  for (const k of ["corrida", "bike"]) {
    a.rodar(`S.tela = "treino"; S.sub.treino = "${k}"; desenhar()`);
    assert.match(texto(a), /data-a="livreIni"/);
    assert.doesNotMatch(texto(a), /Novo treino|Explorar|Descrever um exercício|Meus treinos|etapas/);
  }
  a.clicar("livreIni", { v: "bike" });
  igual(a, "S.run.k + S.run.nome + S.run.lista.length", "bikeBicicleta0");
  assert.doesNotMatch(texto(a), /Etapas do treino/);
});
test("Corrida simples · a caminhada começa no tipo escolhido", () => {
  let a = novo("S.tela = 'treino'; S.sub.treino = 'corrida'");
  a.clicar("tipoRun", { v: "caminhada" });
  a.clicar("livreIni", { v: "caminhada" });
  igual(a, "S.run.pk", "caminhada");
});
test("Corrida simples · fichas antigas ficam guardadas, fora da tela e do limite do Básico", () => {
  const a = novo("S.plano = 'basico'");
  a.rodar("trGarante(); for (let i = 0; i < 4; i++) S.treinos.push({ id: 'x' + i, pk: 'corrida', nome: 'Meu ' + i, l: persPadrao('corrida') })");
  igual(a, "limiteDeFichas()", false);
  igual(a, "S.treinos.filter(t => t.pk === 'corrida').length > 4", true);
  for (const [f, d] of [["expAdd", { v: "r-bike-0" }], ["tNovo", { v: "corrida" }], ["tNovoZero", { v: "bike" }], ["expOpen", { v: "corrida" }]]) assert.doesNotThrow(() => a.clicar(f, d), f);
  igual(a, "S.tela", "treino");
  assert.match(texto(a), /data-a="livreIni"/);
});
test("Corrida simples · a semana deixa escolher corrida ou caminhada em cada dia", () => {
  const a = novo();
  agenda(a, { 5: ["corrida", "bike"] });
  a.clicar("semOpen");
  const op = a.rodar("semTrOp(5, 'corrida')");
  assert.match(op, /Corrida[^]*Caminhada/);
  assert.doesNotMatch(op, /Criar treino|recomendados/);
  igual(a, "semTrSel(5, 'bike', semRascunho())", "");
  a.clicar("semEscolhe", { i: "5", k: "corrida", v: "livre-caminhada" });
  a.clicar("semSalva");
  igual(a, "trDoDia('corrida', 5).pk", "caminhada");
});

/* ---------- o trajeto segue as ruas ---------- */
const RUA_TESTE = `const mt = (x, y) => [-23.5 + y / 111320, -46.6 + x / (111320 * Math.cos(23.5 * Math.PI / 180))];
  const xy = p => [(p[1] + 46.6) * 111320 * Math.cos(23.5 * Math.PI / 180), (p[0] + 23.5) * 111320];
  const reta = (a, b, bal = 0) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 10); return Array.from({ length: n }, (_, i) => mt(a[0] + (b[0] - a[0]) * i / n + bal * Math.sin(i), a[1] + (b[1] - a[1]) * i / n + bal * Math.cos(i * 1.3))); };
  const quadra = [{ p: [mt(-50, 0), mt(400, 0)] }, { p: [mt(300, -50), mt(300, 400)] }, { p: [mt(150, -50), mt(150, 400)] }];`;
const naProva = (a, js) => JSON.parse(a.rodar(`(() => { ${RUA_TESTE} return JSON.stringify((() => { ${js} })()); })()`));
test("Ruas · perto da rua, a linha fica em cima dela e vira na esquina", () => {
  const L = naProva(novo(), "return encaixaRuas([reta([0, 9], [291, 9], 4).concat(reta([291, 9], [291, 300], 4))], quadra)[0].map(xy);");
  assert.ok(L.length > 10);
  assert.ok(L.every(([x, y]) => Math.abs(y) < 1 || Math.abs(x - 300) < 1), JSON.stringify(L.filter(([x, y]) => Math.abs(y) >= 1 && Math.abs(x - 300) >= 1)));
  assert.ok(L.some(([x, y]) => Math.hypot(x - 300, y) < 2), "passa pela esquina");
});
test("Ruas · longe das ruas, como num parque, fica o que o GPS desenhou", () => {
  const L = naProva(novo(), "return encaixaRuas([reta([600, 200], [900, 260], 3)], quadra)[0].map(xy);");
  assert.ok(L.every(([x, y]) => Math.abs(y - (200 + (x - 600) * .2)) < 6));
  const c = naProva(novo(), "return encaixaRuas([reta([-40, 120], [130, 120]).concat(reta([130, 120], [180, 120]), reta([180, 120], [280, 120]))], quadra)[0].map(xy);");
  assert.ok(c.every(([, y]) => Math.abs(y - 120) < 6), "só atravessar uma rua não puxa a linha para ela");
});
test("Ruas · sai da rua para o parque e volta sem perder pontos, e sem ruas nada muda", () => {
  const L = naProva(novo(), "return encaixaRuas([reta([0, 6], [200, 6]).concat(reta([200, 6], [230, -200]), reta([230, -200], [500, -200]))], quadra)[0].map(xy);");
  assert.ok(L.some(([x, y]) => x < 150 && Math.abs(y) < 1));
  assert.ok(L.some(([x, y]) => x > 400 && Math.abs(y + 200) < 2));
  assert.equal(naProva(novo(), "const t = [reta([0, 0], [100, 0])]; return encaixaRuas(t, []) === t;"), true);
});
test("Ruas · natação não segue rua, e a rota guardada continua a do GPS", () => {
  const a = novo();
  a.rodar("mapaHtml('hx', [[[-23.5,-46.6],[-23.501,-46.6],[-23.502,-46.6]]], 'natacao')");
  igual(a, "mapaSolto.has('hx')", true);
  a.rodar("mapaHtml('hx', [[[-23.5,-46.6],[-23.501,-46.6],[-23.502,-46.6]]], 'corrida')");
  igual(a, "mapaSolto.has('hx')", false);
});
test("Corrida simples · quem fechou o app no editor ou no Explorar antigo volta na tela nova", () => {
  for (const [tela, campo] of [["pers", "persK"], ["explorar", "expK"]]) {
    let a = novo("S.sub.treino = 'bike'");
    a.rodar(`S.tela = "${tela}"; S.${campo} = "bike"; S.edId = "t-bike"; salvar()`);
    a = a.recarregar();
    igual(a, "S.tela", "treino");
    assert.match(texto(a), /data-a="livreIni"/);
    a = novo();
    a.rodar(`S.tela = "${tela}"; S.${campo} = "academia"; S.edId = "t-academia"; salvar()`);
    a = a.recarregar();
    igual(a, "S.tela", tela);
  }
  let a = novo(); a.rodar('S.tela = "novo"; S.novoK = "academia"; salvar()'); a = a.recarregar(); igual(a, "S.tela", "treino");
});

test("Fluidez · o domingo guardado é igual ao calculado, em qualquer dia de três anos", () => {
  const a = novo();
  igual(a, `(() => { let d = "2023-12-18", ruins = 0; for (let i = 0; i < 1200; i++) { const c = isoMais(d, 6 - diaSem(d)); if (domDe(d) !== c || domDe(d) !== c) ruins++; d = isoMais(d, 1); } return ruins; })()`, 0);
});
test("Fluidez · página escondida do app não monta mapa nem redesenha quando outra aba grava", () => {
  const fonte = require("./fluxos-harness.cjs").fonte;
  assert.match(fonte, /async function mapaAcerta\(\) \{\s+if \(window\.poteInativo \|\| mapaNao\) return;/);
  assert.match(fonte, /addEventListener\("storage", e => \{ if \(e\.key !== KEY \|\| window\.poteInativo\) return;/);
});

test("Regras visuais · tokens só com Fibonacci, três tamanhos de texto e um raio para cartões e botões", () => {
  const css = require("./fluxos-harness.cjs").css.replace(/\/\*[\s\S]*?\*\//g, "");
  const fib = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55];
  for (const [, v] of css.matchAll(/--e\d+:(\d+)px/g)) assert.ok(fib.includes(+v), v);
  for (const [, v] of css.matchAll(/(?<![\w-])(?:margin|padding|gap)[a-z-]*:([^;}]+)/g)) for (const [, n] of v.matchAll(/(?<![\w.])-?(\d+)px/g)) assert.ok(fib.includes(+n), v);
  assert.deepEqual([...new Set([...css.matchAll(/--t-[a-z]+:([\d.]+)rem/g)].map(x => x[1]))], ["1", "1.3125", "2.125"]);
  assert.deepEqual([...new Set([...css.matchAll(/--r-(?:fino|medio|grande|pilula):(\d+)px/g)].map(x => x[1]))], ["21"]);
});
test("Cores do tema claro · letra com leitura, forma visível e tons tirados do cálculo", () => {
  const css = require("./fluxos-harness.cjs").css, { equivalente, contraste } = require("../docs/cores-equivalentes.cjs");
  const hex = n => css.match(new RegExp(`--${n}:(#[0-9A-F]{6})`))[1], claro = css.slice(css.indexOf("/* ---- tokens de design"), css.indexOf(":root[data-tema=escuro]{")), cor = n => { const v = claro.match(new RegExp(`--${n}:(?:var\\(--([\\w-]+)\\)|(#[0-9A-F]{6}))`)); return v[2] || hex(v[1]); };
  assert.equal(cor("acao"), equivalente(hex("laranja-400")).cor); assert.equal(cor("dado-f"), equivalente(hex("amarelo-400")).cor);
  for (const [letra, atras] of [["txacao", "acao"], ["txdado", "dado-f"], ["pote", "fundo"], ["txt2", "fundo"]]) assert.ok(contraste(cor(letra), cor(atras)) >= 4.5, `${letra} em ${atras}`);
  for (const [forma, atras] of [["foco", "sup"], ["foco", "fundo"], ["foco", "suave"], ["dado", "sup"], ["dado", "fundo"], ["dado-c", "fundo"]]) assert.ok(contraste(cor(forma), cor(atras)) >= 3, `${forma} em ${atras}`);
  /* nada de cartão preto no claro, e a aba escolhida é laranja como no escuro */
  assert.doesNotMatch(css, /\.noite/); assert.match(css, /:root:not\(\[data-tema=escuro\]\) nav button\[aria-current\]\{color:var\(--foco\)\}/); assert.equal(cor("foco"), hex("laranja-600"));
  /* só o fundo muda de um tema para o outro: texto de progresso é amarelo e o dia feito não vira disco amarelo */
  assert.equal(cor("dado"), hex("amarelo-600")); assert.doesNotMatch(css, /--ok-f\b|--dado-l|:root:not\(\[data-tema=escuro\]\) \.rdias/);
});
test("Excluir conta · o botão do Perfil exclui segurando, toque curto só explica e teclado passa por confirmação", () => {
  const a = novo();
  a.clicar("ir", { v: "perfil" }); assert.doesNotMatch(texto(a), /data-a="excluir"/); a.clicar("psAbre", { v: "config" });
  assert.match(texto(a), /class="btn er segura longo" data-a="excluir" data-ok="excluiOk" data-ms="1800"[\s\S]*Segure para excluir conta e dados/);
  assert.match(texto(a), /Se você assina, a cobrança continua até você cancelar na loja/);
  a.rodar("globalThis.__n = 0; globalThis.__abrir = 0; AC.excluiOk = () => { __n++; }; const __a = abrir; abrir = (...x) => { __abrir++; return __a(...x); }; AC.excluir({}, { detail: 1 })");
  assert.deepEqual(JSON.parse(a.rodar("JSON.stringify([__n, __abrir])")), [0, 0], "toque curto não exclui nem abre janela");
  a.rodar("AC.excluir({}, { detail: 0 })");
  assert.equal(a.rodar("__n"), 0, "teclado ainda confirma na janela");
  assert.match(modal(a), /data-a="excluiOk">Excluir tudo</);
});
test("Início · quem já treinou vê três cartões de relance; quem não treinou vê o que falta para começar", () => {
  const a = novo();
  a.clicar("ir", { v: "inicio" });
  assert.match(texto(a), /Para começar|class="hj"/);
  assert.doesNotMatch(texto(a), /class="rel3"/);
  a.rodar("S.novos.push({ data: '14/11', nome: 'Teste', tipo: 'gym' }); desenhar(true)");
  assert.equal((texto(a).match(/class="an"/g) || []).length, 3);
  assert.doesNotMatch(texto(a), /prontos para começar/);
  a.clicar("relSem");
  assert.equal(a.rodar("S.sub.progresso"), "semana");
});

test("Datas · como se fala: hoje, ontem, dia da semana e, depois, a data", () => {
  const a = novo();
  igual(a, 'diaHumano(DATA_TREINO_ISO)', "Hoje"); igual(a, 'diaHumano(isoMais(DATA_TREINO_ISO, -1))', "Ontem");
  assert.match(a.rodar('diaHumano(isoMais(DATA_TREINO_ISO, -3))'), /^[A-Zç][a-zç]+(-feira)?$|^Sábado$/);
  assert.match(a.rodar('diaHumano(isoMais(DATA_TREINO_ISO, -20))'), /, \d+º? de [a-zç]+$/);
  igual(a, 'dataLonga(DATA_TREINO_ISO.slice(0, 4) + "-02-01")', "1º de fevereiro"); igual(a, 'dataLonga("2019-02-03")', "3 de fevereiro de 2019");
});

test("Página · nada de código solto, política de conteúdo ligada e versões em dia", () => {
  const { html, fonte } = require("./fluxos-harness.cjs"), csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.doesNotMatch(html, /<script(?![^>]*src=)|<[^>]+\son[a-z]+=/i);
  assert.doesNotMatch(fonte, /<[a-z][^>`]*\son(click|load|error|input|change)=/i);
  assert.doesNotMatch(csp.match(/script-src[^;]+/)[0], /'unsafe-|\*/);
  /* servidor publicado precisa estar na política, senão o navegador bloqueia */
  for (const [, u] of fonte.matchAll(/const (?:NUVEM|PRATO)_URL = "([^"]+)"/g)) assert.ok(csp.includes(new URL(u).origin), u);
  const r = require("node:child_process").spawnSync(process.execPath, [require("node:path").join(__dirname, "versao.mjs"), "--confere"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
});

/* ---------- o que os testadores acharam em 24/12 ---------- */
const cadastroEm = (quando, q) => { const [, ap] = contaEm(quando); const a = abrirApp({ ...ap, agora: quando });
  a.rodar(`S.q = Object.assign(novoQ("ob"), {g:2,r:1,x:{}}, {ong:"patas",plano:"pro",i:7,disp:[0,2,4]}, ${q || "{}"}); S.ob = false; S.contaExemplo = false; S.testeAte = null; montaSemana(S.q)`); return a; };
test("Testadores · cadastro na quinta não deixa dia escolhido livre e só pede o que cabe até domingo", () => {
  const a = cadastroEm(meioDia(2026, 12, 24));
  igual(a, "HOJE_D", 3);
  igual(a, "[0,2,4].every(d => S.q.semana[d].length === 1)", true);
  render(a, "diasTela(S.q)", /Esta semana:<\/b> 1 treino até domingo\. Depois, 3 por semana/);
  a.rodar("concluirQ(); desenhar(true)");
  igual(a, "metaSemAtual()", 1); igual(a, "metaSem()", 3); igual(a, "ativsK().length", 2);
  a.rodar("S.tela = 'inicio'; desenhar(true)");
  assert.doesNotMatch(a.rodar("hojeCard()"), /qualquer dia/); assert.match(a.rodar("hojeCard()"), /Ainda cabe 1 treino nesta semana\. Só contam os dias combinados/);
});
test("Testadores · sem dia combinado até domingo, a meta começa na segunda", () => {
  const a = cadastroEm(meioDia(2026, 12, 24), "{disp:[0,2]}");
  render(a, "diasTela(S.q)", /sem dia combinado até domingo\. A meta de 3 começa na segunda/);
  a.rodar("concluirQ(); desenhar(true)");
  igual(a, "metaSemAtual()", 0); igual(a, "seq()", 0); igual(a, "ativsK().length", 2);
  assert.doesNotMatch(a.rodar("alMotivo()") || "", /Semana cumprida/);
  for (const t of ["inicio", "treino", "progresso", "perfil"]) { a.rodar(`S.tela = "${t}"; desenhar(true)`); assert.doesNotMatch(texto(a), /undefined|NaN|0 de 0/, t); }
});
test("Testadores · teste que acaba no mês seguinte: datas, valor e cancelamento batem", () => {
  const a = cadastroEm(meioDia(2026, 12, 24));
  const duvidas = a.rodar("plDuvidas()").match(/separa cerca de (R\$ \d+,\d\d)/)[1];
  a.rodar("concluirQ(); S.tela = 'perfil'; T.ps = 'impacto'; desenhar(true)");
  const t = texto(a);
  assert.match(t, /a doação começa em janeiro/); assert.match(t, /Soma final em 31 de janeiro/); assert.doesNotMatch(t, /27 de dezembro/);
  assert.ok(t.includes(`cerca de <b class="din">${duvidas}</b>`), duvidas);
  a.rodar("AC.cancelOk(); desenhar(true)");
  assert.match(texto(a), /Renovação cancelada\.<\/b> O pote não vai encher/); assert.doesNotMatch(texto(a), /Depois do teste, cada treino|Soma final em/);
});
test("Detalhes · o aviso da série sem peso fica junto dela e some ao digitar", () => {
  const a = novo("S.cargas = {}; S.salvos = []; S.novos = [];");
  a.rodar("trGarante(); AC.tComeca({ v: trsDe('academia')[0].id }); S.wk.ser[0][0].kg = ''; desenhar(true)");
  a.clicar("registrar", { e: "0", i: "0" });
  assert.match(texto(a), /data-i="0" aria-pressed="false"[^]*?<\/div><p class="erro" id="sererr" role="alert">Digite o peso em kg/);
  assert.match(texto(a), /id="k0-0"[^>]*aria-invalid="true" aria-describedby="sererr"/);
  a.preencher({ e: "0", i: "0", k: "kg" }, "20"); a.rodar("desenhar()");
  assert.doesNotMatch(texto(a), /sererr/);
});
test("Detalhes · alarme na janela dos dias do treino, com desfazer, e silenciar só com alarme", () => {
  const a = novo("S.semAl = {}; S.semTr = {}; S.semana = {0:['academia','corrida'],1:[],2:['corrida','academia'],3:[],4:[],5:[],6:[]}; S.disp = [0,2,4]; trGarante();");
  a.rodar("S.lemb = {}; AC.semOpen()"); assert.doesNotMatch(texto(a), /Silenciar notificações/); a.clicar("semCancel");
  const id = a.rodar("trsDe('academia')[0].id");
  a.rodar(`S.semTr = {0:{academia:"${id}"},2:{academia:"${id}"}}; trsDe('academia')[0].dias = undefined`);
  a.clicar("tDias", { v: id }); assert.match(a.no("#dlg").innerHTML, /data-a="tdAlarme" aria-checked="false"/);
  a.clicar("tdAlarme"); a.preencher({ f: "tdh" }, "06:30"); a.clicar("tdTog", { v: "4" }); a.clicar("tdSalva");
  for (const d of [0, 2, 4]) igual(a, `alDe(${d}, "academia")`, "06:30");
  igual(a, "S.semana[2].join()", "academia,corrida");
  a.rodar("AC.semOpen()"); assert.match(texto(a), /Silenciar notificações por 7 dias/); a.clicar("semCancel");
  a.clicar("desfazer");
  igual(a, "nAl(S)", 0); igual(a, "S.semana[2].join()", "corrida,academia"); igual(a, "S.semana[4].length", 0);
  a.rodar("S.semAl = {0:{academia:'07:00'},2:{academia:'19:00'}}"); a.clicar("tDias", { v: id });
  assert.match(a.no("#dlg").innerHTML, /Cada dia tem um horário/); a.clicar("tdTog", { v: "4" }); a.clicar("tdSalva");
  igual(a, "[0,2,4].map(d => alDe(d, 'academia')).join()", "07:00,19:00,07:00");
  a.clicar("tDias", { v: id }); a.clicar("tdAlarme"); a.clicar("tdSalva"); igual(a, "nAl(S)", 0);
});

/* ---------- voltar ao app depois de um tempo ---------- */
const folha = a => a.no("#dlg").open ? a.no("#dlg").innerHTML : "";
const sabado = (h, m = 0) => new Date(2026, 11, 12, h, m).getTime();
/* treino de sábado com todas as séries registradas às 10h50, e o app fechado sem finalizar */
function esquecido(series = "dmSer") {
  const [a, ap] = contaEm(sabado(10));
  a.clicar("tComeca", { v: a.rodar("trsDe('academia')[0].id") }); ap.agora = sabado(10, 50);
  if (series === "dmSer") a.clicar("dmSer"); else if (series) a.rodar("const x = XS()[0], s = S.wk.ser[0][0]; s.kg = '10'; s.reps = '10'; registrar(0, 0, true)");
  a.rodar("salvar()"); return ap;
}
test("Volta · treino esquecido entra no dia em que foi feito, com o tempo até a última série", () => {
  for (const [y, m, d, h] of [[2026, 12, 13, 12], [2026, 12, 15, 12], [2026, 12, 30, 12]]) {
    const a = vaiPara(esquecido(), meioDia(y, m, d, h));
    igual(a, "DATA_CENARIO", "12/12/2026"); assert.match(folha(a), /Treino aberto[^]*sábado, 12 de dezembro[^]*50 min[^]*Finalizar treino/); assert.doesNotMatch(folha(a), /perdido/);
    a.clicar("abertoFim");
    igual(a, "S.novos.length", 1); igual(a, "S.novos[0].dia", "2026-12-12"); igual(a, "S.novos[0].dur", 3000); igual(a, "!!S.novos[0].extra", false); igual(a, "fimAtivo()", true);
    a.clicar("fimSai"); igual(a, "DATA_TREINO_ISO", `${y}-12-${d}`);
    igual(a, "(semHist()[0]?.n ?? semN())", 1); assert.doesNotMatch(folha(a), /sábado/);
  }
});
test("Volta · treino esquecido no teste grátis continua sem valor depois que o teste acaba", () => {
  const [a0, ap] = contaEm(sabado(10), "S.testeAte = Date.now() + 86400000");
  a0.clicar("tComeca", { v: a0.rodar("trsDe('academia')[0].id") }); ap.agora = sabado(10, 50); a0.clicar("dmSer"); a0.rodar("salvar()");
  const a = vaiPara(ap, meioDia(2026, 12, 15)); a.clicar("abertoFim"); igual(a, "S.novos[0].centavos", 0); igual(a, "S.novos[0].teste", true);
});
test("Volta · treino esquecido incompleto vira sessão parcial, e o vazio só pode ser descartado", () => {
  let a = vaiPara(esquecido("uma"), meioDia(2026, 12, 15));
  assert.match(folha(a), /Faltaram \d+ séries[^]*Salvar treino parcial/); assert.doesNotMatch(folha(a), /abertoFim/);
  a.clicar("salvarParcial"); igual(a, "S.novos[0].parcial", true); igual(a, "S.novos[0].dia", "2026-12-12");
  a = vaiPara(esquecido(""), meioDia(2026, 12, 15));
  assert.match(folha(a), /Nenhuma série foi registrada/); assert.doesNotMatch(folha(a), /abertoFim|salvarParcial/);
  a.clicar("descartaOk"); igual(a, "S.wk", null); igual(a, "DATA_CENARIO", "15/12/2026"); igual(a, "S.novos.length", 0);
});
test("Volta · no mesmo dia, o tempo parado não entra na duração e dá para continuar", () => {
  const ap = esquecido("uma"), a = vaiPara(ap, sabado(15));
  assert.equal(folha(a), ""); igual(a, "Math.round(tempoWk() / 60)", 50);
  a.rodar("const s1 = S.wk.ser[0][1]; s1.kg = '10'; s1.reps = '10'; registrar(0, 1, true)"); ap.agora = sabado(15, 10);
  igual(a, "Math.round(tempoWk() / 60)", 60);
});
test("Volta · corrida reaberta horas depois pausa no último momento medido e pergunta", () => {
  for (const [v, seg] of [[undefined, 600], ["soma", 600 + 7200]]) {
    const [a, ap] = contaEm(meioDia(2026, 12, 12), "S.metasAtuais = { g: 0, r: 2 }; S.semana = null");
    a.rodar("AC.runIni({ pk: 'corrida', nome: 'Corrida', l: [] }); S.run.gps = novoGps(); AC.runJa(); runVe()"); ap.agora += 600000; a.rodar("runVe(); salvar()");
    ap.agora += 7200000; const b = vaiPara(ap, ap.agora); b.rodar("runVe() && desenhar()");
    igual(b, "S.run.st", "pausado"); igual(b, "Math.round(tempoRun())", 600); assert.match(folha(b), /Você continuou treinando\?[^]*2 horas sem medir[^]*Não, manter/);
    b.clicar("buraco", v ? { v } : {}); igual(b, "Math.round(tempoRun())", seg); igual(b, "S.run.st", v ? "gravando" : "pausado");
  }
});
test("Volta · aula sem GPS com o celular guardado por 1 h continua contando", () => {
  const [a, ap] = contaEm(meioDia(2026, 12, 12), "S.mods = { danca: 1 }; S.semana = null");
  a.rodar("S.sub.treino = 'danca'; AC.runIni({ pk: 'danca', nome: 'Aula', l: [] }); AC.runJa(); runVe()"); ap.agora += 3600000;
  igual(a, "runVe()", false); igual(a, "S.run.st", "gravando"); igual(a, "Math.round(tempoRun())", 3600);
});
test("Pausa · os dias parados não viram treino perdido nem quebram a sequência", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1));
  treinar(a); a = vaiPara(ap, meioDia(2026, 12, 2)); treinar(a);
  a = vaiPara(ap, meioDia(2026, 12, 7)); igual(a, "seqAnt()", 1); a.rodar("AC.pausaOk({ v: 'aberta' }); salvar()");
  a = vaiPara(ap, meioDia(2026, 12, 11)); a.clicar("retomar"); a.rodar("S.tela = 'inicio'; desenhar(true); salvar()");
  igual(a, "perdas().length", 0); assert.equal(folha(a), "");
  a = vaiPara(ap, meioDia(2026, 12, 12)); igual(a, "perdas().map(p => p.dia).join()", "2026-12-11");
  a = vaiPara(ap, meioDia(2026, 12, 14)); igual(a, "semHist().at(-1).e", "pausa"); igual(a, "seqAnt()", 1); igual(a, "protUsadas()", 0); igual(a, "S.virada?.sem", undefined);
  /* pausar e retomar no mesmo dia não protege a semana */
  a.rodar("AC.pausaOk({ v: 'aberta' }); AC.retomar(); salvar()"); a = vaiPara(ap, meioDia(2026, 12, 21)); igual(a, "semHist().at(-1).e", "prot");
});
test("Virada · a semana sem a meta aparece uma vez, com a proteção ou o recomeço", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1));
  treinar(a); a = vaiPara(ap, meioDia(2026, 12, 2)); treinar(a); a = vaiPara(ap, meioDia(2026, 12, 7)); assert.equal(folha(a), "");
  a = vaiPara(ap, meioDia(2026, 12, 14)); assert.match(folha(a), /Semana protegida[^]*0 de 2 treinos[^]*continua: 2 semanas/);
  a = vaiPara(ap, meioDia(2026, 12, 14)); assert.equal(folha(a), "", "só uma vez");
  a = vaiPara(ap, meioDia(2026, 12, 21)); assert.match(folha(a), /Sequência recomeçou[^]*sequência de 2 semanas acabou/);
});
test("Virada · o mês fechado diz quanto definiu, para qual ONG e quando é a doação", () => {
  let [a, ap] = contaEm(meioDia(2026, 12, 1)); treinar(a); const v = a.rodar("brl(pote())");
  a = vaiPara(ap, meioDia(2026, 12, 28)); assert.match(folha(a), /Dezembro fechou/); assert.ok(folha(a).includes(v)); assert.match(folha(a), /Doação da Pote: 31 de dezembro[^]*O pote de janeiro começa do zero/);
  assert.match(a.rodar("mesesAnteriores()"), /Doação em 31 de dezembro/); assert.doesNotMatch(folha(a), /undefined|NaN/);
});
test("Metas e dias · o cadastro e os dias do mês não aceitam uma meta que não cabe", () => {
  const c = abrirApp(); c.rodar('S.q = Object.assign(novoQ("ob"), { g: 3, r: 0, x: {}, ong: "patas", disp: [1] }); montaSemana(S.q)');
  assert.match(c.rodar("diasTela(S.q)"), /Escolha mais 2 dias\.[^]*qSegura[^>]*disabled/);
  c.rodar("S.q.disp = [1, 3]; montaSemana(S.q)"); assert.match(c.rodar("diasTela(S.q)"), /Mudar a meta para 2/); c.clicar("qMetaCabe");
  igual(c, "S.q.g", 2); assert.doesNotMatch(c.rodar("diasTela(S.q)"), /class="erro"|qSegura[^>]*disabled/);
  const [a] = contaEm(meioDia(2026, 12, 1), "S.metasAtuais.g = 4; S.prox.g = 4; S.diasFixos = false; S.dispMes = '11/2026'");
  assert.match(texto(a), /Dias do mês/); a.rodar("T.mes.disp = []"); a.clicar("mesDisp", { v: 0 }); a.clicar("mesDisp", { v: 2 });
  assert.match(texto(a), /2 dias para uma meta de 4/); a.clicar("mesOk"); igual(a, "S.dispMes", "11/2026");
  a.clicar("mesMetaCabe"); assert.match(texto(a), /Meta deste mês: Academia, 2 por semana/); a.clicar("mesOk");
  igual(a, "S.dispMes", "12/2026"); igual(a, "metasAtuais().g", 2); igual(a, "S.prox.g", 2); igual(a, "S.disp.join()", "0,2"); igual(a, "lacunasSemana(S).length", 0);
});
test("Primeiro treino · em dia fora dos combinados, o app avisa e deixa incluir hoje", () => {
  const [a] = contaEm(meioDia(2026, 12, 12), "S.semana = { 0: ['academia'], 1: [], 2: ['academia'], 3: [], 4: [], 5: [], 6: [] }; S.disp = [0, 2]; S.entrada = { dias: 2, cabe: cabeNaEntrada(semPlano(), 2) }");
  igual(a, "metaSemAtual()", 0); a.clicar("tComeca", { v: a.rodar("trsDe('academia')[0].id") });
  assert.match(texto(a), /Treino extra: entra no histórico[^]*Incluir hoje nos meus dias/); assert.doesNotMatch(texto(a), /Para contar:/);
  a.clicar("finalizar"); assert.doesNotMatch(folha(a), /contar na semana/); a.clicar("fechar");
  a.clicar("hojeInclui", { v: "academia" }); assert.match(texto(a), /Para contar:/); igual(a, "metaSemAtual()", 1); assert.match(a.rodar("$('#toast').textContent"), /A meta desta semana agora é 1 treino$/); igual(a, "S.disp.join()", "0,2,5");
  a.clicar("dmSer"); a.avancar(60 * 60000); a.clicar("finalizar"); igual(a, "!!S.novos[0].extra", false); igual(a, "semN()", 1);
  igual(a, "podeIncluirHoje('corrida')", false);
});
test("Primeiro treino · natação em dia fora dos combinados: o aviso só aparece no treino, e incluir hoje faz contar", () => {
  const [a] = contaEm(meioDia(2026, 12, 12), "S.mods = { natacao: 1 }; S.metasAtuais.x = { natacao: 1 }; S.semana = { 0: ['natacao'], 1: [], 2: ['academia'], 3: [], 4: [], 5: [], 6: [] }; S.disp = [0, 2]; S.entrada = { dias: 2, cabe: cabeNaEntrada(semPlano(), 2) }; S.treinos.push({ id: 'nat', pk: 'natacao', nome: 'Nado', l: persPadrao('natacao') })");
  a.clicar("ir", { v: "treino" }); a.clicar("sub", { k: "treino", v: "natacao" }); assert.doesNotMatch(texto(a), /Incluir hoje|treino extra/);
  a.clicar("tComeca", { v: a.rodar("trsDe('natacao')[0].id") }); igual(a, "S.run.vale", false); assert.match(texto(a), /Incluir hoje nos meus dias/);
  a.clicar("hojeInclui", { v: "natacao" }); igual(a, "S.run.vale + '/' + S.run.extra", "true/false"); assert.doesNotMatch(texto(a), /Incluir hoje/);
});
test("Treinos prontos · toda ficha do app chega ao tempo mínimo para contar", () => {
  const a = novo(); igual(a, "JSON.stringify(Object.keys(FICHAS).flatMap(k => [persPadrao(k), ...recsDe(k).map(t => t.l)].map(l => minEx(exsDaLista(k, l)))).filter(m => m < PISO_FICHA / 60))", "[]");
  igual(a, "recsDe('pilates').every(t => exsDaLista('pilates', t.l).length === 5)", true);
});
test("App nativo · excluir a conta tira os avisos e o widget do celular", async () => {
  const [a] = contaEm(meioDia(2026, 12, 12)); a.rodar("var env = []; window.poteNativo = { lembretes: true, widget: true }; window.ReactNativeWebView = { postMessage: t => env.push(JSON.parse(t)) }");
  await a.rodar("AC.excluiOk()"); const m = JSON.parse(a.rodar("JSON.stringify(env)"));
  assert.deepEqual(m.filter(x => x.tipo === "lembretes").at(-1), { tipo: "lembretes", lista: [], pedir: false }); assert.deepEqual(m.filter(x => x.tipo === "widget").at(-1), { tipo: "widget", quadros: [] });
});
test("App nativo · no Android, a cópia dos dados sai pelo app e abre de novo no Já uso o Pote", async () => {
  const [a] = contaEm(meioDia(2026, 12, 12)); treinar(a);
  a.rodar("var env = []; window.File = File = class { constructor(p, n) { this.name = n; } }; window.poteNativo = { arquivo: true }; window.ReactNativeWebView = { postMessage: t => env.push(JSON.parse(t)) }");
  await a.rodar("exportaDados()"); const m = JSON.parse(a.rodar("JSON.stringify(env.filter(x => x.tipo === 'arquivo'))"));
  assert.equal(m.length, 1); const o = JSON.parse(m[0].texto); assert.equal(o.copiaTecnica.novos.length, 1);
  const b = abrirApp(aparelhoEm(meioDia(2026, 12, 12))); b.rodar(`var veio = ${JSON.stringify(m[0].texto)}`); assert.equal(b.rodar("copiaErro(JSON.parse(veio).copiaTecnica)") || "", "");
  a.rodar("poteArquivo(true)"); assert.equal(folha(a), ""); a.rodar("poteArquivo(false)"); assert.match(folha(a), /Não deu para exportar/);
  a.rodar("window.poteNativo = {}"); await a.rodar("exportaDados()"); assert.match(folha(a), /Atualize o app/);
});
/* ---------- treino por link e acompanhamento do personal ---------- */
const comLink = async () => {
  const a = novo("S.personal = 'sou'"), ID = "globalThis.TA.id";
  a.clicar("alunoTreino"); assert.match(modal(a), /Treino de quê\?[^]*Academia[^]*Natação/); a.clicar("alunoNovo", { v: "academia" });
  igual(a, "S.tela", "pers"); assert.match(texto(a), /Treino de aluno/);
  a.rodar("globalThis.TA = edTr(); TA.nome = 'Peito <b>A</b>'; S.exProp = { academia: [{ id: 'u-1', nome: 'Rosca do Zé', reg: 'carga' }] }; TA.l = [{ id: 'supreto', n: 3 }, { id: 'u-1', n: 2 }, { id: 'prancha', n: 2 }].map(i => itNormK('academia', i)); TA.l[0].ser.forEach(q => { q.kg = '40'; }); TA.l[0].nota = 'Banco <i>4</i>'; TA.l[0].bi = true; TA.l[1].ser[0].tp = 'a'");
  return { a, ID, url: await a.rodar("linkDoTreino(TA)") };
};
test("Personal · monta o treino do aluno sem mexer na própria semana e envia por link", async () => {
  const { a } = await comLink(), semana = a.rodar("JSON.stringify(semPlano())"), env = [];
  a.clicar("persBack"); igual(a, "S.tela", "treino"); assert.match(modal(a), /Treino salvo[^]*data-a="tEnvia"/);
  igual(a, "trsDe('academia').some(t => t.aluno)", false); igual(a, "trsAluno('academia').length", 1); assert.equal(a.rodar("JSON.stringify(semPlano())"), semana);
  assert.match(a.rodar("treinosAba('academia')"), /Para alunos \(1\)[^]*Peito &lt;b&gt;A/); igual(a, "nProprios()", 1);
  a.rodar("window.poteNativo = { convida: true }; globalThis.MSG = []; window.ReactNativeWebView = { postMessage: m => MSG.push(JSON.parse(m)) }");
  await a.rodar("AC.tEnvia({ v: TA.id })"); const m = a.rodar("MSG.filter(x => x.tipo === 'convidar').map(x => x.texto).join('|')");
  assert.match(m, /https:\/\/dids-fl\.github\.io\/app\/prototipo-pote-em-movimento\/#treino=1\.[01]\.[\w-]+\.fim$/);
  /* o aluno cola a mensagem inteira */
  const b = novo("S.personal = 'com'"); assert.equal(await b.rodar(`linkUsa(${JSON.stringify(m)})`), "");
  assert.match(modal(b), /Treino recebido[^]*Peito &lt;b&gt;A&lt;\/b&gt;[^]*3 × 10 · 40 kg[^]*Banco &lt;i&gt;4[^]*Rosca do Zé/); assert.doesNotMatch(modal(b), /<i>4/);
  const antes = b.rodar("S.treinos.length"); b.clicar("recAdd"); igual(b, "S.treinos.length", antes + 1);
  const t = JSON.parse(b.rodar("JSON.stringify(S.treinos.at(-1))")); assert.equal(t.l.length, 3); assert.equal(t.l[0].ser[0].kg, "40"); assert.equal(t.l[0].bi, true); assert.equal(t.l[1].ser[0].tp, "a"); assert.match(t.l[1].id, /^u-/); assert.ok(t.l[2].ser[0].t); assert.equal(t.aluno, undefined);
  igual(b, "exPor('academia', S.treinos.at(-1).l[1].id).nome", "Rosca do Zé"); igual(b, "personalAtalho()", "");
  assert.match(modal(b), /Em quais dias/); assert.match(b.rodar("treinosAba('academia')"), /Peito &lt;b&gt;A/);
  await b.rodar(`linkUsa(${JSON.stringify(m)})`); b.clicar("recAdd"); igual(b, "S.treinos.at(-1).nome", "Peito <b>A</b> (2)"); igual(b, "S.exProp.academia.length", 1);
});
test("Personal · link cortado, de outro site ou montado para enganar não entra", async () => {
  const { url } = await comLink(), b = novo();
  for (const x of ["", "https://exemplo.com", url.slice(0, -10), url.replace("treino=1", "treino=2"), "#treino=1.0.QUJD.fim", "#aluno=POTE-123"]) assert.notEqual(await b.rodar(`linkUsa(${JSON.stringify(x)})`), "", x);
  igual(b, "$('#dlg').open", false);
  const le = o => JSON.parse(b.rodar(`JSON.stringify(treinoDoLink(${JSON.stringify(o)}))`)), s = [{ kg: "<b>", r: "0" }];
  for (const o of [null, {}, { v: 1, k: "corrida", l: [] }, { v: 1, k: "academia", l: [] }, { v: 1, k: "constructor", l: [{ i: "supreto", s }] }, { v: 1, k: "academia", l: [{ i: "constructor", s }, { i: "__proto__", s }, 3, { i: "supreto", s: [] }] }]) assert.equal(le(o), null);
  const r = le({ v: 1, k: "academia", n: "x".repeat(99), l: [{ i: "supreto", d: 1e9, n: "y".repeat(999), s: Array(99).fill({ kg: "<b>", r: "5000", tp: "x" }) }, { i: "nada", s }] });
  assert.equal(r.nome.length, 40); assert.equal(r.fora, 1); assert.deepEqual([r.l[0].desc, r.l[0].nota.length, r.l[0].ser.length, r.l[0].ser[0]], [60, 300, 20, { kg: "", r: "10", r2: "" }]);
  /* texto enorme escondido num link curto */
  const { gzipSync } = require("node:zlib"), bomba = gzipSync(Buffer.alloc(5e6, 32)).toString("base64url"); assert.equal(await b.rodar(`leLinkTreino("1.1.${bomba}.fim")`), null);
});
test("Personal · no Básico, o treino recebido segue o limite de treinos próprios", async () => {
  const { url } = await comLink(), b = novo("S.plano = 'basico'; for (let i = 0; i < 3; i++) S.treinos.push({ id: 'm' + i, pk: 'academia', nome: 'M' + i, l: persPadrao('academia') })");
  await b.rodar(`linkUsa(${JSON.stringify(url)})`); const n = b.rodar("S.treinos.length"); b.clicar("recAdd"); igual(b, "S.treinos.length", n); assert.match(modal(b), /Limite do plano Básico/);
});
test("Personal · etapas de natação também vão por link", async () => {
  const a = novo(), url = await a.rodar("linkDoTreino({ pk: 'natacao', nome: 'Nado', l: persPadrao('natacao') })"), b = novo();
  assert.equal(await b.rodar(`linkUsa(${JSON.stringify(url)})`), ""); assert.match(modal(b), /Crawl em tiros[^]*4 × 50/); b.clicar("recAdd");
  igual(b, "JSON.stringify(S.treinos.at(-1).l.map(({ faixa, ...e }) => e))", a.rodar("JSON.stringify(persPadrao('natacao'))"));
});
test("Personal · o aluno autoriza, o personal vê treinos e cargas, e parar apaga do servidor", async () => {
  const { default: srv } = await import("../servidor-nuvem/src/index.js"), { bancoTeste } = await import("../servidor-nuvem/banco-teste.mjs");
  const env = { DB: bancoTeste(), ORIGENS: "http://127.0.0.1:8766" }, enviados = [];
  const rede = (u, o) => { enviados.push(o.body); return srv.fetch(new Request(u, { ...o, signal: undefined, headers: { ...o.headers, Origin: "http://127.0.0.1:8766" } }), env); };
  const [, ap] = contaEm(meioDia(2026, 12, 22)); ap.fetch = rede; const a = abrirApp(ap), linhas = () => env.DB.db.prepare("SELECT count(*) n FROM acompanha").get().n;
  a.rodar("S.nome = 'Bia <b>Souza</b>'; S.personal = 'com'; S.corpo = { peso: 61, nasc: '01/01/1990' }; S.saude = { lim: ['joelho'], em: '01/12/2026' }; registraTreino('Treino secreto', 'gym', S.ong, false, { dur: 3000, nser: 12, rota: 'ROTA' }); S.cargas = { supreto: [['01/12', DIA_ANO - 21, 40, 10, 400], ['22/12', DIA_ANO, 45, 8, 360]] }");
  a.rodar("S.tela = 'perfil'; T.ps = 'personal'; desenhar(true)"); assert.match(texto(a), /Autorizar meu personal/);
  a.clicar("acompPede"); assert.match(modal(a), /O que fica só com você[^]*Peso, saúde/); assert.equal(linhas(), 0, "nada sai antes do sim");
  await a.rodar("AC.acompOk()"); assert.equal(linhas(), 1);
  const res = a.rodar("JSON.stringify(acompResumo())"); assert.doesNotMatch(res, /Souza|ROTA|joelho|1990|61|centavos|ong/); assert.match(res, /Bia/);
  const link = a.rodar("location.origin = 'http://127.0.0.1:8766', acompLink()"), cod = a.rodar("acompLe().codigo"), dono = a.rodar("acompLe().dono");
  assert.ok(enviados.every(x => !x.includes("secreto") && !x.includes(cod))); assert.ok(!link.includes(dono), "o link não dá o poder de trocar nem apagar");
  assert.doesNotMatch(a.rodar("JSON.stringify(estadoCopia()) + JSON.stringify(dadosLegiveis())"), new RegExp(`${cod}|${dono}`), "o código não vai na cópia nem na exportação");
  assert.match(await a.rodar(`linkUsa(${JSON.stringify(link)})`), /é o seu/);
  const apB = aparelhoEm(meioDia(2026, 12, 22)); apB.fetch = rede; apB.armazenamento.set(a.rodar("KEY"), ap.armazenamento.get(a.rodar("KEY"))); const b = abrirApp(apB); b.rodar("ler(); S.personal = 'sou'; S.novos = []; S.cargas = {}");
  assert.equal(await b.rodar(`linkUsa(${JSON.stringify("Oi! " + link)})`), ""); assert.match(modal(b), /<b>Bia<\/b> autorizou/);
  await b.rodar("AC.alunoOk()"); assert.match(texto(b), /Bia[^]*<b>1<\/b><small>treinos? em 7 dias[^]*45 kg × 8[^]*\+5 kg desde[^]*Treino secreto[^]*50 min · 12 séries/);
  /* treino novo chega sozinho; sem novidade, nada é enviado */
  a.rodar("registraTreino('Treino novo', 'gym', S.ong, false, { dur: 1800 }); salvar()"); a.avancar(21000); await a.rodar("acompIndo"); await b.rodar("alunoBusca(alunosLe()[0].codigo)"); assert.match(texto(b), /Treino novo/);
  const n = enviados.length; a.rodar("salvar()"); a.avancar(21000); await a.rodar("acompIndo"); assert.equal(enviados.length, n);
  a.clicar("acompPara"); await a.rodar("AC.acompParaOk()"); assert.equal(linhas(), 0); igual(a, "acompLe()", null);
  await b.rodar("alunoBusca(alunosLe()[0].codigo)"); assert.match(texto(b), /parou de compartilhar/); b.clicar("alunoTiraOk"); igual(b, "alunosLe().length", 0);
  /* excluir a conta também apaga o resumo */
  await a.rodar("AC.acompOk()"); assert.equal(linhas(), 1); await a.rodar("AC.excluiOk()"); assert.equal(linhas(), 0); igual(a, "acompLe()", null);
});
test("Personal · sem servidor publicado, o app diz e não cria link", () => {
  const a = novo("S.personal = 'com'; S.tela = 'perfil'; T.ps = 'personal'; desenhar(true)"); assert.match(texto(a), /Falta publicar o servidor/); assert.doesNotMatch(texto(a), /acompPede/);
  a.clicar("persTipo", { v: "sou" }); assert.match(texto(a), /Meus alunos[^]*Montar treino para um aluno/); a.clicar("persTipo", { v: "so" }); assert.doesNotMatch(texto(a), /Meus alunos|Acompanhamento/);
});
test("Personal · o link aberto antes do cadastro espera a conta ficar pronta", async () => {
  const { url } = await comLink(), a = abrirApp(); a.rodar(`location.hash = ${JSON.stringify(url.slice(url.indexOf("#")))}; linkGuarda(); desenhar(true)`); igual(a, "!!localStorage.getItem(LINK_KEY)", true); igual(a, "$('#dlg').open", false);
  const b = novo(); b.rodar(`location.hash = ${JSON.stringify(url.slice(url.indexOf("#")))}; linkGuarda(); S.tela = 'treino'; desenhar(true)`); await new Promise(ok => setTimeout(ok, 50)); assert.match(modal(b), /Treino recebido/); igual(b, "localStorage.getItem(LINK_KEY)", null);
});
/* ---------- troca pelo mesmo músculo, próxima carga, nota e comida mais rápida ---------- */
const treina = (a, kg = "60", r = ["10", "10", "10"], plano = "") => a.rodar(`S.treinos.find(t => t.id === 't-academia').l = [{ id: 'supreto', desc: 90, nota: '', faixa: false, ser: ${JSON.stringify(r)}.map(() => ({ kg: '${plano}', r: '10', r2: '' })) }, { id: 'legpress', n: 3 }];
  S.ultimasSeries = { supreto: ${JSON.stringify(r)}.map(q => [${kg}, +q]) }; S.plano = 'pro'; S.sub.treino = 'academia'; AC.iniciar(S.treinos.find(t => t.id === 't-academia')); desenhar()`);
test("Treino · trocar mostra primeiro o mesmo músculo, com a máquina da pessoa em cima", () => {
  const a = novo(); treina(a);
  const minha = a.rodar("BASE.lista.filter(b => b.grupo === 'pe' && b.equip === 'mq' && b.tipo === 'M' && !b.variacao && !REC_FORA.test(norm(b.nome))).at(-1).id");
  a.rodar(`ACAD.list = [{ id: 1, nome: "Máquina", exercicios: [${JSON.stringify(minha)}] }]`);
  a.clicar("exTroca", { e: "0" });
  const m = modal(a), ids = [...new Set([...m.split("Outros exercícios")[0].matchAll(/data-a="exPick" data-v="([^"]+)"/g)].map(x => x[1]))];
  assert.match(m, /Mesmo músculo: peito[^]*na sua academia[^]*Outros exercícios/);
  assert.equal(a.rodar(`exCanon("${ids[0]}")`), a.rodar(`exCanon("${minha}")`)); assert.equal(ids.length, 8);
  for (const id of ids) igual(a, `exBase("${id}").grupo`, "pe");
  assert.ok(!ids.includes("supreto")); assert.ok(!m.split("Outros exercícios")[1].includes(`data-v="${ids[0]}"`), "sem repetir embaixo");
  a.rodar("AC.fechar && fechaE()"); a.clicar("exAdd"); assert.doesNotMatch(modal(a), /Mesmo músculo/, "ao adicionar, a lista é a geral");
  assert.doesNotMatch(a.rodar("T.exPick = { modo: 'troca', e: 0 }; exPickLista('agachamento')"), /Mesmo músculo/, "quem digita procura em todos");
});
test("Treino · bateu a meta em todas as séries: sugere a próxima carga, preenche e dá para desfazer", () => {
  const a = novo(); treina(a);
  assert.match(texto(a), /data-a="cargaSobe" data-e="0"[^]*Subir para 62,5 kg[^]*class="s p2 motivo">Você fez 3 × 10 com 60 kg</);
  assert.doesNotMatch(texto(a), /data-a="hist" data-e/); a.clicar("exMenu", { e: "0" }); assert.match(modal(a), /data-a="hist" data-e="0"[^]*Evolução/); a.clicar("hist", { e: "0" }); assert.match(modal(a), /Evolução: /); a.clicar("fechar");
  a.rodar("S.ultimasSeries.supreto = [[60, 12], [60, 11], [60, 10]]; desenhar()"); assert.match(texto(a), /Você fez 12, 11 e 10 com 60 kg/);
  a.rodar("S.ultimasSeries.supreto = [[60, 10], [60, 10], [60, 10]]; desenhar()");
  a.rodar("S.wk.ser[0][0].ok = true"); a.clicar("cargaSobe", { e: "0" });
  igual(a, "S.wk.ser[0].map(q => q.kg).join()", "60,62,5,62,5"); assert.doesNotMatch(texto(a), /cargaSobe/);
  a.clicar("desfazer"); igual(a, "S.wk.ser[0].map(q => q.kg).join()", "60,60,60"); assert.match(texto(a), /cargaSobe/);
  a.clicar("exPassoOk", { e: "0", v: "5" }); assert.match(texto(a), /Subir para 65 kg/);
  a.clicar("exPassoOk", { e: "0", v: "999" }); igual(a, "S.passos.supreto", 5);
});
test("Treino · a rotina que já tinha carga passa a abrir com a nova, e o Desfazer devolve", () => {
  const a = novo(), rotina = "S.treinos.find(t => t.id === 't-academia').l[0].ser.map(q => q.kg).join()"; treina(a, "60", ["10", "10", "10"], "60");
  a.clicar("cargaSobe", { e: "0" }); igual(a, rotina, "62,5,62,5,62,5"); a.clicar("desfazer"); igual(a, rotina, "60,60,60");
});
test("Treino · sem sugestão quando faltou repetição, série, carga ou plano", () => {
  const tem = (r, extra = "", kg = "60") => { const a = novo(); treina(a, kg, r); a.rodar(extra + "; desenhar()"); return /cargaSobe/.test(texto(a)); };
  assert.equal(tem(["10", "10", "10"]), true);
  assert.equal(tem(["10", "10", "9"]), false); assert.equal(tem(["10", "10", "10"], "S.ultimasSeries.supreto[2] = null"), false);
  assert.equal(tem(["10", "10", "10"], "S.ultimasSeries.supreto.pop()"), false); assert.equal(tem(["10", "10", "10"], "S.ultimasSeries.supreto[0][0] = 50"), false);
  assert.equal(tem(["10", "10", "10"], "S.plano = 'basico'"), false); assert.equal(tem(["10", "10", "10"], "", "0"), false);
  assert.equal(tem(["10", "10", "10"], "S.wk.lista[0].faixa = true; S.wk.lista[0].ser.forEach(q => q.r2 = '12')"), false, "na faixa, vale o topo");
  assert.equal(tem(["10", "10", "10"], "S.ultimasSeries.supreto.unshift([30, 10])"), true, "aquecimento não atrapalha");
});
test("Treino · no aparelho que ajuda, evoluir é baixar a ajuda", () => {
  const a = novo(), id = a.rodar("(BASE.lista.find(b => b.registro === 'assist') || {}).id"); assert.ok(id);
  a.rodar(`S.plano = 'pro'; S.ultimasSeries = { "${id}": [[30, 10]] }; S.sub.treino = 'academia'; AC.iniciar({ pk: 'academia', id: 'x', nome: 'T', l: [{ id: "${id}", desc: 90, nota: '', faixa: false, ser: [{ kg: '', r: '10', r2: '' }] }] }); desenhar()`);
  assert.match(texto(a), /Baixar a ajuda para \d/);
});
test("Treino · a nota fica na rotina na hora, sem salvar mudanças, e volta com o exercício trocado", () => {
  const a = novo(); treina(a);
  const nota = (e, t) => { a.clicar("exNota", { e }); a.rodar(`dlg.querySelector('#exnota-t').value = ${JSON.stringify(t)}`); a.clicar("exNotaOk", { e }); };
  nota("0", "Banco <b>3</b>"); igual(a, "S.treinos.find(t => t.id === 't-academia').l[0].nota", "Banco <b>3</b>"); igual(a, "!!S.wk.mudou", false);
  assert.match(texto(a), /Banco &lt;b&gt;3/);
  a.clicar("exTroca", { e: "0" }); a.clicar("exPick", { v: "supretoha" }); nota("0", "Halter de 20");
  igual(a, "S.treinos.find(t => t.id === 't-academia').l[0].nota", "Banco <b>3</b>");
  a.clicar("exTroca", { e: "0" }); a.clicar("exPick", { v: "supreto" }); assert.match(texto(a), /Banco &lt;b&gt;3/);
  a.clicar("exTroca", { e: "0" }); a.clicar("exPick", { v: "supretoha" }); assert.match(texto(a), /Halter de 20/);
  nota("0", ""); igual(a, "'supretoha' in S.notas", false); assert.doesNotMatch(texto(a), /class="exnota"/);
});
test("Calorias · repetir traz a última refeição igual, só na refeição vazia, e dá para desfazer", () => {
  const a = novo("S.tela = 'calorias'; const O = isoMais(diaLocal(), -1); pratoGuardar({ id: 'o1', ref: 'almoco', dia: O, origem: 'avulso', itens: [calItemAvulso(ALIMENTOS[0]), calItemAvulso(ALIMENTOS[1])] }); pratoGuardar({ id: 'o2', ref: 'almoco', dia: O, itens: [calItemAvulso(ALIMENTOS[2])] }); desenhar(true)");
  assert.match(texto(a), /data-a="refRepete" data-v="almoco">Repetir de ontem/); assert.doesNotMatch(texto(a), /refRepete" data-v="jantar"/);
  assert.match(texto(a), /Almoço<small>Ontem: [^<]+<\/small>[^]*<\/details><button class="refrep" data-a="refRepete" data-v="almoco" aria-label="Repetir almoço de ontem">Repetir</);
  a.clicar("refRepete", { v: "almoco" }); igual(a, "pratoKcal(calItens())", 128 + 76 + 159); assert.doesNotMatch(texto(a), /refRepete" data-v="almoco"/);
  a.clicar("refRepete", { v: "almoco" }); igual(a, "calRegs().length", 2);
  igual(a, "calRegs().some(r => r.id === 'o1')", false); igual(a, "calRegs(isoMais(diaLocal(), -1)).length", 2);
  a.clicar("desfazer"); igual(a, "calItens().length", 0); assert.match(texto(a), /refRepete" data-v="almoco"/);
  a.clicar("refRepete", { v: "ceia" }); igual(a, "calItens().length", 0);
});
test("Calorias · favorito vai para o topo, registra com a porção guardada e sai quando a pessoa tira", () => {
  const a = novo("S.tela = 'calorias'; desenhar(true)"), i = a.rodar("ALIMENTOS.findIndex(x => x[0] === 'Pão de queijo')");
  a.clicar("calAvulso", { v: String(i) }); assert.match(modal(a), /Guardar nos favoritos/); a.clicar("calFavTroca");
  assert.match(modal(a), /Tirar dos favoritos/); assert.match(texto(a), /class="calal"><li data-n="pao de queijo"[^>]*><span><b><svg class="favst"[^]*?Favorito: <\/span>Pão de queijo<\/b><small>40 g/);
  assert.equal(texto(a).split('data-n="pao de queijo"').length, 2, "aparece uma vez só");
  a.clicar("calAvulso", { v: "0", rec: "1", fav: "1" }); a.clicar("calAvulsoRef", { v: "0", rec: "1", ref: "cafe" });
  igual(a, "calItens()[0].nome + gDe(calItens()[0])", "Pão de queijo40"); assert.match(texto(a), /class="refcomida"><svg class="favst"[^]*?Pão de queijo/, "a estrela também marca o favorito na refeição");
  a.clicar("calAvulso", { v: "0", fav: "1" }); a.clicar("calFavTroca"); igual(a, "S.calFav.length", 0);
  assert.doesNotMatch(texto(a), /favst/); a.clicar("calAvulso", { v: "5", fav: "1" });
});
test("Calorias · mais alimentos: a lista curta esconde o resto e a busca acha por outro nome", () => {
  const a = novo("S.tela = 'calorias'; desenhar(true)");
  igual(a, "ALIMENTOS.length > 130", true); igual(a, "new Set(ALIMENTOS.map(x => semAcento(x[0]))).size === ALIMENTOS.length", true);
  igual(a, "ALIMENTOS.filter(([, m, g, k, c, p, f]) => ![g, k, c, p, f].every(Number.isFinite) || g <= 0 || !m.includes('(' + g) || c + p + f > g * 1.03).map(x => x[0]).join()", "");
  igual(a, "calCatalogo().filter(calCasa).length", 12);
  for (const [q, n] of [["aipim", "Mandioca cozida"], ["mexerica", "Tangerina"], ["frango pastel", ""], ["porco lombo", "Lombo de porco assado"], ["kibe", "Quibe assado"]]) assert.equal(a.rodar(`T.calBusca = ${JSON.stringify(q)}; calCatalogo().filter(calCasa).map(x => x.nome)[0] || ""`), n);
});
test("Semana de entrada · com uma atividade, a meta cheia se explica pelos dias que faltam", () => {
  const [a] = contaEm(meioDia(2026, 12, 15), "S.metasAtuais.g = 3; S.semana = { 0: [], 1: ['academia'], 2: ['academia'], 3: [], 4: ['academia'], 5: [], 6: [] }; S.disp = [1, 2, 4]; S.entrada = { dias: 6, cabe: cabeNaEntrada(semPlano(), 6) }");
  igual(a, "metaSemAtual()", 3); assert.match(a.rodar("notaEntrada()"), /meta cheia, de 3 treinos, porque todos cabem nos dias que faltam/);
});

test("Funcional · buscar flexão abre a simples, sem carga, e não a com medicine ball", () => {
  const a = novo();
  assert.equal(a.rodar("movLinhas('funcional', exsDaAtiv('funcional').filter(buscaEx('flexão')), 'flexão')[0].id"), "flexao");
  assert.equal(a.rodar("movLinhas('funcional', exsDaAtiv('funcional').filter(buscaEx('flexão medicine')), 'flexão medicine')[0].id"), "flexao-com-medicine-ball-medicine-ball");
});
test("Calistenia e Cross training: escolher, montar, treinar e contar na semana", () => {
  const a = novo("S.mods = { calistenia: 2, crosstraining: 2 }; S.semana = null");
  igual(a, "MODS.length + 2", 9);
  assert.ok(a.rodar("ATIV_KS().every(k => persNome(k) && ativCurto(k) && CAL_MET[tipoDe(k)])"), "toda atividade tem nome e gasto");
  assert.ok(a.rodar("MODS.every(m => MAPA[m.k](3, 1, 0).includes('<svg'))"), "toda atividade tem o seu desenho");
  /* todo exercício e toda etapa dos treinos prontos existe na base, sem repetir na lista de escolher */
  igual(a, "['academia','funcional','pilates','calistenia'].flatMap(k => recsDe(k).flatMap(r => r.l.filter(i => !exPor(k, i.id)).map(i => k + ':' + i.id))).join()", "");
  for (const k of ["academia", "funcional", "pilates", "calistenia"]) igual(a, "(l => l.length - new Set(l).size)(exsDaAtiv('" + k + "').map(e => e.id))", 0);
  assert.ok(a.rodar("exsDaAtiv('calistenia').length") > 70); assert.ok(a.rodar("exsDaAtiv('academia').some(e => e.id === 'flexao')"));
  /* três formatos, todos com tempo para contar; o nome vai sempre inteiro e sem jargão de marca */
  assert.equal(a.rodar("recsDe('crosstraining').map(r => r.nome).join()"), "Voltas em 12 minutos,Um exercício por minuto,Série por tempo,Corrida com estações");
  assert.equal(a.rodar("recsDe('crosstraining')[2].l.map(etNorm).filter(e => e.nome === 'Corrida').length"), 4);
  assert.equal(a.rodar("etTot(recsDe('crosstraining')[2].l)"), "13 min + 1700 m", "as repetições não entram na soma de metros");
  assert.equal(a.rodar("ativNome('crosstraining')"), "Cross training");
  /* 19 min não conta; 20 min conta */
  a.rodar("S.sub.treino = 'crosstraining'; AC.runIni({ pk: 'crosstraining', nome: 'Cross training', l: recsDe('crosstraining')[0].l }); AC.runJa()");
  igual(a, "!!S.run.gps", false); igual(a, "cConta('crosstraining', 1199, 0)", false); igual(a, "cConta('crosstraining', 1200, 0)", true);
  assert.ok(a.rodar("regrasContagem()").includes("Cross training: 20 min ou mais de treino"));
  assert.ok(a.rodar("regrasContagem()").startsWith("Academia, Calistenia, Pilates e Funcional"));
});
test("Cross training: a etapa em repetições é editada, repete a corrida e passa pelo link do personal", async () => {
  const a = novo("S.mods = { crosstraining: 2 }; S.semana = null");
  a.rodar("S.treinos = [{ id: 't-crosstraining', pk: 'crosstraining', nome: 'Cross training', l: copia(persPadrao('crosstraining')) }]");
  a.rodar("AC.persOpen({ v: S.treinos[0].id })");
  const n = a.rodar("persLista().length"); a.rodar("T.padd = {}; desenhar(true)");
  assert.ok(a.rodar("pLista()").includes('data-v="Corrida"'), "a corrida continua disponível"); a.rodar("AC.pAdd({ v: 'Corrida' })"); igual(a, "persLista().length", n + 1);
  const volta = a.rodar("JSON.stringify(treinoDoLink(treinoParaLink(S.treinos[0])).l.filter(e => e.reg === 'reps').map(e => [e.nome, e.ser[0].r]))");
  assert.equal(volta, '[["Wall ball","20"]]');
});
test("Atividade guardada com uma chave antiga segue como Cross training", () => {
  const a = novo(), velho = { mods: { chaveantiga: 2, bike: 1, ginastica: 1 }, semTr: { "2027-01-01": { chaveantiga: "t1" } }, novos: [{ tipo: "chaveantiga" }], treinos: [{ id: "t1", pk: "chaveantiga", nome: "Meu treino", l: [] }], run: { pk: "chaveantiga", tipo: "chaveantiga" } };
  const n = JSON.parse(a.rodar(`JSON.stringify(atualizaAtiv(${JSON.stringify(velho)}))`));
  assert.deepEqual(n.mods, { crosstraining: 2, bike: 1, ginastica: 1 }); assert.deepEqual(n.semTr["2027-01-01"], { crosstraining: "t1" });
  assert.deepEqual([n.novos[0].tipo, n.treinos[0].pk, n.treinos[0].nome, n.run.pk, n.run.tipo], ["crosstraining", "crosstraining", "Meu treino", "crosstraining", "crosstraining"]);
  igual(a, "atualizaAtiv({ mods: { bike: 1 } }).mods.bike", 1);
});
test("Todo exercício da base tem como fazer próprio, em três passos curtos", () => {
  const a = novo();
  igual(a, "POTE_EX.lista.filter(e => e.passos?.length !== 3).map(e => e.id).join()", "");
  igual(a, "POTE_EX.lista.flatMap(e => e.passos).filter(p => p.length > 110 || /[—–<>]/.test(p) || !p.endsWith('.')).join()", "");
  igual(a, "new Set(POTE_EX.lista.map(e => e.passos.join())).size === POTE_EX.lista.length", true);
  igual(a, "daBase('hack').passos.length", 4);
  igual(a, "new Set(POTE_EX.lista.map(e => norm(exName(e.id)))).size === POTE_EX.lista.length", true);
  igual(a, "POTE_EX.lista.every(e => daBase(e.id).passos.filter(p => p.includes('Pare se')).length === 1)", true);
});
test("A busca acha o exercício pelos outros nomes e pelos aparelhos de pilates", () => {
  const a = novo(), acha = (k, q) => a.rodar(`(S.persK = ${JSON.stringify(k)}, exsDaAtiv(S.persK).filter(e => norm(e.nome + " " + e.grupo + " " + (e.sin || "")).includes(norm(${JSON.stringify(q)}))).map(e => e.id).join())`);
  assert.ok(acha("academia", "bench press").split(",").includes("supretoha"));
  assert.ok(acha("academia", "deadlift").split(",").includes("terra"));
  assert.ok(acha("calistenia", "front lever").includes("front-lever"));
  assert.ok(acha("pilates", "reformer").split(",").length >= 14);
  assert.ok(acha("funcional", "sandbag").split(",").length >= 5);
  const et = q => a.rodar("etBase('crosstraining').filter(e => norm(e.nome + ' ' + e.sin).includes(norm('" + q + "'))).map(e => e.ex).join()");
  assert.ok(et("híbrido").split(",").length >= 10); assert.ok(et("cross training").includes("burpee-com-salto-em-distancia"));
});
test("Exercícios novos entram nos avisos de dor", () => {
  const a = novo("S.saude = { ...(S.saude || {}), lim: ['ombro', 'joelho', 'lombar'] }");
  const r = id => a.rodar(`riscosDe("academia", { id: BASE.lista.find(e => e.nome === ${JSON.stringify(id)}).id }).join()`);
  assert.ok(r("Muscle-up nas Argolas").includes("ombro")); assert.ok(r("Back Lever").includes("ombro"));
  assert.ok(r("Agachamento Camarão").includes("joelho")); assert.ok(r("Terra com Halteres").includes("lombar"));
});
test("O catálogo de exercícios (docs) está em dia com a base", () => {
  require("node:child_process").execFileSync(process.execPath, ["catalogo.mjs", "--confere"], { cwd: __dirname });
});

test("Base · exercício perigoso leva o triângulo e o motivo, e o app nunca recomenda", () => {
  const a = novo(), R = (c, ...x) => a.rodar(c, ...x);
  assert.ok(R("BASE.lista.filter(e => e.perigo).length") >= 80); assert.ok(R("BASE.lista.length") >= 6300);
  assert.ok(R("BASE.lista.some(e => e.nome === 'Supino Guilhotina' && e.perigo) && BASE.lista.some(e => e.nome === 'Desenvolvimento Bradford' && e.perigo)"), "os dois voltaram para a base, com aviso");
  assert.equal(R("BASE.lista.filter(e => e.perigo && !/^[A-ZÁÉÍÓÚ].{8,70}\\.$/.test(e.perigo)).length"), 0, "motivo curto, em uma frase");
  /* treinos prontos, treino base e o feito com as máquinas (todas cadastradas) */
  assert.equal(R("JSON.stringify(Object.keys(FICHAS).flatMap(k => expOps(k).flatMap(r => r.l.map(it => it.id))).filter(perigoDe))"), "[]");
  R("ACAD.list = POTE_EQ.lista.map(e => ({ id: e.id, exercicios: e.exercicios }))");
  assert.equal(R("JSON.stringify(expOps('academia').flatMap(r => r.l.map(it => it.id)).filter(perigoDe))"), "[]");
  assert.equal(R("BASE.lista.filter(e => podeRecomendar('academia', e) && e.perigo).length"), 0);
  /* troca por dor: em cada lesão e atividade, a troca nunca é perigosa nem de outro tipo */
  R("S.saude = { lim: ['joelho', 'ombro', 'lombar'] }");
  assert.equal(R("Object.keys(FICHAS).flatMap(k => exsDaAtiv(k).filter((_, i) => i % 9 === 0).map(e => altSegura(k, [{ id: e.id }], 0))).filter(id => id && perigoDe(id)).length"), 0);
  assert.equal(R("exsDaAtiv('academia').filter((e, i) => i % 9 === 0 && exBase(e.id)?.tipo === 'M').map(e => altSegura('academia', [{ id: e.id }], 0)).filter(id => id && 'BK'.includes(exBase(id).tipo)).length"), 0, "força não vira alongamento");
  /* na lista fica no fim, com o sinal */
  R("(trGarante(), S.persK = 'calistenia', AC.tNovoZero({ v: 'calistenia' }), T.pq = 'bandeira humana')");
  assert.match(R("pLista()"), /class="perigo" role="img" aria-label="Exercício perigoso"/);
  R("T.pq = ''"); assert.doesNotMatch(R("pLista()"), /class="perigo"/);
  assert.match(R("avisoPerigo('snatch-arranco-barra')"), /Exercício perigoso\.<\/b> Barra pesada/); assert.equal(R("avisoPerigo('supreto') + seloPerigo('supreto')"), "");
});
test("Base · variações têm nome do movimento, vêm depois dos básicos e o app não recomenda", () => {
  const a = novo(), R = c => a.rodar(c);
  assert.ok(R("BASE.lista.filter(e => e.variacao).length") >= 4600); assert.equal(R("new Set(BASE.lista.map(e => e.id)).size === BASE.lista.length"), true);
  assert.equal(R("BASE.lista.filter(e => e.variacao && (!e.variacao.trim() || e.passos.length !== 3 || !e.outros || /[—–]/.test(e.nome))).map(e => e.nome).join()"), "");
  assert.equal(R("BASE.lista.filter(e => e.variacao && Object.keys(FICHAS).some(k => podeRecomendar(k, e))).length"), 0);
  assert.equal(R("(l => { const i = l.findIndex(e => e.variacao); return i > 0 && l.slice(i).every(e => e.variacao || e.perigo); })(daListaBase('academia').map(e => exBase(e.id)))"), true, "básicos primeiro");
  assert.equal(R("exsDaAtiv('academia').filter(e => exBase(e.id)?.variacao).length > 1500"), true, "estão na lista da atividade");
  assert.equal(R("qualTop('empurrar peso deitado no banco', 'ex').some(x => x.x.variacao)"), false);
  /* dor: a variação carrega o aviso do movimento */
  R("S.saude = { ...(S.saude || {}), lim: ['ombro', 'joelho', 'lombar'] }");
  const r = nome => R("riscosDe('academia', { id: BASE.lista.find(e => e.nome === " + JSON.stringify(nome) + ").id }).join()");
  assert.ok(r("Remada Curvada Supinada com Halteres").includes("lombar")); assert.ok(r("Afundo Reverso no Deslizante com Halteres ao Lado").includes("joelho")); assert.ok(r("Push Press com Dois Kettlebells Invertidos").includes("ombro"));
});
test("Base · pilates, mobilidade e cardio têm variações, sem repetir nome, e elas ficam depois dos básicos", () => {
  const a = novo(), R = c => a.rodar(c);
  for (const [t, min, minV] of [["P", 740, 300], ["B", 550, 150], ["K", 440, 140]]) {
    assert.ok(R("BASE.lista.filter(e => e.tipo === '" + t + "').length") >= min, t); assert.ok(R("BASE.lista.filter(e => e.tipo === '" + t + "' && e.variacao).length") >= minV, t);
    assert.equal(R("(l => { const i = l.findIndex(e => e.variacao); return i > 0 && l.slice(i).every(e => e.variacao || e.perigo); })(exsDaAtiv('" + (t === "K" ? "academia" : "pilates") + "').filter(e => e.tipo === '" + t + "').map(e => exBase(e.id)))"), true, t);
  }
  assert.equal(R("BASE.lista.filter(e => e.perigo && Object.keys(FICHAS).some(k => podeRecomendar(k, e, e))).length"), 0);
  assert.equal(R("BASE.lista.filter(e => e.variacao && Object.keys(FICHAS).some(k => podeRecomendar(k, e, e))).length"), 0);
  assert.equal(R("podeRecomendar('academia', BASE.lista.find(e => /Água Aberta/.test(e.nome)))"), false);
  assert.match(R("qualTop('coice com caneleira', 'ex')[0].nome"), /Caneleira/); assert.equal(R("qualTop('sentado esticando as pernas', 'ex')[0].nome"), "Cadeira Extensora");
});
test("Base · a busca aceita palavras soltas, no plural e em inglês", () => {
  const a = novo(), acha = q => a.rodar("(S.persK = 'academia', trGarante(), exsDaAtiv('academia').filter(buscaEx(" + JSON.stringify(q) + ")).map(e => e.nome).join('|'))");
  assert.match(acha("halteres agachamento"), /halteres/i); assert.ok(acha("agachamento halter").split("|").length > 30);
  assert.match(acha("dumbbell squat"), /Agachamento/); assert.equal(acha("xyzabc"), "");
});
test("Base · mobilidade entra em qualquer treino e cardio só na Academia, com filtro, e o cardio é em minutos", () => {
  const a = novo(), R = c => a.rodar(c);
  for (const k of ["academia", "funcional", "pilates", "calistenia"]) {
    assert.ok(R("exsDaAtiv('" + k + "').filter(e => e.tipo === 'B').length") >= 100, k); assert.ok(k === "academia" ? R("exsDaAtiv('academia').filter(e => e.tipo === 'K').length") >= 250 : R("tiposExtra('" + k + "').length") === 1, k);
    assert.ok(R("TIPOS_DE['" + k + "'].includes(exsDaAtiv('" + k + "')[FICHAS['" + k + "'].exs.length].tipo)"), "os da atividade vêm antes");
  }
  R("(trGarante(), AC.tNovoZero({ v: 'academia' }))"); a.clicar("pTipo", { v: "K" });
  assert.match(R("pLista()"), /Esteira|esteira/); assert.doesNotMatch(R("pLista()"), /Supino/); a.clicar("pTipo", { v: "K" }); assert.equal(R("T.pTipo"), "");
  a.clicar("pTipo", { v: "B" }); a.clicar("pAddAbre", {}); assert.equal(R("T.pTipo"), "", "abrir a lista de novo começa sem filtro");
  assert.match(R("(x => x.grupoNome + x.tipo)(qualTop('alongar a panturrilha', 'ex')[0].x)"), /PanturrilhaB/);
  const id = R("BASE.lista.find(e => e.nome === 'Corrida na Esteira').id");
  assert.equal(R("(x => JSON.stringify([x.n, x.min, serPadrao(x)[0].t]))(daBase('" + id + "'))"), '[1,true,"10:00"]');
  assert.equal(R("(x => novaSer({ ...x, plano: itPadrao(x) }, 0).reps)(daBase('" + id + "'))"), "10");
  assert.equal(R("val(daBase('" + id + "'), 0, 10)"), "10 min");
  assert.equal(R("minEx(exsDaLista('academia', [{ id: '" + id + "', desc: 0, ser: [{ t: '30:00' }] }]))"), 30);
});

/* ---------- movimentos e variações ---------- */
const novoEditor = () => { const a = novo("S.mods = { academia: 1 }"); a.rodar("(trGarante(), AC.tNovoZero({ v: 'academia' }), AC.pAddAbre({}))"); return a; };
const deNome = (a, n, eq) => a.rodar(`BASE.lista.find(e => e.nome === ${JSON.stringify(n)} && (!${JSON.stringify(eq || "")} || e.equip === ${JSON.stringify(eq || "")})).id`);
test("Variações · a lista mostra cada movimento uma vez, o + adiciona o mais comum e a busca acha a variação", () => {
  const a = novoEditor(), R = c => a.rodar(c);
  R("T.pq = 'afundo reverso'"); let m = R("pLista()");
  assert.equal(m.match(/<span>Afundo reverso<\/span>/g).length, 1); assert.match(m, /data-a="vAbre" data-m="[^"]+"[^>]*><span>Afundo reverso<\/span><span class="s p2">Glúteos · Halteres ao lado<\/span>/);
  assert.match(m, new RegExp('class="mais" data-a="pAdd" data-v="' + deNome(a, "Afundo Reverso", "ha") + '"'));
  R("T.pq = 'afundo reverso kettlebell peito'"); m = R("pLista()"); assert.match(m, new RegExp('data-a="pAdd" data-v="' + deNome(a, "Afundo Reverso com Kettlebell no Peito") + '"'));
  assert.equal(R("movLinhas('funcional', exsDaAtiv('funcional').filter(buscaEx('afundo reverso rosca')), 'afundo reverso rosca')[0].f.nome"), "Afundo reverso e rosca", "duas partes juntas continuam um exercício próprio");
  R("T.pq = 'barra fixa'"); assert.match(R("pLista()").match(/<span>([^<]+)<\/span>/)[1], /^Barra fixa/, "quem tem o nome buscado vem primeiro");
  R("T.pq = 'peito'"); assert.match(R("pLista()").match(/<span>([^<]+)<\/span>/)[1], /^Supino/, "busca por músculo mantém os básicos na frente");
});
test("Variações · escolher equipamento, posição e jeito; adicionar, trocar no cartão e guardar o plano", () => {
  const a = novoEditor(), R = c => a.rodar(c), id = deNome(a, "Afundo Reverso", "ha"), peito = deNome(a, "Afundo Reverso com Halter no Peito"), kb = deNome(a, "Afundo Reverso com Kettlebell no Peito");
  a.clicar("vAbre", { m: id }); assert.match(texto(a), /<h1[^>]*>Afundo reverso<\/h1>[^]*Equipamento[^]*Posição do peso[^]*Jeito de fazer[^]*class="vr"[^]*class="qrod sempre"/);
  assert.match(texto(a), new RegExp('data-k="pos" data-v="' + peito + '" aria-pressed="false">No peito')); assert.doesNotMatch(texto(a), />Do lado contrário|>No ombro contrário/);
  a.clicar("vPoe", { k: "pos", v: peito }); assert.match(texto(a), /Afundo reverso com halter no peito<\/b><span class="p2">Mais abdômen, tronco mais reto/);
  a.clicar("pAdd", { v: peito }); assert.equal(R("persLista().at(-1).id"), peito);
  assert.match(texto(a), /<h2>Afundo reverso<\/h2><button class="vtroca" data-a="pVar"[^>]*><span>Halter no peito</);
  R("(persLista().at(-1).desc = 45, persLista().at(-1).ser.push({ kg: '12', r: '8', r2: '' }))");
  const i = R("persLista().length - 1"); a.clicar("pVar", { i: String(i) }); assert.match(texto(a), /disabled>Já é a escolhida/);
  a.clicar("vPoe", { k: "eq", v: kb }); a.clicar("pAdd", { v: kb });
  assert.equal(R(`(it => [it.id, it.desc, it.ser.length, it.ser.at(-1).r, it.ser.at(-1).kg].join())(persLista()[${i}])`), [kb, 45, 4, 8, ""].join());
});
test("Variações · no treino, trocar a variação avisa das séries feitas; a evolução separa as cargas", () => {
  const a = novo(), R = c => a.rodar(c), x = deNome(a, "Afundo Reverso com Halter no Peito"), y = deNome(a, "Afundo Reverso", "ha");
  R(`(S.treinos.find(t => t.id === 't-academia').l = [{ id: '${x}', n: 3 }], S.cargas = { '${x}': [['10/11', 314, 14, 10, 420], ['12/11', 316, 16, 10, 480]], '${y}': [['11/11', 315, 24, 10, 720]] })`); treino(a, "academia");
  assert.match(texto(a), /<h2>Afundo reverso<\/h2><button class="vtroca" data-a="exVar" data-e="0"[^>]*><span>Halter no peito/);
  a.clicar("hist", { e: "0" }); assert.match(modal(a), /Evolução: Afundo reverso[^]*data-a="histV"[^]*Halteres/); assert.match(modal(a), /Melhor série<\/small><b>16 kg/); assert.match(modal(a), /24 kg[^]*class="s p2 vtab"/, "a lista mostra as duas, com o nome");
  a.clicar("histV", { e: "0", v: y }); assert.match(modal(a), /Melhor série<\/small><b>24 kg/); a.clicar("fechar");
  R("(S.wk.ser[0][0].ok = true, S.wk.ser[0][0].kg = '16', S.wk.ser[0][0].reps = '10')"); a.clicar("exVar", { e: "0" }); assert.match(modal(a), /As séries feitas neste exercício saem do treino/);
  a.clicar("vPoe", { k: "pos", v: y }); a.clicar("exPick", { v: y }); assert.equal(R("S.wk.lista[0].id"), y); assert.equal(R("S.wk.ser[0].some(s => s.ok)"), false); assert.equal(R(`S.cargas['${x}'].length`), 2);
  a.clicar("exAdd"); R("T.exPick.q = 'supino'"); a.clicar("vAbre", { m: "supreto" }); assert.match(modal(a), /Supino reto[^]*Adicionar<\/button>/); a.clicar("vFecha"); assert.match(modal(a), /value="supino"/, "voltar mantém a busca");
});
test("Variações · toda a base entra em um movimento e toda variação é alcançável pelos botões", () => {
  const a = novo(), r = JSON.parse(a.rodar(`(() => { const fora = [], dup = []; let n = 0; T.vTudo = { pos: 1, jei: 1 };
    if (BASE.lista.some(e => !famDe(e.id) || !famDe(e.id).f.itens.includes(famDe(e.id).it))) fora.push("sem movimento");
    for (const k of Object.keys(FICHAS)) for (const f of fams().M.values()) { const L = famOps(k, f); if (L.length < 2) continue; n += L.length; const visto = new Set([L[0].id]), fila = [L[0].id];
      while (fila.length) { const g = {}; for (const m of varEscolha(k, fila.pop(), "").html.matchAll(/data-k="(\\w+)" data-v="([^"]+)" aria-pressed="\\w+">([^<]*)/g)) { (g[m[1]] ||= []).push(m[3]); if (!visto.has(m[2])) { visto.add(m[2]); fila.push(m[2]); } }
        for (const c in g) if (new Set(g[c]).size < g[c].length) dup.push(f.nome + " " + c); }
      if (visto.size < L.length) fora.push(k + " " + f.nome); }
    T.vTudo = null; return JSON.stringify({ n, fora, dup }); })()`));
  assert.ok(r.n > 6500); assert.deepEqual(r.fora, []); assert.deepEqual(r.dup, []);
});

test("Amigos · conta de verdade começa sem turma e sem ninguém inventado; a turma nova tem só você", () => {
  const a = novo("S.novos = [{ dia: DATA_TREINO_ISO, data: dataCurta(DATA_TREINO_ISO), nome: 'Corpo todo', tipo: 'gym', vol: 4000, dur: 2700, nser: 15, nrec: 2, ong: 'patas' }]");
  a.clicar("ir", { v: "amigos" });
  assert.match(texto(a), /Treine com a sua turma[^]*data-a="tmCria"[^]*data-a="tmCodigo"/);
  a.clicar("tmCodigo"); a.rodar("T.tmTela = 'convite'; desenhar(true)");
  assert.doesNotMatch(texto(a), /Pedro|Júlia|Rafa/, "convite de exemplo não abre na conta de verdade");
  a.rodar("S.turma = { nome: 'Minha <turma>' }; T.tmTela = null; desenhar(true)");
  assert.match(texto(a), /Minha &lt;turma&gt;[^]*Só você por enquanto/);
  assert.doesNotMatch(texto(a), /Pedro|Júlia|Rafa/);
  assert.equal((texto(a).match(/class="tm-lam"/g) || []).length, 10);
  assert.equal(a.rodar("turmaSemana(false).L.map(d => d.eu.tx).join('|')"), "1 treino|1 dia|45 min|4 t|15 séries|2 recordes|Ainda não|Ainda não|Ainda não|Ainda não");
  a.rodar("S.turma = { nome: 'x', ex: true }; desenhar(true)");
  assert.match(texto(a), /Treine com a sua turma/, "turma de exemplo guardada não aparece na conta de verdade");
});
test("Amigos · a semana só sobe e recomeça na segunda; parcial e carga digitada errada ficam de fora", () => {
  const a = novo();
  a.rodar("var tn = (dia, vol, mais) => ({ dia, data: dataCurta(dia), nome: 'A', tipo: 'gym', vol, ong: 'patas', ...mais }); S.novos = [-21, -14, -7].map(n => tn(isoMais(SEGUNDA, n), 4000)).concat(tn(SEGUNDA, 5000), tn(isoMais(SEGUNDA, 1), 90000), tn(isoMais(SEGUNDA, 1), 3000, { parcial: true }), tn(isoMais(SEGUNDA, 2), 3000))");
  assert.equal(a.rodar("turmaPessoas(false)[0].treinos.map(x => x.kg).join()"), "5000,0,3000");
  assert.equal(a.rodar("turmaPessoas(false)[0].base"), 4000);
  assert.equal(a.rodar("turmaSemana(false).L.find(d => d.id === 'evolucao').eu.tx"), "200%");
  assert.equal(a.rodar("turmaSemana(true).L.find(d => d.id === 'volume').eu.tx"), "4 t");
  a.rodar("SEGUNDA = isoMais(SEGUNDA, 7)");
  assert.equal(a.rodar("turmaPessoas(false)[0].treinos.length"), 0);
});
test("Amigos · a conta guardada acompanha treino novo, editado e apagado", () => {
  const a = novo("S.novos = [{ dia: SEGUNDA, data: dataCurta(SEGUNDA), nome: 'A', tipo: 'gym', vol: 1000, ong: 'patas' }]"), kg = () => a.rodar("turmaPessoas(false)[0].treinos.map(x => x.kg).join()");
  assert.equal(kg(), "1000"); assert.equal(a.rodar("turmaMeus() === turmaMeus()"), true, "sem mudança, não refaz a conta");
  a.rodar("S.novos[0].vol = 1500"); assert.equal(kg(), "1500");
  a.rodar("S.novos.push({ ...S.novos[0], vol: 800 })"); assert.equal(kg(), "1500,800");
  a.rodar("S.novos.splice(0, 1)"); assert.equal(kg(), "800");
});
test("Amigos · conta de exemplo: dez disputas na ordem, posições com empate, comemorar e sair", () => {
  const a = novo("S.contaExemplo = true; S.turma = undefined");
  a.clicar("ir", { v: "amigos" });
  assert.deepEqual([...texto(a).matchAll(/<h2>([^<]+)<\/h2><div class="tm-k"/g)].map(x => x[1]), ["Treinos", "Dias ativos", "Tempo", "Volume", "Séries", "Recordes", "Evolução", "A pé", "Pedal", "Maior percurso"]);
  for (let i = 0; i < 10; i++) assert.doesNotMatch(a.rodar("turmaSemana(false).cena(" + i + ")"), /NaN|undefined|Infinity/, "cena " + i);
  assert.equal(a.rodar("disputa(DISPUTAS[0], [{ k: 'V', eu: true, nome: 'Você', treinos: [1, 2] }, { k: 'b', nome: 'B', treinos: [1, 2] }, { k: 'c', nome: 'C', treinos: [1] }]).l.map(p => p.nome + p.p).join()"), "Você1,B1,C3");
  a.clicar("tmSemana"); assert.match(texto(a), /Semana passada[^]*Voltar para esta semana/);
  a.clicar("tmAba", { v: "treinos" });
  const id = texto(a).match(/data-a="palma" data-v="([^"]+)" aria-pressed="false"/)[1];
  a.clicar("palma", { v: id }); assert.ok(texto(a).includes('data-v="' + id + '" aria-pressed="true"'));
  a.clicar("palma", { v: id }); assert.ok(texto(a).includes('data-v="' + id + '" aria-pressed="false"'));
  a.clicar("tmSaiOk"); igual(a, "S.turma", null); assert.match(texto(a), /Treine com a sua turma/);
});
test("Amigos · numa turma grande, a cena mostra quem lidera, você e os vizinhos", () => {
  const a = novo();
  assert.equal(a.rodar("turmaNaCena([...'ABCDEFGHIJKL'].map(n => ({ n, eu: n === 'F' }))).map(p => p.n).join('')"), "AEFG");
  assert.equal(a.rodar("turmaNaCena([...'ABCDEF'].map(n => ({ n, eu: n === 'A' }))).map(p => p.n).join('')"), "ABCD");
});

test("Amigos · os dados simulados gravam séries e recordes, para a pessoa não aparecer zerada na turma", () => {
  const a = novo();
  a.rodar(require("fs").readFileSync(require("path").join(__dirname, "dados-simulados.js"), "utf8"));
  const gym = JSON.parse(a.rodar("JSON.stringify(window.POTE_SIM.estado('2026-12-30').novos.filter(n => n.vol > 0).map(n => [n.nser, n.nrec || 0]))"));
  assert.ok(gym.length > 100 && gym.every(n => n[0] > 0));
  const comRec = gym.filter(n => n[1] > 0).length;
  assert.ok(comRec > 0 && comRec < gym.length / 2, comRec + " de " + gym.length);
});
test("Treino rápido · todas as combinações: nada perigoso, repetido ou que use a limitação, no tempo pedido", () => {
  const a = novo();
  for (const lim of ["[]", "['joelho']", "['ombro']", "['lombar']", "['joelho', 'ombro', 'lombar']"]) {
    const erros = a.rodar(`(() => { S.saude = { lim: ${lim} }; const o = [], casa = new Set(["ha", "pc"]);
      for (const min of RAP_MIN) for (const onde in RAP_ONDE) for (const foco in RAP_FOCO) for (const v of [0, 1]) {
        const l = rapMonta({ min, onde, foco, v }), xs = exsDaLista("academia", l), t = [min, onde, foco, v].join(" ");
        if (l.length < 3 || xs.length !== l.length) o.push("faltou exercício: " + t);
        if (new Set(l.map(i => exCanon(i.id))).size !== l.length) o.push("repetido: " + t);
        if (l.some(i => perigoDe(i.id) || exBase(i.id).variacao || riscosDe("academia", i).length)) o.push("não podia entrar: " + t);
        if (onde !== "academia" && l.some(i => !casa.has(exBase(i.id).equip) || /banco|inclinad|barra/.test(norm(exBase(i.id).nome)))) o.push("não dá em casa: " + t);
        if (onde === "corpo" && l.some(i => exBase(i.id).equip !== "pc")) o.push("pede equipamento: " + t);
        if (minEx(xs) > min || (!S.saude.lim.length && minEx(xs) < min - 5)) o.push("tempo errado: " + t + " deu " + minEx(xs));
      } return o.join("; "); })()`);
    assert.equal(erros, "", lim);
  }
});
test("Treino rápido · três toques montam, mudar uma escolha volta ao pronto, trocar e começar não guardam ficha", () => {
  const a = novo("S.metasAtuais = { ...S.metasAtuais, g: 3 }; trGarante(); S.treinos = []; S.sub.treino = 'academia'; S.tela = 'treino'");
  a.rodar("desenhar(true)");
  assert.match(texto(a), /data-a="rapAbre"/);
  a.clicar("rapAbre"); assert.match(texto(a), /Quanto tempo você tem\?/); assert.doesNotMatch(texto(a), /aria-pressed="true"/);
  a.clicar("rapEsc", { v: "30" }); assert.match(texto(a), /Onde vai treinar\?/);
  a.clicar("rapVolta"); assert.match(texto(a), /Quanto tempo/); a.clicar("rapEsc", { v: "30" });
  a.clicar("rapEsc", { v: "corpo" }); assert.match(texto(a), /O que quer treinar\?/);
  a.clicar("rapEsc", { v: "todo" }); assert.match(texto(a), /Treino pronto[^]*Começar treino[^]*Agachamento livre/);
  a.clicar("rapMuda", { v: "0" }); a.clicar("rapVolta"); assert.match(texto(a), /Treino pronto/);
  a.clicar("rapMuda", { v: "0" }); a.clicar("rapEsc", { v: "20" }); assert.match(texto(a), /Treino pronto[^]*20 min/);
  const antes = a.rodar("T.rap.l.map(i => i.id).join()"); a.clicar("rapTroca", { i: "1" });
  const depois = a.rodar("T.rap.l.map(i => i.id).join()"); assert.notEqual(antes, depois); assert.equal(antes.split(",")[0], depois.split(",")[0]);
  a.clicar("rapOutro"); assert.notEqual(a.rodar("T.rap.l.map(i => i.id).join()"), depois);
  a.clicar("rapComeca");
  assert.equal(a.rodar("[S.wk.k, S.wk.nome, S.wk.lista.length, S.treinos.length, S.tela].join('|')"), "academia|Corpo todo, 20 min|4|0|treino");
  assert.doesNotMatch(texto(a), /undefined|NaN/);
});
test("Treino rápido · na academia respeita as máquinas cadastradas; salvar segue o limite do Básico e sem plano pede para reativar", () => {
  const a = novo("S.metasAtuais = { ...S.metasAtuais, g: 3 }; trGarante(); S.treinos = []; S.plano = 'basico'; S.trial = null");
  a.rodar("ACAD.list = [{ id: 'x', exercicios: ['extensora', 'supmaq'] }]");
  assert.equal(a.rodar("['cima', 'baixo', 'todo'].flatMap(foco => rapMonta({ min: 60, onde: 'academia', foco })).filter(i => !recTemMaquina(i.id, exsMinhaAcad())).length"), 0);
  assert.ok(a.rodar("rapMonta({ min: 60, onde: 'academia', foco: 'baixo' }).some(i => i.id === 'extensora')"));
  const monta = () => { a.clicar("rapAbre"); a.clicar("rapEsc", { v: "20" }); a.clicar("rapEsc", { v: "halter" }); a.clicar("rapEsc", { v: "cima" }); };
  for (let i = 0; i < 3; i++) { monta(); a.clicar("rapSalva"); a.rodar("dlg.open && dlg.close()"); }
  assert.equal(a.rodar("S.treinos.map(t => t.nome).join('|')"), "Parte de cima, 20 min|Parte de cima, 20 min (2)|Parte de cima, 20 min (3)");
  monta(); a.clicar("rapSalva"); assert.match(modal(a), /Limite do plano Básico/); igual(a, "S.treinos.length", 3);
  a.clicar("rapComeca"); igual(a, "S.wk.nome", "Parte de cima, 20 min");
  a.rodar("S.wk = null; S.testeAte = 0; S.cancel = true; S.cancelAte = '2026-11-01'; S.tela = 'treino'; T.rap = null"); igual(a, "semAcesso()", true);
  a.clicar("rapAbre"); assert.match(modal(a), /Treino rápido faz parte dos planos/); igual(a, "S.tela", "treino");
});
const comSaude = (sistema = "ios", estado = "") => { const a = novo("S.metasAtuais = { ...S.metasAtuais, g: 3, r: 3 }; S.semana = Object.fromEntries([0,1,2,3,4,5,6].map(d => [d, ['academia', 'corrida']])); S.disp = [0,1,2,3,4,5,6]; S.cadastro = '2026-01-01'; S.novos = []; S.entrada = null; " + estado);
  a.rodar(`window.poteNativo = { saude: true, sistema: ${JSON.stringify(sistema)} }; var foi = []; window.ReactNativeWebView = { postMessage: m => foi.push(JSON.parse(m)) }; S.tela = 'perfil'; T.ps = 'celular'; desenhar(true)`); return a; };
const lidos = (a, treinos, mais = {}) => a.rodar(`window.poteSaude(${JSON.stringify({ estado: "ok", kcal: 300, peso: { kg: 70.44, dia: "2026-11-13" }, passos: [{ dia: "2026-11-13", n: 4000 }, { dia: "2026-11-14", n: 5310 }], treinos, ...mais })})`);
const TW = { id: "w1", k: "corrida", pe: "corrida", dia: "2026-11-13", hora: "07:00", t: 1800, m: 5000, de: "Relógio" };
test("Dados do celular · conectar pede ao aparelho, mostra os números e não guarda nada do que foi lido", () => {
  const a = comSaude(); assert.match(texto(a), /Conectar/); igual(a, "S.cel || false", false);
  a.clicar("celLiga"); assert.equal(a.rodar("foi.filter(m => m.tipo === 'saude' && m.pedir).length"), 1);
  igual(a, "S.cel || false", false);
  lidos(a, [TW]); igual(a, "S.cel", true);
  assert.match(texto(a), /5\.310[^]*passos hoje[^]*300[^]*kcal gastas[^]*70,4/);
  assert.doesNotMatch(a.rodar("JSON.stringify(S)"), /5310|70\.44|"w1"/);
  a.clicar("celDesliga"); igual(a, "S.cel", false); igual(a, "T.cel", null);
});
test("Dados do celular · treino do relógio conta para a meta no dia certo, sem valor no pote, e uma vez só", () => {
  const a = comSaude("android", "S.cel = true;");
  lidos(a, [TW, { ...TW, id: "w2", m: 1500 }, { ...TW, id: "curta", dia: "2026-11-14", m: 900 }, { ...TW, id: "velha", dia: "2026-11-06" }, { ...TW, id: "g", k: "academia", m: 0, t: 1200, dia: "2026-11-14" }, { ...TW, id: "g2", k: "academia", m: 0, t: 600, dia: "2026-11-12" }]);
  assert.equal(a.rodar("celNovos().map(w => w.id).sort().join()"), "g,w1");
  const antes = a.rodar("JSON.stringify([pote(), runSem(), proxValor()])");
  a.clicar("celPoe", { v: "w1" });
  const [p, r, v] = JSON.parse(antes); assert.deepEqual(JSON.parse(a.rodar("JSON.stringify([pote(), runSem(), proxValor()])")), [p, r + 1, v]);
  assert.equal(a.rodar("JSON.stringify([S.novos[0].dia, S.novos[0].data, S.novos[0].manual, S.novos[0].m, S.novos.length])"), '["2026-11-13","13/11",true,5000,1]');
  assert.equal(a.rodar("celNovos().map(w => w.id).join()"), "g");
  a.clicar("celPoe", { v: "w1" }); igual(a, "S.novos.length", 1);
  a.rodar("registraTreino('Corpo todo', 'gym', S.ong, false)"); assert.equal(a.rodar("celNovos().length"), 0);
});
test("Dados do celular · fora do dia combinado entra só no histórico; o Início avisa só do que conta", () => {
  const a = comSaude("ios", "S.cel = true;"); a.rodar("S.semana = { 5: ['corrida'] }");
  lidos(a, [TW]); assert.match(texto(a), /Fora do dia combinado/); assert.equal(a.rodar("celAviso()"), "");
  const r = a.rodar("runSem()"); a.clicar("celPoe", { v: "w1" }); igual(a, "runSem()", r); igual(a, "S.novos[0].extra", true);
  lidos(a, [{ ...TW, id: "h", dia: "2026-11-14" }]); assert.match(a.rodar("celAviso()"), /Corrida do relógio/);
});
test("Dados do celular · permissão negada, dado torto e página comum não quebram a tela", () => {
  const a = comSaude("android"); a.clicar("celLiga"); a.rodar("window.poteSaude({ estado: 'negado' })");
  igual(a, "S.cel || false", false); assert.match(texto(a), /não liberou[^]*Abrir o Health Connect/);
  a.clicar("celAjustes"); assert.equal(a.rodar("foi.at(-1).ajustes"), true);
  a.rodar("S.cel = true; window.poteSaude({ estado: 'ok', passos: [null, { dia: '<b>', n: 3 }], peso: { kg: 'x' }, treinos: [null, { id: 'z', k: 'constructor', dia: '2026-11-14', t: 1, m: 1 }, { id: '\"><img>', k: 'corrida', dia: '2026-11-14', hora: '08:00', t: 1800, m: 4000 }] })");
  assert.match(texto(a), /Nenhum treino|Treinos para adicionar/); assert.doesNotMatch(texto(a), /<img>|undefined|NaN/);
  const b = novo("S.tela = 'perfil'; T.ps = null"); b.rodar("desenhar(true)"); assert.doesNotMatch(texto(b), /data-v="celular"/);
});
test("Dados do celular · usar o peso atualiza o cadastro e a meta de calorias", () => {
  const a = comSaude("ios", "S.cel = true; S.corpo = { peso: 80, altura: 175, nasc: '1990-01-01', sexo: 'm' }; S.cal = { dias: {}, perfil: { peso: 80, altura: 175, idade: 36, sexo: 'm', alvo: 65, obj: 'manter' } };");
  lidos(a, []); const m = a.rodar("calMeta()"); a.clicar("celPeso");
  assert.equal(a.rodar("[S.corpo.peso, S.cal.perfil.peso].join()"), "70.4,70.4"); assert.ok(a.rodar("calMeta()") < m); assert.doesNotMatch(texto(a), /data-a="celPeso"/);
});
test("Amigos · 4 pessoas por turma: completa, some o convite", () => {
  const a = novo("S.contaExemplo = true; S.turma = undefined; S.plano = 'pro'"); a.clicar("ir", { v: "amigos" });
  assert.equal(a.rodar("turmaPessoas(false).length"), 4); assert.doesNotMatch(texto(a), /data-a="tmConvida"/);
  a.clicar("tmTurma"); assert.match(texto(a), /4 de 4 pessoas/); assert.doesNotMatch(texto(a), /data-a="tmConvida"/);
  a.rodar("S.turma = { nome: 'Nova' }; desenhar(true)"); assert.match(texto(a), /1 de 4 pessoas[^]*data-a="tmConvida"/);
});
test("Amigos · 1 turma no Básico e 2 no Pro e no Solidário, com troca, saída e queda de plano", () => {
  const nomes = a => a.rodar("[turma(), turma2()].map(t => t ? t.nome : '-').join('|')");
  for (const pl of ["pro", "solidario"]) {
    const a = novo(`S.plano = '${pl}'; S.turma = { nome: 'Casa' }; S.tela = 'amigos'`); a.clicar("tmTurma"); a.clicar("tmNova");
    assert.match(texto(a), /Outra turma[^]*data-a="tmCria"/);
    a.rodar("turmaPoe({ nome: 'Trabalho' })"); assert.equal(nomes(a), "Trabalho|Casa");
    a.clicar("tmNova"); assert.match(modal(a), /já está em 2 turmas/); a.clicar("tmCria"); assert.equal(nomes(a), "Trabalho|Casa");
    a.clicar("tmMuda"); assert.equal(nomes(a), "Casa|Trabalho"); a.clicar("tmSaiOk"); assert.equal(nomes(a), "Trabalho|-");
  }
  const b = novo("S.plano = 'basico'; S.turma = { nome: 'Casa <b>' }; S.tela = 'amigos'"); b.clicar("tmTurma"); b.clicar("tmNova");
  assert.match(modal(b), /O Básico tem 1 turma[^]*Casa &lt;b&gt;[^]*limPlanos/); b.clicar("tmCria"); assert.equal(nomes(b), "Casa <b>|-");
  b.rodar("S.turma2 = { nome: 'Trabalho' }; T.tmTela = null; desenhar(true)"); assert.match(texto(b), /Com qual turma você fica/);
  b.clicar("tmFica", { v: "2" }); assert.match(modal(b), /Ficar na Trabalho/); assert.equal(nomes(b), "Casa <b>|Trabalho"); b.clicar("tmFica2"); assert.equal(nomes(b), "Trabalho|-");
});
test("Amigos · segundo convite: o Básico troca de turma ou muda de plano; o Pro entra na segunda", () => {
  const nomes = a => a.rodar("[turma(), turma2()].map(t => t ? t.nome : '-').join('|')");
  const a = novo("S.contaExemplo = true; S.plano = 'basico'; S.turma = { nome: 'Casa' }; S.tela = 'amigos'");
  a.clicar("tmEntra"); assert.match(modal(a), /Sair da Casa e entrar[^]*Ver planos/); assert.equal(nomes(a), "Casa|-");
  a.clicar("tmEntra", { v: "troca" }); assert.equal(nomes(a), "Turma da manhã|-");
  const b = novo("S.contaExemplo = true; S.plano = 'pro'; S.turma = { nome: 'Casa' }; S.tela = 'amigos'");
  b.clicar("tmEntra"); assert.equal(nomes(b), "Turma da manhã|Casa"); b.clicar("tmEntra"); assert.equal(nomes(b), "Turma da manhã|Casa");
});

/* ---------- histórico: ver, corrigir e apagar o próprio treino (31/12) ---------- */
const comTreinoFeito = () => { const a = novo(); treino(a, "academia"); concluirFicha(a); a.rodar("S.fimT = null; AC.irHist()"); a.clicar("histAb", { v: a.rodar("historico()[0].data + '-' + historico()[0].o") }); return a; };
test("Histórico · o treino aberto mostra tempo, volume e as séries de cada exercício", () => {
  const a = comTreinoFeito();
  assert.match(texto(a), /class="hdet"><p><b>\d+ min · [\d.,]+ kg de volume<\/b><\/p><ul><li><span>[^<]+<\/span><span class="p2">[^<]*kg × \d+/);
  assert.match(texto(a), /data-a="histCorr"[^]*data-a="histDel"/);
});
test("Histórico · corrigir muda as séries, o volume e a carga guardada; valor errado não passa", () => {
  const a = comTreinoFeito(), id = a.rodar("historico()[0].data + '-' + historico()[0].o"), vol = a.rodar("S.novos[0].vol"), kg = a.rodar("S.novos[0].sr[0][3][0][0]"), r = a.rodar("S.novos[0].sr[0][3][0][1]");
  a.clicar("histCorr", { v: id });
  a.rodar("S.novos[0].sr").forEach((x, e) => x[3].forEach(([k, q], i) => { a.no(`#hcK${e}-${i}`).value = String(k); a.no(`#hcR${e}-${i}`).value = String(q); }));
  a.no("#hcK0-0").value = "5000"; a.clicar("histCorrOk", { v: id });
  igual(a, "S.novos[0].vol", vol);
  a.no("#hcK0-0").value = String(kg + 5); a.clicar("histCorrOk", { v: id });
  igual(a, "S.novos[0].vol", vol + 5 * r); igual(a, "S.novos[0].sr[0][3][0][0]", kg + 5); igual(a, "S.ultimasSeries[S.novos[0].sr[0][0]][0][0]", kg + 5);
});
test("Histórico · apagar tira da meta, do pote e das cargas; Desfazer devolve", () => {
  const a = comTreinoFeito(), id = a.rodar("historico()[0].data + '-' + historico()[0].o"), antes = a.rodar("JSON.stringify([S.novos, S.cargas, S.ultimasSeries, semN(), pote()])");
  a.clicar("histDel", { v: id }); assert.match(modal(a), /sai do histórico, da meta da semana e das suas cargas/); a.clicar("histDelOk");
  igual(a, "S.novos.length", 0); igual(a, "semN()", 0); igual(a, "pote()", 0);
  a.clicar("desfazer"); assert.equal(a.rodar("JSON.stringify([S.novos, S.cargas, S.ultimasSeries, semN(), pote()])"), antes);
});
test("Histórico · treino de semana fechada não muda mais", () => {
  const a = novo(); a.rodar("S.novos.push({ nome: 'Antigo', tipo: 'gym', dia: isoMais(SEGUNDA, -1), data: diaMes(isoMais(SEGUNDA, -1)), ong: S.ong, centavos: 5 }); AC.irHist()");
  const id = a.rodar("historico().find(h => h.nome === 'Antigo').data + '-' + historico().find(h => h.nome === 'Antigo').o");
  a.clicar("histAb", { v: id }); assert.match(texto(a), /A semana deste treino já fechou/); assert.doesNotMatch(texto(a), /data-a="histDel"/);
  a.clicar("histDel", { v: id }); a.clicar("histDelOk"); igual(a, "S.novos.length", 1);
});
test("Histórico · apagar o treino que contou faz o extra do mesmo dia contar no lugar", () => {
  const a = novo(); treino(a, "academia"); concluirFicha(a); a.rodar("S.fimT = null"); treino(a, "academia"); concluirFicha(a);
  igual(a, "S.novos.map(n => !!n.extra).join()", "false,true"); const v = a.rodar("pote()");
  a.rodar("S.fimT = null; AC.irHist()"); a.clicar("histDel", { v: a.rodar("S.novos[0].data + '-100000'") }); a.clicar("histDelOk");
  igual(a, "S.novos.map(n => !!n.extra).join()", "false"); igual(a, "pote()", v); igual(a, "semN()", 1);
});
test("Calorias · a comida em texto vira itens com calorias: 2 ovos e arroz", () => {
  const a = novo(); a.clicar("ir", { v: "calorias" }); a.clicar("pratoDescrever", {});
  a.no("#comida-desc").value = "2 ovos e arroz"; a.clicar("pratoSalvarDescricao");
  assert.ok(a.rodar("calItens().length") >= 1); assert.ok(a.rodar("calItens().reduce((t, x) => t + kcalDe(x), 0)") > 100);
});
test("Conta · tocar em Entrar com o campo esvaziado mantém o aviso de código errado", async () => {
  const a = novo(); a.clicar("contaCodigo", {}); a.no("#conta-er").textContent = "Código errado."; a.no("#conta-cod").value = "";
  await a.rodar("AC.contaEntra({}, null, null)"); assert.equal(a.no("#conta-er").textContent, "Código errado.");
  a.no("#conta-cod").value = "12"; await a.rodar("AC.contaEntra({}, null, null)"); assert.equal(a.no("#conta-er").textContent, "O código tem 6 números.");
});
test("Minha Academia · recomeçar o recorte volta para Somar, e Tirar só liga com a máquina marcada", () => {
  const a = novo(); a.rodar("S.tela = 'acad'; T.ac = { st: 'recorte', samSt: 'pronto', modoPonto: 0, pontos: [{ x: .5, y: .5, l: 1 }], mascara: null }; desenhar()");
  assert.doesNotMatch(texto(a), /data-a="acSamModo" data-v="0"\s+disabled/); a.clicar("acSamRec", {});
  igual(a, "T.ac.modoPonto", 1); igual(a, "T.ac.pontos.length", 0); assert.match(texto(a), /data-a="acSamModo" data-v="0"\s+disabled/);
});
test("Personal · o link de um aluno já acompanhado abre o aluno sem perguntar", async () => {
  const a = novo(); const c = a.rodar("novoCodigo()"); a.rodar(`alunosPoe([{ codigo: ${JSON.stringify(c)}, nome: 'Bia', desde: DATA_TREINO_ISO }]); globalThis.BUSCOU = ''; location.hostname = 'localhost'; alunoBusca = c => { BUSCOU = c; }`);
  assert.equal(await a.rodar(`linkUsa('#aluno=' + codigoTx(${JSON.stringify(c)}))`), ""); igual(a, "BUSCOU", c); assert.doesNotMatch(modal(a), /Acompanhar este aluno/);
});
test("Carga · arquivo que não chega nem na terceira vez vira aviso com Tentar de novo", () => {
  const c = require("node:fs").readFileSync(__dirname + "/js/carga.js", "utf8");
  assert.match(c, /n >= 2\) return faltaAviso\(\)/); assert.match(c, /Parte do app não carregou/); assert.match(c, /Tentar de novo/);
});
test("Minha Academia · se o aparelho não apaga a máquina, ela continua na lista", async () => {
  const a = novo(); a.rodar("ACAD.list = [{ id: 'm2', criado: 2 }, { id: 'm1', criado: 1 }]; ACAD.db = { transaction() { throw new Error('cheio'); } }");
  assert.equal(await a.rodar("acadDel('m2')"), false); igual(a, "ACAD.list.map(x => x.id).join()", "m2,m1");
  a.rodar("ACAD.db = null"); await a.rodar("acadDel('m2')"); igual(a, "ACAD.list.map(x => x.id).join()", "m1");
});
