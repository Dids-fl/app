/* ---------- impacto ---------- */
/* quem doa é a empresa Pote, no último dia do mês; os treinos só definem o valor */
const diaDoacao = (mes = MES_ISO) => dataLonga(isoMais(isoMais(mes + "-01", 32).slice(0, 7) + "-01", -1));
const QUEM_DOA = "Quem doa é a empresa Pote, no último dia de cada mês. Os treinos de quem apoia a ONG definem quanto ela recebe.";
const ongsComSaldo = (ls = lancs()) => Object.keys(ONGS).filter(k => ls.some(l => l.ong === k && l.v > 0));
const resumoPote = ks => `<p class="p2">${ks.length === 1 ? `definidos ${ONGS[ks[0]].para}` : "definidos no mês"}</p>${MES_ISO === DATA_TREINO_ISO.slice(0, 7) ? "" : `<p class="s p2">Esta semana já é do pote de ${MES_N}.</p>`}
  ${ks.length > 1 ? ks.map(k => `<p class="s">${brl(pote(k))} ${ONGS[k].para}</p>`).join("") : ""}`;
/* meses já fechados da conta própria: o valor separado continua à vista depois que o pote do mês recomeça */
const centavosPorMes = () => {
  const M = {}; S.novos.forEach(n => { const m = mesDe(n); if (n.centavos > 0 && m < MES_ISO) M[m] = (M[m] || 0) + n.centavos; });
  return M;
};
/* o que um mês definiu para cada ONG: { ong: centavos } */
const centavosDoMes = mes => S.novos.reduce((v, n) => { if (n.centavos > 0 && mesDe(n) === mes) v[n.ong] = (v[n.ong] || 0) + n.centavos; return v; }, {});
/* tudo o que os treinos da pessoa já definiram de doação, desde o começo; na conta de exemplo, outubro entra como nos detalhes do Impacto */
const poteTotal = () => (Math.round(pote() * 100) + (S.contaExemplo ? TETO() * 50 : Object.values(centavosPorMes()).reduce((a, b) => a + b, 0))) / 100;
function mesesAnteriores() {
  if (S.contaExemplo) return "";
  const L = Object.entries(centavosPorMes()).sort((a, b) => b[0].localeCompare(a[0]));
  return L.length ? `<section class="card mt2" aria-labelledby="mant"><h2 id="mant">Meses anteriores</h2><ul class="cmp mt">${L.map(([m, c]) => `<li><span class="nm"><b>${cap(MESES[+m.slice(5) - 1])}</b><small>${m.slice(0, 4)}. ${Object.keys(centavosDoMes(m)).map(k => ONGS[k]?.nome).filter(Boolean).join(" e ")}. Doação em ${diaDoacao(m)}</small></span><span class="r"><b>${brl(c / 100)}</b></span></li>`).join("")}</ul></section>` : "";
}
const potePara = () => semAcesso() ? `<div class="nota mt"><b>O pote está parado.</b> ${acessoTx()} Você continua registrando treinos e refeições, sem os recursos dos planos.<button class="btn b2 mt" data-a="reativar">Reativar o plano</button></div>` : "";
const pedeMetas = () => !S.fixo && !S.contaExemplo && dataCurta(DOMINGO) === FECHA ? `<div class="nota mt cobra"><p>${I.info}<span>${cap(MES_N)} termina neste domingo.</span></p><button class="lk" data-a="refazer">Escolher as metas de ${MES_P}</button></div>` : "";
function seuPote() {
  const ls = lancs().reverse(), ks = ongsComSaldo(ls), total = pote();
  const cert = ks.includes(S.certOng) ? S.certOng : ks.includes(S.ong) ? S.ong : ks[0];
  const cancelado = emTeste() && S.cancel, mes = emTeste() ? mesDoTeste() : MES_ISO, fecha = dataLonga(domingosDe(mes)[1]), doa = diaDoacao(mes);
  return `<section class="ptop noite" aria-labelledby="pnov"><h2 class="s p2" id="pnov" style="font-weight:var(--p-medio)">${cap(MES_N)}</h2>
      <span class="big n din">${brl(total)}</span>${resumoPote(ks)}
      <div class="meter" aria-hidden="true"><i style="width:${Math.min(100, pote() / TETO() * 100)}%"></i></div>
      <p class="s p2 mt">de até ${brl(TETO())}, o teto do seu plano</p>${semAcesso() ? potePara() : cancelado ? `<p class="s p2 mt"><b>Renovação cancelada.</b> O pote não vai encher depois do teste.</p><button class="btn b2 mt" data-a="reativar">Reativar renovação</button>` : emTeste() ? `<p class="s p2">Depois do teste, cada treino da meta separa cerca de <b class="din">${tetoPorTreino(P(), metaSem(), semsDoTeste())}</b>.${mes !== MES_ISO ? ` Seu teste acaba em ${fimTeste()}, então a doação começa em ${MES_P}.` : ""}</p>` : (v => `<p class="s p2">${v > 0 ? `O próximo treino da meta separa <b class="din">${brl(v)}</b>.` : "O teto do mês já foi atingido."}</p>`)(proxValor())}
      ${cancelado ? "" : `<ol class="passos" aria-label="Caminho do dinheiro">${(q => [total > 0 ? ["ok", I.certo, "Treinos", "", "Treinos: já somam valor"] : ["", I.vazio, "Treinos", q, `Treinos: aguardando, ${q}`], ["", I.vazio, "Soma final", diaMes(domingosDe(mes)[1]), `Soma final em ${fecha}: ainda não feita`], ["", I.vazio, "Pote doa", diaMes(isoMais(mesMais(mes + "-01", 1), -1)), `A Pote doa em ${doa}: ainda não feito`]])(emTeste() ? "depois do teste" : semAcesso() ? "ao reativar" : "no 1º treino").map(([cl, ic, t, sub, sr]) => `<li${cl ? ` class="${cl}"` : ""}>${ic}<span aria-hidden="true">${t}${sub ? `<br><small>${sub}</small>` : ""}</span><span class="sr">${sr}</span></li>`).join("")}</ol>`}</section>
    ${ls.length ? `<button class="btn b2 mt2" data-a="irHist">Ver quanto cada treino somou</button>` : emTeste() ? `<p class="s p2 mt">${TESTE_SEM_VALOR}</p>` : ""}
    <section class="card mt2" aria-labelledby="cert-titulo"><h2 id="cert-titulo">Certificado de ${MES_N}</h2>
      ${ks.length > 1 ? `<div class="esc" role="group" aria-label="ONG do certificado">${ks.map(k => `<button data-a="certOng" data-v="${k}" aria-pressed="${k === cert}">${ONGS[k].nome}</button>`).join("")}</div>` : ""}
      ${cert ? `<div class="cert noite">${MARCA}<p class="s p2 mt">${cap(MES_N)} de ${MES_ISO.slice(0, 4)}</p><p class="num din">${brl(pote(cert))}</p><p class="s">${ONGS[cert].para}</p><p class="frase">${FRASE}</p><span class="tag">Prévia</span></div>
        <button class="btn b2 mt" data-a="compartilhar" data-v="${cert}">Compartilhar</button>` : '<p class="s p2 mt">A prévia aparece depois do primeiro treino que somar valor para uma ONG.</p>'}</section>
    ${mesesAnteriores()}
    <details class="mais"><summary>Ver detalhes</summary>
      <p class="s p2 mt">Cada semana entra no mês em que termina. ${S.contaExemplo ? "Por isso há treinos do fim de outubro. " : ""}A soma ${mes === MES_ISO ? "do mês" : `de ${MES_P}`} fecha em ${fecha} e a Pote doa em ${doa}, com comprovante. O certificado final sai depois da doação.</p>
      ${S.contaExemplo ? `<h3 class="mt2">Outubro</h3><p class="mt"><b class="din">${brl(TETO() / 2)}</b> doados em 31 de outubro. <span class="est co">${I.certo}Doação feita</span></p>
      <p class="s p2 mt">Os 2 treinos do teste grátis não geraram valor, e a semana pausada não somou dinheiro.</p>` : ""}
      <h3 class="mt2">Para onde vai o dinheiro</h3><p class="mt">${QUEM_DOA} Você paga só a assinatura. Cada treino cumprido aumenta a doação da Pote para a sua ONG, até o teto do plano.</p><p class="mt"><b>O valor dos treinos não feitos fica com a empresa Pote.</b></p></details>`;
}
const brlRepasse = valor => "R$ " + valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function times() {
  const t = Object.keys(TIMES).map(k => [k, TIMES[k][0] + pote(k), TIMES[k][1]]).sort((a, b) => b[1] - a[1]);
  const repasses = REPASSES_EXEMPLO[S.ong] || [];
  const fd = 68400 + novosMes().filter(n => !n.extra).length;
  return `<section class="card mt2" aria-labelledby="trk"><h2 id="trk">Ranking de ${MES_N}</h2><p class="s p2">${QUEM_DOA}</p><p class="s p2">Pessoas, valores da comunidade e posições são exemplos. ${LOJA ? "Ainda não há doações reais." : "Não há doações reais no protótipo."}</p>
    <ol class="cmp mt">${t.map((x, i) => `<li class="${x[0] === S.ong ? "eu" : ""}"><span class="nm"><b>${i + 1}º ${ONGS[x[0]].nome}</b><small>${x[0] === S.ong ? "Seu time · " : ""}${x[2]} pessoas</small></span><span class="r"><b>${brlRepasse(x[1])}</b></span></li>`).join("")}</ol></section>
    <section class="card mt2" aria-labelledby="tdes"><h2 id="tdes">Desafio da comunidade</h2>
      <div class="lin"><span class="cx"><span class="v">${fd.toLocaleString("pt-BR")} de 100.000 treinos</span><div class="meter" aria-hidden="true"><i style="width:${fd / 1000}%"></i></div><span class="x">Meta de todo o app até ${FECHA_L}</span></span></div><p class="s p2 mt">Meta coletiva, só para acompanhar: todo treino que conta entra sozinho, não muda o pote de ninguém e não precisa de inscrição.</p></section>
    <section class="card mt2" aria-labelledby="trep"><h2 id="trep">Doações da Pote ${ONGS[S.ong].para} · exemplos</h2>
      ${repasses.length ? `<ul class="et mt">${repasses.map(r => `<li>
        <span class="${r.data ? 'est co' : 'p2'}">${r.data ? I.certo : I.relogio}</span><b>${r.mes}: ${brlRepasse(r.valor)}</b><br>
        ${r.data ? `<span class="s p2">Doado em ${diaMes(r.data)}, com comprovante</span><br><button class="lk s" data-a="comprovante" data-k="${S.ong}" data-v="${r.mes}">Ver comprovante</button>`
          : '<span class="s p2">Em processamento, ainda não confirmado</span>'}</li>`).join("")}</ul>`
        : '<p class="s p2 mt">Ainda não há doações exibidas para esta ONG.</p>'}</section>`;
}

