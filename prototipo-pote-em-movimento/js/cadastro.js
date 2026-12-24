/* ---------- planos (questionário e perfil) ---------- */
/* as atividades da pessoa primeiro; todas as 7 estão em todos os planos */
const atividadesDoPlano = ob => { const c = ob ? S.q : null, ks = c ? semK(c) : ativsK(), nomes = ks.map(ativCurto);
  return `${nomes.length ? `${nomes.join(", ")}${nomes.length < 7 ? " e as outras atividades do app" : ""}` : "As 7 atividades do app"}, pote, times e liga`; };
/* quanto o anual economiza em relação a 12 meses do mensal */
const econ = p => Math.round((1 - p.a / (p.m * 12)) * 100);
/* exportação: o que a pessoa reconhece, com nomes legíveis */
const rotuloQ = (k, v) => (OPS[k]?.[2] || []).find(([c]) => c === v)?.[1] || v || null;
const dadosLegiveis = () => {
  const tipo = t => t === "gym" ? "Academia" : t === "run" ? "Corrida / caminhada" : ativNome(t);
  const pl = S.ob ? semPlano() : {};
  return {
    conta: { nome: S.nome || null, objetivo: rotuloQ("obj", S.obj), experiencia: rotuloQ("exp", S.exp), contaDeExemplo: !!S.contaExemplo },
    plano: S.ob ? { nome: P().nome, ciclo: S.ciclo, testeGratisAte: emTeste() ? fimTeste() : null, trocaAgendada: S.troca ? `${PLANOS[S.troca.plano].nome} ${S.troca.ciclo}` : null, renovacaoCancelada: !!S.cancel } : null,
    ong: ONGS[S.ong]?.nome || null,
    metasPorSemana: S.ob ? Object.fromEntries(ATIV_KS().map(k => [ativNome(k), ativMetaPadrao(k)]).filter(([, v]) => v > 0)) : {},
    minhaSemana: Object.fromEntries(DIAS_L.map((d, i) => [d, (pl[i] || []).map(k => ({
      atividade: ativNome(k), treino: trDoDia(k, i)?.nome ?? null, alarme: alDe(i, k) || null
    }))])),
    treinosRegistrados: S.novos.map(n => ({ data: n.data, treino: n.nome, atividade: tipo(n.tipo), medida: n.medida || null,
      ...(n.t == null ? {} : { duracaoSegundos: n.t }), ...(n.m == null ? {} : { distanciaMetros: n.m }),
      ...(n.modo ? { modo: MODOS_C[n.tipo]?.find(([k]) => k === n.modo)?.[1] || n.modo } : {}), parcial: !!n.parcial, extra: !!n.extra, registradoDepois: !!n.manual })),
    meusTreinos: (S.treinos || []).map(t => ({ nome: t.nome, atividade: ativNome(ativDe(t.pk)), itens: (t.l || []).map(it => itInfo(t.pk, it).nome) })),
    dadosDeSaude: S.saude ? { limitacoes: S.saude.lim, guardadoEm: S.saude.em } : null,
    calorias: S.cal ? { dadosDaMeta: S.cal.perfil || null, metaPorDia: calMeta() || null, dias: Object.fromEntries(Object.entries(S.cal.dias || {}).map(([d, L]) => [d, L.map(r => ({ refeicao: refNome(r.ref), alimentos: r.itens.map(x => ({ nome: x.nome, ...(x.unidade === "mL" ? { mililitros: gDe(x) } : { gramas: gDe(x) }), kcal: kcalDe(x),
      ...(x.codigo ? { codigoDeBarras: x.codigo, fonte: "Open Food Facts" } : {}) })) }))])) } : null,
    preferencias: { tomDoPorquinho: S.tom, aparencia: S.tema, pausa: S.pausa || null }
  };
};
const precoPlano = (plano, ciclo) => ciclo === "anual" ? `${brl(plano.a)} por ano` : `${brl(plano.m)} por mês`;
/* com uma troca agendada, a próxima cobrança já é a do plano novo */
const precoCobranca = () => S.troca ? `${precoPlano(PLANOS[S.troca.plano], S.troca.ciclo)}, do ${PLANOS[S.troca.plano].nome} ${S.troca.ciclo}` : precoPlano(P(), S.ciclo);
function planosHtml(ctx) {
  const ob = ctx === "ob", sel = ob ? S.q.plano : (S.planoSel || S.plano), ci = ob ? S.q.ciclo : (S.cicloSel || S.ciclo), meta = qTot(ob ? S.q : S.prox);
  const igual = !ob && sel === S.plano && ci === S.ciclo, x = PLANOS[sel];
  const preco = precoPlano(x, ci);
  const vigenciaAtual = emTeste() ? ` Teste grátis até ${fimTeste()}.` : semAcesso() ? ` ${acessoTx()}` : ` Renovação em ${renova()}.`;
  const vigencia = sobe(sel)
    ? emTeste() ? ` Os recursos do ${x.nome} liberam na hora. O teste grátis continua até ${fimTeste()}, quando começa a cobrança.`
      : ` Os recursos do ${x.nome} liberam na hora.`
    : emTeste() ? ` A troca vale no fim do teste grátis, em ${fimTeste()}, quando começa a cobrança.`
      : ` A troca vale na renovação, em ${renova()}.`;
  const deQ = ob ? S.q : null, ordem = ["solidario", "pro", "basico"], ate = k => PLANOS[k].pote * 12;
  /* os três planos lado a lado, na mesma ordem dos cartões. O nome no topo da coluna também escolhe o plano */
  const col = { basico: 1, pro: 2, solidario: 3 }, cel = v => v === "sim" ? `<span class="tem">${I.check}<span class="sr">inclui</span></span>` : v ? v.replace("com selo Solidário", "com selo") : `<span class="nem">${I.traco}<span class="sr">não inclui</span></span>`;
  const inclui = `<details class="mais plcomp" ${$(".plcomp")?.open === true ? "open" : ""}><summary>Compare os planos</summary>
      <table class="compara"><thead><tr><td></td>${ordem.map(k => `<th scope="col" class="${k === sel ? "on" : ""}"><button data-a="plSel" data-v="${k}" aria-pressed="${k === sel}">${PLANOS[k].nome}</button></th>`).join("")}</tr></thead>
      <tbody><tr><th scope="row"><span>Para a ONG, por mês</span></th>${ordem.map(k => `<td class="${k === sel ? "on" : ""}"><b class="din">até R$ ${PLANOS[k].pote}</b></td>`).join("")}</tr>
      ${BENEF.map(b => { const at = b[0] === "ATIVIDADES", gl = GLOSSARIO[at ? "pote, times e liga" : b[0]], nome = at ? "Atividades, pote, times e liga" : b[0], dica = at ? `${atividadesDoPlano(ob)}. ${gl}` : gl;
        return `<tr><th scope="row"><button data-a="plDica" data-v="${esc(b[0])}" aria-expanded="${T.plDica === b[0]}">${nome}</button></th>${ordem.map(k => `<td class="${k === sel ? "on" : ""}">${cel(b[col[k]])}</td>`).join("")}</tr>${T.plDica === b[0] ? `<tr class="dicap"><td colspan="4"><p class="s p2">${dica}</p></td></tr>` : ""}`; }).join("")}</tbody></table></details>`;
  const valor = p => `${ci === "anual" ? `<s class="s p2"><span class="sr">12 meses do mensal custam </span>${brl(p.m * 12)}</s> ${brl(p.a)}` : brl(p.m)}<span class="s p2" style="font-weight:400"> por ${ci === "anual" ? "ano" : "mês"}</span>`;
  const fimT = ob ? isoMais(DATA_TREINO_ISO, 7) : "";
  return `<h1 tabindex="-1">${ob ? "Plano pronto" : "Planos"}</h1>${ob ? `<p class="p2 mt">${comNome("este é o seu caminho.")}</p>` : `<p class="p2 mt">Hoje: ${P().nome} ${S.ciclo}.${igual ? vigenciaAtual : vigencia}</p>`}
    <section class="ganhap" aria-label="O que você ganha"><svg class="augep" viewBox="0 0 250 118" aria-hidden="true"><ellipse cx="125" cy="111" rx="108" ry="6" fill="var(--fill)"/>${porco(14, 4, 1, true)}<g transform="translate(-122 -13)">${potinho(46).replace(/R\$[^<]*/, brl(PLANOS[sel].pote).replace(",00", ""))}</g></svg><ul class="ganha">
      <li>${I.meta}<span><b>${OBJ_FIM[ob ? deQ.obj : S.obj] || OBJ_FIM.saude}</b></span></li>
      <li>${I.calendario}<span><b>${meta * 52} treinos em um ano</b>, ${meta} por semana</span></li>
      <li>${I.potinho}<span><b>Até ${brl(ate(sel))} por ano</b> ${ONGS[ob ? deQ.ong || "patas" : S.ong].para}</span></li>
      ${sel === "basico" ? "" : `<li>${I.progresso}<span><b>A carga certa na hora certa</b>, com todos os treinos prontos</span></li>`}</ul></section>${ob ? "" : avisoTrocaAgendada()}
    <div class="esc" role="radiogroup" aria-label="Cobrança">${[["mensal", "Mensal"], ["anual", `Anual <small>−${econ(x)}%</small>`]].map(([k, l]) => `<button ${attrsRadio(ci === k)} aria-pressed="${ci === k}" data-a="ciclo" data-v="${k}">${l}</button>`).join("")}</div>
    <div role="radiogroup" aria-label="Plano" class="planos">${ordem.map(k => { const p = PLANOS[k], on = sel === k; return `<button class="plano${k === "pro" ? " destaque" : ""}" ${attrsRadio(on)} data-a="plSel" data-v="${k}">
      ${k === "pro" && ob ? '<span class="selo">Recomendado</span>' : ""}<span class="linha"><h2>${p.nome}${!ob && k === S.plano ? ' <span class="s p2">(atual)</span>' : ""}</h2>${on ? "" : `<span class="num pmin">${valor(p)}</span>`}<span class="mk" style="width:24px;height:24px;color:var(--acao)">${on ? I.marcado : I.vazio}</span></span>
      ${on ? `<span class="num" style="display:block;margin-top:5px">${valor(p)}</span>` : ""}
      <span class="s" style="display:block;margin-top:5px"><b>Até ${brl(p.pote)} por mês para a ONG</b></span>
      ${on ? `<span class="s" style="display:block;margin-top:5px">${ci === "anual" ? `Economize ${econ(p)}% em relação ao mensal (${brl(p.a / 12)} por mês)` : `Cerca de ${brl(p.m / 30)} por dia`}</span><span class="s p2" style="display:block;margin-top:5px">${PL_RES[k]}</span>` : ""}</button>`; }).join("")}</div>
    ${inclui}
    ${ob ? `<section class="resumo" aria-labelledby="pltes"><h2 id="pltes">Como funciona o teste grátis</h2><ol class="linhat">
      <li>${I.check}<span><b>Hoje</b> Tudo liberado, sem pagar nada. Os treinos contam para a meta, e o pote só enche depois do teste.</span></li>
      <li>${I.relogio}<span><b>${cap(dataLonga(isoMais(fimT, -AVISO_DIAS)))}.</b> Avisamos que faltam 2 dias.</span></li>
      <li>${I.estrela}<span><b>${cap(dataLonga(fimT))}.</b> Primeira cobrança, de ${preco}. Cancele antes e não paga nada.</span></li></ol></section>` : ""}
    ${ob ? `<section class="resumo" aria-labelledby="pleq"><h2 id="pleq">Da equipe Pote</h2><p>Continuar treinando é mais difícil do que começar. Por isso, aqui, cada treino seu também ajuda alguém.</p><p class="mt">Se o Pote não servir para você, cancele no teste e não paga nada.</p></section>` : ""}
    ${duvidasHtml(x, ci)}
    <p class="s mt2">${valorTx(x, meta, ob ? SEMS : SEMS_DEZ, ob ? "" : `Em ${MES_P}, `)} <b>O valor dos treinos não feitos fica com a empresa Pote.</b></p>
      <p class="s p2 mt" style="text-align:center">Versão de teste: nada é cobrado.</p>
      <div class="linha" style="justify-content:center;flex-wrap:wrap;gap:0 13px"><button class="lk s" data-a="doc" data-v="termos">Termos</button><button class="lk s" data-a="doc" data-v="priv">Privacidade</button><button class="lk s" data-a="restaurar">Restaurar compra</button></div>
    <div class="qrod fixa">${ob ? `<p class="s" style="text-align:center"><b>${x.nome}</b> · 7 dias grátis, depois ${preco}</p>
      <button class="btn" data-a="qNext">Começar o teste grátis</button>` : igual ? `<button class="btn" data-a="${S.troca ? "plCancelaTroca" : "ir"}" data-v="${planosOrigem()}">Manter o ${P().nome}</button>` : `<button class="btn" data-a="plTroca">Trocar para ${x.nome} ${ci}</button>`}</div>`;
}
const OBJ_FIM = { forca: "Mais força, com a carga subindo na hora certa", gordura: "Treino e calorias no mesmo lugar, para perder gordura", saude: "Mais disposição, com uma rotina que cabe na sua semana", correr: "Correr melhor, com ritmo e trajeto de cada saída" };
/* dúvidas que seguram a decisão; as respostas são as regras que o app cumpre de verdade */
function duvidasHtml(x, ci) {
  const pares = [
    ["Vale a pena para mim?", `Vale se um compromisso ajuda você a aparecer. O ${x.nome} custa ${ci === "anual" ? `${brl(x.a / 365)} por dia no anual` : `cerca de ${brl(x.m / 30)} por dia`}, e os treinos cumpridos somam até ${brl(x.pote)} por mês na doação da Pote. Use os 7 dias grátis para descobrir.`],
    ["E se eu esquecer de cancelar?", (S.ob && !emTeste() ? "Avisamos 2 dias antes de cada renovação: " : "Avisamos 2 dias antes do fim do teste e 2 dias antes de cada renovação: ") + "no Início do app e com uma notificação no celular, se você deixar as notificações ligadas."],
    ["Como eu cancelo?", "Em Perfil, no cartão do seu plano, toque em Cancelar renovação. No app final, a loja do celular confirma. Você usa tudo até o fim do período."],
    ["Posso pedir reembolso?", "No teste grátis não há cobrança. Depois dela, o pedido é feito à loja em que você assinou, App Store ou Google Play, e é ela que decide. Pela lei, você também pode desistir em até 7 dias depois de contratar."],
    ["E se eu perder um dia?", `O treino daquele dia não conta para a meta, e fazer em outro dia não substitui. ${x.prot ? `No ${x.nome}, ${x.prot === 1 ? "1 proteção por mês mantém" : `${x.prot} proteções por mês mantêm`} a sua sequência se a semana não fechar.` : "No Básico, a sequência recomeça se a semana não fechar."} Doença ou viagem? Dá para pausar.`],
    ["O que acontece se eu cancelar?", "Você continua registrando treinos e refeições. Só os recursos dos planos param, e o pote deixa de encher."],
    ["Quem paga a doação?", "A empresa Pote, no último dia do mês. Você paga só a assinatura."]
  ];
  return `<section class="resumo" aria-labelledby="pldu"><h2 id="pldu">Dúvidas comuns</h2><div class="duvidas">${pares.map(([p, r]) => `<details><summary>${p}</summary><p class="s">${r}</p></details>`).join("")}</div></section>`;
}

