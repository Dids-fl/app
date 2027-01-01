"use strict";
/* Cenários de fluxo e lógica: casos dirigidos para as regras de meta, contagem, valor e plano,
   e um passeio aleatório que toca em tudo o que aparece na tela, conferindo as regras a cada passo. */
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { abrirApp, aparelho, html, css, fonte } = require("./fluxos-harness.cjs");

const BASE = 'S = Object.assign(zero(), { ob: true, contaExemplo: false, semG: 0, metasAtuais: { g: 1, r: 1 }, mods: { bike: 1, natacao: 1, danca: 1, funcional: 1, pilates: 1 } }); trGarante(); ';
const novo = (extra = "") => { const a = abrirApp(); a.rodar(BASE + extra); a.rodar("desenhar(true)"); return a; };
const r = (a, c) => a.rodar(c);
const tela = a => a.no("#tela").innerHTML;
const modal = a => a.no("#dlg").innerHTML;
const min = (a, n) => a.avancar(n * 60000);
const treino = (a, pk) => { a.clicar("tComeca", { v: a.rodar(`S.treinos.some(t => t.id === 't-${pk}') ? 't-${pk}' : trsDe('${pk}')[0]?.id`) }); a.rodar("S.run?.cont && AC.runJa()"); };
/* como a pessoa faz numa conta nova: Explorar e o treino base do app */
function escolherBase(a, pk) { a.avancar(1000); /* o relógio do teste fica parado; o id do treino usa a hora */ a.clicar("expOpen", { v: pk }); a.clicar("expAdd", { v: "p-" + pk }); if (a.no("#dlg").open) a.clicar("fechar"); }
function cardio(a, pk, minutos, antes = () => {}) { treino(a, pk); antes(); min(a, minutos); a.clicar("runFim"); a.clicar("runOk"); }
function ficha(a, pk) { treino(a, pk); a.clicar("dmSer"); min(a, 25); a.clicar("finalizar"); }
function registrar(a, k, valor, m) { a.clicar("regFeito", { v: k, ...(m ? { m } : {}) }); a.no("#rgV").value = String(valor); a.clicar("regFeitoOk", { v: k, ...(m ? { m } : {}) }); }

/* regras que valem em qualquer estado */
function regras(a, onde = "") {
  const e = JSON.parse(r(a, `JSON.stringify((() => {
    const ks = S.ob ? ativsK() : [];
    return {
      ob: S.ob, semN: S.ob ? semN() : 0, metaAt: S.ob ? metaSemAtual() : 0, metaCheia: S.ob ? metaSem() : 0,
      pote: S.ob ? pote() : 0, teto: TETO(),
      ativ: ks.map(k => [k, ativFeitas(k), ativMeta(k), ativMetaPadrao(k)]),
      manualNoPote: S.ob ? lancs().some(l => S.novos.some(n => n.manual && n.nome === l.nome)) : false,
      parcialConta: S.ob ? ks.some(k => { const t = k === "academia" ? "gym" : k === "corrida" ? "run" : k; return ativFeitas(k) > S.novos.filter(n => n.tipo === t && !n.extra).length + exSem(t); }) : false,
    }; })())`));
  if (!e.ob) return;
  const m = `${onde} ${JSON.stringify(e)}`;
  assert.ok(e.semN <= e.metaAt, "feitos passam da meta da semana " + m);
  assert.ok(e.metaAt <= e.metaCheia, "meta da semana maior que a cheia " + m);
  assert.ok(e.pote <= e.teto + 1e-9, "pote acima do teto " + m);
  for (const [k, f, mt, mp] of e.ativ) { assert.ok(f <= mt, `${k} feitas > meta ` + m); assert.ok(mt <= mp, `${k} meta > padrão ` + m); }
  assert.ok(!e.manualNoPote, "treino registrado depois gerou valor " + m);
  assert.ok(!e.parcialConta, "parcial ou extra contando na meta " + m);
}
/* texto visível sem marcação: não pode vazar undefined, NaN, null ou [object] */
function textoLimpo(a, onde = "") {
  for (const html of [tela(a), a.no("#dlg").open ? modal(a) : ""]) {
    const t = html.replace(/<[^>]*>/g, " ");
    const ruim = t.match(/\b(undefined|NaN|null)\b|\[object |Infinity|(?<![\d,.])1 (dias|exercícios|treinos|séries|etapas|semanas|pessoas|alarmes|notificações|minutos|repetições|piscinas|equipamentos)\b|[^.]\.\.(?!\.)|cenário|simulad/i);
    assert.ok(!ruim, `texto quebrado "${ruim && ruim[0]}" ${onde}: …${ruim && t.slice(Math.max(0, ruim.index - 80), ruim.index + 40)}…`);
  }
}

/* ---------- semana de entrada ---------- */
for (const [metas, esperado] of [
  ["{g:3,r:2,x:{bike:1}}", 3], ["{g:1,r:0,x:{}}", 1], ["{g:6,r:6,x:{natacao:6}}", 5], ["{g:2,r:1,x:{pilates:2,danca:1}}", 4],
]) {
  test(`Entrada · metas ${metas} viram ${esperado} na semana de entrada e cabem em 2 dias`, () => {
    const a = abrirApp();
    r(a, `S.q = Object.assign(novoQ("ob"), ${metas}, {ong:"patas",i:7,disp:[0,1,2,3,4,5,6]})`);
    r(a, "montaSemana(S.q)");
    r(a, "concluirQ(); desenhar(true)");
    assert.equal(r(a, "metaSemAtual()"), esperado);
    assert.ok(r(a, "ativsK().every(k => ativMeta(k) <= 2)"));
    assert.ok(r(a, "ativsK().every(k => ativMeta(k) >= 1)"), "toda atividade escolhida continua na semana");
    assert.equal(r(a, "semanas().at(-1)[2]"), esperado);
    assert.doesNotMatch(tela(a), /Semana de entrada/);
    assert.match(r(a, "notaEntrada()"), /Semana de entrada/);
    regras(a); textoLimpo(a);
  });
}
test("Entrada · conta de exemplo e contas antigas não ganham semana de entrada", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  assert.equal(r(a, "S.entrada"), null);
  assert.equal(r(a, "metaSemAtual() === metaSem()"), true);
  assert.doesNotMatch(tela(a), /Semana de entrada/);
  const b = novo();
  assert.equal(r(b, "metaSemAtual() === metaSem()"), true);
});
test("Entrada · cumprir a semana de entrada fecha a semana e silencia alarmes", () => {
  const a = abrirApp();
  r(a, 'S.q = Object.assign(novoQ("ob"), {g:3,r:2,x:{}}, {ong:"patas",i:7,disp:[0,2,4,5,6]})');
  r(a, "S.q.semana = { 0: ['academia'], 2: ['academia'], 5: ['academia', 'corrida'], 6: ['corrida'] }");
  r(a, "concluirQ(); desenhar(true)");
  assert.equal(r(a, "metaSemAtual()"), 2);
  escolherBase(a, "academia"); escolherBase(a, "corrida");
  ficha(a, "academia");
  cardio(a, "corrida", 8);
  assert.equal(r(a, "semN()"), 2);
  assert.equal(r(a, "semN() >= metaSemAtual()"), true);
  assert.equal(r(a, "alarmesAtivos(S)"), false);
  regras(a); textoLimpo(a);
});
test("Entrada · persistência: recarregar mantém a semana de entrada", () => {
  const a = abrirApp();
  r(a, 'S.q = Object.assign(novoQ("ob"), {g:3,r:2,x:{}}, {ong:"patas",i:7,disp:[0,2,4,5,6]})');
  r(a, "montaSemana(S.q)");
  r(a, "concluirQ(); salvar(); desenhar(true)");
  const b = a.recarregar();
  assert.equal(r(b, "metaSemAtual()"), 2);
  assert.match(r(b, "notaEntrada()"), /Semana de entrada/);
});

/* ---------- plano e renovação ---------- */
for (const [estado, data] of [["teste", "21 de dezembro"], ["pago", "14 de dezembro"]]) {
  test(`Planos · ${estado} renova em ${data} e os textos concordam`, () => {
    const a = novo(estado === "teste" ? "S.testeAte = Date.now() + 7 * 86400000;" : "");
    assert.equal(r(a, "renova()"), data);
    a.clicar("ir", { v: "perfil" });
    textoLimpo(a);
    if (estado === "teste") assert.match(tela(a), /21 de novembro/);
    a.clicar("psAbre", { v: "plano" });
    if (estado === "teste") assert.match(tela(a), /21 de novembro/); else assert.match(tela(a), new RegExp(data));
    a.clicar("planos");
    a.clicar("plSel", { v: "basico" });
    a.clicar("plTroca");
    assert.match(modal(a), estado === "teste" ? /21 de novembro/ : new RegExp(data));
    a.clicar("plTrocaOk");
    textoLimpo(a);
    a.clicar("cancelar");
    assert.match(modal(a), estado === "teste" ? /até 21 de novembro/ : new RegExp(`até ${data}`));
  });
}
test("Planos · o teste grátis expira e os textos passam a mostrar a renovação paga", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000");
  a.avancar(8 * 86400000);
  assert.equal(r(a, "emTeste()"), false);
  a.clicar("planos");
  assert.match(tela(a), /21 de dezembro/);
  assert.doesNotMatch(tela(a), /fim do teste/);
});

/* ---------- registrar treino feito ---------- */
for (const [k, valor, conta] of [
  ["academia", 16, true], ["academia", 10, false], ["pilates", 360, true], ["pilates", 999, false], ["corrida", 250, false], ["natacao", 10001, false], ["funcional", "abc", false], ["corrida", "1,0", true], ["corrida", "0,9", false],
  ["bike", 3, true], ["bike", 2.5, false], ["natacao", 500, true], ["natacao", 499, false], ["danca", 20, true], ["danca", "", false], ["corrida", "-5", false],
]) {
  test(`Registrar · ${k} com ${JSON.stringify(valor)} ${conta ? "conta" : "é recusado"}`, () => {
    const a = novo();
    const pote0 = r(a, "pote()");
    registrar(a, k, valor);
    assert.equal(r(a, "S.novos.length"), conta ? 1 : 0);
    assert.equal(r(a, `ativFeitas('${k}')`), conta ? 1 : 0);
    assert.equal(r(a, "pote()"), pote0);
    if (!conta) assert.match(a.no("#rgErr").textContent, /pelo menos|Digite só o número|o máximo para registrar/);
    regras(a); textoLimpo(a);
  });
}
test("Registrar · a bicicleta é em km, sem opção de parada", () => {
  const a = novo();
  a.clicar("regFeito", { v: "bike" });
  assert.match(modal(a), /Distância \(km\)/); assert.doesNotMatch(modal(a), /parada|esteira/);
  a.no("#rgV").value = "12";
  a.clicar("regFeitoOk", { v: "bike" });
  assert.equal(r(a, "ativFeitas('bike')"), 1);
});
test("Registrar · a mesma atividade de novo entra como extra, e nada se registra com treino em andamento", () => {
  const a = novo();
  registrar(a, "corrida", 5);
  assert.equal(r(a, "ativFeitas('corrida')"), 1); registrar(a, "corrida", 5);
  assert.equal(r(a, "S.novos.length"), 2); assert.equal(r(a, "ativFeitas('corrida')"), 1); assert.equal(r(a, "S.novos[1].extra"), true); regras(a);
  treino(a, "academia");
  a.clicar("regFeito");
  assert.equal(a.no("#dlg").open && /Qual atividade/.test(modal(a)), false);
  assert.doesNotMatch(tela(a), /data-a="regFeito"/);
});
test("Registrar · com tudo feito, o registro avisa que é treino extra", () => {
  const a = novo("S.mods = {}; S.metasAtuais = { g: 1, r: 0 }");
  registrar(a, "academia", 30);
  a.clicar("regFeito");
  assert.match(modal(a), /extra/i);
});
test("Registrar · depois do registro, a sessão da mesma atividade vira extra e o pote não muda", () => {
  const a = novo("S.mods.bike = 2");
  registrar(a, "bike", 5);
  const p = r(a, "pote()");
  cardio(a, "bike", 12);
  assert.equal(r(a, "ativFeitas('bike')"), 1);
  assert.equal(r(a, "pote()"), p);
  regras(a);
});
test("Registrar · fica no histórico depois de recarregar, sem valor no pote", () => {
  const a = novo();
  registrar(a, "natacao", 800);
  r(a, "salvar()");
  const b = a.recarregar();
  assert.equal(r(b, "S.novos[0].manual"), true);
  assert.equal(r(b, "ativFeitas('natacao')"), 1);
  regras(b);
  for (const aba of ["inicio", "treino", "amigos", "calorias", "perfil"]) { b.clicar("ir", { v: aba }); textoLimpo(b, aba); }
});
test("Registrar · no teste grátis e em pausa conta para a meta", () => {
  const a = novo("S.testeAte = Date.now() + 86400000; S.pausa = 'semana'");
  registrar(a, "danca", 25);
  assert.equal(r(a, "ativFeitas('danca')"), 1);
  regras(a); textoLimpo(a);
});

/* ---------- natação e bicicleta ---------- */
test("Natação · piscina de 50 m, desfazer piscina e reload no meio", () => {
  const a = novo();
  treino(a, "natacao");
  a.clicar("runPiscTam", { v: "50" });
  for (let i = 0; i < 11; i++) a.clicar("runPis", { v: "1" });
  a.clicar("runPis", { v: "-1" });
  assert.equal(r(a, "cDist('natacao', 0)"), 500);
  r(a, "salvar()");
  const b = a.recarregar();
  assert.equal(r(b, "cDist('natacao', tempoRun())"), 500);
  min(b, 15);
  b.clicar("runFim");
  assert.match(modal(b), /500 m \(10 piscinas de 50 m\)/);
  b.clicar("runOk");
  assert.equal(r(b, "ativFeitas('natacao')"), 1);
  regras(b);
});
test("Natação · não deixa piscinas negativas nem tamanho inválido", () => {
  const a = novo();
  treino(a, "natacao");
  a.clicar("runPis", { v: "-1" });
  a.clicar("runPiscTam", { v: "33" });
  assert.equal(r(a, "S.run.voltas || 0"), 0);
  assert.equal(r(a, "S.run.pisc || 25"), 25);
  textoLimpo(a);
});
test("Natação · águas abertas usa distância simulada e conta", () => {
  const a = novo();
  cardio(a, "natacao", 16, () => a.clicar("runModo", { v: "aberta" }));
  assert.equal(r(a, "ativFeitas('natacao')"), 1);
});
test("Natação · ritmo em min/100 m bate com a conta", () => {
  const a = novo();
  treino(a, "natacao");
  for (let i = 0; i < 4; i++) a.clicar("runPis", { v: "10" });
  min(a, 20);
  r(a, "desenhar(true)");
  assert.equal(r(a, "cRitmo('natacao', tempoRun(), cDist('natacao', tempoRun()))"), "2:00");
  assert.match(tela(a), /min\/100 m/);
  assert.doesNotMatch(tela(a), /min\/km/);
});
test("Bicicleta · na rua conta por 3 km e mostra velocidade coerente", () => {
  const a = novo();
  treino(a, "bike");
  min(a, 12);
  r(a, "desenhar(true)");
  const v = Number(r(a, "cRitmo('bike', tempoRun(), cDist('bike', tempoRun()))").replace(",", "."));
  const km = r(a, "cDist('bike', tempoRun())") / 1000;
  assert.ok(Math.abs(v - km / 0.2) < 0.1, `velocidade ${v} para ${km} km em 12 min`);
  a.clicar("runFim"); a.clicar("runOk");
  assert.equal(r(a, "ativFeitas('bike')"), 1);
});
test("Corrida · trocar para a esteira no meio passa a contar por tempo; 19 min não contam, 20 contam", () => {
  const a = novo();
  treino(a, "corrida");
  a.clicar("runModo", { v: "esteira" });
  min(a, 19);
  a.clicar("runFim");
  assert.match(modal(a), /20 min/);
  a.clicar("fechar");
  min(a, 1);
  a.clicar("runFim");
  assert.match(modal(a), /Finalizar e registrar/);
  a.clicar("runOk");
  assert.equal(r(a, "ativFeitas('corrida')"), 1);
});
test("Sessões · modo inválido é ignorado", () => {
  const a = novo();
  treino(a, "corrida");
  a.clicar("runModo", { v: "indoor" });
  assert.equal(r(a, "S.run.modo"), undefined);
  textoLimpo(a);
});

/* ---------- sessão parcial ---------- */
for (const pk of ["corrida", "bike", "natacao", "danca"]) {
  test(`Parcial · ${pk} curta pode ser salva, não conta e a próxima sessão ainda conta`, () => {
    const a = novo();
    treino(a, pk);
    min(a, 2);
    a.clicar("runFim");
    assert.match(modal(a), /Salvar treino parcial/);
    a.clicar("runOk", { v: "parcial" });
    assert.equal(r(a, "S.novos[0].parcial"), true);
    assert.equal(r(a, `ativFeitas('${pk}')`), 0);
    const p = r(a, "pote()");
    if (pk === "natacao") cardio(a, pk, 16, () => a.clicar("runPis", { v: "10" }) || a.clicar("runPis", { v: "10" }));
    else cardio(a, pk, 25);
    assert.equal(r(a, `ativFeitas('${pk}')`), 1);
    assert.equal(r(a, "S.novos[1].extra"), undefined, "o treino de verdade não virou extra");
    assert.ok(r(a, "pote()") >= p);
    regras(a); textoLimpo(a);
  });
}
test("Parcial · sessão recém-iniciada não oferece parcial e encerrar não registra", () => {
  const a = novo();
  treino(a, "corrida");
  a.clicar("runFim");
  assert.doesNotMatch(modal(a), /Salvar treino parcial/);
  a.clicar("runOk");
  assert.equal(r(a, "S.novos.length"), 0);
});
test("Parcial · parcial forjada (sessão trocada) não é salva", () => {
  const a = novo();
  treino(a, "corrida");
  min(a, 3);
  a.clicar("runFim");
  r(a, "S.run = { ...S.run }");
  a.clicar("runOk", { v: "parcial" });
  assert.equal(r(a, "S.novos.length"), 0);
  assert.match(modal(a), /Confira o treino novamente/);
});
test("Parcial · etapas da dança avisam o mínimo antes de finalizar", () => {
  const a = novo();
  treino(a, "danca");
  const n = r(a, "S.run.lista.length");
  for (let i = 0; i < n; i++) a.clicar("runEtapa", { v: "1" });
  assert.match(tela(a), /só conta na semana a partir de 20 min/);
  min(a, 21);
  r(a, "desenhar(true)");
  assert.doesNotMatch(tela(a), /só conta na semana a partir/);
});

/* ---------- Termos e telas ---------- */
test("Termos · regra de registro depois e mínimos aparecem no Perfil", () => {
  const a = novo();
  a.clicar("ir", { v: "perfil" });
  const termos = r(a, "regrasContagem()") + r(a, "REGRA_MANUAL");
  assert.match(termos, /Natação: a partir de 500 m/);
  assert.match(termos, /O pote só recebe treinos acompanhados pelo app/);
  textoLimpo(a);
});
test("Telas · as cinco abas renderizam sem texto quebrado em vários estados", () => {
  const estados = ["", "S.testeAte = Date.now() + 86400000", "S.pausa = 'semana'", "S.plano = 'basico'", "S.entrada = { dias: 2 }", "S.mods = {}; S.metasAtuais = { g: 0, r: 1 }"];
  for (const e of estados) {
    const a = novo(e);
    for (const aba of ["inicio", "treino", "amigos", "calorias", "perfil"]) { a.clicar("ir", { v: aba }); textoLimpo(a, `${e} ${aba}`); regras(a, e); }
  }
});

/* ---------- passeio aleatório ---------- */
function acoes(html) {
  const l = [];
  for (const m of html.matchAll(/<(?:button|a|div|g|span|li|section|label|input)\b([^>]*?)\bdata-a="([^"]+)"([^>]*)>/g)) {
    const at = m[1] + m[3];
    if (/\sdisabled(?=[\s>=]|$)/.test(at)) continue;
    const d = {};
    for (const x of at.matchAll(/data-([a-z0-9]+)="([^"]*)"/g)) d[x[1]] = x[2].replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    l.push([m[2], d]);
  }
  return l;
}
/* botões que só fazem sentido num estado: se aparecem fora dele, a tela ficou velha */
const EXIGE = { pAdd: "S.tela === 'pers'", pAddAbre: "S.tela === 'pers'", runFim: "!!S.run", runPausa: "!!S.run", runPis: "!!S.run", runModo: "!!S.run", runEtapa: "!!S.run",
  finalizar: "!!S.wk", dmSer: "!!S.wk", qNext: "!!S.q" };
function telaCoerente(a, onde) {
  if (a.no("#dlg").open) return;
  for (const [acao] of acoes(tela(a))) if (EXIGE[acao]) assert.ok(r(a, EXIGE[acao]), `tela velha: "${acao}" visível com ${EXIGE[acao]} falso. ${onde}`);
}
function rnd(seed) { let s = seed; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; }
const PASSOS = +(process.env.PASSEIO_PASSOS || 250), VISTAS = new Set();
if (process.env.PASSEIO_COBERTURA) process.on("exit", () => require("fs").writeFileSync(process.env.PASSEIO_COBERTURA, [...VISTAS].sort().join(String.fromCharCode(10))));
const VALORES = ["", "0", "1", "12", "2,5", "40", "500", "1000", "-3", "abc", "   ", "99999", "<b>x</b>", "Treino \"A\" & B", "x".repeat(80), "18:30", "07:00", "1e3", "0,0001"];
const S_PERS = a => r(a, "S.tela === 'pers' && !!T.padd"), S_AC = a => r(a, "S.tela === 'acad'");
const EVITAR = new Set(["exportar", "sairDemo", "lado", "tema", "fonte"]);
for (const [nome, inicio] of [["conta nova", "novo"], ["conta de exemplo", "exemplo"], ["cadastro do zero", "zero"], ["teste grátis", "teste"],
  ["cadastro numa segunda", "zero?hoje=0"], ["cadastro numa quarta", "zero?hoje=2"], ["cadastro num domingo", "zero?hoje=6"]]) {
  const SEMENTES = process.env.PASSEIO_SEMENTES ? Array.from({ length: +process.env.PASSEIO_SEMENTES }, (_, i) => i * 31 + 3) : [1, 7, 42, 99, 2026];
  for (const seed of SEMENTES) {
    test(`Passeio · ${nome} · semente ${seed}: ${PASSOS} toques sem erro e com as regras valendo`, async () => {
      let a = inicio === "exemplo" ? abrirApp(undefined, "?demo=exemplo") : inicio.startsWith("zero") ? abrirApp(undefined, inicio.slice(4)) : novo(inicio === "teste" ? "S.testeAte = Date.now() + 7 * 86400000" : "");
      const sorte = rnd(seed), rastro = [];
      for (let i = 0; i < PASSOS; i++) {
        await new Promise(ok => setImmediate(ok));
        const dlg = a.no("#dlg").open;
        r(a, "if (S.wk && S.tela === 'treino') descanso()");
        const extras = ["#toast", "#desc"].filter(id => !a.no(id).hidden).map(id => a.no(id).innerHTML).join("") + (S_PERS(a) ? a.no("#plist").innerHTML : "") + (S_AC(a) ? a.no("#aclist").innerHTML : "");
        const l = acoes(dlg ? modal(a) : tela(a) + a.no("nav").innerHTML + extras).filter(([x]) => !EVITAR.has(x));
        const sorteio = sorte();
        if (sorteio < 0.06) { const ms = Math.floor(sorte() * 30) * 60000; a.avancar(ms); rastro.push(`+${ms / 60000}min`); continue; }
        if (sorteio < 0.08) { r(a, "salvar()"); a = a.recarregar(); rastro.push("recarregar"); regras(a, rastro.slice(-15).join(" > ")); continue; }
        if (sorteio < 0.22) {
          const campos = [...(dlg ? modal(a) : tela(a)).matchAll(/<(?:input|textarea)([^>]*)>/g)].map(m => m[1]).filter(x => !/type="(?:checkbox|radio|file)"/.test(x));
          if (campos.length) {
            const at = campos[Math.floor(sorte() * campos.length)], d = {}, v = VALORES[Math.floor(sorte() * VALORES.length)];
            for (const x of at.matchAll(/data-([a-z0-9]+)="([^"]*)"/g)) d[x[1]] = x[2];
            const id = (at.match(/id="([^"]+)"/) || [])[1];
            if (id) a.no("#" + id).value = v;
            rastro.push(`digita ${id || d.f || d.k}=${JSON.stringify(v).slice(0, 12)}`);
            try { if (d.f || d.k) a.preencher(d, v); } catch (e) { throw new Error(`erro ao digitar em ${rastro.slice(-15).join(" > ")}: ${e.stack}`); }
            regras(a, rastro.slice(-15).join(" > ")); textoLimpo(a, rastro.slice(-15).join(" > "));
            continue;
          }
        }
        if (!l.length) { if (dlg) { a.clicar("fechar"); rastro.push("fechar*"); } else { a.clicar("ir", { v: "inicio" }); rastro.push("inicio*"); } continue; }
        const [acao, dados] = l[Math.floor(sorte() * l.length)];
        rastro.push(acao + (dados.v ? ":" + dados.v : ""));
        const onde = rastro.slice(-15).join(" > ");
        const antes = r(a, "JSON.stringify({ tela: S.tela, persK: S.persK, padd: T.padd, semEd: S.semEd, dlg: document.querySelector('#dlg').open })");
        VISTAS.add(acao);
        try { a.clicar(acao, dados); } catch (e) { throw new Error(`erro em ${onde} | estado antes: ${antes}: ${e.stack}`); }
        regras(a, onde);
        textoLimpo(a, onde);
        telaCoerente(a, onde);
      }
    });
  }
}