/* ---------- perfil ---------- */
const attrsRadio = (marcado, primeiro = false) => 'role="radio" aria-checked="' + marcado + '" tabindex="' + (marcado || primeiro ? 0 : -1) + '"';
const radios = (a, ops, atual) => `<div role="radiogroup">${ops.map(([v, l, d], i) => `<button class="op" ${attrsRadio(atual === v, i === 0 && !ops.some(([id]) => id === atual))} data-a="${a}" data-v="${v}"><span class="mk">${atual === v ? I.marcado : I.vazio}</span><span class="tx">${l}${d ? `<small>${d}</small>` : ""}</span></button>`).join("")}</div>`;
const stepper = (a, k, v, min, max, rot) => `<div class="stp" style="width:9.5rem"><button data-a="${a}" data-k="${k}" data-v="-1" aria-label="Menos ${rot}" ${v <= min ? "disabled" : ""}>−</button><output aria-live="polite" aria-label="${rot}">${v}</output><button data-a="${a}" data-k="${k}" data-v="1" aria-label="Mais ${rot}" ${v >= max ? "disabled" : ""}>+</button></div>`;
/* mais de um treino por dia, em média, é difícil de manter; o app avisa sem bloquear */
const iniciante = exp => exp === "nunca" || exp === "volta";
const metaAviso = (t, exp = S.q?.exp || S.exp) => t > (iniciante(exp) ? 4 : 7) ? `<p class="s p2 mt aviso" role="note">${I.info}São ${t} treinos por semana${t > 7 ? ", mais de um por dia" : ""}. ${iniciante(exp) ? "Para quem está começando, 2 a 4 por semana costuma ser mais fácil de manter." : "Para manter por meses, 3 a 5 por semana costuma ser mais fácil."} Dá para seguir assim mesmo.</p>` : "";
const totalErr = t => t < META_MINIMA ? `Escolha pelo menos ${META_MINIMA} treinos por semana, somando todas as atividades.` : "";
/* cada atividade conta uma vez por dia: meta maior que os dias combinados não fecha */
function avisoMetaDias(m) {
  const n = dispDe().length, L = [["academia", m.g], ["corrida", m.r], ...MODS.map(x => [x.k, m.x?.[x.k] || 0])].filter(([, v]) => v > n);
  return !L.length ? "" : `<p class="nota mt mdias" role="status">${I.info}<span>${L.length > 2 ? `${L.length} atividades com mais treinos do que os seus ${n} dias` : `${L.map(([k, v]) => `${ativCurto(k)}: ${v} treinos`).join(", ")} em ${n === 1 ? "1 dia" : `${n} dias`}`}. Cada atividade conta uma vez por dia: escolha mais dias ou baixe a meta.</span></p>`;
}
function salvaMetaProx(metas) {
  const erro = totalErr(qTot(metas));
  if (erro) {
    abrir("Sua meta continua igual", `<p class="mt">${erro} Para trocar de modalidade, adicione a nova antes de reduzir a outra.</p>${FECHAR}`);
    return;
  }
  S.prox = metas;
  desenhar();
  dizer(`Alterações salvas para ${MES_P}`);
}
/* Lembretes no celular: a página monta a lista e o app do Expo agenda as notificações.
   São os próximos 28 dias do calendário real,
   no máximo 60 avisos (o iPhone guarda 64), renovados a cada abertura do app. */
