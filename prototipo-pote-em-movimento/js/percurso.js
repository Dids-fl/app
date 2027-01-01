/* ---------- corrida: GPS simulado; a distância sai do tempo, então as duas telas do modo lado a lado mostram o mesmo ---------- */
const LAP = 2000;
/* atividades no padrão da corrida: distância simulada (ou tempo, na dança e no cross training); contam na semana a partir de um mínimo */
const CARDIO = { corrida: { tipo: "run", min: 1000 }, bike: { tipo: "bike", nome: "Pedalada", ritmo: 150, min: 3000 }, natacao: { tipo: "natacao", nome: "Natação", ritmo: 1500, min: 500 }, danca: { tipo: "danca", nome: "Dança", tempo: true, min: 1200 }, crosstraining: { tipo: "crosstraining", nome: "Cross training", tempo: true, min: 1200 } };
const cK = () => S.run ? S.run.k || "corrida" : CARDIO[S.sub.treino] ? S.sub.treino : "corrida";
const tipoDaSessao = () => S.run?.pk || S.tipoRun;
const cNome = k => k === "corrida" ? (tipoDaSessao() === "corrida" ? "Corrida" : "Caminhada") : CARDIO[k].nome;
const cFeitaHoje = k => !!CARDIO[k] && novosHoje().some(n => n.tipo === CARDIO[k].tipo && !n.parcial);
const cFeita = k => cFeitaHoje(k) || !vale(k);
/* modo de medição: corrida na rua (GPS) ou na esteira (conta por tempo, com a distância do painel no fim); natação na piscina (contando piscinas) ou em águas abertas.
   A bicicleta é só na rua: a parada é um cardio da Academia. Registros antigos com modo "indoor" continuam contando por tempo */
const MODOS_C = { natacao: [["piscina", "Piscina"], ["aberta", "Águas abertas"]], corrida: [["rua", "Na rua"], ["esteira", "Esteira"]], bike: [["rua", "Na rua"]] };
const cModo = (k, r = S.run) => r?.modo || (MODOS_C[k] ? MODOS_C[k][0][0] : "");
const cRegra = (k, r = S.run) => k === "bike" && cModo(k, r) === "indoor" ? { ...CARDIO.bike, tempo: true, min: 1200 } : k === "corrida" && cModo(k, r) === "esteira" ? { ...CARDIO.corrida, tempo: true, min: 1200 } : CARDIO[k];
const naPiscina = (k, r = S.run) => k === "natacao" && cModo(k, r) === "piscina";
// Cada modo acumula seu próprio tempo, inclusive ao voltar ao modo anterior.
const tempoNoModo = (k, t, r = S.run) => MODOS_C[k] && r?.temposModo
  ? (r.temposModo[cModo(k, r)] || 0) + Math.max(0, t - r.inicioModo)
  : t;
const cDist = (k, t, r = S.run) => {
  if (cRegra(k, r).tempo) return 0;
  if (naPiscina(k, r)) return (r?.m0 || 0) + (r?.pisc || 25) * (r?.voltas || 0);
  if (r?.gps) return r.gps.m;
  return runCalc(tempoNoModo(k, t, r)).m;
};
const cMostra = (k, t, m) => cRegra(k).tempo ? mmss(tempoNoModo(k, t)) : k === "natacao" ? fmtKg(m) : km2(m);
const cUn = k => cRegra(k).tempo ? "min" : k === "natacao" ? "m" : "km";
const cRitmo = (k, t, m) => {
  const tempo = tempoNoModo(k, t);
  if (k === "natacao") return m >= 25 && tempo >= 20 ? mmss(tempo / (m / 100)) : "--:--";
  if (k === "bike") return tempo > 20 && m > 20 ? (m / 1000 / (tempo / 3600)).toFixed(1).replace(".", ",") : "0,0";
  return ritmoV(tempo, m);
};
const cRitmoUn = k => k === "natacao" ? "min/100 m" : k === "bike" ? "km/h" : "min/km";
/* mínimo de cada atividade em todos os modos, para os Termos e a lista de treinos */
const cMinTodos = k => k === "corrida" ? `${cMinTx(k, CARDIO.corrida)} na rua ou 20 min na esteira` : k === "natacao" ? `${cMinTx(k, CARDIO.natacao)}, na piscina ou em águas abertas` : cMinTx(k, CARDIO[k]);
/* regras de contagem dos Termos, geradas da mesma tabela que as sessões usam */
const EXTRA_TX = "Já contou hoje. Outro treino desta atividade hoje entra no histórico como extra, sem mudar a meta nem o pote.";
const regrasContagem = () => [`Academia, Calistenia, Pilates e Funcional: todas as séries do treino registradas e um tempo mínimo de pelo menos ${PISO_FICHA / 60} min, mostrado na tela do treino (no Corpo todo B padrão, ${Math.ceil(tMinDe("academia") / 60)} min). Funcional também conta como aula guiada, com ${AULA_MIN / 60} min ou mais`]
  .concat(Object.keys(CARDIO).map(k => `${ativCurto(k)}: ${CARDIO[k].tempo ? `${cMinTx(k, CARDIO[k])} ou mais de ${k === "danca" ? "aula" : "treino"}` : `a partir de ${cMinTodos(k)}`}`)).join(". ") + ". Abaixo do mínimo, o treino pode ser salvo como parcial: entra no histórico, mas não conta para a meta nem para o pote. Cada atividade conta uma vez por dia: um segundo treino da mesma atividade no mesmo dia vira treino extra, que entra no histórico sem mudar a meta nem o pote.";