/* ---------- ações raras que o passeio não alcança por sorteio ---------- */
test("Raras · carga muito alta pede confirmação e 'Está certo' registra a série", () => {
  const a = novo();
  treino(a, "academia");
  a.preencher({ k: "kg", e: "0", i: "0" }, "350");
  a.clicar("registrar", { e: "0", i: "0" });
  assert.match(modal(a), /Está certo\?/);
  a.clicar("certo", { e: "0", i: "0" });
  assert.equal(r(a, "S.wk.ser[0][0].ok"), true);
  assert.equal(r(a, "feitas()"), 1);
  textoLimpo(a);
});
test("Raras · 'Corrigir' na carga alta não registra", () => {
  const a = novo();
  treino(a, "academia");
  a.preencher({ k: "kg", e: "0", i: "0" }, "350");
  a.clicar("registrar", { e: "0", i: "0" });
  a.clicar("fechar");
  assert.equal(r(a, "feitas()"), 0);
});
test("Raras · a conta de exemplo não mostra aviso com Entendi", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  r(a, "S.nota = true; desenhar(true)");
  assert.doesNotMatch(tela(a), /Entendi|Suas respostas valem a partir de dezembro/);
  textoLimpo(a);
});
test("Raras · trocar entre os modos de demonstração mantém cada um no seu armazenamento", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  assert.doesNotThrow(() => a.clicar("contaNova"));
  assert.doesNotThrow(() => a.clicar("reiniciar"));
});
test("Raras · descanso: somar e tirar 30 s nunca fica negativo", () => {
  const a = novo();
  treino(a, "academia");
  a.preencher({ k: "kg", e: "0", i: "0" }, "40");
  a.clicar("registrar", { e: "0", i: "0" });
  if (!r(a, "!!S.rest")) return;
  for (let i = 0; i < 10; i++) a.clicar("rs", { v: "-30" });
  assert.ok(r(a, "S.rest === null || S.rest >= Date.now() - 1000"));
  a.clicar("rs", { v: "30" });
  textoLimpo(a);
});
test("Regressão · descartar ficha criada pela semana e continuar editando a semana não deixa o editor velho na tela", () => {
  const a = novo();
  a.clicar("semOpen");
  a.clicar("semDia", { d: "6" });
  a.clicar("semAtalho", { i: "6", k: "natacao", v: "criar" });
  assert.equal(r(a, "S.tela"), "pers");
  a.clicar("pAddAbre");
  a.clicar("ir", { v: "impacto" });
  assert.match(modal(a), /Sair da edição\?/);
  a.clicar("persSai");
  if (a.no("#dlg").open) a.clicar("fechar");
  assert.notEqual(r(a, "S.tela"), "pers");
  assert.doesNotMatch(tela(a), /data-a="pAdd/);
  assert.equal(r(a, "T.padd"), null);
  assert.doesNotThrow(() => a.clicar("pAdd", { v: "Borboleta educativo" }));
  telaCoerente(a, "regressão");
});

/* ---------- os 7 dias da semana: ?hoje=0..6 (segunda 09/11 a domingo 15/11) ---------- */
const dd2 = n => String(n).padStart(2, "0");
const ABAS = ["inicio", "treino", "amigos", "calorias", "perfil"];
for (let d = 0; d <= 6; d++) {
  test(`Dias · cadastro num(a) ${["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"][d]} (?hoje=${d})`, () => {
    const a = abrirApp(undefined, `?hoje=${d}`);
    assert.equal(r(a, "HOJE_D"), d);
    assert.equal(r(a, "DATA_CENARIO"), `${dd2(9 + d)}/11/2026`);
    assert.equal(r(a, "fimTeste()"), `${16 + d} de novembro`);
    r(a, `S.q = Object.assign(novoQ("ob"), {g:3,r:2,x:{pilates:1}}, {ong:"patas",i:7,disp:[0,1,2,3,4,5,6]})`);
    r(a, "montaSemana(S.q)");
    r(a, "S.q.i = passos().indexOf('lemb'); desenhar(true)");
    const conf = tela(a);
    if (d) assert.match(conf, /Esta semana:<\/b> \d+ treinos? até domingo/);
    else assert.doesNotMatch(conf, /Esta semana:/);
    r(a, "concluirQ(); desenhar(true)");
    /* proporcional sobre o total (6 × dias / 7, arredondado), com pelo menos 1 por atividade */
    const dias = 7 - d, esperado = d ? Math.min(6, Math.max(3, Math.round(6 * dias / 7))) : 6;
    assert.equal(r(a, "metaSemAtual()"), esperado, "meta da semana de entrada");
    assert.equal(r(a, "metaSem()"), 6);
    assert.equal(r(a, "S.entrada ? S.entrada.dias : 0"), d ? dias : 0);
    assert.equal(r(a, "renova()"), `${16 + d} de dezembro`);
    assert.equal(r(a, "S.cadastro"), `2026-11-${dd2(9 + d)}`);
    /* a semana montada no cadastro vira o compromisso, com os dias escolhidos */
    const plano = JSON.parse(r(a, "JSON.stringify(DIAS.map((_, i) => semPlano()[i]))"));
    assert.equal(plano.flat().length, 6, "semana montada");
    assert.equal(r(a, "S.disp.length"), 7);
    /* as cinco abas, a Minha semana e os dias que já passaram */
    for (const aba of ABAS) { r(a, `S.tela = "${aba}"; desenhar(true)`); textoLimpo(a, `dia ${d} ${aba}`); regras(a, `dia ${d} ${aba}`); }
    r(a, "S.tela = 'inicio'; desenhar(true)");
    assert.doesNotMatch(tela(a), /Teste grátis até/);
    a.clicar("semOpen");
    assert.match(tela(a), /Modelo semanal/);
    assert.doesNotMatch(tela(a), /já passou|já passaram/);
    a.clicar("semCancel");
    /* textos com o dia: artigo certo e data do próximo alarme */
    if (d) assert.match(r(a, "notaEntrada()"), new RegExp(`começou ${d >= 5 ? "no" : "na"} `));
    const amanha = (d + 1) % 7;
    r(a, `S.semana = Object.fromEntries(DIAS.map((_, i) => [i, i === ${amanha} || i === ${d} ? ["academia"] : []])); S.semAl = { ${amanha}: { academia: "07:00" } }; S.lemb = { mudo: false }`);
    assert.match(r(a, "alMotivo()"), new RegExp(`Próxima notificação: ${["segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado", "domingo"][amanha]}, ${10 + d} de novembro, às 07:00`));
    /* perfil: carência das metas com as datas do dia */
    r(a, "S.tela = 'perfil'; T.ps = 'metas'; desenhar(true)");
    assert.match(r(a, "perfil()"), new RegExp(`até ${16 + d} de novembro, dá para corrigir`));
    /* um treino de academia conta, o segundo no mesmo dia vira extra */
    r(a, "S.tela = 'treino'; desenhar(true)");
    escolherBase(a, "academia");
    ficha(a, "academia");
    if (a.no("#dlg").open) a.clicar("fechar");
    assert.equal(r(a, "ativFeitas('academia')"), 1);
    assert.equal(r(a, "S.novos[0].data"), `${dd2(9 + d)}/11`);
    ficha(a, "academia");
    if (a.no("#dlg").open) a.clicar("fechar");
    assert.equal(r(a, "ativFeitas('academia')"), 1);
    assert.equal(r(a, "S.novos.at(-1).extra"), true);
    regras(a, `dia ${d} depois dos treinos`);
    const b = a.recarregar();
    assert.equal(r(b, "metaSemAtual()"), esperado, "recarregar mantém a semana de entrada");
  });
}
test("Dias · valor inválido em ?hoje volta para sábado", () => {
  for (const q of ["?hoje=9", "?hoje=-1", "?hoje=abc", "?hoje=2.5", ""]) assert.equal(r(abrirApp(undefined, q), "HOJE_D"), 5, q);
});

/* ---------- P2: um teste por critério de aceitação ---------- */
test("P2-01 · aviso de meta alta, menor para quem está começando, sem bloquear", () => {
  const a = novo();
  assert.match(r(a, "metaAviso(5, 'nunca')"), /começando/);
  assert.equal(r(a, "metaAviso(5, 'mais')"), "");
  assert.match(r(a, "metaAviso(8, 'mais')"), /mais de um por dia/);
  assert.match(r(a, "metaAviso(8, 'mais')"), /Dá para seguir assim mesmo/);
});
test("P2-02 · passo da ONG sem teto e com ficha de cada ONG", () => {
  const a = abrirApp();
  r(a, "S.q = Object.assign(novoQ('ob'), { i: passos().indexOf('time') }); desenhar(true)");
  assert.doesNotMatch(tela(a), /teto/);
  a.clicar("ongInfo", { v: "mar" });
  assert.match(modal(a), /Como presta contas/);
  assert.match(modal(a), /limpeza de praias/);
});
test("P2-03 e P2-04 · as dúvidas dos planos listam as atividades escolhidas e explicam cada termo", () => {
  const a = novo(), h = r(a, "plDuvidas()");
  assert.match(h, /Pilates/);
  for (const t of ["Proteção de sequência", "Certificado", "Progressão de carga"]) assert.match(h, new RegExp(`<summary>${t}`));
  assert.match(h, /a proteção cobre essa semana/);
  assert.doesNotMatch(h, /Duelos|Desafio do porquinho/);
});
test("P2-05 · o cadastro pergunta os dias e grava o compromisso; o Início convida a escolher o primeiro treino", () => {
  const a = abrirApp();
  r(a, "S.q = novoQ('ob'); S.contaIniciada = true");
  assert.equal(r(a, "passos().includes('lemb')"), true);
  assert.equal(r(a, "passos().join()"), "obj,nome,exp,personal,metas,time,lemb,planos,conta");
  r(a, `Object.assign(S.q, { ong: "patas", g: 2, r: 1, x: {}, i: passos().indexOf("lemb") }); desenhar(true)`);
  assert.match(tela(a), /<h1 tabindex="-1">Seus dias</);
  assert.match(tela(a), /Só contam os treinos feitos nesses dias/);
  assert.doesNotMatch(tela(a), /Planejar depois|qAdiarSemana/);
  assert.match(tela(a), /Escolha pelo menos \d dias?\.[^]*data-ok="qNext" disabled/);
  for (const d of [0, 2, 5]) a.clicar("qDisp", { v: String(d) });
  assert.match(tela(a), /<section class="sdia" aria-label="Segunda-feira">/, "o treino aparece logo abaixo do dia");
  assert.doesNotMatch(tela(a), /<section class="sdia" aria-label="Terça-feira"/);
  assert.match(tela(a), /3 treinos por semana/);
  while (r(a, "!!S.q")) a.clicar("qNext");
  assert.deepEqual(JSON.parse(r(a, "JSON.stringify(S.disp)")), [0, 2, 5]);
  assert.equal(r(a, "Object.values(semPlano()).flat().length"), 3);
  assert.equal(r(a, "[1, 3, 4, 6].every(d => !semPlano()[d].length)"), true);
  assert.match(tela(a), /Escolha seu primeiro treino/);
  regras(a); textoLimpo(a);
});
test("P2-06 · sequência em semanas no quadro, no Início e no Progresso", () => {
  const a = novo("S.metasAtuais = { g: 1, r: 0 }; S.mods = {};");
  assert.match(r(a, "lousa()"), /semanas de sequência/);
  assert.equal(r(a, "seq()"), 0);
  ficha(a, "academia");
  assert.equal(r(a, "seq()"), 1);
  assert.match(tela(a), /1 semana seguida/);
  while (r(a, "!!S.fimT")) a.clicar(r(a, "S.fimT.ps[S.fimT.i]") === "nota" ? "fimDepois" : "fimProx");
  assert.match(tela(a), /Sequência: 1 semana com a meta cumprida/);
  r(a, "S.tela = 'progresso'; S.sub.progresso = 'semana'; desenhar(true)");
  assert.match(tela(a), /Meta cumprida: a sequência começou/);
  a.clicar("semInfo"); assert.match(modal(a), /Sequência: 1 semana<[^]*semanas seguidas com a meta cumprida/);
});
test("P2-07 · Minha semana se apresenta como modelo e não marca os dias que passaram", () => {
  const a = novo();
  a.clicar("semOpen");
  assert.match(tela(a), /Modelo semanal/);
  assert.doesNotMatch(tela(a), /já passou|já passaram/);
  assert.match(tela(a), /<strong>Sábado · hoje<\/strong>/);
});
test("P2-08 · revisão marca o que usa o joelho e troca por outro exercício", () => {
  const a = novo("S.saude = { lim: ['joelho'], em: '14/11/2026' }");
  treino(a, "academia");
  assert.match(modal(a), /Leg press 45°<span class="risco">Usa o joelho/);
  assert.doesNotMatch(modal(a), /value="0" checked/);
  /* P3-14: perna não tem troca do mesmo grupo que poupe o joelho; o item fica só desmarcado */
  assert.doesNotMatch(modal(a), /data-a="revTroca" data-i="0"/);
  assert.match(modal(a), /Não há troca do mesmo grupo muscular que poupe o joelho/);
  r(a, "fechaE(); trsDe('academia')[0].l[0] = { id: 'afundo-reverso-halteres', s: 3, r: 10 }; salvar()");
  treino(a, "academia");
  assert.match(modal(a), /data-a="revTroca" data-i="0"/);
  a.clicar("revTroca", { i: "0" });
  assert.match(modal(a), /Troca deste treino/);
  const nova = r(a, "T.revTroca[0]");
  assert.equal(r(a, `riscosDe('academia', { id: '${nova}' }).length`), 0);
  assert.equal(r(a, `EX['${nova}'].grupo`), "gl", "a troca é do mesmo grupo muscular");
  a.listas.set('[data-f="revItem"]:checked', [{ value: "0" }, { value: "1" }]);
  a.clicar("tRevisado");
  assert.equal(r(a, "S.wk.lista[0].id"), nova);
  assert.equal(r(a, "trsDe('academia')[0].l[0].id"), "afundo-reverso-halteres", "a ficha original continua igual");
});
test("P2-09 e P2-10 · Perfil chama a ONG de ONG e mostra o fim do teste, que saiu do Início", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000");
  assert.match(r(a, "perfil()"), /data-v="time"[^]*?>ONG</);
  assert.match(r(a, "perfil()"), /Teste grátis até 21 de novembro/);
  r(a, "S.tela = 'inicio'; desenhar(true)");
  assert.doesNotMatch(tela(a), /Teste grátis até|data-a="psAbre"/);
});
test("P2-11 · cadastro avisa e as metas do mês podem ser corrigidas nos 7 primeiros dias", () => {
  const a = abrirApp();
  r(a, "S.q = Object.assign(novoQ('ob'), { i: passos().indexOf('metas') }); desenhar(true)");
  assert.match(tela(a), /dá para ajustar estas metas por 7 dias/);
  const b = novo("S.cadastroD = 14");
  b.clicar("metaAtual", { k: "g", v: "1" });
  assert.equal(r(b, "metasAtuais().g"), 2);
  assert.equal(r(b, "ativMeta('academia') >= 1"), true);
  const c = novo();
  c.clicar("metaAtual", { k: "g", v: "1" });
  assert.equal(r(c, "metasAtuais().g"), 1, "sem cadastro recente, a meta do mês não muda");
});
test("P2-12 · um item por exercício: 'hundred' mostra 1 e a ficha não se repete na base", () => {
  const a = novo();
  const n = q => r(a, `exsDaAtiv("pilates").filter(e => exBase(e.id)?.equip === "pc" && norm(e.nome).includes("${q}")).length`);
  assert.equal(n("hundred"), 1);
  assert.equal(n("roll up"), 1);
  for (const k of ["academia", "funcional", "pilates"]) {
    const ids = JSON.parse(r(a, `JSON.stringify(exsDaAtiv("${k}").map(e => exCanon(e.id)))`));
    assert.equal(new Set(ids).size, ids.length, `duplicado em ${k}`);
  }
});
test("P2-13 · criar exercício pela busca e reutilizar", () => {
  const a = novo();
  a.clicar("tNovoZero", { v: "pilates" });
  a.clicar("pAddAbre");
  r(a, "T.pq = 'Prancha na parede'; document.querySelector('#plist').innerHTML = pLista()");
  assert.match(r(a, "pLista()"), /data-a="pCriar"/);
  a.clicar("pCriar");
  assert.equal(r(a, "persLista().some(it => exPor('pilates', it.id)?.nome === 'Prancha na parede')"), true);
  assert.equal(r(a, "exsDaAtiv('pilates').filter(e => e.nome === 'Prancha na parede').length"), 1, "fica disponível para outros treinos");
});
test("P2-14 · a mesma regra no Início e na aba Treino, escrita nos Termos", () => {
  const a = novo();
  ficha(a, "academia");
  assert.match(r(a, "treinosAba('academia')"), /Já contou hoje/);
  assert.match(r(a, "regrasContagem()"), /Cada atividade conta uma vez por dia/);
  ficha(a, "pilates");
  ficha(a, "pilates");
  assert.equal(r(a, "ativFeitas('pilates')"), 1);
  assert.equal(r(a, "S.novos.filter(n => n.tipo === 'pilates' && n.extra).length"), 1);
});
test("P2-15 · o teto mensal vem antes da divisão por treino", () => {
  const a = novo();
  const h = r(a, "plDuvidas()");
  assert.match(h, /soma até <b>R\$ \d+,\d\d por mês<\/b> na doação da Pote para a ONG, com qualquer meta\. Esse teto é dividido pelos treinos da meta/);
});
test("P2-16 · subir de plano vale na hora e a aba Carga abre", () => {
  const a = novo("S.plano = 'basico'; S.tela = 'progresso'; S.sub.progresso = 'carga';");
  a.clicar("planos");
  a.clicar("plSel", { v: "pro" });
  a.clicar("plTroca");
  assert.match(modal(a), /agora/);
  a.clicar("plTrocaOk");
  assert.equal(r(a, "S.plano"), "pro");
  assert.equal(r(a, "S.troca"), null);
  assert.equal(r(a, "S.tela"), "perfil");
  assert.equal(r(a, "temPro()"), true);
  const b = novo("S.plano = 'pro'");
  b.clicar("planos");
  b.clicar("plSel", { v: "basico" });
  b.clicar("plTrocaOk");
  assert.equal(r(b, "S.plano"), "pro", "descer fica para a renovação");
  assert.equal(r(b, "S.troca.plano"), "basico");
});
test("P2-17 · exercício de um aparelho entra num treino em 2 toques e filtra a busca", () => {
  const a = novo("ACAD.list.push({ id: 'eq1', nome: 'Leg press', exercicios: ['legpress', 'extensora'] })");
  a.clicar("acExAdd", { v: "extensora" });
  a.clicar("acExPara", { v: "t-academia" });
  assert.equal(r(a, "trsDe('academia')[0].l.some(it => it.id === 'extensora')"), true);
  assert.equal(r(a, "[...exsMinhaAcad()].sort().join()"), "extensora,leg");
  a.clicar("acExAdd", { v: "leg" });
  assert.match(modal(a), /Já tem este exercício/);
});
test("P2-18 · adicionar limitação nos Dados de saúde em 2 toques", () => {
  const a = novo();
  r(a, "S.tela = 'perfil'; T.ps = 'saude'; desenhar(true)");
  assert.match(r(a, "perfil()"), /data-a="saudeAdd" data-v="joelho"/);
  a.clicar("saudeAdd", { v: "joelho" });
  assert.deepEqual(JSON.parse(r(a, "JSON.stringify(S.saude.lim)")), ["joelho"]);
});
test("P2-19 · conta nova começa sem treinos salvos; o Refazer de quem já usa ainda traz o programa", () => {
  const a = abrirApp();
  r(a, `S.q = Object.assign(novoQ("ob"), { ong: "patas", exp: "nunca", obj: "forca", g: 2, r: 1, x: {}, i: 7, disp: [5, 6] })`);
  r(a, "montaSemana(S.q)");
  r(a, "concluirQ(); desenhar(true)");
  assert.equal(r(a, "S.treinos.length"), 0);
  assert.equal(r(a, "trsDe('academia').length"), 0);
  assert.equal(r(a, "salvar(); JSON.parse(localStorage.getItem('pote-movimento-v2')).treinos.length"), 0, "recarregar não cria treino");
  a.clicar("refazer");
  assert.equal(r(a, "S.q.exp"), "nunca", "Refazer traz as respostas");
  r(a, "S.q.exp = 'mais'; S.q.obj = 'forca'; S.q.g = 4; S.q.i = passos().indexOf('rec'); desenhar(true)");
  assert.match(tela(a), /O que muda agora/);
  assert.doesNotMatch(tela(a), /plano Pro/);
  r(a, "concluirQ(); desenhar(true)");
  assert.equal(r(a, "['Superior', 'Inferior'].every(n => trsDe('academia').some(t => t.nome === n))"), true);
});
test("P2-20 · uma aula de funcional de 50 min conta; 20 min ainda não", () => {
  const a = novo();
  r(a, "S.tela = 'treino'; S.sub.treino = 'funcional'; desenhar(true)");
  assert.match(tela(a), /data-a="aulaIni"/);
  a.clicar("aulaIni");
  min(a, 20);
  a.clicar("finalizar");
  assert.match(modal(a), /treinar por mais 10 min/);
  a.clicar("fechar");
  min(a, 30);
  a.clicar("finalizar");
  if (a.no("#dlg").open) a.clicar("fechar");
  assert.equal(r(a, "ativFeitas('funcional')"), 1);
  assert.match(r(a, "regrasContagem()"), /aula guiada, com 30 min/);
});
test("P2-21 · caminhada e corrida ficam na mesma aba, a um toque", () => {
  const a = novo();
  a.clicar("expOpen", { v: "corrida" });
  assert.match(tela(a), /data-a="livreIni"/);
  a.clicar("tipoRun", { v: "caminhada" });
  assert.match(tela(a), /Iniciar caminhada/);
});

