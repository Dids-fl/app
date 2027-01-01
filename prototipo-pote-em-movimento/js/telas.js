/* ---------- telas ---------- */
const sub = (k, ops) => `<div class="abas${ops.length > 4 ? " muitas" : ""}" role="group" aria-label="Mostrar">${ops.map(([v, l]) => `<button data-a="sub" data-k="${k}" data-v="${v}" aria-pressed="${S.sub[k] === v}">${l}</button>`).join("")}</div>`;
/* subir de plano vale na hora; descer fica para a renovação */
const ORDEM_PLANO = { basico: 0, pro: 1, solidario: 2 };
const sobe = plano => ORDEM_PLANO[plano] > ORDEM_PLANO[S.plano];
/* linha de lista: ícone, nome, valor e seta */
const linha = (a, v, ico, nome, val = "") => `<button data-a="${a}"${v ? ` data-v="${v}"` : ""}>${ico}<span class="cx">${nome}</span>${val === "" ? "" : `<span class="v2">${val}</span>`}${I.seta}</button>`;
const PLANOS_DE = { inicio: "Início", treino: "Treino", progresso: "Progresso", calorias: "Calorias", amigos: "Amigos", explorar: "treino", rapido: "treino rápido", avulso: "treino avulso", acad: "Minha academia" };
const planosOrigem = () => PLANOS_DE[S.planosDe] ? S.planosDe : "perfil";
const avisoTrocaAgendada = () => S.troca ? `<p class="nota mt"><b>Troca agendada:</b> ${PLANOS[S.troca.plano].nome}${semAcesso() ? "" : ` em ${emTeste() ? fimTeste() : renova()}`}.${S.cancel ? " Ela só vale se você reativar a renovação." : ""} <button class="lk" data-a="plCancelaTroca">Cancelar troca agendada</button></p>` : "";
const SETA_T = '<svg class="tseta" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const V = {
  inicio() {
    const ch = metaSemAtual() > 0 && semN() >= metaSemAtual(), f = gymHoje();
    const de = T.festa ? T.festa.de : T.potVisto ? undefined : 0; T.potVisto = true;
    return `<h1 class="sr" tabindex="-1">Início</h1>
    <div class="hero"><p class="sr">Sequência: ${seq()} ${seq() === 1 ? "semana" : "semanas"} com a meta cumprida.</p>${cena(ch || f, objCena(), { toque: true, de })}
      ${S.pausa ? `<div class="tx"><div class="estado"><span class="est pe">${I.relogio}Pausa do compromisso ligada</span><button class="lk" data-a="retomar">Retomar compromisso</button></div></div>` : ""}</div>
    ${novato() ? `<ol class="trilha" aria-label="Como o Pote funciona"><li><i aria-hidden="true">${I.treino}</i><b>Treine</b></li><li>${SETA_T}<i aria-hidden="true">${I.meta}</i><span><b>Bata a meta</b><br><small>da semana</small></span></li><li>${SETA_T}<i aria-hidden="true">${I.potinho}</i><span><b>O pote enche</b><br><small>para a ONG</small></span></li></ol>` : ""}
    ${avisoDiasMes()}${avisoCobranca() || potePara() || avisoFimTeste() || pedeMetas() || pedeAvisos()}${falaPosTreino()}${celAviso()}
    ${semTreinos() ? "" : hojeCard()}${novato() ? primeiroFalta() ? `<section class="card mt" aria-label="Para começar">${comecoHtml()}</section>` : "" : relance()}${personalAtalho()}
    ${temSemana() ? `<div class="sech-l"><h2 class="sech">Sua semana</h2><button class="lk" data-a="semOpen">${I.calendario}Editar semana</button></div>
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
  amigos() { return amigosTela(); },
  progresso() { return progressoTela(); },
  calorias() { return caloriasTela(); },
  perfil() { return perfil(); },
  acad() { return acad(); },
  prato() { return pratoTela(); },
  pers() { return persTela(); },
  explorar() { return LIVRES[S.expK] ? livreTela(ativDe(S.expK)) : explorarTela(); },
  rapido() { return rapidoTela(); },
  treinei() { return treineiTela(); },
  avulso() { return avulsoTela(); },
  semana() { return semanaTela(); },
  planos() { const origem = planosOrigem(); return `<div class="qtopo"><button data-a="ir" data-v="${origem}" aria-label="Voltar: ${PLANOS_DE[origem] || "Perfil"}">${I.voltar}</button><h1 tabindex="-1">Planos</h1></div>${planosHtml("perfil")}`; }
};
const val = (x, kg, r) => x.min ? `${r} min` : x.tempo ? `${r} segundos` : x.so ? `${r} repetições` : `${kgf(kg)} kg × ${r}`;
const descansoAviso = () => gymHoje() || runFeita() ? `<div class="nota" role="note"><b>Você já treinou hoje.</b> Descansar também faz parte do treino, e nada se perde se o próximo ficar para outro dia.${novosHoje().length > 1 ? " Se sentir dor que não passa, tontura ou cansaço fora do normal, pare e procure um profissional de saúde." : ""}</div>` : "";

