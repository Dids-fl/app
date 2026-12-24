/* ---------- planos (questionário e perfil) ---------- */
/* as atividades da pessoa primeiro; todas as 7 estão em todos os planos */
const atividadesDoPlano = ob => { const c = ob ? S.q : null, ks = c ? semK(c) : ativsK(), nomes = ks.map(ativCurto);
  return `${nomes.length ? `${nomes.join(", ")}${nomes.length < 7 ? " e as outras atividades do app" : ""}` : "As 7 atividades do app"}`; };
/* exportação: o que a pessoa reconhece, com nomes legíveis */
const rotuloQ = (k, v) => (OPS[k]?.[2] || []).find(([c]) => c === v)?.[1] || v || null;
const dadosLegiveis = () => {
  const tipo = t => t === "gym" ? "Academia" : t === "run" ? "Corrida / caminhada" : ativNome(t);
  const pl = S.ob ? semPlano() : {};
  return {
    conta: { nome: S.nome || null, nascimento: S.corpo?.nasc || null, alturaCm: S.corpo?.altura || null, pesoKg: S.corpo?.peso || null, sexo: SEXOS.find(([k]) => k === S.corpo?.sexo)?.[1] || null, objetivo: rotuloQ("obj", S.obj), experiencia: rotuloQ("exp", S.exp), contaDeExemplo: !!S.contaExemplo },
    plano: S.ob ? { nome: P().nome, precoPorMes: P().m, testeGratisAte: emTeste() ? fimTeste() : null, trocaAgendada: S.troca ? PLANOS[S.troca.plano].nome : null, renovacaoCancelada: !!S.cancel } : null,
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
    preferencias: { aparencia: S.tema, pausa: S.pausa || null }
  };
};
const precoPlano = plano => `${brl(plano.m)} por mês`;
/* com uma troca agendada, a próxima cobrança já é a do plano novo */
const precoCobranca = () => S.troca ? `${precoPlano(PLANOS[S.troca.plano])}, do ${PLANOS[S.troca.plano].nome}` : precoPlano(P());
const PL_ORDEM = ["solidario", "pro", "basico"], PL_COL = { basico: 1, pro: 2, solidario: 3 }, PL_NIVEL = { basico: 14, pro: 27, solidario: 46 };
/* nome e preço dos três lado a lado, sempre à vista; o que muda com o plano fica embaixo, sem rolar. O resto está em Dúvidas */
function planosHtml(ctx) {
  const ob = ctx === "ob", sel = ob ? S.q.plano : (S.planoSel || S.plano);
  const igual = !ob && sel === S.plano, x = PLANOS[sel], agendada = !ob && !igual && S.troca?.plano === sel;
  /* uma linha só: o que acontece com esta escolha. A confirmação traz o preço e o resto */
  const vigencia = agendada ? `Troca agendada${S.cancel || semAcesso() ? ". Só vale se você reativar." : ` para ${emTeste() ? fimTeste() : renova()}.`}`
    : igual ? S.cancel ? acessoTx() : emTeste() ? `Grátis até ${fimTeste()}.` : `Renova em ${renova()}.`
    : sobe(sel) ? emTeste() ? `Libera na hora. Grátis até ${fimTeste()}.` : "Libera na hora."
    : `Vale a partir de ${emTeste() ? fimTeste() : renova()}.`;
  const de = PL_NIVEL[T.plDe]; T.plDe = null;
  const botao = ob ? '<button class="btn" data-a="qNext">Começar o teste grátis</button>'
    : semAcesso() ? `<button class="btn" data-a="plTroca">Voltar com o ${x.nome}</button>`
    : S.troca && (igual || agendada) ? `<button class="btn" data-a="plCancelaTroca">Manter o ${P().nome}</button>`
    : igual ? `<p class="plseu">${I.check}<b>Seu plano</b></p>` : `<button class="btn" data-a="plTroca">Trocar para ${x.nome}</button>`;
  return `${ob ? `<h1 tabindex="-1">Escolha seu plano</h1><p class="p2 plsub">${comNome("este é o seu caminho.")}</p>` : ""}
    <div class="segs tres" role="radiogroup" aria-label="Plano">${PL_ORDEM.map(k => `<button ${attrsRadio(sel === k)} data-a="plSel" data-v="${k}" aria-label="${PLANOS[k].nome}, ${precoPlano(PLANOS[k])}"><span>${PLANOS[k].nome}</span><b>${brl(PLANOS[k].m)}</b></button>`).join("")}</div>
    <section class="plb" aria-label="Plano ${x.nome}"><svg class="plj" viewBox="256 36 76 92" aria-hidden="true">${potinho(PL_NIVEL[sel], de, true).replace(/R\$[^<]*/, brl(x.pote).replace(",00", ""))}</svg>
      <ul class="plt"><li class="din">${I.potinho}<b>A Pote doa até ${brl(x.pote).replace(",00", "")} por mês</b></li>
      ${BENEF.map(b => { const v = b[PL_COL[sel]], so = v && b.filter(o => o === v).length === 1; return `<li${v ? so ? ' class="so"' : "" : ' class="nao"'}>${v ? I.check : I.traco}<span>${v || `<span class="sr">Não inclui: </span>${b[0]}`}</span></li>`; }).join("")}</ul></section>
    <div class="qrod fixa plrod"><p class="s">${ob ? `7 dias grátis, depois ${precoPlano(x)}<span class="pla">Avisamos <span class="pl2">2 dias </span>antes. Cancele quando quiser.</span>` : vigencia}</p>
      ${botao}
      <div class="pllk"><button class="lk" data-a="plDuv">Dúvidas</button><button class="lk" data-a="doc" data-v="termos">Termos</button><button class="lk" data-a="doc" data-v="priv">Privacidade</button></div></div>`;
}
/* tudo o que não cabe na tela de planos, a um toque */
function plDuvidas() {
  const ob = !!S.q, x = PLANOS[ob ? S.q.plano : (S.planoSel || S.plano)], fimT = ob ? isoMais(DATA_TREINO_ISO, 7) : "";
  const gl = { "Atividades": `${atividadesDoPlano(ob)}. Todos os planos trazem todas.`, ...GLOSSARIO };
  return `${ob ? `<section class="resumo" aria-labelledby="pltes"><h2 id="pltes">Como funciona o teste grátis</h2><ol class="linhat">
      <li>${I.check}<span><b>Hoje</b> Tudo liberado, sem pagar nada. Os treinos contam para a meta, e o pote só enche depois do teste.</span></li>
      <li>${I.relogio}<span><b>${cap(dataLonga(isoMais(fimT, -AVISO_DIAS)))}.</b> Avisamos que faltam 2 dias.</span></li>
      <li>${I.estrela}<span><b>${cap(dataLonga(fimT))}.</b> Primeira cobrança, de ${precoPlano(x)}. Cancele antes e não paga nada.</span></li></ol></section>` : ""}
    ${duvidasHtml(x)}
    <section class="resumo" aria-labelledby="plgl"><h2 id="plgl">O que é cada item</h2><div class="duvidas">${Object.entries(gl).map(([k, d]) => `<details><summary>${k}</summary><p class="s">${d}</p></details>`).join("")}</div></section>
    <p class="s mt2">${valorTx(x, qTot(ob ? S.q : S.prox), ob ? semsDoTeste() : SEMS_DEZ, ob && mesDoTeste() === MES_ISO ? "" : `Em ${MES_P}, `)} <b>O valor dos treinos não feitos fica com a empresa Pote.</b></p>
    <p class="s p2 mt">${LOJA ? "Nada é cobrado por enquanto." : "Versão de teste: nada é cobrado."}</p><button class="btn b2" data-a="restaurar">Restaurar compra</button>${FECHAR}`;
}
/* dúvidas que seguram a decisão; as respostas são as regras que o app cumpre de verdade */
function duvidasHtml(x) {
  const pares = [
    ["Vale a pena para mim?", `Vale se um compromisso ajuda você a aparecer. O ${x.nome} custa cerca de ${brl(x.m / 30)} por dia, e os treinos cumpridos somam até ${brl(x.pote)} por mês na doação da Pote. Use os 7 dias grátis para descobrir.`],
    ["E se eu esquecer de cancelar?", (S.ob && !emTeste() ? "Avisamos 2 dias antes de cada renovação: " : "Avisamos 2 dias antes do fim do teste e 2 dias antes de cada renovação: ") + "no Início do app e com uma notificação no celular, se você deixar as notificações ligadas."],
    ["Como eu cancelo?", `Em Perfil, no cartão do seu plano, toque em Cancelar renovação.${LOJA ? "" : " No app final, a loja do celular confirma."} Você usa tudo até o fim do período.`],
    ["Posso pedir reembolso?", `No teste grátis não há cobrança. Depois dela, o pedido é feito à loja em que você assinou, ${LOJA_NOME}, e é ela que decide. Pela lei, você também pode desistir em até 7 dias depois de contratar.`],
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
  /* tudo o que tem alternativas já vem com uma sugestão marcada, menos os dados da própria pessoa */
  return { modo, i: 0, obj: ant ? S.obj || null : "saude", exp: ant ? S.exp || null : "ini", g: metas.g, r: metas.r, x: { ...metas.x },
    ong: S.ong || "patas", nome: "", nasc: "", altura: "", peso: "", sexo: null, v: 5, plano: "pro", disp: [], semana: null, semAl: null, sug: false };
}
const SEXOS = [["f", "Feminino"], ["m", "Masculino"], ["n", "Não dizer"]];
/* roletas de rolar em "Sobre você": cada uma começa no próprio nome (Dia, Mês, Ano, cm, kg), que vale como em branco.
   A data fica em q.nasc como 25/03/1995; enquanto falta uma parte, ela fica vazia entre as barras */
const ROLA_ALT = 48, faixaDe = (de, ate) => Array.from({ length: ate - de + 1 }, (_, i) => de + i);
const ROLAS = {
  d: { nome: "Dia do nascimento", vals: () => faixaDe(1, 31), parte: 1 },
  m: { nome: "Mês do nascimento", vals: () => faixaDe(1, 12), parte: 1, tx: v => MESES[v - 1].slice(0, 3) },
  a: { nome: "Ano do nascimento", vals: () => (y => faixaDe(y - 110, y))(+DATA_TREINO_ISO.slice(0, 4)), parte: 1995 },
  altura: { nome: "Altura em centímetros", vals: () => faixaDe(120, 230), parte: 170 },
  peso: { nome: "Peso em quilos", vals: () => faixaDe(30, 300), parte: 70 }
};
const nascPartes = q => { const p = String(q.nasc || "").split("/"); return { d: +p[0] || 0, m: +p[1] || 0, a: +p[2] || 0 }; };
const rolaValor = (q, c) => { const v = c in { d: 1, m: 1, a: 1 } ? nascPartes(q)[c] : Math.round(Number(String(q[c] || "").replace(",", ".")) || 0); return ROLAS[c].vals().includes(v) ? v : 0; };
const rolaItens = c => ROLAS[c].vals();
/* sem resposta, a roleta para num valor comum, apagado, que só vale depois que a pessoa rola ou toca */
const rolaOnde = c => rolaItens(c).indexOf(rolaValor(S.q, c) || ROLAS[c].parte);
function rolaGuarda(q, c, v) {
  if (c === "altura" || c === "peso") { q[c] = v ? String(v) : ""; return; }
  const p = { ...nascPartes(q), [c]: v }, z = (n, t) => n ? String(n).padStart(t, "0") : "";
  q.nasc = p.d || p.m || p.a ? [z(p.d, 2), z(p.m, 2), z(p.a, 4)].join("/") : "";
}
/* 31 de fevereiro não existe: o dia volta para o último do mês escolhido */
const diaQueCabe = q => { const p = nascPartes(q); return p.m ? Math.min(p.d, new Date(Date.UTC(p.a || 2000, p.m, 0)).getUTCDate()) : p.d; };
/* no app, quem aparece é a roleta do celular (da Apple no iPhone, a rolagem do sistema no Android), por cima do lugar reservado aqui */
const ROLAS_NATIVAS = !!window.poteNativo?.roletas;
const rola = (q, c) => { const v = rolaValor(q, c), R = ROLAS[c];
  return `<div class="rola${v ? "" : " vaga"}${T.qFalta === "q" + c || T.qErro?.[0] === "q" + c ? " falta" : ""}" id="q${c}" data-c="${c}" role="listbox" tabindex="${ROLAS_NATIVAS ? -1 : 0}"${ROLAS_NATIVAS ? ' aria-hidden="true"' : ""} aria-label="${R.nome}">${rolaItens(c).map((x, i) => `<div class="ri" role="option" data-a="rolaIr" data-c="${c}" data-i="${i}" aria-selected="${x === v}">${R.tx ? R.tx(x) : x}</div>`).join("")}</div>`; };
/* depois de desenhar, cada roleta volta ao valor guardado */
function rolasPosiciona() { $$(".rola").forEach(el => { const i = rolaOnde(el.dataset.c); el.dataset.i = i; el.scrollTop = i * ROLA_ALT; }); }
function rolaVai(el, i, suave = true) { el.scrollTo?.({ top: Math.max(0, i) * ROLA_ALT, behavior: suave && !calmo.matches ? "smooth" : "auto" }); }
const rolaT = {};
function rolaDia() {
  const dia = diaQueCabe(S.q), roda = $("#qd"), i = rolaItens("d").indexOf(dia);
  if (!roda || dia === nascPartes(S.q).d) return;
  if (ROLAS_NATIVAS) { rolaMarca(roda, i, "d"); rolasAoApp(true); } else rolaVai(roda, i);
}
function rolaMarca(el, i, c = el.dataset.c) {
  const v = rolaItens(c)[i];
  el.children?.[+el.dataset.i]?.setAttribute("aria-selected", "false"); el.children?.[i]?.setAttribute("aria-selected", "true"); el.dataset.i = i;
  rolaGuarda(S.q, c, v); el.classList.remove("vaga");
  if (T.qFalta === "q" + c) { T.qFalta = null; el.classList.remove("falta"); }
  if (T.qErro) { limpaErro($("#qder")); T.qErro = null; }
}
/* diz ao app onde ficam as roletas. Ao desenhar vai tudo; ao rolar a tela, só o lugar. Com uma janela aberta, nenhuma */
function rolasAoApp(tudo) {
  if (!ROLAS_NATIVAS || window.poteInativo) return;
  const vv = window.visualViewport, rodape = $("#tela>.qrod")?.getBoundingClientRect?.().top, lista = S.q && !dlg.open ? $$(".rola").map(el => {
    const b = el.getBoundingClientRect(), c = el.dataset.c, tremendo = el.classList.contains("treme") ? new DOMMatrix(getComputedStyle(el).transform).m41 : 0, l = rolaItens(c), R = ROLAS[c];
    return { c, x: b.left - tremendo - (vv?.offsetLeft || 0), y: b.top - (vv?.offsetTop || 0), w: b.width, h: b.height,
      ...(tudo ? { i: +el.dataset.i, nome: R.nome, fs: parseFloat(getComputedStyle(el).fontSize), vaga: !rolaValor(S.q, c), itens: l.map(v => String(R.tx ? R.tx(v) : v)) } : {}) };
  }).filter(r => r.w) : [];
  avisaApp({ tipo: "roletas", roletas: lista, corte: rodape > 0 ? rodape - (vv?.offsetTop || 0) : 0 });
}
/* o campo sem resposta chacoalha para os lados; a roleta do celular, junto com o lugar dela */
function treme(el) {
  if (!el?.classList || calmo.matches) return;
  el.classList.remove("treme"); void el.offsetWidth; el.classList.add("treme");
  if (ROLAS_NATIVAS && el.dataset.c) avisaApp({ tipo: "rolaTreme", c: el.dataset.c }, true);
}
/* a pessoa escolheu na roleta do celular */
/* tocar sem rolar também responde: vale o valor que está no meio */
const rolaAceita = el => { if (S.q && el && !rolaValor(S.q, el.dataset.c)) { rolaMarca(el, +el.dataset.i); rolaDia(); gravar(); } };
window.poteRoletaToque = c => { if (ROLAS[c]) rolaAceita($("#q" + c)); };
window.poteRoleta = (c, i) => {
  const el = ROLAS[c] && $("#q" + c); if (!S.q || !el || !(i >= 0 && i < rolaItens(c).length)) return;
  rolaMarca(el, i);
  rolaDia(); gravar();
};
function rolaMexeu(el) {
  if (ROLAS_NATIVAS || !S.q || !el.clientHeight) return;   // escondida, a rolagem zera sozinha
  const c = el.dataset.c, i = Math.max(0, Math.min(el.children.length - 1, Math.round(el.scrollTop / ROLA_ALT)));
  if (i !== +el.dataset.i) { rolaMarca(el, i); vibrar(5); }
  clearTimeout(rolaT[c]); rolaT[c] = setTimeout(() => {
    if (!S.q || !el.isConnected) return;
    rolaDia(); gravar();
  }, 140);
}
/* o primeiro campo sem resposta em "Sobre você", na ordem da tela */
const qEmBranco = q => !String(q.nome || "").trim() ? "qnome" : ["d", "m", "a", "altura", "peso"].filter(c => !rolaValor(q, c)).map(c => "q" + c)[0] || (q.sexo ? "" : "qsexo");
const Q_NOMES = { qnome: "nome", qd: "dia do nascimento", qm: "mês do nascimento", qa: "ano do nascimento", qaltura: "altura", qpeso: "peso", qsexo: "sexo" };
/* confere os dados: a data é obrigatória, porque o Pote é para maiores de 18 anos; altura aceita 175 ou 1,75 */
function qDadosLer(q) {
  const n = v => Number(String(v || "").trim().replace(",", ".")), nasc = nascIso(q.nasc);
  if (!nasc) return { erro: ["qa", "Confira a data de nascimento."] };
  let altura = n(q.altura); const peso = n(q.peso); if (altura > 0 && altura < 3) altura = altura * 100;
  if (String(q.altura || "").trim() && !(altura >= 120 && altura <= 230)) return { erro: ["qaltura", "Altura entre 120 e 230 cm."] };
  if (String(q.peso || "").trim() && !(peso >= 30 && peso <= 300)) return { erro: ["qpeso", "Peso entre 30 e 300 kg."] };
  return { nasc, altura: Math.round(altura) || null, peso: Math.round(peso * 10) / 10 || null, sexo: q.sexo || "n" };
}
const corpoDoQ = q => { const { erro, ...c } = qDadosLer(q); return erro ? null : c; };
const passos = () => S.q.modo === "ob" ? modoDemo || semContas() ? PASSOS_DEMO : PASSOS_OB : PASSOS_PROX;
/* de onde se volta depois de corrigir uma resposta no resumo dos planos */
const passoResumo = () => { const i = passos().indexOf("planos"); return i < 0 ? passos().length - 1 : i; };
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
/* e-mail na frente, telefone logo abaixo, Google e Apple lado a lado */
/* na loja, só o e-mail: Google, Apple e telefone voltam quando estiverem ligados */
const contaMetodoVale = v => !LOJA || (v === "email" && !!contasUrl());
const contaMetodos = acao => { if (semContas()) return ""; const b = (v, curto) => { const { nome, icone } = CONTA_METODOS[v], tx = `${acao} ${nome}`;
    return `<button class="conta-metodo${v === "email" ? " conta-principal" : ""}" data-a="contaMetodo" data-v="${v}" aria-label="${tx}">${icone}<span>${curto ? nome : tx}</span></button>`; };
  return `<div class="conta-metodos" role="group" aria-label="Métodos de acesso">${b("email")}${contaMetodoVale("google") ? `${b("telefone")}<div class="conta-divisor">ou</div><div class="conta-sociais">${b("google", true)}${b("apple", true)}</div>` : ""}</div>`; };
const contaErroNaTela = tx => { const e = $("#conta-er", dlg); if (e) { e.textContent = tx; e.hidden = !tx; } };
function contaTela() {
  const entrar = !!T.entrarConta;
  return `<section class="conta-inicio" aria-labelledby="conta-titulo">
    <div class="conta-topo">${entrar ? `<div class="qtopo"><button data-a="contaModo" data-v="criar" aria-label="Voltar">${I.voltar}</button></div>` : qTopo()}</div>
    <div class="conta-form">
      <h1 id="conta-titulo" tabindex="-1">${entrar ? "Entre na sua conta" : "Crie sua conta"}</h1>
      ${contaMetodos(entrar ? "Entrar com" : "Criar conta com")}
      ${entrar ? '<button class="lk" data-a="copiaRec">Recuperar meus dados</button>' : '<button class="lk" data-a="qNext">Agora não</button>'}
      ${contasUrl() ? "" : '<p class="conta-nota p2">Versão de demonstração. Contas online indisponíveis.</p>'}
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
  const fixa = st === "pronto" ? "" : st === "nome" ? " fixa sempre" : " fixa";   // com dois botões, o rodapé rola junto em telas baixas
  const rod = (txt, dis, antes) => `<div class="qrod${fixa}">${antes || ""}<button class="btn" data-a="qNext" ${dis ? "disabled" : ""}>${txt || "Continuar"}</button></div>`;
  if (BLOQ) return `${topo}<h1 tabindex="-1">Só para adultos</h1><p class="mt">O Pote é para maiores de 18 anos: tem assinatura, ranking e dinheiro para ONGs. Nenhum dado seu foi guardado.</p>${rod("Corrigir a data")}`;
  if (OPS[st]) { const [t, d, op] = OPS[st]; return `${topo}<h1 tabindex="-1">${t}</h1>${d ? `<p class="p2 mt">${d}</p>` : ""}<div class="mt2">${radios("qOp", op, q[st])}</div>${rod("", !q[st])}`; }
  if (st === "nome") return `${topo}<h1 tabindex="-1">Sobre você</h1><p class="p2 mt">Para calcular a sua meta de calorias.</p>
    <div class="qdados"><div><label class="rot" for="qnome">Nome</label><input id="qnome" class="campo${T.qFalta === "qnome" ? " falta" : ""}" data-f="qDado" data-c="nome" data-enter="qNext" maxlength="40" autocomplete="given-name" autocapitalize="words" enterkeyhint="next"${T.qFalta === "qnome" ? ' aria-invalid="true"' : ""} value="${esc(q.nome || "")}"></div>
      <div class="rolas"><div class="rog"><span class="rot">Nascimento <span>(dia/mês/ano)</span></span><div class="rop rdata">${rola(q, "d")}${rola(q, "m")}${rola(q, "a")}<i aria-hidden="true">/</i><i aria-hidden="true">/</i></div></div>
        <div class="rog"><span class="rot">Altura <span>(cm)</span></span><div class="rop">${rola(q, "altura")}</div></div>
        <div class="rog"><span class="rot">Peso <span>(kg)</span></span><div class="rop">${rola(q, "peso")}</div></div></div>
      ${T.qErro ? `<p id="qder" class="erro" role="alert">${T.qErro[1]}</p>` : ""}
      <div><span class="rot" id="qsx">Sexo</span><div class="segs tres${T.qFalta === "qsexo" ? " falta" : ""}" id="qsexo" role="radiogroup" aria-labelledby="qsx">${SEXOS.map(([k, l], i) => `<button ${attrsRadio(q.sexo === k, !q.sexo && !i)} data-a="qSexo" data-v="${k}">${l}</button>`).join("")}</div></div></div>
    ${rod()}`;
  if (st === "cria") return criaTela();
  if (st === "previ") return `${topo}${previsaoTela()}${rod("Ver o meu plano")}`;
  if (st === "metas") { const t = qTot(q), e = totalErr(t); return `${topo}<h1 tabindex="-1">Quantos treinos por semana?</h1><p class="p2 mt">Mínimo de 2 por semana.${q.modo === "ob" ? " Depois do cadastro, dá para ajustar estas metas por 7 dias." : ""}</p>
    <div class="card"><div class="lmetas"><div class="cfg"><span class="ml">${I.treino}Academia</span>${stepper("qMeta", "g", q.g, 0, 6, "treinos de academia")}</div><div class="cfg"><span class="ml">${TENIS}Corrida / caminhada</span>${stepper("qMeta", "r", q.r, 0, 6, "corridas ou caminhadas")}</div>
    ${MODS.map(m => `<div class="cfg"><span class="ml">${ic(m.d)}${m.n}</span>${stepper("qMeta", m.k, q.x[m.k] || 0, 0, 6, m.n)}</div>`).join("")}</div>
    ${[q.g, q.r, ...Object.values(q.x || {})].some(v => v >= 6) ? '<p class="p2">Cada atividade vai até 6 por semana.</p>' : ""}${metaAviso(t)}</div>
    ${rod("", !!e, `<p class="qtotal" role="status">${e ? `<span class="erro">${e}</span>` : `Total: <b>${t} por semana</b>`}</p>`)}`; }
  if (st === "time") return `${topo}<div class="ongp"><h1 tabindex="-1">Quem você ajuda</h1><p class="p2 mt">A empresa Pote doa no último dia do mês. Quanto mais você treina, maior a doação. <b>O valor dos treinos não feitos fica com a Pote.</b></p>
    <svg viewBox="256 22 76 106" aria-hidden="true">${potinho(18).replace(/<text[^]*<\/text>/, "").replace('<g fill="var(--calor)">', '<g fill="var(--calor)" transform="translate(0 6)">')}<circle class="mq" cx="294" cy="30" r="6" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.6"/></svg></div>
    <div class="mt juntas">${radios("qOng", Object.keys(ONGS).map(k => [k, ONGS[k].nome, ONGS[k].causa]), q.ong)}</div>
    ${q.ong ? `<button class="lk mt" data-a="ongInfo" data-v="${q.ong}">Conhecer a ${ONGS[q.ong].nome}</button>` : ""}
    ${rod("", !q.ong)}`;
  if (st === "rec") { const r = recomenda(q), pl = PLANOS[S.troca?.plano || S.plano];
    const ag = [r.g].filter(Boolean).flatMap(n => progTreinos(n).filter(t => !trsDe(PROGS[n][0]).some(x => x.nome === t)));
    return `${topo}<h1 tabindex="-1">Seu novo plano</h1><p class="p2 mt">${r.pq}. Dá para trocar depois.</p>
    <div class="nota mt"><b>O que muda agora:</b> ${ag.length ? `os treinos ${ag.join(", ")} entram em Meus treinos` : "os treinos deste programa já estão em Meus treinos"}.<br><b>O que muda em ${MES_P}:</b> as metas, ${metasTx(q.g, q.r, q.x)} por semana.</div>
    ${r.g ? `<div class="card"><p class="s p2">Academia · ${q.g} por semana</p><h2>${r.g}</h2><p class="s mt">Treinos: ${progTreinos(r.g).join(", ")}. Cerca de 45 min cada.</p></div>` : ""}
    ${r.r ? `<div class="card"><p class="s p2">Corrida / caminhada · ${q.r} por semana</p><p class="s mt">Toque em Iniciar: o app mede distância, tempo e ritmo e desenha o caminho no mapa.</p></div>` : ""}
    ${MODS.filter(m => q.x[m.k]).map(m => `<div class="card"><p class="s p2">${m.n} · ${q.x[m.k]} por semana</p><p class="s mt">Antes de começar, abra Treino, escolha a modalidade e toque em ${LIVRES[m.k] ? "Iniciar" : "Iniciar treino"}.</p></div>`).join("")}
    <p class="mt2">Em ${MES_P}, o ${pl.nome} separa até <b>${brl(pl.pote)} por mês</b> ${ONGS[S.ong].para}: com essa meta, cerca de ${tetoPorTreino(pl, qTot(q), SEMS_DEZ)} por treino.</p>
    ${rod("Usar este plano")}`; }
  if (st === "planos") return `${topo}${planosHtml("ob")}`;
  if (st === "lemb") return `${topo}${diasTela(q)}`;
  return "";
}
/* ---------- cadastro: os dias e, logo abaixo, o treino de cada um ---------- */
/* a semana acompanha os dias. O que a pessoa mudou à mão num dia fica; o resto é sugestão refeita */
function montaSemana(q) {
  if (!Array.isArray(q.disp)) q.disp = []; /* questionário salvo antes desta etapa */
  if (!q.disp.length) { q.semana = null; return; }
  const aMao = q.semana && JSON.stringify(q.semana) !== q.semAuto;
  q.semana = semSugere(q, q.disp, aMao ? semPlano({ ...q, disp: null }) : {});
  q.semAuto = aMao ? "" : JSON.stringify(q.semana);
  q.ordensDesmarcadas = {};
}
function fraseSemana(q) {
  if (!q.disp.length) return "Escolha pelo menos um dia.";
  const faltas = lacunasSemana(q), pl = semPlano(q), usados = TODOS_D.filter(d => pl[d].length), n = usados.reduce((t, d) => t + pl[d].length, 0);
  if (faltas.length) return textoLacunas(faltas);
  const descanso = n > 1 && usados.every(d => pl[d].length === 1 && !pl[(d + 1) % 7].length);
  return `${n} ${n === 1 ? "treino" : "treinos"} por semana${descanso ? ", com descanso entre eles" : ""}.`;
}
function diasTela(q) {
  if (!q.semana) montaSemana(q);
  const pl = semPlano(q), ent = entradaQ(q);
  return `<h1 tabindex="-1">Seus dias</h1><p class="p2 mt">Quando você pode treinar? Só contam os treinos feitos nesses dias. Vale para este mês.</p>
    <div class="dias d7 mt2" role="group" aria-label="Dias em que você pode treinar">${DIAS.map((d, i) => `<button data-a="qDisp" data-v="${i}" aria-pressed="${q.disp.includes(i)}" aria-label="${DIAS_L[i]}">${d[0]}</button>`).join("")}</div>
    <div class="dsem">${q.disp.map(i => { const aberto = T.semDia === i, dia = capD(i);
      return `<section class="sdia" aria-label="${dia}"><button class="sdh" data-a="semDia" data-i="${i}" aria-expanded="${aberto}" aria-controls="dia-edit-${i}"><strong>${dia.replace("-feira", "")}</strong>
        <span class="dats">${pl[i].map(k => { const al = alDe(i, k, q); return `<span>${ativIco(k)}<span>${ativCurto(k)}${al ? ` ${al}` : ""}</span></span>`; }).join("") || "Dia livre"}</span><span class="p2">${aberto ? "Fechar" : "Mudar"}</span></button>
        <div class="sdia-edit" id="dia-edit-${i}"${aberto ? "" : " hidden"}>${aberto ? semEdita(i, q, pl[i]) : ""}</div></section>`; }).join("")}</div>
    ${ent.e && q.disp.length ? `<p class="s p2 mt"><b>Esta semana:</b> ${ent.n ? `${ent.n} ${ent.n === 1 ? "treino" : "treinos"} até domingo.${ent.n < ent.tot ? ` Depois, ${ent.tot} por semana.` : ""}` : `sem dia combinado até domingo. A meta de ${ent.tot} começa na segunda.`}</p>` : ""}
    <div class="qrod fixa"><p class="s p2" id="segtx" role="status">${T.segDica ? "Continue segurando até encher." : fraseSemana(q)}</p>
      <button class="btn segura" data-a="qSegura" data-ok="qNext" ${q.disp.length ? "" : "disabled"}><i aria-hidden="true"></i><span>Segure para se comprometer</span></button></div>`;
}
function entradaQ(q) {
  const e = HOJE_D ? { dias: DIAS_ENTRADA, cabe: q.semana ? cabeNaEntrada(semPlano(q), DIAS_ENTRADA) : null } : null, m = ATIV_KS().map(k => (k === "academia" ? q.g : k === "corrida" ? q.r : (q.x || {})[k]) || 0), tot = m.reduce((a, b) => a + b, 0);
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