/* ---------- P3 ---------- */
const passo = (a, p, extra = "") => r(a, `S.q = Object.assign(novoQ('ob'), ${extra || "{}"}, { i: passos().indexOf('${p}') }); desenhar(true)`);
test("P3-01 · treinos por semana começam zerados e nenhuma resposta mexe neles", () => {
  const a = abrirApp(), metas = () => [r(a, "S.q.g"), r(a, "S.q.r"), r(a, "qTot(S.q)")];
  passo(a, "obj"); a.clicar("qOp", { v: "correr" }); assert.deepEqual(metas(), [0, 0, 0]);
  r(a, "S.q.i = passos().indexOf('exp')"); a.clicar("qOp", { v: "nunca" }); assert.deepEqual(metas(), [0, 0, 0]);
  r(a, "S.q.i = passos().indexOf('metas')"); a.clicar("qMeta", { k: "r", v: "1" }); assert.match(tela(a), /data-a="qNext" disabled/, "um treino só não chega ao mínimo");
  a.clicar("qMeta", { k: "r", v: "1" }); assert.doesNotMatch(tela(a), /data-a="qNext" disabled/);
  r(a, "S.q.i = passos().indexOf('obj')"); a.clicar("qOp", { v: "gordura" }); assert.deepEqual(metas(), [0, 2, 2]);
});
test("P3-02 · sem jargão de protótipo na 1ª tela e no cartão Hoje", () => {
  const a = abrirApp();
  assert.doesNotMatch(tela(a), /elegíveis|simulad|cenário/);
  const b = novo();
  assert.doesNotMatch(r(b, "hojeCard()"), /cenário/);
  for (const v of ["impacto", "perfil", "progresso"]) { b.clicar("ir", { v }); assert.doesNotMatch(tela(b), /simulad|cenário/, v); }
});
test("Cadastro · não pergunta mais idade em faixas nem limitação, e a limitação segue no Perfil", () => {
  const a = abrirApp();
  assert.equal(r(a, "PASSOS_OB.join()"), "obj,nome,exp,personal,metas,time,lemb,planos,conta"); assert.equal(r(a, "PASSOS_PROX.join()"), "obj,exp,metas,rec");
  const b = novo("S.saude = { lim: ['joelho'], em: '01/11/2026' }"); r(b, "AC.refazer(); S.q.i = passos().length - 1; AC.qNext()");
  assert.equal(r(b, "S.q"), null); assert.equal(r(b, "S.saude.em"), "01/11/2026", "refazer o plano não mexe na limitação guardada");
});
test("P3-04 · o alarme é um interruptor nas duas telas", () => {
  const a = novo();
  a.clicar("semOpen"); a.clicar("semDia", { i: "6" }); a.clicar("semTog", { d: "6", v: "academia" });
  assert.match(tela(a), /role="switch" data-a="semAl"/);
  assert.doesNotMatch(tela(a), /horário vazio/);
  assert.match(r(a, "semOrdem(6, ['academia'], Object.assign(novoQ('ob'), { semAl: {} }))"), /role="switch" data-a="semAl"/);
});
test("P3-05 · a meta de calorias fica na aba Calorias, já com o objetivo da pessoa", () => {
  const a = novo("S.obj = 'forca'");
  assert.equal(r(a, "PASSOS_OB.includes('pronto')"), false, "o começo não pede peso nem altura");
  const t = r(a, "calMetaCampos({ obj: 'ganhar' })");
  for (const id of ["cpeso", "calt", "cidade"]) assert.match(t, new RegExp(`id="${id}"`));
  assert.match(t, /name="cobj" value="forca" checked/);   // as mesmas opções do cadastro, já na resposta da pessoa
  assert.equal((t.match(/name="cobj"/g) || []).length, 6);
  assert.match(r(a, "calMetaCampos({ obj: 'perder' })"), /value="gordura" checked/);
  assert.equal(r(a, "calMetaLer({ querySelector: s => ({ '#cpeso': { value: '70' }, '#calt': { value: '170' }, '#cidade': { value: '30' }, 'input[name=\"cobj\"]:checked': { value: 'massa' } })[s] || null }).perfil.obj"), r(a, "calObj('massa')"));
  assert.deepEqual(r(a, "JSON.stringify(calMetaLer({ querySelector: s => ({ '#cpeso': { value: '' }, '#calt': { value: '' }, '#cidade': { value: '' } })[s] || null }))"), JSON.stringify({ vazio: true }));
  assert.equal(r(a, "calMetaLer({ querySelector: s => ({ '#cpeso': { value: '20' }, '#calt': { value: '170' }, '#cidade': { value: '30' } })[s] || null }).erro[0]"), "cpeso");
  assert.equal(r(a, "calMetaLer({ querySelector: s => ({ '#cpeso': { value: '70,5' }, '#calt': { value: '170' }, '#cidade': { value: '30' }, 'input[name=\"csexo\"]:checked': { value: 'm' }, 'input[name=\"cobj\"]:checked': { value: 'manter' } })[s] || null }).perfil.peso"), 70.5);
  r(a, "S.cal = { dias: {}, perfil: { peso: 70, altura: 175, idade: 30, sexo: 'm', obj: 'manter', alvo: 70 } }");
  assert.ok(r(a, "calMeta()") > 1500);
});
test("P3-06 · a cena mostra o objeto das atividades da pessoa", () => {
  assert.equal(r(novo("S.metasAtuais = { g: 0, r: 0 }; S.mods = { pilates: 2, natacao: 1 };"), "objCena()"), "");
  assert.equal(r(novo("S.metasAtuais = { g: 0, r: 2 };"), "objCena()"), "tenis");
  assert.equal(r(novo(), "objCena()"), "halter");
});
test("P3-07 · a revisão leva ao Como fazer em 1 toque", () => {
  const a = novo("S.saude = { lim: ['joelho'], em: '14/11/2026' };");
  r(a, "T.revisaoTreino = trsDe('pilates')[0]; revisaoAbre()");
  assert.match(modal(a), /<summary>Como fazer<span class="sr"> Hundred/);
});
test("P3-08 · o cartão Hoje reflete o que foi feito e a corrida pausada", () => {
  const a = novo();
  registrar(a, "academia", 40);
  r(a, "S.pulHoje = ativsK()");
  const h = r(a, "hojeCard()");
  assert.doesNotMatch(h, /Hoje é dia livre/);
  assert.match(h, /Treino de hoje feito/);
  assert.match(h, /nesta semana/);
  const b = novo();
  treino(b, "corrida"); b.clicar("runPausa");
  assert.match(r(b, "hojeCard()"), /· pausada/);
});
test("P3-09 · concordância no singular", () => {
  const a = novo();
  assert.match(r(a, "semTx(['08/11', 0, 1, 'atual'])"), /0 de 1 treino da meta/);
});
test("P3-10 · o mínimo aparece ao iniciar a sessão", () => {
  const a = novo();
  treino(a, "academia");
  assert.match(tela(a), /Para contar: todas as \d+ séries e \d+ min de treino/);
});
test("P3-11 · o pote aguarda quando o pote ainda está vazio", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000;");
  a.clicar("ir", { v: "impacto" });
  assert.match(tela(a), /<span class="sr">Treinos: aguardando, depois do teste<\/span>/);
});
test("P3-12, P3-13 e P3-23 · tema do celular e Refazer com as respostas", () => {
  const a = novo("S.obj = 'forca'; S.exp = 'exp';");
  assert.equal(r(a, "zero().tema"), "sistema");
  assert.equal(r(a, "novoQ('prox').obj"), "forca");
});
test("P3-15 · Cancelar com mudança pede confirmação", () => {
  const a = novo();
  a.clicar("semOpen"); a.clicar("mudo"); a.clicar("semCancel");
  assert.match(modal(a), /Descartar alterações\?/);
  assert.match(modal(a), /silenciar ou reativar as notificações/);
  assert.equal(r(a, "S.tela"), "semana");
  a.clicar("semCancel", { ok: "1" });
  assert.notEqual(r(a, "S.tela"), "semana");
  const b = novo();
  b.clicar("semOpen"); b.clicar("semCancel");
  assert.notEqual(r(b, "S.tela"), "semana", "sem mudança, sai direto");
});
test("P3-16 e P3-36 · remover sempre confirma e fala em treino", () => {
  const a = novo();
  const id = r(a, "trsDe('academia')[0].id");
  a.clicar("tDel", { v: id });
  assert.match(modal(a), /Remover treino/);
  assert.doesNotMatch(modal(a), /ficha/);
  assert.equal(r(a, `S.treinos.some(t => t.id === "${id}")`), true);
});
test("P3-17 · o aviso do editor some ao adicionar", () => {
  const a = novo();
  a.clicar("tNovoZero", { v: "academia" });
  a.clicar("persBack");
  assert.match(r(a, "T.perr"), /Adicione pelo menos/);
  r(a, "S.tela = 'pers'"); a.clicar("pAdd", { v: "supreto" });
  assert.equal(r(a, "T.perr"), null);
});
test("P3-18 · a duração estimada depende das séries", () => {
  const a = novo();
  assert.notEqual(r(a, "minEx([{ n: 2, desc: 60 }])"), r(a, "minEx(Array(5).fill({ n: 3, desc: 60 }))"));
});
test("P3-19 · adicionar no Explorar pergunta os dias", () => {
  const a = novo();
  a.clicar("expOpen", { v: "natacao" });
  a.clicar("expAdd", { v: "r-natacao-0" });
  assert.match(modal(a), /Em quais dias você faz este treino\?/);
});
test("P3-20 · o balão do porquinho segue a última ação e expira", () => {
  const a = novo("S.ultimoTreino = { nome: 'Aula de dança', valor: 0, ong: 'patas', motivo: 'x' };");
  treino(a, "funcional"); a.clicar("descartar"); a.clicar("descartaOk");
  assert.match(r(a, "falaPosTreino()"), /descartado/);
  assert.doesNotMatch(r(a, "falaPosTreino()"), /Aula de dança/);
  a.clicar("ir", { v: "impacto" });
  assert.equal(r(a, "S.ultimoTreino"), null);
});
test("Planos · só mensais, com o preço dos três sempre à vista", () => {
  const a = novo();
  for (const p of ["basico", "pro", "solidario"]) { r(a, `S.planoSel = "${p}"`); const t = r(a, "planosHtml('perfil')");
    assert.match(t, /Básico<\/span><b>R\$ 23<[^]*Pro<\/span><b>R\$ 29<[^]*Solidário<\/span><b>R\$ 39</); assert.doesNotMatch(t, /anual|por ano|\/ano|data-a="ciclo"/i); }
});
test("P3-22 · a ONG começa em branco, e dá para trocar", () => {
  const a = abrirApp();
  passo(a, "time");
  assert.equal(r(a, "S.q.ong"), null); assert.doesNotMatch(tela(a), /Conhecer a/);
  a.clicar("qOng", { v: "patas" }); assert.match(tela(a), /Conhecer a Patas Felizes/);
  a.clicar("qOng", { v: "mar" });
  assert.match(tela(a), /Conhecer a Mar Limpo/);
});
test("P3-24 · erro de carga claro e os dois campos marcados", () => {
  const a = novo();
  treino(a, "academia");
  r(a, "const s = S.wk.ser[0][0]; s.kg = 'abc'; s.reps = ''; registrar(0, 0)");
  assert.match(r(a, "S.wk.er"), /A carga precisa ser um número/);
  assert.match(r(a, "S.wk.er"), /Preencha as repetições/);
  assert.deepEqual(JSON.parse(r(a, "JSON.stringify(S.wk.erK)")), ["kg", "reps"]);
});
test("P3-25 · a corrida conta 3 s antes de gravar", () => {
  const a = novo();
  a.clicar("tComeca", { v: "t-corrida" });
  assert.equal(r(a, "S.run.cont"), true);
  assert.match(tela(a), /Começa em 3/);
  assert.equal(r(a, "tempoRun()"), 0);
  a.avancar(3500);
  assert.equal(r(a, "runCont()"), 0);
  assert.ok(r(a, "tempoRun()") > 0 && r(a, "tempoRun()") < 1);
});
test("P3-26 · aviso no fim de uma etapa por tempo", () => {
  const a = novo();
  treino(a, "corrida");
  assert.match(r(a, "etapaTempoTx()"), /Faltam 5:00 nesta etapa/);
  min(a, 5);
  assert.equal(r(a, "etapaAnda()"), true); assert.equal(r(a, "S.run.etapa"), 1, "a etapa passa sozinha");
  assert.match(r(a, "etapaTempoTx()"), /Faltam (20:00|19:5\d) nesta etapa/);
});
test("P3-27 · a conta de exemplo tem o Corpo todo A", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  assert.ok(r(a, "trsDe('academia').map(t => t.nome).join()").includes("Corpo todo A"));
});
test("P3-28 · nome vazio na Minha academia mostra o erro", () => {
  const a = novo();
  r(a, "T.ac = { st: 'corrigir', livre: '' }; AC.acLivre()");
  assert.equal(r(a, "T.ac.livreErr"), true);
});
test("P3-29 · o limite do Básico aparece antes, com link para os planos", () => {
  const a = novo("S.plano = 'basico';");
  r(a, "S.novoK = 'academia'");
  assert.match(r(a, "novoOpcoes('academia')"), /Plano Básico: \d de 3 treinos seus.*data-a="planos"/);
});
test("Progresso · remove o Desafio do Porquinho e mantém Liga e meta coletiva", () => {
  const a = novo("S.duelo = true");
  a.clicar("ir", { v: "progresso" });
  assert.doesNotMatch(tela(a), /Desafio do porquinho|Aceitar o desafio|dueloSai/i);
  assert.doesNotMatch(r(a, "liga()"), /Desafio do porquinho/);
  assert.match(r(a, "liga()"), /ninguém desce dela/);
  assert.doesNotMatch(r(a, "liga()"), /voltam para a liga anterior/);
  assert.match(r(a, "times()"), /Meta coletiva/);
});
test("P3-32 · os detalhes do pote explicam os treinos de outubro", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  assert.match(r(a, "seuPote()"), /Por isso há treinos do fim de outubro/);
  assert.doesNotMatch(r(a, "seuPote()"), /Extrato por treino/);
});
test("P3-34 · não deixa dois treinos com o mesmo nome", () => {
  const a = novo();
  a.clicar("tNovoZero", { v: "academia" });
  r(a, "S.tela = 'pers'"); a.clicar("pAdd", { v: "supreto" });
  a.preencher({ f: "tnome" }, "Corpo todo B");
  a.clicar("persBack");
  assert.match(r(a, "T.perr"), /Já existe um treino chamado/);
  assert.equal(r(a, "S.tela"), "pers");
});
test("P3-35 · Repetir metas diz o que faz", () => {
  const a = novo();
  a.clicar("ir", { v: "perfil" }); a.clicar("psAbre", { v: "metas" });
  assert.match(tela(a), /Ligado: em janeiro, as metas de dezembro continuam iguais/);
});
test("Repetir metas · fala do mês que vem, e a correção dos 7 primeiros dias vale também para ele", () => {
  const a = novo();
  a.rodar("S.contaExemplo = false; S.cadastro = DATA_TREINO_ISO; S.metasAtuais = { g: 2, r: 1 }; S.mods = {}; S.prox = { g: 2, r: 1, x: {} }; S.fixo = true; T.ps = null");
  a.clicar("ir", { v: "perfil" }); a.clicar("psAbre", { v: "metas" });
  assert.match(tela(a), /Ligado: em dezembro, as metas de novembro continuam iguais/);
  a.clicar("metaAtual", { k: "g", v: "1" });
  assert.equal(r(a, "S.metasAtuais.g + '/' + S.prox.g"), "3/3");
  a.rodar("S.prox = { g: 4, r: 0, x: {} }"); a.clicar("metaAtual", { k: "g", v: "-1" });
  assert.equal(r(a, "S.metasAtuais.g + '/' + S.prox.g"), "2/4");
  assert.match(tela(a), /Ligado: em janeiro, as metas de dezembro continuam iguais/);
});
test("P3-38 · toque duplo ao finalizar não mostra erro", () => {
  const a = novo();
  treino(a, "corrida"); min(a, 21); a.clicar("runFim"); a.clicar("runOk");
  a.clicar("runOk");
  assert.doesNotMatch(modal(a), /O treino ou o valor mudou/);
});
test("P3-39 · o editor de corrida fala em etapa e repetição", () => {
  const a = novo();
  const h = r(a, "rotCard('corrida', etNorm({ nome: 'Tiros', v: 4, u: '× 400 m' }), 0, 1)");
  assert.match(h, /Adicionar repetição/);
  assert.match(h, /Recuperação/);
  assert.doesNotMatch(h, /Adicionar série|Descanso:/);
});
test("P3-31 · a conta de exemplo tem a mesma meta em todas as semanas de novembro", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  const sem = JSON.parse(r(a, "JSON.stringify(semanas().filter(s => ['01/11', '08/11', '15/11'].includes(s[0])))"));
  assert.deepEqual(sem.map(s => s[2]), [42, 42, 42]);
  assert.equal(r(a, "FEITOS.filter(f => ['26/10','27/10','28/10','29/10','30/10','31/10','01/11'].includes(f[0])).length"), 42);
  assert.equal(r(a, "FEITOS.filter(f => ['02/11','03/11','04/11','05/11','06/11','07/11','08/11'].includes(f[0])).length"), 40);
  r(a, "S.semG = semanas().findIndex(s => s[0] === '08/11'); S.tela = 'progresso'; S.sub.progresso = 'hist'; desenhar(true)");
  assert.match(tela(a), /<td>Natação<\/td><td>5 de 6<\/td><td>1<\/td>/);
});

test("Progresso · mostra as últimas quatro semanas, com a atual", () => {
  const a = abrirApp(undefined, "?demo=exemplo");
  a.clicar("ir", { v: "progresso" }); a.clicar("progAbre", { v: "hist" });
  const datas = [...tela(a).matchAll(/<span class="d" aria-hidden="true">([^<]+)<\/span>/g)].map(m => m[1]);
  assert.deepEqual(datas, ["15 nov", "8 nov", "1 nov", "25 out"].map(d => d.replace(" ", "\u00a0")));
  const antiga = String(r(a, "semanas().findIndex(s => s[0] === '25/10')"));
  a.clicar("sem", { i: antiga });
  assert.ok(tela(a).includes('id="sem-detalhe-' + antiga + '"><p'));

  const b = novo("S.novos.push({ data: '14/11', nome: 'Pilates', tipo: 'pilates', ong: S.ong })");
  b.clicar("ir", { v: "progresso" }); b.clicar("progAbre", { v: "hist" });
  assert.equal((tela(b).match(/data-a="sem" /g) || []).length, 1);
});

/* ---------- auditoria 2: P1 e P2 ---------- */
test("A2 P1-01 · com troca agendada no teste, o aviso de cobrança mostra o plano novo", () => {
  const a = novo("S.testeAte = Date.now() + 5 * 86400000; S.plano = 'pro'; S.troca = { plano: 'basico' }");
  assert.doesNotMatch(tela(a), /primeira cobrança/);
  r(a, "S.tela = 'perfil'; desenhar(true)");
  a.clicar("psAbre", { v: "plano" });
  assert.match(tela(a), /primeira cobrança, de R\$ 23 por mês, do Básico/);
  assert.doesNotMatch(tela(a), /primeira cobrança, de R\$ 29/);
  textoLimpo(a);
});
test("A2 P2-01 · a meta de entrada é proporcional ao total, não à cheia", () => {
  const a = abrirApp(undefined, "?hoje=2");
  r(a, `S.q = Object.assign(novoQ("ob"), {g:2,r:1,x:{pilates:1,natacao:1}}, {ong:"patas",i:7,disp:[1,3,5]})`);
  r(a, "montaSemana(S.q)");
  r(a, "S.q.i = passos().indexOf('lemb'); desenhar(true)");
  assert.match(tela(a), /Esta semana:<\/b> 4 treinos até domingo\. Depois, 5 por semana\./);
  r(a, "concluirQ(); desenhar(true)");
  assert.equal(r(a, "metaSemAtual()"), 4);
  assert.equal(r(a, "metaSem()"), 5);
  regras(a); textoLimpo(a);
});
test("A2 P2-01 · quando não dá para ser menos, a semana de entrada já vale a meta toda", () => {
  const a = abrirApp(undefined, "?hoje=5");
  r(a, `S.q = Object.assign(novoQ("ob"), {g:1,r:1,x:{}}, {ong:"patas",i:7,disp:[5,6]})`);
  r(a, "montaSemana(S.q)");
  r(a, "S.q.i = passos().indexOf('lemb'); desenhar(true)");
  assert.match(tela(a), /Esta semana:<\/b> 2 treinos até domingo\.</);
  assert.doesNotMatch(tela(a), /proporcional/);
});
test("A2 P2-02 · na semana de entrada, a sugestão prefere os dias que faltam, sem deixar dia escolhido livre", () => {
  const a = abrirApp(undefined, "?hoje=2");
  r(a, `S.q = Object.assign(novoQ("ob"), {g:2,r:1,x:{pilates:1,natacao:1}}, {ong:"patas",i:7,disp:[1,3,5]})`);
  r(a, "montaSemana(S.q)");
  assert.equal(r(a, "S.q.semana[1].length"), 1);
  assert.equal(r(a, "S.q.semana[3].length + S.q.semana[5].length"), 4);
});
test("A2 P2-05 · conta nova: o dia pede para escolher treino e Meus treinos mostra recomendados e criar do zero", () => {
  const a = abrirApp(undefined, "?hoje=0");
  r(a, `S.q = Object.assign(novoQ("ob"), {obj:"forca",exp:"mais",g:5,r:0,x:{}}, {ong:"patas",i:7,disp:[0,1,2,3,4]})`);
  r(a, "montaSemana(S.q)");
  r(a, "concluirQ(); desenhar(true)");
  assert.deepEqual(JSON.parse(r(a, "JSON.stringify([0,1,2,3,4].map(d => trDoDia('academia', d) || null))")), [null, null, null, null, null]);
  assert.match(tela(a), /data-a="primeiro">Escolher treino</);
  a.clicar("expOpen", { v: "academia" });
  assert.equal(r(a, "S.tela"), "explorar");
  a.clicar("hojeIr", { v: "academia" });
  assert.equal(r(a, "S.tela"), "treino");
  assert.match(tela(a), /Escolha seu primeiro treino/);
  assert.match(tela(a), /data-a="expOpen" data-v="academia" data-de="treino"/);
  assert.match(tela(a), /data-a="tNovoZero" data-v="academia"/);
  a.clicar("expOpen", { v: "academia", de: "treino" });
  a.clicar("expAdd", { v: "p-academia" });
  if (a.no("#dlg").open) a.clicar("fechar");
  a.clicar("expVolta");
  assert.match(tela(a), /Seus treinos/); assert.match(tela(a), /data-a="tComeca"/);
  assert.equal(r(a, "trDoDia('academia', 0)?.pk"), "academia");
  regras(a); textoLimpo(a);
});
test("A2 P2-03 · no Básico, os treinos prontos intermediários ficam travados", () => {
  const a = novo("S.plano = 'basico'");
  a.clicar("expOpen", { v: "academia" });
  assert.match(tela(a), /Intermediário/);
  assert.match(tela(a), /No Básico, os treinos prontos são os de iniciante/);
  a.clicar("expAdd", { v: "r-academia-0" });
  assert.equal(r(a, "trsDe('academia').some(t => t.orig === 'r-academia-0')"), false);
  a.clicar("expOpen", { v: "academia" });
  a.clicar("expAdd", { v: "r-academia-1" });
  assert.equal(r(a, "trsDe('academia').some(t => t.orig === 'r-academia-1')"), true);
  assert.equal(r(a, "JSON.stringify(recomenda({g:5,r:2,exp:'mais',obj:'correr',plano:'basico'}))").includes('"g":"Corpo todo A/B","r":"Do zero aos 5 km"'), true);
  assert.equal(r(a, "recomenda({g:5,r:2,exp:'mais',obj:'correr',plano:'pro'}).g"), "Push·Pull·Legs");
});
test("A2 P2-06 · treino curto só conta com 6 séries e depois de 15 min", () => {
  const a = novo();
  r(a, "S.treinos.push({ id: 't-um', pk: 'academia', nome: 'Só um', de: '14/11', l: copia(trsDe('academia')[0].l.slice(0, 2)) }); desenhar(true)"); assert.ok(r(a, "faltaSerL([{ ...exPor('academia', 'leg'), n: 3 }])") > 0);
  treino(a, "um");
  assert.match(tela(a), /Para contar: todas as \d séries e 15 min de treino/);
  a.clicar("dmSer"); min(a, 9); a.clicar("finalizar");
  assert.match(modal(a), /Ainda não dá para contar/);
  assert.equal(r(a, "S.novos.length"), 0);
  a.clicar("fechar"); min(a, 7); a.clicar("finalizar");
  assert.equal(r(a, "S.novos.filter(n => !n.parcial && !n.extra).length"), 1);
  regras(a);
});
test("A2 P2-07 · natação com ritmo impossível não conta", () => {
  const a = novo();
  treino(a, "natacao");
  r(a, "S.run.pisc = 50; S.run.voltas = 10; desenhar()");
  a.avancar(5000);
  r(a, "desenhar()");
  assert.match(tela(a), /Menos de 1 min por 100 m não é um ritmo possível/);
  a.clicar("runFim");
  assert.match(modal(a), /não é um ritmo possível/);
  assert.doesNotMatch(modal(a), /Finalizar e registrar/);
  a.clicar("fechar"); min(a, 9); a.clicar("runFim");
  assert.match(modal(a), /Finalizar e registrar/);
  a.clicar("runOk");
  assert.equal(r(a, "ativFeitas('natacao')"), 1);
  regras(a);
});