/* natação na piscina: menos de 1 min por 100 m não é um ritmo possível; a sessão só conta depois de conferir as piscinas */
const ritmoImpossivel = (k, t, m) => naPiscina(k) && m > 0 && tempoNoModo(k, t) < m / 100 * 60;
const RITMO_IMPOSSIVEL = "Menos de 1 min por 100 m não é um ritmo possível: confira as piscinas marcadas.";
const cConta = (k, t, m) => { const C = cRegra(k); return C.tempo ? tempoNoModo(k, t) >= C.min : m >= C.min && !ritmoImpossivel(k, t, m); };
const cMinTx = (k, C = cRegra(k)) => { return C.tempo ? `${C.min / 60} min` : C.min >= 1000 ? `${C.min / 1000} km` : `${C.min} m`; };
const cExtra = k => !cFeitaHoje(k) ? "Hoje não está combinado para esta atividade" : k === "corrida" ? "A corrida / caminhada de hoje já foi registrada" : `${CARDIO[k].nome} de hoje já foi ${k === "crosstraining" ? "registrado" : "registrada"}`;
const ritmo = t => (cK() === "corrida" ? (tipoDaSessao() === "corrida" ? 340 : 640) : CARDIO[cK()].ritmo || 400) + 22 * Math.sin(t / 140 + 1.3) + 10 * Math.sin(t / 37 + 2.1);
function runCalc(t) { let m = 0; const sp = []; let last = 0; for (let s = 0; s < t; s += 2) { const d = Math.min(2, t - s); const a = m; m += d * 1000 / ritmo(s); if (Math.floor(m / 1000) > Math.floor(a / 1000)) { sp.push(s + d - last); last = s + d; } } return { m, sp, resto: t - last }; }
/* distância total, tempo de cada km e tempo do km atual: do GPS ou, na conta de exemplo, da simulação */
const runMedida = t => S.run?.gps ? { m: S.run.gps.m, sp: S.run.gps.sp, resto: Math.max(0, tempoNoModo(S.run.k, t) - S.run.gps.km) } : runCalc(t);
/* teto de uma gravação: uma prova longa cabe, um celular esquecido não soma o dia inteiro */
const RUN_MAX = 12 * 3600;
const tempoRun = () => !S.run ? 0 : S.run.st === "gravando" ? Math.min(RUN_MAX, S.run.t + Math.max(0, Date.now() - S.run.anc) / 1000 * S.run.vel) : S.run.t;
/* de tempos em tempos a sessão guarda que ainda está sendo medida. Se o app ficou fechado (20 min com GPS, 2 h sem), ela pausa no último momento medido */
function runVe() {
  const r = S.run; if (!r || r.st !== "gravando" || r.cont || calFixo() || window.poteInativo || document.hidden) return false;
  const agora = Date.now(), v = Math.max(r.visto || agora, Math.min(r.anc, agora));
  if (agora - v > (r.gps && temDistanciaSimulada(r.k) ? 1200000 : PARADO)) {
    r.t = Math.min(RUN_MAX, r.t + (v - r.anc) / 1000 * r.vel); r.st = "pausado"; r.buraco = Math.round((agora - v) / 1000); r.visto = v; if (r.gps) r.gps.novo = true;
    salvar(); return true;
  }
  if (!r.visto || agora - r.visto > 15000) { r.visto = agora; salvar(); }
  return false;
}
/* segundos que faltam na contagem antes de gravar */
const runCont = () => S.run?.cont && S.run.st === "gravando" ? Math.max(0, Math.ceil((S.run.anc - Date.now()) / 1000)) : 0;
const ritmoV = (t, m) => m > 20 ? mmss(t / (m / 1000)) : "--:--";
let rMetaEst = "";
const rMeta = (t, m) => {
  const k = cK(), C = cRegra(k);
  const tempo = tempoNoModo(k, t);
  if (!S.run || !S.run.vale) return `<p class="s p2">${S.run && S.run.extra ? `${cExtra(k)}. Se atingir ${cMinTx(k)}, este treino entra no histórico como extra.` : ""}</p>`;
  if (ritmoImpossivel(k, t, m) && m >= C.min) return `<p class="s aviso" role="note">${RITMO_IMPOSSIVEL} O treino só conta com um ritmo possível.</p>`;
  return cConta(k, t, m) ? `<p class="est co">${I.certo}${emTeste() ? TESTE_SEM_VALOR : proxValor() === 0 ? semValorTx() : `Já conta na semana: ${brl(proxValor())} ${ONGS[ongDoTreino(S.run)].para}`}</p>`
    : `<p class="s"><b>${C.tempo ? Math.ceil((C.min - tempo) / 60) + " min" : k === "natacao" ? Math.ceil(C.min - m) + " m" : km2(C.min - m) + " km"}</b> para contar na semana</p><div class="meter" aria-hidden="true"><i style="width:${(C.tempo ? tempo : m) / C.min * 100}%"></i></div>`;
};
const ROTA = "M40 150C20 110 30 60 80 44S170 20 214 40 300 46 318 90 290 156 240 168 150 176 104 170 56 176 40 150z";
/* etapas de cada atividade no padrão da corrida: aparecem antes de iniciar, no mesmo formato da lista da academia */
const ETAPAS = {
  corrida: { nome: "Corrida leve", l: [{ nome: "Caminhada para aquecer", v: 5, u: "min" }, { nome: "Corrida leve", v: 20, u: "min" }, { nome: "Caminhada para soltar", v: 5, u: "min" }],
    mais: [{ nome: "Tiros", v: 4, u: "× 400 m" }, { nome: "Subida em ritmo forte", v: 5, u: "min" }, { nome: "Educativos (skipping)", v: 5, u: "min" }, { nome: "Ritmo de prova", v: 10, u: "min" }, { nome: "Alongamento", v: 5, u: "min" }] },
  caminhada: { nome: "Caminhada firme", l: [{ nome: "Caminhada leve", v: 5, u: "min" }, { nome: "Caminhada em ritmo firme", v: 25, u: "min" }, { nome: "Alongamento", v: 5, u: "min" }],
    mais: [{ nome: "Subida", v: 10, u: "min" }, { nome: "Caminhada rápida", v: 10, u: "min" }, { nome: "Escadas", v: 5, u: "min" }, { nome: "Trote leve", v: 4, u: "× 1 min" }] },
  bike: { nome: "Pedal contínuo", l: [{ nome: "Aquecimento leve", v: 5, u: "min" }, { nome: "Pedal em ritmo constante", v: 25, u: "min" }, { nome: "Volta à calma", v: 5, u: "min" }],
    mais: [{ nome: "Tiros fortes", v: 6, u: "× 1 min" }, { nome: "Subida", v: 10, u: "min" }, { nome: "Cadência alta", v: 5, u: "min" }, { nome: "Pedal em pé", v: 4, u: "× 1 min" }] },
  natacao: { nome: "Nado contínuo", l: [{ nome: "Aquecimento em crawl leve", v: 200, u: "m" }, { nome: "Crawl em tiros", v: 4, u: "× 50 m" }, { nome: "Nado livre contínuo", v: 300, u: "m" }, { nome: "Costas para soltar", v: 100, u: "m" }],
    mais: [{ nome: "Pernada com prancha", v: 200, u: "m" }, { nome: "Peito", v: 100, u: "m" }, { nome: "Pull buoy", v: 200, u: "m" }, { nome: "Borboleta educativo", v: 4, u: "× 25 m" }] },
  danca: { nome: "Aula de dança fitness", l: [{ nome: "Aquecimento", v: 5, u: "min" }, { nome: "Coreografia 1: passos básicos", v: 10, u: "min" }, { nome: "Coreografia 2: ritmo acelerado", v: 10, u: "min" }, { nome: "Alongamento", v: 5, u: "min" }],
    mais: [{ nome: "Coreografia 3: ritmo latino", v: 10, u: "min" }, { nome: "Coreografia 4: axé", v: 10, u: "min" }, { nome: "Abdominal em pé", v: 5, u: "min" }, { nome: "Agachamento com passo lateral", v: 3, u: "× 1 min" }] },
  /* Cross training: voltas contra o relógio, um exercício por minuto e séries por tempo. O nome vai sempre inteiro: abreviado, lembra a marca de outra empresa */
  crosstraining: { nome: "Treino inicial", l: [{ nome: "Aquecimento", v: 5, u: "min" }, { nome: "Remo", v: 500, u: "m" }, { nome: "Voltas: 10 agachamentos, 5 flexões", v: 8, u: "min" }, { nome: "Descanso", v: 2, u: "min" }, { nome: "Corrida", v: 400, u: "m" }, { nome: "Wall ball", v: 20, u: "reps" }, { nome: "Alongamento", v: 5, u: "min" }],
    mais: [{ nome: "Salto na caixa", v: 20, u: "reps" }, { nome: "Swing com kettlebell", v: 20, u: "reps" }, { nome: "Pular corda", v: 3, u: "min" }, { nome: "Burpee", v: 20, u: "reps" }, { nome: "Agachamento", v: 30, u: "reps" }, { nome: "Flexão", v: 15, u: "reps" }, { nome: "Abdominal", v: 20, u: "reps" }, { nome: "Prancha", v: 1, u: "min" }, { nome: "Avanço sem peso", v: 50, u: "m" }, { nome: "Avanço com saco de areia", v: 50, u: "m" }, { nome: "Caminhada do fazendeiro", v: 100, u: "m" }, { nome: "Empurrar trenó", v: 25, u: "m" }, { nome: "Puxar trenó", v: 25, u: "m" }, { nome: "Burpee com salto à frente", v: 40, u: "m" }, { nome: "SkiErg", v: 500, u: "m" }] }
};
const mmTx = sg => `${String(Math.floor(sg / 60)).padStart(2, "0")}:${String(sg % 60).padStart(2, "0")}`;
/* etapa no formato antigo ({nome, v, u}) vira séries: "4 × 50 m" são 4 séries de 50 m; "20 min" é uma série de 20:00 */
const etNorm = e => { if (e.ser) return e; if (e.u === "reps") return { nome: e.nome, reg: "reps", desc: 0, nota: "", ser: [{ r: String(e.v) }] }; const x = e.u.match(/^× (\d+) (min|m)$/), tp = x ? x[2] === "min" : e.u === "min", q = x ? +x[1] : e.v, n = x ? e.v : 1;
  return { nome: e.nome, reg: tp ? "tempo" : "dist", desc: x ? 60 : 0, nota: "", ser: Array.from({ length: n }, () => tp ? { t: mmTx(q * 60) } : { m: String(q) }) }; };
