/* ---------- progresso ---------- */
const semTx = ([d, n, m, k]) => n === null ? `Semana até ${diaMes(d)}: sem dados. Você ainda não usava o app.` : k === "pausa" ? `Semana até ${diaMes(d)}: pausada${S.contaExemplo ? " (viagem)" : ""}. A sequência ficou guardada.`
  : `Semana até ${diaMes(d)}${k === "atual" ? (S.pausa ? " (em pausa)" : " (em andamento)") : ""}: ${m ? `${n} de ${m} ${m === 1 ? "treino" : "treinos"}${k === "atual" ? " da meta" : ""}` : "sem meta nesta semana"}${k === "teste" ? ", no teste grátis" : ""}${k === "prot" ? (P().prot || !S.contaExemplo ? ". A proteção de sequência cobriu esta semana." : ". Meta não cumprida.") : ""}`;
function semDetalhe(q) {
  const [d, n, , estado] = q;
  if (n === null || estado === "pausa") return `<p class="s p2">${semTx(q)}</p>`;
  const [mg, mr, fg, fr] = divisao(d);
  const linhas = estado === "atual"
    ? ATIV_KS().map(k => {
      const tipo = k === "academia" ? "gym" : k === "corrida" ? "run" : k;
      return [k, ativMeta(k), feitosSem(tipo), ativFeitas(k)];
    }).filter(([, meta, feitos]) => meta > 0 || feitos > 0)
    : [["academia", mg, fg], ["corrida", mr, fr]].filter(l => S.contaExemplo || l[1] || l[2]).concat(Object.entries((S.contaExemplo ? DIVISAO_MODS[d] : histSem(d)?.k) || {}).filter(([k]) => k !== "academia" && k !== "corrida").map(([k, [m, f]]) => [k, m, f]));
  return `<p class="s p2">${semTx(q).replace(/\.$/, "")}.</p>${linhas.length ? `<table aria-label="Treinos por modalidade até ${diaMes(d)}"><thead><tr><th>Atividade</th><th>Feitos</th><th>Faltam</th></tr></thead>
    <tbody>${linhas.map(([k, meta, feitos, contam = feitos]) => `<tr><td>${ativCurto(k)}</td><td>${Math.min(contam, meta)} de ${meta}${(x => x > 0 ? ` e ${x} ${x === 1 ? "extra" : "extras"}` : "")(feitos - Math.min(contam, meta))}</td><td>${Math.max(0, meta - contam)}</td></tr>`).join("")}</tbody></table>` : ""}
    ${estado === "atual" && novosSem().some(t => t.extra) ? '<p class="s p2 mt">Treinos extras e parciais não contam para a meta.</p>' : ""}`;
}
function gSemana() {
  const todas = semanas(), inicio = Math.max(0, todas.length - 4);
  const w = todas.slice(inicio);
  return `<div class="card"><h2>Últimas semanas</h2>${notaEntrada()}
    <div class="gb mes" role="group" aria-label="Treinos por semana">${w.map((q, posicao) => { const i = inicio + posicao, [mg, mr, fg, fr] = divisao(q[0]), pz = q[3] === "pausa", sd = q[1] === null, ok = !sd && !pz && q[2] > 0 && q[1] >= q[2];
      return `<button data-a="sem" data-i="${i}" aria-expanded="${S.semG === i}" aria-controls="sem-detalhe-${i}" aria-label="${semTx(q)}"><span class="d" aria-hidden="true">${diaMes(q[0])}</span>${sd ? `<span class="sd" aria-hidden="true">sem dados</span>` : `<span class="cel">${aneisSem(mg, fg, mr, fr, q[3] === "atual", pz, q[0])}</span>`}<span class="st" aria-hidden="true">${sd ? "" : pz ? "P" : ok ? I.certo : q[2] ? `${q[1]}/${q[2]}` : ""}</span></button>
        <div class="sem-detalhe" id="sem-detalhe-${i}"${S.semG === i ? "" : " hidden"}>${S.semG === i ? semDetalhe(q) : ""}</div>`; }).reverse().join("")}</div></div>`;
}
/* academia e corrida de cada semana: [metaG, metaR, feitosG, feitosR]. Em outubro a meta era 1 + 1; em novembro, 6 + 6, mais as outras atividades em DIVISAO_MODS; a semana atual usa a meta da conta */
const DIVISAO = { "04/10": [1, 1, 1, 1], "11/10": [1, 1, 1, 1], "18/10": [1, 1, 0, 0], "25/10": [1, 1, 1, 1], "01/11": [6, 6, 6, 6], "08/11": [6, 6, 6, 6] };
/* outras atividades nas semanas de novembro: [meta, feitos] */
const DIVISAO_MODS = { "01/11": { bike: [6, 6], pilates: [6, 6], natacao: [6, 6], funcional: [6, 6], danca: [6, 6] }, "08/11": { bike: [6, 6], pilates: [6, 6], natacao: [6, 5], funcional: [6, 6], danca: [6, 5] } };
const divisao = d => (w => w ? [w.k.academia?.[0] || 0, w.k.corrida?.[0] || 0, w.k.academia?.[1] || 0, w.k.corrida?.[1] || 0] : S.contaExemplo && DIVISAO[d])(histSem(d)) || [ativMeta("academia"), ativMeta("corrida"), gymSem(), runSem()];
/* ---------- detalhe da semana: cada atividade, no mesmo desenho das últimas semanas ---------- */
const icoD = k => k === "academia" ? ICO_G : k === "corrida" ? ICO_R : (MODS.find(m => m.k === k) || {}).d || "";
const IC_TALHER = ic('<path d="M5 3v5a3 3 0 0 0 6 0V3M8 3v18M18 21V3c-2.500 1.500-3.500 4.500-3.500 8.500V14H18"/>');
function porAtividade() {
  const L = ativsK().filter(k => ativMeta(k) > 0).map(k => { const m = ativMeta(k), f = Math.min(ativFeitas(k), m);
    return `<div class="lin" role="listitem" aria-label="${ativNome(k)}: ${f} de ${m}"><span class="d" aria-hidden="true">${ativCurto(k)}</span><span class="cel"><svg class="mm" viewBox="0 0 ${m * 26 - 2} 24" aria-hidden="true">${Array.from({ length: m }, (_, j) => aro(12 + j * 26, icoD(k), 1, j < f ? 1 : 0)).join("")}</svg></span><span class="st" aria-hidden="true">${f >= m ? I.certo : `${f}/${m}`}</span></div>`; });
  return !L.length ? "" : `<div class="card mt2"><h2>Por atividade</h2><div class="gb mes ativ" role="list">${L.join("")}</div></div>`;
}
/* ---------- resumo do Progresso: os dias combinados desta semana e o que falta para a sequência ---------- */
const IC_PARADO = ic('<path d="M9 7v10m6-10v10"/>');
function resumoSemana() {
  const pl = semPlano(), ds = dispDe(), perd = perdas(), meta = metaSemAtual(), feitos = Math.min(semN(), meta), sq = seq();
  /* dia combinado que passou em pausa, sem treino: nem feito, nem perdido */
  const parado = d => { const iso = isoMais(SEGUNDA, d); return d < HOJE_D && (S.pausa && iso >= (S.pausaDe || SEGUNDA) || diaPausado(iso)) && !historico().some(h => h.dia === iso && !h.parcial); };
  const st = d => !ds.includes(d) ? "fora" : !pl[d].length ? "livre" : S.cadastro && isoMais(SEGUNDA, d) < S.cadastro ? "antes" : parado(d) ? "pausa"
    : d === HOJE_D ? (hojeFila().length ? "hoje" : "ok") : d > HOJE_D ? "vem" : (m => !m ? "ok" : m >= pl[d].length ? "perdeu" : "parte")(perd.filter(p => p.d === d).length);
  const parte = d => `${pl[d].length - perd.filter(p => p.d === d).length}/${pl[d].length}`;
  const arco = d => { const [f, n] = parte(d).split("/"); return ` style="--parte:${Math.round(f / n * 100)}%"`; };
  const rot = { ok: "feito", parte: "feito em parte", perdeu: "perdido", hoje: "hoje", vem: "combinado", fora: "fora dos seus dias", livre: "sem treino", antes: "antes do cadastro", pausa: "em pausa" };
  const ico = { ok: I.certo, perdeu: I.tirar, hoje: "", vem: "", fora: "", livre: "", antes: "", pausa: IC_PARADO };
  const falta = meta - feitos, conta = meta ? `${feitos} de ${meta} ${meta === 1 ? "treino" : "treinos"}` : "Começa na segunda";
  const frase = S.pausa ? "Compromisso em pausa. A sequência está guardada." : !meta ? "A meta começa na segunda." : falta <= 0 ? sq > 1 ? `Meta cumprida: ${sq} semanas seguidas` : "Meta cumprida: a sequência começou"
    : falta > cabemSem() ? `${feitos ? `Você já fez ${feitos}.` : ""} Cada treino que falta ainda conta.`.trim()
    : `${falta === 1 ? "Falta" : "Faltam"} ${falta} para ${sq ? `fechar a ${sq + 1}ª semana seguida` : "começar a sequência"}`;
  return `<section class="card rsem" aria-label="Esta semana"><div class="cabx"><h2>Esta semana</h2><button class="rab" data-a="semInfo" aria-label="${conta}. Ver a semana em detalhe">${meta ? `<span>${feitos} de ${meta}<i> ${meta === 1 ? "treino" : "treinos"}</i></span>` : conta}${I.seta}</button></div>
    <ol class="rdias">${DIAS.map((x, d) => { const e = st(d); return `<li class="${e}" aria-label="${DIAS_L[d]}: ${rot[e]}${e === "parte" ? `, ${parte(d).replace("/", " de ")}` : ""}"><span aria-hidden="true"${e === "parte" ? arco(d) : ""}>${ico[e] || (e === "hoje" ? "<u></u>" : e === "parte" ? parte(d) : "")}</span>${x}</li>`; }).join("")}</ol>
    <p class="p2">${frase}</p></section>`;
}
/* o que abre ao tocar no cartão da semana: cada atividade e como a sequência conta */
const semanaInfo = () => `${porAtividade()}<h3 class="mt2">Sequência: ${seq()} ${seq() === 1 ? "semana" : "semanas"}</h3><p class="p2 mt">A sequência conta semanas seguidas com a meta cumprida, a mesma do quadro no Início. ${!S.contaExemplo ? "Cumpra a meta da semana para começar a sequência." : P().prot ? `A semana até 18 de outubro ficou pausada, e a proteção do plano ${P().nome} cobriu a semana até 8 de novembro.`
  : "A semana até 8 de novembro não fechou a meta, e o plano Básico não tem proteção. A sequência recomeça quando você fechar uma semana."}</p>${protPlano() ? `<p class="mt">Proteções em ${MES_N}: ${Math.max(0, P().prot - protUsadas())} de ${P().prot} disponíveis.</p>` : ""}${FECHAR}`;