/* ---------- auditoria 2: P3 ---------- */
const fs = require("node:fs"), path = require("node:path");
const exemploNo = h => { const a = abrirApp(undefined, `?demo=exemplo&hoje=${h}`); a.rodar("desenhar(true)"); return a; };
test("A3 P3-01, 02 e 03 · limitações em lista, revisão sem promessa vazia e região que o app não reconhece", () => {
  const a = novo("S.saude = { lim: ['joelho', 'punho'], em: '14/11/2026' }");
  assert.equal(r(a, "listaE(['joelho', 'punho', 'ombro'])"), "joelho, punho e ombro");
  treino(a, "pilates");
  assert.match(modal(a), /joelho e punho/);
  assert.doesNotMatch(modal(a), /começam desmarcados/);
  assert.match(modal(a), /O app não reconhece “punho” nos exercícios/);
});
test("A3 P3-04 · Início diz 'Pilates da semana feito'", () => {
  const a = novo();
  r(a, "S.novos.push({ tipo: 'pilates', nome: 'Pilates solo', data: DATA_CENARIO.slice(0, 5) }); S.tela = 'inicio'; desenhar(true)");
  assert.equal(r(a, "ativFeitas('pilates') >= ativMeta('pilates')"), true);
  assert.match(tela(a), /Pilates da semana feito/);
  assert.doesNotMatch(tela(a), /Pilates da semana feita/);
});
test("A3 P3-16 · busca de aparelhos com '1 exercício'", () => {
  const a = novo();
  const um = r(a, "EQ.lista.find(x => x.exercicios.length === 1)?.nome || ''");
  assert.ok(um, "existe aparelho com 1 exercício no catálogo");
  r(a, `T.ac = { cq: ${JSON.stringify(um)} }`);
  assert.match(r(a, "acCat()"), /· 1 exercício</);
  assert.doesNotMatch(r(a, "acCat()"), /· 1 exercícios/);
});
test("A3 P3-06 · preço do plano num formato só, sem centavos", () => {
  const a = novo();
  r(a, "S.tela = 'perfil'; desenhar(true)"); a.clicar("psAbre", { v: "plano" });
  assert.match(tela(a), /R\$ 29 por mês/); assert.doesNotMatch(tela(a) + modal(a), /por ano|anual|[123]9,\d\d/);
});
const NIVEL_DO = a => r(a, "[...NIVEL_INTER].join('|')");
test("A3 P3-08 · um nome só para cada treino de corrida", () => {
  const a = novo();
  const doPrograma = r(a, "JSON.stringify(Object.values(PROGS).flatMap(p => p[1].map(([n]) => n)))");
  assert.match(doPrograma, /Ritmo de prova/);
  assert.ok(NIVEL_DO(a).includes("Ritmo para os 5 km"));
  assert.ok(!NIVEL_DO(a).includes("Ritmo de prova"), "o treino do Explorar tem nome próprio");
});
test("A3 P3-09 e P3-18 · registro posterior explica o limite e a pausa", () => {
  const a = novo("S.pausa = 'semana'");
  r(a, "S.tela = 'inicio'; desenhar(true)");
  a.clicar("regFeito", { v: "pilates" });
  assert.match(modal(a), /Só dá para registrar o treino do dia/);
  assert.match(modal(a), /Com a pausa ligada, a sequência fica parada/);
  assert.doesNotMatch(modal(a), /para a sequência\./);
});
test("A3 P3-11 · sem pendência, o botão vira registro de treino extra", () => {
  const a = novo();
  r(a, "S.tela = 'inicio'; desenhar(true)");
  assert.match(tela(a), /data-a="(regFeito|treinei)"[^>]*>.*(Já treinei|Treinei essa atividade)/);
  r(a, "regPendentes().forEach(k => S.novos.push({ tipo: k === 'academia' ? 'gym' : k === 'corrida' ? 'run' : k, nome: 'Registro', data: DATA_CENARIO.slice(0, 5), manual: true })); desenhar(true)");
  assert.equal(r(a, "regPendentes().length"), 0);
  assert.match(tela(a), /data-a="regFeito"[^>]*>.*Já treinei</);
  a.clicar("regFeito"); assert.match(modal(a), /entra como extra/);
});
test("A3 P3-12, 13 e 26 · conta de exemplo segue o dia escolhido", () => {
  for (const h of [0, 1, 2, 3, 4, 5, 6]) {
    const a = exemploNo(h);
    assert.equal(r(a, "semN()"), 6 * h, `semana com 6 por dia antes de hoje (hoje=${h})`);
    assert.equal(r(a, "ptsSem() % 50"), 0, "pontos múltiplos de 50");
    assert.equal(r(a, "FEITOS.some(f => f[0] >= DATA_CENARIO.slice(0, 5) && f[0].endsWith('/11') && f[0] > '08/11' && f[0] >= DATA_CENARIO.slice(0, 5))"), false, "nada de hoje em diante");
    regras(a);
  }
});
test("A3 P3-14 · trocas só do mesmo grupo e sem a região", () => {
  for (const lim of ["joelho", "ombro", "lombar"]) {
    const a = novo(`S.saude = { lim: ['${lim}'], em: '14/11/2026' }`);
    /* em quatro partes: cada chamada tem 2 s, e a base cresceu */
    let ruins = 0;
    for (let p = 0; p < 4; p++) ruins += r(a, "exsDaAtiv('academia').filter((_, i) => i % 4 === " + p + ").filter(e => riscosDe('academia', { id: e.id }).length).map(e => [e.id, altSegura('academia', [{ id: e.id }], 0)]).filter(([x, y]) => y && (riscosDe('academia', { id: y }).length || EX[FICHA_BASE[y] || y].grupo !== EX[FICHA_BASE[x] || x].grupo)).length");
    assert.equal(ruins, 0, lim);
  }
  const b = novo("S.saude = { lim: ['ombro'], em: '14/11/2026' }");
  assert.ok(r(b, "riscosDe('academia', { id: 'barrafixa' }).length + riscosDe('academia', { id: exsDaAtiv('academia').find(e => /Barra Fixa/.test(EX[e.id]?.nome || ''))?.id || 'x' }).length") > 0);
});
test("A3 P3-15 · nome do catálogo com um parêntese só", () => {
  const a = novo();
  assert.equal(r(a, "exName('remuni')"), "Remada unilateral (serrote, halteres)");
  assert.equal(r(a, "exName('pulley')"), "Tríceps pulley (barra, polia/cabo)");
});
test("A3 P3-17, 20 e 21 · pausa no teste, exportação legível e exclusão", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000");
  a.clicar("pausar");
  assert.match(modal(a), /O teste grátis continua correndo durante a pausa/);
  const d = r(a, "JSON.stringify(dadosLegiveis())");
  assert.match(d, /"treinosRegistrados"/);
  assert.match(d, /"metasPorSemana"/);
  assert.doesNotMatch(d, /"paleta2"/);
  a.clicar("excluir");
  assert.match(modal(a), /excluir a conta não cancela a cobrança/);
});
const ateConta = a => { r(a, `S.contaIniciada = true; S.q = Object.assign(novoQ("ob"), { obj: "saude", exp: "ini", ong: "patas", g: 2, r: 1, disp: [0, 2, 4] }, { i: passos().indexOf("conta") }); S.q.semana = semSugere(S.q, S.q.disp); desenhar(true)`); };
test("Primeiro acesso · Entrar fica no começo; criar conta vem no fim, com quatro métodos e saída", () => {
  const a = abrirApp();
  assert.match(tela(a), /<h1 tabindex="-1">Você treina, a Pote doa</);
  assert.match(tela(a), /data-a="abreOk">Começar<\/button><button class="btn jaconta" data-a="contaModo" data-v="entrar">Já tem uma conta\? Clique aqui para entrar</); assert.doesNotMatch(a.no("header").innerHTML, /<button/);
  a.clicar("contaModo", { v: "entrar" });
  assert.match(tela(a), />Entre na sua conta<\/h1>/);
  assert.match(tela(a), /Entrar com Google/);
  a.clicar("contaMetodo", { v: "email" });
  assert.match(modal(a), /Abrir conta de exemplo/);
  a.clicar("fechar"); a.clicar("contaModo", { v: "criar" });
  assert.match(tela(a), /a Pote doa/, "voltar leva de novo ao começo");
  ateConta(a);
  assert.match(tela(a), /Crie sua conta/); assert.match(tela(a), /data-a="qNext">Agora não</);
  for (const [v, nome] of [["apple", "Apple"], ["google", "Google"], ["email", "e-mail"], ["telefone", "telefone"]]) {
    assert.ok(tela(a).includes(`Criar conta com ${nome}`));
    a.clicar("contaMetodo", { v }); assert.match(modal(a), /Salvar só neste aparelho/); a.clicar("fechar");
  }
  a.clicar("contaMetodo", { v: "google" }); a.clicar("contaLocal");
  assert.equal(r(a, "S.ob"), true);
  const b = abrirApp(); ateConta(b); b.clicar("qNext");
  assert.equal(r(b, "S.ob"), true, "dá para começar sem conta");
  b.clicar("ir", { v: "perfil" }); b.clicar("psAbre", { v: "conta" });
  assert.match(tela(b), /Criar conta com Apple/); b.clicar("contaMetodo", { v: "apple" });
  assert.doesNotMatch(modal(b), /contaLocal/);
  const c = abrirApp(); c.clicar("contaModo", { v: "entrar" }); c.clicar("contaMetodo", { v: "email" }); c.clicar("reiniciar");
  assert.equal(r(c, "location.search"), "demo=exemplo");
});
test("Plano · começa sem conta e retoma do mesmo passo", () => {
  const a = abrirApp();
  a.clicar("qOp", { v: "correr" }); a.clicar("qNext");
  sobreVoce(a); a.clicar("qNext"); r(a, "salvar()");
  assert.match(tela(a), /Qual seu ponto de partida\?/);
  const b = a.recarregar();
  assert.match(tela(b), /Qual seu ponto de partida\?/);
  assert.equal(r(b, "S.q.obj"), "correr", "o objetivo continua");
  const existente = novo();
  r(existente, "salvar()");
  assert.doesNotMatch(tela(existente.recarregar()), /Crie sua conta|Qual seu objetivo/);
});
test("Conta excluída · a tela de acesso continua visível ao reler os dados apagados", async () => {
  const a = novo();
  r(a, "salvar()");
  await r(a, "AC.excluiOk()");
  assert.match(tela(a), /a Pote doa/);
  assert.equal(r(a, "localStorage.getItem(KEY)"), null);

  r(a, "ler(); desenhar(true)");
  assert.equal(r(a, "S.ob"), false);
  assert.match(tela(a), /a Pote doa/);
  a.clicar("contaModo", { v: "entrar" });
  assert.match(tela(a), />Entre na sua conta<\/h1>/);
});
test("A3 P3-19 · meta coletiva na escala do ranking", () => {
  const a = novo();
  r(a, "S.tela = 'impacto'; S.sub.impacto = 'times'; desenhar(true)");
  assert.doesNotMatch(tela(a), /de 1\.000 treinos/);
});
test("A3 P3-22 · trocar o tamanho da piscina não muda o que já foi nadado", () => {
  const a = novo();
  treino(a, "natacao");
  r(a, "S.run.voltas = 4; desenhar()");
  a.clicar("runPiscTam", { v: "50" });
  assert.equal(r(a, "cDist('natacao', 0)"), 100);
  r(a, "S.run.voltas = 2");
  assert.equal(r(a, "cDist('natacao', 0)"), 200);
});
test("A3 P3-23 e 24 · pote com centavos e bike parada sem 'min'", () => {
  const a = novo();
  assert.equal(r(a, "pote()"), 0);
  assert.match(r(a, "potinho(10)"), />R\$ 0,00</, "valor redondo mantém os centavos");
  treino(a, "bike"); r(a, "S.run.indoor = true; desenhar()");
  assert.doesNotMatch(tela(a), /id="rd">[\d:]+<\/span><span class="p2">min</);
});

/* ---------- validação: combinações e correções da rodada de conferência ---------- */
test("V · cadastro na quarta com o Básico: meta de entrada e só treinos de iniciante", () => {
  const a = abrirApp(undefined, "?hoje=2");
  r(a, `S.q = Object.assign(novoQ("ob"), {g:6,r:1,x:{}}, {obj:"correr",exp:"exp",ong:"patas",plano:"basico",i:7,disp:[0,1,2,3,4,5,6]})`);
  r(a, "montaSemana(S.q)");
  r(a, "S.q.i = passos().indexOf('lemb'); desenhar(true)");
  assert.match(tela(a), /Esta semana:<\/b> \d+ treinos até domingo/);
  r(a, "concluirQ(); desenhar(true)");
  assert.equal(r(a, "S.plano"), "basico");
  assert.ok(r(a, "metaSemAtual() < metaSem()"));
  assert.equal(r(a, "S.treinos.some(t => NIVEL_INTER.has(t.nome))"), false, "nenhum treino intermediário em Meus treinos");
  regras(a);
});
test("V · trocar de plano com a pausa ligada mantém a pausa e mostra o preço novo", () => {
  const a = novo("S.pausa = 'aberta'; S.testeAte = Date.now() + 7 * 86400000");
  r(a, "S.tela = 'perfil'; desenhar(true)");
  a.clicar("planos");
  r(a, "S.planoSel = 'basico'; desenhar(true)");
  a.clicar("plTroca");
  assert.match(modal(a), /Trocar para Básico/);
  a.clicar("plTrocaOk");
  assert.equal(r(a, "S.pausa"), "aberta");
  assert.equal(r(a, "S.troca.plano"), "basico");
  r(a, "S.tela = 'perfil'; desenhar(true)");
  a.clicar("psAbre", { v: "plano" });
  assert.match(tela(a), /R\$ 23 por mês, do Básico/);
  regras(a);
});
test("V · natação: ritmo impossível continua impossível depois de trocar a piscina", () => {
  const a = novo();
  treino(a, "natacao");
  r(a, "S.run.voltas = 20; desenhar()");
  a.avancar(60000); r(a, "desenhar()");
  assert.match(tela(a), /Menos de 1 min por 100 m/);
  a.clicar("runPiscTam", { v: "50" });
  assert.equal(r(a, "cDist('natacao', 0)"), 500, "os 500 m continuam");
  assert.match(tela(a), /Menos de 1 min por 100 m/);
  min(a, 9); r(a, "desenhar()");
  assert.doesNotMatch(tela(a), /Menos de 1 min por 100 m/);
  a.clicar("runFim");
  assert.match(modal(a), /Finalizar e registrar/);
});
test("V · 'Tirar 1' desfaz piscinas de antes da troca de tamanho", () => {
  const a = novo();
  treino(a, "natacao");
  r(a, "S.run.voltas = 2; desenhar()");
  a.clicar("runPiscTam", { v: "50" });
  assert.equal(r(a, "cDist('natacao', 0)"), 50);
  assert.doesNotMatch(tela(a), /data-a="runPis" data-v="-1" disabled/);
  a.clicar("runPis", { v: "-1" });
  assert.equal(r(a, "cDist('natacao', 0)"), 25, "tira uma piscina de 25 m, o tamanho de antes");
  a.clicar("runPis", { v: "-1" });
  assert.equal(r(a, "cDist('natacao', 0)"), 0);
  assert.match(tela(a), /data-a="runPis" data-v="-1" disabled/);
});
test("V · exportação com nomes de exercício e respostas do cadastro legíveis", () => {
  const a = novo("S.obj = 'forca'; S.exp = 'nunca'");
  const d = JSON.parse(r(a, "JSON.stringify(dadosLegiveis())"));
  assert.equal(d.conta.objetivo, "Ficar mais forte");
  assert.equal(d.conta.experiencia, "Nunca treinei");
  const cb = d.meusTreinos.find(t => t.nome === "Corpo todo B");
  assert.ok(cb.itens.includes("Leg press 45°"), cb.itens.join(", "));
  assert.ok(!cb.itens.includes("leg"));
});
test("V · revisão só oferece troca quando existe uma", () => {
  const a = novo("S.saude = { lim: ['joelho'], em: '14/11/2026' }");
  treino(a, "academia");
  assert.match(modal(a), /começam desmarcados\. Marque o que quiser fazer\./);
  assert.doesNotMatch(modal(a), /ou troque por outro exercício/);
  r(a, "fechaE(); trsDe('academia')[0].l[0] = { id: 'afundo-reverso-halteres', s: 3, r: 10 }; salvar()");
  treino(a, "academia");
  assert.match(modal(a), /ou troque por outro exercício neste treino/);
  a.clicar("revTroca", { i: "0" });
  assert.match(modal(a), /Com a troca, nenhum item deste treino usa o joelho/);
});

test("Natação · trocar de modo não converte tempo da piscina em distância", () => {
  let a = novo();
  treino(a, "natacao");
  a.clicar("runPis", { v: "1" });
  min(a, 20);
  a.clicar("runModo", { v: "aberta" });
  a = a.recarregar();
  a.clicar("runFim");
  assert.match(modal(a), /0 m em 0:00/);
  assert.doesNotMatch(modal(a), /Finalizar e registrar/);
  a.clicar("fechar");
  min(a, 5);
  a.clicar("runModo", { v: "piscina" });
  a.clicar("runFim");
  assert.match(modal(a), /25 m .* em 20:00/);
  a.clicar("fechar");
  a.clicar("runModo", { v: "aberta" });
  a.clicar("runFim");
  assert.match(modal(a), /em 5:00/);
  assert.doesNotMatch(modal(a), /Finalizar e registrar/);
  a.clicar("fechar");
  min(a, 9);
  a.clicar("runFim");
  assert.match(modal(a), /Finalizar e registrar/);
  a.clicar("runOk");
  assert.equal(r(a, "ativFeitas('natacao')"), 1);
  assert.equal(r(a, "S.novos[0].t"), 14 * 60);
});

test("Impacto · mudar do Básico para Pro preserva o lançamento anterior", () => {
  let a = novo("S.plano = 'basico'");
  ficha(a, "academia");
  const valor = r(a, "pote()");
  assert.equal(valor, 0.14);
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "plano" });
  a.clicar("planos");
  a.clicar("plSel", { v: "pro" });
  a.clicar("plTroca");
  assert.match(modal(a), /O pote de novembro fica igual/);
  a.clicar("plTrocaOk");
  a = a.recarregar();
  assert.equal(r(a, "S.plano"), "pro");
  assert.equal(r(a, "pote()"), valor);
  cardio(a, "bike", 14);
  assert.equal(r(a, "lancs()[0].v"), valor);
  assert.ok(r(a, "lancs()[1].v") > valor);
  regras(a);
});

test("Impacto · mudar meta preserva valores antigos, inclusive em uma conta migrada", () => {
  let a = novo("S.cadastroD = HOJE_D");
  ficha(a, "academia");
  assert.equal(r(a, "pote()"), 0.29);
  // Simula a versão anterior, que ainda não guardava centavos por lançamento.
  r(a, "delete S.novos[0].centavos; salvar()");
  a = a.recarregar();
  assert.equal(r(a, "S.novos[0].centavos"), 29);
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "metas" });
  a.clicar("metaAtual", { k: "r", v: "1" });
  assert.equal(r(a, "metaSem()"), 8);
  a.clicar("ir", { v: "impacto" });
  assert.equal(r(a, "pote()"), 0.29);
  cardio(a, "bike", 14);
  assert.equal(r(a, "lancs()[1].v"), 0.25);
  assert.equal(r(a, "pote()"), 0.54);
  regras(a);
});

test("Dados exportados · cardio preserva a medição confirmada em treino válido, extra e parcial", () => {
  let a = novo();
  treino(a, "bike");
  min(a, 12);
  a.clicar("runFim");
  assert.match(modal(a), /4,96 km em 12:00/);
  min(a, 1);
  a.clicar("runOk");
  cardio(a, "bike", 22);
  treino(a, "natacao");
  a.clicar("runPis", { v: "1" });
  min(a, 4);
  a.clicar("runFim");
  a.clicar("runOk", { v: "parcial" });
  a = a.recarregar();
  const dados = JSON.parse(r(a, "JSON.stringify(dadosLegiveis().treinosRegistrados)"));
  assert.equal(dados[0].medida, "4,96 km em 12:00");
  assert.equal(dados[0].duracaoSegundos, 720);
  assert.equal(dados[0].distanciaMetros, 4957);
  assert.equal(dados[0].modo, "Na rua");
  assert.equal(dados[1].extra, true);
  assert.match(dados[1].medida, /km em 22:00/);
  assert.equal(dados[2].parcial, true);
  assert.equal(dados[2].distanciaMetros, 25);
  assert.match(dados[2].medida, /25 m .* em 4:00/);
});

