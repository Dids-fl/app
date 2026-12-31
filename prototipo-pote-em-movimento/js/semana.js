/* ---------- plano da semana: o que fazer em cada dia; alimenta o cartão Hoje ---------- */
const ativsK = () => ["academia", "corrida", ...MODS.map(m => m.k)].filter(k => ativMetaPadrao(k) > 0);
const ativNome = k => k === "academia" ? "Academia" : k === "corrida" ? "Corrida / caminhada" : (MODS.find(m => m.k === k) || {}).n || k;
const ativCurto = k => ({ academia: "Academia", corrida: "Corrida / caminhada", bike: "Bicicleta", natacao: "Natação", pilates: "Pilates", funcional: "Funcional", danca: "Dança", calistenia: "Calistenia", hyrox: "Hyrox" })[k] || ativNome(k);
const ativIco = k => k === "academia" ? I.treino : k === "corrida" ? TENIS : ic((MODS.find(m => m.k === k) || {}).d || "");
const ativMetaPadrao = k => k === "academia" ? metasAtuais().g : k === "corrida" ? metasAtuais().r : S.mods[k] || 0;
/* semana de entrada: quem começa no meio da semana tem uma meta proporcional aos dias que faltam até domingo */
/* a meta proporcional é calculada sobre o total e repartida entre as atividades; cada atividade com meta fica com pelo menos 1 */
const metasEntrada = (ms, e) => {
  if (!e) return ms.slice();
  const cota = ms.map(m => m > 0 ? Math.min(m, e.dias) * e.dias / 7 : 0), teto = ms.map((m, i) => Math.min(m || 0, e.dias, e.cabe ? e.cabe[i] : 7));
  const r = ms.map((m, i) => m > 0 ? Math.min(teto[i], Math.max(1, Math.floor(cota[i]))) : 0);
  const alvo = Math.max(ms.filter(m => m > 0).length, Math.round(ms.reduce((a, m) => a + (m || 0), 0) * e.dias / 7));
  while (r.reduce((a, b) => a + b, 0) < alvo) {
    let j = -1; r.forEach((v, i) => { if (v < teto[i] && (j < 0 || cota[i] - v > cota[j] - r[j])) j = i; });
    if (j < 0) break; r[j]++;
  }
  return r;
};
/* grade da aba Treino: só as modalidades que a pessoa faz de fato (com dia na Minha semana ou sessão nesta semana).
   A que está aberta entra sempre; sem nenhum dia marcado (conta nova), mostra todas as da meta */
const ativsUsadas = aberta => { const pl = Object.values(semPlano()), ks = ativsK();
  const usa = ks.filter(k => k === aberta || pl.some(d => d.includes(k)) || ativFeitas(k) > 0);
  return usa.length ? usa : ks; };
const ATIV_KS = () => ["academia", "corrida", ...MODS.map(m => m.k)];
/* na semana de entrada só cabem os dias combinados que ainda faltam até domingo. Fica gravado no cadastro: mudar os dias depois não muda esta meta */
const cabeNaEntrada = (pl, dias) => ATIV_KS().map(k => Object.entries(pl).filter(([d, l]) => d >= 7 - dias && l.includes(k)).length);
const ativMeta = k => { if (!S.entrada) return ativMetaPadrao(k); const ks = ATIV_KS(); return metasEntrada(ks.map(ativMetaPadrao), S.entrada)[ks.indexOf(k)] ?? 0; };
const entradaTx = (comeco, ent, tot, dias) => !ent ? `${comeco} e não há mais dia combinado até domingo. A meta de ${tot} por semana começa na segunda.` : ent < tot
  ? `${comeco}, então esta semana vale ${ent} ${ent === 1 ? "treino" : "treinos"} até domingo, ${dias === 1 ? "no único dia que falta" : `nos dias combinados que faltam`}. A partir de segunda, a meta é de ${tot} por semana.`
  : `${comeco}. Esta semana já vale a meta cheia, de ${tot} ${tot === 1 ? "treino" : "treinos"}, porque ${tot > ativsK().length ? "todos cabem nos dias que faltam" : "cada atividade escolhida conta pelo menos 1 vez"}.`;
const metaSemAtual = () => ativsK().reduce((a, k) => a + ativMeta(k), 0);
/* o dia do cadastro sai dos dias que faltavam até domingo */
const notaEntrada = () => S.entrada ? `<p class="nota mt"><b>Semana de entrada:</b> ${entradaTx(`você começou ${naDia(7 - S.entrada.dias)}`, metaSemAtual(), metaSem(), S.entrada.dias)}</p>` : "";
const ativFeitas = k => k === "academia" ? gymSem() : k === "corrida" ? runSem() : modSem(MODS.find(m => m.k === k));
const feitoHoje = k => novosHoje().some(n => !n.parcial && n.tipo === (k === "academia" ? "gym" : k === "corrida" ? "run" : k));
/* sem plano salvo, espalha a meta de cada atividade pela semana, começando em dias diferentes */
const ORD_D = [0, 2, 4, 1, 3, 5, 6];
/* a semana pode ser a do app (S) ou a do questionário (S.q), que ainda não tem metas gravadas */
const semK = c => c === S.q ? ["academia", "corrida"].filter(k => (k === "academia" ? c.g : c.r) > 0).concat(MODS.filter(m => c.x[m.k]).map(m => m.k)) : ativsK();
const semMeta = (c, k) => c.metaMes?.[k] ?? (c === S.q ? (k === "academia" ? c.g : k === "corrida" ? c.r : c.x[k] || 0) : ativMetaPadrao(k));
const semDados = () => ({ semana: semPlano(), semAl: S.semAl || {}, semTr: S.semTr || {}, lemb: { ...S.lemb }, disp: dispDe().slice(), diasFixos: !!S.diasFixos });
/* dias de treino por mês: escolhidos no cadastro e no começo de cada mês, a não ser que fiquem fixos */
/* MES_CENARIO é o mês da semana atual, junto do calendário */
const CADEADO = ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>');
const faltaDiasMes = () => !!S.dispMes && S.dispMes !== MES_CENARIO && !S.diasFixos;
/* dá para deixar para depois: valem os dias do mês passado até a pessoa confirmar */
const precisaDiasMes = () => faltaDiasMes() && S.dispAdia !== MES_CENARIO;
const avisoDiasMes = () => !faltaDiasMes() ? "" : `<div class="nota mt cobra" role="note"><p>${I.calendario}<span><b>Confirme os dias de ${MES_N}.</b> Até lá, valem os mesmos de antes.</span></p><button class="btn b2 pq" data-a="mesAbre">Escolher dias</button></div>`;
const fixoSw = (on, acao) => `<div class="cfg mt"><span>Manter estes dias todo mês</span><button class="sw" role="switch" aria-checked="${!!on}" data-a="${acao}" aria-label="Manter estes dias todo mês" aria-describedby="dfx-tx"></button></div>
  <p class="s p2" id="dfx-tx">${on ? "Ligado: nos próximos meses, os dias continuam os mesmos." : "Vale só para este mês. No começo do próximo, o app pergunta de novo."}</p>`;