/* ---------- histórico: todos os treinos, do mais novo ao mais antigo, com o que cada um valeu ---------- */
const TIPO_K = t => t === "gym" ? "academia" : t === "run" ? "corrida" : t;
const DEMO_TREINOS = [
  { tipo: "gym", nome: "Corpo todo", dias: [0, 3], min: 42, vol: 4300 },
  { tipo: "run", nome: "Corrida leve", dias: [1], dist: 5000, ritmo: 398, pk: "corrida" },
  { tipo: "run", nome: "Caminhada no parque", dias: [4], dist: 3500, ritmo: 680, pk: "caminhada" },
  { tipo: "bike", nome: "Pedalada", dias: [2], dist: 20000, ritmo: 158 },
  { tipo: "pilates", nome: "Pilates solo", dias: [1], min: 33 },
  { tipo: "natacao", nome: "Técnica de crawl", dias: [5], dist: 1000, ritmo: 172 },
  { tipo: "funcional", nome: "Circuito funcional", dias: [6], min: 30, vol: 900 },
  { tipo: "danca", nome: "Aula de dança fitness", dias: [4], min: 43 }
];
let demoTreinosAntigos;
function demoSessoesAntigas() {
  if (!demoHistorico()) return [];
  if (demoTreinosAntigos) return demoTreinosAntigos;
  const inicio = demoInicioHistorico(DATA_TREINO_ISO);
  const fim = evolData({ data: FEITOS[0]?.[0] || DATA_TREINO_ISO });
  const semanaInicial = evolInicio(inicio, "semanal");
  const L = [];
  for (let sem = semanaInicial, i = 0; sem < fim; sem = evolInicio(sem, "diario", 7), i++) {
    DEMO_TREINOS.forEach((m, j) => {
      const variacao = ((i * 7 + j * 3) % 13 - 6) / 100;
      const p = Math.min(1, i / 104);
      m.dias.forEach((d, serie) => {
        const dia = evolInicio(sem, "diario", d);
        if (dia < inicio || dia >= fim || (i + j * 2 + serie) % 19 === 0) return;
        const distancia = m.dist ? Math.round(m.dist * (0.87 + p * 0.15 + variacao) / 50) * 50 : 0;
        const ritmo = (m.ritmo || 0) * (1 - p * 0.13 + variacao);
        const unidade = m.tipo === "natacao" ? 100 : 1000;
        const t = distancia ? Math.round(distancia / unidade * ritmo) : Math.round(m.min * (1 + variacao) * 60);
        const vol = m.vol ? Math.round(m.vol * (0.84 + p * 0.29 + variacao) / 10) * 10 : 0;
        L.push({ dia, data: dataCurta(dia), nome: m.nome, tipo: m.tipo, pk: m.pk,
          t, m: distancia, vol, demo: true, v: 0, o: -L.length - 1 });
      });
    });
  }
  demoTreinosAntigos = L;
  return L;
}
const diaCompleto = iso => `${cap(DIAS_L[(new Date(iso + "T00:00:00Z").getUTCDay() + 6) % 7])}, ${dataLonga(iso)}`;
function historico() {
  const v = new Map(lancs().map(l => [`${l.data}|${l.nome}|${l.tipo}`, l.v]));
  return (S.contaExemplo ? FEITOS : []).map((f, i) => ({ data: f[0], nome: f[1], tipo: f[2], v: v.get(`${f[0]}|${f[1]}|${f[2]}`) || 0, o: i }))
    .concat((S.novos || []).map((n, i) => ({ ...n, v: (n.centavos || 0) / 100, o: 1e5 + i })))
    .concat(demoSessoesAntigas())
    .map(h => ({ ...h, dia: evolData(h) }))
    .sort((a, b) => b.dia.localeCompare(a.dia) || b.o - a.o);
}
const histConta = h => !h.parcial && !h.extra;
/* de onde veio a medida do treino, como estava no extrato do pote */
const dadosDoTreino = l => l.cel ? "Veio do app de saúde do celular." : l.modo === "piscina" ? "Piscinas registradas." : l.modo === "indoor" ? "Tempo de bike parada." : l.gps === "sim" ? "Percurso simulado." : l.gps ? "Distância medida pelo GPS." : l.tipo === "run" || l.modo === "rua" || l.modo === "aberta" ? simAnos ? "Percurso fictício." : "Distância estimada." : "";
/* duas marcas: contou (com o valor, quando houver) ou não contou; o motivo aparece ao tocar */
const histTag = h => h.demo ? ["Exemplo", ""] : !histConta(h) ? ["Não contou", ""] : h.v > 0 ? [`+${brl(h.v)}`, "ok"] : ["Contou", "ok"];
const histMotivo = h => h.demo ? "Treino fictício da demonstração." : h.parcial ? "Treino incompleto: não conta para a meta." : h.fora ? "Feito fora do dia combinado: não conta para a meta nem para o pote."
  : h.extra ? "Treino extra: esta atividade já tinha sido feita no dia." : h.manual ? "Registrado depois: conta para a meta, sem valor no pote."
  : h.teste ? "Teste grátis: conta para a meta, sem valor no pote." : h.semAcesso ? "Plano encerrado: conta para a meta, sem valor no pote." : h.emPausa ? "Feito durante a pausa." : "Contou para a meta.";