test("Corrida · alternar rua e esteira não reaproveita tempo ou distância do outro", () => {
  let a = novo();
  treino(a, "corrida");
  a.clicar("runModo", { v: "esteira" });
  min(a, 22);
  a.clicar("runModo", { v: "rua" });
  a = a.recarregar();
  a.clicar("runFim");
  assert.match(modal(a), /0,00 km em 0:00/);
  assert.doesNotMatch(modal(a), /Finalizar e registrar/);
  a.clicar("fechar");
  min(a, 19);
  a.clicar("runModo", { v: "esteira" });
  a.clicar("runFim");
  assert.match(modal(a), /22:00 na esteira/);
  a.clicar("runOk");
  assert.equal(r(a, "S.novos[0].t"), 1320);
  assert.equal(r(a, "ativFeitas('corrida')"), 1);

  const b = novo();
  treino(b, "corrida");
  min(b, 19);
  b.clicar("runModo", { v: "esteira" });
  min(b, 1);
  b.clicar("runFim");
  assert.match(modal(b), /1:00 na esteira/);
  assert.doesNotMatch(modal(b), /Finalizar e registrar/);
  b.clicar("runReverModo", { v: "rua" });
  assert.match(modal(b), /km em 19:00/);
  assert.match(modal(b), /Finalizar e registrar/);
});

test("Natação · finalização recupera a medição anterior e recusa sessão vazia", () => {
  const a = novo();
  treino(a, "natacao");
  a.clicar("runPiscTam", { v: "50" });
  for (let i = 0; i < 10; i++) a.clicar("runPis", { v: "1" });
  min(a, 18);
  a.clicar("runPausa");
  a.clicar("runModo", { v: "aberta" });
  a.clicar("runFim");
  assert.match(modal(a), /0 m em 0:00/);
  assert.doesNotMatch(modal(a), /Salvar treino parcial/);
  assert.match(modal(a), /Rever Piscina/);
  a.clicar("runReverModo", { v: "piscina" });
  assert.match(modal(a), /500 m .* em 18:00/);
  a.clicar("runOk");
  assert.equal(r(a, "S.novos[0].m"), 500);
  assert.equal(r(a, "S.novos[0].modo"), "piscina");
  assert.equal(r(a, "ativFeitas('natacao')"), 1);
});

test("Minha semana · próximo alarme pula um horário que já passou hoje", () => {
  const a = novo();
  const d = r(a, "HOJE_D");
  const hoje = String(d);
  min(a, (14 * 60 - r(a, "new Date().getHours() * 60 + new Date().getMinutes()") + 1440) % 1440);
  r(a, "S.semana = { [HOJE_D]: ['academia', 'corrida'] }; salvar(); desenhar(true)");
  a.clicar("semOpen");
  a.clicar("semDia", { i: hoje });
  a.clicar("semAl", { d: hoje, v: "academia" });
  a.preencher({ f: "semh", d: hoje, v: "academia" }, "07:00");
  a.clicar("semAl", { d: hoje, v: "corrida" });
  a.preencher({ f: "semh", d: hoje, v: "corrida" }, "18:00");
  a.clicar("semSalva");
  assert.match(r(a, "alMotivo()"), /hoje.*18:00/);
  min(a, 4 * 60 + 1);
  assert.match(r(a, "alMotivo()"), /às 07:00.*academia/);
  assert.doesNotMatch(r(a, "alMotivo()"), /hoje/);
});

test("Planos · upgrade libera recursos agora e cobrança continua no fim do teste", () => {
  const a = novo("S.testeAte = Date.now() + 5 * 86400000");
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "plano" });
  a.clicar("planos");
  a.clicar("plSel", { v: "solidario" });
  assert.match(tela(a), /Libera na hora\. Grátis até/);
  assert.doesNotMatch(tela(a), /Vale a partir de/);
  a.clicar("plTroca");
  assert.match(modal(a), /recursos do Solidário liberam na hora/);
  a.clicar("plTrocaOk");
  assert.equal(r(a, "S.plano"), "solidario");
  assert.equal(r(a, "emTeste()"), true);
  a.clicar("planos");
  a.clicar("plSel", { v: "basico" });
  assert.ok(tela(a).includes(`Vale a partir de ${r(a, "fimTeste()")}.`));
  a.clicar("plTrocaOk"); a.clicar("planos");
  assert.match(tela(a), /Troca agendada para[^]*data-a="plCancelaTroca"[^>]*>Manter o Solidário/, "a troca já marcada só oferece voltar atrás");
});

test("Histórico · ao tocar, o treino diz se foi piscina, esteira, bike parada antiga ou distância estimada", () => {
  const a = novo();
  cardio(a, "natacao", 18, () => {
    a.clicar("runPiscTam", { v: "50" });
    for (let i = 0; i < 10; i++) a.clicar("runPis", { v: "1" });
  });
  cardio(a, "corrida", 22, () => a.clicar("runModo", { v: "esteira" }));
  cardio(a, "bike", 15);
  r(a, "S.novos.push({ data: DATA_CENARIO.slice(0, 5), dia: DATA_TREINO_ISO, nome: 'Pedal', tipo: 'bike', modo: 'indoor', medida: '22:00 de bike parada', t: 1320, extra: true })");
  a.clicar("ir", { v: "impacto" });
  assert.match(tela(a), /data-a="irHist"/);
  a.clicar("irHist");
  const id = m => r(a, `(h => h.data + "-" + h.o)(historico().find(h => h.modo === "${m}"))`);
  const aberto = m => { a.clicar("histAb", { v: id(m) }); return tela(a).match(/class="s hmot">([^<]*)/)[1]; };
  assert.match(aberto("piscina"), /Piscinas registradas/);
  assert.match(aberto("indoor"), /Tempo de bike parada/); assert.match(aberto("esteira"), /Tempo na esteira/);
  assert.equal(r(a, "historico().map(dadosDoTreino).filter(t => t === 'Distância estimada.').length"), 1);
});

test("Dados exportados · semana traz ordem, fichas e alarmes com nomes legíveis", () => {
  let a = novo();
  const hoje = String(r(a, "HOJE_D"));
  r(a, "S.semana = { [HOJE_D]: ['pilates', 'corrida'] }; salvar(); desenhar(true)");
  a.clicar("ir", { v: "perfil" });
  a.clicar("semOpen");
  a.clicar("semDia", { i: hoje });
  a.clicar("semTrMenu", { i: hoje, k: "pilates" });
  a.clicar("semEscolhe", { i: hoje, k: "pilates", v: "t-pilates" });
  a.clicar("semAl", { d: hoje, v: "pilates" });
  a.preencher({ f: "semh", d: hoje, v: "pilates" }, "18:30");
  a.clicar("semSalva");
  a = a.recarregar();
  const dia = JSON.parse(r(a, "JSON.stringify(dadosLegiveis().minhaSemana[DIAS_L[HOJE_D]])"));
  assert.deepEqual(dia, [
    { atividade: "Pilates", treino: "Pilates solo", notificacao: "18:30" },
    { atividade: "Corrida / caminhada", treino: "Corrida", notificacao: null }
  ]);
});

test("Impacto · valor anunciado por treino fica a 1 centavo das parcelas", () => {
  const a = novo("delete S.mods.danca");
  a.clicar("potinho");
  assert.match(modal(a), /Cada treino separa cerca de R\$ 0,33/);
  a.clicar("fechar");
  ficha(a, "academia");
  cardio(a, "bike", 14);
  assert.equal(r(a, "lancs()[1].v"), 0.34);
  assert.match(r(a, "valorTx(PLANOS.pro, 6, SEMS)"), /cada treino separa cerca de R\$ 0,33/);
});

test("Minha semana · silêncio vence em sete dias e o prazo sobrevive ao reload", () => {
  let a = abrirApp(undefined, "?hoje=2");
  r(a, BASE + "S.semana = {3:['academia']}; S.semAl = {3:{academia:'18:00'}}; desenhar(true)");
  a.clicar("semOpen");
  a.clicar("mudo");
  a.clicar("semSalva");
  assert.match(r(a, "alMotivo()"), /silenciadas até 18.nov/);
  assert.equal(r(a, "alarmesAtivos(S)"), false);
  min(a, 7 * 24 * 60 - 1);
  a = a.recarregar();
  assert.equal(r(a, "alarmesAtivos(S)"), false);
  min(a, 1);
  assert.equal(r(a, "alarmesAtivos(S)"), true);
  assert.match(r(a, "alMotivo()"), /Próxima notificação/);
  a.clicar("semOpen");
  assert.match(tela(a), /Silenciar notificações por 7 dias/);
  a.clicar("semCancel");
  r(a, "S.lemb = {mudo:true}; salvar()");
  a = a.recarregar();
  assert.equal(r(a, "S.lemb.silencioAte - Date.now()"), 7 * 86400000);
  assert.equal(r(a, "S.lemb.mudo"), undefined);
});

test("Perfil · modalidade zerada pode ser reativada na meta deste mês", () => {
  const a = novo("S.cadastroD = 9 + HOJE_D");
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "metas" });
  a.clicar("metaAtual", { k: "natacao", v: "-1" });
  assert.equal(r(a, "ativMetaPadrao('natacao')"), 0);
  assert.match(tela(a), /data-a="metaAtual" data-k="natacao" data-v="1"/);
  a.clicar("metaAtual", { k: "natacao", v: "1" });
  assert.equal(r(a, "ativMetaPadrao('natacao')"), 1);
  a.clicar("ir", { v: "treino" });
  assert.match(tela(a), /data-k="treino" data-v="natacao"/);
});

test("Progresso · treino registrado continua na semana com meta zero", () => {
  let a = novo("S.cadastroD = 9 + HOJE_D");
  cardio(a, "bike", 14);
  const saldo = r(a, "pote()");
  a.clicar("ir", { v: "perfil" });
  a.clicar("psAbre", { v: "metas" });
  a.clicar("metaAtual", { k: "bike", v: "-1" });
  a = a.recarregar();
  a.clicar("ir", { v: "progresso" }); a.clicar("progAbre", { v: "hist" });
  if (r(a, "S.semG") !== 0) a.clicar("sem", { i: "0" });
  assert.match(tela(a), /<td>Bicicleta<\/td><td>0 de 0 e 1 extra<\/td><td>0<\/td>/);
  assert.equal(r(a, "semN()"), 0);
  assert.equal(r(a, "pote()"), saldo);
});

test("Editor · busca distingue um exercício já incluído de um que não existe", () => {
  const a = novo();
  a.clicar("ir", { v: "treino" });
  a.clicar("persOpen", { v: "t-academia" });
  a.clicar("pAddAbre");
  a.preencher({ f: "pbusca" }, "Leg press 45°");
  const existente = a.no("#plist").innerHTML;
  assert.match(existente, /resultados dessa busca já estão no treino/);
  assert.doesNotMatch(existente, /Nenhum exercício|data-a="pAdd"/);
  a.preencher({ f: "pbusca" }, "Exercício local sem cadastro");
  assert.match(a.no("#plist").innerHTML, /Nenhum exercício.*com esse nome/);
  assert.match(a.no("#plist").innerHTML, /data-a="pCriar"/);
});
test("Dias por mês · o começo avisa que vale por um mês; manter os dias fica em Minha semana", () => {
  const a = abrirApp();
  r(a, "S.q = novoQ('ob')");
  r(a, `Object.assign(S.q, { ong: "patas", g: 2, r: 1, x: {}, i: passos().indexOf("lemb") }); desenhar(true)`);
  assert.match(tela(a), /Vale para este mês/);
  assert.doesNotMatch(tela(a), /role="switch"/, "uma pergunta por tela");
  for (const d of [0, 2, 5]) a.clicar("qDisp", { v: String(d) });
  while (r(a, "!!S.q")) a.clicar("qNext");
  assert.equal(r(a, "S.diasFixos"), false);
  assert.equal(r(a, "S.dispMes"), "11/2026");
  textoLimpo(a);
});