const diasBotoes = (ds, acao) => `<div class="dias d4" role="group" aria-label="Dias em que você pode treinar">${DIAS.map((x, d) => `<button data-a="${acao}" data-v="${d}" aria-pressed="${ds.includes(d)}" aria-label="${DIAS_L[d]}">${x}</button>`).join("")}</div>`;
/* travados: a semana em círculos, sem cara de botão */
const diasTravados = ds => `<ol class="rdias trava" aria-label="Seus dias deste mês">${DIAS.map((x, d) => `<li class="${ds.includes(d) ? "ok" : "livre"}" aria-label="${DIAS_L[d]}: ${ds.includes(d) ? "seu dia" : "fora dos seus dias"}"><span aria-hidden="true">${ds.includes(d) ? I.certo : ""}</span>${x}</li>`).join("")}</ol>`;
/* a semana como ficaria com os dias escolhidos na tela */
const diasMesCtx = () => { const m = T.mes, c = { ...S, disp: m.disp, metaMes: m.metas }; c.semana = semSugere(c, m.disp, semPlano(c)); return c; };
/* metas que cabem nos dias: { atividade: treinos }, ou null quando só escolher mais dias resolve */
function metasQueCabem(c) {
  const f = lacunasSemana(c); if (!f.length || f.some(([, dias]) => !dias)) return null;
  const tot = semK(c).reduce((a, k) => a + semMeta(c, k), 0) - f.reduce((a, [, dias, meta]) => a + meta - dias, 0);
  return tot < META_MINIMA ? null : Object.fromEntries(f.map(([k, dias]) => [k, dias]));
}
/* a meta não cabe nos dias: diz o que falta e oferece o ajuste. Sem resolver, não dá para confirmar */
const faltaDiasTx = c => `${textoLacunas(lacunasSemana(c))}${metasQueCabem(c) ? "" : " Escolha mais dias."}`;
const ajustaMetaBt = (c, acao) => { const m = metasQueCabem(c), v = m && Object.values(m);
  return m ? `<button class="btn b2 ajusta" data-a="${acao}">${v.length === 1 ? `Mudar a meta para ${v[0]}` : "Ajustar as metas aos dias"}</button>` : ""; };
function diasMesTela() {
  const m = T.mes ||= { disp: dispDe().slice(), fixo: false }, c = diasMesCtx(), falta = m.disp.length > 0 && lacunasSemana(c).length > 0;
  return `<h1 tabindex="-1">Dias do mês</h1><p class="p2 mt">Mês novo. Em quais dias você pode treinar? Só contam para a meta e para o pote os treinos feitos nesses dias.</p>
    ${diasBotoes(m.disp, "mesDisp")}
    <p class="${falta ? "erro" : "s p2 mt"}" role="status">${falta ? faltaDiasTx(c) : m.disp.length ? `${m.disp.length} ${m.disp.length === 1 ? "dia escolhido" : "dias escolhidos"}${m.metas ? `. Meta deste mês: ${semK(c).map(k => `${ativCurto(k)}, ${semMeta(c, k)}`).join("; ")} por semana.` : ""}` : "Nenhum dia escolhido."}</p>
    ${falta ? ajustaMetaBt(c, "mesMetaCabe") : ""}
    ${fixoSw(m.fixo, "mesFixo")}
    <div class="qrod"><button class="btn" data-a="mesOk" ${m.disp.length && !falta ? "" : "disabled"}>Confirmar dias</button><button class="btn b2" data-a="mesDepois">Decidir depois</button></div>`;
}
/* treinos combinados que passaram sem ser feitos, desde o cadastro */
const tipoDe = k => k === "academia" ? "gym" : k === "corrida" ? "run" : k;
function perdas() {
  if (S.pausa || !S.ob && !S.contaExemplo) return [];
  const pl = semPlano(), L = [];
  for (let d = 0; d < HOJE_D; d++) {
    const dia = isoMais(SEGUNDA, d), data = dataCurta(dia); if (S.cadastro && dia < S.cadastro || diaPausado(dia)) continue;
    pl[d].forEach(k => { const t = tipoDe(k);
      if (!(S.contaExemplo ? FEITOS : []).some(f => f[0] === data && f[2] === t) && !(S.novos || []).some(n => diaDe(n) === dia && n.tipo === t && !n.parcial)) L.push({ d, data, dia, k }); });
  }
  return L;
}
function avisaPerdas() {
  const vistas = S.perdasVistas ||= [], L = perdas().filter(p => !vistas.includes(`${p.data}:${p.k}`));
  if (!L.length) return;
  L.forEach(p => vistas.push(`${p.data}:${p.k}`)); gravar();
  abrir(L.length === 1 ? "Treino perdido" : `${L.length} treinos perdidos`, `<ul class="perd">${L.map(p => `<li>${ativIco(p.k)}<span><b>${ativCurto(p.k)}</b><span class="s p2">${capD(p.d)}${p.dia ? `, ${dataLonga(p.dia)}` : ""}</span></span></li>`).join("")}</ul>
    <p class="s p2 mt">${L.length === 1 ? "Não conta" : "Não contam"} para a meta${emTeste() ? "" : " nem para o pote"}. Treino feito em outro dia não substitui.</p>${FECHAR}`);
}
/* treino que ficou aberto de outro dia: entra no dia em que foi feito, com o tempo até a última série */
function avisaAberto() {
  if (!abertoDeOutroDia()) return false;
  const quando = `${DIAS_L[diaSem(DATA_TREINO_ISO)]}, ${dataLonga(DATA_TREINO_ISO)}`;
  if (S.run) { abrir("Treino aberto", `<p class="mt"><b>${esc(S.run.nome || cNome(cK()))}</b>, de ${quando}, ficou sem finalizar. O tempo parou em ${mmss(tempoRun())}.</p>
    <button class="btn" data-a="abertoFim">Ver e finalizar</button>`); return true; }
  const fz = feitas(), fs = nSer() - fz, nome = esc(S.wk.nome || FICHAS[fichaK()].nome), min = Math.max(1, Math.round(tempoWk() / 60));
  abrir("Treino aberto", `<p class="mt"><b>${nome}</b>, de ${quando}, ficou sem finalizar. ${fs <= 0 ? `Ele entra nesse dia, com ${min} min.` : fz ? `${fs === 1 ? "Faltou 1 série" : `Faltaram ${fs} séries`}: dá para guardar o que foi feito, sem mudar a meta nem o pote.` : "Nenhuma série foi registrada."}</p>
    ${fs <= 0 ? '<button class="btn" data-a="abertoFim">Finalizar treino</button>' : fz ? '<button class="btn" data-a="salvarParcial">Salvar treino parcial</button>' : ""}
    <button class="btn er" data-a="descartaOk">Descartar</button>`);
  return true;
}
/* o app ficou muito tempo sem medir a sessão: a pessoa diz se continuou treinando */
function avisaBuraco() {
  const b = S.run?.buraco; if (!b) return false;
  abrir("Você continuou treinando?", `<p class="mt">O app ficou ${b >= 5400 ? `${Math.round(b / 3600)} horas` : `${Math.round(b / 60)} min`} sem medir. O treino está pausado em ${mmss(S.run.t)}.</p>
    <button class="btn" data-a="buraco">Não, manter ${mmss(S.run.t)}</button><button class="btn b2" data-a="buraco" data-v="soma">Sim, somar esse tempo</button>`);
  return true;
}
/* na virada: quanto o mês definiu para a ONG e a semana que não fechou a meta. Aparece uma vez */
function avisaVirada() {
  const { mes, sem } = S.virada || {}; if (!mes && !sem) return false;
  S.virada = null; gravar();
  const mesHtml = mes ? (ks => `<p class="big din mt">${brl(ks.reduce((a, k) => a + mes.v[k], 0) / 100)}</p>
    ${ks.length === 1 ? `<p>definidos ${ONGS[ks[0]].para}</p>` : `<p>definidos no mês</p>${ks.map(k => `<p class="s">${brl(mes.v[k] / 100)} ${ONGS[k].para}</p>`).join("")}`}
    <p class="s p2 mt">Doação da Pote: ${diaDoacao(mes.mes)}. O pote de ${MES_N} começa do zero.</p>`)(Object.keys(mes.v)) : "";
  const s = seqAnt(), sems = n => `${n} ${n === 1 ? "semana" : "semanas"}`;
  const volta = sem && sem.semanas > 1 && !sem.prot;
  const semHtml = volta ? `<p class="mt">Esta semana começa do zero: ${metaSemAtual() === 1 ? "é 1 treino" : `são ${metaSemAtual()} treinos`}.</p>${sem.antes ? `<p class="s p2 mt">Sua última sequência foi de ${sems(sem.antes)}.</p>` : ""}` : sem ? `<p class="mt">Na semana até ${dataLonga(sem.ate)}, você fez <b>${sem.n} de ${sem.m} ${sem.m === 1 ? "treino" : "treinos"}</b>.</p>
    <p class="mt">${sem.prot ? `A proteção do seu plano cobriu a semana. A sequência continua: ${sems(s)}.` : sem.antes ? `A sequência de ${sems(sem.antes)} acabou. Cumpra a meta desta semana para começar outra.` : "Cumpra a meta desta semana para começar uma sequência."}</p>` : "";
  abrir(mes ? `${cap(MESES[+mes.mes.slice(5) - 1])} fechou` : volta ? "Bom ter você de volta" : sem.prot ? "Semana protegida" : sem.antes ? "Sequência recomeçou" : "Semana encerrada", `${mesHtml}${semHtml}<button class="btn" data-a="fechar">Entendi</button>`);
  return true;
}
const semRascunho = () => S.semRasc ||= copia(semDados());
const semCtx = () => S.q?.modo === "ob" ? S.q : semRascunho();
const semVazia = () => Object.fromEntries(DIAS.map((_, i) => [i, []]));
const semPadrao = (c = S) => { const pl = semVazia();
  semK(c).forEach((k, a) => { for (let j = 0; j < Math.min(7, semMeta(c, k)); j++) pl[ORD_D[(a * 2 + j) % 7]].push(k); });
  return pl; };
