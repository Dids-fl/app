/* ---------- planos (questionário e perfil) ---------- */
/* as atividades da pessoa primeiro; todas as 9 estão em todos os planos */
const atividadesDoPlano = ob => { const c = ob ? S.q : null, ks = c ? semK(c) : ativsK(), nomes = ks.map(ativCurto);
  return `${nomes.length ? `${nomes.join(", ")}${nomes.length < ATIV_KS().length ? " e as outras atividades do app" : ""}` : "As 9 atividades do app"}`; };
/* exportação: o que a pessoa reconhece, com nomes legíveis */
const rotuloQ = (k, v) => (OPS[k]?.[1] || []).find(([c]) => c === v)?.[1] || v || null;
const dadosLegiveis = () => {
  const tipo = t => t === "gym" ? "Academia" : t === "run" ? "Corrida / caminhada" : ativNome(t);
  const pl = S.ob ? semPlano() : {};
  return {
    conta: { nome: S.nome || null, sobrenome: S.sobrenome || null, nascimento: S.corpo?.nasc || null, alturaCm: S.corpo?.altura || null, pesoKg: S.corpo?.peso || null, pesoDesejadoKg: S.cal?.perfil?.alvo || null, sexo: SEXOS.find(([k]) => k === S.corpo?.sexo)?.[1] || null, objetivo: rotuloQ("obj", S.obj), experiencia: rotuloQ("exp", S.exp), gravaTreinos: S.grava ?? null, comoTreina: PERSONAL.find(([k]) => k === S.personal)?.[1] || null, contaDeExemplo: !!S.contaExemplo },
    plano: S.ob ? { nome: P().nome, precoPorMes: P().m, testeGratisAte: emTeste() ? fimTeste() : null, trocaAgendada: S.troca ? PLANOS[S.troca.plano].nome : null, renovacaoCancelada: !!S.cancel } : null,
    ong: ONGS[S.ong]?.nome || null,
    metasPorSemana: S.ob ? Object.fromEntries(ATIV_KS().map(k => [ativNome(k), ativMetaPadrao(k)]).filter(([, v]) => v > 0)) : {},
    minhaSemana: Object.fromEntries(DIAS_L.map((d, i) => [d, (pl[i] || []).map(k => ({
      atividade: ativNome(k), treino: trDoDia(k, i)?.nome ?? null, notificacao: alDe(i, k) || null
    }))])),
    treinosRegistrados: S.novos.map(n => ({ data: n.data, treino: n.nome, atividade: tipo(n.tipo), medida: n.medida || null,
      ...(n.t == null ? {} : { duracaoSegundos: n.t }), ...(n.m == null ? {} : { distanciaMetros: n.m }),
      ...(n.modo ? { modo: MODOS_C[TIPO_K(n.tipo)]?.find(([k]) => k === n.modo)?.[1] || (n.modo === "indoor" ? "Bike parada" : n.modo) } : {}), parcial: !!n.parcial, extra: !!n.extra, registradoDepois: !!n.manual,
      ...(n.sr?.length ? { exercicios: n.sr.map(([id, nome, , ser]) => ({ nome, series: ser.map(s => serTxH(n.sr.find(q => q[0] === id)[2], s)) })) } : {}) })),
    meusTreinos: (S.treinos || []).map(t => ({ nome: t.nome, atividade: ativNome(ativDe(t.pk)), itens: (t.l || []).map(it => itInfo(t.pk, it).nome) })),
    acompanhamento: (a => a ? { autorizadoEm: a.desde, atualizadoEm: a.em ? new Date(a.em).toISOString() : null } : null)(acompLe()), alunosQueAcompanho: alunosLe().map(a => a.nome),
    dadosDeSaude: S.saude ? { limitacoes: S.saude.lim, guardadoEm: S.saude.em } : null,
    calorias: S.cal ? { dadosDaMeta: S.cal.perfil || null, metaPorDia: calMeta() || null, dias: Object.fromEntries(Object.entries(S.cal.dias || {}).map(([d, L]) => [d, L.map(r => ({ refeicao: refNome(r.ref), alimentos: r.itens.map(x => ({ nome: x.nome, ...(x.unidade === "mL" ? { mililitros: gDe(x) } : { gramas: gDe(x) }), kcal: kcalDe(x),
      ...(x.codigo ? { codigoDeBarras: x.codigo, fonte: "Open Food Facts" } : {}) })) }))])) } : null,
    pesosAnotados: (S.pesos || []).map(([dia, kg]) => ({ dia, kg })),
    preferencias: { aparencia: S.tema, pausa: S.pausa || null }
  };
};
/* preço inteiro sai sem os centavos: R$ 29 */
const precoCurto = plano => brl(plano.m).replace(",00", ""), precoPlano = plano => `${precoCurto(plano)} por mês`;
/* com uma troca agendada, a próxima cobrança já é a do plano novo */
const precoCobranca = () => S.troca ? `${precoPlano(PLANOS[S.troca.plano])}, do ${PLANOS[S.troca.plano].nome}` : precoPlano(P());
const PL_ORDEM = ["basico", "pro", "solidario"], PL_COL = { basico: 1, pro: 2, solidario: 3 }, PL_RECOM = "pro";
/* nome e preço dos três lado a lado, sempre à vista. Embaixo, a mesma lista para todos, na mesma ordem: o que muda é o ✓, o ✕ e o valor da doação. O resto está em Dúvidas */
function planosHtml(ctx) {
  const ob = ctx === "ob", sel = ob ? S.q.plano : (S.planoSel || S.plano);
  const igual = !ob && sel === S.plano, x = PLANOS[sel], agendada = !ob && !igual && S.troca?.plano === sel;
  /* uma linha só: o que acontece com esta escolha. A confirmação traz o preço e o resto */
  const vigencia = agendada ? `Troca agendada${S.cancel || semAcesso() ? ". Só vale se você reativar." : ` para ${emTeste() ? fimTeste() : renova()}.`}`
    : igual ? S.cancel ? acessoTx() : emTeste() ? `Grátis até ${fimTeste()}.` : `Renova em ${renova()}.`
    : sobe(sel) ? emTeste() ? `Libera na hora. Grátis até ${fimTeste()}.` : "Libera na hora."
    : `Vale a partir de ${emTeste() ? fimTeste() : renova()}.`;
  const botao = ob ? '<button class="btn" data-a="qNext">Começar o teste grátis</button>'
    : semAcesso() ? `<button class="btn" data-a="plTroca">Voltar com o ${x.nome}</button>`
    : S.troca && (igual || agendada) ? `<button class="btn" data-a="plCancelaTroca">Manter o ${P().nome}</button>`
    : igual ? `<p class="plseu">${I.check}<b>Seu plano</b></p>` : `<button class="btn" data-a="plTroca">Trocar para ${x.nome}</button>`;
  return `${ob ? `<h1 tabindex="-1">Escolha seu plano</h1><p class="p2 plsub">${qTot(S.q)} treinos por semana${S.q.ong ? `, ${ONGS[S.q.ong].para.replace(/^para ([ao]) /, "pel$1 ")}` : ""}.</p>` : ""}
    <div class="segs tres plseg" role="radiogroup" aria-label="Plano">${PL_ORDEM.map(k => `<button ${attrsRadio(sel === k)} data-a="plSel" data-v="${k}" aria-label="${PLANOS[k].nome}, ${precoPlano(PLANOS[k])}${k === PL_RECOM ? ", recomendado" : ""}"><span>${PLANOS[k].nome}</span><b>${precoCurto(PLANOS[k])}</b>${k === PL_RECOM ? '<i class="recom">Recomendado</i>' : ""}</button>`).join("")}</div>
    <section class="plb" aria-label="Plano ${x.nome}"><ul class="plt"><li class="din">${I.potinho}<span>A Pote doa até <span class="inteiro">${brl(x.pote).replace(",00", "")}/mês</span></span></li>
      ${BENEF.map(([tx, desde]) => PL_COL[sel] >= desde ? `<li>${I.check}<span>${tx}</span></li>` : `<li class="nao">${I.tirar}<span><span class="sr">Não inclui: </span>${tx}</span></li>`).join("")}</ul></section>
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
    ["Como eu cancelo?", `Em Perfil, abra Plano e toque em Cancelar renovação.${LOJA ? "" : " No app final, a loja do celular confirma."} Você usa tudo até o fim do período.`],
    ["Posso pedir reembolso?", `No teste grátis não há cobrança. Depois dela, o pedido é feito à loja em que você assinou, ${LOJA_NOME}, e é ela que decide. Pela lei, você também pode desistir em até 7 dias depois de contratar.`],
    ["E se eu perder um dia?", `O treino daquele dia não conta para a meta, e fazer em outro dia não substitui. ${x.prot ? `No ${x.nome}, ${x.prot === 1 ? "1 proteção por mês mantém" : `${x.prot} proteções por mês mantêm`} a sua sequência se a semana não fechar.` : "No Básico, a sequência recomeça se a semana não fechar."} Doença ou viagem? Dá para pausar.`],
    ["O que acontece se eu cancelar?", "Você continua registrando treinos e refeições. Só os recursos dos planos param, e o pote deixa de encher."],
    ["Quem paga a doação?", "A empresa Pote, no último dia do mês. Você paga só a assinatura."]
  ];
  return `<section class="resumo" aria-labelledby="pldu"><h2 id="pldu">Dúvidas comuns</h2><div class="duvidas">${pares.map(([p, r]) => `<details><summary>${p}</summary><p class="s">${r}</p></details>`).join("")}</div></section>`;
}

/* ---------- questionário: uma pergunta por tela; os dados só ficam guardados se a pessoa tiver 18 anos ou mais ---------- */
function novoQ(modo) {
  const metas = modo === "prox" ? S.prox : { g: 0, r: 0, x: {} };
  const ant = modo === "prox";
  /* abre: 1 mostra a abertura, 0 já na primeira pergunta */
  /* objetivo, ponto de partida, ONG, treinos por semana e dias começam sem nada marcado: a pessoa escolhe. No Refazer, vêm as respostas dela */
  return { modo, i: 0, abre: ant ? 0 : 1, obj: ant ? S.obj || null : null, exp: ant ? S.exp || null : null, grava: null, personal: null, g: metas.g, r: metas.r, x: { ...metas.x },
    ong: ant ? S.ong || "patas" : null, nome: "", sobrenome: "", nasc: "", altura: "", peso: "", alvo: "", sexo: null, v: 9, plano: "pro", disp: [], semana: null, semAl: null, sug: false };
}
/* "Montar um novo plano" com alguma resposta mudada: sair pede confirmação */
const qMexeu = () => { const f = q => JSON.stringify([q.obj, q.exp, q.g, q.r, q.x]); return S.q?.modo === "prox" && f(S.q) !== f(novoQ("prox")); };
const qSaiPergunta = () => abrir("Sair sem salvar?", `<p class="mt">Suas metas continuam como estavam.</p><button class="btn" data-a="fechar">Continuar o plano</button><button class="btn b2" data-a="qSai">Sair sem salvar</button>`);
const SEXOS = [["f", "Feminino"], ["m", "Masculino"], ["n", "Não dizer"]];
/* roletas de rolar em "Sobre você": cada uma começa no próprio nome (Dia, Mês, Ano, cm, kg), que vale como em branco.
   A data fica em q.nasc como 25/03/1995; enquanto falta uma parte, ela fica vazia entre as barras */
/* altura de cada valor: 48 px, ou 32 px (como na roleta da Apple) quando a roleta é baixa, para os vizinhos continuarem à vista. O app no Android usa a mesma conta */
let ROLA_ALT = 48;
const faixaDe = (de, ate) => Array.from({ length: ate - de + 1 }, (_, i) => de + i);
const ROLAS = {
  d: { nome: "Dia do nascimento", vals: () => faixaDe(1, 31), parte: 1 },
  m: { nome: "Mês do nascimento", vals: () => faixaDe(1, 12), parte: 1, tx: v => MESES[v - 1].slice(0, 3) },
  a: { nome: "Ano do nascimento", vals: () => (y => faixaDe(y - 110, y))(+DATA_TREINO_ISO.slice(0, 4)), parte: 1995 },
  altura: { nome: "Altura em centímetros", vals: () => faixaDe(120, 230), parte: 170 },
  peso: { nome: "Peso atual em quilos", vals: () => faixaDe(30, 300), parte: 70 },
  /* opcional: enquanto a pessoa não toca nela, a roleta segue o peso atual, mais apagada, e nada é guardado */
  alvo: { nome: "Peso desejado em quilos, opcional", vals: () => faixaDe(30, 300), parte: 70 }
};
const nascPartes = q => { const p = String(q.nasc || "").split("/"); return { d: +p[0] || ROLAS.d.parte, m: +p[1] || ROLAS.m.parte, a: +p[2] || ROLAS.a.parte }; };
const rolaValor = (q, c) => { if (c === "alvo" && !+q.alvo) return rolaValor(q, "peso"); const v = c in { d: 1, m: 1, a: 1 } ? nascPartes(q)[c] : Math.round(Number(String(q[c] || "").replace(",", ".")) || 0); return ROLAS[c].vals().includes(v) ? v : ROLAS[c].parte; };
const rolaItens = c => ROLAS[c].vals();
/* a roleta começa num valor comum (parte). Se já é o da pessoa, ele vale sem precisar mexer */
const rolaOnde = c => rolaItens(c).indexOf(rolaValor(S.q, c));
function rolasValem(q) { rolaGuarda(q, "d", rolaValor(q, "d")); ["altura", "peso"].forEach(c => { if (!String(q[c] || "").trim()) rolaGuarda(q, c, rolaValor(q, c)); }); }
function rolaGuarda(q, c, v) {
  if (c === "alvo") { q.alvo = v ? String(v) : ""; return; }
  if (c === "altura" || c === "peso") { q[c] = v ? String(v) : ""; return; }
  const p = { ...nascPartes(q), [c]: v }, z = (n, t) => n ? String(n).padStart(t, "0") : "";
  q.nasc = p.d || p.m || p.a ? [z(p.d, 2), z(p.m, 2), z(p.a, 4)].join("/") : "";
}
/* 31 de fevereiro não existe: o dia volta para o último do mês escolhido */
const diaQueCabe = q => { const p = nascPartes(q); return p.m ? Math.min(p.d, new Date(Date.UTC(p.a || 2000, p.m, 0)).getUTCDate()) : p.d; };
/* no app, quem aparece é a roleta do celular (da Apple no iPhone, a rolagem do sistema no Android), por cima do lugar reservado aqui */
const ROLAS_NATIVAS = !!window.poteNativo?.roletas;
const rola = (q, c) => { const v = rolaValor(q, c), R = ROLAS[c];
  return `<div class="rola${T.qErro?.[0] === "q" + c || c === "alvo" && alvoFora(q) ? " falta" : ""}${c === "alvo" && !+q.alvo ? " segue" : ""}" id="q${c}" data-c="${c}" role="listbox" tabindex="${ROLAS_NATIVAS ? -1 : 0}"${ROLAS_NATIVAS ? ' aria-hidden="true"' : ""} aria-label="${R.nome}">${rolaItens(c).map((x, i) => `<div class="ri" role="option" data-a="rolaIr" data-c="${c}" data-i="${i}" aria-selected="${x === v}">${R.tx ? R.tx(x) : x}</div>`).join("")}</div>`; };
/* depois de desenhar, cada roleta volta ao valor guardado */
/* a altura das roletas é o espaço que sobra: a tela inteira cabe sem rolar. Com letra grande, ela rola */
function rolasCabem() {
  const m = $("#tela"), n = $$(".rolas").length; if (!n || !m?.style) return;
  rolarTira(); rolarVe();   // o vão do círculo de rolar não entra na conta
  const alto = h => { ROLA_ALT = h < 120 ? 32 : 48; $$(".rolas").forEach(el => { el.style.setProperty("--rh", h + "px"); el.style.setProperty("--ri", ROLA_ALT + "px"); }); };
  alto(144); if (document.documentElement.classList.contains("grande")) return;
  const falta = m.scrollHeight - m.clientHeight; if (falta > 0) alto(Math.max(60, Math.floor(144 - falta / n)));
}
/* o peso desejado segue o atual enquanto a pessoa não tocar na roleta dele */
function rolaAlvo() {
  const el = $("#qalvo"); if (!el?.children?.length) return;
  el.classList.toggle("segue", !+S.q.alvo);
  const i = rolaOnde("alvo"); if (i !== +el.dataset.i) { el.children[+el.dataset.i]?.setAttribute("aria-selected", "false"); el.children[i].setAttribute("aria-selected", "true"); el.dataset.i = i; if (!ROLAS_NATIVAS) rolaVai(el, i, false); }
  rolasAoApp(true);
}
/* peso saudável para a altura: IMC de 18,5 a 24,9 */
const pesoSaudavel = cm => [Math.ceil(18.5 * (cm / 100) ** 2), Math.floor(24.95 * (cm / 100) ** 2)];
/* null quando o desejado está no saudável. Quem está acima do peso pode ter uma meta no caminho, ainda acima do saudável e menor que o peso atual: o aviso aparece, mas segue */
const alvoConfere = (alvo, peso, altura) => { if (!alvo) return null; const [de, ate] = pesoSaudavel(altura); if (alvo >= de && alvo <= ate) return null;
  return alvo > ate && alvo < peso ? { segue: true, tx: `Meta acima do saudável (${de} a ${ate} kg).` } : { segue: false, tx: `Peso fora do saudável. Escolha de ${de} a ${Math.max(ate, Math.ceil(peso) - 1)} kg.` }; };
const alvoAviso = q => alvoConfere(+q.alvo, rolaValor(q, "peso"), rolaValor(q, "altura"));
const alvoFora = q => alvoAviso(q)?.segue === false;
const imcAviso = q => { const f = alvoAviso(q); return f ? `${I.perigo}<span>${f.tx}</span><button class="lk" data-a="alvoLimpa">Sem meta</button>` : ""; };
/* o aviso aparece quando a roleta para e some quando o peso é saudável; fora do que vale, o Continuar não segue */
function rolaImc() {
  const p = $("#qimc"), el = $("#qalvo"); if (!p || !el) return;
  const h = imcAviso(S.q), antes = !p.hidden; el.classList.toggle("falta", alvoFora(S.q)); p.classList.toggle("leve", !alvoFora(S.q)); if (p.dataset.tx === h || !h && !antes) return;
  p.dataset.tx = h; p.innerHTML = h; p.hidden = !h;
  if (h) dizer(alvoAviso(S.q).tx);
  if (antes !== !!h) { rolasPosiciona(); rolasAoApp(true); }
}
const rolasNoLugar = () => $$(".rola").forEach(el => { const i = rolaOnde(el.dataset.c); el.dataset.i = i; el.scrollTop = i * ROLA_ALT; });
function rolasPosiciona() { rolasCabem(); rolasNoLugar(); }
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
  rolaGuarda(S.q, c, v);
  if (T.qErro) { limpaErro($("#qder")); T.qErro = null; }
  if (c === "peso" || c === "alvo") rolaAlvo();
}
/* diz ao app onde ficam as roletas. Ao desenhar vai tudo; ao rolar a tela, só o lugar. Com uma janela aberta, nenhuma */
function rolasAoApp(tudo) {
  if (!ROLAS_NATIVAS || window.poteInativo) return;
  const vv = window.visualViewport, z = escalaTela(), rodape = $("#tela>.qrod")?.getBoundingClientRect?.().top, lista = S.q && !dlg.open ? $$(".rola").map(el => {
    const b = el.getBoundingClientRect(), c = el.dataset.c, tremendo = el.classList.contains("treme") ? new DOMMatrix(getComputedStyle(el).transform).m41 : 0, l = rolaItens(c), R = ROLAS[c];
    return { c, x: (b.left - tremendo - (vv?.offsetLeft || 0)) * z, y: (b.top - (vv?.offsetTop || 0)) * z, w: b.width * z, h: b.height * z, fraco: el.classList.contains("segue"),
      ...(tudo ? { i: +el.dataset.i, nome: R.nome, fs: parseFloat(getComputedStyle(el).fontSize) * z, itens: l.map(v => String(R.tx ? R.tx(v) : v)) } : {}) };
  }).filter(r => r.w) : [];
  avisaApp({ tipo: "roletas", roletas: lista, corte: rodape > 0 ? (rodape - (vv?.offsetTop || 0)) * z : 0 });
}
/* o campo sem resposta chacoalha para os lados; a roleta do celular, junto com o lugar dela */
function treme(el) {
  if (!el?.classList || calmo.matches) return;
  el.classList.remove("treme"); void el.offsetWidth; el.classList.add("treme");
  if (ROLAS_NATIVAS && el.dataset.c) avisaApp({ tipo: "rolaTreme", c: el.dataset.c }, true);
}
/* a pessoa escolheu na roleta do celular */
window.poteRoleta = (c, i) => {
  const el = ROLAS[c] && $("#q" + c); if (!S.q || !el || !(i >= 0 && i < rolaItens(c).length)) return;
  if (c === "alvo" && !+S.q.alvo && i === +el.dataset.i) return;   // foi a página que moveu, e não a pessoa
  rolaMarca(el, i);
  rolaImc(); rolaDia(); gravar();
};
function rolaMexeu(el) {
  if (ROLAS_NATIVAS || !S.q || !el.clientHeight) return;   // escondida, a rolagem zera sozinha
  const c = el.dataset.c, i = Math.max(0, Math.min(el.children.length - 1, Math.round(el.scrollTop / ROLA_ALT)));
  if (i !== +el.dataset.i) { rolaMarca(el, i); vibrar(5); }
  clearTimeout(rolaT[c]); rolaT[c] = setTimeout(() => {
    if (!S.q || !el.isConnected) return;
    rolaImc(); rolaDia(); gravar();
  }, 140);
}
/* o primeiro campo sem resposta em "Sobre você", na ordem da tela */
const qEmBranco = q => !String(q.nome || "").trim() ? "qnome" : !String(q.sobrenome || "").trim() ? "qsobrenome" : q.sexo ? "" : "qsexo";
const Q_NOMES = { qnome: "nome", qsobrenome: "sobrenome", qsexo: "sexo" };
/* confere os dados: a data é obrigatória, porque o Pote é para maiores de 18 anos; altura aceita 175 ou 1,75 */
function qDadosLer(q) {
  const n = v => Number(String(v || "").trim().replace(",", ".")), nasc = nascIso(q.nasc);
  if (!nasc) return { erro: ["qa", "Confira a data de nascimento."] };
  let altura = n(q.altura); const peso = n(q.peso); if (altura > 0 && altura < 3) altura = altura * 100;
  if (String(q.altura || "").trim() && !(altura >= 120 && altura <= 230)) return { erro: ["qaltura", "Altura entre 120 e 230 cm."] };
  if (String(q.peso || "").trim() && !(peso >= 30 && peso <= 300)) return { erro: ["qpeso", "Peso entre 30 e 300 kg."] };
  const alvo = +q.alvo || 0; if (alvoFora(q)) return { erro: ["qalvo", ""] };   // o aviso já está na tela
  return { nasc, altura: Math.round(altura) || null, peso: Math.round(peso * 10) / 10 || null, sexo: q.sexo || "n", ...(alvo && peso ? { alvo } : {}) };
}
const corpoDoQ = q => { const { erro, ...c } = qDadosLer(q); return erro ? null : c; };
/* "Você grava seus treinos?" só aparece quando o app do celular já sabe gravar: antes disso, o Sim prometeria o que não existe */
const podeGravar = comCamera;
const comGrava = l => podeGravar() ? l.flatMap(p => p === "exp" ? [p, "grava"] : [p]) : l;
const passos = () => S.q.modo === "ob" ? comGrava(modoDemo || semContas() ? PASSOS_DEMO : PASSOS_OB) : PASSOS_PROX;
/* de onde se volta depois de corrigir uma resposta no resumo dos planos */
const passoResumo = () => { const i = passos().indexOf("planos"); return i < 0 ? passos().length - 1 : i; };
const primeiroNome = (c = S.q?.modo === "ob" ? S.q : S) => String(c.nome || "").trim().split(/\s+/)[0].slice(0, 20);
/* "Ana, seu plano está pronto" ou, sem nome, "Seu plano está pronto" */
/* dias sugeridos conforme o número de treinos, com descanso entre eles */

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
/* no navegador, o Voltar do aparelho faz o mesmo que o Voltar da tela: fecha a janela ou sai da tela de dentro, sem deixar o app.
   Uma marca só basta: ela é posta de novo enquanto ainda houver o que fechar. No app, quem cuida disso é poteVoltar */
const HIST_FUNDA = "poteFunda", FUNDAS = ["progresso", "semana", "treinei", "avulso", "planos"], SUBS = ["acad", "explorar", "rapido", "prato"];
const telaFunda = () => !!S.ob && !S.q && (FUNDAS.includes(S.tela) || S.tela === "perfil" && !!T.ps || S.tela === "amigos" && !!T.tmTela || S.tela === "explorar" && S.expDe === "semana");
let fundaT = 0;
function fundaAcerta() {
  if (window.poteNativo || self !== top || !window.history || fundaT) return;
  fundaT = setTimeout(() => { fundaT = 0;
    const h = window.history, e = h.state, quer = !!S.ob && !S.q && S.tela !== "pers" && (telaFunda() || dlg.open);
    if (quer && !(e?.[HIST_FUNDA] || e?.[HIST_SUB] || e?.[HIST_EDITOR])) h.pushState({ [HIST_FUNDA]: true }, "");
    else if (!quer && e?.[HIST_FUNDA]) { T.fundaSai = true; h.back(); }
  }, 0);
}
/* devolve true quando o Voltar já foi atendido aqui */
function fundaVolta(estado) {
  if (window.poteNativo || S.q || !S.ob || S.tela === "pers") return false;
  if (T.fundaSai) { T.fundaSai = false; if (!dlg.open && !telaFunda() && !SUBS.includes(S.tela)) { window.history.replaceState({ [HIST_ABA]: S.tela }, ""); return true; }
    if (!dlg.open && SUBS.includes(S.tela) && !estado?.[HIST_SUB]) { marcarSubTela(S.tela, S.tela === "explorar" ? { atividade: S.expK } : {}); return true; } }
  if (dlg.open) {
    const f = $('[data-a="fechar"]', dlg); if (f) f.click(); else dlg.close();
    if (SUBS.includes(S.tela)) marcarSubTela(S.tela, S.tela === "explorar" ? { atividade: S.expK } : {});
    fundaAcerta(); return true;
  }
  if (telaFunda()) {
    const b = $$('#tela button[aria-label^="Voltar"], #tela .rtopo button[data-a$="Cancel"]').find(x => x.getClientRects().length > 0);
    if (b) { b.click(); fundaAcerta(); return true; }
  }
  if (estado?.[HIST_FUNDA]) { window.history.back(); return true; }
  return false;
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
  obj: ["Qual seu objetivo?", [["forca", "Ficar mais forte"], ["gordura", "Perder gordura"], ["saude", "Ter mais disposição"], ["correr", "Correr melhor"], ["massa", "Ganhar massa muscular"], ["competir", "Treinar para competição"]]],
  exp: ["Qual seu ponto de partida?", [["nunca", "Nunca treinei"], ["volta", "Estou voltando a treinar"], ["ini", "Treino há menos de 1 ano"], ["exp", "Treino há mais de 1 ano"]]]
};
/* no Básico, os treinos prontos são os de iniciante */
const NIVEL_INTER = new Set(["Costas e bíceps", "Circuito metabólico", "Força com kettlebell", "Intervalado leve", "Ritmo para os 5 km", "Tiros na bicicleta", "Resistência 1500 m", "Tiros de 100 m", "Força na barra", "Um exercício por minuto", "Série por tempo", "Corrida com estações"]);
const recInter = r => !!r.rec && NIVEL_INTER.has(r.nome);
function recomenda(q) {
  const nov = q.exp === "nunca" || q.exp === "volta", bas = (q.plano || S.troca?.plano || S.plano) === "basico";
  const g = !q.g ? null : bas ? "Corpo todo A/B" : q.g <= 2 ? (nov ? "Corpo todo A/B" : "Superior/Inferior") : q.g === 3 ? (nov ? "Corpo todo A/B" : "A·B·C") : q.g === 4 ? "Superior/Inferior" : "Push·Pull·Legs";
  const r = !q.r ? null : bas || nov || q.obj !== "correr" ? "Do zero aos 5 km" : "Rumo aos 10 km";
  const pq = `${nov ? "Você está começando ou voltando" : "Você já treina"}${q.obj ? ` e quer ${querTx(q)}` : ""}`;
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
      <svg viewBox="0 -3 110 88" preserveAspectRatio="xMidYMax meet">${porco(0, 0, 1, "espia")}</svg>
    </div>
  </section>`;
}
/* no cadastro, a barra já começa em 20%; no Refazer, segue contando os passos */
const qPct = () => { const n = passos().length; return S.q.modo === "ob" ? Math.round(20 + 80 * S.q.i / (n - 1)) : Math.round((S.q.i + 1) / n * 100); };
const qTopo = () => { const q = S.q, p = qPct();
  return `<div class="qtopo">${q.i || q.modo !== "ob" || !q.abre ? `<button data-a="qBack" aria-label="Voltar">${I.voltar}</button>` : ""}<div class="qbar" role="progressbar" aria-label="Montando o seu plano" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></div></div>`; };