/* ---------- questionário: uma pergunta por tela; os dados só ficam guardados se a pessoa tiver 18 anos ou mais ---------- */
function novoQ(modo) {
  const metas = modo === "prox" ? S.prox : zero().prox;
  const ant = modo === "prox";
  /* tudo o que tem alternativas já vem com uma sugestão marcada, menos a idade, que é declaração da pessoa, e os dados de saúde */
  return { modo, i: 0, idade: null, obj: ant ? S.obj || null : "saude", exp: ant ? S.exp || null : "ini", g: metas.g, r: metas.r, x: { ...metas.x },
    lim: ant && S.saude?.lim ? [...S.saude.lim] : [], limOk: ant && !!S.saude ? true : undefined, ong: S.ong || "patas", nome: "", v: 3, plano: "pro", ciclo: "mensal", disp: [], semana: null, semAl: null, sug: false };
}
const limTx = q => q.lim.concat((q.limOutra || "").trim() || []).join(", ") || "a limitação que você descrever";
const passos = () => S.q.modo === "ob" ? modoDemo ? PASSOS_DEMO : PASSOS_OB : PASSOS_PROX;
/* de onde se volta depois de corrigir uma resposta no resumo dos planos */
const passoResumo = () => { const i = passos().indexOf("planos"); return i < 0 ? passos().length - 1 : i; };
/* o que treinar e quantas vezes: o app reparte as vezes entre as atividades escolhidas */
const ATIVS_Q = [["g", "Academia", I.treino], ["r", "Corrida ou caminhada", TENIS], ...MODS.map(m => [m.k, m.n, ic(m.d)])];
const ativQ = q => q.ativ || ATIVS_Q.map(([k]) => k).filter(k => k === "g" || k === "r" ? q[k] : (q.x || {})[k]);
function reparte(q, n) {
  const L = ativQ(q), ord = q.obj === "correr" && L.includes("r") ? ["r", ...L.filter(k => k !== "r")] : L, c = {};
  for (let i = 0; i < n && L.length; i++) { const k = ord[i % L.length]; c[k] = Math.min(6, (c[k] || 0) + 1); }
  q.g = c.g || 0; q.r = c.r || 0; q.x = Object.fromEntries(MODS.filter(m => c[m.k]).map(m => [m.k, c[m.k]]));
  q.metasMexidas = true; q.semana = null;
}
const vezesDe = q => { const n = Math.max(1, ativQ(q).length); return [2, 3, 4, 5, 6, 7].filter(v => v >= n && v <= 6 * n); };
const primeiroNome = (c = S.q?.modo === "ob" ? S.q : S) => String(c.nome || "").trim().split(/\s+/)[0].slice(0, 20);
/* "Ana, seu plano está pronto" ou, sem nome, "Seu plano está pronto" */
const comNome = t => { const n = primeiroNome(); return n ? `${esc(n)}, ${t}` : cap(t); };
/* dias sugeridos conforme o número de treinos, com descanso entre eles */
const diasSugeridos = n => ({ 1: [0], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4] }[n] || [0, 1, 2, 3, 4, 5]);
let BLOQ = false;
const CONTA_METODOS = {
  google: { nome: "Google", icone: `<svg viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.79 2.72v2.26h2.91c1.7-1.57 2.68-3.88 2.68-6.62Z"/>
    <path fill="#34A853" d="M9 18c2.43 0 4.47-.81 5.96-2.18l-2.91-2.26c-.81.54-1.84.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H.95v2.33A9 9 0 0 0 9 18Z"/>
    <path fill="#FBBC05" d="M3.96 10.71a5.4 5.4 0 0 1 0-3.42V4.96H.95a9 9 0 0 0 0 8.08l3.01-2.33Z"/>
    <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A8.64 8.64 0 0 0 9 0 9 9 0 0 0 .95 4.96l3.01 2.33C4.67 5.16 6.66 3.58 9 3.58Z"/>
  </svg>` },
  apple: { nome: "Apple", icone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.5 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.57-2.33 4.5-3.74 4.25Z"/></svg>` },
  email: { nome: "e-mail", icone: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>') },
  telefone: { nome: "telefone", icone: ic('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17h2"/>') }
};
const contaPasso = () => !S.ob && S.q?.modo === "ob" && !BLOQ && passos()[S.q.i] === "conta";
/* a tela de conta aparece no fim do plano ou quando a pessoa toca em Entrar, no começo */
const precisaConta = () => contaPasso() || (!S.ob && !!T.entrarConta && S.q?.modo === "ob" && !BLOQ);
const HIST_Q = "poteQuestionario";
const HIST_ABA = "poteAba";
const HIST_SUB = "poteSubTela";
const HIST_EDITOR = "poteEditorFicha";
function marcarPassoQ(anterior, novo = true) {
  const h = window.history;
  if (!h || !S.q || self !== top) return;
  const atual = h.state;
  const profundidade = atual?.[HIST_Q] === S.q.modo ? atual.profundidade || 0 : 0;
  const estado = { [HIST_Q]: S.q.modo, passo: S.q.i, anterior, profundidade: profundidade + Number(novo) };
  if (novo) h.pushState(estado, ""); else h.replaceState(estado, "");
}
function marcarAba(nova = false) {
  const h = window.history;
  if (!h || self !== top || !ABAS.some(([k]) => k === S.tela)) return;
  if (h.state?.[HIST_ABA] === S.tela) return;
  const estado = { [HIST_ABA]: S.tela };
  if (nova) h.pushState(estado, ""); else h.replaceState(estado, "");
}
function marcarSubTela(tela, dados = {}) {
  const h = window.history;
  if (!h || self !== top || h.state?.[HIST_SUB] === tela) return;
  h.pushState({ [HIST_SUB]: tela, ...dados }, "");
}
function voltarDaSubTela(tela) {
  const h = window.history;
  if (self !== top || h?.state?.[HIST_SUB] !== tela) return false;
  h.back();
  return true;
}
function protegerHistoricoFicha() {
  const h = window.history;
  if (!h || self !== top || h.state?.[HIST_EDITOR]) return;
  h.pushState({ [HIST_EDITOR]: true }, "");
}
function encerrarHistoricoFicha(apos = () => {}) {
  const h = window.history;
  if (self === top && h?.state?.[HIST_EDITOR]) {
    T.aposHistoricoFicha = apos;
    h.back();
  } else apos();
}
function encerrarHistoricoQ() {
  const h = window.history;
  if (!h || self !== top) return;
  const profundidade = h.state?.[HIST_Q] ? h.state.profundidade || 0 : 0;
  if (profundidade) {
    T.encerrandoQ = true;
    h.go(-profundidade);
  } else marcarAba();
}
function voltarPassoQ(passo) {
  const h = window.history, estado = h?.state;
  if (estado?.[HIST_Q] === S.q.modo && estado.passo === S.q.i && estado.anterior === passo) {
    h.back();
    return;
  }
  S.q.i = passo;
  marcarPassoQ(null, false);
  limparAviso();
  desenhar(true);
}
const OPS = {
  idade: ["Sua idade", "O Pote é para maiores de 18 anos.", [["menor", "Menos de 18 anos"], ["maior", "18 anos ou mais"]]],
  obj: ["Seu objetivo", "Onde você quer chegar?", [["forca", "Ficar mais forte"], ["gordura", "Perder gordura"], ["saude", "Ter mais disposição"], ["correr", "Correr melhor"]]],
  exp: ["Seu ponto de partida", "O plano começa de onde você está.", [["nunca", "Nunca treinei"], ["volta", "Estou voltando"], ["ini", "Treino há menos de 1 ano"], ["exp", "Treino há mais de 1 ano"]]]
};
/* metas sugeridas pelo objetivo e pela experiência, até a pessoa mexer nelas */
const metasPadrao = (obj, exp) => { const m = { forca: [3, 0], gordura: [2, 2], saude: [2, 1], correr: [1, 2] }[obj] || [2, 1];
  return iniciante(exp) ? { g: Math.min(m[0], 2), r: Math.min(m[1], obj === "correr" ? 2 : 1) } : { g: m[0], r: m[1] }; };
/* no Básico, os treinos prontos são os de iniciante */
const NIVEL_INTER = new Set(["Costas e bíceps", "Circuito metabólico", "Força com kettlebell", "Intervalado leve", "Ritmo para os 5 km", "Tiros na bicicleta", "Resistência 1500 m", "Tiros de 100 m"]);
const recInter = r => !!r.rec && NIVEL_INTER.has(r.nome);
function recomenda(q) {
  const nov = q.exp === "nunca" || q.exp === "volta", bas = (q.plano || S.troca?.plano || S.plano) === "basico";
  const g = !q.g ? null : bas ? "Corpo todo A/B" : q.g <= 2 ? (nov ? "Corpo todo A/B" : "Superior/Inferior") : q.g === 3 ? (nov ? "Corpo todo A/B" : "A·B·C") : q.g === 4 ? "Superior/Inferior" : "Push·Pull·Legs";
  const r = !q.r ? null : bas || nov || q.obj !== "correr" ? "Do zero aos 5 km" : "Rumo aos 10 km";
  const pq = `${nov ? "Você está começando ou voltando" : "Você já treina"}${q.obj ? ` e quer ${{ forca: "ganhar força e massa", gordura: "perder gordura", saude: "saúde e disposição", correr: "correr melhor" }[q.obj]}` : ""}`;
  return { g, r, pq };
}
const contaMetodos = acao => `<div class="conta-metodos" role="group" aria-label="Métodos de acesso">${["google", "apple", "email", "telefone"].map(v =>
  `<button class="conta-metodo" data-a="contaMetodo" data-v="${v}" aria-label="${acao} ${CONTA_METODOS[v].nome}">${CONTA_METODOS[v].icone}<span>${cap(CONTA_METODOS[v].nome)}</span></button>`).join("")}</div>`;
const contaErroNaTela = tx => { const e = $("#conta-er", dlg); if (e) { e.textContent = tx; e.hidden = !tx; } };
function contaTela() {
  const entrar = !!T.entrarConta;
  return `<section class="conta-inicio" aria-labelledby="conta-titulo">
    <div class="conta-topo">${entrar ? `<div class="qtopo"><button data-a="contaModo" data-v="criar" aria-label="Voltar">${I.voltar}</button></div>` : qTopo()}</div>
    <div class="conta-form">
      <h1 id="conta-titulo" tabindex="-1">${entrar ? "Entrar" : "Salve seu plano"}</h1>
      <p class="p2 mt">${entrar ? "Continue de onde você parou." : "Para não perder nada se trocar de celular."}</p>
      ${contaMetodos(entrar ? "Entrar com" : "Criar conta com")}
      ${entrar ? '<button class="lk" data-a="copiaRec">Recuperar com um código</button>' : '<button class="btn b2 mt" data-a="qNext">Agora não</button>'}
    </div>
    <div class="conta-porco" aria-hidden="true">
      <svg viewBox="0 6 110 82" preserveAspectRatio="xMidYMax meet">${porco(0, 0, 1, false)}</svg>
    </div>
  </section>`;
}
/* no cadastro, a barra já começa em 20%; no Refazer, segue contando os passos */
const qPct = () => { const n = passos().length; return S.q.modo === "ob" ? Math.round(20 + 80 * S.q.i / (n - 1)) : Math.round((S.q.i + 1) / n * 100); };
const qTopo = () => { const q = S.q, p = qPct();
  return `<div class="qtopo">${q.i || q.modo !== "ob" ? `<button data-a="qBack" aria-label="Voltar">${I.voltar}</button>` : ""}<div class="qbar" role="progressbar" aria-label="Montando o seu plano" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div>${q.modo === "ob" ? "" : `<span class="s p2 n">${q.i + 1} de ${passos().length}</span>`}</div>`; };
function questionario() {
  const q = S.q, ps = passos(), st = ps[q.i];
  const topo = qTopo();
  const fixa = ["nome", "pronto", "lim"].includes(st) ? "" : " fixa";   // com teclado ou dois botões, o rodapé rola junto em telas baixas
  const rod = (txt, dis) => `<div class="qrod${fixa}"><button class="btn" data-a="qNext" ${dis ? "disabled" : ""}>${txt || "Continuar"}</button></div>`;
  if (BLOQ) return `${topo}<h1 tabindex="-1">Só para adultos</h1><p class="mt">O Pote é para maiores de 18 anos: tem assinatura, ranking e dinheiro para ONGs. Nenhum dado seu foi guardado.</p>${rod("Corrigir minha resposta")}`;
  if (OPS[st]) { const [t, d, op] = OPS[st]; return `${topo}<h1 tabindex="-1">${t}</h1>${d ? `<p class="p2 mt">${d}</p>` : ""}<div class="mt2">${radios("qOp", op, q[st])}</div>${rod("", !q[st])}`; }
  if (st === "nome") return `${topo}<h1 tabindex="-1">Seu nome</h1><p class="p2 mt" id="qnd">Como podemos te chamar?</p>
    <input id="qnome" class="campo mt2" data-f="qNome" aria-label="Seu nome" aria-describedby="qnd" maxlength="40" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" value="${esc(q.nome || "")}">
    ${rod((q.nome || "").trim() ? "Continuar" : "Pular")}`;
  if (st === "cria") return criaTela();
  if (st === "previ") return `${topo}${previsaoTela()}${rod("Ver o meu plano")}`;
  if (st === "ativ") { const L = ativQ(q); return `${topo}<h1 tabindex="-1">O que treinar</h1><p class="p2 mt">Marque tudo o que você gosta.</p>
    <div class="mt juntas" role="group" aria-label="Atividades">${ATIVS_Q.map(([k, n, ico]) => `<button class="op" aria-pressed="${L.includes(k)}" data-a="qAtiv" data-v="${k}"><span class="mk">${L.includes(k) ? I.caixaOk : I.caixa}</span><span class="tx">${n}</span><span class="icd">${ico}</span></button>`).join("")}</div>
    ${rod("", !L.length)}`; }
  if (st === "vezes") { const t = qTot(q); return `${topo}<h1 tabindex="-1">Vezes por semana</h1><p class="p2 mt">Escolha o que cabe na sua rotina. Dá para ajustar por 7 dias.</p>
    <div class="nums mt2" role="group" aria-label="Treinos por semana">${vezesDe(q).map(n => `<button data-a="qVezes" data-v="${n}" aria-pressed="${t === n}" aria-label="${n} treinos por semana">${n}</button>`).join("")}</div>
    ${t ? `<p class="mt2" role="status">${metasTx(q.g, q.r, q.x)}</p>` : ""}${metaAviso(t)}
    ${rod("", !!totalErr(t))}`; }
  if (st === "lim") { const tem = q.lim.length || q.limOutra !== undefined, extras = q.lim.filter(l => !LIM_NOME[l]); return `${topo}<h1 tabindex="-1">Alguma limitação?</h1><p class="p2 mt">Avisamos antes dos exercícios. Opcional.</p>
    <div class="mt2">${[["joelho", "Joelho"], ["ombro", "Ombro"], ["lombar", "Lombar"]].concat(extras.map(l => [l, l])).map(([k, l]) => `<button class="op" aria-pressed="${q.lim.includes(k)}" data-a="qLim" data-v="${k}"><span class="mk">${q.lim.includes(k) ? I.caixaOk : I.caixa}</span><span class="tx">${esc(l)}</span></button>`).join("")}
      <button class="op" aria-pressed="${q.limOutra !== undefined}" data-a="qLimOutra"><span class="mk">${q.limOutra !== undefined ? I.caixaOk : I.caixa}</span><span class="tx">Outra</span></button>
      ${q.limOutra !== undefined ? `<input id="qlimo" class="campo mt" data-f="qLimOutra" aria-label="Qual limitação?" value="${esc(q.limOutra)}" placeholder="Ex.: punho, tornozelo" autocomplete="off" enterkeyhint="done">` : ""}</div>
    ${tem ? '<div class="qrod"><button class="btn" data-a="qLimPede">Continuar</button></div>' : rod("Nenhuma")}`; }
  if (st === "time") return `${topo}<div class="ongp"><h1 tabindex="-1">Quem você ajuda</h1><p class="p2 mt">A empresa Pote doa no último dia do mês. Quanto mais você treina, maior a doação. <b>O valor dos treinos não feitos fica com a Pote.</b></p>
    <svg viewBox="256 22 76 106" aria-hidden="true">${potinho(18).replace(/<text[^]*<\/text>/, "").replace('<g fill="var(--calor)">', '<g fill="var(--calor)" transform="translate(0 6)">')}<circle class="mq" cx="294" cy="30" r="6" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.6"/></svg></div>
    <div class="mt juntas">${radios("qOng", Object.keys(ONGS).map(k => [k, ONGS[k].nome, ONGS[k].causa]), q.ong)}</div>
    ${q.ong ? `<button class="lk mt" data-a="ongInfo" data-v="${q.ong}">Conhecer a ${ONGS[q.ong].nome}</button>` : ""}
    ${rod("", !q.ong)}`;
  if (st === "rec") { const r = recomenda(q), pl = PLANOS[S.troca?.plano || S.plano];
    const ag = [r.g].filter(Boolean).flatMap(n => progTreinos(n).filter(t => !trsDe(PROGS[n][0]).some(x => x.nome === t)));
    return `${topo}<h1 tabindex="-1">Seu novo plano</h1><p class="p2 mt">${r.pq}. Dá para trocar depois.</p>
    <div class="nota mt"><b>O que muda agora:</b> ${ag.length ? `os treinos ${ag.join(", ")} entram em Meus treinos` : "os treinos deste programa já estão em Meus treinos"}${q.limOk && q.lim.length ? ", e a revisão da ficha passa a valer" : ""}.<br><b>O que muda em ${MES_P}:</b> as metas, ${metasTx(q.g, q.r, q.x)} por semana.</div>
    ${r.g ? `<div class="card"><p class="s p2">Academia · ${q.g} por semana</p><h2>${r.g}</h2><p class="s mt">Treinos: ${progTreinos(r.g).join(", ")}. Cerca de 45 min cada${q.lim.length && q.limOk ? ", com revisão dos exercícios antes de começar" : ""}.</p></div>` : ""}
    ${r.r ? `<div class="card"><p class="s p2">Corrida / caminhada · ${q.r} por semana</p><p class="s mt">Toque em Iniciar: o app mede distância, tempo e ritmo e desenha o caminho no mapa.</p></div>` : ""}
    ${MODS.filter(m => q.x[m.k]).map(m => `<div class="card"><p class="s p2">${m.n} · ${q.x[m.k]} por semana</p><p class="s mt">Antes de começar, abra Treino, escolha a modalidade e toque em ${LIVRES[m.k] ? "Iniciar" : "Iniciar treino"}.</p></div>`).join("")}
    <p class="mt2">Em ${MES_P}, o ${pl.nome} separa até <b>${brl(pl.pote)} por mês</b> ${ONGS[S.ong].para}: com essa meta, até ${tetoPorTreino(pl, qTot(q), SEMS_DEZ)} por treino.</p>
    ${rod("Usar este plano")}`; }
  if (st === "planos") return `${topo}${planosHtml("ob")}`;
  if (st === "lemb" && !Array.isArray(q.disp)) q.disp = []; /* questionário salvo antes desta etapa */
  if (st === "lemb" && !q.semana) return `${topo}<h1 tabindex="-1">Seus dias</h1><p class="p2 mt">Quando você pode treinar? Só contam os treinos feitos nesses dias. Vale para este mês.</p>
    <div class="dias d4 mt2" role="group" aria-label="Dias em que você pode treinar">${DIAS.map((d, i) => `<button data-a="qDisp" data-v="${i}" aria-pressed="${q.disp.includes(i)}" aria-label="${DIAS_L[i]}">${d}</button>`).join("")}</div>
    <p class="s p2 mt" role="status">${q.disp.length ? `${q.disp.length} ${q.disp.length === 1 ? "dia escolhido" : "dias escolhidos"} para ${qTot(q)} treinos por semana.` : "Nenhum dia escolhido."}</p>
    <div class="qrod fixa"><button class="btn" data-a="qMonta" ${q.disp.length ? "" : "disabled"}>Montar minha semana</button>
      ${q.revisaoSemana ? '<button class="lk mt" data-a="qRecuperaSemana">Recuperar rascunho</button>' : ""}</div>`;
  if (st === "lemb") return `${topo}<h1 tabindex="-1">Sua semana</h1>
    <div class="dica sug" role="note">${I.info}<p>${q.sug ? "Montamos para você. Toque para ajustar." : "Semana em branco. Marque o que fazer em cada dia."}</p>
      <div class="sugb">${q.sug ? '<button class="lk" data-a="semLimpa">Limpar tudo</button>' : q.disp.length ? '<button class="lk" data-a="qMonta">Usar a sugestão</button>' : ""}
      <button class="lk" data-a="qDispVolta">Escolher outros dias</button>
      ${q.revisaoSemana ? '<button class="lk" data-a="qRecuperaSemana">Recuperar rascunho</button>' : ""}</div></div>
    ${semEditor(q)}
    ${(({ e, n, tot }) => e ? `<p class="nota mt2">${I.info} <b>Semana de entrada:</b> ${entradaTx(`hoje é ${DIAS_L[HOJE_D]}`, n, tot, e.dias)}</p>` : "")(entradaQ(q))}
    <div class="qrod fixa"><p class="s p2 centro" id="segtx" role="status">${T.segDica ? "Continue segurando até encher." : "Este é o seu combinado da semana."}</p>
      <button class="btn segura" data-a="qSegura" data-ok="qNext"><i aria-hidden="true"></i><span>Segure para me comprometer</span></button>
      ${T.segDica ? '<button class="lk" data-a="qNext">Confirmar com um toque</button>' : ""}</div>`;
  return "";
}
function entradaQ(q) {
  const e = HOJE_D ? { dias: DIAS_ENTRADA } : null, m = [q.g, q.r, ...Object.values(q.x || {})].map(v => v || 0), tot = m.reduce((a, b) => a + b, 0);
  return { e, tot, n: metasEntrada(m, e).reduce((a, b) => a + b, 0) };
}
/* ---------- cadastro: montando o app ---------- */
const criaPasso = q => {
  const pl = semPlano(q), dias = DIAS.filter((_, i) => pl[i].length), e = entradaQ(q);
  return [["Seu objetivo", rotuloQ("obj", q.obj)], ["Sua agenda", dias.length ? listaE(dias) : "Dias livres"], ["Sua primeira semana", `${e.n} ${e.n === 1 ? "treino" : "treinos"}`],
    ["Quem você ajuda", ONGS[q.ong || "patas"].nome], ["Seu pote", "Pronto para encher"]];
};
const criaPct = () => Math.min(1, (Date.now() - (T.criaT ||= Date.now())) / (calmo.matches ? 1500 : 5600));
function criaTela() {
  const p = criaPct(), L = criaPasso(S.q), feitos = Math.floor(p * L.length + .001);
  return `<div class="qtopo"><button data-a="qBack" aria-label="Voltar">${I.voltar}</button></div>
    <h1 tabindex="-1" id="criaH">${p < 1 ? "Montando seu plano" : "Tudo pronto"}</h1><p class="p2 mt">${comNome("feito com as suas respostas.")}</p>
    <div class="criar" role="progressbar" aria-label="Montando o seu plano" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p * 100)}"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88"/><circle id="criaC" cx="100" cy="100" r="88" pathLength="100" style="stroke-dashoffset:${(100 - p * 100).toFixed(1)}"/></svg><b id="criaN">${Math.round(p * 100)}%</b></div>
    <ul class="criali">${L.map(([t, v], i) => `<li${i < feitos ? ' class="ok"' : ""}><i>${I.check}</i><span>${t}</span><b>${v}</b></li>`).join("")}</ul>
    <div class="qrod fixa"><button class="btn" id="criaB" data-a="qNext" ${p < 1 ? "disabled" : ""}>${p < 1 ? "Só um instante" : "Ver onde eu chego"}</button></div>`;
}
/* anda só o círculo e os checks, sem redesenhar a tela */
function criaAnda() {
  clearTimeout(T.criaTm);
  if (S.ob || S.q?.modo !== "ob" || passos()[S.q.i] !== "cria" || BLOQ) return;
  const c = $("#criaC"), n = $("#criaN"); if (!c || !n) return;
  const p = criaPct(), li = document.querySelectorAll(".criali li"), feitos = Math.floor(p * li.length + .001);
  c.style.strokeDashoffset = (100 - p * 100).toFixed(1); n.textContent = `${Math.round(p * 100)}%`; $(".criar")?.setAttribute("aria-valuenow", Math.round(p * 100));
  li.forEach((el, i) => { if (i < feitos && !el.classList.contains("ok")) { el.classList.add("ok"); vibrar(8); } });
  if (p < 1) { T.criaTm = setTimeout(criaAnda, 40); return; }
  const b = $("#criaB"), h = $("#criaH");
  if (b.disabled) { b.disabled = false; b.textContent = "Ver onde eu chego"; h.textContent = "Tudo pronto"; dizer("Está tudo pronto"); }
}
/* ---------- cadastro: daqui a um ano. São estimativas gerais por objetivo, sem prometer peso nem resultado ---------- */
const PREV = {
  forca: ["Mais força", ["Os movimentos ficam firmes", "As primeiras cargas sobem", "A força aparece no dia a dia", "Você levanta mais do que hoje"]],
  gordura: ["Corpo mais ativo", ["A rotina começa a pegar", "Mais fôlego nos treinos", "Treino e comida andam juntos", "Hábito firme, mais fácil de manter"]],
  saude: ["Mais disposição", ["A rotina começa a pegar", "Escadas cansam menos", "Mais energia no dia a dia", "Treinar já faz parte da vida"]],
  correr: ["Mais fôlego", ["Correr e caminhar sem parar", "Perto dos 5 km", "Os 5 km ficam mais leves", "Pronto para tentar os 10 km"]]
};
function previsaoTela() {
  const q = S.q, n = qTot(q), [tit, M] = PREV[q.obj] || PREV.saude, ano = +DATA_TREINO_ISO.slice(0, 4) + 1, pl = PLANOS[q.plano];
  const horas = Math.round(((n - q.r) * 45 + q.r * 30) * 52 / 60), y0 = { nunca: 128, volta: 114, ini: 104, exp: 90 }[q.exp] || 104, yF = 34, meses = [1, 3, 6, 12];
  const X = m => 18 + m / 12 * 296, Y = m => y0 - (y0 - yF) * (1 - Math.exp(-m / 4.2)) / (1 - Math.exp(-12 / 4.2));
  const pts = Array.from({ length: 25 }, (_, i) => `${X(i / 2).toFixed(1)} ${Y(i / 2).toFixed(1)}`).join("L");
  const jaCorre = q.obj === "correr" && q.exp === "exp" ? ["O ritmo fica mais constante", "Os 5 km ficam mais leves", "Mais fôlego nas subidas", "Seu melhor ano de corrida"] : M;
  return `<h1 tabindex="-1">Daqui a um ano</h1><p class="p2 mt">${comNome(`${MES_N} de ${ano}`)}, cumprindo ${n} ${n === 1 ? "treino" : "treinos"} por semana.</p>
    <figure class="prev"><figcaption><b>${tit}</b><span class="s p2">Curva ilustrativa</span></figcaption>
      <svg viewBox="0 0 332 168" role="img" aria-label="${tit}: sobe mais rápido nos primeiros meses e segue subindo até um ano">
        <path d="M18 ${y0}H314" stroke="var(--bfun)" stroke-width="1.5" stroke-dasharray="4 5" fill="none"/><path d="M${pts}L314 146L18 146Z" fill="var(--dado)" opacity=".16"/>
        <path class="prevl" d="M${pts}" pathLength="100" fill="none" stroke="var(--dado)" stroke-width="4" stroke-linecap="round"/>
        <circle cx="18" cy="${y0}" r="5" fill="var(--bfun)"/>${meses.map(m => `<circle cx="${X(m).toFixed(1)}" cy="${Y(m).toFixed(1)}" r="${m === 12 ? 9 : 5}" fill="var(--dado)" stroke="var(--sup)" stroke-width="2.5"/>`).join("")}
        <g font-size="12" fill="var(--txt2)" text-anchor="middle"><text x="20" y="163">Hoje</text><text x="${X(3)}" y="163">3 meses</text><text x="${X(6)}" y="163">6 meses</text><text x="304" y="163">1 ano</text></g></svg></figure>
    <div class="stats prevn"><div><b>${n * 52}</b><small>treinos</small></div><div><b>${horas} h</b><small>em movimento</small></div><div><b class="din">${brl(pl.pote * 12).replace(",00", "")}</b><small>até, para a ONG</small></div></div>
    <ol class="linhat mt2">${jaCorre.map((t, i) => `<li${i === 3 ? ' class="fim"' : ""}>${i === 3 ? I.estrela : I.check}<span><b>${["1 mês", "3 meses", "6 meses", "1 ano"][i]}</b> ${t}</span></li>`).join("")}</ol>
    <p class="s p2 mt2">Estimativa feita com as suas respostas. Cada corpo reage de um jeito: não é promessa nem orientação de saúde. O valor é o teto do ${pl.nome}, pago pela Pote depois do teste grátis.</p>`;
}