/* No cadastro, só a primeira vez de cada atividade procura os dias que faltam até domingo: espremer todas neles deixaria a semana inteira torta para sempre.
   sugestão a partir das metas e dos dias livres: no máximo uma vez por dia cada atividade, no dia menos cheio e sem repetir em dias seguidos */
const semSugere = (c, dias, base = {}) => { const pl = {}; DIAS.forEach((_, i) => { pl[i] = dias.includes(i) ? (base[i] || []).slice() : []; });
  semK(c).slice().sort((a, b) => semMeta(c, b) - semMeta(c, a)).forEach(k => {
    const jaPlanejados = dias.filter(d => pl[d].includes(k)).length;
    for (let j = jaPlanejados; j < Math.min(semMeta(c, k), dias.length); j++) {
      const viz = d => [(d + 6) % 7, (d + 1) % 7].some(v => pl[v].includes(k));
      let melhor = null, nota = Infinity;
      dias.filter(d => !pl[d].includes(k)).sort((a, b) => (a - HOJE_D + 7) % 7 - (b - HOJE_D + 7) % 7).forEach(d => { const n = pl[d].length * 10 + (viz(d) ? 4 : 0) + (!j && c === S.q && d < HOJE_D ? 25 : 0); if (n < nota) { nota = n; melhor = d; } });
      if (melhor !== null) pl[melhor].push(k); } });
  /* no cadastro, nenhum dia escolhido fica livre enquanto outro acumula atividades */
  if (c === S.q && !Object.values(base).flat().length && Object.values(pl).flat().length >= dias.length) for (const vago of dias.filter(d => !pl[d].length)) {
    const cheio = dias.slice().sort((a, b) => pl[b].length - pl[a].length)[0];
    if (pl[cheio].length < 2) break;
    const viz = k => [(vago + 6) % 7, (vago + 1) % 7].some(v => pl[v].includes(k));
    const k = pl[cheio].slice().reverse().sort((a, b) => viz(a) - viz(b))[0];
    pl[cheio] = pl[cheio].filter(x => x !== k); pl[vago].push(k);
  }
  return pl; };
const semPlano = (c = S) => { const pl = c.semana || semPadrao(c), ks = semK(c), ds = dispDe(c); const o = {}; DIAS.forEach((_, i) => { o[i] = ds.includes(i) ? (pl[i] || []).filter(k => ks.includes(k)) : []; }); return o; };
/* compromisso: os dias em que a pessoa disse que pode treinar. Fora deles, nada se planeja nem se marca */
const TODOS_D = [0, 1, 2, 3, 4, 5, 6];
const dispDe = (c = S) => Array.isArray(c.disp) && c.disp.length ? c.disp : TODOS_D;
/* o combinado de hoje fica fixo: mudar o dia de hoje na Minha semana vale a partir da próxima semana */
const combinadoHoje = () => S.compHoje?.data === DATA_CENARIO ? S.compHoje.l.filter(k => ativsK().includes(k)) : semPlano()[HOJE_D];
const fixaHoje = () => { if (S.compHoje?.data !== DATA_CENARIO) S.compHoje = { data: DATA_CENARIO, l: semPlano()[HOJE_D].slice() }; };
/* só conta treino feito no dia combinado, na atividade combinada (conta sem semana salva: segue o padrão) */
const vale = k => !S.semana || combinadoHoje().includes(k);
/* no começo da conta, antes do primeiro treino, dá para incluir o dia de hoje: quem se cadastra fora dos seus dias pode começar já */
const podeIncluirHoje = k => !calFixo() && !!S.semana && carencia() && ativsK().includes(k) && !vale(k) && !S.novos.some(n => !n.parcial);
const incluiHojeBt = k => podeIncluirHoje(k) ? `<button class="btn b2 ajusta" data-a="hojeInclui" data-v="${k}">Incluir hoje nos meus dias</button>` : "";
const foraHtml = k => podeIncluirHoje(k) ? `<p class="p2 mt">Hoje não está nos seus dias: o treino seria extra, sem mudar a meta nem o pote.</p>${incluiHojeBt(k)}` : "";
const EXTRA_CURTA = "Treino extra: entra no histórico, sem mudar a meta nem o pote.";
const FORA_TX = "Hoje não está combinado para esta atividade. O treino entra no histórico como extra, sem mudar a meta nem o pote.";
// Horários e fichas de atividades desmarcadas continuam no rascunho até salvar.
/* grava a nova ordem do dia, mantendo a posição guardada das atividades desmarcadas */
function semAplicaOrdem(c, d, antes, l) {
  const referencia = ordemDoDiaEmEdicao(c, d, antes);
  if (!c.semana) c.semana = semPlano(c);
  c.semana[d] = l;
  if (referencia) {
    let pos = 0;
    c.ordensDesmarcadas[d] = referencia.map(k => l.includes(k) ? l[pos++] : k);
  }
}
/* quem tem alarme vem primeiro, do horário mais cedo ao mais tarde; quem não tem alarme vem depois, na ordem em que estava */
function semOrdemPorAlarme(c, d) {
  const l = semPlano(c)[d].slice(), al = c.semAl?.[d] || {};
  const com = l.filter(k => al[k]).sort((a, b) => al[a].localeCompare(al[b]) || l.indexOf(a) - l.indexOf(b));
  const novo = com.concat(l.filter(k => !al[k]));
  if (novo.join() === l.join()) return false;
  semAplicaOrdem(c, d, l, novo); return true;
}
const semReordTx = (d, k, c = semCtx()) => `${ativCurto(k)} agora é o ${semPlano(c)[d].indexOf(k) + 1}º de ${DIAS_L[d]}, pelo horário da notificação`;
function ordemDoDiaEmEdicao(c, d, ativas) {
  const ordem = c.ordensDesmarcadas?.[d];
  if (!ordem) return null;
  // Rascunhos antigos guardavam uma cópia da ordem por atividade desmarcada.
  const anteriores = Array.isArray(ordem) ? ordem : Object.values(ordem).flat();
  return [...new Set([...anteriores.filter(k => semK(c).includes(k)), ...ativas])];
}
function semCamposAtivos(c, campo) {
  const plano = semPlano(c), resultado = {};
  DIAS.forEach((_, d) => {
    const dados = c[campo]?.[d] || {};
    const ativos = plano[d].filter(k => campo === "semAl" ? !!dados[k] : Object.hasOwn(dados, k));
    if (ativos.length) resultado[d] = Object.fromEntries(ativos.map(k => [k, dados[k]]));
  });
  return resultado;
}
const treinoNome = k => trDoDia(k, HOJE_D)?.nome || ativNome(k);
/* atividades de hoje que ainda faltam, na ordem do plano; as puladas hoje saem da fila */
const pendenteHoje = k => !feitoHoje(k) && ativFeitas(k) < ativMeta(k) && !(S.pulHoje || []).includes(k);
const pendenteNoDia = (k, adiante) => adiante === 0 ? pendenteHoje(k)
  : HOJE_D + adiante >= DIAS.length || !metaDaAtivCumprida(k);