const etVal = (e, q) => e.reg === "tempo" ? segDe(q.t) : parseInt(e.reg === "reps" ? q.r : q.m, 10) || 0;
const etUn = (e, v) => e.reg === "tempo" ? (v % 60 ? mmTx(v) : `${v / 60}\u00a0min`) : e.reg === "reps" ? `${v}\u00a0reps` : `${v}\u00a0m`;
/* resumo de uma etapa: "20 min", "300 m", "100 reps" ou "4 × 50 m" */
const etTx = e0 => { const e = etNorm(e0), v = e.ser.map(q => etVal(e, q)), igual = v.every(x => x === v[0]);
  return v.length === 1 ? etUn(e, v[0]) : igual ? `${v.length} × ${etUn(e, v[0]).replace("\u00a0", " ")}` : etUn(e, v.reduce((a, b) => a + b, 0)); };
/* total da sessão: soma os minutos e os metros das etapas */
const etTot = l => { let sg = 0, me = 0; l.map(etNorm).forEach(e => e.ser.forEach(q => { if (e.reg === "tempo") sg += etVal(e, q); else if (e.reg === "dist") me += etVal(e, q); }));
  return [sg && `${Math.round(sg / 60)} min`, me && (me >= 5000 ? `${km2(me)} km` : `${me} m`)].filter(Boolean).join(" + "); };
/* etapa por tempo: duração somada das repetições e quanto falta, para avisar no fim */
const etDur = e => { const n = etNorm(e); return n.reg === "tempo" ? n.ser.reduce((a, q) => a + etVal(n, q), 0) : 0; };
const etapaTempoTx = () => { const r = S.run, at = r?.lista?.[r.etapa || 0], d = at ? etDur(at) : 0; if (!d) return "";
  const f = Math.ceil(d - (tempoRun() - (r.etIni || 0))); return `Faltam ${mmss(Math.max(0, f))} nesta etapa`; };
/* a etapa passa sozinha quando o tempo dela acaba ou, na natação, quando os metros dela foram nadados. O que passou vale para a próxima */
const etMetros = e => { const n = etNorm(e); return n.reg === "dist" ? n.ser.reduce((a, q) => a + etVal(n, q), 0) : 0; };
function etapaAnda() {
  const r = S.run; if (!r?.lista?.length || r.st !== "gravando" || r.cont) return false;
  const i0 = r.etapa || 0, t = tempoRun(), m = r.k === "natacao" ? cDist(r.k, t) : 0;
  for (let at; at = r.lista[r.etapa || 0];) {
    const d = etDur(at), me = r.k === "natacao" ? etMetros(at) : 0;
    if (d && t - (r.etIni || 0) >= d) { r.etIni = (r.etIni || 0) + d; r.etM = m; }
    else if (me && m - (r.etM || 0) >= me) { r.etM = (r.etM || 0) + me; r.etIni = t; }
    else break;
    r.etapa = (r.etapa || 0) + 1;
  }
  if (r.etapa === i0 || !r.etapa) return false;
  const prox = r.lista[r.etapa]; salvar(); vibrar([30, 80, 30]);
  if (S.tela === "treino" && !campoDeTexto(document.activeElement)) desenhar();
  toast(prox ? `Etapa ${r.etapa + 1}: ${prox.nome}` : "Etapas concluídas"); return true;
}
const etapaMetrosTx = at => { const r = S.run, me = r.k === "natacao" ? etMetros(at) : 0; return me ? `Faltam ${Math.max(0, Math.round(me - (cDist(r.k, tempoRun()) - (r.etM || 0))))} m nesta etapa` : ""; };
function etapasEmCurso() {
  const lista = S.run.lista || [], i = S.run.etapa || 0, atual = lista[i], prox = lista[i + 1];
  if (!lista.length) return "";
  return `<section class="card mt" aria-label="Etapas do treino">
    <p class="s p2">${esc(S.run.nome)} · ${atual ? `Etapa ${i + 1} de ${lista.length}` : (lista.length === 1 ? "Etapa concluída" : `${lista.length} de ${lista.length} etapas`)}</p>
    ${atual ? `<h2 class="mt" id="etapa-atual" tabindex="-1">${esc(atual.nome)}</h2><p class="s">${etTx(atual)}</p>${etDur(atual) ? `<p class="s p2 mt" id="etapa-tempo">${etapaTempoTx()}</p>` : etapaMetrosTx(atual) ? `<p class="s p2 mt">${etapaMetrosTx(atual)}</p>` : ""}
      ${(id => id ? `<details class="mt"><summary>Como fazer</summary>${comoHtml(daBase(id))}</details>` : "")(exDaEt(S.run.pk || S.run.k, atual.nome))}
      ${atual.nota ? `<p class="s p2 mt">${esc(atual.nota)}</p>` : ""}
      ${prox ? `<p class="s p2 mt">A seguir · ${esc(prox.nome)} · ${etTx(prox)}</p>` : ""}
      <button class="btn b2 mt" data-a="runEtapa" data-v="1">Marcar etapa feita</button>` : `<p class="est co mt" tabindex="-1" id="etapa-feita">${I.certo}Etapas concluídas</p>${cConta(cK(), tempoRun(), cDist(cK(), tempoRun())) ? "" : `<p class="s p2 mt">As etapas marcadas ficam guardadas, mas o treino só conta na semana a partir de ${cMinTx(cK())}. Se finalizar antes, dá para salvar como parcial.</p>`}`}
    ${i > 0 ? '<button class="btn b2 mt" data-a="runEtapa" data-v="-1">Voltar uma etapa</button>' : ""}
  </section>`;
}
const temDistanciaSimulada = k => !!CARDIO[k] && !cRegra(k).tempo && !naPiscina(k);
/* só a conta de exemplo, parada no dia fixo, simula a distância. As outras usam o GPS do celular */
const medicaoTx = () => calFixo() ? "Distância e ritmo estimados pelo tempo nesta demonstração." : "Distância, ritmo e trajeto medidos pelo GPS do celular.";

/* ---------- GPS: o trajeto fica em S.run.gps durante o treino e vira um texto curto (rota) no histórico ----------
   gps = { m: metros, sp: [segundos de cada km], km: tempo em que o km atual começou, tr: [trechos de [lat, lng, segundo]], novo: abrir outro trecho } */
const GPS_VMAX = { corrida: 9, bike: 28, natacao: 4 };   // m/s: acima disso é salto do GPS (ou carona)
const GPS_PREC = 35;                                    // metros: leitura pior que isso não entra
const novoGps = () => ({ m: 0, sp: [], km: 0, tr: [], novo: true });
function metrosEntre(a, b) {
  const R = Math.PI / 180, x = Math.sin((b[0] - a[0]) * R / 2), y = Math.sin((b[1] - a[1]) * R / 2);
  return 12742000 * Math.asin(Math.min(1, Math.sqrt(x * x + Math.cos(a[0] * R) * Math.cos(b[0] * R) * y * y)));
}
let gpsLido = null, gpsVigia = null, gpsSt = "procura", gpsSaltos = 0, gpsSalvo = 0, gpsSujo = false, telaLock = null;
function gpsPonto(pos) {
  const r = S.run, c = pos?.coords; if (!r?.gps || !c || !temDistanciaSimulada(r.k)) return;
  if (runVe()) return desenhar();
  if (!(c.accuracy <= GPS_PREC)) return gpsEstado("fraco");
  gpsEstado("ok"); if (!r.gps.sim) ondeP = [c.latitude, c.longitude];
  if (r.st !== "gravando" || r.cont) return;
  const g = r.gps, t = tempoNoModo(r.k, tempoRun()), p = [Math.round(c.latitude * 1e5) / 1e5, Math.round(c.longitude * 1e5) / 1e5, Math.round(t)];
  const ult = g.novo ? null : g.tr.at(-1)?.at(-1);
  if (!ult) { g.tr.push([p]); g.novo = false; gpsSaltos = 0; gpsLido = p; }
  else {
    const d = metrosEntre(ult, p), dt = Math.max(1, t - ult[2]), vmax = GPS_VMAX[r.k] || 9, li = gpsLido || ult;
    /* vale a última leitura, e não só o último ponto: quem ficou parado 5 min não pode aparecer 1 km adiante */
    if (metrosEntre(li, p) / Math.max(1, t - li[2]) > vmax || d / dt > vmax) { if (++gpsSaltos >= 5) g.novo = true; return; }
    gpsSaltos = 0; gpsLido = p;
    if (d < Math.max(5, c.accuracy * .4)) return;   // parado: o GPS balança sem a pessoa andar
    g.tr.at(-1).push(p); g.m += d;
    while (Math.floor(g.m / 1000) > g.sp.length) { g.sp.push(Math.round(t - g.km)); g.km = t; }
  }
  gpsSujo = true;
  if (Date.now() - gpsSalvo > 8000) gpsGuarda();
  mapaTrajeto("run", g.tr);
}
function gpsGuarda() { if (!gpsSujo) return; gpsSujo = false; gpsSalvo = Date.now(); salvar(); }
const GPS_TX = { procura: ["pe", "Procurando o GPS"], ok: ["co", "GPS ligado"], fraco: ["pe", "Sinal fraco. Vá para um lugar aberto"], negado: ["pe", "Localização bloqueada"], sem: ["pe", "Este aparelho não informa a localização"], sim: ["pe", "Percurso simulado"] };
const gpsHtml = () => { const st = S.run?.gps?.sim ? "sim" : gpsSt, [cl, tx] = GPS_TX[st];
  return `<span class="est ${cl}">${st === "ok" ? I.certo : I.relogio}${tx}</span>${st === "negado" ? `<button class="lk" data-a="gpsTenta">Tentar de novo</button>${window.poteNativo ? '<button class="lk" data-a="lembAjustes">Abrir ajustes</button>' : ""}<span class="s p2">Permita a localização para medir a distância. Sem ela, este treino não conta para a meta.</span>` : ""}`; };