/* a abertura: o porquinho treina, o pote enche e, na virada do mês, a doação sai e ele recomeça. Roda sozinha */
const naAbertura = () => S.q?.modo === "ob" && !S.q.i && !!S.q.abre && !BLOQ;
const jaTemConta = () => modoDemo || S.ob ? "" : semContas() || contaLe() ? `<button class="btn jaconta" data-a="copiaRec">Já uso o Pote</button>`
  : `<button class="btn jaconta" data-a="contaModo" data-v="entrar">Já tem uma conta? Clique aqui para entrar</button>`;
function aberturaTela() {
  return `<div class="obabre"><h1 tabindex="-1">Você treina, a Pote doa</h1><p class="p2 mt">Cada treino aumenta a doação para a sua ONG. No fim do mês, o pote recomeça.</p>
    <div class="obcena" id="obcena" role="img" aria-label="O porquinho levanta a barra e as moedas caem no pote. Quando o mês vira, a folha do calendário voa, a doação sai e o pote fica vazio.">${PORQ.abertura()}</div></div>
    <div class="qrod fixa"><button class="btn" data-a="abreOk">Começar</button>${jaTemConta()}</div>`;
}
/* parecida com a abertura: a pergunta em cima, o porquinho no meio e as duas respostas embaixo, que já seguem */
const gravaTela = () => `${qTopo()}<div class="obabre"><h1 tabindex="-1">Você grava seus treinos?</h1>
    <div class="obcena" id="obcena" role="img" aria-label="O porquinho treina com halteres na frente de um celular no tripé, que grava o treino.">${PORQ.grava()}</div></div>
    <div class="qrod fixa"><button class="btn" data-a="qGrava" data-v="1">Sim</button><button class="btn jaconta" data-a="qGrava" data-v="">Não</button></div>`;