/* ---------- 22/12/2026: cadastro novo, planos, avisos de cobrança e fim de treino ---------- */
const noPasso = (a, p, extra = "{}") => r(a, `S.contaIniciada = true; S.q = Object.assign(novoQ("ob"), { nome: "Ana Paula", obj: "saude", exp: "ini", ong: "patas", g: 2, r: 1 }, ${extra}, { i: passos().indexOf("${p}") }); desenhar(true)`);
test("Abertura · roda sozinha, Começar leva ao objetivo e Voltar traz de volta", () => {
  const a = abrirApp(), entrar = () => /data-v="entrar">Já tem uma conta/.test(tela(a));
  assert.match(tela(a), /Você treina, a Pote doa[^]*data-a="abreOk">Começar</); assert.doesNotMatch(tela(a), /Levante o halter/); textoLimpo(a, "abertura");
  assert.ok(entrar()); assert.equal(r(a, "localStorage.getItem(KEY)"), null);
  a.clicar("abreOk"); assert.match(tela(a), /Qual seu objetivo\?/); assert.equal((tela(a).match(/class="obc"/g) || []).length, 6);
  a.clicar("qBack"); assert.match(tela(a), /Você treina/); assert.ok(entrar());
  a.clicar("abreOk"); a.clicar("qOp", { v: "correr" }); a.clicar("qNext"); assert.match(tela(a), /Sobre você/);
});
test("Abertura · na virada do calendário, só um mês aparece por vez enquanto a folha está presa", () => {
  const a = abrirApp(); let some = 0, volta = 0;
  for (let z = 260; z < 1200; z += 10) { const o = [...r(a, `PORQ.abertura(${5200 + z}, 0)`).matchAll(/<text[^>]*opacity="([\d.]+)"/g)].map(m => +m[1]), v = o.filter(x => x > 0); assert.ok(o.length && v.length < 2, `em ${z} ms: ${o}`); if (!v.length) some++; if (o[0] === 1) volta++; }
  assert.ok(some > 3 && volta > 15, "o mês antigo some e o novo aparece");
});
test("Abertura · o pote enche no mês, zera na virada e a folhinha passa para o mês seguinte", () => {
  const a = abrirApp(), q = (u, n = 0) => r(a, `PORQ.abertura(${u}, ${n})`), cheio = s => s.includes('id="moe"'), mes = s => s.match(/<text[^>]*>([^<]+)</)[1], [m1, m2, m3] = [0, 1, 2].map(k => r(a, `cap(MESES[(+MES_ISO.slice(5) - 1 + ${k}) % 12].slice(0, 3))`));
  q(7649.9); assert.ok(!cheio(q(7700)), "o quadro quase vazio não deixa moedas no pote vazio");
  assert.deepEqual([cheio(q(0)), cheio(q(2550)), cheio(q(5100)), cheio(q(8000))], [false, true, true, false]);
  assert.deepEqual([mes(q(5100)), mes(q(8000)), mes(q(0, 1)), mes(q(8000, 1))], [m1, m2, m2, m3]);
  const meses = u => [...q(u).matchAll(/<text[^>]*>([^<]+)</g)].map(m => m[1]); assert.deepEqual([meses(5300), meses(6400), meses(8300)], [[m1], [m2, m1], [m2]]);
  assert.match(tela(a), /role="img" aria-label="O porquinho levanta[^"]*mês vira/);
});
test("Cadastro · objetivo, ponto de partida e ONG começam sem nada marcado e pedem uma escolha", () => {
  const a = abrirApp(); a.clicar("abreOk");
  const semNada = () => { assert.doesNotMatch(tela(a), /aria-checked="true"/); assert.doesNotMatch(tela(a), /data-a="qNext" disabled/); assert.doesNotMatch(tela(a), / falta"/); };
  for (const [p, acao, v] of [["obj", "qOp", "correr"], ["exp", "qOp", "nunca"], ["time", "qOng", "mar"]]) {
    r(a, `S.q.i = passos().indexOf("${p}"); desenhar(true)`); semNada();
    a.clicar("qNext"); assert.equal(r(a, "passos()[S.q.i]"), p, "sem escolha, não passa"); assert.match(tela(a), /class="ob\w+ falta" id="qops"/);
    a.clicar(acao, { v }); assert.equal((tela(a).match(/aria-checked="true"/g) || []).length, 1); assert.doesNotMatch(tela(a), / falta"/);
    a.clicar("qNext"); assert.notEqual(r(a, "passos()[S.q.i]"), p);
  }
  assert.doesNotMatch(r(a, "PORQ.causa(null) + PORQ.vidro(null)"), /NaN|undefined/);
  /* cadastro guardado quando as opções vinham marcadas: só o que já foi confirmado continua */
  const m = i => r(a, `(() => { const o = { q: { modo: "ob", v: 7, i: ${i}, obj: "forca", exp: "ini", ong: "patas" } }; migraQ(o); return [o.q.obj, o.q.exp, o.q.ong, o.q.v].join(); })()`);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(m), [",,,9", "forca,,,9", "forca,,,9", "forca,ini,,9", "forca,ini,,9", "forca,ini,patas,9"]);
  const b = novo(); b.clicar("refazer"); assert.equal((tela(b).match(/aria-checked="true"/g) || []).length, r(b, "S.obj") ? 1 : 0);
});
test("Cadastro · os desenhos saem inteiros em qualquer instante e o Refazer mostra os mesmos cartões", () => {
  const a = abrirApp(); a.clicar("abreOk");
  assert.doesNotMatch(r(a, `[...OPS.obj[1], ...OPS.exp[1]].map(([v]) => PORQ.pose(v)).join("") + Object.keys(ONGS).map(k => PORQ.causa(k) + PORQ.vidro(k)).join("")`), /NaN|undefined|Infinity|<text/);
  assert.doesNotMatch(r(a, `Array.from({ length: 170 }, (_, i) => PORQ.abertura(i * 50, i % 14)).join("")`), /NaN|undefined|Infinity/);
  noPasso(a, "exp"); assert.match(tela(a), />Estou voltando a treinar</);
  const b = novo(); b.clicar("refazer"); assert.equal((tela(b).match(/class="obc"/g) || []).length, 6); assert.doesNotMatch(tela(b), /class="op"|1 de 4/);
});
test("Plano · barra a partir de 20% e nada guardado antes de a pessoa dizer que é adulta", () => {
  const a = abrirApp(); a.clicar("abreOk");
  assert.match(tela(a), /Qual seu objetivo\?/);
  assert.match(tela(a), /aria-valuenow="20"/);
  a.clicar("qOp", { v: "forca" });
  a.clicar("qNext"); sobreVoce(a, { nome: "Ana Paula" });
  assert.equal(r(a, "localStorage.getItem(KEY)"), null);
  a.clicar("qNext"); r(a, "salvar()");
  assert.equal(r(a.recarregar(), "S.q.nome"), "Ana Paula");
});
test("Plano · cada atividade tem o seu contador, e o total aparece embaixo", () => {
  const a = abrirApp(); noPasso(a, "metas");
  for (const n of ["Academia", "Corrida / caminhada", "Bicicleta", "Pilates"]) assert.ok(tela(a).includes(n), n);
  const [g, x] = JSON.parse(r(a, "JSON.stringify([S.q.g, qTot(S.q)])"));
  a.clicar("qMeta", { k: "g", v: "1" }); a.clicar("qMeta", { k: "bike", v: "1" });
  assert.deepEqual(JSON.parse(r(a, "JSON.stringify([S.q.g, S.q.x])")), [g + 1, { bike: 1 }]);
  assert.ok(tela(a).includes(`Total: <b>${x + 2} por semana</b>`));
  assert.match(tela(a), /class="qrod fixa"><p class="qtotal" role="status">/, "o total fica junto do botão, sempre à vista");
  noPasso(a, "metas", "{ g: 1, r: 0, x: {} }"); assert.match(tela(a), /data-a="qNext" disabled/, "menos de 2 não passa");
  noPasso(a, "metas", '{ g: 2, r: 0, x: {}, semana: {} }'); a.clicar("qMeta", { k: "g", v: "1" }); assert.equal(r(a, "S.q.semana"), null, "a semana é montada de novo");
});
test("Plano · quem parou em O que treinar ou Vezes por semana volta na lista de metas", () => {
  for (const [i, p] of [[3, "exp"], [4, "metas"], [5, "metas"], [6, "time"], [11, "planos"], [12, "conta"]]) {
    const a = abrirApp(); r(a, `S.contaIniciada = true; S.q.i = ${i}; S.q.idade = "maior"; S.q.nasc = "25/03/1995"; S.q.v = 3; salvar()`);
    const b = a.recarregar(); assert.equal(r(b, "passos()[S.q.i]"), p); assert.equal(r(b, "S.q.v"), 9);
  }
});
/* preenche "Sobre você" de uma vez, como quem rolou todas as roletas */
const sobreVoce = (a, extra = {}) => r(a, `Object.assign(S.q, ${JSON.stringify({ nome: "Ana", sobrenome: "Lima", nasc: "25/03/1995", altura: "175", peso: "72", sexo: "f", ...extra })})`);
test("Sobre você · Continuar para no nome e no sexo em branco, e as roletas valem como estão", () => {
  const a = abrirApp(), passoAtual = () => r(a, "passos()[S.q.i]"), falta = () => r(a, "T.qFalta");
  a.clicar("qOp", { v: "saude" }); a.clicar("qNext"); assert.equal(passoAtual(), "nome");
  for (const c of ["nome", "sobrenome", "d", "m", "a", "altura", "peso", "sexo"]) assert.match(tela(a), new RegExp(`id="q${c}"`));
  assert.match(tela(a), /Feminino[^]*Masculino[^]*Não dizer/); assert.doesNotMatch(tela(a), /opcionais|undefined|NaN/);
  const passo = (campo, responde) => { a.clicar("qNext"); assert.equal(passoAtual(), "nome"); assert.equal(falta(), campo); assert.match(tela(a), new RegExp(`falta" id="${campo}"|id="${campo}" class="campo falta"`)); responde(); };
  passo("qnome", () => a.preencher({ f: "qDado", c: "nome" }, "Ana"));
  passo("qsobrenome", () => a.preencher({ f: "qDado", c: "sobrenome" }, "Lima"));
  passo("qsexo", () => a.clicar("qSexo", { v: "f" }));
  assert.equal(falta(), null); 
  assert.equal(r(a, "localStorage.getItem(KEY)"), null, "nada fica guardado antes de confirmar os 18 anos");
  a.clicar("qNext"); assert.equal(passoAtual(), "exp");
  assert.deepEqual(JSON.parse(r(a, "JSON.stringify(corpoDoQ(S.q))")), { nasc: "1995-01-01", altura: 170, peso: 70, sexo: "f" }, "o valor inicial vale sem mexer");
  const b = abrirApp(); b.clicar("qOp", { v: "saude" }); b.clicar("qNext"); r(b, "rolaGuarda(S.q, 'd', 31); rolaGuarda(S.q, 'm', 2)"); assert.equal(r(b, "S.q.nasc + '|' + diaQueCabe(S.q)"), "31/02/1995|28");
  r(b, "rolaGuarda(S.q, 'd', 28); S.q.nome = 'Ana'; S.q.sobrenome = 'Lima'; S.q.sexo = 'm'; S.q.peso = '72,5'"); b.clicar("qNext"); assert.equal(r(b, "S.q.nasc + '|' + S.q.altura + '|' + S.q.peso"), "28/02/1995|170|72,5");
});
test("Sobre você · as roletas só têm valores, começam num valor que já vale, e data que não existe pede correção", () => {
  const a = abrirApp(); a.clicar("qOp", { v: "saude" }); a.clicar("qNext");
  for (const v of ["Dia", "Mês", "Ano", "cm", "kg"]) assert.doesNotMatch(tela(a), new RegExp(`role="option"[^>]*>${v}<`));
  assert.match(tela(a), /Nascimento <span>\(dia\/mês\/ano\)<[^]*Altura <span>\(cm\)<[^]*Peso atual <span>\(kg\)<[^]*<b class="pp">Peso <\/b><b class="dd">desejado<\/b> <span>\(opcional\)</);
  assert.equal(tela(a).match(/role="option"[^>]*aria-selected="true"/g).length, 6);
  assert.deepEqual(JSON.parse(r(a, "JSON.stringify(Object.keys(ROLAS).map(c => rolaItens(c)[rolaOnde(c)]))")), [1, 1, 1995, 170, 70, 70]);
  sobreVoce(a, { nasc: r(a, "dataBr(isoMais(DATA_TREINO_ISO, 1))") }); a.clicar("qNext");
  assert.equal(r(a, "passos()[S.q.i]"), "nome"); assert.match(tela(a), /Confira a data de nascimento/);
});
test("Sobre você · peso desejado é opcional, segue o atual até ser tocado e só vale dentro do saudável", () => {
  const a = abrirApp(); a.clicar("qOp", { v: "saude" }); a.clicar("qNext"); sobreVoce(a, { peso: "82", altura: "170" }); r(a, "desenhar(true)");
  const alvo = () => r(a, "rolaValor(S.q, 'alvo')"), corpo = () => JSON.parse(r(a, "JSON.stringify(corpoDoQ(S.q))")), poe = v => r(a, `rolaGuarda(S.q, 'alvo', ${v}); desenhar(true)`);
  assert.equal(alvo(), 82); assert.match(tela(a), /class="rola segue" id="qalvo"/); assert.equal(corpo().alvo, undefined, "sem tocar, não há peso desejado");
  r(a, "rolaGuarda(S.q, 'peso', 90)"); assert.equal(alvo(), 90, "segue o peso atual"); assert.equal(r(a, "S.q.alvo"), "");
  r(a, "rolaGuarda(S.q, 'peso', 82)"); poe(70); assert.equal(alvo(), 70); assert.equal(corpo().alvo, 70, "aceita menor que o atual"); assert.doesNotMatch(tela(a), /segue|Peso fora/);
  r(a, "rolaGuarda(S.q, 'peso', 95)"); assert.equal(alvo(), 70, "depois de tocar, não segue mais"); r(a, "rolaGuarda(S.q, 'peso', 82)");
  for (const v of [45, 53, 82, 120]) { poe(v); assert.match(tela(a), /class="rola falta" id="qalvo"/); assert.match(tela(a), /id="qimc" class="qimc"><svg[^]*Peso fora do saudável\. Escolha de 54 a 81 kg\./); a.clicar("qNext"); assert.equal(r(a, "passos()[S.q.i]"), "nome", `${v} kg não segue`); }
  a.clicar("alvoLimpa"); assert.equal(r(a, "S.q.alvo"), ""); assert.equal(corpo().alvo, undefined);
  for (const v of [73, 81]) { poe(v); assert.doesNotMatch(tela(a), /rola falta/); assert.match(tela(a), /id="qimc" class="qimc leve"><svg[^]*Meta acima do saudável \(54 a 72 kg\)\./); assert.equal(corpo().alvo, v, "meta no caminho vale, com aviso"); }
  for (const v of [54, 72]) { poe(v); assert.match(tela(a), /id="qimc" class="qimc leve" hidden/); }
  a.clicar("qNext"); assert.equal(r(a, "passos()[S.q.i]"), "exp");
  const le = v => JSON.parse(r(a, `JSON.stringify(calMetaLer({ querySelector: s => ({ '#cpeso': { value: '82' }, '#calt': { value: '170' }, '#cidade': { value: '30' }, '#calvo': { value: '${v}' } })[s] || null }))`));
  assert.equal(le("70,5").perfil.alvo, 70.5); assert.equal(le("70,5").perfil.obj, "manter"); assert.equal(le("78").perfil.alvo, 78); assert.equal(le("").perfil.alvo, undefined); for (const v of ["40", "82", "100", "900"]) assert.equal(le(v).erro[0], "calvo");
});
test("Calorias · a meta mistura o objetivo da pessoa com o peso desejado", () => {
  const a = novo(), pl = (o, peso, alvo) => JSON.parse(r(a, `JSON.stringify(calPlano({ altura: 170, peso: ${peso}, alvo: ${alvo}, obj: calObj('${o}') }))`));
  assert.deepEqual(pl("massa", 80, 68), [-250, 2.2, "Secar ganhando músculo e força"]); assert.deepEqual(pl("forca", 80, 68), pl("massa", 80, 68));
  assert.equal(pl("massa", 60, 68)[0], 300); assert.equal(pl("massa", 68, 68)[0], 0);
  assert.equal(pl("gordura", 80, 68)[0], -400); assert.equal(pl("gordura", 60, 68)[0], 150); assert.equal(pl("gordura", 68, 68)[2], "Trocar gordura por músculo");
  assert.equal(pl("saude", 80, 68)[0], -400); assert.equal(pl("correr", 80, 68)[0], -250); assert.equal(pl("competir", 60, 68)[0], 200);
  assert.equal(pl("gordura", 68.6, 68)[0], 0, "perto do desejado, já é manter"); assert.equal(pl("massa", 93, 95)[0], 0, "ninguém é levado a engordar acima do saudável");
  assert.equal(new Set(["massa", "gordura", "saude", "correr"].flatMap(o => [60, 68, 80].map(p => pl(o, p, 68)[2]))).size, 12);
  r(a, "S.cal = { dias: {}, perfil: { peso: 82, altura: 170, idade: 30, sexo: 'm', alvo: 70, obj: 'ganhar' } }; S.novos = []; S.tela = 'calorias'; desenhar(true)"); assert.match(tela(a), /Calorias<\/h1>\s*<div class="calhoje">/, "sem a frase do objetivo"); assert.doesNotMatch(tela(a), /Secar ganhando/);
  assert.match(r(a, "recomenda({ ...novoQ('prox'), obj: 'massa' }).pq"), /e quer secar ganhando músculo e força$/);
});
test("Calorias · só há meta de calorias e de macros com peso desejado", () => {
  const a = novo();
  const p = "peso: 82, altura: 170, idade: 30, sexo: 'm', obj: 'perder'", ve = x => r(a, `S.cal = { dias: {}, perfil: { ${p}${x} } }; S.novos = []; S.tela = 'calorias'; desenhar(true)`);
  ve(""); assert.equal(r(a, "calMeta()"), 0); assert.match(tela(a), /Definir meta/); assert.doesNotMatch(tela(a), /<small> \/ \d|calfracao-meta/);
  ve(", alvo: 70"); assert.ok(r(a, "calMeta()") > 1500); assert.match(tela(a), /<small> \/ 140 g<\/small><\/span><span class="calmacro-nome">Proteínas/);
  const [pr, ch, g] = JSON.parse(r(a, "JSON.stringify(calMetaMacros(calMeta()))")); assert.ok(Math.abs(pr * 4 + ch * 4 + g * 9 - r(a, "calMeta()")) < 12, "os macros somam a meta");
  assert.equal(r(a, "calPlano({ peso: 50, altura: 170, alvo: 48, obj: 'perder' })[0]"), 0, "abaixo do saudável, não há conta para emagrecer");
});
test("Treinos recomendados · objetivo, rumo do peso e experiência mudam exercícios, séries, repetições e descanso", () => {
  const a = novo("S.plano = 'pro'; S.contaExemplo = false"), J = c => JSON.parse(r(a, `JSON.stringify(${c})`));
  const pessoa = (obj, exp, alvo) => r(a, `S.obj = '${obj}'; S.exp = '${exp}'; S.cal = ${alvo ? `{ dias: {}, perfil: { peso: 80, altura: 180, idade: 30, sexo: 'm', alvo: ${alvo}, obj: calObj('${obj}') } }` : "null"}`);
  const rec = (k, nome) => J(`expOps('${k}').find(x => x.nome === '${nome}')`), ids = t => t.l.map(i => i.id), it = (t, id) => t.l.find(i => i.id === id), dose = i => [i.ser.length, +i.ser[0].r, +i.ser[0].r2, i.desc];
  assert.equal(J("(S.obj = 'gordura', S.exp = 'nunca', expOps('funcional').some(x => x.nome === 'Força com kettlebell'))"), false, "quem começa não recebe o treino intermediário");
  const antes = J("recsDe('academia').map(x => x.l)"); r(a, "S.obj = null; S.exp = null; S.cal = null"); assert.deepEqual(J("expOps('academia').slice(1).map(x => x.l)").length, antes.length); assert.equal(rec("academia", "Corpo todo").nivel, undefined, "sem respostas, nada muda");
  // todo exercício trocado existe, é do mesmo músculo, não é perigoso nem variação
  assert.deepEqual(J("[REC_DIFICIL, REC_FACIL].flatMap(m => Object.entries(m)).flatMap(([k, l]) => l.filter(n => { const x = exBase(k), b = exBase(n); return !x || !b || b.perigo || b.variacao || b.grupo !== x.grupo; }))"), []);
  pessoa("forca", "exp", 90); let t = rec("academia", "Corpo todo"); assert.equal(t.nivel, "Mais difícil"); assert.ok(ids(t).includes("agacha") && ids(t).includes("barrafixa")); assert.deepEqual(dose(it(t, "agacha")), [4, 4, 6, 180]);
  assert.equal(rec("academia", "Superiores para começar").nivel, undefined, "treino de quem começa continua fácil");
  pessoa("massa", "exp", 90); const cresce = rec("academia", "Superiores para começar").l; pessoa("massa", "exp", 70); const seca = rec("academia", "Superiores para começar").l;
  assert.deepEqual(cresce.slice(0, 2).map(i => i.ser.length), [4, 4]); assert.deepEqual(seca.slice(0, 2).map(i => i.ser.length), [4, 3], "secando, menos séries a mais"); assert.deepEqual(dose(seca[0]), [4, 6, 10, 120]);
  pessoa("gordura", "nunca", 70); t = rec("academia", "Superiores para começar"); assert.equal(t.nivel, "Mais fácil"); assert.ok(ids(t).includes("flexao-de-joelhos-peso-corporal")); assert.deepEqual(t.l.map(i => i.ser.length), [3, 3, 2, 2, 2]); assert.deepEqual(dose(t.l[0]), [3, 10, 12, 90]);
  // no Básico, quem é experiente recebe as séries e repetições, mas não os exercícios mais difíceis
  pessoa("forca", "exp", 90); r(a, "S.plano = 'basico'"); t = rec("academia", "Corpo todo"); assert.ok(ids(t).includes("leg") && !ids(t).includes("agacha")); assert.deepEqual(dose(t.l[0]), [4, 4, 6, 180]); r(a, "S.plano = 'pro'");
  // limitação no joelho: a troca não entra; bem acima do peso, a puxada não vira barra fixa
  r(a, "S.saude = { lim: ['joelho'] }"); assert.ok(!ids(rec("academia", "Corpo todo")).includes("agacha")); r(a, "S.saude = null; S.cal.perfil.peso = 120"); assert.ok(ids(rec("academia", "Corpo todo")).includes("pux"));
  // em todas as combinações: nada perigoso, nada repetido e nenhum treino abaixo do tempo mínimo
  for (const o of ["forca", "gordura", "saude", "correr", "massa", "competir"]) for (const e of ["nunca", "volta", "ini", "exp"]) { pessoa(o, e, 70);
    assert.deepEqual(J("Object.keys(FICHAS).flatMap(k => expOps(k).filter(x => x.l.some(i => perigoDe(i.id)) || new Set(x.l.map(i => exCanon(i.id))).size < x.l.length || minEx(exsDaLista(k, x.l)) * 60 < PISO_FICHA).map(x => x.nome))"), [], `${o} ${e}`);
    assert.deepEqual(J("Object.values(PROGS).filter(p => p[0] === 'academia').flatMap(p => p[1]).filter(([, l]) => { const x = progPara('academia', l); return x.some(i => perigoDe(i.id)) || new Set(x.map(i => exCanon(i.id))).size < x.length || minEx(exsDaLista('academia', x)) * 60 < PISO_FICHA; })"), []);
    assert.ok(J("RAP_MIN.flatMap(min => Object.keys(RAP_ONDE).flatMap(onde => Object.keys(RAP_FOCO).map(foco => Math.abs(minEx(exsDaLista('academia', rapMonta({ min, onde, foco }))) - min) <= 10 || rapMonta({ min, onde, foco }).length < 4))).every(Boolean)"), `treino rápido no tempo: ${o} ${e}`); }
  // na tela, o motivo; e o treino já salvo não muda quando as respostas mudam
  pessoa("massa", "exp", 70); r(a, "S.metasAtuais = { g: 3, r: 0 }; S.mods = {}"); a.clicar("expOpen", { v: "academia" }); assert.match(tela(a), /Para secar ganhando músculo e força\. Some 1 ou 2 caminhadas leves na semana\./); assert.match(tela(a), /Mais difícil/);
  r(a, "S.treinos = S.treinos.filter(t => t.orig !== 'p-academia')"); a.clicar("expAdd", { v: "p-academia" }); const guardado = "JSON.stringify(S.treinos.find(t => t.orig === 'p-academia').l)", salvo = r(a, guardado); assert.match(salvo, /"r":"6","r2":"10"/); pessoa("saude", "nunca", 70); r(a, "desenhar(true)"); assert.equal(r(a, guardado), salvo);
});
test("Amigos · turma só com você, convite com nome e sobrenome, pedal em 4 vias e cartela com mais de 10", () => {
  const a = novo("S.contaExemplo = false; S.turma = { nome: 'Minha turma' }; T.tmTela = 'turma'"); a.clicar("ir", { v: "amigos" }); r(a, "T.tmTela = 'turma'; desenhar(true)");
  assert.doesNotMatch(tela(a), /contas do Pote|só neste celular/); assert.match(tela(a), /<\/ul>\s*<button class="btn mt" data-a="tmConvida">/, "convidar logo abaixo da lista");
  r(a, "S.contaExemplo = true; S.turma = null; T.tmTela = 'convite'; desenhar(true)");
  assert.match(tela(a), /Júlia Souza, Rafa Costa e Pedro Lima já estão aqui/); assert.doesNotMatch(tela(a), /chamou você/);
  // todos no zero: cada bicicleta numa via, sem dividir a altura com outra
  const cena = z => r(a, `S.turma = TURMA_EXEMPLO; (() => { const ks = turmaPessoas(false); ${z}; return CENAS.desenha('pedal', 'Pedal', ks, HOJE_D, { bi: 30 }); })()`);
  const zero = cena("ks.forEach(p => p.sem = p.sem.filter(x => x[1] !== 'b'))"), rodas = [...zero.matchAll(/translate\(48\.0 (\d+\.\d)\)/g)].map(m => +m[1]);
  assert.equal(rodas.length, 4); rodas.slice(1).forEach((y, i) => assert.ok(y - rodas[i] >= 33, `vias ${rodas}`));
  // a cartela tem 10 lugares: com 12 treinos, 9 selos e "+3"
  assert.match(cena("0").length ? r(a, "(() => { const ks = turmaPessoas(false); ks[0].sem = Array(12).fill([0, 'g', 30, 0, 0, 0, 0]); return CENAS.desenha('treinos', 'Treinos', ks, HOJE_D, {}); })()") : "", />\+3</);
});
test("Amigos · corrida sem sobreposição, nome na cartela, frase de cada disputa, volume e evolução legíveis", () => {
  const a = novo("S.contaExemplo = true; S.turma = TURMA_EXEMPLO");
  const cena = (id, z = "0", regua = "{}") => r(a, `(() => { const ks = turmaPessoas(false); ${z}; return CENAS.desenha('${id}', 'x', ks, HOJE_D, ${regua}); })()`);
  // todos no zero: o topo de cada bolinha (18 de raio) fica abaixo dos pés da pessoa de cima
  const pes = [...cena("ape", "ks.forEach(p => p.sem = [])", "{ pe: 10 }").matchAll(/translate\(46\.0 (\d+\.\d)\) rotate\(0\) scale\((0?\.\d+)\)/g)].map(m => [+m[1], +m[2]]);
  assert.equal(pes.length, 4); pes.slice(1).forEach(([y, e], i) => assert.ok(y - 18 * e >= pes[i][0] + 18 * pes[i][1] - 1, `vias ${pes}`));
  // o nome vem do que a pessoa digitou: cabe na cartela e não vira código
  const c = cena("treinos", "ks[1].nome = '<b>x'; ks[2].nome = 'Maximiliano'");
  assert.match(c, />Você</); assert.match(c, />&#60;b&#62;x</); assert.doesNotMatch(c, /<b>/); assert.match(c, />Maximili…</);
  // quem só não pedalou não lê "primeiro treino"
  const frase = id => r(a, `disputa(DISPUTAS.find(d => d[0] === '${id}'), [{ k: 'V', eu: true, nome: 'Você', base: 100, treinos: [] }], false).frase`);
  assert.equal(frase("pedal"), "Seu primeiro pedal entra aqui"); assert.equal(frase("ape"), "Seu primeiro km a pé entra aqui"); assert.equal(frase("treinos"), "Seu primeiro treino entra aqui");
  // pouco peso ainda mostra o número da placa; sem carga, a evolução não mostra 0%
  assert.match(cena("volume", "ks.forEach((p, i) => p.sem = [[0, 'g', 30, i ? 20000 : 300, 1, 0, 0]])", "{ ma: 1000 }"), />\+300 kg</);
  assert.doesNotMatch(cena("evolucao", "ks.forEach(p => p.sem = [])"), />0%</);
});
test("Amigos · as bolinhas mostram as iniciais do nome e do sobrenome, com ponto", () => {
  const a = novo("S.nome = 'Diego'; S.sobrenome = 'Freire'; S.contaExemplo = true; S.tela = 'amigos'");
  assert.equal(r(a, "turmaPessoas(false).map(p => p.letra).join(' ')"), "D.F. P.L. J.S. R.C.");
  assert.equal(r(a, "[iniciais('Ana Paula', ''), iniciais('ana', ''), iniciais('<b>', '&x'), iniciais('', ''), iniciais('Érica', 'de Souza')].join('|')"), "A.P.|A.|B.X.||É.D.");
  assert.match(tela(a), />D\.F\.<\/text>/);
});
test("Sobre você · menor de 18 é barrado sem guardar nada e pode corrigir a data", () => {
  const a = abrirApp(); a.clicar("qOp", { v: "correr" }); a.clicar("qNext"); const fez18 = r(a, "dataBr((+DATA_TREINO_ISO.slice(0, 4) - 18) + DATA_TREINO_ISO.slice(4))"), amanha = r(a, "dataBr((+DATA_TREINO_ISO.slice(0, 4) - 18) + isoMais(DATA_TREINO_ISO, 1).slice(4))");
  a.preencher({ f: "qDado", c: "peso" }, "60"); a.preencher({ f: "qDado", c: "nasc" }, amanha); a.clicar("qNext");
  assert.match(tela(a), /Só para adultos/); assert.equal(r(a, "localStorage.getItem(KEY)"), null); assert.equal(r(a, "S.q.peso + S.q.nasc"), "");
  a.clicar("qNext"); assert.match(tela(a), /Sobre você/); sobreVoce(a, { nasc: fez18 }); a.clicar("qNext"); assert.equal(r(a, "passos()[S.q.i]"), "exp", "quem faz 18 hoje entra"); assert.equal(r(a, "S.q.obj"), "correr", "o objetivo escolhido continua");
});
test("Sobre você · a meta de calorias nasce pronta, e sem altura ou peso fica para depois", () => {
  const fim = extra => { const a = abrirApp(); noPasso(a, "planos", `{ obj: "gordura", ${extra} disp: [0, 2, 4] }`); r(a, "S.q.semana = semSugere(S.q, S.q.disp); concluirQ(); desenhar(true); salvar()"); return a.recarregar(); };
  const a = fim('nasc: "25/03/1995", altura: "175", peso: "72,5", alvo: "65", sexo: "f",');
  const p = JSON.parse(r(a, "JSON.stringify(S.cal.perfil)")); assert.equal(p.obj, "perder"); assert.equal(p.altura, 175); assert.equal(p.nasc, "1995-03-25"); assert.ok(r(a, "calMeta()") >= 1200);
  assert.match(r(a, "calMetaForm()"), /id="cpeso"[^>]*value="72,5"/); assert.match(r(a, "JSON.stringify(dadosLegiveis().conta)"), /1995-03-25[^]*Feminino/);
  const b = fim('nasc: "25/03/1995", altura: "175",'); assert.equal(r(b, "calMeta()"), 0); assert.match(r(b, "calMetaForm()"), /id="calt"[^>]*value="175"/);
});
test("Plano · do começo ao fim com uma escolha em cada pergunta, com texto limpo em cada passo", () => {
  const a = abrirApp(undefined, "?demo=cadastro"), vistos = [];
  while (r(a, "!!S.q")) {
    const p = r(a, "passos()[S.q.i]"); vistos.push(p); textoLimpo(a, p);
    assert.doesNotMatch(tela(a), /—/, p);
    assert.ok(vistos.length < 20, "o cadastro parou em " + p);
    if (p === "nome") sobreVoce(a);
    if (p === "obj") a.clicar("qOp", { v: "saude" }); if (p === "exp") a.clicar("qOp", { v: "ini" }); if (p === "time") a.clicar("qOng", { v: "patas" });
    if (p === "personal") { a.clicar("qPersonal", { v: "com" }); continue; }
    if (p === "metas") { assert.equal(r(a, "qTot(S.q)"), 0); assert.match(tela(a), /Total: <b>0 por semana<[^]*data-a="qNext" disabled/); assert.doesNotMatch(tela(a), /class="erro"/);
      a.clicar("qMeta", { k: "g", v: "1" }); a.clicar("qMeta", { k: "g", v: "1" }); a.clicar("qMeta", { k: "r", v: "1" }); assert.match(tela(a), /Total: <b>3 por semana</); }
    if (p === "lemb") { assert.equal(r(a, "S.q.disp.length"), 0); assert.match(tela(a), /Escolha pelo menos 2 dias\.[^]*data-a="qSegura"[^>]*disabled/);
      a.clicar("qDisp", { v: "0" }); assert.match(tela(a), /Escolha mais 1 dia\./); assert.doesNotMatch(tela(a), /class="erro"/); a.clicar("qDisp", { v: "2" }); a.clicar("qDisp", { v: "4" }); assert.equal(r(a, "Object.values(S.q.semana).flat().length"), 3); }
    if (p === "planos") assert.match(tela(a), /Escolha seu plano/);
    a.clicar("qNext");
  }
  assert.equal(vistos.join(), "obj,nome,exp,personal,metas,time,lemb,planos");
  assert.equal(r(a, "S.nome + S.sobrenome"), "AnaLima"); assert.equal(r(a, "metaSem()"), 3); regras(a);
});
test("Cadastro novo · o nome não vira código na tela", () => {
  const a = abrirApp();
  for (const p of ["planos"]) { noPasso(a, p, '{ nome: "<img/src=x>" }'); assert.doesNotMatch(tela(a), /<img/, p); }
});
test("Cadastro novo · rascunho da ordem antiga volta na mesma pergunta", () => {
  for (const [i, p] of [[0, "nome"], [2, "exp"], [3, "metas"], [4, "time"], [5, "time"], [6, "lemb"], [8, "planos"]]) {
    const a = abrirApp();
    r(a, `S.contaIniciada = true; S.q.i = ${i}; S.q.idade = "maior"; S.q.nasc = "25/03/1995"; delete S.q.v; salvar()`);
    const b = a.recarregar(); assert.equal(r(b, "passos()[S.q.i]"), p); assert.equal(r(b, "S.q.v"), 9);
  }
  for (const [i, p] of [[1, "nome"], [5, "metas"], [6, "time"], [9, "planos"], [10, "planos"], [11, "planos"], [12, "planos"]]) {
    const a = abrirApp();
    r(a, `S.contaIniciada = true; S.q.i = ${i}; S.q.nasc = ${i > 3 ? '"25/03/1995"' : '""'}; S.q.v = 2; salvar()`);
    assert.equal(r(a.recarregar(), "passos()[S.q.i]"), p, "ordem de 22/12");
  }
  for (const [i, p] of [[1, "nome"], [5, "lemb"], [6, "planos"], [7, "planos"], [8, "planos"], [9, "conta"]]) {
    const a = abrirApp();
    r(a, `S.contaIniciada = true; S.q.i = ${i}; S.q.nasc = "25/03/1995"; S.q.v = 5; salvar()`);
    assert.equal(r(a.recarregar(), "passos()[S.q.i]"), p, "quando havia o círculo de 100%");
  }
});
test("Planos · três nomes lado a lado, Pro já escolhido, e os benefícios seguem o plano tocado", () => {
  const a = abrirApp(); noPasso(a, "planos");
  const t = tela(a), nomes = [...t.matchAll(/aria-checked="(\w+)"[^>]*data-a="plSel"[^>]*><span>([^<]+)<\/span>/g)].map(m => [m[2], m[1]]);
  assert.deepEqual(nomes, [["Básico", "false"], ["Pro", "true"], ["Solidário", "false"]]);
  const lista = () => tela(a).split('<ul class="plt">')[1].split("</ul>")[0];
  const linhas = () => [...lista().matchAll(/<li(?: class="(\w+)")?>[^]*?<\/svg><span>([^]*?)<\/span><\/li>/g)].map(([, c, tx]) => `${c === "nao" ? "✕" : "✓"} ${tx.replace(/<span class="sr">Não inclui: <\/span>|<\/?span(?: class="inteiro")?>/g, "")}`);
  const recursos = ["As 9 atividades", "Certificado da doação", "Todos os treinos prontos", "Treinos seus sem limite", "Progressão de carga", "3 fotos ou rótulos por dia", "2 turmas de amigos", "Proteção de sequência", "Proteção extra todo mês", "Selo Solidário"];
  for (const [plano, pote, tem] of [["pro", 10, 8], ["solidario", 20, 10], ["basico", 5, 2]]) {
    if (plano !== "pro") a.clicar("plSel", { v: plano });
    assert.deepEqual(linhas(), [`✓ A Pote doa até R$ ${pote}/mês`, ...recursos.map((x, i) => `${i < tem ? "✓" : "✕"} ${x}`)], plano);
    assert.doesNotMatch(lista(), /<em|ganha|perde/); assert.doesNotMatch(tela(a), /Comparado ao/);
  }
  assert.equal((tela(a).match(/class="recom">Recomendado</g) || []).length, 1); assert.match(tela(a), /aria-label="Pro, [^"]*, recomendado"/);
  assert.match(tela(a), /Avisamos <span class="pl2">2 dias <\/span>antes\. Cancele quando quiser/);
  assert.equal((lista().match(/<li/g) || []).length, 1 + r(a, "BENEF.length"));
  for (const v of ["termos", "priv"]) assert.match(tela(a), new RegExp(`data-a="doc" data-v="${v}"`));
});
test("Planos · no plano atual não há botão grande; quem perdeu o acesso pode voltar", () => {
  const a = novo("S.plano = 'pro'"); a.clicar("planos");
  assert.match(tela(a), /Seu plano<\/b>/); assert.doesNotMatch(tela(a), /Manter o|Trocar para/);
  a.clicar("plSel", { v: "solidario" }); assert.match(tela(a), /data-a="plTroca">Trocar para Solidário/);
  r(a, "S.planoSel = 'pro'; S.cancel = true; S.cancelAte = '2099-01-01'; desenhar(true)"); assert.match(tela(a), /O acesso continua até/); assert.doesNotMatch(tela(a), /Renova em/);
  r(a, "S.cancelAte = DATA_TREINO_ISO; desenhar(true)"); a.clicar("plTroca"); assert.match(modal(a), /Voltar com o Pro/);
  a.clicar("plTrocaOk"); assert.equal(r(a, "semAcesso()"), false); assert.equal(r(a, "S.plano"), "pro");
});
test("Planos · Dúvidas traz o teste grátis, as respostas e nenhuma avaliação inventada", () => {
  const a = abrirApp(); noPasso(a, "planos"); a.clicar("plDuv");
  const t = modal(a);
  assert.match(t, /data-a="restaurar">Restaurar compra/);
  assert.match(t, /Como funciona o teste grátis[^]*Primeira cobrança, de R\$ 29 por mês/);
  assert.doesNotMatch(t, /Avaliações|Quem treina com o Pote|—/);
  for (const d of ["Vale a pena", "esquecer de cancelar", "Como eu cancelo", "reembolso", "perder um dia", "nada é cobrado"]) assert.match(t, new RegExp(d));
  assert.match(t, /Avisamos 2 dias antes do fim do teste e 2 dias antes de cada renovação/);
});
test("Cobrança · aviso 2 dias antes do fim do teste e de cada renovação, mesmo na pausa", () => {
  const a = novo("S.testeAte = Date.now() + 7 * 86400000; S.cadastro = DATA_TREINO_ISO; S.pausa = 'aberta';");
  const L = JSON.parse(r(a, "JSON.stringify(lembretesLista().filter(x => !x.k).map(x => [diaReal(new Date(x.em)), x.titulo]))"));
  assert.deepEqual(L.slice(0, 2), [["2026-11-19", "Seu teste grátis acaba em 2 dias"], ["2026-12-19", "Seu plano renova em 2 dias"]]);
  assert.equal(L.length, 4);
  assert.equal(r(a, "avisoCobranca()"), "");
  a.avancar(5 * 86400000); r(a, "S.tela = 'inicio'; desenhar(true)");
  assert.match(tela(a), /Seu teste grátis acaba em 2 dias[^]*Cobrança de R\$ 29 por mês em 21 de novembro/);
  a.clicar("cobOk", { v: r(a, "fimTesteIso()") }); assert.doesNotMatch(tela(a), /acaba em/);
  r(a, "S.cobVisto = null; S.cancel = true"); assert.match(r(a, "avisoCobranca()"), /nada será cobrado/);
  assert.doesNotMatch(r(a, "JSON.stringify(avisosCobranca())"), /próxima cobrança|renova em/);
});
const estagios = a => { const L = []; while (r(a, "fimAtivo()")) { const p = r(a, "S.fimT.ps[S.fimT.i]"); L.push(p); textoLimpo(a, p); assert.doesNotMatch(tela(a), /—/); assert.equal(a.no("nav").hidden, true); a.clicar(p === "nota" ? "fimDepois" : "fimProx"); } return L; };
test("Fim de treino · resumo, meta e nota vêm antes do Início, em telas separadas", () => {
  const a = novo("S.metasAtuais = { g: 1, r: 0 }; S.mods = {}; S.nome = 'Ana'"); ficha(a, "academia");
  assert.match(tela(a), /Treino concluído, Ana![^]*Volume[^]*O que você ganhou[^]*1 de 1 na semana/);
  assert.match(tela(a.recarregar()), /Treino concluído, Ana!/, "recarregar não perde o resumo");
  assert.deepEqual(estagios(a), ["resumo", "meta", "nota"]);
  assert.match(tela(a), /tabindex="-1">Início/); assert.equal(a.no("nav").hidden, false);
  ficha(a, "academia"); assert.match(tela(a), /Treino extra feito/); assert.deepEqual(estagios(a), ["resumo"], "quem adiou a nota não vê de novo no mesmo dia");
});
test("Fim de treino · a sequência sobe do número antigo para o novo e não repete a cena", () => {
  const nums = a => [...tela(a).matchAll(/class="(nd|nv)"[^>]*>(\d+)</g)].map(m => m[2]).join();
  const a = novo("S.metasAtuais = { g: 1, r: 0 }; S.mods = {}; S.notaApp = { v: 5 }; S.semHist = [{ n: 3, m: 3 }, { n: 3, m: 3 }]"); ficha(a, "academia");
  a.clicar("fimProx"); assert.equal(nums(a), "2,3"); assert.match(tela(a), /auge vai[^]*3 semanas seguidas/);
  r(a, "T.metaV = true; desenhar()"); assert.doesNotMatch(tela(a), /auge vai|confete/); assert.match(tela(a), /3 semanas seguidas/);
  const b = novo("S.metasAtuais = { g: 1, r: 0 }; S.mods = {}; S.notaApp = { v: 5 }; S.semHist = []"); ficha(b, "academia");
  b.clicar("fimProx"); assert.equal(nums(b), "0,1");
  r(b, "delete S.fimT.antes.seq; desenhar()"); assert.equal(nums(b), "0,1", "treino salvo antes desta versão");
  for (const n of [1, 2, 5, 7]) assert.ok(r(b, `metaTempo(${n}).fim`) <= 3300, "a cena é curta com dias treinados: " + n);
});
test("Fim de treino · um ✓ por dia treinado, em ordem, no máximo 7", () => {
  const dia = (d, tipo, mais = "") => `{ data: 'x', dia: isoMais(DOMINGO, ${d - 6}), nome: 'A', tipo: '${tipo}', ong: S.ong, centavos: 0${mais} }`;
  const a = novo("S.metasAtuais = { g: 3, r: 1 }; S.mods = {}");
  r(a, `S.novos = [${[dia(4, "gym"), dia(0, "gym"), dia(1, "gym", ", extra: true"), dia(2, "run"), dia(2, "gym")]}]`);
  assert.equal(r(a, "metaDias().join()"), "0,2,4");
  r(a, "S.fimT = { dia: DATA_TREINO_ISO, o: 0, ps: ['meta'], i: 0, antes: fimAntes(), msg: '', ganho: 0 }");
  assert.match(r(a, "fimTela()"), /4 de 4 treinos: segunda-feira, quarta-feira, sexta-feira"/);
  assert.deepEqual([...r(a, "fimTela()").matchAll(/<\/i>(\S+?)<\/span>/g)].map(m => m[1]), ["Seg", "Qua", "Sex"]);
  const b = novo("S.metasAtuais = { g: 6, r: 6 }; S.mods = {}");
  r(b, `S.novos = [${[0, 1, 2, 3, 4, 5].flatMap(d => [dia(d, "gym"), dia(d === 5 ? 6 : d, "run")])}]`);
  assert.equal(r(b, "metaDias().join()"), "0,1,2,3,4,5,6", "12 treinos, 7 dias");
});
test("Planos · a frase do cadastro usa a meta e a ONG da pessoa", () => {
  const a = novo("S.q = { ...S.q, modo: 'ob', plano: 'pro', g: 3, r: 1, x: {}, ong: 'mar' }");
  assert.match(r(a, "planosHtml('ob')"), /4 treinos por semana, pelo Mar Limpo\./);
  assert.match(r(a, "S.q.ong = 'patas'; planosHtml('ob')"), /pela Patas Felizes\./);
});
test("Fim de treino · encher o pote ganha a própria tela", () => {
  const a = novo("S.metasAtuais = { g: 3, r: 0 }; S.mods = {}; S.notaApp = { v: 5 }; S.testeAte = Date.now() - 1; S.novos = [{ data: '09/11', dia: '2026-11-09', nome: 'A', tipo: 'gym', ong: S.ong, centavos: TETO() * 100 - 1 }]");
  r(a, "var ini = fimAntes(); registraTreino('B', 'gym', S.ong); S.novos.at(-1).centavos = 1; abreFim(ini, 'x'); S.tela = 'inicio'; desenhar(true)");
  assert.equal(r(a, "pote() === TETO()"), true);
  assert.deepEqual(estagios(a), ["resumo", "pote"]);
});
test("Fim de treino · corrida, sessão parcial e treino registrado depois também têm resumo", () => {
  const a = novo("S.metasAtuais = { g: 1, r: 1 }"); cardio(a, "corrida", 20);
  assert.match(tela(a), /Treino concluído![^]*Distância[^]*Tempo[^]*Ritmo/); assert.equal(estagios(a)[0], "resumo");
  const b = novo(); treino(b, "academia"); b.clicar("dmSer"); b.clicar("salvarParcial");
  assert.match(tela(b), /Treino parcial salvo/); assert.deepEqual(estagios(b), ["resumo"]);
  const c = novo("S.metasAtuais = { g: 1, r: 1 }"); registrar(c, "corrida", 5);
  assert.match(tela(c), /Treino registrado![^]*Pote igual/);
});
test("Fim de treino · a nota só vai com estrela escolhida e não volta depois", () => {
  const a = novo("S.metasAtuais = { g: 1, r: 0 }; S.mods = {};"); ficha(a, "academia");
  a.clicar("fimProx"); a.clicar("fimProx");
  assert.match(tela(a), /data-a="fimNotaOk" disabled/);
  a.clicar("fimNota", { v: "2" }); a.clicar("fimNotaOk");
  assert.equal(r(a, "S.notaApp.v"), 2); assert.equal(r(a, "fimAtivo()"), false);
});

/* ---------- 22/12/2026: segurar para confirmar, recibo, comparação e marcos ---------- */
test("Seus dias · tocar num dia refaz a semana na hora; o que a pessoa mudou à mão fica", () => {
  const a = abrirApp(); noPasso(a, "lemb", "{ g: 3, r: 1, disp: [0, 2, 4] }");
  const pl = () => JSON.parse(r(a, "JSON.stringify(semPlano(S.q))"));
  a.clicar("qDisp", { v: "4" }); assert.match(tela(a), /Escolha mais 1 dia\./); assert.deepEqual(pl()[4], []);
  a.clicar("qDisp", { v: "5" }); assert.equal(pl()[5].includes("academia"), true); assert.doesNotMatch(tela(a), /para uma meta de/);
  const d = [0, 2, 5].find(x => !pl()[x].includes("corrida"));
  a.clicar("semDia", { i: String(d) }); assert.match(tela(a), /Fechar[^]*data-a="semTog"/);
  a.clicar("semTog", { d: String(d), v: "corrida" }); assert.equal(pl()[d].includes("corrida"), true);
  a.clicar("qDisp", { v: "6" }); assert.equal(pl()[d].includes("corrida"), true, "a mudança à mão continua");
  assert.match(tela(a), /Domingo[^]*Dia livre/);
  const b = (r(a, "salvar()"), a.recarregar()); assert.equal(r(b, `semPlano(S.q)[${d}].includes("corrida")`), true);
  for (const x of [0, 2, 5, 6]) a.clicar("qDisp", { v: String(x) });
  assert.match(tela(a), /Escolha pelo menos 3 dias/); assert.doesNotMatch(tela(a), /class="sdia"/);
  a.clicar("qBack"); assert.equal(r(a, "passos()[S.q.i]"), "time", "voltar sai da tela de uma vez");
});
test("Compromisso · toque curto não confirma e só pede para continuar segurando; teclado confirma direto", () => {
  const a = abrirApp(); noPasso(a, "lemb", "{ g: 3, r: 0, disp: [0, 2, 4] }");
  assert.match(tela(a), /3 treinos por semana, com descanso entre eles/); assert.match(tela(a), /Segure para se comprometer/);
  r(a, "AC.qSegura({}, { detail: 1 })"); assert.equal(r(a, "passos()[S.q.i]"), "lemb");
  assert.match(tela(a), /Continue segurando até encher/); assert.doesNotMatch(tela(a), /com um toque|data-a="qNext"/);
  r(a, "AC.qSegura({}, { detail: 0 })"); assert.equal(r(a, "passos()[S.q.i]"), "planos");
});
test("Compromisso · a vibração cresce enquanto o botão enche e para ao soltar", () => {
  const a = abrirApp(); r(a, "var vib = []; navigator.vibrate = p => { vib.push([Date.now(), p]); return true; }; segCresce(1100)");
  for (let i = 0; i < 110; i++) a.avancar(10);
  const v = JSON.parse(r(a, "JSON.stringify(vib)"));
  assert.ok(v.length >= 9, `${v.length} pulsos`);
  for (let i = 1; i < v.length; i++) assert.ok(v[i][1] >= v[i - 1][1], "cada pulso dura igual ou mais");
  const vao = v.slice(1).map((x, i) => x[0] - v[i][0]); assert.ok(vao.at(-1) < vao[0] / 1.8, "e chegam cada vez mais juntos");
  assert.ok(v.at(-1)[1] >= 3 * v[0][1], "o fim é bem mais forte que o começo");
  a.avancar(2000); assert.equal(+r(a, "vib.length"), v.length, "acabou de encher, acabou de vibrar");
  r(a, "vib.length = 0; segCresce(1100)"); a.avancar(200); r(a, "segT = 1; segSolta()"); const n = +r(a, "vib.length");
  a.avancar(2000); assert.equal(+r(a, "vib.length"), n); assert.equal(+r(a, "vib.at(-1)[1]"), 0, "soltar corta o pulso");
});
test("Vibração · no iPhone a página pede ao app, com pulsos cada vez mais fortes", () => {
  const a = abrirApp(); r(a, "var env = [], vib = 0; navigator.vibrate = () => vib++; window.poteNativo = { tatil: true }; window.ReactNativeWebView = { postMessage: t => env.push(JSON.parse(t)) }; segCresce(1100)");
  for (let i = 0; i < 110; i++) a.avancar(10);
  r(a, "vibrar(0); vibrar(90); vibrar(90)");
  const ms = JSON.parse(r(a, "JSON.stringify(env.filter(m => m.tipo === 'tatil').map(m => m.ms))")), faixas = new Set(ms.map(v => v < 12 ? 0 : v < 20 ? 1 : v < 32 ? 2 : v < 60 ? 3 : 4));
  assert.deepEqual(ms, [...ms].sort((x, y) => x - y)); assert.equal(faixas.size, 5, "passa por todas as forças"); assert.deepEqual(ms.slice(-2), [90, 90], "avisos iguais não se perdem");
  assert.equal(+r(a, "vib"), 0);
});
test("Marcos · 4, 12, 26, 52 semanas e cada ano depois; a proteção não faz perder o marco", () => {
  const a = novo();
  const m = L => JSON.parse(r(a, `S.marcoV = undefined; JSON.stringify(${JSON.stringify(L)}.map(marcoNovo))`));
  assert.deepEqual(m([1, 2, 3, 4, 5]), [0, 0, 0, 4, 0]);
  assert.deepEqual(m([3, 5, 6]), [0, 4, 0], "a proteção levou de 3 para 5");
  assert.deepEqual(m([30, 31]), [0, 0], "conta antiga não festeja marco passado");
  assert.deepEqual(m([12]), [12]); assert.deepEqual(m([4, 1, 2, 3, 4]), [4, 0, 0, 0, 4], "sequência nova festeja de novo");
  assert.deepEqual(m([51, 52, 53, 104]), [0, 52, 0, 104]);
});
test("Marcos · a tela do marco entra no lugar da meta e soma os treinos da sequência", () => {
  const a = novo("S.metasAtuais = { g: 1, r: 0 }; S.mods = {}; S.notaApp = { v: 5 }; S.semHist = [{ n: 0, m: 3 }, { n: 3, m: 3 }, { n: 2, m: 3, e: 'prot' }, { n: 3, m: 3 }]"); ficha(a, "academia");
  assert.equal(r(a, "S.fimT.ps.join()"), "resumo,marco"); a.clicar("fimProx");
  textoLimpo(a, "marco"); assert.match(tela(a), /1 mês de sequência![^]*4 semanas seguidas[^]*9 treinos[^]*Próximo marco: 12 semanas\. Faltam 8\./);
});
test("Recibo · traz os números e os exercícios do treino, sem o nome da pessoa", () => {
  const a = novo("S.metasAtuais = { g: 1, r: 0 }; S.mods = {}; S.nome = 'Ana'"); ficha(a, "academia");
  assert.match(tela(a), /data-a="recibo"/);
  const d = JSON.parse(r(a, "JSON.stringify(reciboDados(historico()[0]))"));
  assert.ok(d.linhas.some(x => x[0] === "Volume") && d.linhas.some(x => x[0] === "Séries")); assert.ok(d.itens.length > 0);
  assert.doesNotMatch(JSON.stringify(d), /Ana|undefined|NaN|null|—/); assert.match(d.pe, /Não é comprovante de doação/);
  a.clicar("recibo", { v: r(a, "`${historico()[0].data}-${historico()[0].o}`") });
  assert.match(a.no("#dlg").innerHTML, /Recibo do treino[^]*Volume/); assert.doesNotMatch(a.no("#dlg").innerHTML, /Mostrar o trajeto/);
});
test("Recibo · dentro do app, vai pela folha de compartilhar do celular", () => {
  const a = novo(); r(a, "var env = []; window.poteNativo = { compartilha: true }; window.ReactNativeWebView = { postMessage: t => env.push(JSON.parse(t)) }; T.recArq = {}; T.recUrl = 'data:image/png;base64,AA'");
  a.clicar("recEnvia"); assert.equal(r(a, "JSON.stringify(env.filter(x => x.tipo === 'compartilhar'))"), '[{"tipo":"compartilhar","img":"data:image/png;base64,AA"}]');
  a.clicar("recEnvia"); assert.equal(r(a, "env.filter(x => x.tipo === 'compartilhar').length"), 2, "dá para compartilhar o mesmo recibo de novo");
  r(a, "poteCompartilhou(true)"); assert.notEqual(a.no("#toast").textContent, "Não deu para compartilhar");
  r(a, "poteCompartilhou(false)"); assert.equal(a.no("#toast").textContent, "Não deu para compartilhar");
});
test("Avisos · o app explica o motivo antes de o celular pedir, e só pergunta uma vez", () => {
  const a = abrirApp({ ...aparelho(), nativo: { lembretes: true } });
  r(a, "S = Object.assign(zero(), { ob: true, testeAte: Date.now() + 7 * 86400000, metasAtuais: { g: 3, r: 0 } }); trGarante(); S.q = null; S.tela = 'inicio'; var env = []; window.ReactNativeWebView = { postMessage: t => env.push(JSON.parse(t)) }; window.poteNativo.abas = true; poteLembretes('perguntar'); desenhar(true)");
  assert.doesNotMatch(tela(a), /Quer que a gente avise/, "conta nova: ainda não pergunta");
  assert.equal(r(a, "env.filter(x => x.tipo === 'lembretes').some(x => x.pedir)"), false);
  ficha(a, "academia"); r(a, "S.fimT = null; S.tela = 'inicio'; desenhar(true)");   // depois do primeiro treino
  assert.match(tela(a), /Quer que a gente avise\?[^]*2 dias antes de qualquer cobrança/);
  a.clicar("lembPede"); assert.equal(r(a, "env.filter(x => x.tipo === 'lembretes' && x.pedir).length"), 1);
  assert.doesNotMatch(tela(a), /Quer que a gente avise/);
});
test("Convite · manda só o texto e o endereço, sem nome nem dado de treino", () => {
  const a = novo("S.nome = 'Ana'"); r(a, "var env = []; window.poteNativo = { convida: true }; window.ReactNativeWebView = { postMessage: t => env.push(JSON.parse(t)) }");
  a.clicar("convidar"); const m = JSON.parse(r(a, "JSON.stringify(env.filter(x => x.tipo === 'convidar'))"));
  assert.equal(m.length, 1); assert.match(m[0].texto, /https:\/\/dids-fl\.github\.io/); assert.doesNotMatch(m[0].texto, /Ana|R\$|—/);
});
test("Fontes · nada vem do Google", () => { assert.doesNotMatch(html + css + fonte + require("node:fs").readFileSync(__dirname + "/js/carga.js", "utf8"), /fonts\.(googleapis|gstatic)/); });
test("Recibo · corrida só mostra o trajeto se a pessoa ligar", () => {
  const a = novo("S.metasAtuais = { g: 1, r: 1 }"); cardio(a, "corrida", 20);
  r(a, "S.novos.at(-1).rota = '_ibE_ibE_ibE_ibE'"); a.clicar("recibo", { v: r(a, "`${historico()[0].data}-${historico()[0].o}`") });
  assert.match(a.no("#dlg").innerHTML, /pode revelar onde você mora[^]*aria-checked="false"/);
});
test("Widget · 7 dias com o pote e o treino, sem dados de saúde, e a semana recomeça na segunda", () => {
  const disp = aparelho(); disp.nativo = { abas: true, aba: "inicio", ativa: true, widget: true };
  const a = abrirApp(disp); r(a, BASE); r(a, "desenhar(true)"); const q = JSON.parse(r(a, "JSON.stringify(widgetQuadros())"));
  assert.equal(q.length, 7); assert.deepEqual(Object.keys(q[0]).sort(), ["cheio", "detalhe", "dia", "em", "semana", "treino", "valor"]);
  assert.ok(q.every((x, i) => !i || x.em > q[i - 1].em) && q.every(x => x.cheio >= 0 && x.cheio <= 1 && x.treino));
  const seg = q.findIndex(x => x.dia === "Segunda-feira"); assert.ok(seg >= 0); assert.match(q[seg].semana, /^0 de \d+ na semana$/);
  r(a, "S.pausa = { de: 1 }"); assert.ok(JSON.parse(r(a, "JSON.stringify(widgetQuadros())")).every(x => x.treino === "Em pausa"));
  r(a, "S.ob = false"); assert.equal(r(a, "widgetQuadros().length"), 0);
});
test("Conta por e-mail · sem servidor ligado, o app não pede e-mail; os textos legais são os mesmos do app", () => {
  const a = abrirApp(); assert.equal(r(a, "contasUrl()"), ""); ateConta(a); a.clicar("contaMetodo", { v: "email" }); assert.doesNotMatch(modal(a), /conta-em/);
  const fs = require("node:fs"), path = require("node:path"), { execFileSync } = require("node:child_process");
  execFileSync(process.execPath, [path.join(__dirname, "legal.mjs"), "--confere"]);
  if (fs.existsSync(path.join(__dirname, "../app-expo/gera-pagina.mjs"))) execFileSync(process.execPath, [path.join(__dirname, "../app-expo/gera-pagina.mjs"), "--confere"]);
});

test("Fim do treino · a moeda cai no porquinho uma vez, e só quando o pote ganha", () => {
  const a = abrirApp(); a.clicar("reiniciar");
  r(a, "var ini = fimAntes(); registraTreino('B', 'gym', S.ong); abreFim(ini, 'x'); S.tela = 'inicio'");
  r(a, "S.fimT.ganho = 1; T.moedaV = null");
  assert.match(r(a, "fimTela()"), /class="cena ganha"[\s\S]*class="mcofre"[\s\S]*class="porco"/, "a moeda fica atrás do porquinho");
  r(a, "T.moedaV = S.fimT.o"); assert.doesNotMatch(r(a, "fimTela()"), /mcofre|cena ganha/, "voltar à tela não repete");
  r(a, "T.moedaV = null; S.fimT.ganho = 0"); assert.doesNotMatch(r(a, "fimTela()"), /mcofre|cena ganha/, "teste grátis ou pote cheio");
  r(a, "S.fimT.ganho = 1; S.novos[S.fimT.o].parcial = true"); assert.doesNotMatch(r(a, "fimTela()"), /mcofre|cena ganha/, "treino parcial");
});
test("Cadastro · a pergunta da gravação só aparece no app que grava, e a resposta fica na conta", () => {
  const a = abrirApp(); a.clicar("abreOk"); assert.equal(r(a, "passos().includes('grava')"), false);
  r(a, "window.poteNativo = { gravar: true }"); assert.equal(r(a, "passos().join()"), "obj,nome,exp,grava,personal,metas,time,lemb,planos,conta");
  for (const [v, vale] of [["1", true], ["", false]]) {
    noPasso(a, "grava"); assert.match(tela(a), /<h1[^>]*>Você grava seus treinos\?<[^]*id="obcena"[^]*>Sim<[^]*>Não</);
    a.clicar("qNext"); assert.equal(r(a, "passos()[S.q.i]"), "grava", "sem resposta, não passa");
    a.clicar("qGrava", { v }); assert.equal(r(a, "passos()[S.q.i]"), "personal"); assert.equal(r(a, "S.q.grava"), vale);
    a.clicar("qBack"); assert.equal(r(a, "passos()[S.q.i]"), "grava"); a.clicar("qBack"); assert.equal(r(a, "passos()[S.q.i]"), "exp");
  }
  r(a, "S.q.grava = true; S.q.disp = [0, 2, 4]; S.q.semana = semSugere(S.q, S.q.disp); concluirQ()"); assert.equal(r(a, "S.grava"), true); assert.equal(r(a, "dadosLegiveis().conta.gravaTreinos"), true);
  r(a, "AC.refazer()"); assert.equal(r(a, "passos().includes('grava')"), false, "o Refazer não pergunta de novo");
});
test("Cadastro · o porquinho gravando sai inteiro em qualquer instante e a volta fecha sem salto", () => {
  const a = abrirApp(), g = (u, s = 0) => r(a, `PORQ.grava(${u}, ${s})`), nums = t => t.match(/-?\d+\.?\d*/g).map(Number);
  assert.doesNotMatch(r(a, "Array.from({ length: 137 }, (_, i) => PORQ.grava(i * 50, i)).join('')"), /NaN|undefined|Infinity/);
  assert.match(g(0, 75), />1:15</); assert.match(g(0, 600), />0:00</);
  const i = nums(g(0)), f = nums(g(6799.9)); assert.equal(i.length, f.length); assert.ok(i.every((v, k) => Math.abs(v - f[k]) < .3), "o fim da volta é o começo");
});
test("Cadastro · Como você treina? vem depois da gravação, aceita as três respostas e guarda na conta", () => {
  const a = abrirApp();
  for (const v of ["so", "com", "sou"]) {
    noPasso(a, "personal"); assert.match(tela(a), /<h1[^>]*>Como você treina\?<[^]*id="obcena"[^]*>Treino por conta própria<[^]*>Treino com personal&nbsp;\/ treinador<[^]*>Sou personal&nbsp;\/ treinador</); textoLimpo(a, "personal");
    a.clicar("qNext"); a.clicar("qPersonal", { v: "outro" }); assert.equal(r(a, "passos()[S.q.i]"), "personal", "sem resposta, não passa");
    a.clicar("qPersonal", { v }); assert.equal(r(a, "passos()[S.q.i]"), "metas"); assert.equal(r(a, "S.q.personal"), v);
    a.clicar("qBack"); assert.equal(r(a, "passos()[S.q.i]"), "personal");
  }
  r(a, "S.q.disp = [0, 2, 4]; S.q.semana = semSugere(S.q, S.q.disp); concluirQ()"); assert.equal(r(a, "S.personal"), "sou"); assert.equal(r(a, "dadosLegiveis().conta.comoTreina"), "Sou personal / treinador");
  r(a, "AC.refazer()"); assert.equal(r(a, "passos().includes('personal')"), false, "o Refazer não pergunta de novo");
});
test("Cadastro · quem parou no meio antes de Como você treina? volta na mesma pergunta, com e sem câmera", () => {
  const antes = ["obj", "nome", "exp", "metas", "time", "lemb", "planos", "conta"], comG = antes.flatMap(p => p === "exp" ? [p, "grava"] : [p]), a = abrirApp();
  for (const [v, cam, lista] of [[7, false, antes], [8, false, antes], [7, true, antes], [8, true, comG]]) lista.forEach((p, i) => {
    r(a, `window.poteNativo = ${cam ? "{ gravar: true }" : "undefined"}; globalThis.O = { q: Object.assign(novoQ("ob"), { v: ${v}, i: ${i}, nasc: "25/03/1995" }) }; migraQ(O); S.q = O.q`);
    assert.equal(r(a, "passos()[S.q.i]"), p, `v${v} ${cam} ${p}`); assert.equal(r(a, "S.q.v"), 9);
  });
});
test("Cadastro · o personal e o aluno saem inteiros em qualquer instante, e a volta fecha sem salto", () => {
  const a = abrirApp(), g = u => r(a, `PORQ.dupla(${u})`), nums = t => t.match(/-?\d+\.?\d*/g).map(Number);
  assert.doesNotMatch(r(a, "Array.from({ length: 109 }, (_, i) => PORQ.dupla(i * 50)).join('')"), /NaN|undefined|Infinity/);
  const i = nums(g(0)), f = nums(g(5399.9)); assert.equal(i.length, f.length); assert.ok(i.every((v, k) => Math.abs(v - f[k]) < .3), "o fim da volta é o começo");
});
test("Gravar treino · o botão abre a câmera do app, e o fim do treino a fecha", () => {
  const a = novo(), ficha = () => r(a, "academia('academia')"), msgs = () => JSON.parse(r(a, "JSON.stringify(MSG)")).filter(m => m.tipo === "gravar"), ult = () => msgs().at(-1);
  r(a, "S.sub.treino = 'academia'; S.tela = 'treino'; AC.iniciar({ pk: 'academia', nome: 'Treino A', l: persPadrao('academia') })");
  assert.ok(r(a, "!!S.wk")); assert.doesNotMatch(ficha(), /data-a="gravador"/, "sem o app que grava, não há botão");
  r(a, "globalThis.MSG = []; window.poteNativo = { gravar: true }; window.ReactNativeWebView = { postMessage: m => MSG.push(JSON.parse(m)) }");
  const onde = () => ficha().indexOf('data-a="gravador"') < ficha().indexOf('data-a="exAdd"');
  r(a, "S.grava = true"); assert.equal(onde(), true, "quem grava vê no começo"); r(a, "S.grava = false"); assert.equal(onde(), false, "os outros, no fim");
  assert.equal(ficha().split('data-a="gravador"').length, 2, "um botão só");
  r(a, "AC.gravador({})"); assert.equal(ult().abre, true); assert.match(ficha(), /Gravar treino/, "só muda quando o app confirma");
  r(a, "poteGravacao('aberta')"); assert.match(ficha(), /Fechar câmera[^]*vagagrava/);
  r(a, "poteGravacao('gravando'); poteGravacao('salvo'); poteGravacao('naoexiste')"); assert.equal(r(a, "T.gravador"), "aberta", "salvar um vídeo não fecha a câmera");
  r(a, "poteGravacao('fechada')"); assert.match(ficha(), /Gravar treino/); assert.equal(ult().abre, false);
  r(a, "AC.gravador({}); poteGravacao('semcamera')"); assert.match(modal(a), /câmera está bloqueada[^]*lembAjustes/); assert.equal(r(a, "T.gravador"), null);
  r(a, "AC.gravador({}); poteGravacao('semgaleria')"); assert.match(modal(a), /galeria está bloqueada/);
  r(a, "AC.gravador({}); poteGravacao('aberta'); AC.descartaOk()"); assert.equal(r(a, "S.wk"), null); assert.equal(ult().abre, false, "sem treino, a câmera fecha");
  r(a, "poteGravacao('aberta')"); assert.equal(r(a, "T.gravador"), null, "resposta atrasada não reabre"); assert.equal(ult().abre, false);
  r(a, "window.poteInativo = true; poteGravacao('salvo')"); assert.equal(r(a, "T.gravRecado"), "Vídeo salvo na galeria", "quem mudou de aba lê o recado ao voltar");
});

/* revisão completa de 31/12/2026 */
test("Revisão · aquecimento fica fora do volume e das séries, e a queda entra", () => {
  const a = novo();
  assert.equal(r(a, "volReg([100, 10, 'd', [[80, 5], [60, 5]]])"), 1700);
  assert.equal(r(a, "melhorSer({ id: 'leg' }, [[100, 5], [120, 3]])[0]"), 120);
  const g = r(a, "Object.keys(EX).find(assistido)"); assert.ok(g);
  assert.equal(r(a, `melhorSer({ id: '${g}' }, [[40, 8], [25, 8]])[0]`), 25, "no aparelho que ajuda, menos quilos é melhor");
  assert.equal(r(a, `evolMelhor({ id: '${g}' }, { v: 20, r: 8 }, { v: 30, r: 8 })`), true);
});
test("Revisão · bi-set: trocar os dois mantém o par, levar para longe ou tirar desfaz", () => {
  const a = novo(), l = c => JSON.parse(r(a, `(() => { const l = [{ id: 'a', bi: true }, { id: 'b' }, { id: 'c' }]; ${c}; return JSON.stringify(l.map(x => x.id + (x.bi ? '+' : '')).join('')) })()`));
  assert.equal(l("trocaLugar(l, 0, 1)"), "b+ac"); assert.equal(l("trocaLugar(l, 1, 2)"), "acb");
  assert.equal(l("tiraDoLugar(l, 1)"), "ac"); assert.equal(l("tiraDoLugar(l, 0)"), "bc");
});
test("Revisão · editor: bi-set, tirar e desfazer devolvem a ficha como estava", () => {
  const a = novo("S.treinos = [{ id: 'z', pk: 'academia', nome: 'Z', l: persPadrao('academia').slice(0, 3) }]; ");
  r(a, "AC.persOpen({ v: 'z' }); AC.pBi({ i: 0 })"); assert.match(tela(a), /Junto com o próximo/);
  const antes = r(a, "JSON.stringify(persLista())"); r(a, "AC.pTira({ i: 0 })"); assert.equal(r(a, "persLista().length"), 2);
  r(a, "AC.desfazer({})"); assert.equal(r(a, "JSON.stringify(persLista())"), antes);
});
test("Revisão · listas compridas abrem mais no toque e a busca nova volta ao começo", () => {
  const a = novo(); assert.equal(r(a, "listaN('p', '', 20)"), 20); r(a, "T.listaN.p.n = 50");
  assert.equal(r(a, "listaN('p', '', 20)"), 50); assert.equal(r(a, "listaN('p', 'rosca', 20)"), 20);
  assert.match(r(a, "listaMais('p', 20, 90)"), /Mostrar mais \(20 de 90\)/); assert.equal(r(a, "listaMais('p', 9, 9)"), "");
});
test("Revisão · o peso anotado vale no app todo, um por dia", () => {
  const a = novo("S.cal = calDoCorpo({ altura: 170, peso: 80, nasc: '1995-03-25', sexo: 'f' }, 'gordura'); ");
  r(a, "S.pesos = [['2026-01-01', 80]]; pesoAnota(79); pesoAnota(78.5)");
  assert.equal(r(a, "S.pesos.length"), 2); assert.equal(r(a, "S.cal.perfil.peso"), 78.5); assert.equal(r(a, "pesoAtual()"), 78.5);
  assert.match(r(a, "pesoCard()"), /78,5 kg[^]*−1,5 kg desde/);
});
test("Revisão · exercício sem carga também tem evolução", () => {
  const a = novo("S.cargas = { prancha: [['01/11', 305, 0, 30], ['08/11', 312, 0, 45]] }; ");
  assert.ok(r(a, "exsComCarga().some(x => x.id === 'prancha')")); assert.match(r(a, "evolEx(exsComCarga().find(x => x.id === 'prancha'), 'semanal')"), /45 s[^]*\+15 s/);
});
test("Revisão · comidas do dia a dia são reconhecidas na descrição", () => {
  const a = novo(), ok = t => assert.equal(r(a, `comidaLe(${JSON.stringify(t)}).every(x => x.item)`), true, t);
  ["água", "1 hamburguer", "arroz feijão e carne", "miojo", "sushi"].forEach(ok);
});
test("Revisão · a comida entra no dia que está aberto, e sair da tela volta para hoje", () => {
  const a = novo("S.tela = 'calorias'; "); r(a, "desenhar(true)"); r(a, "AC.calVai({ v: '-1' })");
  const dia = r(a, "calDiaAberto()"); assert.notEqual(dia, r(a, "diaLocal()")); assert.match(tela(a), /Ontem/);
  r(a, "AC.ir({ v: 'inicio' })"); assert.equal(r(a, "calDiaAberto()"), r(a, "diaLocal()"));
});
test("Revisão · treino avulso, treino rápido e comida descrita sobrevivem a fechar o app", () => {
  const a = novo("S.tela = 'rapido'; T.rap = { passo: 3, min: 20, onde: 'academia', foco: 'corpo', l: [] }; T.comidaTx = 'sopa'; ");
  r(a, "gravar(); T.rap = null; T.comidaTx = null; rascunhoTira()"); assert.equal(r(a, "T.rap.min"), 20); assert.equal(r(a, "T.comidaTx"), "sopa");
  r(a, "T.rap = null; T.comidaTx = null; S.tela = 'inicio'; gravar()"); assert.equal(r(a, "S.rascunhos === undefined"), true);
});
test("Revisão · atividade sem nada pendente entra como extra, sem contar na meta", () => {
  const a = novo("S.exSem = null; "); registrar(a, "corrida", 5); const n = r(a, "ativFeitas('corrida')");
  registrar(a, "corrida", 6); assert.equal(r(a, "ativFeitas('corrida')"), n); assert.equal(r(a, "S.novos.at(-1).extra"), true); regras(a, "extra");
});
test("Revisão · o app do celular recebe a hora do fim do descanso, e zero quando ele acaba", () => {
  const a = novo(); r(a, "globalThis.MSG = []; window.poteNativo = { descanso: true }; window.ReactNativeWebView = { postMessage: m => MSG.push(JSON.parse(m)) }; AC.iniciar({ pk: 'academia', nome: 'A', l: persPadrao('academia') }); S.rest = Date.now() + 60000; avisaDescanso(); S.rest = null; avisaDescanso()");
  const m = JSON.parse(r(a, "JSON.stringify(MSG)")).filter(x => x.tipo === "descanso").map(x => x.em > 0); assert.deepEqual(m.slice(-2), [true, false]);
});
test("Revisão · o conteúdo da janela só muda por dlgPoe, que não apaga o aviso que está dentro dela", () => {
  const js = require("node:fs").readdirSync(__dirname + "/js").map(f => require("node:fs").readFileSync(__dirname + "/js/" + f, "utf8")).join("\n");
  assert.equal(js.split("dlg.innerHTML =").length - 1, 1);
});
test("Revisão · as listas de exercícios mostram como fazer sem sair da lista", () => {
  const a = abrirApp(), h = a.rodar(`movLinhas("academia", exsDaAtiv("academia"), "", new Set()).slice(0, 3).map(r => movLinha("academia", r, "pAdd")).join("")`);
  assert.equal(h.split('data-a="comoLista"').length - 1, 3);
  assert.ok(!/undefined/.test(h));
  assert.match(a.rodar(`comoHtml(exPor("academia", "leg"))`), /<ol class="pas">(<li>.+<\/li>){3}/);
  assert.match(a.rodar(`varEscolha("academia", "supreto", "").html`), /Como fazer/);
});
const comEx = () => novo(`S.exProp = { academia: [{ id: "u-1", nome: "Meu ex", reg: "reps" }] }; S.treinos = [{ id: "z", pk: "academia", nome: "T", de: "01/01", l: [{ ...itPadrao(exPor("academia", "u-1")), bi: true, desc: 75 }, itPadrao(exPor("academia", "leg"))] }];`);
test("Revisão · mudar o jeito de anotar mantém o bi-set e o descanso", () => {
  const a = comEx(); a.rodar(`exPropPoeReg("academia", exProprios("academia")[0], "tempo")`);
  assert.deepEqual(JSON.parse(a.rodar(`JSON.stringify([S.treinos[0].l[0].bi, S.treinos[0].l[0].desc, S.exProp.academia[0].reg])`)), [true, 75, "tempo"]);
});
test("Revisão · recriar um exercício tirado usa o jeito escolhido agora", () => {
  const a = comEx(); a.rodar(`S.exProp.academia[0].fora = true`);
  assert.deepEqual(JSON.parse(a.rodar(`exPropCria("academia", "meu EX", "tempo"); JSON.stringify(S.exProp.academia)`)), [{ id: "u-1", nome: "Meu ex", reg: "tempo" }]);
});
test("Revisão · nenhuma ação fica sem botão que leve a ela", () => {
  const fs = require("node:fs"), arqs = fs.readdirSync(__dirname + "/js").map(f => __dirname + "/js/" + f).concat(__dirname + "/index.html", __dirname + "/minha-academia.js"), js = arqs.map(f => fs.readFileSync(f, "utf8")).join("\n");
  const so = JSON.parse(abrirApp().rodar("JSON.stringify(Object.keys(AC))")).filter(k => js.split(new RegExp(`\\b${k}\\b`)).length <= 2);
  assert.deepEqual(so.sort(), ["qEditar", "semDisp"]);
});
test("Revisão · erro ao guardar ou apagar uma máquina não vira aviso de sucesso, e tocar duas vezes salva uma só", () => {
  const m = require("node:fs").readFileSync(__dirname + "/minha-academia.js", "utf8"), ac = require("node:fs").readFileSync(__dirname + "/js/acoes.js", "utf8");
  assert.match(m, /if \(A\.salvando\) return; A\.salvando = true;/);
  assert.match(m, /if \(gravou !== false\) toast\(/);
  assert.match(ac, /if \(ok !== false\) toast\("Equipamento excluído"\)/);
});
test("Revisão · escolher treino recomendado para um dia da semana conta como tela de dentro", () => {
  const a = novo(`S.tela = "explorar"; S.expK = "academia"; S.expDe = "semana";`);
  assert.equal(a.rodar("telaFunda()"), true);
  assert.equal(a.rodar(`S.expDe = "treino"; telaFunda()`), false);
});
test("Revisão · tirar exercício do treino avulso pode ser desfeito", () => {
  const a = novo(`S.tela = "avulso"; S.avK = "academia"; T.av = avNovo(); T.av.exs.push({ ...T.av.exs[0], r: "7" });`);
  a.rodar(`avLer = () => {}; AC.avTira({ i: "1" })`); assert.equal(a.rodar("T.av.exs.length"), 1);
  a.rodar("AC.desfazer()"); assert.equal(a.rodar("T.av.exs[1].r"), "7");
});
test("Revisão · sem câmera, o aviso indica um caminho que existe naquele modo", () => {
  const a = novo("");
  assert.match(a.rodar(`semCameraTx({ modo: "codigo" })`), /Digite o código de barras/);
  assert.match(a.rodar(`semCameraTx({ modo: "foto" })`), /foto da galeria/);
});
test("Revisão · o aviso não cobre os botões da janela e continua legível com transparência reduzida", () => {
  const css = require("node:fs").readFileSync(__dirname + "/estilo.css", "utf8");
  assert.match(css, /dialog #toast\{top:[^}]*bottom:auto\}/);
  assert.doesNotMatch(css, /prefers-reduced-transparency[^\n]*#toast\{[^}]*background:var\(--sup\)/);
});