function gpsEstado(st) { if (st === gpsSt) return; gpsSt = st; const e = $("#gps-st"); if (e) e.innerHTML = gpsHtml(); if (st === "negado") dizer("Localização bloqueada"); }
/* liga o GPS só enquanto grava ao ar livre, e só na aba visível do app */
function gpsAcerta() {
  const r = S.run, quer = !!r?.gps && !r.gps.sim && r.st === "gravando" && temDistanciaSimulada(r.k) && !window.poteInativo;
  if (r?.gps?.sim && r.st === "gravando" && !r.cont && window.POTE_SIM && !window.poteInativo) {
    const [latitude, longitude] = window.POTE_SIM.percurso(runCalc(tempoRun()).m);
    gpsPonto({ coords: { latitude, longitude, accuracy: 5 } });
  }
  if (!quer) {
    if (gpsVigia !== null) { navigator.geolocation.clearWatch(gpsVigia); gpsVigia = null; gpsGuarda(); }
    if (telaLock) { telaLock.release?.().catch?.(() => {}); telaLock = null; }
    if (!r) gpsSt = "procura";
    return;
  }
  if (gpsVigia !== null || gpsSt === "negado") return;
  const geo = typeof navigator !== "undefined" && navigator.geolocation;
  if (!geo) return gpsEstado("sem");
  gpsVigia = geo.watchPosition(gpsPonto, e => {
    if (e.code !== 1) return gpsEstado("fraco");
    geo.clearWatch(gpsVigia); gpsVigia = null; gpsEstado("negado");
  }, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
  telaAcesa();
}
/* a tela acesa mantém o GPS: com o celular bloqueado, a página para de receber a localização */
async function telaAcesa() { try { telaLock = await navigator.wakeLock?.request("screen") || null; } catch (e) { telaLock = null; } }
document.addEventListener("visibilitychange", () => { if (document.hidden) gpsGuarda(); else if (gpsVigia !== null) telaAcesa(); });
window.addEventListener?.("pagehide", () => gpsGuarda());

/* rota no histórico: menos pontos (o desenho muda no máximo 6 m) e o formato compacto de polilinha */
function simplificaTrecho(L, tol = 6) {
  if (L.length < 3) return L;
  const k = 111320, cx = Math.cos(L[0][0] * Math.PI / 180) * k, P = L.map(p => [p[1] * cx, p[0] * k]), fica = new Set([0, L.length - 1]), pilha = [[0, L.length - 1]];
  while (pilha.length) {
    const [a, b] = pilha.pop(), [ax, ay] = P[a], dx = P[b][0] - ax, dy = P[b][1] - ay, q = dx * dx + dy * dy; let mx = 0, im = -1;
    for (let i = a + 1; i < b; i++) { const u = q ? Math.max(0, Math.min(1, ((P[i][0] - ax) * dx + (P[i][1] - ay) * dy) / q)) : 0, d = Math.hypot(P[i][0] - ax - u * dx, P[i][1] - ay - u * dy); if (d > mx) { mx = d; im = i; } }
    if (mx > tol) { fica.add(im); pilha.push([a, im], [im, b]); }
  }
  return L.filter((_, i) => fica.has(i));
}
const rotaTexto = tr => tr.map(L => { let a = 0, b = 0; const n = v => { v = v < 0 ? ~(v << 1) : v << 1; let o = ""; while (v >= 32) { o += String.fromCharCode((32 | v & 31) + 63); v >>= 5; } return o + String.fromCharCode(v + 63); };
  return simplificaTrecho(L).map(p => { const x = Math.round(p[0] * 1e5), y = Math.round(p[1] * 1e5), o = n(x - a) + n(y - b); a = x; b = y; return o; }).join(""); }).filter(Boolean).join(" ");
const rotaTrechos = txt => String(txt || "").split(" ").filter(Boolean).map(L => { const v = []; let x = 0, d = 0; for (const c of L) { const q = c.charCodeAt(0) - 63; x |= (q & 31) << d; d += 5; if (q < 32) { v.push(x & 1 ? ~(x >> 1) : x >> 1); x = d = 0; } }
  const P = []; let a = 0, b = 0; for (let i = 0; i + 1 < v.length; i += 2) { a += v[i]; b += v[i + 1]; P.push([a / 1e5, b / 1e5]); } return P; });

/* ---------- ruas: a linha do trajeto segue a rua quando há uma perto; em parques e trilhas, fica o que o GPS desenhou ----------
   As ruas vêm dos mesmos blocos do mapa (OpenFreeMap) e o encaixe é feito no aparelho: o trajeto não sai dele.
   A distância e a rota guardada continuam sendo as do GPS; o encaixe muda só o desenho. */
const RUA_FONTE = "https://tiles.openfreemap.org/planet", RUA_Z = 14, RUA_PASSO = 15, RUA_RAIO = 30;
const RUA_CLASSES = new Set(["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "busway"]);
/* lê a camada de ruas de um bloco vetorial (formato MVT): [{ p: [[lat, lng]], ponte }] */
function ruasDoBloco(buf, tx, ty) {
  const B = new Uint8Array(buf), txt = new TextDecoder(), saida = [];
  const vi = c => { let v = 0, m = 1, b; do { b = B[c.i++]; v += (b & 127) * m; m *= 128; } while (b > 127); return v; };
  const campos = (i, fim, f) => { const c = { i }; while (c.i < fim) { const k = vi(c), t = k & 7; if (t === 2) { const n = vi(c); f(k >> 3, c.i, c.i + n); c.i += n; } else if (t === 0) f(k >> 3, vi(c)); else c.i += t === 1 ? 8 : 4; } };
  const lista = (i, fim) => { const c = { i }, L = []; while (c.i < fim) L.push(vi(c)); return L; };
  campos(0, B.length, (n, i, fim) => {
    if (n !== 3) return;
    let nome = "", ext = 4096; const fs = [], ks = [], vs = [];
    campos(i, fim, (q, a, b) => { if (q === 1) nome = txt.decode(B.subarray(a, b)); else if (q === 2) fs.push([a, b]); else if (q === 3) ks.push(txt.decode(B.subarray(a, b))); else if (q === 4) { let v; campos(a, b, (z, x, y) => { v = z === 1 ? txt.decode(B.subarray(x, y)) : x; }); vs.push(v); } else if (q === 5) ext = a; });
    if (nome !== "transportation") return;
    const N = 2 ** RUA_Z, geo = (x, y) => [Math.atan(Math.sinh(Math.PI * (1 - 2 * (ty + y / ext) / N))) * 180 / Math.PI, (tx + x / ext) / N * 360 - 180];
    for (const [a, b] of fs) {
      const p = {}; let tipo = 0, g = [];
      campos(a, b, (q, x, y) => { if (q === 2) { const t = lista(x, y); for (let j = 0; j < t.length; j += 2) p[ks[t[j]]] = vs[t[j + 1]]; } else if (q === 3) tipo = x; else if (q === 4) g = lista(x, y); });
      if (tipo !== 2 || !RUA_CLASSES.has(p.class) || p.brunnel === "tunnel") continue;
      let x = 0, y = 0, L = null;
      for (let j = 0; j < g.length;) { const cmd = g[j] & 7, n = g[j++] >> 3;
        for (let q = 0; q < n && cmd !== 7; q++) { x += g[j] >> 1 ^ -(g[j] & 1); y += g[j + 1] >> 1 ^ -(g[j + 1] & 1); j += 2; if (cmd === 1) saida.push(L = { p: [], ponte: p.brunnel === "bridge" }); L.p.push(geo(x, y)); } }
    }
  });
  return saida;
}
/* encaixa os trechos do GPS nas ruas: escolhe a sequência de ruas mais provável, com a opção "fora da rua" em cada ponto */
function encaixaRuas(tr, linhas) {
  const p0 = tr.flat()[0]; if (!p0 || !linhas.length) return tr;
  const K = 111320, CX = Math.cos(p0[0] * Math.PI / 180) * K, m = p => [(p[1] - p0[1]) * CX, (p[0] - p0[0]) * K], volta = q => [p0[0] + q[1] / K, p0[1] + q[0] / CX];
  const cel = (x, y, t) => Math.floor(x / t) + "," + Math.floor(y / t);
  /* pontos a cada 15 m */
  const passos = tr.map(L => { const P = L.map(m), R = [P[0]]; let falta = RUA_PASSO;
    for (let i = 1; i < P.length; i++) { let [x, y] = P[i - 1]; const [bx, by] = P[i]; let d = Math.hypot(bx - x, by - y);
      while (d >= falta && d > 0) { x += (bx - x) * falta / d; y += (by - y) * falta / d; R.push([x, y]); d = Math.hypot(bx - x, by - y); falta = RUA_PASSO; } falta -= d; }
    const f = P.at(-1), u = R.at(-1); if (P.length > 1 && Math.hypot(f[0] - u[0], f[1] - u[1]) > 1) R.push(f); return R; });
  const perto = new Set(); passos.flat().forEach(([x, y]) => { for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) perto.add(cel(x + i * 50, y + j * 50, 50)); });
  const caminha = (a, b, f) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20)), v = new Set(); for (let i = 0; i <= n; i++) { const c = cel(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 50); if (!v.has(c)) { v.add(c); f(c); } } };
  /* segmentos de rua por perto, cortados nos cruzamentos */
  const segs = [], grade = new Map();
  for (const l of linhas) { const P = l.p.map(m); for (let i = 1; i < P.length; i++) { const s = { a: P[i - 1], b: P[i], ponte: l.ponte, c: [0, 1] }; let ok = false; caminha(s.a, s.b, c => { ok ||= perto.has(c); });
    if (ok && Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) > .05) { segs.push(s); caminha(s.a, s.b, c => { (grade.get(c) || grade.set(c, []).get(c)).push(s); }); } } }
  const noSeg = (q, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))), x = a[0] + u * dx, y = a[1] + u * dy; return { u, x, y, d: Math.hypot(q[0] - x, q[1] - y) }; };
  for (const L of grade.values()) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const s = L[i], t = L[j];
    for (const [q, r] of [[s, t], [t, s]]) for (const pt of [q.a, q.b]) { const z = noSeg(pt, r.a, r.b); if (z.d < 1.5) r.c.push(z.u); }
    if (s.ponte || t.ponte) continue;
    const rx = s.b[0] - s.a[0], ry = s.b[1] - s.a[1], sx = t.b[0] - t.a[0], sy = t.b[1] - t.a[1], den = rx * sy - ry * sx; if (Math.abs(den) < 1e-6) continue;
    const u = ((t.a[0] - s.a[0]) * sy - (t.a[1] - s.a[1]) * sx) / den, w = ((t.a[0] - s.a[0]) * ry - (t.a[1] - s.a[1]) * rx) / den; if (u > 0 && u < 1 && w > 0 && w < 1) { s.c.push(u); t.c.push(w); } }
  const nos = [], viz = [], noG = new Map(), no = q => { const x = Math.floor(q[0] / 1.5), y = Math.floor(q[1] / 1.5);
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const n of noG.get(x + i + "," + (y + j)) || []) if (Math.hypot(nos[n][0] - q[0], nos[n][1] - q[1]) < 1.5) return n;
    nos.push(q); viz.push([]); const c = x + "," + y; (noG.get(c) || noG.set(c, []).get(c)).push(nos.length - 1); return nos.length - 1; };
  const gradeE = new Map();
  for (const s of segs) { const c = [...new Set(s.c)].sort((a, b) => a - b).map(u => no([s.a[0] + (s.b[0] - s.a[0]) * u, s.a[1] + (s.b[1] - s.a[1]) * u]));
    for (let i = 1; i < c.length; i++) { const a = c[i - 1], b = c[i]; if (a === b) continue; const n = Math.hypot(nos[b][0] - nos[a][0], nos[b][1] - nos[a][1]), e = { a, b, n }; viz[a].push([b, n]); viz[b].push([a, n]); caminha(nos[a], nos[b], q => (gradeE.get(q) || gradeE.set(q, []).get(q)).push(e)); } }
  /* menor caminho pelas ruas, só até o limite */
  const alcance = (c, lim) => { const D = new Map([[c.e.a, c.u * c.e.n]]), V = new Map([[c.e.a, -1], [c.e.b, -1]]), fila = [c.e.a, c.e.b], ok = new Set(); D.set(c.e.b, (1 - c.u) * c.e.n);
    while (fila.length) { let k = 0; for (let i = 1; i < fila.length; i++) if (D.get(fila[i]) < D.get(fila[k])) k = i; const n = fila.splice(k, 1)[0]; if (ok.has(n)) continue; ok.add(n); const d = D.get(n); if (d > lim) break;
      for (const [o, w] of viz[n]) if (d + w < (D.get(o) ?? 1e9)) { D.set(o, d + w); V.set(o, n); fila.push(o); } }
    return { D, V }; };
  const FORA = 2.6, TROCA = 5;
  return passos.map((P, qual) => {
    if (P.length < 3) return tr[qual];
    const est = [], custo = [], de = [];
    P.forEach((q, i) => {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], dn = Math.hypot(dx, dy) || 1, vistos = new Set(), C = [];
      for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (const e of gradeE.get(cel(q[0] + x * RUA_RAIO, q[1] + y * RUA_RAIO, 50)) || []) { if (vistos.has(e)) continue; vistos.add(e); const z = noSeg(q, nos[e.a], nos[e.b]); if (z.d > RUA_RAIO) continue;
        const sen = (dx * (nos[e.b][1] - nos[e.a][1]) - dy * (nos[e.b][0] - nos[e.a][0])) / dn / e.n; C.push({ e, u: z.u, x: z.x, y: z.y, k: (z.d / 13) ** 2 / 2 + 1.5 * sen * sen }); }
      const L = C.sort((s, t) => s.k - t.k).slice(0, 6).concat({ x: q[0], y: q[1], k: FORA }); est.push(L);
      if (!i) { custo.push(L.map(s => s.k)); de.push(L.map(() => -1)); return; }
      const ant = est[i - 1], dg = Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]), lim = dg * 2 + 60; ant.forEach(s => { if (s.e) s.al ||= alcance(s, lim); });
      const cu = [], dd = [];
      L.forEach(t => { let mk = Infinity, mi = 0;
        ant.forEach((s, j) => { let k = custo[i - 1][j]; if (!s.e !== !t.e) k += TROCA; else if (s.e) { let r = s.e === t.e ? Math.abs(s.u - t.u) * s.e.n : Infinity;
            r = Math.min(r, (s.al.D.get(t.e.a) ?? 1e9) + t.u * t.e.n, (s.al.D.get(t.e.b) ?? 1e9) + (1 - t.u) * t.e.n); if (r > lim) return; k += Math.abs(r - dg) / 6; }
          if (k < mk) { mk = k; mi = j; } }); cu.push(mk + t.k); dd.push(mi); });
      custo.push(cu); de.push(dd);
    });
    const cam = []; let j = custo.at(-1).indexOf(Math.min(...custo.at(-1))); for (let i = P.length - 1; i >= 0; i--) { cam.unshift(est[i][j]); j = de[i][j]; }
    const S = [[cam[0].x, cam[0].y]];
    for (let i = 1; i < cam.length; i++) { const s = cam[i - 1], t = cam[i];
      if (s.e && t.e && s.e !== t.e) { const da = (s.al.D.get(t.e.a) ?? 1e9) + t.u * t.e.n, db = (s.al.D.get(t.e.b) ?? 1e9) + (1 - t.u) * t.e.n, meio = []; for (let n = da < db ? t.e.a : t.e.b; n !== -1 && n !== undefined; n = s.al.V.get(n)) meio.unshift(nos[n]); S.push(...meio); }
      S.push([t.x, t.y]); }
    /* tira idas e voltas de poucos metros nas esquinas */
    const R = []; for (const q of S) { while (R.length > 1 && Math.hypot(R.at(-2)[0] - q[0], R.at(-2)[1] - q[1]) < 2 && Math.hypot(R.at(-1)[0] - q[0], R.at(-1)[1] - q[1]) < 25) R.pop(); if (!R.length || Math.hypot(R.at(-1)[0] - q[0], R.at(-1)[1] - q[1]) > .5) R.push(q); }
    return R.length > 1 ? R.map(volta) : tr[qual];
  });
}
let ruaFonte = null, ruaVez = 0; const ruaBlocos = new Map(), ruaFeitas = new Map();
async function ruasPerto(tr) {
  const N = 2 ** RUA_Z, chaves = new Set();
  tr.forEach(L => L.forEach((p, i) => { const a = L[i - 1] || p, n = Math.max(1, Math.ceil(metrosEntre(a, p) / 400)); for (let j = 0; j <= n; j++) { const la = (a[0] + (p[0] - a[0]) * j / n) * Math.PI / 180, lo = a[1] + (p[1] - a[1]) * j / n; chaves.add(Math.floor((lo + 180) / 360 * N) + "/" + Math.floor((1 - Math.asinh(Math.tan(la)) / Math.PI) / 2 * N)); } }));
  if (!chaves.size || chaves.size > 60) return [];
  const busca = u => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); return fetch(u, { signal: c.signal }).finally(() => clearTimeout(t)); };
  if (ruaBlocos.size > 120) ruaBlocos.clear();
  ruaFonte ||= busca(RUA_FONTE).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => j.tiles[0]); ruaFonte.catch(() => { ruaFonte = null; });
  const url = await ruaFonte;
  const L = await Promise.all([...chaves].map(c => { if (!ruaBlocos.has(c)) { const [x, y] = c.split("/"), q = busca(url.replace("{z}", RUA_Z).replace("{x}", x).replace("{y}", y)).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => ruasDoBloco(b, +x, +y)); q.catch(() => ruaBlocos.delete(c)); ruaBlocos.set(c, q); } return ruaBlocos.get(c); }));
  return L.flat();
}
/* a conta das ruas roda em outra linha de execução (Worker), para não travar a tela. Sem Worker, roda aqui mesmo */
let ruaObra = null, ruaSemObra = typeof Worker !== "function" || typeof Blob !== "function", ruaN = 0; const ruaEspera = new Map();
const ruaAqui = async tr => { const L = await ruasPerto(tr), t = Date.now(); return { tr: encaixaRuas(tr, L), ms: Date.now() - t }; };
function ruaCalcula(tr) {
  if (!ruaSemObra && !ruaObra) try {
    const fonte = `const RUA_FONTE = ${JSON.stringify(RUA_FONTE)}, RUA_Z = ${RUA_Z}, RUA_PASSO = ${RUA_PASSO}, RUA_RAIO = ${RUA_RAIO}, RUA_CLASSES = new Set(${JSON.stringify([...RUA_CLASSES])}), metrosEntre = ${metrosEntre}, ruaBlocos = new Map(); let ruaFonte = null;
${ruasDoBloco}\n${encaixaRuas}\n${ruasPerto}\nconst ruaAqui = ${ruaAqui};
onmessage = e => ruaAqui(e.data.tr).then(r => postMessage({ n: e.data.n, r }), () => postMessage({ n: e.data.n }));`;
    const url = URL.createObjectURL(new Blob([fonte], { type: "text/javascript" }));
    ruaObra = new Worker(url);
    ruaObra.onmessage = ({ data }) => { const q = ruaEspera.get(data.n); ruaEspera.delete(data.n); if (q) data.r ? q.ok(data.r) : q.no(); };
    ruaObra.onerror = () => { ruaSemObra = true; ruaObra = null; for (const q of ruaEspera.values()) ruaAqui(q.tr).then(q.ok, q.no); ruaEspera.clear(); };
  } catch (e) { ruaSemObra = true; ruaObra = null; }
  if (ruaSemObra) return ruaAqui(tr);
  return new Promise((ok, no) => { ruaEspera.set(++ruaN, { ok, no, tr }); ruaObra.postMessage({ n: ruaN, tr }); });
}
/* o que desenhar agora: o trajeto já encaixado, ou o do GPS enquanto as ruas não chegam */
let ruaRun = null; const ruaIndo = new Set(); const mapaSolto = new Set();
function ruaDe(chave, tr) {
  if (mapaSolto.has(chave)) return tr;
  if (chave !== "run") return ruaFeitas.get(rotaTexto(tr)) || tr;
  if (!ruaRun || ruaRun.ini !== tr[0]?.[0]) return tr;
  return tr.map((L, i) => ruaRun.tr[i] ? ruaRun.tr[i].concat(L.slice(ruaRun.n[i])) : L);
}
async function ruaPede(chave, tr) {
  if (mapaSolto.has(chave) || !tr.some(L => L.length > 2)) return;
  const vivo = chave === "run", id = vivo ? "" : rotaTexto(tr), vez = Date.now();
  if (vivo ? vez < ruaVez || ruaIndo.has(id) : ruaFeitas.has(id) || ruaIndo.has(id)) return;
  if (vivo) ruaVez = vez + 8000;
  const copiaTr = tr.map(L => L.slice()), ini = tr[0][0]; ruaIndo.add(id);
  try {
    const { tr: feito, ms } = await ruaCalcula(copiaTr);
    if (vivo) { ruaRun = { ini, n: copiaTr.map(L => L.length), tr: feito }; ruaVez = Date.now() + Math.max(8000, 20 * ms); if (!S.run?.gps || S.run.gps.tr[0]?.[0] !== ini) return; }
    else ruaFeitas.set(id, feito);
    if (mapaVaga()?.dataset?.mapa === chave) mapaPinta(chave, ruaDe(chave, vivo ? S.run.gps.tr : tr));
  } catch (e) { /* sem internet: fica o trajeto do GPS */ } finally { ruaIndo.delete(id); }
}