/* dia como se fala: Hoje, Ontem, Segunda-feira; depois de uma semana, com a data */
const diaHumano = iso => { const n = Math.round((Date.parse(DATA_TREINO_ISO) - Date.parse(iso)) / 864e5), s = diaCompleto(iso);
  return n === 0 ? "Hoje" : n === 1 ? "Ontem" : n > 1 && n < 7 ? s.split(",")[0] : s; };
const serTxH = (u, [kg, r, tp, dr]) => tp === "a" ? `aquecimento ${serTxH(u, [kg, r])}` : dr ? `${serTxH(u, [kg, r])}, caindo para ${listaE(dr.map(q => serTxH(u, q)))}` : u === "c" ? `${kg ? `${kgf(kg)} kg × ` : ""}${r}${kg ? "" : " rep."}` : u === "r" ? `${r} rep.` : u === "m" ? `${r} min` : `${r} s`;
/* o que foi feito: tempo, volume e, em cada exercício, as séries */
function histDetalhe(h) {
  const vol = volDe(h), L = h.sr?.map(([, nome, u, ser]) => { const t = ser.map(s => serTxH(u, s)); return [nome, t.length > 1 && t.every(x => x === t[0]) ? `${t.length} séries de ${t[0]}` : t.join(", ")]; })
    || h.fx?.map(([nome, n]) => [nome, `${n} ${n === 1 ? "série" : "séries"}`]) || h.exs?.map(x => [x.nome, x.kg ? `${kgf(x.kg)} kg × ${x.reps}` : `${x.reps} ${x.un || "rep."}`]) || [];
  const res = [h.dur ? `${Math.max(1, Math.round(h.dur / 60))} min` : "", vol ? `${fmtKg(vol)} kg de volume` : ""].filter(Boolean).join(" · ");
  return res || L.length ? `<div class="hdet">${res ? `<p><b>${res}</b></p>` : ""}${L.length ? `<ul>${L.map(([n, t]) => `<li><span>${esc(n)}</span><span class="p2">${t}</span></li>`).join("")}</ul>` : ""}</div>` : "";
}
/* só dá para mexer em treino seu, da semana aberta. Corrigir não muda o pote; apagar, só se o mês dele não fechou: o que já fechou entrou na conta da ONG */
const histMeu = h => !h.demo && h.o >= 1e5 && !!S.novos[h.o - 1e5];
const histMexe = h => histMeu(h) && h.dia >= SEGUNDA;
const histApaga = h => histMexe(h) && (h.dia.slice(0, 7) === DATA_TREINO_ISO.slice(0, 7) || !h.centavos);
const histCorrigivel = h => !!h.sr?.length || !!h.manual && !h.cel && /^[\d.,]+ (min|km|m)$/.test(h.medida || "");
function histCorrigeHtml(h, id) {
  const cp = (cid, rot, val) => `<div><label class="rot" for="${cid}">${rot}</label><input id="${cid}" class="campo" data-f="calc" data-enter="*" inputmode="decimal" autocomplete="off" value="${esc(String(val).replace(".", ","))}"></div>`, un = h.manual && (h.medida || "").split(" ")[1];
  return `${un ? `<div class="mt">${cp("hcM", { min: "Duração (min)", km: "Distância (km)", m: "Distância (m)" }[un], h.medida.split(" ")[0])}</div>` : ""}
    ${(h.sr || []).map(([, nome, u, ser], e) => `<fieldset class="hcex"><legend>${esc(nome)}</legend>${ser.map(([kg, r, tp], i) => `<div class="avn">${u === "c" ? cp(`hcK${e}-${i}`, `${tp === "a" ? "Aquecimento" : `Série ${i + 1}`}, kg`, kg) : ""}${cp(`hcR${e}-${i}`, `${u === "c" ? "" : `Série ${i + 1}, `}${{ c: "Repetições", r: "repetições", s: "segundos", m: "minutos" }[u]}`, r)}</div>`).join("")}</fieldset>`).join("")}
    <p id="hcErr" class="erro" role="alert" hidden></p>
    <button class="btn" data-a="histCorrOk" data-v="${id}">Salvar</button><button class="btn b2" data-a="fechar">Cancelar</button>`;
}
function gHist() {
  const todos = historico();
  if (!todos.length) return vazioHtml("Ainda sem treinos", "Cada treino feito aparece aqui, com a data e o que valeu.", BT_TREINAR);
  const ks = [...new Set(todos.map(h => TIPO_K(h.tipo)))], f = ks.includes(S.histK) ? S.histK : "", L = f ? todos.filter(h => TIPO_K(h.tipo) === f) : todos;
  const n = T.histN || 20, dias = [];
  L.slice(0, n).forEach(h => { const g = dias.at(-1); if (g && g[0] === h.dia) g[1].push(h); else dias.push([h.dia, [h]]); });
  const ch = ks.length > 1 ? `<div class="esc rolo" role="group" aria-label="Atividade"><button data-a="histK" data-v="" aria-pressed="${!f}">Todas</button>${ks.map(k => `<button data-a="histK" data-v="${k}" aria-pressed="${k === f}">${ativIco(k)}${ativCurto(k)}</button>`).join("")}</div>` : "";
  const item = h => { const [tx, cl] = histTag(h), id = `${h.data}-${h.o}`, ab = T.histAb === id;
    return `<li><button class="hit" data-a="histAb" data-v="${id}" aria-expanded="${ab}">${ativIco(TIPO_K(h.tipo))}<span><span class="nm">${esc(h.nome)}</span>${h.medida ? `<span class="s p2">${esc(h.medida)}</span>` : ""}${ab ? `<span class="s hmot">${histMotivo(h)}${dadosDoTreino(h) ? " " + dadosDoTreino(h) : ""}${h.ong && ONGS[h.ong] && h.ong !== S.ong ? ` ONG: ${ONGS[h.ong].nome}.` : ""}</span>` : ""}</span><span class="mrc ${cl}">${cl ? I.certo : ""}${tx}</span></button>${ab ? histDetalhe(h) : ""}${ab && trajetoDe(h).length ? `<button class="btn b2" data-a="verRota" data-v="${id}">Ver no mapa</button>` : ""}${ab && !h.parcial ? `<button class="btn b2 ic mt" data-a="recibo" data-v="${id}">${IC_RECIBO}Ver o recibo</button>` : ""}${ab && histMexe(h) ? `<div class="hacoes">${histCorrigivel(h) ? `<button class="btn b2 ic" data-a="histCorr" data-v="${id}">${IC_LAPIS}Corrigir</button>` : ""}${histApaga(h) ? `<button class="btn er" data-a="histDel" data-v="${id}">Apagar</button>` : ""}</div>${histApaga(h) ? "" : '<p class="s p2">O mês deste treino já fechou: ele não pode mais ser apagado.</p>'}` : ab && histMeu(h) ? '<p class="s p2 mt">A semana deste treino já fechou: ele fica como está.</p>' : ""}</li>`; };
  return `${ch}<div class="card"><h2>${L.length} ${L.length === 1 ? "treino" : "treinos"}</h2><p class="s p2">${L.filter(histConta).length} contaram para a meta</p>
    ${dias.map(([d, hs]) => `<h3 class="hdia">${diaHumano(d)}</h3><ul class="hist">${hs.map(item).join("")}</ul>`).join("")}
    ${L.length > n ? `<button class="btn b2 mt" data-a="histMais">Mostrar mais</button>` : ""}</div>`;
}
/* ---------- evolução do cardio: distância, ritmo e tempo de cada sessão ---------- */
const CTIPO = { corrida: "run", bike: "bike", natacao: "natacao", danca: "danca", hyrox: "hyrox" };
/* atividades de cardio com meta ou com sessão registrada */
const EVOL_F = ["academia", "funcional", "pilates", "calistenia"];
const fmtKg = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
/* volume do treino: soma de kg × repetições de todas as séries */
const volDe = n => n.vol || (n.exs || []).reduce((a, x) => a + (x.kg || 0) * (x.reps || 0), 0);
/* volume por região do corpo: [superiores, inferiores, outros (abdômen, lombar, corpo todo e exercícios sem grupo)] */
const REGIOES = [["Superiores", "sup", "pe co om tr bi tc an"], ["Inferiores", "carbo", "qu po gl ad ab pa"], ["Outros", "gord", ""]];
const regiaoDe = id => { const g = (EX[id] || EX[FICHA_BASE[id]])?.grupo, i = REGIOES.findIndex(r => g && r[2].split(" ").includes(g)); return i < 0 ? 2 : i; };
const volPorRegiao = () => XS().reduce((v, x, e) => {
  S.wk.ser[e].forEach(q => { if (contaVol(x, q)) v[regiaoDe(x.id)] += volReg(serReg(x, q)); });
  return v;
}, [0, 0, 0]).map(Math.round);
/* treinos de antes desta divisão: a proporção sai das cargas guardadas no mesmo dia */
function regioesPorDia() {
  const M = {};
  Object.entries(cargasSalvas()).forEach(([id, L]) => { const r = regiaoDe(id); L.forEach(p => { if (p[4] > 0) { const d = isoMais("2025-12-31", p[1]); (M[d] ||= [0, 0, 0])[r] += p[4]; } }); });
  return M;
}
function volRegioes(h, vol, dias) {
  if (!vol) return [0, 0, 0];
  const base = h.vg || dias[h.dia] || (S.contaExemplo || h.demo ? /Pernas/.test(h.nome) ? [0, 1, 0] : [.55, .45, 0] : [0, 0, 1]);
  const soma = base.reduce((a, b) => a + b, 0) || 1, v = base.map(x => Math.round(vol * x / soma));
  v[v.indexOf(Math.max(...v))] += vol - v.reduce((a, b) => a + b, 0);
  return v;
}
const cardioKs = () => EVOL_F.filter(k => k === "academia" && ativsK().includes(k) || sessoesCardio(k).length)
  .concat(Object.keys(CTIPO).filter(k => ativsK().includes(k) || sessoesCardio(k).length));