const LEMB_NATIVO = !!window.poteNativo?.lembretes, LEMB_DIAS = 28, LEMB_MAX = 60;
let lembPerm = "";
window.poteLembretes = st => { if (st === lembPerm) return; lembPerm = st; if (!window.poteInativo && ["inicio", "semana", "perfil"].includes(S.tela)) desenhar(); if (dlg.open && dlg.querySelector("[data-a=tdAlarme]")) tdAbre(); };
/* dia real em que o treino foi visto como feito ou a meta como cumprida: vale para aquele dia ou até a segunda seguinte */
function lembMarcas() {
  const hoje = DATA_TREINO_ISO, v = S.lembVisto || {}, plano = [...new Set(Object.values(semPlano()).flat())];
  const marca = (antes, ks) => Object.fromEntries(ks.map(k => [k, antes?.[k] || hoje]));
  const novo = { hoje: marca(v.hoje, plano.filter(k => !pendenteHoje(k))), sem: marca(v.sem, plano.filter(metaDaAtivCumprida)), meta: metaSemAtual() && semN() >= metaSemAtual() ? v.meta || hoje : null };
  if (JSON.stringify(novo) === JSON.stringify(S.lembVisto)) return;
  S.lembVisto = novo; salvar();
}
/* cobrança: um aviso 2 dias antes do fim do teste e de cada renovação. Vale também na pausa e com os alarmes silenciados */
const AVISO_DIAS = 2, diasAte = iso => Math.round((Date.parse(iso + "T00:00:00Z") - Date.parse(DATA_TREINO_ISO + "T00:00:00Z")) / 86400000);
const fimPlanoIso = () => S.cancelAte || renovaIso();
function avisosCobranca() {
  if (!S.ob || semAcesso()) return [];
  const L = [], poe = (iso, titulo, corpo) => { const em = new Date(isoMais(iso, -AVISO_DIAS) + "T10:00:00").getTime(); if (em > Date.now()) L.push({ em, titulo, corpo }); };
  const dia = dataLonga;
  if (emTeste()) poe(fimTesteIso(), "Seu teste grátis acaba em 2 dias", S.cancel ? `Em ${dia(fimTesteIso())}. A renovação está cancelada: nada será cobrado.` : `A primeira cobrança é em ${dia(fimTesteIso())}. Para não ser cobrado, cancele antes.`);
  if (S.cancel) { if (!emTeste()) poe(fimPlanoIso(), "Seu plano termina em 2 dias", `O acesso vai até ${dia(fimPlanoIso())}. Nada será cobrado.`); return L; }
  for (let n = 0; n < 3; n++) { const iso = mesMais(renovaIso(), n); poe(iso, "Seu plano renova em 2 dias", `A próxima cobrança é em ${dia(iso)}. Dá para cancelar antes, no Perfil.`); }
  return L;
}
/* o mesmo aviso dentro do app, no Início */
function avisoCobranca() {
  if (!S.ob || semAcesso()) return "";
  const teste = emTeste(), iso = teste ? fimTesteIso() : S.cancel ? fimPlanoIso() : renovaIso(), n = diasAte(iso);
  if (n < 0 || n > AVISO_DIAS || S.cobVisto === iso) return "";
  const quando = n === 0 ? "hoje" : n === 1 ? "amanhã" : `em ${n} dias`;
  return `<div class="nota mt cobra" role="note"><p>${I.relogio}<span><b>${teste ? `Seu teste grátis acaba ${quando}` : S.cancel ? `Seu plano termina ${quando}` : `Seu plano renova ${quando}`}.</b> ${S.cancel ? "A renovação está cancelada: nada será cobrado." : `Cobrança de ${precoCobranca()} em ${dataLonga(iso)}.`}</span></p>
    <div class="duas"><button class="btn b2 pq" data-a="cobPlano">Ver plano</button><button class="btn b2 pq" data-a="cobOk" data-v="${iso}">Entendi</button></div></div>`;
}
/* o teste acabou e o plano segue: a partir daqui, o pote passa a valer. Aparece até a pessoa ver, por uma semana */
function avisoFimTeste() {
  if (!S.ob || S.contaExemplo || !S.testeAte || emTeste() || semAcesso() || S.testeVisto === S.testeAte || Date.now() - S.testeAte > 7 * 86400000) return "";
  return `<div class="nota mt cobra" role="note"><p>${I.potinho}<span><b>O teste grátis acabou.</b> Agora cada treino da meta enche o pote ${ONGS[S.ong].para}.</span></p><button class="btn b2 pq" data-a="testeVi">Entendi</button></div>`;
}
/* o celular só deixa perguntar uma vez: o app explica o motivo antes, depois do primeiro treino ou perto do fim do teste */
function pedeAvisos() {
  if (!LEMB_NATIVO || modoDemo || lembPerm !== "perguntar" || S.lembPediu || !S.ob) return "";
  if (!S.novos.length && !(emTeste() && diasAte(fimTesteIso()) <= AVISO_DIAS + 2)) return "";
  return `<div class="nota mt cobra" role="note"><p>${I.sino}<span><b>Quer que a gente avise?</b> Na hora do seu treino e 2 dias antes de qualquer cobrança.</span></p>
    <div class="duas"><button class="btn b2 pq" data-a="lembDepois">Agora não</button><button class="btn b2 pq" data-a="lembPede">Quero avisos</button></div></div>`;
}
/* widget da tela inicial: um quadro por dia, hoje e os 6 seguintes. Só o pote e o treino, nada de saúde nem de lugar */
function widgetQuadros() {
  if (!S.ob) return [];
  const agora = new Date(), pl = semPlano(), alarmes = alarmesAtivos(S), meta = metaSemAtual(), feitos = semN(), mes = DATA_TREINO_ISO.slice(0, 7);
  return DIAS.map((_, j) => {
    const base = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + j), d = (base.getDay() + 6) % 7, iso = diaReal(base);
    const outraSem = HOJE_D + j >= DIAS.length, v = iso.slice(0, 7) === mes ? pote() : 0;
    const k = S.pausa ? null : j ? pl[d].find(k => pendenteNoDia(k, j)) : hojeFila()[0], t = k && trDoDia(k, d), al = k && alarmes && alDe(d, k);
    return { em: base.getTime(), valor: brl(v), cheio: v / (TETO() || 1), dia: cap(DIAS_L[d]),
      treino: S.pausa ? "Em pausa" : k ? t?.nome || ativNome(k) : !j && ativsK().some(feitoHoje) ? "Treino feito" : "Dia livre",
      detalhe: k ? [t ? ativCurto(k) : "", al || ""].filter(Boolean).join(" · ") : "", semana: outraSem ? `0 de ${metaSem()} na semana` : meta ? `${Math.min(feitos, meta)} de ${meta} na semana` : "Começa na segunda" };
  });
}
function lembretesLista(c = S) {
  const cob = c === S ? avisosCobranca() : [];
  if (!S.ob || S.pausa) return cob;
  const agora = new Date(), pl = semPlano(c), v = S.lembVisto || {}, L = [];
  const segunda = iso => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + 7 - (d.getDay() + 6) % 7); return diaReal(d); };
  const cumprida = (desde, iso) => !!desde && iso >= desde && iso < segunda(desde);
  for (let j = 0; j < LEMB_DIAS; j++) {
    const base = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + j), d = (base.getDay() + 6) % 7, iso = diaReal(base);
    if (cumprida(v.meta, iso)) continue;
    pl[d].forEach(k => {
      const hora = alDe(d, k, c); if (!hora) return;
      const [h, m] = hora.split(":").map(Number), em = new Date(base.getFullYear(), base.getMonth(), base.getDate(), h, m).getTime();
      if (em <= agora.getTime() || c.lemb?.silencioAte > em || v.hoje?.[k] === iso || cumprida(v.sem?.[k], iso)) return;
      L.push({ em, k, titulo: `${ativNome(k)} às ${hora}`, corpo: `${trDoDia(k, d)?.nome || "Treino de hoje"}. Bora encher o pote!` });
    });
  }
  return L.sort((a, b) => a.em - b.em).slice(0, LEMB_MAX - cob.length).concat(cob).sort((a, b) => a.em - b.em);
}
const lembAviso = (c, tem = nAl(c)) => !tem ? "" : !LEMB_NATIVO ? '<p class="s p2 mt">As notificações chegam no app do celular.</p>'
  : modoDemo ? '<p class="s p2 mt">Na demonstração, as notificações não chegam.</p>'
  : lembPerm === "negado" ? `<div class="nota mt">${I.info} As notificações estão desligadas neste celular. <button class="lk" data-a="lembAjustes">Abrir ajustes</button></div>`
  : lembPerm === "perguntar" ? `<div class="nota mt">${I.info} Para receber o aviso na hora do treino, ligue as notificações. <button class="lk" data-a="lembPede">Ligar notificações</button></div>` : "";