/* no mesmo formato, com três respostas. Por enquanto a resposta só fica guardada: o app ainda não tem nada próprio para personal */
const PERSONAL = [["so", "Treino por conta própria"], ["com", "Treino com personal / treinador"], ["sou", "Sou personal / treinador"]];
const personalTela = () => `${qTopo()}<div class="obabre"><h1 tabindex="-1">Como você treina?</h1>
    <div class="obcena" id="obcena" role="img" aria-label="Um porquinho levanta halteres e outro, o personal, apita com a prancheta na mão.">${PORQ.dupla()}</div></div>
    <div class="qrod fixa">${PERSONAL.map(([v, l], i) => `<button class="btn${i ? " jaconta" : ""}" data-a="qPersonal" data-v="${v}">${l.replace(" /", "&nbsp;/")}</button>`).join("")}</div>`;
/* cada resposta é um cartão com o porquinho, no cadastro e no Refazer do Perfil */
/* nada vem marcado: sem resposta, Continuar chacoalha as opções em vermelho */
/* campo que faltou: o nome dele vira o aviso, com o triângulo. Na tela baixa, sem o nome por cima, o triângulo fica dentro do campo */
const rotFalta = (id, rot, tx) => T.qFalta === id ? `${I.perigo}<span>Falta<span class="mais"> ${tx}</span></span>` : rot;
const cpFalta = id => T.qFalta === id ? `<span class="cper" aria-hidden="true">${I.perigo}</span>` : "";
/* sem escolher nada, o título vira o aviso: não ocupa espaço a mais, então a tela não passa a rolar */
const tituloOps = tx => T.qFalta === "qops" ? `<h1 class="obfalta" tabindex="-1">${I.perigo}Escolha uma opção</h1>` : `<h1 tabindex="-1">${tx}</h1>`;
const semResposta = () => T.qFalta === "qops" ? " falta" : "";
const obCartoes = (op, atual) => `<div class="obcs${semResposta()}" id="qops" role="radiogroup" aria-label="Opções">${op.map(([v, l], i) => `<button class="obc" ${attrsRadio(atual === v, i === 0 && !op.some(([k]) => k === atual))} data-a="qOp" data-v="${v}"><span class="fig">${PORQ.pose(v)}</span><span class="nm">${l.replace(/ (\d) ano$/, " $1&nbsp;ano")}</span></button>`).join("")}</div>`;
function questionario() {
  const q = S.q, ps = passos(), st = ps[q.i];
  const topo = qTopo();
  const fixa = st === "pronto" ? "" : st === "nome" ? " fixa sempre" : " fixa";   // com dois botões, o rodapé rola junto em telas baixas
  const rod = (txt, dis, antes) => `<div class="qrod${fixa}">${antes || ""}<button class="btn" data-a="qNext" ${dis ? "disabled" : ""}>${txt || "Continuar"}</button></div>`;
  if (BLOQ) return `${topo}<h1 tabindex="-1">Só para adultos</h1><p class="mt">O Pote é para maiores de 18 anos: tem assinatura, ranking e dinheiro para ONGs. Nenhum dado seu foi guardado.</p>${rod("Corrigir a data")}`;
  if (naAbertura()) return aberturaTela();
  if (st === "grava") return gravaTela();
  if (st === "personal") return personalTela();
  if (OPS[st]) return `${topo}${tituloOps(OPS[st][0])}${obCartoes(OPS[st][1], q[st])}${rod()}`;
  if (st === "nome") return `${topo}<h1 tabindex="-1">Sobre você</h1><p class="p2 plsub">Para calcular a sua meta de calorias.</p>
    <div class="qdados sob"><div class="nomes"><div><label class="rot${T.qFalta === "qnome" ? " er" : ""}" for="qnome">${rotFalta("qnome", "Nome", "o nome")}</label><input id="qnome" class="campo${T.qFalta === "qnome" ? " falta" : ""}" data-f="qDado" data-c="nome" data-enter="qNext" maxlength="40" autocomplete="given-name" autocapitalize="words" placeholder="Seu nome" enterkeyhint="next"${T.qFalta === "qnome" ? ' aria-invalid="true"' : ""} value="${esc(q.nome || "")}">${cpFalta("qnome")}</div>
        <div><label class="rot${T.qFalta === "qsobrenome" ? " er" : ""}" for="qsobrenome">${rotFalta("qsobrenome", "Sobrenome", "o sobrenome")}</label><input id="qsobrenome" class="campo${T.qFalta === "qsobrenome" ? " falta" : ""}" data-f="qDado" data-c="sobrenome" data-enter="qNext" maxlength="40" autocomplete="family-name" autocapitalize="words" placeholder="Seu sobrenome" enterkeyhint="next"${T.qFalta === "qsobrenome" ? ' aria-invalid="true"' : ""} value="${esc(q.sobrenome || "")}">${cpFalta("qsobrenome")}</div></div>
      <div class="rolas"><div class="rog"><span class="rot">Nascimento <span>(dia/mês/ano)</span></span><div class="rop rdata">${rola(q, "d")}${rola(q, "m")}${rola(q, "a")}<i aria-hidden="true">/</i><i aria-hidden="true">/</i></div></div>
        <div class="rog"><span class="rot">Altura <span>(cm)</span></span><div class="rop">${rola(q, "altura")}</div></div></div>
      <div class="rolas rpeso"><div class="rog"><span class="rot">Peso atual <span>(kg)</span></span><div class="rop">${rola(q, "peso")}</div></div>
        <div class="rog"><span class="rot"><b class="pp">Peso </b><b class="dd">desejado</b> <span>(opcional)</span></span><div class="rop">${rola(q, "alvo")}</div></div></div>
      <div id="qimc" class="qimc${alvoFora(q) ? "" : " leve"}"${alvoAviso(q) ? "" : " hidden"}>${imcAviso(q)}</div>
      ${T.qErro?.[1] ? `<p id="qder" class="erro" role="alert">${T.qErro[1]}</p>` : ""}
      <div><span class="rot${T.qFalta === "qsexo" ? " er" : ""}" id="qsx">${rotFalta("qsexo", "Sexo", "escolher o sexo")}</span><div class="segs tres${T.qFalta === "qsexo" ? " falta" : ""}" id="qsexo" role="radiogroup" aria-labelledby="qsx">${SEXOS.map(([k, l], i) => `<button ${attrsRadio(q.sexo === k, !q.sexo && !i)} data-a="qSexo" data-v="${k}">${l}</button>`).join("")}</div></div></div>
    ${rod()}`;
  if (st === "metas") { const t = qTot(q), e = totalErr(t); return `${topo}<h1 tabindex="-1">Quantos treinos por semana?</h1><p class="p2 mt">Mínimo de 2 por semana.${q.modo === "ob" ? " Depois do cadastro, dá para ajustar estas metas por 7 dias." : ""}</p>
    <div class="card"><div class="lmetas"><div class="cfg"><span class="ml">${I.treino}Academia</span>${stepper("qMeta", "g", q.g, 0, 6, "treinos de academia")}</div><div class="cfg"><span class="ml">${TENIS}Corrida / caminhada</span>${stepper("qMeta", "r", q.r, 0, 6, "corridas ou caminhadas")}</div>
    ${MODS.map(m => `<div class="cfg"><span class="ml">${ic(m.d)}${m.n}</span>${stepper("qMeta", m.k, q.x[m.k] || 0, 0, 6, m.n)}</div>`).join("")}</div>
    ${[q.g, q.r, ...Object.values(q.x || {})].some(v => v >= 6) ? '<p class="p2">Cada atividade vai até 6 por semana.</p>' : ""}${metaAviso(t)}</div>
    ${rod("", !!e, `<p class="qtotal" role="status">${e && q.modo !== "ob" ? `<span class="erro">${e}</span>` : `Total: <b>${t} por semana</b>`}</p>`)}`; }
  if (st === "time") return `${topo}${tituloOps("Quem você ajuda")}
    <div class="obcausa"><svg id="obcausa" viewBox="0 0 160 128" aria-hidden="true">${PORQ.causa(q.ong)}</svg>${PORQ.vidro(q.ong)}</div>
    <div class="obongs${semResposta()}" id="qops" role="radiogroup" aria-label="ONG">${Object.keys(ONGS).map((k, i) => `<button ${attrsRadio(q.ong === k, !q.ong && !i)} data-a="qOng" data-v="${k}"><b>${ONGS[k].nome}</b><span>${q.ong === k ? ONGS[k].faz : ONGS[k].causa}</span></button>`).join("")}</div>
    <p class="p2 obregra">A empresa Pote doa no último dia do mês. Quanto mais você treina, maior a doação. <b>O valor dos treinos não feitos fica com a Pote.</b></p>
    ${q.ong ? `<button class="lk" data-a="ongInfo" data-v="${q.ong}">Conhecer a ${ONGS[q.ong].nome}</button>` : ""}
    ${rod()}`;
  if (st === "rec") { const r = recomenda(q), pl = PLANOS[S.troca?.plano || S.plano];
    const ag = [r.g].filter(Boolean).flatMap(n => progTreinos(n).filter(t => !trsDe(PROGS[n][0]).some(x => x.nome === t)));
    return `${topo}<h1 tabindex="-1">Seu novo plano</h1><p class="p2 mt">${r.pq}. Dá para trocar depois.</p>
    <div class="nota mt"><b>O que muda agora:</b> ${ag.length ? `os treinos ${ag.join(", ")} entram em Meus treinos` : "os treinos deste programa já estão em Meus treinos"}.<br><b>O que muda em ${MES_P}:</b> as metas, ${metasTx(q.g, q.r, q.x)} por semana.</div>
    ${r.g ? `<div class="card"><p class="s p2">Academia · ${q.g} por semana</p><h2>${r.g}</h2><p class="s mt">Treinos: ${progTreinos(r.g).join(", ")}. Cerca de ${Math.max(...PROGS[r.g][1].map(([, l]) => minEx(exsDaLista("academia", progPara("academia", l, q)))))} min cada.</p></div>` : ""}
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
/* cada atividade entra uma vez por dia: a maior meta diz quantos dias são precisos */
const diasQueFaltam = q => Math.max(0, Math.max(1, q.g, q.r, ...Object.values(q.x || {})) - q.disp.length);
function fraseSemana(q) {
  const min = diasQueFaltam(q);
  if (min) return q.disp.length ? `Escolha mais ${min} ${min === 1 ? "dia" : "dias"}.` : `Escolha pelo menos ${min} ${min === 1 ? "dia" : "dias"}.`;
  const faltas = lacunasSemana(q), pl = semPlano(q), usados = TODOS_D.filter(d => pl[d].length), n = usados.reduce((t, d) => t + pl[d].length, 0);
  if (faltas.length) return textoLacunas(faltas);
  const descanso = n > 1 && usados.every(d => pl[d].length === 1 && !pl[(d + 1) % 7].length);
  return `${n} ${n === 1 ? "treino" : "treinos"} por semana${descanso ? ", com descanso entre eles" : ""}.`;
}
function diasTela(q) {
  if (!q.semana) montaSemana(q);
  const pl = semPlano(q), ent = entradaQ(q), falta = q.disp.length > 0 && lacunasSemana(q).length > 0;
  return `<h1 tabindex="-1">Seus dias</h1><p class="p2 mt">Quando você pode treinar? Só contam os treinos feitos nesses dias. Vale para este mês.</p>
    <div class="dias d7 mt2" role="group" aria-label="Dias em que você pode treinar">${DIAS.map((d, i) => `<button data-a="qDisp" data-v="${i}" aria-pressed="${q.disp.includes(i)}" aria-label="${DIAS_L[i]}">${d[0]}</button>`).join("")}</div>
    <div class="dsem">${q.disp.map(i => { const aberto = T.semDia === i, dia = capD(i);
      return `<section class="sdia" aria-label="${dia}"><button class="sdh" data-a="semDia" data-i="${i}" aria-expanded="${aberto}" aria-controls="dia-edit-${i}"><strong>${dia.replace("-feira", "")}</strong>
        <span class="dats">${pl[i].map(k => { const al = alDe(i, k, q); return `<span>${ativIco(k)}<span>${ativCurto(k)}${al ? ` ${al}` : ""}</span></span>`; }).join("") || "Dia livre"}</span><span class="p2">${aberto ? "Fechar" : "Mudar"}</span></button>
        <div class="sdia-edit" id="dia-edit-${i}"${aberto ? "" : " hidden"}>${aberto ? semEdita(i, q, pl[i]) : ""}</div></section>`; }).join("")}</div>
    ${ent.e && q.disp.length ? `<p class="s p2 mt"><b>Esta semana:</b> ${ent.n ? `${ent.n} ${ent.n === 1 ? "treino" : "treinos"} até domingo.${ent.n < ent.tot ? ` Depois, ${ent.tot} por semana.` : ""}` : `sem dia combinado até domingo. A meta de ${ent.tot} começa na segunda.`}</p>` : ""}
    <div class="qrod fixa"><p class="${falta && !diasQueFaltam(q) ? "erro" : "s p2"}" id="segtx" role="status">${falta && !diasQueFaltam(q) ? faltaDiasTx(q) : T.segDica ? "Continue segurando até encher." : fraseSemana(q)}</p>${falta ? ajustaMetaBt(q, "qMetaCabe") : ""}
      <button class="btn segura" data-a="qSegura" data-ok="qNext" ${q.disp.length && !falta ? "" : "disabled"}><i aria-hidden="true"></i><span>Segure para se comprometer</span></button></div>`;
}
function entradaQ(q) {
  const e = HOJE_D ? { dias: DIAS_ENTRADA, cabe: q.semana ? cabeNaEntrada(semPlano(q), DIAS_ENTRADA) : null } : null, m = ATIV_KS().map(k => (k === "academia" ? q.g : k === "corrida" ? q.r : (q.x || {})[k]) || 0), tot = m.reduce((a, b) => a + b, 0);
  return { e, tot, n: metasEntrada(m, e).reduce((a, b) => a + b, 0) };
}