/* conta de exemplo: medidas de exemplo para os treinos já feitos, melhorando aos poucos */
function exemploCardio(k, f, i, n) {
  const p = n > 1 ? i / (n - 1) : 1, longo = /Longão/.test(f[1]);
  if (k === "corrida") { const m = longo ? 10000 : 5000, ritmo = (longo ? 410 : 390) - p * 40; return { data: f[0], nome: f[1], t: Math.round(m / 1000 * ritmo), m, pk: "corrida" }; }
  if (k === "bike") { const m = 18000 + Math.round(p * 6) * 1000, v = 23 + p * 4; return { data: f[0], nome: f[1], t: Math.round(m / 1000 / v * 3600), m }; }
  if (k === "natacao") { const m = 800 + Math.round(p * 4) * 100, r = 165 - p * 20; return { data: f[0], nome: f[1], t: Math.round(m / 100 * r), m }; }
  return { data: f[0], nome: f[1], t: (40 + Math.round(p * 2) * 5) * 60, m: 0 };
}
/* sessões com medida: as do app (tempo e distância) e as registradas depois (o número informado) */
function sessoesCardio(k) {
  if (EVOL_F.includes(k)) { const t = tipoDe(k), L = [];
    if (S.contaExemplo && k === "academia") { const fs = FEITOS.filter(f => f[2] === "gym");
      fs.forEach((f, i) => { const p = fs.length > 1 ? i / (fs.length - 1) : 1, base = /Pernas/.test(f[1]) ? 5300 : /B$/.test(f[1]) ? 5100 : 4900;
        L.push({ data: f[0], nome: f[1], exemplo: true, vol: Math.round(base * (1 + 0.12 * p) / 10) * 10 }); }); }
    (S.novos || []).filter(n => n.tipo === t && !n.parcial).forEach(n => { const vol = volDe(n); if (vol > 0) L.push({ data: n.data, dia: diaDe(n), nome: n.nome, vol, manual: !!n.manual }); });
    return L; }
  const tipo = CTIPO[k], L = [];
  if (S.contaExemplo) { const fs = FEITOS.filter(f => f[2] === tipo); fs.forEach((f, i) => L.push({ ...exemploCardio(k, f, i, fs.length), exemplo: true })); }
  (S.novos || []).filter(n => n.tipo === tipo && !n.parcial).forEach(n => {
    const medidas = medidasSessao(n);
    if (medidas.t || medidas.m) L.push({ data: n.data, dia: diaDe(n), nome: n.nome, ...medidas, manual: !!n.manual,
      pk: k === "corrida" ? n.pk || (/caminh/i.test(n.nome) ? "caminhada" : null) : undefined });
  });
  return L;
}
function medidasSessao(n) {
  let t = n.t || n.dur || 0, m = n.m || 0;
  if (n.manual && !t && !m) {
    const [v, un] = String(n.medida || "").split(" "), x = num(v || "");
    if (Number.isFinite(x)) {
      if (un === "min") t = x * 60;
      else if (un === "km") m = x * 1000;
      else if (un === "m") m = x;
    }
  }
  return { t, m };
}
/* medidas de cada atividade: [chave, nome, valor da sessão, texto do valor, unidade, menor é melhor] */
const cardioMedidas = k => {
  if (EVOL_F.includes(k)) return [["vol", "Volume", x => x.vol || null, v => `${fmtKg(v)} kg`, "kg"]];
  const dist = k === "natacao" ? ["dist", "Distância", x => x.m || null, v => `${fmtKg(v)} m`, "m"] : ["dist", "Distância", x => x.m ? x.m / 1000 : null, v => `${v.toFixed(2).replace(".", ",")} km`, "km"];
  const tempo = ["tempo", "Tempo", x => x.t ? x.t / 60 : null, v => `${Math.round(v)} min`, "min"];
  if (CARDIO[k].tempo) return [tempo];
  if (k === "bike") return [dist, ["vel", "Velocidade", x => x.m && x.t ? x.m / 1000 / (x.t / 3600) : null, v => `${v.toFixed(1).replace(".", ",")} km/h`, "km/h"], tempo];
  if (k === "natacao") return [dist, ["ritmo", "Ritmo", x => x.m && x.t ? x.t / (x.m / 100) : null, v => `${mmss(v)} min/100 m`, "min/100 m", true], tempo];
  return [dist, ["ritmo", "Ritmo", x => x.m && x.t ? x.t / (x.m / 1000) : null, v => `${mmss(v)} min/km`, "min/km", true], tempo];
};
/* Só amplia diferenças que a unidade exibida consegue representar. */
function escalaDoGrafico(valores, passo = 1, baseZero = false) {
  const minimo = Math.min(...valores), maximo = Math.max(...valores), faixa = maximo - minimo;
  const ampliada = faixa >= passo * (1 - 1e-9) && faixa <= maximo * .22;
  if (baseZero && !ampliada) return { lo: 0, hi: Math.max(passo * 2, maximo * 1.08), ampliada };
  const folga = Math.max(passo, faixa * .2, faixa ? 0 : maximo * .08);
  const lo = Math.max(0, Math.floor((minimo - folga) / passo) * passo);
  const hi = Math.max(lo + passo * 2, Math.ceil((maximo + folga) / passo) * passo);
  return { lo, hi, ampliada };
}
const evolMarcaEscala = txt => `<span class="evol-escala">${txt}</span>`;
function evolCartaoGraf(conteudo, vazio) {
  if (vazio) return `<div class="card evol-graf-card"><div class="evol-graf-conteudo">${conteudo}</div></div>`;
  const referencia = `<div class="evol-graf-referencia" aria-hidden="true">
    <h4>Distribuição das medidas por semana</h4>
    <ul class="evol-legenda s"><li><i></i>Proteínas</li><li><i></i>Carboidratos</li><li><i></i>Gorduras</li></ul>
    <p class="s p2 mt">&nbsp;</p>
    <p class="s evol-eixo-y">Ritmo (min/100 m)${evolMarcaEscala("Escalas por nutriente")}</p>
    <div class="evol-graf-vazio"></div><p class="s evol-eixo-x">&nbsp;</p>
  </div>`;
  return `<div class="card evol-graf-card">${referencia}<div class="evol-graf-conteudo">${conteudo}</div></div>`;
}
function evolGrafVazio(msg, titulo = "") {
  return evolCartaoGraf(`${titulo ? `<h4>${titulo}</h4>` : ""}<svg class="evol-vazio" viewBox="0 0 280 89" preserveAspectRatio="none" aria-hidden="true">${[21, 34, 26, 48, 40, 62, 76].map((a, i) => `<rect x="${i * 41}" y="${89 - a}" width="28" height="${a}" rx="5" fill="var(--fill)"/>`).join("")}</svg><p class="s p2 mt">${msg}</p>`, true);
}
/* gráfico com um ponto tocável por sessão ou período */
function grafLinha(h, fmt, rot, inverte, acao = "pt", ponto = S.ptG, eixos) {
  const vs = h.map(p => p.v), mn = Math.min(...vs), mx = Math.max(...vs), folga = (mx - mn) * 0.15 || Math.max(1, mx * 0.1);
  const esq = eixos ? 52 : 34, dir = eixos ? 308 : 300;
  const larguraRotulo = eixos?.larguraRotulo ?? 30;
  const linhas = eixos ? Math.max(1, Math.ceil(eixos.marcas.length * larguraRotulo / (dir - esq))) : 1;
  const entreRotulos = 16;
  const base = 138 - (linhas - 1) * entreRotulos;
  const escala = eixos ? escalaDoGrafico(vs, eixos.precisao, true) : { lo: Math.max(0, mn - folga), hi: mx + folga };
  const { lo, hi, ampliada } = escala, barras = !!eixos;
  const Y = v => 30 + (inverte ? v - lo : hi - v) / (hi - lo) * (base - 30);
  const X = p => esq + (dir - esq) * p;
  const Pt = h.map((p, i) => [eixos ? X(eixos.pos(p.d)) : h.length === 1 ? 163 : 40 + i / (h.length - 1) * 246, Y(p.v)]), sel = h[ponto] || h[h.length - 1];
  const niveis = [lo, (lo + hi) / 2, hi];
  const larguraBarra = barras ? Math.min(48, (dir - esq) / eixos.marcas.length * 0.66) : 0;
  return `${eixos ? `${eixos.cabecalho}<p class="s evol-eixo-y">${eixos.y}${ampliada ? evolMarcaEscala("Escala ampliada") : ""}</p>` : ""}
    <svg class="gl${eixos ? " evol-graf" : ""}" viewBox="0 0 326 168"${eixos ? ' preserveAspectRatio="none"' : ""} role="group" aria-label="${rot}${eixos ? ': ' + eixos.y + ', ' + eixos.x.toLowerCase() : ""}${ampliada ? ", escala ampliada" : ""}">
    ${niveis.map((v, i) => `${linhaGradeGraf(esq, dir, Y(v))}
      ${eixos && (i !== 1 || ![lo, hi].some(n => eixos.valor(n) === eixos.valor(v))) ? `<text x="${esq - 5}" y="${Y(v) + 4}" text-anchor="end">${eixos.valor(v)}</text>` : ""}`).join("")}
    ${verticalGradeGraf(esq, 30, base)}
    ${barras ? "" : `<polyline points="${Pt.map(p => p.join()).join(" ")}" fill="none" stroke="var(--dado)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`}
    ${h.map((p, i) => {
      const [x, y] = Pt[i], altura = Math.max(2, base - y);
      if (barras) return `<rect class="evol-barra" x="${x - larguraBarra / 2}" y="${base - altura}" width="${larguraBarra}" height="${altura}" rx="2" role="img" aria-label="${p.tx}"/>`;
      const passo = Pt.length > GRAF_N && 246 / (Pt.length - 1);   // muitos pontos: bolinhas menores e uma faixa de toque para cada um
      const marca = `${passo ? `<rect x="${x - passo / 2}" y="20" width="${passo}" height="${base - 10}" fill="transparent"/>` : `<circle cx="${x}" cy="${y}" r="22" fill="transparent"/>`}<circle cx="${x}" cy="${y}" r="${sel === p ? 7 : passo ? 3 : 5}" fill="var(--dado)"${passo && sel !== p ? "" : ' stroke="var(--sup)" stroke-width="2"'}/>`;
      return `<g${passo ? ' class="fino"' : ""} data-a="${acao}" data-i="${i}" tabindex="0" role="button" aria-pressed="${sel === p}" aria-label="${p.tx}" style="cursor:pointer">${marca}</g>`;
    }).join("")}
    ${eixos ? eixos.marcas.map(({ label, pos }, i) => {
      const x = X(pos), y = base + 24 + (i % linhas) * entreRotulos;
      return `${marcaEixoGraf(x, base)}<text x="${x}" y="${y}" text-anchor="middle">${label}</text>`;
    }).join("")
      : h.map((p, i) => i === 0 || i === h.length - 1 && h.length > 1 ? `${marcaEixoGraf(Pt[i][0], base)}<text x="${Pt[i][0]}" y="162" text-anchor="middle">${p.d}</text>` : "").join("")}</svg>
    ${eixos ? `<p class="s evol-eixo-x">${eixos.x}</p>` : ""}`;
}
/* recordes de uma atividade: [nome, valor, dia]. Um recorde precisa de pelo menos dois treinos para comparar */
function recLinhas(k) {
  const cargas = k !== "academia" ? [] : exsComCarga().filter(x => histDe(x).length > 1).map(x => { const m = melhorSer(x, histDe(x).map(q => [q[2], q[3]])), b = histDe(x).find(q => q[2] === m[0] && q[3] === m[1]);
    return [esc(x.nome), val(x, b[2], b[3]), diaDaCarga(b)]; });
  const L = EVOL_F.includes(k) && !temPro() ? [] : sessoesCardio(k);
  return (L.length < 2 ? [] : cardioMedidas(k).map(m => { const c = L.filter(x => m[2](x) != null); if (!c.length) return null;
    const b = c.reduce((p, x) => (m[5] ? m[2](x) < m[2](p) : m[2](x) > m[2](p)) ? x : p);
    return [{ vol: "Maior volume", ritmo: "Melhor ritmo", vel: "Maior velocidade", tempo: "Treino mais longo" }[m[0]] || "Maior distância", m[3](m[2](b)), b.dia || evolData(b)]; }).filter(Boolean)).concat(cargas);
}
function gCardio() {
  const ks = ativsUsadas(), k = evolK(), L = k ? sessoesCardio(k) : [], ms = k ? cardioMedidas(k) : [];
  const md = ms.find(m => m[0] === S.cdM && L.some(x => m[2](x) != null)) || ms.find(m => L.some(x => m[2](x) != null)) || ms[0];
  const [, nomeM, val, fmt, un, menor] = md || [];
  const ch = ks.length > 1 ? `<div class="abas grade" role="group" aria-label="Atividade">${ks.map(q => `<button data-a="cdK" data-v="${q}" aria-pressed="${q === k}">${ativIco(q)}<span>${ativNome(q)}</span></button>`).join("")}</div>` : "";
  if (!k) return vazioHtml("Ainda sem treinos para comparar", "Sua evolução aparece aqui depois dos primeiros treinos.", BT_TREINAR);
  const recs = recLinhas(k), rec = recs.length ? `<div class="card"><h2>Seus recordes</h2><table class="mt recs"><tbody>${recs.map(([n, v, d]) => `<tr><td>${n}<span class="s p2 vtab">${dataAno(d)}</span></td><td>${v}</td></tr>`).join("")}</tbody></table></div>` : "";
  if (EVOL_F.includes(k) && !temPro()) return `${ch}${rec}<div class="card"><h2>Comparar treinos está no Pro</h2><p class="mt">No Básico, o volume por período e a carga de cada exercício continuam liberados. A comparação do cardio também.</p><button class="btn b2 mt2" data-a="planos">Ver planos</button></div>`;
  if (!L.length) return `${ch}${rec || vazioHtml(ativNome(k), `Ainda sem treinos. A evolução aparece aqui depois do primeiro treino${EVOL_F.includes(k) ? " com carga" : ""}.`, BT_TREINAR)}`;
  L.forEach(x => { x.dia ||= evolData(x); });
  const todos = L.map(x => ({ dia: x.dia, v: val(x) })).filter(p => p.v != null), g = pontosGraf(todos, vs => vs.reduce((a, b) => a + b, 0) / vs.length);
  const h = g.pts.map(p => ({ ...p, tx: `${p.d}: ${fmt(p.v)}` })), sel = h[S.ptG] || h.at(-1);
  const mch = ms.length > 1 ? `<div class="abas" role="group" aria-label="Medida">${ms.map(m => `<button data-a="cdM" data-v="${m[0]}" aria-pressed="${m === md}" ${L.some(x => m[2](x) != null) ? "" : "disabled"}>${m[1]}</button>`).join("")}</div>` : "";
  const u = L[L.length - 1], ant = L.length > 1 ? L[L.length - 2] : null;
  const resumo = x => [x.m ? (k === "natacao" ? `${fmtKg(x.m)} m` : `${km2(x.m)} km`) : "", x.t ? mmss(x.t) : "", ...ms.filter(m => m[0] !== "dist" && m[0] !== "tempo" && m[2](x) != null).map(m => m[3](m[2](x)))].filter(Boolean).join(" · ");
  const comp = ms.map(m => { const a = ant && m[2](ant), b = m[2](u); if (a == null || b == null || Math.abs(b - a) < 1e-9) return "";
    const melhor = m[5] ? b < a : b > a, dif = Math.abs(b - a);
    const tx = m[0] === "vol" ? `${fmtKg(dif)} kg ${b > a ? "a mais" : "a menos"}` : m[0] === "ritmo" ? `${mmss(dif)} ${melhor ? "mais rápido" : "mais lento"}` : m[0] === "vel" ? `${dif.toFixed(1).replace(".", ",")} km/h ${melhor ? "a mais" : "a menos"}`
      : m[0] === "tempo" ? `${Math.round(dif)} min ${b > a ? "a mais" : "a menos"}` : `${k === "natacao" ? `${fmtKg(dif)} m` : `${dif.toFixed(2).replace(".", ",")} km`} ${b > a ? "a mais" : "a menos"}`;
    return `<li class="${melhor ? "sobe" : ""}">${m[1]}: ${tx}</li>`; }).filter(Boolean);
  return `${ch}${rec}${mch}<div class="card"><h2>${ativNome(k)}: ${fmt(todos.at(-1).v)}</h2><p class="s p2">${md[0] === "vol" ? "Soma de kg × repetições de todas as séries de cada treino" : `${nomeM} de cada treino, na ordem dos treinos`}${menor ? ". Mais alto no gráfico, mais rápido" : ""}.</p>
    ${grafAbas(todos.length)}<p class="mt" role="status"><b>${sel.tx}</b>${g.por ? ` <span class="s p2">média ${g.por === "mês" ? "do mês" : "da semana"}</span>` : ""}</p>
    ${grafLinha(h, fmt, `${nomeM} por ${g.por || "treino"}, em ${un}`, menor)}</div>
    <div class="card"><h2>Último treino · ${dataAno(u.dia)}</h2><p class="mt">${resumo(u)}</p>${comp.length ? `<p class="s p2 mt">Comparado ao anterior (${dataAno(ant.dia)}):</p><ul class="cdcomp">${comp.join("")}</ul>` : ant ? "" : '<p class="s p2 mt">No próximo treino, aparece a comparação com este.</p>'}${u.manual ? '<p class="s p2 mt">Registrado depois: vale o número informado.</p>' : ""}</div>
    ${temDistanciaSimulada(k) ? `<p class="s p2 mt">${medicaoTx()}</p>` : ""}`;
}
/* todas as sessões do movimento, cada uma com a variação que foi feita */
function tabHistVars(vs, n = T.tabN || 20) {
  const L = vs.flatMap(x => histDe(x).map(p => ({ x, p }))).sort((a, b) => b.p[1] - a.p[1]);
  return `<table><thead><tr><th>Data</th><th>Melhor série</th></tr></thead><tbody>${L.slice(0, n).map(({ x, p }) => `<tr><td>${dataAno(isoMais("2025-12-31", p[1]))}</td><td>${val(x, p[2], p[3])}<span class="s p2 vtab">${esc(varTx(x.id))}</span></td></tr>`).join("")}</tbody></table>${L.length > n ? `<button class="btn b2 mt" data-a="tabMais" data-e="${T.histE}">Mostrar mais</button>` : ""}`;
}
const tabHist = (x, L = histDe(x), n = T.tabN || 20) => `<table><thead><tr><th>Data</th><th>Melhor série</th></tr></thead><tbody>${L.slice(-n).reverse().map(p => `<tr><td>${dataAno(isoMais("2025-12-31", p[1]))}</td><td>${val(x, p[2], p[3])}</td></tr>`).join("")}</tbody></table>${L.length > n ? `<button class="btn b2 mt" data-a="tabMais" data-e="${T.histE}">Mostrar mais</button>` : ""}`;
const ligaLista = () => { const base = Math.max(ptsSem(), 300);
  return PESSOAS.map(p => [p[0], Math.round(base * p[1] / 50) * 50, false]).concat([["Você", ptsSem(), true]]).sort((a, b) => b[1] - a[1] || b[2] - a[2]); };
function liga() {
  const l = ligaLista(), eu = l.findIndex(p => p[2]) + 1;
  const lin = (p, i) => `<li class="${p[2] ? "eu" : ""}"><span class="nm"><b>${i + 1}º ${p[0]}</b></span><span class="r"><b>${fmtKg(p[1])}</b></span></li>`;
  const zona = `<li class="zona">${I.sobe}<span>Até o 5º sobem para a Liga Bronze</span></li>`;
  const perto = eu > 6 ? `<li class="zona" aria-hidden="true">…</li>${l.slice(eu - 2, eu + 1).map((p, j) => lin(p, eu - 2 + j)).join("")}` : eu === 6 ? lin(l[5], 5) : "";
  return `<div class="card mt2"><h2>Liga Ferro · ${eu}º lugar</h2><p class="s p2">${fmtKg(ptsSem())} pontos nesta semana · 50 por treino que conta · termina domingo, ${dataLonga(DOMINGO)}</p>
    <ol class="cmp mt" aria-label="Pontos da semana">${l.slice(0, 5).map(lin).join("")}${zona}${perto}</ol>
    <details class="mais"><summary>Ver a liga inteira (${l.length})</summary><ol class="cmp mt">${l.map(lin).join("")}</ol></details>
    <p class="s p2 mt">Pessoas e pontos de exemplo. A Liga Ferro é a primeira: ninguém desce dela.</p></div>`;
}
/* ---------- Progresso, dentro do Perfil: a semana e a evolução ficam na tela do Perfil; Recordes, Histórico e Alimentação abrem em páginas próprias ---------- */
const PROG_PAG = { rec: "Recordes", hist: "Histórico", comida: "Alimentação" };
function progressoTela() {
  const pg = S.sub.progresso, treinos = historico().length;
  return `<div class="qtopo"><button data-a="progVolta" aria-label="Voltar ${pg !== "hist" || !S.histDe ? "ao Perfil" : S.histDe === "inicio" ? "ao Início" : "a Seu pote"}">${I.voltar}</button></div><h1 tabindex="-1">${PROG_PAG[pg]}</h1>${pg === "hist" ? `${treinos ? gSemana() : ""}${gHist()}` : pg === "rec" ? gCardio() : comidaEvol()}`;
}
/* o que o Perfil mostra logo depois dos números */
function progressoResumo() {
  const treinos = historico().length, comida = linha("progAbre", "comida", IC_TALHER, "Alimentação");
  if (!treinos) return `${pesoCard()}<div class="lis">${comida}</div>`;
  const recs = ativsUsadas().reduce((n, k) => n + recLinhas(k).length, 0);
  return `${resumoSemana()}${evolCard()}${pesoCard()}
    <div class="lis">${recs ? linha("progAbre", "rec", IC_TROFEU, "Recordes", recs) : ""}${linha("progAbre", "hist", I.calendario, "Histórico", `${fmtKg(treinos)} ${treinos === 1 ? "treino" : "treinos"}`)}${comida}</div>`;
}