const hojeFila = () => combinadoHoje().filter(pendenteHoje);
function proximoTreino(plano) {
  for (let adiante = 1; adiante <= DIAS.length; adiante++) {
    const dia = (HOJE_D + adiante) % DIAS.length;
    const k = plano[dia].find(k => pendenteNoDia(k, adiante));
    if (k) return { dia, k, proximaSemana: HOJE_D + adiante >= DIAS.length };
  }
}
const hojeK = () => hojeFila()[0] || null;
const treinoAtivo = () => S.wk ? S.wk.k || "academia" : S.run ? S.run.k || "corrida" : null;
const botaoHoje = (k, t = trDoDia(k, HOJE_D), destaque = false) => {
  const ativo = treinoAtivo();
  if (ativo && (!destaque || ativo !== k)) return "";
  const extra = !ativo && (feitoHoje(k) || !vale(k));
  const acao = ativo ? "Retomar treino" : !t ? "Escolher treino" : extra ? "Iniciar treino extra" : "Iniciar treino";
  const nome = ativo ? S.wk?.nome || S.run?.nome : t?.nome;
  const contexto = destaque ? "Hoje" : "Sua semana";
  return `${temDistanciaSimulada(k) ? `<p class="s p2 mt">${medicaoTx()}</p>` : ""}${extra ? `<p class="s p2 mt">${feitoHoje(k) ? "Já contou hoje." : "Hoje não está combinado."} Um treino extra não muda o pote.</p>` : ""}
    <button class="btn" data-a="hojeIr" data-v="${k}" aria-label="${acao} · ${esc(nome || ativNome(k))} · ${contexto}">${acao}</button>`;
};
function falaPosTreino() {
  const treino = S.ultimoTreino;
  if (!treino || treinoAtivo()) return "";
  const nome = esc(treino.nome);
  return `<div class="fala-treino">${treino.motivo ? I.info : I.certo}
    <p>${treino.motivo
      ? `Encerrado: <b>${nome}</b>. ${esc(treino.motivo)}`
      : treino.manual ? `<b>${nome}</b> anotado. Conta para a meta, e o pote fica igual porque o treino foi registrado depois.${S.pausa ? " Com a pausa ligada, a sequência fica parada." : ""}`
      : treino.extra ? `<b>${nome}</b> entrou como ${treino.parcial ? "parcial" : "extra"}.${treino.fora ? " Hoje não estava combinado para essa atividade." : ""} A meta e o pote ficam iguais.`
      : treino.teste || treino.valor === 0 || treino.metaCumprida ? `<b>${nome}</b> registrado. ${impactoDoTreino(treino.teste, treino.valor, treino.ong, treino.metaCumprida, !!treino.semAcesso)}`
      : `<b>${nome}</b> registrado. Separamos <b>${brl(treino.valor)}</b> ${ONGS[treino.ong].para}.`}</p>
  </div>`;
}
/* quem ainda não fez nenhum treino vê o que já ficou pronto e o que falta; depois do primeiro, os cartões de relance */
const novato = () => !S.contaExemplo && !historico().length;
/* Sua semana, no Início, só depois de ter o que mostrar: algum treino e uma semana de conta. Antes disso, os dias se mudam no Perfil */
const temSemana = () => !novato() && (!!S.contaExemplo || !S.cadastro || DATA_TREINO_ISO >= isoMais(S.cadastro, 7));
const comecoPassos = () => [["Objetivo definido", true], ["Semana montada", true], ["Escolha seu primeiro treino", !primeiroFalta()]];
function comecoHtml() {
  const L = comecoPassos(), n = L.filter(x => x[1]).length, ja = L.findIndex(x => !x[1]);
  return `<p class="s p2"><b>${n} de ${L.length}</b> prontos para começar</p><div class="comeco" aria-hidden="true">${L.map(x => `<i${x[1] ? ' class="f"' : ""}></i>`).join("")}</div>
    <ol class="comecol">${L.map(([t, ok], i) => `<li class="${ok ? "ok" : i === ja ? "ja" : ""}">${ok ? I.certo : I.vazio}<span>${t}<span class="sr">${ok ? ": feito" : ": falta"}</span></span></li>`).join("")}</ol>
    <button class="btn${semTreinos() ? "" : " b2"}" data-a="primeiro">Escolher treino</button>`;
}
/* anel em partes: cada parte feita aproxima o círculo de fechar */
function anelPartes(feitas, total) {
  const n = Math.max(1, Math.min(total, 12)), v = n > 1 ? 7 : 0, t = 100 / n - v, k = Math.min(n, Math.round(feitas / Math.max(1, total) * n));
  const a = (i, cl) => `<circle cx="24" cy="24" r="21" pathLength="100" stroke-dasharray="${t} ${100 - t}" stroke-dashoffset="${-(i * 100 / n + v / 2)}"${cl}/>`;
  return `<svg viewBox="0 0 48 48" aria-hidden="true">${Array.from({ length: n }, (_, i) => a(i, ` style="stroke:var(--${i < k ? "dado" : "fill"})"`)).join("")}</svg>`;
}
const anelCheio = f => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/>${f > 0 ? `<circle cx="24" cy="24" r="21" pathLength="100" stroke-dasharray="${Math.min(100, f * 100)} 100"/>` : ""}</svg>`;
function relance() {
  const n = semN(), m = metaSemAtual(), sem = S.pratoSemKcal, regs = calRegs(), comido = pratoKcal(regs.flatMap(x => x.itens)), base = calMeta(), meta = base ? base + calTreino() : 0, u = historico()[0];
  const dias = u ? Math.round((Date.parse(DATA_TREINO_ISO) - Date.parse(u.dia)) / 864e5) : 0, qd = dias <= 0 ? "Hoje" : dias === 1 ? "Ontem" : dias < 7 ? cap(DIAS_L[(new Date(u.dia + "T00:00:00Z").getUTCDay() + 6) % 7].split("-")[0]) : evolDiaTx(u.dia);
  const c = (a, v, anel, ico, b, s, rot) => `<button data-a="${a}"${v ? ` data-v="${v}"` : ""} aria-label="${rot}"><span class="an">${anel}${ico}</span><b>${b}</b><small>${s}</small></button>`;
  return `<div class="rel3" role="group" aria-label="Resumo">
    ${m ? c("relSem", "", anelPartes(n, m), I.calendario, `${n} de ${m}`, "na semana", `Semana: ${n} de ${m} treinos. Abrir as semanas`) : c("relSem", "", anelCheio(0), I.calendario, "Segunda", "a meta começa", "A meta da semana começa na segunda. Abrir as semanas")}
    ${sem ? c("ir", "calorias", anelCheio(0), I.calorias, regs.length, regs.length === 1 ? "refeição" : "refeições", `Refeições de hoje: ${regs.length}. Abrir Calorias`)
      : c("ir", "calorias", anelCheio(meta ? comido / meta : 0), I.calorias, fmtK(comido), meta ? `de ${fmtK(meta)} kcal` : "kcal hoje", `Calorias de hoje: ${fmtK(comido)}${meta ? ` de ${fmtK(meta)}` : ""}. Abrir Calorias`)}
    ${u ? c("irHist", "", anelCheio(1), ativIco(TIPO_K(u.tipo)), qd, "último treino", `Último treino: ${esc(u.nome)}, ${qd.toLowerCase()}. Abrir o histórico`) : c("irHist", "", anelCheio(0), I.treino, "0", "treinos", "Abrir o histórico")}</div>`;
}
/* tela vazia: desenho, uma frase e um próximo passo */
const vazioSvg = () => `<svg viewBox="-24 -6 158 114" aria-hidden="true">${porco(0, 0, 1, "feliz")}</svg>`;
const vazioHtml = (t, tx, bt = "") => `<div class="vaz">${vazioSvg()}<h2>${t}</h2><p>${tx}</p>${bt}</div>`;
const BT_TREINAR = '<button class="btn" data-a="ir" data-v="treino">Escolher um treino</button>';
/* conta nova: ainda não há treino, então o Início convida a escolher o primeiro */
const semTreinos = () => { trGarante(); const L = ativsK(); return !S.treinos.some(t => !t.aluno) && !treinoAtivo() && !LIVRES[hojeK()] && !(L.length && L.every(k => LIVRES[k])); };
/* a atividade em que a pessoa escolhe o primeiro treino, enquanto não tem nenhum. Corrida, caminhada e bicicleta não têm treino para escolher */
const primeiroFalta = () => { const L = ativsK().filter(k => !LIVRES[k]); return L.some(k => trsAtiv(k).length) ? null : L.find(k => k === hojeK()) || L[0] || null; };
/* quantos treinos da meta ainda cabem até domingo: só nos dias combinados que faltam, ou em qualquer dia quando não há semana salva */
function cabemSem() {
  const pl = semPlano();
  return ativsK().reduce((n, k) => { const falta = Math.max(0, ativMeta(k) - ativFeitas(k));
    const dias = DIAS.filter((_, d) => d === HOJE_D ? combinadoHoje().includes(k) && pendenteHoje(k) : d > HOJE_D && (!S.semana || pl[d].includes(k))).length;
    return n + Math.min(falta, dias); }, 0);
}
function hojeCard() {
  const fila = hojeFila(), ativo = treinoAtivo(), h = ativo || fila[0], pl = semPlano(), pul = (S.pulHoje || []).length;
  const treino = h && !ativo && trDoDia(h, HOJE_D), seguir = fila.find(k => k !== h);
  const prox = proximoTreino(pl);
  const alarmes = alarmesAtivos(S), al = alarmes && h && !ativo && alDe(HOJE_D, h);
  const alProx = alarmes && seguir && alDe(HOJE_D, seguir);
  const fezHoje = ativsK().some(feitoHoje), faltaSem = S.pausa ? 0 : metaSemAtual() - semN(), cabem = S.pausa ? 0 : cabemSem();
  return `<section class="hj" aria-labelledby="hjT"><p class="s p2 hj-topo" id="hjT"><span>Hoje · ${DIAS_L[HOJE_D]}</span>${al ? `<span class="hal">${I.sino}<span class="sr">notificação às </span>${al}</span>` : ""}</p>
    ${h ? `<div class="hl"><span class="hic">${ativIco(h)}</span><div><h2>${ativNome(h)}</h2><p class="s p2">${ativo ? `${esc(S.wk?.nome || S.run?.nome || (S.run ? cNome(h) : FICHAS[h].nome))} · ${S.run?.st === "pausado" ? "pausada" : "em andamento"}` : treino ? `${esc(treino.nome)} · ${tResumo(treino.pk, treino.l)}` : "Crie ou escolha um treino."}</p></div></div>
      ${botaoHoje(h, treino, true)}
`
    : `<div class="hl"><span class="hic">${I.certo}</span><div><h2>${fezHoje ? "Treino de hoje feito" : !pl[HOJE_D].length ? "Hoje é dia livre" : pul ? "Hoje está encerrado" : "Treinos de hoje concluídos"}</h2><p class="s p2">${prox ? `Próximo · ${DIAS_L[prox.dia]}${prox.proximaSemana ? " da próxima semana" : ""} · ${ativCurto(prox.k)}${(t => t ? ` · ${esc(t.nome)}` : "")(trDoDia(prox.k, prox.dia))}${(a => a ? ` · notificação às ${a}` : "")(alarmesAtivos(S) && alDe(prox.dia, prox.k))}` : "Monte sua semana para ver o próximo treino."}</p>${faltaSem > 0 ? `<p class="s p2">${!cabem ? "Os dias combinados desta semana já passaram." : `${cabem === 1 ? "Ainda cabe 1 treino" : `Ainda cabem ${cabem} treinos`} nesta semana. ${S.semana ? "Só contam os dias combinados." : "Treino feito em qualquer dia conta."}`}</p>` : ""}</div></div>`}
    ${(d => d ? `<div class="hj-duo">${d}</div>` : "")((ativo || !regTodas().length ? "" : !h ? `${semTreinos() ? "" : '<button class="btn b2" data-a="ir" data-v="treino">Fazer treino extra</button>'}<button class="btn b2" data-a="regFeito" aria-label="Já treinei: registrar treino feito">${I.certo}Já treinei</button>` : regPendentes().includes(h) ? `<button class="btn b2" data-a="treinei" data-v="${h}" aria-label="Já treinei essa atividade: registrar ${ativNome(h).toLowerCase()} feita hoje">${I.certo}Já treinei essa atividade</button>`
      : `<button class="btn b2" data-a="regFeito" aria-label="Já treinei: registrar treino feito">${I.certo}Já treinei</button>`)
      + (!ativo && h && seguir ? `<button class="btn b2" data-a="pular" data-v="${h}" aria-label="Pular atividade atual: ${ativNome(h).toLowerCase()}, e ir para ${ativNome(seguir).toLowerCase()}">${I.pular}Pular atividade atual</button>` : ""))}
    ${!ativo && pul ? `<div class="hj-links"><button class="lk" data-a="pularVolta">Trazer de volta ${pul === 1 ? "a atividade pulada" : "as atividades puladas"}</button></div>` : ""}</section>`;
}
/* resumo da agenda e edição de um dia por vez */
const semResumoDia = (i, c, l = semPlano(c)[i]) => l.map(k => {
  const al = alDe(i, k, c);
  return `${ativCurto(k)}${al ? ` ${al}` : ""}`;
}).join(" · ") || "Dia livre";
function limparSemana(c) {
  c.semana = semVazia();
  c.semAl = null;
  c.ordensDesmarcadas = {};
}
function lacunasSemana(c) {
  const pl = semPlano(c);
  return semK(c).map(k => [k, DIAS.filter((_, i) => pl[i].includes(k)).length, semMeta(c, k)])
    .filter(([, dias, meta]) => dias < meta);
}
const textoLacunas = lacunas => lacunas.map(([k, dias, meta]) => `${ativCurto(k)}: ${dias} ${dias === 1 ? "dia" : "dias"} para uma meta de ${meta}`).join(" · ") + ".";
/* o que se muda num dia: atividades, ordem e alarmes */
const semEdita = (i, c, l) => `<div class="esc" role="group" aria-label="Atividades de ${DIAS_L[i]}">${semK(c).map(k => `<button class="sat" data-a="semTog" data-d="${i}" data-v="${k}" aria-pressed="${l.includes(k)}">${ativIco(k)}${ativCurto(k)}</button>`).join("")}</div>
        ${l.length ? semOrdem(i, l, c) : ""}`;
function semEditor(c) {
  const pl = semPlano(c), avisos = lacunasSemana(c);
  const ds = dispDe(c);
  return `${DIAS.map((_, i) => {
    const aberto = T.semDia === i && ds.includes(i), dia = capD(i);
    if (!ds.includes(i)) return `<section class="sdia off" aria-label="${dia}, fora dos seus dias"><button class="sdh" disabled><span><strong>${dia}</strong><span class="s p2">Fora dos seus dias</span></span></button></section>`;
    const marca = i === HOJE_D ? "hoje" : "";
    return `<section class="sdia" aria-label="${dia}${marca ? `, ${marca}` : ""}">
      <button class="sdh" data-a="semDia" data-i="${i}" aria-expanded="${aberto}" aria-controls="dia-edit-${i}"><span><strong>${dia}${i === HOJE_D ? " · hoje" : ""}</strong><span class="s p2${pl[i].length ? " sics" : ""}" id="dia-resumo-${i}">${pl[i].length ? `<span class="sr">${semResumoDia(i, c, pl[i])}</span>${pl[i].map(k => `<span aria-hidden="true">${ativIco(k)}${alDe(i, k, c)}</span>`).join("")}` : "Dia livre"}</span></span>${I.seta}</button>
      <div class="sdia-edit" id="dia-edit-${i}"${aberto ? "" : " hidden"}>${aberto ? semEdita(i, c, pl[i]) : ""}</div></section>`;
  }).join("")}
    ${avisos.length ? `<p class="s p2 mt2">${I.info}${textoLacunas(avisos)}</p>` : ""}`;
}
function semanaTela() {
  const c = semRascunho(), mudo = alarmesSilenciados(c);
  return `<div class="rtopo"><button class="btn b2" data-a="semCancel">Cancelar</button><h1 tabindex="-1">Semana</h1><button class="btn" data-a="semSalva">Salvar</button></div>
    ${S.semanaAdiada && JSON.stringify(c) === JSON.stringify(semDados()) ? '<div class="nota mt">Você tem um rascunho do cadastro. <button class="lk" data-a="semRecuperaAdiada">Recuperar rascunho</button></div>' : ""}
    <h2 class="sech">Dias disponíveis</h2>${diasTravados(dispDe(c))}<p class="s p2 mt trv">${CADEADO}Travados até o mês acabar.</p>${fixoSw(c.diasFixos, "semFixo")}
    ${LOJA || S.diasFixos ? "" : '<button class="lk mt" data-a="simMes">Protótipo: simular o começo do próximo mês</button>'}
    <h2 class="sech">O que fazer em cada dia</h2>
    ${semEditor(c)}
    <p class="s mt2" role="status"><b id="sem-alarme-status">${alMotivo(c)}</b></p>${lembAviso(c)}
    ${mudo || nAl(c) ? `<button class="btn b2 mt" data-a="mudo">${mudo ? "Reativar notificações" : "Silenciar notificações por 7 dias"}</button>` : ""}
    <p class="s p2 mt">Modelo semanal: repete toda semana. Só conta o treino feito no dia combinado. Mudar hoje vale na próxima semana.</p>`;
}
/* botões dos dias disponíveis (4 + 3) */
const dispChips = (c, acao) => `<div class="dias d4" role="group" aria-label="Dias em que você pode treinar">${DIAS.map((x, d) => `<button data-a="${acao}" data-v="${d}" aria-pressed="${dispDe(c).includes(d)}" aria-label="${DIAS_L[d]}">${x}</button>`).join("")}</div>`;
/* alarme de cada treino do dia: S.semAl[dia][atividade] = "HH:MM" */
const alDe = (i, k, c = S) => ((c.semAl || {})[i] || {})[k] || "";
const nAl = c => { const pl = semPlano(c); return DIAS.reduce((t, _, i) => t + pl[i].filter(k => alDe(i, k, c)).length, 0); };
/* ordem dos treinos do dia, com setas para mover e um alarme para cada um */
const semOrdem = (i, l, c = S) => `<p class="s p2 sordt">${c === S.q ? "Ordem e notificações" : "Ordem, treinos e notificações"}</p><ol class="sord">${l.map((k, j) => {
  const al = alDe(i, k, c), temAlarme = Object.hasOwn(c.semAl?.[i] || {}, k), nm = ativCurto(k);
  return `<li class="sit"><div class="sl1"><b aria-hidden="true">${j + 1}</b>${ativIco(k)}<span class="snm">${nm}</span>
    ${l.length > 1 ? `<button class="ib" data-a="semMov" data-d="${i}" data-v="${k}" data-x="-1" ${j ? "" : "disabled"} aria-label="${j ? `Subir ${nm} para ${j}º` : `${nm} já é o primeiro`}">${I.sobe}</button><button class="ib" data-a="semMov" data-d="${i}" data-v="${k}" data-x="1" ${j < l.length - 1 ? "" : "disabled"} aria-label="${j < l.length - 1 ? `Descer ${nm} para ${j + 2}º` : `${nm} já é o último`}">${I.desce}</button>` : ""}</div>
    <div class="slr">${c === S.q ? "" : semTrSel(i, k, c)}<span class="salw">${I.sino}${c === S.q || k === "bike" ? '<span aria-hidden="true">Notificação</span>' : ""}<button class="sw" role="switch" data-a="semAl" data-d="${i}" data-v="${k}" aria-checked="${temAlarme}" aria-label="Notificação de ${nm} ${naDia(i)}"></button></span></div>${temAlarme ? `<div class="sl2"><input type="time" value="${al}" data-f="semh" data-d="${i}" data-v="${k}" aria-label="Horário da notificação de ${nm} ${naDia(i)}">${DIAS.some((_, o) => o !== i && semPlano(c)[o].includes(k)) ? `<button class="lk s" data-a="semAlTodos" data-d="${i}" data-v="${k}" aria-label="Usar este horário de ${nm} nos outros dias">Usar nos outros dias</button>` : ""}</div>` : ""}</li>`; }).join("")}</ol>`;
/* Cada modalidade pode escolher uma ficha existente, criar ou explorar. */
const semTrDados = (i, k) => `data-i="${i}" data-k="${k}"`;
const semTrTitulo = (i, k) => `Treino de ${ativCurto(k)} ${naDia(i)}`;
const semTrSel = (i, k, c) => {
  if (k === "bike") return "";
  const nome = esc(trDoDia(k, i, c)?.nome || "Escolher treino");
  return `<div class="sl3"><span aria-hidden="true">${ativIco(k)}</span>
    <button id="sem-treino-${i}-${k}" class="campo" aria-haspopup="dialog" aria-label="${semTrTitulo(i, k)}: ${nome}" data-a="semTrMenu" ${semTrDados(i, k)}><span>${nome}</span>${I.desce}</button></div>`;
};
const semTrOp = (i, k) => {
  const c = semRascunho(), treinos = semTreinosAtiv(c, k), dados = semTrDados(i, k);
  const cur = trDoDia(k, i, c, treinos);
  return `${LIVRES[k] ? "" : `<button class="op sem-op" data-a="semAtalho" data-v="criar" ${dados}>${I.mais}<span>Criar treino</span></button>
    <button class="op sem-op" data-a="semAtalho" data-v="recs" ${dados}>${I.estrela}<span>Treinos recomendados</span></button>
    <hr class="sem-separador">`}
    ${treinos.length ? treinos.map(t => `<button class="op sem-op" data-a="semEscolhe" data-v="${esc(t.id)}" ${dados}${t.id === cur?.id ? ' aria-current="true"' : ""}>
      <span class="tx">${esc(t.nome)}</span>${t.id === cur?.id ? I.certo : ""}</button>`).join("") : '<p class="s p2">Nenhum treino salvo.</p>'}
    ${FECHAR}`;
};
function semMarcaTreino(d, k, id) {
  const t = semRascunho().semTr;
  (t[d] = t[d] || {})[k] = id;
}
function semVoltaTreino(id) {
  const { d, k } = S.semEd;
  if (id) semMarcaTreino(d, k, id);
  S.semEd = null;
  S.tela = "semana";
  T.semDia = d;
  desenhar(true);
  $(`#sem-treino-${d}-${k}`)?.focus();
}
/* aviso com Desfazer: guarda o que mudou e devolve se tocar a tempo */
let desfT = 0;
function limparDesfazer(escopo) {
  if (!T.desf || (escopo && T.desfEscopo !== escopo)) return;
  clearTimeout(desfT);
  toastLugar().hidden = true;
  T.desf = T.desfEscopo = null;
}
const toastDesf = (t, volta, escopo = null, duracao = 6000) => { const el = toastLugar(); el.innerHTML = `<span>${esc(t)}</span><button data-a="desfazer">Desfazer</button>`; el.hidden = false; T.desf = volta; T.desfEscopo = escopo;
  clearTimeout(toastT); clearTimeout(desfT); desfT = setTimeout(limparDesfazer, duracao); dizer(`${t}. Desfazer disponível por alguns segundos.`); };
