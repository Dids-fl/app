/* ---------- telas ---------- */
const sub = (k, ops) => `<div class="abas${ops.length > 4 ? " muitas" : ""}" role="group" aria-label="Mostrar">${ops.map(([v, l]) => `<button data-a="sub" data-k="${k}" data-v="${v}" aria-pressed="${S.sub[k] === v}">${l}</button>`).join("")}</div>`;
/* subir de plano vale na hora; descer fica para a renovação */
const ORDEM_PLANO = { basico: 0, pro: 1, solidario: 2 };
const sobe = plano => ORDEM_PLANO[plano] > ORDEM_PLANO[S.plano];
const planosOrigem = () => S.planosDe === "progresso" ? "progresso" : "perfil";
const avisoTrocaAgendada = () => S.troca ? `<p class="nota mt"><b>Troca agendada:</b> ${PLANOS[S.troca.plano].nome}${semAcesso() ? "" : ` em ${emTeste() ? fimTeste() : renova()}`}.${S.cancel ? " Ela só vale se você reativar a renovação." : ""} <button class="lk" data-a="plCancelaTroca">Cancelar troca agendada</button></p>` : "";
const V = {
  inicio() {
    const ch = metaSemAtual() > 0 && semN() >= metaSemAtual(), f = gymHoje();
    const de = T.festa ? T.festa.de : T.potVisto ? undefined : 0; T.potVisto = true;
    return `<h1 class="sr" tabindex="-1">Início</h1>
    <div class="hero"><p class="sr">Sequência: ${seq()} ${seq() === 1 ? "semana" : "semanas"} com a meta cumprida.</p>${cena(ch || f, objCena(), { toque: true, de })}
      ${S.pausa ? `<div class="tx"><div class="estado"><span class="est pe">${I.relogio}Pausa do compromisso ligada</span><button class="lk" data-a="retomar">Retomar compromisso</button></div></div>` : ""}</div>
    ${novato() ? `<ol class="trilha" aria-label="Como o Pote funciona"><li><i aria-hidden="true">${I.treino}</i><b>Treine</b></li><li><i aria-hidden="true">${I.meta}</i><span><b>Bata a meta</b><br><small>da semana</small></span></li><li><i aria-hidden="true">${I.potinho}</i><span><b>O pote enche</b><br><small>para a ONG</small></span></li></ol>` : ""}
    ${avisoCobranca() || potePara() || pedeMetas() || pedeAvisos()}${falaPosTreino()}
    ${semTreinos() ? "" : hojeCard()}${novato() ? `<section class="card mt" aria-label="Para começar">${comecoHtml()}</section>` : relance()}${personalAtalho()}
    ${temSemana() ? `<div class="sech-l"><h2 class="sech">Sua semana</h2><button class="lk" data-a="semOpen">${I.calendario}Editar dias</button></div>
    ${semanaLista()}` : ""}`;
  },
  treino() {
    let k = S.wk ? S.wk.k || "academia" : S.run ? S.run.k || "corrida" : S.sub.treino;
    const ops = ativsUsadas(k).map(k => [k, ativNome(k), ativIco(k)]);
    if (!ops.some(o => o[0] === k)) k = ops[0][0];
    S.sub.treino = k;
    const futuras = MODS.filter(m => S.prox.x?.[m.k] && !S.mods[m.k]).map(m => m.n);
    if (S.prox.g && !metasAtuais().g) futuras.unshift("Academia");
    if (S.prox.r && !metasAtuais().r) futuras.unshift("Corrida / caminhada");
    const avisoMetas = !S.wk && !S.run && futuras.length ? `<p class="s p2 mt">No planejamento de ${MES_P}: ${futuras.join(", ")}.</p>` : "";
    const conteudo = FICHAS[k] ? academia(k) : corrida();
    if (S.wk || S.run) return conteudo;
    /* duas atividades cabem numa linha, com o nome ao lado do ícone; com mais, o nome vai embaixo e a grade quebra */
    const escolha = ops.length < 2 ? "" : `<div class="${ops.length === 2 ? "tsel" : "abas grade"}" role="group" aria-label="Atividade">${ops.map(([v, l, d]) => `<button data-a="sub" data-k="treino" data-v="${v}" aria-pressed="${k === v}">${d}<span>${l}</span></button>`).join("")}</div>`;
    return `<div class="tah"><h1 tabindex="-1">Seus treinos</h1></div>${escolha}${avisoMetas}${conteudo}`;
  },
  progresso() {
    if (!["semana", "evol", "hist"].includes(S.sub.progresso)) S.sub.progresso = S.sub.progresso === "liga" ? "semana" : "evol";
    return `<h1 tabindex="-1">Progresso</h1>
      ${sub("progresso", [["semana", "Semanas"], ["evol", "Evolução"], ["hist", "Histórico"]])}
      ${S.sub.progresso === "semana" ? `${resumoSemana()}${porAtividade()}<section class="seqb mt2" aria-label="Sequência">
      <details class="mais"><summary>Como a sequência conta</summary><p class="s p2 mt">A sequência conta semanas seguidas com a meta cumprida, a mesma do quadro no Início. ${!S.contaExemplo ? "Cumpra a meta da semana para começar a sequência." : P().prot ? `A semana até 18/10 ficou pausada, e a proteção do plano ${P().nome} cobriu a semana até 08/11.`
        : "A semana até 08/11 não fechou a meta, e o plano Básico não tem proteção. A sequência recomeça quando você fechar uma semana."}</p>
      ${protPlano() ? `<p class="s mt">Proteções em ${MES_N}: ${Math.max(0, P().prot - protUsadas())} de ${P().prot} disponíveis.</p>` : ""}</details><button class="lk mt" data-a="${S.pausa ? "retomar" : "pausar"}">${S.pausa ? "Retomar o compromisso" : "Pausar o compromisso"}</button></section>${gSemana()}` : S.sub.progresso === "hist" ? gHist() : evolucaoTela()}`;
  },
  calorias() { return caloriasTela(); },
  perfil() { return perfil(); },
  acad() { return acad(); },
  prato() { return pratoTela(); },
  pers() { return persTela(); },
  explorar() { return LIVRES[S.expK] ? livreTela(ativDe(S.expK)) : explorarTela(); },
  treinei() { return treineiTela(); },
  avulso() { return avulsoTela(); },
  semana() { return semanaTela(); },
  planos() { const origem = planosOrigem(); return `<div class="qtopo"><button data-a="ir" data-v="${origem}" aria-label="Voltar ao ${origem}">${I.voltar}</button><h1 tabindex="-1">Planos</h1></div>${planosHtml("perfil")}`; }
};
const val = (x, kg, r) => x.tempo ? `${r} segundos` : x.so ? `${r} repetições` : `${kgf(kg)} kg × ${r}`;
const descansoAviso = () => gymHoje() || runFeita() ? `<div class="nota" role="note"><b>Você já treinou hoje.</b> Descansar também faz parte do treino, e nada se perde se o próximo ficar para outro dia.${novosHoje().length > 1 ? " Se sentir dor que não passa, tontura ou cansaço fora do normal, pare e procure um profissional de saúde." : ""}</div>` : "";

