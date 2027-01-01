/* ---------- dados do celular: app Saúde no iPhone, Health Connect no Android ----------
   O app do Expo lê e entrega em poteSaude; relógios e outros apps gravam lá. O Pote só lê.
   Os dados ficam em T.cel, nunca no estado salvo: S.cel guarda só que a pessoa ligou. Entra em S.novos apenas o treino que ela adicionar */
const CEL_DEMO = !LOJA && !window.poteNativo?.saude && ["exemplo", "anos"].includes(modoDemo);
/* o Expo Go não tem os módulos de saúde: lá a tela explica, em vez de sumir */
const CEL_SEM = !CEL_DEMO && !window.poteNativo?.saude && window.poteNativo?.dev === true;
const temCel = () => CEL_DEMO || CEL_SEM || !!window.poteNativo?.saude;
const CEL_NOME = window.poteNativo?.sistema === "android" ? "Health Connect" : "App Saúde", CEL_O = window.poteNativo?.sistema === "android" ? "o Health Connect" : "o app Saúde";
const IC_CELREL = ic('<rect x="6.500" y="6.500" width="11" height="11" rx="3"/><path d="M9 6.500 9.500 3h5l.5 3.500M9 17.500l.5 3.500h5l.5-3.500M12 9.500V12l1.500 1.500"/>');
const IC_CELPAS = ic('<path d="M7 4c2 0 3 2 3 4.500S9 13 7.500 13 4.500 11 4.500 8.500 5 4 7 4zM5.500 15.500h3v1a1.500 1.500 0 0 1-3 0zM17 7c-2 0-3 2-3 4.500s1 4.500 2.500 4.500 3-2 3-4.500S19 7 17 7zM15.500 18.500h3v1a1.500 1.500 0 0 1-3 0z"/>');
const IC_CELKCAL = ic('<path d="M12 3c.5 3.500 5.500 5.500 5.500 11a5.500 5.500 0 0 1-11 0c0-2.500 1.500-3.500 2-5.500 1.500.5 2 1.500 2 2.500C12 9 12.500 6 12 3z"/>');
const IC_CELPES = ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 10.500a4.500 4.500 0 0 1 8 0zM12 10.500l1-2.500"/>');
const celSegunda = () => isoMais(DATA_TREINO_ISO, -diaSem(DATA_TREINO_ISO));
function celPede(pedir = false) {
  if (window.poteInativo || CEL_SEM) return;
  if (!T.cel || pedir) T.cel = { ...T.cel, lendo: true };
  if (CEL_DEMO) { T.cel = { ...celSimula() }; return; }
  avisaApp({ tipo: "saude", desde: new Date(celSegunda() + "T00:00:00").getTime(), pedir }, true);
}
/* só nas demonstrações: números inventados, em volta do dia da conta */
function celSimula() {
  const h = DATA_TREINO_ISO, n = [6240, 8110, 4980, 10320, 7450, 9120, 5310];
  return { estado: "ok", kcal: 386, peso: { kg: 72.4, dia: isoMais(h, -1) }, passos: n.map((n, i) => ({ dia: isoMais(h, i - 6), n })),
    treinos: [{ id: "sim-1", k: "corrida", pe: "corrida", dia: h, hora: "07:12", t: 1860, m: 5200, de: "Relógio" }, { id: "sim-2", k: "natacao", modo: "piscina", dia: isoMais(h, -1), hora: "18:30", t: 2400, m: 1000, de: "Relógio" }] };
}
const celNum = v => typeof v === "number" && Number.isFinite(v) && v >= 0;
const celIso = v => typeof v === "string" && /^\d{4}-\d\d-\d\d$/.test(v);
window.poteSaude = d => {
  if (!d || typeof d !== "object") return;
  const pedi = T.celPedi; T.celPedi = false;
  T.cel = { estado: String(d.estado), kcal: celNum(d.kcal) ? d.kcal : null, peso: d.peso && celNum(d.peso.kg) && celIso(d.peso.dia) ? d.peso : null,
    passos: (Array.isArray(d.passos) ? d.passos : []).filter(p => p && celIso(p.dia) && celNum(p.n)).slice(-7),
    /* bicicleta parada é cardio da Academia */
    treinos: (Array.isArray(d.treinos) ? d.treinos : []).map(w => w?.k === "bike" && w.modo === "indoor" ? { ...w, k: "academia", modo: undefined } : w).filter(w => w && typeof w.id === "string" && celIso(w.dia) && celNum(w.t) && celNum(w.m) && (Object.hasOwn(CARDIO, w.k) || Object.hasOwn(FICHAS, w.k))) };
  if (pedi && d.estado === "ok") { S.cel = true; salvar(); toast(`${CEL_NOME} conectado`); }
  if (window.poteInativo || S.q) return;
  if (S.tela === "inicio" && !dlg.open || S.tela === "perfil" && (!T.ps || T.ps === "celular")) desenhar();
};
/* ao voltar ao app ou à aba, lê de novo */
window.poteSaudeVer = () => { if (S.cel && !S.q && temCel()) celPede(); };
/* o mesmo mínimo das sessões do app; quem pratica por tempo segue o piso */
const celRegra = w => CARDIO[w.k] ? cRegra(w.k, { modo: w.modo || "rua" }) : { tempo: true, min: PISO_FICHA };
const celBasta = w => { const r = celRegra(w); return r.tempo ? w.t >= r.min : w.m >= r.min; };
const celTipo = w => CARDIO[w.k]?.tipo || (w.k === "academia" ? "gym" : w.k);
const celNomeDe = w => w.k === "corrida" ? w.pe === "caminhada" ? "Caminhada" : "Corrida" : CARDIO[w.k]?.nome || ativNome(w.k);
const celMedida = w => { const min = `${Math.round(w.t / 60)} min`; return celRegra(w).tempo && w.modo !== "esteira" || !w.m ? min : `${w.k === "natacao" ? `${Math.round(w.m)} m` : `${km2(w.m)} km`} em ${min}`; };
/* conta para a meta só no dia combinado, como qualquer treino. Fora dele, entra no histórico */
const celConta = w => w.dia === DATA_TREINO_ISO ? vale(w.k) : !S.semana || semPlano()[diaSem(w.dia)].includes(w.k);
/* o que dá para adicionar: desta semana, depois do cadastro, no mínimo da atividade, e uma vez por atividade no dia.
   A pessoa adiciona com um toque: se entrasse sozinho, o do relógio tomaria o lugar do treino que ela faz no Pote, que vale para a ONG */