/* próximo alarme da semana, ou por que nenhum vai tocar */
const alarmesAtivos = c => !S.pausa && !alarmesSilenciados(c) && (!metaSemAtual() || semN() < metaSemAtual());
function alMotivo(c = S) {
  if (S.pausa) return "Pausa ligada: nenhuma notificação.";
  if (alarmesSilenciados(c)) return `Notificações silenciadas até ${diaMes(c.lemb.silencioData)}.`;
  if (metaSemAtual() && semN() >= metaSemAtual()) return "Semana cumprida: as notificações voltam na segunda.";
  if (LEMB_NATIVO && !modoDemo) {
    const p = lembretesLista(c).find(x => x.k), d = p && new Date(p.em);
    if (p) return `Próxima notificação: ${diaReal(d) === diaReal() ? "hoje" : DIAS_L[(d.getDay() + 6) % 7]}, ${dataLonga(diaReal(d))}, às ${dd(d.getHours())}:${dd(d.getMinutes())} (${ativCurto(p.k).toLowerCase()}).`;
    return nAl(c) ? "Nenhuma notificação prevista nos próximos dias." : "Nenhuma notificação. Dá para pôr uma em cada treino.";
  }
  const pl = semPlano(c);
  const agora = new Date(), horaAtual = `${dd(agora.getHours())}:${dd(agora.getMinutes())}`;
  for (let j = 0; j <= DIAS.length; j++) {
    const d = (HOJE_D + j) % DIAS.length;
    const alarmes = pl[d].filter(k => pendenteNoDia(k, j))
      .map(k => ({ k, hora: alDe(d, k, c) })).filter(a => a.hora && (j > 0 || a.hora >= horaAtual));
    const primeiro = alarmes.sort((a, b) => a.hora.localeCompare(b.hora))[0];
    if (primeiro) return `Próxima notificação: ${j ? DIAS_L[d] : "hoje"}, ${dataLonga(isoMais(DATA_TREINO_ISO, j))}, às ${primeiro.hora} (${ativCurto(primeiro.k).toLowerCase()}).`;
  }
  return nAl(c) ? "Nenhuma notificação prevista nos próximos dias." : "Nenhuma notificação. Dá para pôr uma em cada treino.";
}
const PSEC = { config: "Configurações", personal: "Personal", copia: "Cópia dos dados", impacto: "Seu pote", priv: "Privacidade e dados", plano: "Plano", metas: "Meta da semana", pausa: "Pausa", tema: "Aparência", time: "ONG", conta: "Conta", saude: "Dados de saúde", calorias: "Preferências de calorias", get celular() { return CEL_NOME; } };
/* o que mora em Configurações: o Voltar destas páginas leva para lá */
const PSEC_CONF = ["conta", "saude", "tema", "pausa", "copia", "priv"];
function evolSeletor(acao, titulo, opcoes, selecionada) {
  return `<div class="abas grade" role="group" aria-label="${titulo}">${opcoes.map(([k, nome, ico]) =>
    `<button data-a="${acao}" data-v="${k}" aria-pressed="${k === selecionada}">${ico}<span>${nome}</span></button>`).join("")}</div>`;
}
const EVOL_NOME_RITMO = { corrida: "Corrida", caminhada: "Caminhada", antigo: "Sem tipo registrado" };
function evolData(h) {
  const d = h.dia || h.data;
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  // O histórico anterior ao campo ISO só tem dia e mês: vale a data mais recente que já passou.
  const [dia, mes] = d.split("/");
  const ano = +DATA_TREINO_ISO.slice(0, 4), iso = "-" + mes.padStart(2, "0") + "-" + dia.padStart(2, "0");
  return (ano + iso > DATA_TREINO_ISO && !S.contaExemplo ? ano - 1 : ano) + iso;
}
function evolSessoes(k) {
  const regioes = EVOL_F.includes(k) ? regioesPorDia() : {};
  const exemplos = new Map(sessoesCardio(k).filter(x => x.exemplo).map(x => [x.data + "|" + x.nome, x]));
  return historico().filter(h => TIPO_K(h.tipo) === k && !h.parcial).map(h => {
    const { dia } = h, ex = h.o >= 0 && h.o < 1e5 ? exemplos.get(h.data + "|" + h.nome) : null;
    const { t, m } = ex || medidasSessao(h);
    const vol = ex?.vol || volDe(h), pk = ex?.pk || h.pk || (/caminh/i.test(h.nome) ? "caminhada" : "antigo");
    if (demoHistorico() && h.o >= 0 && h.o < 1e5) {
      const d = +dia.slice(8);
      if (k === "corrida" && d % 3 === 0) return { dia, t: (34 + d % 9) * 60, m: 3600 + d % 5 * 150, pk: "caminhada", vol: 0 };
      const min = k === "academia" ? 44 : k === "funcional" ? 32 : 36;
      const v = vol || (k === "funcional" ? 1060 + d % 8 * 30 : 0);
      return { dia, t: t || (min + d % 7) * 60, m: m || 0, vol: v, vg: volRegioes(h, v, regioes), pk };
    }
    return { dia, t, m, vol, vg: volRegioes(h, vol, regioes), pk };
  }).sort((a, b) => a.dia.localeCompare(b.dia));
}
function evolMedidas(k, sess) {
  const forca = EVOL_F.includes(k), ms = cardioMedidas(k);
  const ordem = forca ? (temPro() && !["pilates", "calistenia"].includes(k) ? ["vol", "tempo"] : ["tempo"])
    : k === "bike" ? ["vel", "dist", "tempo"] : CARDIO[k].tempo ? ["tempo"] : ["ritmo", "dist", "tempo"];
  const medida = c => {
    const [, nome, val, texto, un] = ms.find(m => m[0] === c) || ["tempo", "Tempo", x => x.t / 60, v => `${fmtKg(v)} min`, "min"];
    return { k: c, nome, val, un, fmt: v => texto(v).slice(0, -(un.length + 1)) };
  };
  const medidas = ordem.map(medida).filter(m => sess.some(x => m.val(x) > 0));
  return medidas.length > 1 ? medidas.filter(m => m.k !== "tempo") : medidas;
}
function evolValor(m, sess) {
  const vs = sess.map(m.val).filter(v => v > 0);
  if (!vs.length) return null;
  const soma = vs.reduce((a, b) => a + b, 0);
  return m.k === "ritmo" || m.k === "vel" ? soma / vs.length : soma;
}
const evolTexto = (m, v) => v == null ? "Sem dados" : m.fmt(v) + (m.un ? " " + m.un : "");
const evolNome = m => m.k === "ritmo" ? "Ritmo médio" : m.k === "vel" ? "Velocidade média" : m.nome + " total";
const evolNumero = (v, tx) => `<div class="evo-n" role="status"><b>${v}</b><span>${tx}</span></div>`;
const evolDiaTx = diaMes;
const evolEixoY = m => m.nome + (m.un ? " (" + m.un + ")" : "");
function evolGraf(h, med, titulo, eixo) {
  return grafLinha(h, titulo, false, undefined, undefined, {
    ...eixo, precisao: med.un === "km" ? .01 : med.un === "km/h" ? .1 : 1,
    y: evolEixoY(med), valor: med.fmt
  });
}
const EVOL_PERIODOS = {
  diario: { nome: "Dia", eixo: "Últimos 7 dias", por: "dia", n: 7 },
  semanal: { nome: "Semana", eixo: "Últimas 4 semanas", por: "semana", n: 4 },
  mensal: { nome: "Mês", eixo: "Meses deste ano", por: "mês" },
  anual: { nome: "Ano", eixo: "Anos", por: "ano" }
};
function evolInicio(iso, periodo, passo = 0) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  if (periodo === "anual") return `${ano + passo}-01-01`;
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  if (periodo === "mensal") d.setUTCMonth(mes - 1 + passo, 1);
  else if (periodo === "semanal") d.setUTCDate(dia - (d.getUTCDay() + 6) % 7 + passo * 7);
  else d.setUTCDate(dia + passo);
  return d.toISOString().slice(0, 10);
}
function evolPeriodos(periodo, fim, inicio = fim) {
  const cfg = EVOL_PERIODOS[periodo];
  const n = periodo === "mensal" ? +fim.slice(5, 7) : cfg.n || (+fim.slice(0, 4) - +inicio.slice(0, 4) + 1);
  return Array.from({ length: n }, (_, i) => evolInicio(fim, periodo, i - n + 1));
}
function evolAbasPeriodo(acao, secao, periodo) {
  return `<div class="abas evol-periodos mt" role="group" aria-label="Intervalo dos gráficos de ${secao}">
    ${Object.entries(EVOL_PERIODOS).map(([v, cfg]) =>
      `<button data-a="${acao}" data-v="${v}" aria-pressed="${v === periodo}">${cfg.nome}</button>`).join("")}
  </div>`;
}
function evolNomeMes(d) {
  return new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "UTC" })
    .format(new Date(d + "T00:00:00Z"));
}
function evolRotPeriodo(d, periodo, curto = false) {
  /* a primeira semana começa no dia em que a conta foi criada, não na segunda anterior */
  if (periodo === "semanal" && !S.contaExemplo && S.cadastro && d < S.cadastro && evolInicio(d, "diario", 6) >= S.cadastro)
    return curto || evolInicio(d, "diario", 6) === S.cadastro ? evolDiaTx(S.cadastro) : evolDiaTx(S.cadastro) + " a " + evolDiaTx(evolInicio(d, "diario", 6));
  if (periodo === "anual") return d.slice(0, 4);
  if (periodo === "mensal") return curto
    ? String(+d.slice(5, 7))
    : evolNomeMes(d) + " " + d.slice(0, 4);
  if (periodo === "semanal" && !curto) return evolDiaTx(d) + " a " + evolDiaTx(evolInicio(d, "diario", 6));
  return evolDiaTx(d);
}
function evolPainel(sess, k, periodo) {
  const fim = periodo !== "mensal" && sess.at(-1)?.dia > DATA_TREINO_ISO ? sess.at(-1).dia : DATA_TREINO_ISO;
  const cfg = EVOL_PERIODOS[periodo], periodos = evolPeriodos(periodo, fim, sess[0]?.dia), grupos = new Map();
  const corteAnual = periodo === "anual" && fim.slice(5) !== "12-31" ? fim.slice(5) : null;
  sess.forEach(x => {
    if (periodo === "mensal" && x.dia > fim || corteAnual && x.dia.slice(5) > corteAnual) return;
    const d = evolInicio(x.dia, periodo);
    if (!grupos.has(d)) grupos.set(d, []);
    grupos.get(d).push(x);
  });
  const grupo = d => grupos.get(d) || [];
  const ms = evolMedidas(k, periodos.flatMap(grupo));
  const med = ms.find(m => m.k === T.evolMedida) || ms[0];
  if (!med) return evolGrafVazio("Sem medidas de treino neste período.");
  const rotulo = (d, curto) => evolRotPeriodo(d, periodo, curto);
  const h = periodos.map(d => ({ d, v: evolValor(med, grupo(d)) })).filter(p => p.v != null)
    .map(p => ({ ...p, tx: `${rotulo(p.d)}: ${evolTexto(med, p.v)}` }));
  const atual = h.at(-1).d;
  const media = med.k === "ritmo" ? " médio" : med.k === "vel" ? " média" : "";
  const titulo = med.nome + (media || " total") + " por " + cfg.por;
  const pos = d => (periodos.indexOf(d) + 0.5) / periodos.length;
  const eixo = { x: cfg.eixo, pos, larguraRotulo: periodo === "mensal" ? 16 : periodo === "anual" ? 34 : 46,
    marcas: periodos.map(d => ({ label: rotulo(d, true), pos: pos(d) })) };
  const detalhe = media && sess.length && calFixo() ? '<p class="s p2">Treinos ao ar livre usam distância estimada.</p>' : "";
  if (med.k === "vol") {
    const dias = periodos.map(d => { const g = grupo(d), v = REGIOES.map((_, i) => g.reduce((a, x) => a + x.vg[i], 0)); return { dia: rotulo(d), marca: rotulo(d, true), valores: v.some(x => x > 0) ? v : null }; });
    const usa = REGIOES.map((_, i) => i).filter(i => dias.some(x => x.valores?.[i] > 0));
    return evolNumero(evolTexto(med, evolValor(med, grupo(atual))), rotulo(atual)) + grafPilhas({ titulo, cfg, dias: dias.map(x => ({ ...x, valores: x.valores && usa.map(i => x.valores[i]) })),
      nomes: usa.join() === "2" ? ["Volume"] : usa.map(i => REGIOES[i][0]), cores: usa.map(i => usa.length > 1 ? `var(--evol-${REGIOES[i][1]})` : "var(--dado-f)"), unidade: "kg", eixoY: "Volume (kg)", legenda: usa.join() === "2" ? "" : "Partes do corpo", porPista: "Escalas por região", fmt: fmtKg, esq: 52 });
  }
  const cabecalho = `<h4>${titulo}</h4>${detalhe}`;
  return evolNumero(evolTexto(med, evolValor(med, grupo(atual))), rotulo(atual)) + evolCartaoGraf(evolGraf(h, med, titulo, { ...eixo, cabecalho }));
}
/* a corrida separa corrida de caminhada: o ritmo das duas não se compara */
function evolSessK(k) {
  const todos = evolSessoes(k), tipos = k === "corrida" ? Object.keys(EVOL_NOME_RITMO).filter(t => todos.some(x => x.pk === t)) : [];
  const modo = tipos.includes(T.evolRitmo) ? T.evolRitmo : tipos[0];
  return { tipos, modo, sess: modo ? todos.filter(x => x.pk === modo) : todos };
}
/* atividade do gráfico: a escolhida ou, sem escolha, a mais treinada */
function evolK() {
  const ks = ativsUsadas(); if (ks.length < 2 || ks.includes(S.cdK)) return ks.includes(S.cdK) ? S.cdK : ks[0];
  const n = {}; historico().forEach(h => { const k = TIPO_K(h.tipo); n[k] = (n[k] || 0) + 1; });
  return ks.slice().sort((a, b) => (n[b] || 0) - (n[a] || 0))[0];
}
/* exercícios com carga anotada, do mais repetido ao menos */
function exsComCarga() {
  const catalogo = Object.values(FICHAS).flatMap(f => f.exs).concat(EXS), ids = Object.keys(cargasSalvas()).map(id => catalogo.find(x => x.id === id) || daBase(id));
  return [...new Map(EXS.concat(ids).filter(x => x && histDe(x).length).map(x => [x.id, x])).values()].sort((a, b) => histDe(b).length - histDe(a).length);
}
const diaDaCarga = p => isoMais("2025-12-31", p[1]);
/* sem carga, o que evolui são as repetições ou os segundos; no aparelho que ajuda, menos kg é melhor */
const evolUn = (x, v) => x.min ? `${v} min` : x.tempo ? `${v} s` : x.so ? `${v} ${v === 1 ? "repetição" : "repetições"}` : `${kgf(v)} kg`;
const evolMelhor = (x, p, a) => p.v === a.v ? p.r > a.r : assistido(x.id) ? p.v < a.v : p.v > a.v;
/* a melhor série de cada dia, semana, mês ou ano */
function evolPontosEx(x, periodo) {
  const G = new Map();
  histDe(x).map(p => ({ dia: diaDaCarga(p), v: x.so || x.tempo ? p[3] : p[2], r: p[3] })).sort((a, b) => a.dia.localeCompare(b.dia)).forEach(p => {
    const d = evolInicio(p.dia, periodo), a = G.get(d); if (!a || evolMelhor(x, p, a)) G.set(d, { ...p, ini: d }); });
  return [...G.values()].slice(-({ diario: 7, semanal: 8, mensal: 12 }[periodo] || 99))
    .map(p => { const d = periodo === "mensal" ? cap(evolNomeMes(p.ini)) : evolRotPeriodo(p.ini, periodo); return { ...p, rot: d, d: periodo === "semanal" ? evolRotPeriodo(p.ini, periodo, true) : d, tx: `${d}: ${evolUn(x, p.v)}${x.so || x.tempo ? "" : ` × ${p.r}`}` }; });
}
/* o que o cartão mostra: um exercício ou uma medida, e em qual período. Vale para o cartão e para a janela Trocar */
function evolEscolha() {
  const k = evolK(), exs = k === "academia" ? exsComCarga() : [], x = T.evolMedida ? exs.find(q => "ex:" + q.id === T.evolMedida) : exs[0];
  let periodo = T.evolPeriodo || "semanal";
  if (x && !T.evolPeriodo && evolPontosEx(x, periodo).length < 2) periodo = "diario";
  return { k, exs, x, periodo };
}
function evolEx(x, periodo) {
  const h = evolPontosEx(x, periodo), u = h.at(-1), sel = h[S.ptG] || u, a = h[0], dif = Math.round((u.v - a.v) * 100) / 100, [a1, m1, d1] = a.ini.split("-").map(Number), [a2, m2, d2] = u.ini.split("-").map(Number);
  const dias = Math.round((Date.UTC(a2, m2 - 1, d2) - Date.UTC(a1, m1 - 1, d1)) / 864e5);
  const [n, um, uns] = { diario: [dias, "dia", "dias"], semanal: [Math.round(dias / 7), "semana", "semanas"], mensal: [(a2 - a1) * 12 + m2 - m1, "mês", "meses"], anual: [a2 - a1, "ano", "anos"] }[periodo];
  if (h.length < 2) return `${evolNumero(evolUn(x, u.v), u.rot)}<p class="p2">${histDe(x).length > 1 ? "Só há um registro neste período. Escolha outro em Trocar." : "Repita este exercício para ver o gráfico."}</p>`;
  const semKg = x.so || x.tempo, eixo = semKg ? x.tempo ? "Tempo" : "Repetições" : assistido(x.id) ? "Ajuda" : "Carga";
  const tx = sel !== u ? `${sel.rot}${semKg ? "" : ` · ${sel.r} ${sel.r === 1 ? "repetição" : "repetições"}`}` : `${dif ? `${dif > 0 ? "+" : "−"}${evolUn(x, Math.abs(dif))}` : semKg ? "Mesma marca" : "Mesma carga"} em ${n} ${n === 1 ? um : uns}`;
  return `${evolNumero(evolUn(x, sel.v), tx)}${grafLinha(h, `${eixo} por ${EVOL_PERIODOS[periodo].por}, em ${semKg ? x.tempo ? "segundos" : "repetições" : "kg"}`, assistido(x.id))}`;
}
/* os exercícios com carga, um por movimento: o que está na tela ou o mais repetido */
const mesmoMov = (a, b) => { const f = famDe(a.id)?.f; return a.id === b.id || !!f && famDe(b.id)?.f === f; };
const exsPorMov = (exs, x) => { const l = x ? [x].concat(exs) : exs; return exs.filter((q, i) => { const r = l.find(z => mesmoMov(z, q)); return r.id === q.id && exs.findIndex(z => z.id === q.id) === i; }); };
/* peso corporal: um valor por dia. O peso é um só no app: anotar aqui também refaz a meta de calorias */
const pesoAtual = () => S.pesos?.at(-1)?.[1] || S.corpo?.peso || S.cal?.perfil?.peso || 0;
function pesoAnota(kg) {
  const hoje = diaDoApp(), l = (S.pesos || []).filter(([d]) => d !== hoje); l.push([hoje, kg]); S.pesos = l.slice(-400);
  if (S.corpo) S.corpo.peso = kg; if (S.cal?.perfil) S.cal.perfil.peso = kg;
}
function pesoCard() {
  const kg = pesoAtual(), l = S.pesos || [], h = l.slice(-12).map(([d, v]) => ({ d: evolRotPeriodo(d, "diario", true), rot: evolRotPeriodo(d, "diario"), v, tx: `${evolRotPeriodo(d, "diario")}: ${kgf(v)} kg` }));
  const sel = h[T.ptPeso] || h.at(-1), dif = l.length > 1 ? Math.round((l.at(-1)[1] - l[0][1]) * 10) / 10 : 0, alvo = S.cal?.perfil?.alvo;
  const tx = sel && sel !== h.at(-1) ? sel.rot : l.length > 1 ? `${dif ? `${dif > 0 ? "+" : "−"}${kgf(Math.abs(dif))} kg` : "Mesmo peso"} desde ${evolRotPeriodo(l[0][0], "diario")}` : "";
  return `<section class="card evol-perfil evo" aria-label="Seu peso"><div class="cabx"><h2>Seu peso</h2><button class="lk" data-a="pesoAbre">${kg ? "Atualizar" : "Anotar"}</button></div>
    ${kg ? `${evolNumero(`${kgf(sel ? sel.v : kg)} kg`, tx)}${alvo ? `<p class="p2">Meta: ${kgf(alvo)} kg</p>` : ""}${h.length > 1 ? grafLinha(h, "Seu peso, em kg", false, "ptPeso", T.ptPeso) : '<p class="s p2 mt">Atualize de vez em quando para ver o gráfico.</p>'}` : '<p class="p2">Anote para acompanhar a mudança.</p>'}</section>`;
}
function evolCard() {
  const { k, exs, x, periodo } = evolEscolha(); if (!k) return "";
  const { modo, sess } = evolSessK(k), vs = x ? exs.filter(q => mesmoMov(q, x)) : [];
  return `<section class="card evol-perfil evo" aria-label="Sua evolução"><div class="cabx"><h2>Sua evolução</h2><button class="lk" data-a="evolTroca" aria-label="Trocar o que aparece no gráfico">Trocar</button></div>
    <p class="p2">${x ? esc(vs.length > 1 ? famDe(x.id).f.nome : x.nome) : modo && modo !== "antigo" ? EVOL_NOME_RITMO[modo] : ativNome(k)}</p>${vs.length > 1 ? varAbas("evolMedida", vs, x, "", "ex:") : ""}${x ? evolEx(x, periodo) : evolPainel(sess, k, periodo)}</section>`;
}
const TROCA_T = "O que você quer ver?";
function trocaHtml() {
  const { k, exs, x, periodo } = evolEscolha(), ks = ativsUsadas(), { tipos, modo, sess } = evolSessK(k), ms = evolMedidas(k, sess);
  const ops = ms.map(m => [m.k, evolNome(m)]).concat(exsPorMov(exs, x).map(q => ["ex:" + esc(q.id), esc(exs.filter(z => mesmoMov(z, q)).length > 1 ? famDe(q.id).f.nome : q.nome)])), sel = x ? "ex:" + esc(x.id) : (ms.find(m => m.k === T.evolMedida) || ms[0])?.k;
  return `${ks.length > 1 ? evolSeletor("cdK", "Atividade", ks.map(q => [q, ativNome(q), ativIco(q)]), k) : ""}
    ${tipos.length > 1 ? `<div class="abas" role="group" aria-label="Tipo de corrida ou caminhada">${tipos.map(t => `<button data-a="evolRitmo" data-v="${t}" aria-pressed="${t === modo}">${EVOL_NOME_RITMO[t]}</button>`).join("")}</div>` : ""}
    ${ops.length > 1 ? `<div class="trlista">${radios("evolMedida", ops, sel)}</div>` : ""}
    <h3>Período</h3>${evolAbasPeriodo("evolVisao", "treino", periodo)}<button class="btn" data-a="fechar">Pronto</button>`;
}
/* a janela Trocar continua aberta e se atualiza a cada escolha */
function trocaPoe(a, v) {
  if (!dlg.open || !T.troca) return;
  const y = $(".trlista", dlg)?.scrollTop || 0; dlgPoe(TROCA_T, trocaHtml());
  const l = $(".trlista", dlg); if (l) l.scrollTop = a === "cdK" ? 0 : y;
  $$(`[data-a="${a}"]`, dlg).find(b => b.dataset.v === v)?.focus({ preventScroll: true });
}
const EVOL_MACROS = [["Proteínas", "prot"], ["Carboidratos", "carbo"], ["Gorduras", "gord"]];
function evolValoresAlim(data, modo) {
  const regs = calRegs(data), itens = regs.flatMap(r => r.itens);
  if (!itens.length) return null;
  if (modo === "calorias") {
    const conhecidos = regs.flatMap(r => r.itens.filter(x => r.origem !== "descricao" || x.kcal0 > 0));
    return conhecidos.length ? [pratoKcal(conhecidos)] : null;
  }
  const [c, p, g] = calMacros(itens);
  return regs.some(r => r.origem !== "descricao") || c || p || g ? [p, c, g] : null;
}
function evolPeriodosAlim(periodo, modo) {
  const hoje = diaLocal(), demo = demoComidaDe(hoje);
  const datas = Object.keys(calDados().dias).filter(d => d <= hoje).sort();
  const inicio = demo && (!datas.length || demo < datas[0]) ? demo : datas[0];
  const periodos = evolPeriodos(periodo, hoje, inicio), grupos = new Map();
  const dias = new Set(datas.filter(d => d >= periodos[0]));
  if (demo) {
    for (let d = demo > periodos[0] ? demo : periodos[0]; d <= hoje; d = evolInicio(d, "diario", 1)) dias.add(d);
  }
  dias.forEach(d => {
    if (periodo === "anual" && d.slice(5) > hoje.slice(5)) return;
    const valores = evolValoresAlim(d, modo);
    if (!valores) return;
    const chave = evolInicio(d, periodo);
    const g = grupos.get(chave) || { soma: valores.map(() => 0), dias: 0 };
    valores.forEach((v, i) => { g.soma[i] += v; });
    g.dias++;
    grupos.set(chave, g);
  });
  return periodos.map(d => {
    const g = grupos.get(d);
    return { dia: evolRotPeriodo(d, periodo), marca: evolRotPeriodo(d, periodo, true),
      valores: g ? g.soma.map(v => v / g.dias) : null };
  });
}
function evolAlimentacao(modo, periodo) {
  if (S.pratoSemKcal) return evolGrafVazio("Os dados nutricionais estão escondidos nas Preferências de calorias.");
  const cfg = EVOL_PERIODOS[periodo], dias = evolPeriodosAlim(periodo, modo), macros = modo === "macros";
  const titulo = (macros ? "Macros" : "Calorias") + " por " + cfg.por;
  if (!dias.some(d => d.valores)) return evolGrafVazio("Ainda sem dados nutricionais neste período.", titulo);
  return grafPilhas({ titulo, cfg, dias, nomes: macros ? EVOL_MACROS.map(([nome]) => nome) : ["Calorias"],
    cores: macros ? EVOL_MACROS.map(([, k]) => `var(--cal-${k})`) : ["var(--cal-kcal)"], lisa: true, unidade: macros ? "g" : "kcal",
    eixoY: macros ? "Macros (g)" : "Calorias (kcal)", legenda: macros ? "Macronutrientes" : "", porPista: "Escalas por nutriente", fmt: fmtK, esq: 39, separa: macros });
}
/* macros: sempre uma pista por nutriente. As outras séries empilham, e só se separam quando as diferenças são pequenas */
function grafPilhas({ titulo, cfg, dias, nomes, cores, unidade, eixoY, legenda: rotLegenda, porPista, fmt, esq, separa, lisa }) {
  const macros = nomes.length > 1, n = nomes.length;
  const passo = (309 - esq) / dias.length, largura = Math.min(40, passo * 0.73);
  const preenchidos = dias.filter(d => d.valores);
  const total = v => v.reduce((a, b) => a + b, 0);
  const escala = escalaDoGrafico(preenchidos.map(d => total(d.valores)), 1, true);
  const escalasMacro = macros ? nomes.map((_, i) => escalaDoGrafico(preenchidos.map(d => d.valores[i]), 1, true)).map(e => ({ ...e, hi: Math.ceil(e.hi) })) : [];
  const pistas = macros && (separa || escalasMacro.some(e => e.ampliada));
  const ampliada = macros ? pistas : escala.ampliada;
  const max = macros ? Math.max(1, ...preenchidos.map(d => total(d.valores))) : escala.hi;
  const X = i => esq + 4 + (i + .5) * passo;
  const altPista = n === 2 ? 42 : 24, baseBarra = j => pistas ? n === 2 ? 76 + j * 60 : 56 + j * 40 : 138;
  const Y = (v, j) => {
    const { lo, hi } = pistas ? escalasMacro[j] : escala;
    return baseBarra(j) - (v - lo) / (hi - lo) * (pistas ? altPista : 103);
  };
  const series = pistas ? nomes.map((_, j) => j) : [0];
  const barras = dias.map(({ dia, valores }, i) => {
    if (!valores) return "";
    const x = X(i) - largura / 2;
    let y = 138;
    const segmento = (topo, altura, j) => `<rect class="evol-alim-segmento" x="${x}" y="${topo}" width="${largura}" height="${altura}" fill="${cores[j]}"${lisa ? "" : ' stroke="var(--dado-c)" stroke-width=".8"'}/>`;
    const marcas = ampliada ? series.map(j => {
      const topo = Y(valores[j], j);
      return segmento(topo, baseBarra(j) - topo, j);
    }).join("") : valores.map((v, j) => {
      if (!v) return "";
      const h = v / max * 103;
      y -= h;
      return segmento(y, h, j);
    }).join("");
    const rotulo = valores.map((v, j) => `${nomes[j]} ${fmt(v)} ${unidade}`).join(", ");
    return `<g role="img" aria-label="${dia}: ${rotulo}">${marcas}</g>`;
  }).join("");
  const linhaG = y => linhaGradeGraf(esq, 314, y);
  const grade = (v, y, cor) => `${linhaG(y)}
    <text x="${esq - 4}" y="${y + 3}" text-anchor="end"${cor ? ` style="fill:${cor}"` : ""}>${fmt(v)}</text>`;
  const grades = pistas ? escalasMacro.map(({ lo, hi }, j) => grade(hi, Y(hi, j), "var(--txt2)") + linhaG(Y((lo + hi) / 2, j)) + grade(lo, Y(lo, j), "var(--txt2)")).join("")
    : (() => {
      const lo = ampliada ? escala.lo : 0, meio = (lo + max) / 2;
      const centro = fmt(meio) === fmt(lo) || fmt(meio) === fmt(max) ? linhaG(86.5) : grade(meio, 86.5);
      return grade(max, 35) + centro + grade(lo, 138);
    })();
  const baseEixoX = baseBarra(pistas ? n - 1 : 0);
  const eixoVertical = pistas
    ? escalasMacro.map(({ hi, lo }, j) => verticalGradeGraf(esq, Y(hi, j), Y(lo, j))).join("")
    : verticalGradeGraf(esq, 35, baseEixoX);
  const datas = dias.map(({ marca }, i) =>
    `${marcaEixoGraf(X(i), baseEixoX)}<text x="${X(i)}" y="158" text-anchor="middle">${marca}</text>`).join("");
  const legenda = rotLegenda ? `<ul class="evol-legenda${lisa ? " lisa" : ""} s" aria-label="${rotLegenda}">
    ${nomes.map((nome, i) => `<li><i aria-hidden="true" style="background:${cores[i]}"></i>${nome}</li>`).join("")}</ul>` : "";
  const cabecalho = `<h4>${titulo}</h4>
    ${legenda}
    <p class="s evol-eixo-y">${eixoY}${ampliada ? evolMarcaEscala(pistas ? porPista : "Escala ampliada") : ""}</p>`;
  return evolCartaoGraf(`${cabecalho}
    <svg class="gl evol-graf" viewBox="0 0 326 168" preserveAspectRatio="none" role="group" aria-label="${titulo}, ${cfg.eixo.toLowerCase()}">
      ${grades}${eixoVertical}
      ${barras}${datas}
    </svg>
    <p class="s evol-eixo-x">${cfg.eixo}</p>`);
}
/* Progresso > Alimentação */
function comidaEvol() {
  const modo = T.evolAlim === "macros" ? "macros" : "calorias", periodo = T.evolAlimPeriodo || "diario";
  return `<section class="evol-perfil evol-ali" aria-label="Alimentação"><div>
      ${evolSeletor("evolAlim", "Gráfico de alimentação", [["calorias", "Calorias", I.calorias], ["macros", "Macros", I.progresso]], modo)}
      ${evolAlimentacao(modo, periodo)}
      ${S.pratoSemKcal ? "" : evolAbasPeriodo("evolAlimVisao", "alimentação", periodo)}</div></section>`;
}
const POTE_SITE = "https://dids-fl.github.io/app/prototipo-pote-em-movimento/";   // trocar pela página das lojas no lançamento
function perfil() {
  const p = P(), tr = S.troca && PLANOS[S.troca.plano];
  const temaL = { sistema: "Igual ao celular", claro: "Claro", escuro: "Escuro" }[S.tema];
  const lin = (k, ico, v, nome = PSEC[k]) => linha("psAbre", k, ico, nome, v);
  const sec = {
    impacto: () => `${sub("impacto", [["pote", "Seu pote"], ["times", "Times"], ["liga", "Liga"]])}${S.sub.impacto === "times" ? times() : S.sub.impacto === "liga" ? liga() : seuPote()}`,
    conta: () => contaLe() ? `<div class="card mt"><p class="p2">Você entrou com</p><p><b>${esc(contaLe().email)}</b></p></div><p class="p2 mt">Seus treinos ficam neste aparelho. Para levá-los a outro celular, ligue a cópia dos dados.</p><button class="btn b2 mt" data-a="contaSai">Sair da conta</button>` : `<p class="p2 mt">Crie uma conta para abrir o Pote em outro celular.</p>${contaMetodos("Criar conta com")}`,
    personal: personalAjuste, copia: copiaTela,
    priv: () => `<div class="card menu"><button data-a="doc" data-v="priv">Política de privacidade${I.seta}</button><button data-a="doc" data-v="termos">Termos de uso${I.seta}</button><button data-a="exportar">Exportar meus dados${I.seta}</button></div>
  <p class="s p2 mt">Seus dados ficam neste aparelho${nuvemLe()?.codigo ? " e, criptografados, na nuvem" : ""}. ${EMPRESA.email ? `Contato de privacidade: ${esc(EMPRESA.email)}` : "Contato de privacidade: a definir antes do lançamento."}</p>`,
    plano: () => `${semAcesso() ? `<h2>Sem plano</h2><p class="mt">O ${p.nome} acabou em ${renova()}. Nada é cobrado.</p>` : `<h2>${p.nome}</h2><p class="mt">${precoPlano(p)}</p><p>A Pote doa até ${brl(p.pote).replace(",00", "")} por mês</p>`}
    <p class="s p2 mt">${semAcesso() ? "Você continua registrando treinos e refeições, sem os recursos dos planos." : S.cancel ? `<b>Renovação cancelada.</b> ${emTeste() ? `Seu teste grátis continua ativo até ${fimTeste()}.` : acessoTx()}` : emTeste() ? `Teste grátis até ${fimTeste()}. A primeira cobrança, de ${precoCobranca()}, é nesse dia. Os treinos já contam para a meta.` : tr ? `O ${p.nome} continua ativo até ${renova()}.` : `Renova em ${renova()}.`}</p>
    ${avisoTrocaAgendada()}
    <div class="acbot mt2">${S.cancel ? `<button class="btn b2 pq" data-a="reativar">${semAcesso() ? "Reativar o plano" : "Reativar renovação"}</button>` : `<button class="btn b2 pq" data-a="planos">Trocar de plano</button><button class="btn b2 pq" data-a="cancelar">Cancelar renovação</button>`}</div>`,
    config: () => `<div class="lis">${linha("nomeAbre", "", I.perfil, "Seu nome", esc([S.nome, S.sobrenome].filter(Boolean).join(" ") || "Adicionar"))}${semContas() ? "" : lin("conta", IC_CHAVE, contaLe() ? "" : "Entrar")}${lin("saude", IC_SAUDE, S.saude ? "Guardados" : "Nenhum")}${lin("tema", IC_LUA, temaL)}${lin("pausa", IC_PAUSA, S.pausa ? "Ligada" : "", "Pausar o compromisso")}</div>
    <div class="lis">${lin("copia", IC_NUVEM, nuvemLe()?.codigo ? "Na nuvem" : "Fazer")}${lin("priv", IC_CADEADO, "")}${LOJA ? "" : linha("sobre", "", I.info, "Sobre esta versão")}</div>
    <div class="exc"><p class="s p2" id="exctx" role="status">Não dá para desfazer. Se você assina, a cobrança continua até você cancelar na loja.</p>
    <button class="btn er segura longo" data-a="excluir" data-ok="excluiOk" data-ms="1800"><i aria-hidden="true"></i><span>${IC_LIXO}Segure para excluir conta e dados</span></button></div>`,
    metas: () => `${avisoMetaDias(S.prox)}<div class="lis">${linha("semOpen", "", I.calendario, "Minha semana", (n => `${n} ${n === 1 ? "dia" : "dias"}`)(DIAS.filter((_, i) => semPlano()[i].length).length))}</div><h2 class="sech">${cap(MES_N)}, por semana</h2>${carencia() ? "" : `<ul class="lmetas lm-n">${ATIV_KS().filter(k => ativMetaPadrao(k) > 0).map(k => `<li class="cfg"><span class="ml">${ativIco(k)}${ativNome(k)}</span><b>${ativMetaPadrao(k)}</b></li>`).join("")}</ul>`}<p class="s p2 mt">${carencia() ? `Você começou em ${dataLonga(S.cadastro)}: até ${dataLonga(isoMais(S.cadastro, 7))}, dá para corrigir as metas de ${MES_N}.` : "As metas não mudam no meio do mês."}</p>
    ${carencia() ? `<div class="lmetas mt"><div class="cfg"><span class="ml">${I.treino}Academia</span>${stepper("metaAtual", "g", metasAtuais().g, 0, 6, `treinos de academia em ${MES_N}`)}</div>
    <div class="cfg"><span class="ml">${TENIS}Corrida / caminhada</span>${stepper("metaAtual", "r", metasAtuais().r, 0, 6, `corridas ou caminhadas em ${MES_N}`)}</div>
    ${MODS.map(m => `<div class="cfg"><span class="ml">${ic(m.d)}${m.n}</span>${stepper("metaAtual", m.k, S.mods?.[m.k] || 0, 0, 6, `${m.n} em ${MES_N}`)}</div>`).join("")}</div>` : ""}
    <div class="cfg mt"><span>Repetir as mesmas metas todo mês</span><button class="sw" role="switch" aria-checked="${S.fixo}" data-a="fixo" aria-label="Repetir as mesmas metas todo mês" aria-describedby="fixo-tx"></button></div>
    <p class="s p2" id="fixo-tx">${S.fixo ? proxIgual() ? `Ligado: em ${MES_P}, as metas de ${MES_N} continuam iguais.` : `Ligado: em ${MES_D}, as metas de ${MES_P} continuam iguais.` : `Desligado: no fim de ${MES_N}, o app pede para você escolher as metas de ${MES_P}. Se você não escolher, ficam as que já estão salvas.`}</p>
    <button class="lk" data-a="refazer">Montar um novo plano</button>`,
    pausa: () => `<p class="mt">${S.pausa ? `<b>Ligada${S.pausa === "aberta" ? " até você voltar" : " nesta semana"}.</b>` : "Doença, lesão ou viagem: pause sem precisar explicar o motivo."}</p>
    <button class="btn b2 mt" data-a="${S.pausa ? "retomar" : "pausar"}">${S.pausa ? "Retomar o compromisso" : "Pausar o compromisso"}</button>`,
    tema: () => `${radios("tema", [["sistema", "Igual ao celular"], ["claro", "Claro"], ["escuro", "Escuro"]], S.tema)}`,
    calorias: () => calPreferencias(),
    celular: celularTela,
    time: () => `<p class="mt"><b>${ONGS[S.ong].nome}</b> · ${ONGS[S.ong].causa}</p><button class="btn b2 mt2" data-a="trocaOng">Trocar de ONG</button>`,
    saude: () => `${S.saude ? `<h2 class="sech">Suas limitações</h2><div class="rbt mt" role="group" aria-label="Suas limitações">${S.saude.lim.map(l => `<button class="pill" data-a="saudeTira" data-v="${l}" aria-label="Tirar limitação: ${l}">${cap(l)}${I.tirar}</button>`).join("")}</div>` : ""}<p class="mt">${S.saude ? `Autorizado em ${dataLonga(S.saude.em.split("/").reverse().join("-"))}. Antes de cada treino, você revisa os exercícios.` : "Nenhum dado guardado. Ao registrar uma limitação, você pode revisar o treino e escolher o que incluir em cada treino."}</p>
    ${["joelho", "ombro", "lombar"].some(l => !S.saude?.lim.includes(l)) ? `<h3 class="mt2">Adicionar limitação</h3><p class="s p2">Ao tocar, a limitação fica guardada só neste aparelho e você revisa os exercícios antes de cada treino.</p>
    <div class="rbt mt" role="group" aria-label="Adicionar limitação">${[["joelho", "Joelho"], ["ombro", "Ombro"], ["lombar", "Lombar"]].filter(([k]) => !S.saude?.lim.includes(k)).map(([k, l]) => `<button class="pill" data-a="saudeAdd" data-v="${k}">${I.mais}${l}</button>`).join("")}</div>` : ""}
    ${S.saude ? `<button class="btn b2 mt2" data-a="saudeDel">Apagar dados de saúde</button>` : ""}`
  };
  if (T.ps === "personal" && T.aluno) return alunoTela();
  if (T.ps && sec[T.ps]) return `<div class="qtopo"><button data-a="psVolta" aria-label="Voltar ${PSEC_CONF.includes(T.ps) ? "às Configurações" : T.ps === "impacto" && S.psDe === "inicio" ? "ao Início" : "ao Perfil"}">${I.voltar}</button></div><h1 tabindex="-1">${PSEC[T.ps]}</h1><div class="psec">${sec[T.ps]()}</div>`;
  /* a pessoa no topo; os números só aparecem depois do primeiro treino. O que se mexe pouco fica na engrenagem */
  const nMeta = metaSem(), kc = calMeta(), n = historico().length, total = poteTotal(), sq = seq();
  const situacao = semAcesso() ? `Plano encerrado em ${renova()}` : S.cancel ? `${p.nome} até ${emTeste() ? fimTeste() : renova()}, sem renovar` : tr ? `Troca para ${tr.nome} agendada` : emTeste() ? `Teste grátis até ${fimTeste()}` : `Plano ${p.nome}`;
  const num = (v, l, cls = "") => `<div${cls}><b>${v}</b><span>${l}</span></div>`;
  return `<div class="pes"><span class="av" aria-hidden="true">${MARCA}</span><div><h1 tabindex="-1">${esc(S.nome || "") || "Perfil"}</h1><p class="p2">${situacao}</p></div><button class="eng" data-a="psAbre" data-v="config" aria-label="Configurações">${IC_ENG}</button></div>
  ${n ? `<div class="nums">${total > 0 ? num(total < 1 ? brl(total) : `R$ ${fmtKg(Math.floor(total))}`, total >= 2 ? "gerados" : "gerado", ' class="din"') : ""}${num(fmtKg(n), n === 1 ? "treino" : "treinos")}${num(sq, sq === 1 ? "semana" : "semanas")}</div>` : ""}
  ${progressoResumo()}
  <div class="lis">${S.pausa ? lin("pausa", IC_PAUSA, "Ligada") : ""}${lin("metas", I.meta, `${nMeta} ${nMeta === 1 ? "treino" : "treinos"}`)}${lin("impacto", I.potinho, brl(pote()), "Seu pote")}${lin("time", IC_ONG, ONGS[S.ong].nome)}${lin("plano", IC_PLANO, semAcesso() ? "Encerrado" : p.nome)}${lin("personal", I.pessoas, personalCurto())}${lin("calorias", I.calorias, kc ? `${fmtK(kc)} kcal` : "Definir", "Meta de calorias")}${temCel() ? lin("celular", IC_CELREL, S.cel ? "Conectado" : "Conectar") : ""}</div>`;
}
const IC_ENG = ic('<circle cx="12" cy="12" r="3"/><path d="M10.3 3h3.4l.5 2.600 1.900 1.100 2.500-.900 1.700 2.900-2 1.750v2.100l2 1.750-1.700 2.900-2.500-.900-1.900 1.100-.500 2.600h-3.400l-.500-2.600-1.900-1.100-2.500.900-1.700-2.900 2-1.750v-2.100l-2-1.750 1.700-2.900 2.500.900 1.900-1.100z"/>');
const IC_LUA = ic('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>'), IC_CADEADO = ic('<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>');
const IC_CHAVE = ic('<circle cx="8" cy="15.500" r="4.500"/><path d="M11.200 12.300 20 3.500M16 7.500l3 3"/>'), IC_SAUDE = ic('<path d="M3 12h4l2.500-6 4.500 12 2.500-6H21"/>'), IC_NUVEM = ic('<path d="M7 18.500a4.500 4.500 0 0 1-.500-9A6 6 0 0 1 18 8.500a5 5 0 0 1-.500 10z"/>');
const IC_PLANO = ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>');
const IC_ONG = ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>');
const IC_PAUSA = ic('<circle cx="12" cy="12" r="9"/><path d="M10 9v6m4-6v6"/>');