/* ---------- mapa: MapLibre com o OpenFreeMap (grátis, sem chave, com crédito ao OpenStreetMap) ----------
   Um mapa só, que muda de lugar na página. Embaixo dele fica o mesmo trajeto em SVG, para quando não há internet. */
const MAPA_LIB = "https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.2/dist/maplibre-gl";
const mapaEstilo = () => `https://tiles.openfreemap.org/styles/${document.documentElement.dataset.tema === "claro" ? "positron" : "dark"}`;
let mapaCarga = null, mapaNao = false, mapaFolga = 0, mapa = null, mapaEl = null, mapaChave = "", mapaTemaAt = "", mapaDados = {}, mapaMexeu = 0;
function trajetoSvg(tr) {
  const L = tr.flat(); if (!L.length) return "";
  const cx = Math.cos(L[0][0] * Math.PI / 180), xs = L.map(p => p[1] * cx), ys = L.map(p => -p[0]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  const e = Math.min(310 / (w || 1e-9), 212 / (h || 1e-9), 4e5), P = p => [(179 + (p[1] * cx - x0 - w / 2) * e).toFixed(1), (130 + (-p[0] - y0 - h / 2) * e).toFixed(1)], f = P(L.at(-1)), i = P(L[0]);
  return `${tr.map(q => `<polyline points="${q.map(p => P(p).join()).join(" ")}" fill="none" stroke="var(--dado-l)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}${L.length > 1 ? `<circle cx="${i[0]}" cy="${i[1]}" r="6" fill="var(--sup)" stroke="var(--dado-l)" stroke-width="3"/>` : ""}<circle cx="${f[0]}" cy="${f[1]}" r="8" fill="var(--dado-f)" stroke="var(--sup)" stroke-width="3"/>`;
}
function mapaHtml(chave, tr, k = "corrida") {
  mapaSolto[k === "natacao" || chave === "aqui" ? "add" : "delete"](chave);
  ruaPede(chave, tr); tr = ruaDe(chave, tr);
  mapaDados = { ...(chave === "run" ? {} : { run: mapaDados.run }), [chave]: tr };
  return `<div class="mapa" data-mapa="${chave}" role="img" aria-label="Mapa com o trajeto"><svg viewBox="0 0 358 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${trajetoSvg(tr)}</svg></div>`;
}
const mapaVaga = () => dlg.open && $(".mapa", dlg) || $("#tela .mapa");
const mapaGeo = tr => { const c = p => [p[1], p[0]], L = tr.flat(), pt = (p, k) => ({ type: "Feature", properties: { k }, geometry: { type: "Point", coordinates: c(p) } });
  return { type: "FeatureCollection", features: [{ type: "Feature", properties: { k: "linha" }, geometry: { type: "MultiLineString", coordinates: tr.filter(q => q.length > 1).map(q => q.map(c)) } }].concat(L.length > 1 ? [pt(L[0], "ini")] : [], L.length ? [pt(L.at(-1), "fim")] : []) }; };
function mapaCamadas() {
  const est = getComputedStyle(document.documentElement), cor = v => est.getPropertyValue(v).trim(), so = k => ["==", ["get", "k"], k], tr = mapaDados[mapaChave] || [];
  if (mapa.getSource("trajeto")) return;
  mapa.addSource("trajeto", { type: "geojson", data: mapaGeo(tr) });
  const junta = { "line-join": "round", "line-cap": "round" };
  mapa.addLayer({ id: "tr-borda", type: "line", source: "trajeto", filter: so("linha"), layout: junta, paint: { "line-color": cor("--fundo"), "line-width": 8, "line-opacity": .7 } });
  mapa.addLayer({ id: "tr-linha", type: "line", source: "trajeto", filter: so("linha"), layout: junta, paint: { "line-color": cor("--dado"), "line-width": 5 } });
  mapa.addLayer({ id: "tr-ini", type: "circle", source: "trajeto", filter: so("ini"), paint: { "circle-radius": 6, "circle-color": cor("--fundo"), "circle-stroke-width": 3, "circle-stroke-color": cor("--dado") } });
  mapa.addLayer({ id: "tr-fim", type: "circle", source: "trajeto", filter: so("fim"), paint: { "circle-radius": 8, "circle-color": cor("--acao"), "circle-stroke-width": 3, "circle-stroke-color": cor("--fundo") } });
  mapaEl.classList.add("mapa-ok");
}
function mapaEnquadra(anima) {
  const L = (mapaDados[mapaChave] || []).flat(); if (!mapa || !L.length) return;
  if (mapaChave === "run") {
    if (Date.now() - mapaMexeu < 10000) return;
    /* ao vivo, o mapa só anda quando a posição sai do meio da tela: animar a cada ponto do GPS gastava bateria e travava */
    const c = [L.at(-1)[1], L.at(-1)[0]], q = mapa.project(c), w = mapaEl.clientWidth, h = mapaEl.clientHeight;
    if (anima && mapa.getZoom() >= 15 && Math.abs(q.x - w / 2) < w * .25 && Math.abs(q.y - h / 2) < h * .22) return;
    mapa[anima ? "easeTo" : "jumpTo"]({ center: c, zoom: Math.max(15, mapa.getZoom()) }); return;
  }
  const la = L.map(p => p[0]), lo = L.map(p => p[1]);
  mapa.fitBounds([[Math.min(...lo), Math.min(...la)], [Math.max(...lo), Math.max(...la)]], { padding: { top: 28, left: 28, right: 28, bottom: 60 }, maxZoom: 16, animate: false });
}
/* devolve a memória do mapa: aba escondida do app, ou quando o celular derruba o desenho */
function mapaSolta() { const m = mapa, e = mapaEl; mapa = mapaEl = null; mapaChave = mapaTemaAt = ""; try { m?.remove(); } catch (x) {} e?.remove(); }
/* montar o mapa é pesado: primeiro a tela aparece e responde ao toque, depois ele entra */
const mapaPausa = () => new Promise(ok => setTimeout(() => typeof requestIdleCallback === "function" ? requestIdleCallback(ok, { timeout: 500 }) : ok(), 120));
async function mapaAcerta() {
  if (window.poteInativo || mapaNao) return;
  const vaga = mapaVaga(); if (!vaga || !vaga.dataset.mapa || !vaga.appendChild) return;
  const chave = vaga.dataset.mapa, tr = mapaDados[chave] || []; if (!tr.length) return;
  try {
    if (!mapa) { await mapaPausa(); if (mapaVaga() !== vaga || window.poteInativo) return; }
    mapaCarga ||= new Promise((ok, no) => {
      if (!$("#mapa-css")) { const css = document.createElement("link"); css.id = "mapa-css"; css.rel = "stylesheet"; css.href = MAPA_LIB + ".css"; document.head.appendChild(css); }
      const js = document.createElement("script"); js.src = MAPA_LIB + ".js"; js.onload = () => ok(window.maplibregl); js.onerror = () => { js.remove(); mapaCarga = null; no(); }; document.head.appendChild(js);
    });
    const lib = await mapaCarga; if (mapaVaga() !== vaga || window.poteInativo) return;
    const estilo = mapaEstilo(), outro = mapaChave !== chave; mapaChave = chave;
    if (!mapa) {
      mapaEl = document.createElement("div"); mapaEl.className = "mapa-gl"; vaga.appendChild(mapaEl); mapaTemaAt = estilo;
      const p = tr.flat().at(-1);
      mapa = new lib.Map({ container: mapaEl, style: estilo, center: [p[1], p[0]], zoom: 15, attributionControl: { compact: true }, cooperativeGestures: true, dragRotate: false, pitchWithRotate: false, fadeDuration: 0,
        pixelRatio: Math.min(2, window.devicePixelRatio || 1), validateStyle: false, refreshExpiredTiles: false, renderWorldCopies: false,
        locale: { "CooperativeGesturesHandler.MobileHelpText": "Use dois dedos para mover o mapa", "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl e a rolagem para aproximar", "CooperativeGesturesHandler.MacHelpText": "Use ⌘ e a rolagem para aproximar", "AttributionControl.ToggleAttribution": "Créditos do mapa", "Map.Title": "Mapa" } });
      mapa.touchZoomRotate.disableRotation();
      mapa.on("style.load", mapaCamadas);
      mapa.on("dragstart", () => { mapaMexeu = Date.now(); });
      mapa.on("error", () => {});
      const este = mapa; mapa.on("webglcontextlost", () => setTimeout(() => { if (mapa === este && este.getCanvas().getContext("webgl2")?.isContextLost()) { mapaSolta(); mapaAcerta(); } }, 1500));
      mapaEnquadra();
      return;
    }
    if (mapaEl.parentNode !== vaga) { vaga.appendChild(mapaEl); if (mapa.getCanvas().style.width !== mapaEl.clientWidth + "px") mapa.resize(); }
    if (mapaTemaAt !== estilo) { mapaTemaAt = estilo; mapaEl.classList.remove("mapa-ok"); mapa.setStyle(estilo, { diff: false }); }
    mapa.getSource("trajeto")?.setData(mapaGeo(tr));
    if (outro) { mapaMexeu = 0; mapaEnquadra(); }
  } catch (e) { if (mapaEl && !mapa) { mapaEl.remove(); mapaEl = null; mapaNao = true; } }   // sem mapa, fica o desenho do trajeto
}
window.addEventListener?.("online", () => { if (S.run) ruaVez = 0; mapaAcerta(); });
function mapaTrajeto(chave, tr) { ruaPede(chave, tr); mapaPinta(chave, ruaDe(chave, tr)); }
function mapaPinta(chave, tr) {
  mapaDados[chave] = tr;
  const vaga = mapaVaga(); if (!vaga || vaga.dataset.mapa !== chave) return;
  /* o desenho simples fica embaixo do mapa: só vale refazer quando o mapa não está na frente */
  if (!mapa || mapaEl.parentNode !== vaga || !mapaEl.classList.contains("mapa-ok")) { const svg = $("svg", vaga); if (svg) svg.innerHTML = trajetoSvg(tr); }
  if (!mapa || mapaEl.parentNode !== vaga) return void mapaAcerta();
  mapa.getSource("trajeto")?.setData(mapaGeo(tr)); if (chave === "run") mapaEnquadra(true);
}
/* trajeto de um treino do histórico; nos dados simulados, um percurso fictício */
const trajetoDe = h => h.rota ? rotaTrechos(h.rota) : simAnos && !h.gps && !h.manual && h.m > 0 && (h.tipo === "run" || h.tipo === "bike") ? window.POTE_SIM.trajeto(h) : [];
function sessaoGpsHtml(h, msg = "") {
  const k = TIPO_K(h.tipo), sp = h.sp || [], pior = Math.max(1, ...sp);
  return `${mapaHtml("h" + (h.o ?? "fim"), trajetoDe(h), k)}
    <div class="kpi"><div><span class="s p2">Distância</span><b>${k === "natacao" ? fmtKg(h.m) : km2(h.m)}</b><span class="s p2">${k === "natacao" ? "m" : "km"}</span></div><div><span class="s p2">Tempo</span><b>${mmss(h.t)}</b></div><div><span class="s p2">${k === "bike" ? "Velocidade" : "Ritmo"}</span><b>${k === "bike" ? (h.m / 1000 / (h.t / 3600 || 1)).toFixed(1).replace(".", ",") : k === "natacao" ? mmss(h.t / (h.m / 100 || 1)) : ritmoV(h.t, h.m)}</b><span class="s p2">${cRitmoUn(k)}</span></div></div>
    ${sp.length ? `<h3 class="mt2">Cada km</h3><ol class="voltas-km">${sp.map((q, i) => `<li><span class="s p2">Km ${i + 1}</span><i style="width:${Math.max(8, q / pior * 100)}%"></i><b>${mmss(q)}</b></li>`).join("")}</ol>` : ""}
    ${msg ? `<p class="s mt2">${msg}</p>` : ""}${FECHAR}`;
}
function corrida() {
  const k = cK(), C = CARDIO[k];
  if (!S.run) {
    return LIVRES[k] ? livreTela(k) : treinosAba(k);
  }
  const t = tempoRun(), c = runMedida(t), m = cDist(k, t), R = cRegra(k), g = S.run.st === "gravando", pisc = S.run.pisc || 25, voltas = S.run.voltas || 0;
  return `<div class="linha mt"><h1 tabindex="-1" style="font-size:var(--t-l)">${cNome(k)}</h1><span class="est ${g ? "co" : "pe"}" id="rst">${runCont() ? `${I.relogio}Começa em ${runCont()}` : g ? I.marcado + "Gravando" : I.relogio + "Pausada"}</span></div>
    ${runCont() ? '<button class="lk" data-a="runJa">Começar agora</button>' : ""}
    ${MODOS_C[k]?.length > 1 ? `<div class="abas" role="group" aria-label="Onde você ${k === "natacao" ? "nada" : "está"}">${MODOS_C[k].map(([v, l]) => `<button data-a="runModo" data-v="${v}" aria-pressed="${cModo(k) === v}">${l}</button>`).join("")}</div>` : ""}
    ${!temDistanciaSimulada(k) ? "" : S.run.gps ? `<div class="gps-st s" id="gps-st" role="status">${gpsHtml()}</div>` : `<p class="s p2 mt">${medicaoTx()}</p>`}
    ${R.tempo ? `<p class="dist"><span class="big n" id="rd">${cMostra(k, t, m)}</span><span class="p2">de tempo</span></p>${k === "bike" ? '<p class="s p2">Na bike parada, o treino conta pelo tempo pedalado.</p>' : k === "corrida" ? '<p class="s p2">Na esteira, o treino conta pelo tempo. No fim, dá para anotar a distância do painel.</p>' : ""}` : `<p class="dist"><span class="big n" id="rd">${cMostra(k, t, m)}</span><span class="p2">${cUn(k)}</span></p>
    <div class="kpi"><div><span class="s p2">${S.run.temposModo ? "Tempo no modo" : "Tempo"}</span><b id="rt">${mmss(tempoNoModo(k, t))}</b></div><div><span class="s p2">${k === "bike" ? "Velocidade média" : "Ritmo médio"}</span><b id="rp">${cRitmo(k, t, m)}</b><span class="s p2">${cRitmoUn(k)}</span></div>${k === "corrida" ? `<div><span class="s p2">Km atual</span><b id="rk">${ritmoV(c.resto, c.m % 1000)}</b><span class="s p2">min/km</span></div>` : ""}</div>`}
    ${naPiscina(k) ? `<section class="card mt" aria-label="Piscinas nadadas"><div class="abas" role="group" aria-label="Tamanho da piscina">${[25, 50].map(p => `<button data-a="runPiscTam" data-v="${p}" aria-pressed="${pisc === p}" aria-label="Piscina de ${p} m">${p} m</button>`).join("")}</div>
      <div class="duas mt"><button class="btn b2" data-a="runPis" data-v="-1"${voltas || S.run?.m0 ? "" : " disabled"}>Tirar 1</button><button class="btn" data-a="runPis" data-v="1">+1 piscina</button></div>
      <p class="s p2 mt"><b id="rv">${voltas} ${voltas === 1 ? "piscina" : "piscinas"}</b> de ${pisc} m${S.run?.m0 ? `, mais ${S.run.m0} m antes da troca de piscina` : ""}. Toque a cada piscina nadada, de uma borda à outra.</p></section>` : ""}
    <div class="rmeta" id="rmeta">${rMeta(t, m)}</div>${S.run.extra ? incluiHojeBt(k) : ""}
    ${etapasEmCurso()}
    ${!temDistanciaSimulada(k) ? "" : S.run.gps ? `${mapaHtml("run", S.run.gps.tr, k)}<p class="s p2 mt">Deixe o app aberto e a tela acesa: com o celular bloqueado, o GPS para.</p>` : k === "natacao" ? "" : rota(m)}
    ${S.run.auto ? `<p class="erro" role="alert">A gravação pausou sozinha depois de ${RUN_MAX / 3600} horas.</p>` : ""}
    <div class="duas rbarra"><button class="btn${runCont() ? " b2" : ""}" data-a="${g ? "runPausa" : "runVolta"}">${g ? "Pausar" : "Retomar"}</button><button class="btn b2" data-a="${runCont() ? "runCancela" : "runFim"}">${runCont() ? "Cancelar" : "Finalizar"}</button></div>
    ${LOJA || (S.run.gps && !modoDemo) ? "" : `<details ${V.dmr ? "open" : ""}><summary>Ferramentas da demonstração</summary><div class="ctl">${S.run.gps && !S.run.gps.sim && temDistanciaSimulada(k) ? '<button data-a="gpsSimula">Simular percurso</button>' : `<button data-a="runVel" aria-pressed="${S.run.vel > 1}">${S.run.vel > 1 ? "Tempo normal" : "Acelerar 20 vezes"}</button>`}${naPiscina(k) ? '<button data-a="runPis" data-v="10">Somar 10 piscinas</button>' : ""}</div></details>`}`;
}
const rota = m => `<svg class="rota" viewBox="0 0 358 200" aria-hidden="true"><path d="${ROTA}" fill="none" stroke="var(--bfun)" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>
  <path id="rf" d="${ROTA}" pathLength="100" fill="none" stroke="var(--dado-l)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${Math.min(100, m / LAP * 100)} 200"/><circle cx="40" cy="150" r="9" fill="var(--dado-f)"/></svg>`;