function celNovos() {
  if (!S.cel || T.cel?.estado !== "ok") return [];
  const de = [celSegunda(), S.cadastro || ""].sort().at(-1), visto = new Set(S.novos.filter(n => !n.parcial).map(n => diaDe(n) + n.tipo)), ativo = treinoAtivo();
  return T.cel.treinos.filter(w => w.dia >= de && w.dia <= DATA_TREINO_ISO && !(ativo && w.dia === DATA_TREINO_ISO) && celBasta(w))
    .sort((a, b) => b.m - a.m || b.t - a.t)
    .filter(w => { const c = w.dia + celTipo(w); return !visto.has(c) && visto.add(c); })
    .sort((a, b) => (b.dia + b.hora).localeCompare(a.dia + a.hora));
}
function celAviso() {
  if (!S.cel || S.pausa || !temCel()) return "";
  if (!T.cel) celPede();
  const L = celNovos().filter(celConta); if (!L.length) return "";
  return `<div class="lis">${linha("celAbre", "", IC_CELREL, L.length === 1 ? `${celNomeDe(L[0])} do relógio` : `${L.length} treinos do relógio`, "Adicionar")}</div>`;
}
const celPesoPote = () => S.corpo?.peso || S.cal?.perfil?.peso || 0;
function celBarras(P) {
  const max = Math.max(1, ...P.map(p => p.n));
  return `<div class="card celp"><h2>Passos</h2><ol aria-label="Passos nos últimos 7 dias">${P.map((p, i) => `<li${i === P.length - 1 ? ' class="hoje"' : ""} aria-label="${diaHumano(p.dia)}: ${fmtKg(p.n)}"><i style="height:${Math.max(2, Math.round(p.n / max * 100))}%"></i><span>${DIAS[diaSem(p.dia)][0]}</span></li>`).join("")}</ol></div>`;
}
function celularTela() {
  if (CEL_SEM) return `<p class="mt">Esta parte não funciona no Expo Go. Ela precisa do Pote instalado no celular.</p>`;
  if (S.cel && !T.cel) celPede();
  const c = T.cel, st = c?.estado;
  const erro = { negado: "Você ainda não liberou nenhum dado.", atualizar: "Atualize o Health Connect na Play Store e volte aqui.", indisponivel: `Este celular não tem ${CEL_O}.`, erro: `Não deu para ler ${CEL_O}. Tente de novo.` }[st];
  if (!S.cel || erro) return `${erro ? `<p class="nota mt" role="status">${erro}</p>` : ""}
    <p class="mt">Os treinos do seu relógio e de outros apps entram na sua meta.</p>
    <ul class="celt">${[[I.treino, "Treinos"], [IC_CELPAS, "Passos"], [IC_CELKCAL, "Calorias gastas"], [IC_CELPES, "Peso"]].map(([i, t]) => `<li>${i}<span>${t}</span></li>`).join("")}</ul>
    ${st === "indisponivel" ? "" : `<button class="btn mt" data-a="celLiga"${c?.lendo ? " disabled" : ""}>${c?.lendo ? "Conectando" : erro ? "Tentar de novo" : "Conectar"}</button>`}
    ${st === "negado" && window.poteNativo?.sistema === "android" ? `<button class="btn b2" data-a="celAjustes">Abrir o Health Connect</button>` : ""}
    <p class="p2 mt">O Pote só lê. Nada é gravado ${window.poteNativo?.sistema === "android" ? "no Health Connect" : "no app Saúde"} nem usado em anúncios.</p>
    ${S.cel ? `<button class="lk" data-a="celDesliga">Desconectar</button>` : ""}`;
  if (st !== "ok") return `<p class="p2 mt" role="status">Lendo os dados do celular</p>`;
  const L = celNovos(), P = c.passos || [], hoje = P.at(-1)?.n || 0, kg = c.peso ? Math.round(c.peso.kg * 10) / 10 : 0, meu = celPesoPote();
  const vazio = !c.treinos.length && !c.kcal && !kg && !P.some(p => p.n);
  const num = (v, l) => `<div><b>${v}</b><span>${l}</span></div>`;
  return `${CEL_DEMO ? '<p class="p2 mt">Dados de exemplo</p>' : ""}
    ${vazio ? `<p class="nota mt">Ainda não chegou nenhum dado. ${window.poteNativo?.sistema === "android" ? "Confira no Health Connect se o seu relógio grava lá." : "No app Saúde, toque na sua foto e em Apps para conferir o que o Pote pode ler."}</p>`
    : `<div class="nums">${num(fmtKg(hoje), "passos hoje")}${num(fmtKg(c.kcal || 0), "kcal gastas")}${kg ? num(kgf(kg), "kg") : ""}</div>`}
    ${kg >= 30 && kg <= 300 && meu && Math.abs(kg - meu) >= .1 ? `<button class="btn b2 mt" data-a="celPeso">Usar ${kgf(kg)} kg no Pote</button><p class="p2 celx">Hoje o Pote usa ${kgf(meu)} kg na meta de calorias.</p>` : ""}
    ${L.length ? `<h2 class="sech">Treinos para adicionar</h2><ul class="cell">${L.map(w => `<li>${ativIco(w.k)}<span><b>${celNomeDe(w)}</b><span class="p2">${diaHumano(w.dia)}, ${celMedida(w)}</span><span class="p2">${celConta(w) ? "Conta para a meta" : "Fora do dia combinado: só no histórico"}</span></span><button class="ib" data-a="celPoe" data-v="${esc(w.id)}" aria-label="Adicionar ${celNomeDe(w)}, ${diaHumano(w.dia)}">${I.mais}</button></li>`).join("")}</ul>
      <p class="p2">O pote só recebe treinos acompanhados pelo app.</p>` : vazio ? "" : `<p class="p2 mt">Nenhum treino novo nesta semana.</p>`}
    ${P.some(p => p.n) ? celBarras(P) : ""}
    <button class="lk mt" data-a="celDesliga">Desconectar</button>`;
}
const CEL_ACOES = {
  celAbre() { AC.psAbre({ v: "celular" }); },
  celLiga() {
    if (T.cel?.lendo) return;
    if (CEL_DEMO) { S.cel = true; celPede(); salvar(); desenhar(true); return toast(`${CEL_NOME} conectado`); }
    T.celPedi = true; celPede(true); desenhar();
  },
  celAjustes() { avisaApp({ tipo: "saude", ajustes: true }, true); },
  celDesliga() { S.cel = false; T.cel = null; salvar(); desenhar(true); toast(`${CEL_NOME} desconectado`); },
  celPeso() {
    const kg = Math.round((T.cel?.peso?.kg || 0) * 10) / 10; if (!(kg >= 30 && kg <= 300)) return;
    pesoAnota(kg);
    salvar(); desenhar(); toast("Peso atualizado");
  },
  celPoe(d) {
    const w = celNovos().find(x => x.id === d.v); if (!w) return;
    const nome = celNomeDe(w), conta = celConta(w);
    S.novos.push({ data: dataCurta(w.dia), dia: w.dia, nome, tipo: celTipo(w), ong: S.ong, teste: emTeste(), emPausa: !!S.pausa, manual: true, cel: w.id, medida: celMedida(w), t: w.t,
      ...(w.modo ? { modo: w.modo } : {}), ...((!celRegra(w).tempo || w.modo === "esteira") && w.m ? { m: w.m } : {}), ...(conta ? {} : { extra: true, fora: true }) });
    salvar(); desenhar(); toast(conta ? `${nome} conta para a meta` : `${nome} entrou no histórico`);
    ($('[data-a="celPoe"]') || $("#tela h1"))?.focus({ preventScroll: true });
  }
};