function acad() {
  const A = T.ac || (T.ac = { st: "lista" }), st = A.st;
  if (st === "carregando") return `<h1 tabindex="-1">Minha academia</h1><p class="sr" role="status">Carregando seu cadastro…</p><div aria-hidden="true"><div class="esq c"></div><div class="esq c"></div><div class="esq c"></div></div>`;
  if (st === "lista") return `${acTopo(0)}<h1 tabindex="-1">Minha academia</h1><p class="p2 mt">Conte aqui os aparelhos e exercícios que você viu na sua academia. Assim o app recomenda exercícios feitos para você.</p>
    ${ACAD.mem ? `<p class="erro">Este navegador não guarda suas máquinas: elas somem ao fechar o app.</p>` : ""}
    <div class="acops">${acOpcoes()}<button class="lk" data-a="acManual">Cadastrar pelo nome</button></div>
    ${ACAD.list.length ? `<h2 class="mt2">Suas máquinas (${ACAD.list.length})</h2><label class="rot" for="acq">Buscar</label><input id="acq" class="campo" data-f="acq" value="${esc(A.q || "")}" autocomplete="off">
    <div id="aclist">${acadLista()}</div>` : ""}<p class="s p2 mt2">As fotos ficam só neste aparelho.</p>`;
  if (st === "foto") return `${acTopo(1)}<h1 tabindex="-1">Foto da máquina</h1><p class="p2 mt">Fotografe o aparelho vazio, inteiro no quadro e sem pessoas ao fundo. Dê um passo para trás se precisar.</p>
    ${A.foto ? `<img class="acprev" src="${blobURL("ac:foto", A.foto)}" alt="Prévia da foto"><button class="btn" data-a="acNext">Continuar</button>${fileBtn("acfoto", "Refazer foto", "btn b2 mt")}`
      : `${fileBtn("acfoto", "Adicionar foto ou imagem", "btn mt2")}<p class="s p2 mt">No celular, abre a câmera. No computador, escolha um arquivo.</p><button class="btn b2 mt" data-a="acManual">Escolher pelo nome</button>`}`;
  if (st === "placaQ") return `${acTopo(2)}<h1 tabindex="-1">Tem uma placa?</h1><p class="p2 mt">A placa ajuda a separar máquinas parecidas, como cadeira extensora e cadeira flexora.</p>
    <div class="mt2"><button class="op" data-a="acPlaca" data-v="1"><span class="tx">Sim, vou fotografar</span>${I.seta}</button><button class="op" data-a="acPlaca" data-v="0"><span class="tx">Não tem</span>${I.seta}</button></div>`;
  if (st === "placa") return `${acTopo(2)}<h1 tabindex="-1">Foto da placa</h1><p class="p2 mt">Chegue perto para o texto ficar legível.</p>
    ${A.placa ? `<img class="acprev" src="${blobURL("ac:placa", A.placa)}" alt="Prévia da placa"><button class="btn" data-a="acAnalisar">Continuar</button>${fileBtn("acplacaf", "Refazer foto", "btn b2 mt")}`
      : `${fileBtn("acplacaf", "Fotografar a placa", "btn mt2")}<button class="btn b2 mt" data-a="acPlaca" data-v="0">Pular</button>`}`;
  if (st === "recorte") {
    if (!A.samSt) acRecortePreparar();
    const ok = A.samSt === "pronto", np = (A.pontos || []).length, rem = A.modoPonto === 0, erro = A.samSt === "erro";
    return `${acTopo(3)}<h1 tabindex="-1">${erro ? "Recorte indisponível" : "Toque na máquina"}</h1>
      <p class="p2 mt">${erro ? "Este navegador não conseguiu rodar o recorte. A análise usa a foto inteira." : "O app recorta só a máquina e ignora o resto da foto. Se faltar um pedaço, toque nele também."}</p>
      ${A.retomado && !erro ? `<p class="s mt" style="color:var(--pend)">O navegador recarregou a página para ativar a IA. Continuando de onde parou.</p>` : ""}
      <div class="acsam"><canvas id="acsamc" data-a="acSam" aria-label="Foto da máquina. Toque nela para recortar."></canvas><div class="st" id="acsamst" aria-live="polite"></div></div>
      ${ok ? `<div class="esc" role="radiogroup" aria-label="O que o toque faz">${[[1, "Somar parte"], [0, "Tirar parte"]].map(([v, l]) => `<button ${attrsRadio((v === 0) === rem)} aria-pressed="${(v === 0) === rem}" data-a="acSamModo" data-v="${v}">${l}</button>`).join("")}</div>
        <div class="duas"><button class="btn b2" data-a="acSamDes" ${np ? "" : "disabled"}>Desfazer</button><button class="btn b2" data-a="acSamRec" ${np ? "" : "disabled"}>Recomeçar</button></div>` : ""}
      ${A.mascara ? `<button class="btn mt2" data-a="acSamOk">Usar recorte</button>` : ""}
      <button class="btn ${erro ? "" : "b2"} mt" data-a="acSamPular">${erro ? "Continuar com a foto inteira" : "Pular recorte"}</button>
      ${erro ? "" : `<p class="s p2 mt">Pular usa a foto inteira.</p>`}`;
  }
  if (st === "analise") return `${acTopo(4)}<h1 tabindex="-1">Analisando</h1>
    <div class="fotos">${mini("ac:foto", A.foto, "Foto da máquina")}${mini("ac:entrada", A.entrada, "Recorte")}${mini("ac:placa", A.placa, "Foto da placa")}</div>
    ${A.retomado ? `<p class="s" style="color:var(--pend)">O navegador recarregou a página para ativar a IA. Continuando de onde parou.</p>` : ""}
    <div id="acprog"></div><p class="s p2 mt2">Tudo roda neste aparelho. Nenhuma foto sai daqui. Na primeira vez, o app baixa os programas de reconhecimento.</p>
    <button class="btn b2 mt" data-a="acCorr">Escolher pelo nome e manter a foto</button>`;
  if (st === "resultado") {
    const t0 = A.top[0], unsure = t0.conf < 0.35, cf = Math.round((A.top.find(x => x.id === A.sel) || t0).conf * 100);
    return `${acTopo(0)}<p class="p2">${unsure ? "Não tenho certeza. Parece ser:" : "Parece ser:"}</p><h1 tabindex="-1">${esc(eqNome(A.sel))}</h1>
      <p class="mt"><b>${cf}% de confiança</b>${A.semIA ? '<span class="p2"> · só pela placa</span>' : ""}</p>
      ${unsure ? `<div class="nota mt">Confiança baixa. Confira as opções abaixo ou escolha na lista.</div>` : ""}
      ${(t0.membros || []).length > 1 ? `<h2 class="mt2">Parecidos</h2><p class="s p2">A foto não separa bem estas máquinas.</p>${t0.membros.filter(id => id !== A.sel).map(id => `<button class="op" data-a="acAlt" data-v="${id}"><span class="tx">${esc(eqNome(id))}</span></button>`).join("")}` : ""}
      ${A.top.filter(x => x.id !== A.sel && !(t0.membros || []).includes(x.id)).length ? `<h2 class="mt2">Outras opções</h2>${A.top.filter(x => x.id !== A.sel && !(t0.membros || []).includes(x.id)).slice(0, 4).map(x => `<button class="op" data-a="acAlt" data-v="${x.id}"><span class="tx">${esc(eqNome(x.id))}</span><span class="s p2 n">${Math.round(x.conf * 100)}%</span></button>`).join("")}` : ""}
      ${A.placa ? `<details ${A.texto ? "" : "open"}><summary>Texto lido da placa</summary><pre class="placa">${esc(A.textoMostrar || A.texto || "Não consegui ler a placa.")}</pre>${t0.hits && t0.hits.length ? `<p class="s mt">Palavras que bateram: <b>${t0.hits.map(esc).join(", ")}</b></p>` : ""}</details>` : ""}
      <div class="mt2">${unsure ? `<button class="btn" data-a="acCorr">Escolher na lista</button><button class="btn b2 mt" data-a="acOk">É esta</button>` : `<button class="btn" data-a="acOk">É esta</button><button class="btn b2 mt" data-a="acCorr">Escolher na lista</button>`}</div>`;
  }
  if (st === "corrigir") return `${acTopo(0)}<h1 tabindex="-1">Qual é o aparelho?</h1>
    ${A.foto ? `<div class="fotos">${mini("ac:foto", A.foto, "Foto da máquina mantida")}</div>` : ""}
    ${A.aiErro ? `<div class="nota mt">${esc(A.aiErro)}</div>` : ""}
    <label class="rot" for="accq">Buscar no catálogo</label><input id="accq" class="campo" data-f="accq" value="${esc(A.cq || "")}" placeholder="Ex.: extensora, esteira" autocomplete="off">
    <div id="accat">${acCat()}</div>
    <h2 class="mt2">Não está na lista?</h2><label class="rot" for="aclivre" style="margin-top:5px">Nome do equipamento</label><input id="aclivre" class="campo" data-f="aclivre" value="${esc(A.livre || "")}" autocomplete="off"${A.livreErr ? ' aria-invalid="true" aria-describedby="aclivre-erro"' : ""}>${A.livreErr ? '<p class="erro mt" id="aclivre-erro">Digite o nome do equipamento.</p>' : ""}
    <button class="btn b2 mt" data-a="acLivre">Usar esse nome</button>`;
  if (st === "detalhe") {
    const e = EQ.porId[A.sel], ids = A.exercicios || (e ? e.exercicios : []), mus = A.musculos || (e ? e.musculos : []);
    return `${acTopo(0)}<p class="p2">${A.editId ? "Editar equipamento" : "Confira antes de salvar"}</p><h1 tabindex="-1">${esc(A.nome || "Equipamento")}</h1>
      ${A.foto || A.placa ? `<div class="fotos">${mini("ac:foto", A.foto, "Foto da máquina")}${mini("ac:placa", A.placa, "Foto da placa")}</div>` : ""}
      <label class="rot" for="acnome">Nome</label><input id="acnome" class="campo" data-f="acnome" value="${esc(A.nome || "")}" autocomplete="off">
      <p class="s p2 mt">${e ? `No catálogo: ${esc(e.nome)}` : "Fora do catálogo, com nome livre."}</p>
      <h2 class="mt2">Músculos</h2>${chips(mus)}
      <h2 class="mt2">Exercícios possíveis (${ids.length})</h2>${exChips(ids)}
      <label class="rot" for="acobs">Observações</label><textarea id="acobs" class="campo" data-f="acobs" placeholder="Ex.: banco na regulagem 4, fica no 2º andar">${esc(A.obs || "")}</textarea>
      <button class="btn mt2" data-a="acSave">Salvar na Minha academia</button>
      <button class="btn b2 mt" data-a="${A.editId ? "acItem" : "acCorr"}" data-v="${A.editId || ""}">${A.editId ? "Cancelar" : "Trocar equipamento"}</button>`;
  }
  if (st === "item") {
    const x = ACAD.list.find(i => i.id === A.id);
    if (!x) { T.ac = { st: "lista" }; return acad(); }
    const cat = eqNome(x.idEquipamento);
    return `${acTopo(0)}${!cat ? `<p class="p2">Fora do catálogo</p>` : normTxt(cat) !== normTxt(x.nome) ? `<p class="p2">${esc(cat)}</p>` : ""}<h1 tabindex="-1">${esc(x.nome)}</h1>
      ${(x.fotos || []).map((b, i) => `<img class="acprev" src="${blobURL(x.id + ":f" + i, b)}" alt="Foto da máquina">`).join("")}
      ${x.fotoPlaca ? `<img class="acprev" src="${blobURL(x.id + ":p", x.fotoPlaca)}" alt="Foto da placa">` : ""}
      <h2 class="mt2">Músculos</h2>${chips(x.musculos || [])}
      <h2 class="mt2">Exercícios possíveis (${(x.exercicios || []).length})</h2><p class="s p2">Toque num exercício para colocar num treino de academia.</p>${exBotoes(x.exercicios || [])}
      ${x.observacoes ? `<div class="card"><h3>Observações</h3><p class="mt" style="white-space:pre-wrap">${esc(x.observacoes)}</p></div>` : ""}
      ${x.textoPlaca ? `<details><summary>Texto lido da placa</summary><pre class="placa">${esc(x.textoPlaca)}</pre></details>` : ""}
      ${LOJA ? "" : `<p class="s p2 mt2">Protótipo${calFixo() ? ` · calendário em ${dataLonga(DATA_TREINO_ISO)}` : ""}</p>`}
      <div class="duas"><button class="btn b2" data-a="acEdit" data-v="${x.id}">Editar</button><button class="btn er" data-a="acDel" data-v="${x.id}">Excluir</button></div>`;
  }
  return "";
}
/* depois de desenhar: liga o recorte, a análise e o preparo do recorte em segundo plano */
function acadDepois() {
  const A = T.ac; if (S.tela !== "acad" || !A || S.q || !S.ob) return;
  acadGuardarCadastro(A);
  if (A.st === "analise") { acProgUI(); if (!A.rodando && !A.res) analisar(); }
  if (A.st === "recorte") { acRecorteDesenhar(); acRecorteStatus(); }
  if (A.foto && ["foto", "placaQ", "placa"].includes(A.st) && !A.semSam) samPreparar(A);
}

