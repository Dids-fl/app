/* ---------- ações ---------- */
const num = v => { v = String(v).trim().replace(",", "."); return /^\d+(\.\d+)?$/.test(v) ? +v : NaN; };
const prox = e => { const x = XS()[e]; return S.wk.ser[e].findIndex(s => !serieFeita(x, s)); };
function registrar(e, i, certo) {
  const x = XS()[e], s = S.wk.ser[e][i], [k, r] = numerosDaSerie(x, s);
  const vazio = v => String(v ?? "").trim() === "";
  const kErr = isNaN(k) ? (vazio(s.kg) ? "Digite o peso em kg. Na dúvida, comece leve." : "A carga precisa ser um número, como 22,5.") : k >= 1000 ? "A carga vai até 999 kg." : "";
  const rErr = !Number.isSafeInteger(r) || r < 1 ? (vazio(s.reps) ? (x.tempo ? `Preencha o tempo em ${x.min ? "minutos" : "segundos"}.` : "Preencha as repetições.") : x.tempo ? `Preencha o tempo em ${x.min ? "minutos inteiros" : "segundos inteiros"}.` : "Preencha as repetições com um número inteiro.")
    : !x.tempo && !repeticoesValidas(r) ? "As repetições estão acima do que o app aceita." : "";
  S.wk.er = [kErr, rErr].filter(Boolean).join(" ");
  if (S.wk.er) { S.wk.erAt = [e, i]; S.wk.erK = [kErr && "kg", rErr && "reps"].filter(Boolean); desenhar(); const c = $(`#${kErr ? "k" : "r"}${e}-${i}`); if (c) c.focus(); return; }
  S.wk.erAt = null;
  if ((k >= 300 || (!x.tempo && r > 100)) && !certo) return abrir(`${val(x, s.kg, s.reps)}. Está certo?`, `<p class="mt">É bem acima do comum. Confira se não sobrou um número.</p><button class="btn" data-a="fechar">Corrigir</button><button class="btn b2" data-a="certo" data-e="${e}" data-i="${i}">Está certo</button>`);
  tocaWk();
  const corr = s.ok; s.ok = true; delete s.velho;
  if (s.tp === "d" && s.dr) s.dr.forEach((q, n) => { if (vazio(q.kg)) q.kg = quedaSug(s, n); if (vazio(q.reps)) q.reps = s.reps; });
  if (!corr && !x.so) { const nx = S.wk.ser[e][i + 1]; if (nx && !nx.ok && vazio(nx.kg)) nx.kg = s.kg; }
  if (!corr) { T.flash = { e, i }; vibrar(15); if (prox(e) < 0) toast(`${x.nome}: feito`); }
  const emBi = (x.plano?.bi && XS()[e + 1] && prox(e + 1) >= 0 ? e + 1 : -1);
  if (!corr && emBi < 0 && XS().some((_, q) => prox(q) >= 0)) { S.rest = Date.now() + x.desc * 1000; S.restTot = x.desc * 1000; }
  if (!corr && emBi >= 0) { S.wk.ab = emBi; dizer(`Bi-set: agora ${XS()[emBi].nome}`); }
  S.wk.at = -1; dizer(`Série ${i + 1} registrada`); desenharSerie();
  const c = $(`[data-a=desmarcar][data-e="${e}"][data-i="${i}"]`); if (c) c.focus({ preventScroll: true });
  if (!corr) mostraProxima(e);
}
/* próxima série a fazer, para mostrar no descanso */
const proxSerTx = () => { if (!S.wk) return ""; const L = XS(), e = L.findIndex((_, q) => prox(q) >= 0); return e < 0 ? "" : `${L[e].nome}, série ${prox(e) + 1}`; };
/* rola só o necessário para a próxima série a fazer ficar visível acima do descanso */
function mostraProxima(e) {
  const q = prox(e) >= 0 ? e : XS().findIndex((_, o) => prox(o) >= 0); if (q < 0) return;
  const alvo = $(`#k${q}-${prox(q)}`) || $(`#r${q}-${prox(q)}`); const l = alvo && alvo.closest ? alvo.closest(".tr") : null;
  if (l && l.scrollIntoView && typeof requestAnimationFrame === "function") requestAnimationFrame(() => l.scrollIntoView({ block: "nearest" }));
}
/* sair de uma correção sem salvar devolve o valor registrado */
function largar() { if (!S.wk) return; S.wk.er = ""; S.wk.ser.flat().forEach(s => { if (s.velho) { [s.kg, s.reps] = s.velho; delete s.velho; } }); if (S.wk.at >= 0 && S.wk.ser[S.wk.ab][S.wk.at].ok) S.wk.at = prox(S.wk.ab); }
const confirmar = (t, txt, ok, okTx, er) => abrir(t, `<p class="mt">${txt}</p><button class="btn ${er ? "er" : ""}" data-a="${ok}">${okTx}</button><button class="btn b2" data-a="fechar">Voltar</button>`);
const fechaE = () => { volta = null; dlg.close(); };
function modalTrocaOng() {
  const opcoes = Object.entries(ONGS).map(([k, ong]) => [k, ong.nome, T.ongSel === k ? ong.faz : ong.causa]);
  abrir("Trocar de ONG", `<p class="s mt">A troca vale para os treinos que você começar depois. Os treinos em andamento e os valores já separados ficam com a ONG escolhida na época.</p>
    ${radios("ongEscolhe", opcoes, T.ongSel)}
    <button class="btn mt" data-a="ongOk" ${T.ongSel === S.ong ? "disabled" : ""}>Confirmar troca de ONG</button>
    <button class="btn b2 mt" data-a="fechar">Voltar</button>`);
}
function acadTemRascunho() {
  const a = T.ac;
  if (!a || a.st === "lista" || a.st === "item") return false;
  if (a.editId) {
    const original = ACAD.list.find(x => x.id === a.editId);
    return !!original && (a.nome !== original.nome || (a.obs || "") !== (original.observacoes || ""));
  }
  return a.st === "detalhe" || !!(a.foto || a.placa || a.livre?.trim());
}
function acadConfirmaSaida(destino) {
  T.acSaida = destino;
  abrir("Descartar alterações do equipamento?", `<p class="mt">O que você preencheu e as fotos deste cadastro ainda não foram salvos.</p>
    <button class="btn" data-a="fechar">Continuar editando</button>
    <button class="btn er" data-a="acDescarta">Descartar e sair</button>`);
}
const persMudou = () => { const t = edTr(); return !!t && (JSON.stringify(t) !== S.persBk || JSON.stringify({ s: S.semana || null, t: S.semTr || null, a: S.semAl || null }) !== S.persBkSem); };
function abrirSaidaFicha(destino = null) {
  T.persDestino = destino;
  abrir("Sair da edição?", `<p class="mt">As mudanças que você fez neste treino serão descartadas.</p>
    <button class="btn" data-a="persFica">Continuar editando</button>
    <button class="btn er" data-a="persSai">Descartar e sair</button>`);
}
const SOBRE = [[IC_PLANO, "Cobrança", "Nada é cobrado. Preços e planos são exemplos."], [I.potinho, "Doações", "ONGs, valores, times e ligas são fictícios."], [I.perfil, "Conta", "Ainda não existe. Tudo fica neste aparelho."], [I.camera, "Fotos de comida", "O resultado é um exemplo."], [I.relogio, "Avisos", "As notificações só chegam no app do celular."]];
const AC = {
  ...RAP_ACOES,
  ...CEL_ACOES,
  ir(d) {
    const deOnde = d.v === "impacto" && d.de || null;
    if (d.v === "impacto") { T.irImp = true; d = { ...d, v: "perfil" }; }
    if (S.tela === "acad" && acadTemRascunho()) return acadConfirmaSaida(() => AC.ir(d));
    if (S.tela === "acad" && T.ac?.st !== "carregando") acadLimparCadastro();
    if (S.tela === "acad") S.acItem = null;
    if (S.tela === "pers") return abrirSaidaFicha(d.v);
    if ((S.tela === "semana" || S.semEd) && JSON.stringify(semRascunho()) !== JSON.stringify(semDados())) {
      T.semDestino = d.v;
      abrir("Salvar mudanças da semana?", `<button class="btn mt" data-a="semSair" data-v="salvar">Salvar e sair</button>
        <button class="btn b2 mt" data-a="semSair" data-v="descartar">Descartar e sair</button>
        <button class="btn b2 mt" data-a="fechar">Continuar editando</button>`);
      return;
    }
    largar(); limparAviso(); S.fimT = null;
    S.semRasc = S.semEd = null; if (S.tela === "inicio" && d.v !== "inicio") S.ultimoTreino = null;
    const voltandoAosRegistros = S.tela === "prato" && d.historico === false && T.pratoFrom === "perfil";
    if (d.v === "progresso" && S.tela !== "planos") { S.sub.progresso = "semana"; S.ptG = null; }
    if (d.v === "amigos") { T.tmTela = null; T.tmAnt = false; }
    /* cada aba guarda onde a pessoa parou. Tocar na aba já aberta volta ao topo */
    const eAba = k => ABAS.some(([a]) => a === k), rola = T.rola ||= {};
    if (eAba(S.tela) && !(S.tela === "perfil" && T.ps) && !(S.tela === "amigos" && T.tmTela)) rola[S.tela] = S.tela === d.v ? 0 : $("#tela").scrollTop;
    const voltaEm = eAba(d.v) && S.tela !== d.v && !T.irImp ? rola[d.v] || 0 : 0;
    T.calDia = T.calPara = null; S.tela = d.v; S.psDe = deOnde; if (d.v === "perfil" && !voltandoAosRegistros) { T.ps = T.irImp ? "impacto" : null; T.irImp = false; }
    if (d.historico !== false) marcarAba(true);
    if (d.v === "treino" && !S.wk && !S.run && !T.trAuto) { T.trAuto = true; const h = hojeK(); if (h) { S.sub.treino = h; if (h === "corrida") S.tipoRun = trDoDia(h, HOJE_D)?.pk || S.tipoRun; } }
    desenhar(true); if (voltaEm) $("#tela").scrollTop = voltaEm; },
  pular(d) { const f = hojeFila(), i = f.indexOf(d.v); if (i < 0 || !f[i + 1]) return; T.pularK = d.v;
    const prox = f[i + 1], treino = trDoDia(prox, HOJE_D);
    confirmar(`Pular ${ativNome(d.v).toLowerCase()} hoje?`, `Você vai para ${ativNome(prox).toLowerCase()}${treino && !norm(ativNome(prox)).includes(norm(treino.nome)) ? `: ${esc(treino.nome)}` : ""}. Dá para trazer de volta no cartão Hoje.`, "pularOk", "Pular"); },
  pularOk() { const k = T.pularK; fechaE(); if (!k) return; S.pulHoje = (S.pulHoje || []).concat(k); T.pularK = null; desenhar(); const h = hojeK();
    toast(h ? `${ativNome(k)} pulada. Agora: ${ativNome(h).toLowerCase()}.` : `${ativNome(k)} pulada.`); const b = $(".hj .btn"); if (b) b.focus(); },
  pularVolta() { S.pulHoje = []; desenhar(); toast("Atividades de hoje de volta"); },
  semIr(d) { S.tela = "treino"; S.sub.treino = d.v; desenhar(true); },
  /* "Escolher treino", no Início da conta nova: abre a aba Treino na atividade que ainda não tem nenhum */
  primeiro() { const k = primeiroFalta(); if (!k) return; T.trAuto = true; S.sub.treino = k; AC.ir({ v: "treino" }); },
  hojeIr(d) {
    const k = d.v;
    T.trAuto = true;
    const treino = !treinoAtivo() && trDoDia(k, HOJE_D);
    if (treino) return AC.tComeca({ v: treino.id });
    S.tela = "treino";
    S.sub.treino = k;
    desenhar(true);
  },
  semDia(d) { const i = +d.i; if (!dispDe(semCtx()).includes(i)) return; T.semDia = T.semDia === i ? null : i; desenhar(); },
  semDisp(d) { const c = semCtx(), i = +d.v, L = dispDe(c);
    if (c !== S.q) return toast("Os dias valem para o mês todo");
    if (L.includes(i) && L.length === 1) return toast("Deixe pelo menos um dia disponível");
    if (!c.semana) c.semana = semPlano(c);
    c.disp = L.includes(i) ? L.filter(x => x !== i) : L.concat(i).sort();
    if (T.semDia === i) T.semDia = null;
    desenhar(); dizer(`${capD(i)} ${c.disp.includes(i) ? "disponível" : "fora dos seus dias"}`); },
  semTrMenu(d) { abrir(semTrTitulo(+d.i, d.k), semTrOp(+d.i, d.k)); },
  semEscolhe(d) {
    if (!semTreinosAtiv(semRascunho(), d.k).some(t => t.id === d.v)) return;
    semMarcaTreino(+d.i, d.k, d.v);
    dlg.close();
    desenhar();
  },
  semAtalho(d) {
    const i = +d.i, k = d.k; if (LIVRES[k]) return;
    if (d.v === "criar" && limiteDeFichas()) return avisoLimiteDeFichas();
    fechaE();
    S.semEd = { d: i, k };
    if (d.v === "criar") return AC.tNovoZero({ v: d.p || k });
    AC.expOpen({ v: d.p || k, de: "semana" });
  },
  semOpen() {
    T.semDia = null; S.semEd = null; S.semDe = S.tela;
    S.semRasc = copia(semDados()); S.tela = "semana"; desenhar(true);
  },
  semTog(d) {
    if (!dispDe(semCtx()).includes(+d.d)) return;
    const c = semCtx(), pl = c.semana || (c.semana = semPlano(c)), i = +d.d, ks = semK(c);
    const l = (pl[i] || []).filter(k => ks.includes(k)), referencia = ordemDoDiaEmEdicao(c, i, l);
    if (l.includes(d.v)) {
      (c.ordensDesmarcadas ||= {})[i] = referencia || l.slice();
      pl[i] = l.filter(k => k !== d.v);
    } else {
      pl[i] = l;
      const pos = referencia?.indexOf(d.v) ?? -1;
      if (pos >= 0) recolocarNaOrdem(l, referencia, pos);
      else { l.push(d.v); if (referencia) referencia.push(d.v); }
      if (referencia) {
        if (referencia.every(k => l.includes(k))) {
          delete c.ordensDesmarcadas[i];
          if (!Object.keys(c.ordensDesmarcadas).length) delete c.ordensDesmarcadas;
        } else c.ordensDesmarcadas[i] = referencia;
      }
    }
    desenhar(); },
  semMov(d) { const c = semCtx(), l = semPlano(c)[d.d].slice(), j = l.indexOf(d.v), n = j + +d.x; if (j < 0 || n < 0 || n >= l.length) return;
    const novo = l.slice(); novo.splice(j, 1); novo.splice(n, 0, d.v);
    semAplicaOrdem(c, d.d, l, novo); T.semReord = null;
    desenhar(); dizer(`${ativCurto(d.v)} agora é o ${n + 1}º de ${DIAS_L[d.d]}`);
    const b = $(`[data-a=semMov][data-d="${d.d}"][data-v="${d.v}"][data-x="${d.x}"]`); if (b && !b.disabled) b.focus(); else { const o = $(`[data-a=semMov][data-d="${d.d}"][data-v="${d.v}"]:not(:disabled)`); if (o) o.focus(); } },
  semAl(d) { const c = semCtx(), a = (c.semAl = c.semAl || {}), dia = (a[d.d] = a[d.d] || {});
    if (Object.hasOwn(dia, d.v)) { delete dia[d.v]; dizer(`Notificação de ${ativCurto(d.v)} desligada`); }
    else { dia[d.v] = DIAS.map((_, o) => alDe(o, d.v, c)).find(Boolean) || Object.values(dia).find(Boolean) || "18:00"; dizer(`Notificação de ${ativCurto(d.v)} às ${dia[d.v]}${semOrdemPorAlarme(c, +d.d) ? `. ${semReordTx(+d.d, d.v, c)}` : ""}`); }
    T.semReord = null; desenhar(); const b = $(`[data-a=semAl][data-d="${d.d}"][data-v="${d.v}"]`); if (b) b.focus(); },
  semAlTodos(d) { const c = semCtx(), a = (c.semAl = c.semAl || {}), i = +d.d, h = alDe(i, d.v, c); if (!h) return;
    const pl = semPlano(c), dias = DIAS.map((_, o) => o).filter(o => o !== i && pl[o].includes(d.v));
    dias.forEach(o => { (a[o] = a[o] || {})[d.v] = h; semOrdemPorAlarme(c, o); });
    T.semReord = null; desenhar(); toast(`Notificação de ${ativCurto(d.v)} às ${h} também ${listaE(dias.map(naDia))}`);
    const b = $(`[data-a=semAlTodos][data-d="${i}"][data-v="${d.v}"]`); if (b) b.focus(); },
  semConclui(salvar) {
    if (salvar) {
      const { fichas = [], ordensDesmarcadas, ...dados } = semRascunho();
      dados.semAl = semCamposAtivos(dados, "semAl");
      dados.semTr = semCamposAtivos(dados, "semTr");
      const ids = new Set(Object.values(dados.semTr).flatMap(Object.values));
      if (fichas.length) S.treinos.push(...fichas.filter(t => ids.has(t.id)));
      const hojeAntes = semPlano()[HOJE_D].join(), hojeDepois = semPlano({ ...S, ...dados })[HOJE_D].join();
      if (hojeAntes !== hojeDepois) fixaHoje();
      Object.assign(S, dados);
    }
    S.semRasc = S.semEd = null;
  },
  semSalva() { const mudou = JSON.stringify(semRascunho()) !== JSON.stringify(semDados()); AC.semConclui(true); S.tela = S.semDe || "inicio"; desenhar(true); toast(mudou ? "Semana salva" : "Nada mudou na sua semana"); },
  semCancel(d = {}) {
    if (!d.ok && JSON.stringify(semRascunho()) !== JSON.stringify(semDados())) {
      const mudo = semRascunho().lemb?.silencioAte !== semDados().lemb?.silencioAte;
      return abrir("Descartar alterações?", `<p class="mt">As mudanças nesta semana${mudo ? ", incluindo silenciar ou reativar as notificações," : ""} serão perdidas.</p>
        <button class="btn er" data-a="semCancel" data-ok="1">Descartar</button><button class="btn b2" data-a="fechar">Continuar editando</button>`);
    }
    if (dlg.open) fechaE();
    AC.semConclui(false); S.tela = S.semDe || "inicio"; desenhar(true); dizer("Mudanças descartadas"); },
  semSair(d) {
    const salvar = d.v === "salvar";
    fechaE(); AC.semConclui(salvar);
    S.tela = S.semDe || "inicio"; AC.ir({ v: T.semDestino }); T.semDestino = null;
    toast(salvar ? "Semana salva" : "Mudanças descartadas");
  },
  qDisp(d) { const q = S.q, L = q.disp, i = +d.v; q.disp = L.includes(i) ? L.filter(x => x !== i) : L.concat(i).sort();
    if (T.semDia === i) T.semDia = null;
    T.segDica = false; montaSemana(q); desenhar(); },
  /* na semana do cadastro, o toque curto só pede para continuar segurando. Teclado e leitor de tela (detail 0) confirmam direto */
  qSegura(d, e) { if (e && e.detail === 0) return AC.qNext(); if (T.segDica) return; T.segDica = true; desenhar(); },
  desfazer() {
    const voltar = T.desf;
    limparDesfazer();
    if (!voltar) return;
    const mudou = voltar();
    desenhar(); dizer(mudou === false ? "Já houve outra mudança." : "Desfeito");
  },
  psAbre(d) { if (S.tela !== "perfil") AC.ir({ v: "perfil" }); T.ps = d.v; T.aluno = null; desenhar(true); }, psVolta() { const k = T.ps; if (k === "impacto" && S.psDe) { T.ps = null; return AC.ir({ v: S.psDe }); } T.ps = PSEC_CONF.includes(k) ? "config" : null; desenhar(true); const b = $(`[data-a=psAbre][data-v=${k}]`); if (b) b.focus(); },
  sub(d) { largar(); S.sub[d.k] = d.v; S.ptG = null; desenhar(); },
  iniciar(t0) { if (!S.wk) { const k = t0.pk; S.wk = { k, ong: S.ong, nome: t0.nome, tid: t0.id, lista: copia(t0.l), ini: Date.now(), mais: 0, ab: 0, at: 0, er: "", ser: exsDaLista(k, t0.l).map(x => Array.from({ length: x.n }, (_, i) => novaSer(x, i))) }; S.rest = null; } S.tela = "treino"; S.sub.treino = S.wk.k || "academia"; desenhar(true); },
  registrar(d) { registrar(+d.e, +d.i); },
  exMenu(d) {
    const e = +d.e, x = XS()[e], n = XS().length;
    const t = (a, c, l, al, mais = "") => `<button data-a="${a}" data-e="${e}" aria-label="${al}"${mais}>${c}<span>${l}</span></button>`;
    abrir(x.nome, `<div class="grade3 mt">${[
      t("hist", I.progresso, "Evolução", `Evolução de ${esc(x.nome)}`),
      t("exTroca", I.troca, "Trocar", "Trocar exercício"),
      e > 0 ? t("exMove", I.sobe, "Subir", "Subir na lista", ' data-v="-1"') : "",
      e < n - 1 ? t("exMove", I.desce, "Descer", "Descer na lista", ' data-v="1"') : "",
      x.so ? "" : t("aquecer", IC_FOGO, "Aquecer", "Adicionar aquecimento"),
      !usaAnilha(x) ? "" : t("anilhas", IC_ANILHA, "Anilhas", "Calculadora de anilhas"),
      e < n - 1 ? t("exBi", IC_ELO, x.plano?.bi ? "Separar" : "Bi-set", x.plano?.bi ? "Separar do próximo" : "Juntar com o próximo (bi-set)") : "",
      t("exDesc", I.relogio, `Descanso<small>${descTx(x.desc)}</small>`, `Tempo de descanso: ${descTx(x.desc)}`),
      !x.so && temPro() ? t("exPasso", I.sobe, `Aumento<small>${kgf(passoDe(x))} kg</small>`, `Aumento da carga: ${kgf(passoDe(x))} kg`) : "",
      t("exNota", I.nota, "Nota", x.plano?.nota ? "Editar nota" : "Adicionar nota"),
      n > 1 ? t("exRem", IC_LIXO, "Remover", "Remover do treino", ' class="er"') : ""].join("")}</div>${FECHAR}`);
  },
  exTroca(d) { T.exPick = null; exPickAbre("troca", +d.e); },
  exAdd() { largar(); T.exPick = null; exPickAbre("add"); },
  exPick(d) {
    const p = T.exPick, k = fichaK(), x = exPor(k, d.v); if (!p || !S.wk || !x) return;
    largar(); const it = p.modo === "troca" ? itVaria(k, S.wk.lista[p.e], x) : itPadrao(x); it.nota = (S.notas || {})[exCanon(x.id)] || "";
    const foto = wkFoto(); if (p.modo === "troca") { const bi = S.wk.lista[p.e].bi; S.wk.lista[p.e] = bi ? { ...it, bi } : it; S.wk.ser[p.e] = it.ser.map((_, i) => novaSer({ ...x, plano: it }, i)); }
    else { S.wk.lista.push(it); S.wk.ser.push(it.ser.map((_, i) => novaSer({ ...x, plano: it }, i))); }
    S.wk.mudou = true; T.exPick = null; fechaE(); desenhar(); wkDesfazer(foto, p.modo === "troca" ? `Trocado por ${x.nome}` : `${x.nome} entrou no treino`);
  },
  cargaSobe(d) {
    const e = +d.e; if (!S.wk?.ser[e]) return; largar();
    const x = XS()[e], c = cargaSugerida(x, e); if (!c) return;
    const antes = S.wk.ser[e].map(q => q.kg), chave = S.wk.ini, tx = kgf(c.kg), t = (S.treinos || []).find(q => q.id === S.wk.tid);
    S.wk.ser[e].forEach(q => { if (q.tp !== "a" && !q.ok) q.kg = tx; });
    /* a rotina que já tinha carga passa a abrir com a nova; senão, na próxima vez ela voltaria à antiga */
    const naRotina = [wkIt(e), t?.l.find(q => q.id === x.id)].filter(q => q?.ser), rotAntes = naRotina.map(q => q.ser.map(p => p.kg));
    naRotina.forEach(q => q.ser.forEach(p => { if (p.kg && p.tp !== "a") p.kg = tx; }));
    const depois = JSON.stringify(S.wk.ser[e].map(q => q.kg)); desenhar();
    toastDesf(`${x.nome}: ${tx} kg nas séries que faltam`, () => {
      if (S.wk?.ini !== chave || JSON.stringify(S.wk.ser[e]?.map(q => q.kg)) !== depois) return false;
      S.wk.ser[e].forEach((q, i) => { if (!q.ok) q.kg = antes[i]; });
      naRotina.forEach((q, n) => q.ser.forEach((p, i) => { p.kg = rotAntes[n][i]; }));
    });
  },
  exPasso(d) {
    const e = +d.e, x = XS()[e], p = passoDe(x);
    abrir(`Aumento: ${esc(x.nome)}`, `<p class="s p2 mt">Quanto a carga muda quando você bate a meta de repetições.</p><div class="esc mt" role="group" aria-label="Aumento da carga">${PASSOS_KG.map(v => `<button data-a="exPassoOk" data-e="${e}" data-v="${v}" aria-pressed="${v === p}">${kgf(v)} kg</button>`).join("")}</div>${FECHAR}`);
  },
  exPassoOk(d) { const v = +d.v, x = S.wk && XS()[+d.e]; if (!x || !PASSOS_KG.includes(v)) return; (S.passos ||= {})[exCanon(x.id)] = v; fechaE(); desenhar(); toast(`Aumento de ${kgf(v)} kg`); },
  exMove(d) {
    const e = +d.e, o = e + +d.v; if (!S.wk || o < 0 || o >= S.wk.lista.length) return;
    largar(); const desfez = trocaLugar(S.wk.lista, e, o); [S.wk.ser[e], S.wk.ser[o]] = [S.wk.ser[o], S.wk.ser[e]];
    S.wk.mudou = true; fechaE(); desenhar(); if (desfez) toast("Bi-set desfeito: os dois não estão mais juntos"); else dizer(`${XS()[o].nome} agora é o ${o + 1}º exercício`);
  },
  exBi(d) { const it = wkIt(+d.e); it.bi = !it.bi; S.wk.mudou = true; fechaE(); desenhar(); toast(it.bi ? "Bi-set: sem descanso entre os dois" : "Exercícios separados"); },
  exDesc(d) {
    const e = +d.e, x = XS()[e];
    abrir(`Descanso: ${esc(x.nome)}`, `<div class="esc mt" role="group" aria-label="Tempo de descanso">${DESCANSOS.map(v => `<button data-a="exDescOk" data-e="${e}" data-v="${v}" aria-pressed="${v === x.desc}">${descTx(v)}</button>`).join("")}</div>${FECHAR}`);
  },
  exDescOk(d) { wkIt(+d.e).desc = +d.v; S.wk.mudou = true; fechaE(); desenhar(); toast(`Descanso de ${descTx(+d.v)}`); },
  exNota(d) {
    const e = +d.e, x = XS()[e];
    abrir(`Nota: ${esc(x.nome)}`, `<label class="rot mt" for="exnota-t">Ajuste do aparelho, pegada, como foi</label><textarea id="exnota-t" class="campo" rows="3" maxlength="140" placeholder="Ex.: banco na 3ª posição">${esc(x.plano?.nota || "")}</textarea>
      <button class="btn mt" data-a="exNotaOk" data-e="${e}">Salvar nota</button>${FECHAR}`);
  },
  exNotaOk(d) { const t = String(dlg.querySelector("#exnota-t")?.value || "").trim().slice(0, 140), it = wkIt(+d.e); guardaNota(it, t); fechaE(); desenhar(); toast(t ? "Nota salva" : "Nota apagada"); },
  exRem(d) {
    const e = +d.e, x = XS()[e], f = S.wk.ser[e].filter(q => serieFeita(x, q)).length; T.exAlvo = e;
    confirmar(`Remover ${esc(x.nome)}?`, f ? `${f === 1 ? "A série feita sai" : `As ${f} séries feitas saem`} do treino.` : "Ele sai só deste treino.", "exRemOk", "Remover", true);
  },
  exRemOk() {
    const e = T.exAlvo; if (!S.wk || !(e >= 0) || S.wk.lista.length < 2) return;
    largar(); const foto = wkFoto(), nome = XS()[e].nome; tiraDoLugar(S.wk.lista, e); S.wk.ser.splice(e, 1);
    S.wk.ab = 0; S.wk.at = -1; S.wk.mudou = true; fechaE(); desenhar(); wkDesfazer(foto, `${nome} saiu do treino`);
  },
  serMais(d) {
    const e = +d.e, it = wkIt(e); largar();
    it.ser.push(copia(it.ser[it.ser.length - 1] || { kg: "", r: "10", r2: "" }));
    const x = XS()[e], ss = S.wk.ser[e], ult = ss[ss.length - 1], nova = novaSer(x, ss.length);
    if (ult && !x.so && ult.kg && !nova.kg) nova.kg = ult.kg;
    ss.push(nova); S.wk.mudou = true; desenhar(); dizer(`Série ${ss.length} adicionada`);
    const c = $(`#${x.so ? "r" : "k"}${e}-${ss.length - 1}`); if (c) c.focus();
  },
  serTipo(d) {
    const e = +d.e, i = +d.i, q = S.wk.ser[e][i], n = S.wk.ser[e].length;
    abrir(`Série ${i + 1}`, `<h3 class="mt">Tipo</h3><div class="tipos2 mt" role="group" aria-label="Tipo da série">${Object.entries(TIPOS_SER).map(([k, [l, nm, tx]]) => `<button data-a="serTipoOk" data-e="${e}" data-i="${i}" data-v="${k}" aria-pressed="${(q.tp || "") === k}"><b class="bd${k ? " t" + k : ""}" aria-hidden="true">${l}</b><span>${nm}<small>${tx}</small></span></button>`).join("")}</div>
      <h3 class="mt2">Esforço (RPE)</h3><p class="s p2">De 1, bem leve, a 10, no limite.</p>
      <div class="seg5" role="group" aria-label="Esforço da série">${RPES.map(v => `<button data-a="serRpe" data-e="${e}" data-i="${i}" data-v="${q.rpe === v ? "" : v}" aria-pressed="${q.rpe === v}">${v}</button>`).join("")}</div>
      <button class="btn" data-a="fechar">Pronto</button>${n > 1 ? `<button class="btn er" data-a="serRem" data-e="${e}" data-i="${i}">Remover série</button>` : ""}`);
  },
  serTipoOk(d) { const q = S.wk.ser[+d.e]?.[+d.i]; if (!q) return; const pl = wkIt(+d.e).ser[+d.i];
    if (d.v) { q.tp = d.v; if (pl) pl.tp = d.v; } else { delete q.tp; if (pl) delete pl.tp; }
    if (d.v === "d" && !q.dr && !XS()[+d.e].so) q.dr = novasQuedas(); if (d.v !== "d") delete q.dr; desenhar(); AC.serTipo(d); dizer(`Série ${+d.i + 1}: ${TIPOS_SER[d.v || ""][1]}`); },
  quedaMais(d) { const q = S.wk?.ser[+d.e]?.[+d.i]; if (!q?.dr || q.dr.length >= 5) return; q.dr.push({ kg: "", reps: "" }); desenhar(); dizer(`${q.dr.length}ª queda adicionada`); const c = $(`[data-k="dkg"][data-e="${d.e}"][data-i="${d.i}"][data-q="${q.dr.length - 1}"]`); if (c) c.focus({ preventScroll: true }); },
  quedaRem(d) { const q = S.wk?.ser[+d.e]?.[+d.i]; if (!q?.dr) return; q.dr.splice(+d.q, 1);
    if (!q.dr.length) { delete q.dr; delete q.tp; const pl = wkIt(+d.e).ser[+d.i]; if (pl) delete pl.tp; desenhar(); dizer(`Série ${+d.i + 1}: sem quedas, voltou a ser normal`); return; }
    desenhar(); dizer("Queda tirada"); },
  serRpe(d) { const q = S.wk.ser[+d.e]?.[+d.i]; if (!q) return; if (d.v) q.rpe = +d.v; else delete q.rpe; desenhar(); AC.serTipo(d); dizer(d.v ? `Série ${+d.i + 1}: RPE ${d.v}` : "Esforço apagado"); },
  cronoAbre(d) {
    const e = +d.e, x = XS()[e], i = prox(e); if (i < 0) return toast(`${x.nome}: todas as séries feitas`);
    const meta = (num(S.wk.ser[e][i].reps) || 0) * (x.min ? 60 : 1); const roda = T.crono?.t0 && T.crono.e === e && T.crono.i === i && T.crono.id === x.id; if (!roda) T.crono = { e, i, id: x.id, t0: 0, meta, vib: false };
    abrir(`${esc(x.nome)} · série ${i + 1}`, `<p class="crono" id="crn" aria-live="off">${roda ? mmss((Date.now() - T.crono.t0) / 1000) : "0:00"}</p><p class="s p2" style="text-align:center">${meta ? `Meta: ${x.min ? `${meta / 60} min` : `${meta} s`}` : "Sem meta de tempo"}</p>
      <button class="btn mt" id="crb" data-a="cronoIr">${roda ? "Parar e anotar" : "Iniciar"}</button>${FECHAR}`);
  },
  cronoIr() {
    const c = T.crono; if (!c || !S.wk) return;
    if (!c.t0) { c.t0 = Date.now(); const b = $("#crb"); if (b) b.textContent = "Parar e anotar"; dizer("Cronômetro iniciado"); return; }
    const seg = Math.max(1, Math.round((Date.now() - c.t0) / 1000)); T.crono = null;
    S.wk.ser[c.e][c.i].reps = String(XS()[c.e]?.min ? Math.max(1, Math.round(seg / 60)) : seg); fechaE(); registrar(c.e, c.i);
  },
  anilhas(d) {
    const e = +d.e, x = XS()[e], ss = S.wk.ser[e], q = ss[Math.max(0, prox(e))] || ss[ss.length - 1];
    abrir(`Anilhas: ${esc(x.nome)}`, `<div class="avn mt"><div><label class="rot" for="anikg">Carga total (kg)</label><input id="anikg" class="campo" data-f="anilha" inputmode="decimal" autocomplete="off" value="${esc(q?.kg || "")}"></div>
      <div><label class="rot" for="anibar">Barra</label><select id="anibar" class="campo" data-f="anilha">${[[20, "Olímpica, 20 kg"], [15, "Feminina, 15 kg"], [10, "Curta, 10 kg"], [0, "Sem barra"]].map(([v, l]) => `<option value="${v}"${v === barraDe(x) ? " selected" : ""}>${l}</option>`).join("")}</select></div></div>
      <div id="anires" class="mt2" aria-live="polite">${anilhasTx(num(q?.kg), barraDe(x))}</div>${FECHAR}`);
  },
  aquecer(d) {
    const e = +d.e, x = XS()[e], ss = S.wk.ser[e], w = num((ss.find(q => q.tp !== "a") || {}).kg);
    if (ss.some(q => q.tp === "a")) return toast("Este exercício já tem aquecimento");
    if (!(w > 0)) return toast("Preencha a carga da primeira série antes");
    largar(); const it = wkIt(e);
    const barra = exBase(x.id) && usaAnilha(x) ? barraDe(x) : 0;   /* a barra sozinha já pesa: o aquecimento não começa abaixo dela */
    const novas = AQUECE.map(([p, r]) => [Math.max(barra, Math.round(w * p / 2.5) * 2.5), r]).filter(([kg], i, a) => kg > 0 && kg < w && a.findIndex(o => o[0] === kg) === i);
    if (!novas.length) return toast("A carga é leve demais para aquecer com menos");
    ss.unshift(...novas.map(([kg, r]) => ({ kg: kgf(kg), reps: String(r), ok: false, tp: "a" })));
    it.ser.unshift(...novas.map(([kg, r]) => ({ kg: kgf(kg), r: String(r), r2: "", tp: "a" })));
    S.wk.at = -1; S.wk.mudou = true; fechaE(); desenhar(); toast(`${novas.length} ${novas.length === 1 ? "série" : "séries"} de aquecimento: ${novas.map(([kg, r]) => `${kgf(kg)} × ${r}`).join(", ")}`);
  },
  exCriar(d) {
    const nome = String($("#expq")?.value || "").trim().slice(0, 40), k = fichaK(); if (!nome || !S.wk) return;
    AC.exPick({ v: exPropCria(k, nome, d.v).id });
  },
  /* exercício criado por você: mudar o nome, o jeito de anotar, ou tirar da lista */
  exPropAbre(d) {
    const noTreino = dlg.open && T.exPick && S.wk, k = noTreino ? fichaK() : S.persK, p = exProprios(k).find(x => x.id === d.v); if (!p) return;
    T.exProp = { k, id: p.id, reg: p.reg || "reps", nome: p.nome, volta: noTreino ? { ...T.exPick } : null }; exPropTela();
  },
  exPropReg(d) { const e = T.exProp; if (!e) return; e.nome = $("#exp-nome", dlg)?.value ?? e.nome; e.reg = d.v; exPropTela(); $(`[data-a=exPropReg][data-v="${d.v}"]`, dlg)?.focus(); },
  exPropSalva() {
    const e = T.exProp, L = e && exProprios(e.k), p = L?.find(x => x.id === e.id); if (!p) return;
    const nome = String($("#exp-nome", dlg)?.value || "").trim().slice(0, 40), er = $("#exp-er", dlg);
    const erro = !nome ? "Digite o nome do exercício." : L.some(x => x !== p && !x.fora && norm(x.nome) === norm(nome)) ? "Você já criou um exercício com esse nome." : "";
    if (erro) { if (er) { er.textContent = erro; er.hidden = false; } $("#exp-nome", dlg)?.focus(); return; }
    p.nome = nome; exPropPoeReg(e.k, p, e.reg);
    exPropVolta(); toast("Exercício salvo");
  },
  exPropTira() {
    const e = T.exProp, p = e && exProprios(e.k).find(x => x.id === e.id); if (!p) return;
    p.fora = true; exPropVolta();
    toastDesf(`${p.nome} saiu da lista`, () => { delete p.fora; const l = dlg.open && T.exPick && $("#expl", dlg); if (l) l.innerHTML = exPickLista(T.exPick.q); });
  },
  serRem(d) {
    const e = +d.e, i = +d.i, it = wkIt(e); if (!S.wk || S.wk.ser[e].length < 2) return;
    largar(); const foto = wkFoto(); S.wk.ser[e].splice(i, 1); it.ser.splice(Math.min(i, it.ser.length - 1), 1); S.wk.at = -1; S.wk.mudou = true; fechaE(); desenhar(); wkDesfazer(foto, `Série ${i + 1} removida`);
  },
  rotSalvar() {
    const r = S.fimT?.r, t = r && (S.treinos || []).find(q => q.id === r.tid); if (!t) return;
    t.l = copia(r.lista).map(it => { const c = { ...it }; return c; }); r.mudou = false; desenhar(); gravar(); toast(`${t.nome}: rotina atualizada`);
  },
  desmarcar(d) { S.wk.ser[d.e][d.i].ok = false; S.rest = null; dizer(`Série ${+d.i + 1} desmarcada`); desenharSerie(); const c = $(`[data-a=registrar][data-e="${d.e}"][data-i="${d.i}"]`); if (c) c.focus({ preventScroll: true }); },
  certo(d) { fechaE(); registrar(+d.e, +d.i, true); },
  rs(d) { S.rest = +d.v ? S.rest + d.v * 1000 : null; if (S.rest) S.restTot = Math.max(S.restTot || 0, S.rest - Date.now()); descanso(); if (!S.rest) { const b = $("[data-a=registrar]"); if (b) b.focus({ preventScroll: true }); } },
  histM(d) { T.hm = d.v; AC.hist({ e: d.e, fica: 1 }); const b = dlg.querySelector(`[data-a=histM][data-v="${d.v}"]`); if (b) b.focus(); },
  grafTudo(d) {
    T.grafTudo = !!d.v; S.ptG = null;
    if (!d.e) return desenhar();
    AC.hist({ e: d.e, fica: 1 }); const b = dlg.querySelector(`[data-a=grafTudo][data-v="${d.v}"]`); if (b) b.focus();
  },
  tabMais(d) { const y = dlg.scrollTop, n = (T.tabN || 20) + 20; AC.hist({ e: d.e, n, fica: 1 }); dlg.scrollTop = y; },
  histV(d) { T.histV = d.v; AC.hist({ e: d.e, fica: 1 }); $(`[data-a=histV][data-v="${d.v}"]`, dlg)?.focus({ preventScroll: true }); },
  hist(d) { const x0 = XS()[d.e]; if (!d.fica) T.histV = null; const vs = varsComHist(x0, id => exPor(fichaK(), id)), x = vs.find(q => q.id === T.histV) || x0; T.histE = +d.e; T.tabN = d.n || 20; abrir(`Evolução: ${vs.length > 1 ? movDe(fichaK(), x).nome : x.nome}`, `${vs.length > 1 ? varAbas("histV", vs, x, ` data-e="${d.e}"`) : ""}${histDe(x).length ? histHtml(x, vs) : `<p class="mt">${antDe(x) ? "No treino anterior: " + antDe(x).filter(Boolean).map(([kg, r]) => val(x, kg, r)).join(", ") + "." : `Sem registro anterior. ${x.tempo ? "Comece com um tempo que você aguente sem perder a postura." : x.so ? "Comece com as repetições que você faz sem perder a postura." : "Comece com uma carga que você controle bem."}`}</p>`}${FECHAR}`); },
  demo(d) {
    const x = XS()[d.e], tem = CORPO[x.id]; A = { on: false, t0: 0, p: 0, raf: 0 };
    abrir(x.nome, `${tem ? `<svg class="palco" viewBox="0 0 320 204" role="img" aria-label="Desenho do movimento. A descrição está nos passos abaixo."></svg><div class="ctl"><button data-a="tocar" data-v="${x.id}">Reproduzir</button><button data-a="pos" data-v="${x.id}" data-k="0">Em cima</button><button data-a="pos" data-v="${x.id}" data-k="1">Embaixo</button></div>` : '<p class="s p2 mt">A animação deste exercício ainda não foi feita.</p>'}${avisoPerigo(x.id)}<ol class="pas">${x.passos.map(p => `<li>${p}</li>`).join("")}</ol>${FECHAR}`);
    if (tem) quadro(x.id);
  },
  tocar(d) { A.on ? parar() : tocar(d.v); },
  pos(d) { parar(); A.p = +d.k ? CICLO / 2 : 0; quadro(d.v); botaoT(); },
  rolar() { rolarVai(); },
  fechar() { dlg.close(); },
  tentaSalvar() { toast(salvar() ? "Salvo" : "Ainda não deu para salvar"); },
  lembAjustes() { avisaApp({ tipo: "ajustes" }, true); },
  lembPede() { S.lembPediu = true; avisaApp({ tipo: "lembretes", lista: lembretesLista(), pedir: true }, true); desenhar(); },
  lembDepois() { S.lembPediu = true; desenhar(); toast("Dá para ligar no Perfil, em Meta da semana"); },
  porco() {
    const r = ["pula", "balanca"][T.pr = ((T.pr ?? -1) + 1) % 2];
    reage(".vivo .pc", r); if (r === "pula") { reage(".vivo .sb", "pula"); } reage(".vivo .faisca", "estoura"); vibrar(r === "pula" ? [10, 60, 18] : 12);
    encheDeNovo(); dizer(`Pote: ${brl(pote())} este mês`); },
  potinho() { const g = $("#anil"); if (g) { g.classList.remove("gira"); void g.getBoundingClientRect(); g.classList.add("gira"); } vibrar(10);
    const t = TETO(), v = pote(), falta = Math.max(0, t - v);
    abrir(`Pote de ${MES_N}`, `<p class="big din mt">${brl(v)}</p>${resumoPote(ongsComSaldo())}<div class="meter pt" aria-hidden="true"><i style="width:${Math.min(100, v / t * 100)}%"></i></div>
      <p class="mt">${emTeste() ? TESTE_SEM_VALOR : semAcesso() ? "O pote está parado até você reativar o plano." : falta > 0 ? `Faltam <b>${brl(falta)}</b> para encher o pote do mês. Cada treino separa cerca de ${tetoPorTreino(P(), metaSem(), SEMS)}.` : "O pote do mês está cheio."}</p><button class="btn" data-a="irImpacto">Ver seu pote</button>${FECHAR}`); },
  relSem() { S.tela = "progresso"; S.sub.progresso = "semana"; desenhar(true); },
  irHist() { S.histDe = S.tela === "perfil" && T.ps === "impacto" ? "impacto" : S.tela === "inicio" ? "inicio" : null; S.tela = "progresso"; S.sub.progresso = "hist"; S.histK = ""; desenhar(true); },
  irImpacto() { fechaE(); S.sub.impacto = "pote"; AC.ir({ v: "impacto", de: S.tela === "inicio" ? "inicio" : null }); },
  finalizar() {
    if (!S.wk) return;
    const feitasAgora = feitas(), fs = nSer() - feitasAgora, fm = faltaSer(), ft = Math.ceil((tMin() - tempoWk()) / 60), k = fichaK();
    const extra = feitoHoje(k) || !vale(k);
    if (fs > 0 || ft > 0 || fm > 0) return abrir(extra ? "O treino ainda não acabou" : "Ainda não dá para contar este treino", `<p class="mt">${extra ? "Para registrar o treino extra completo, falta:" : "Para contar na semana, falta:"}</p><ul style="padding-left:21px;margin-top:5px">${fs > 0 ? `<li>registrar ${fs} ${fs === 1 ? "série" : "séries"}</li>` : ""}${fm > 0 ? `<li>adicionar ${fm} ${fm === 1 ? "série" : "séries"}: o mínimo é ${SER_MIN}</li>` : ""}${ft > 0 ? `<li>treinar por mais ${ft} min</li>` : ""}</ul>
      <button class="btn" data-a="fechar">Continuar treino</button>
      ${feitasAgora ? '<p class="s p2 mt">Você pode guardar as séries feitas como parcial. A meta e o pote ficam iguais.</p><button class="btn b2" data-a="salvarParcial">Salvar treino parcial</button>' : ""}<button class="lk mt" style="color:var(--erro)" data-a="descartar">Descartar treino</button>`);
    largar();
    const series = seriesDaFicha(), vol = volumeWk();
    const rec = XS().map((x, e) => (r => r ? `${x.nome}: ${val(x, r.s[0], r.s[1])} (${r.tipos.join(", ")})` : "")(recordeNoTreino(x, e))).filter(Boolean);
    registraCargas(series); T.festa = { de: nivelPote() }; vibrar([20, 60, 30]); const m = MODS.find(q => q.k === k); if (m && !extra) T.novoM = { k, i: Math.min(modSem(m), ativMeta(k) - 1) };
    const nome = S.wk.nome || FICHAS[k].nome, dur = Math.round(tempoWk()), tipo = k === "academia" ? "gym" : k;
    const ant = S.novos.filter(n => n.tipo === tipo && n.nome === nome && !n.parcial && (n.vol || n.dur)).at(-1);
    const resumo = { nome, data: DATA_CENARIO.slice(0, 5), dur, vol, ser: feitasAgora, rec, ant, tid: S.wk.tid, mudou: !!S.wk.mudou, lista: copia(S.wk.lista) };
    const antes = fimAntes(), msg = registraTreino(nome, tipo, ongDoTreino(S.wk), emTeste() || S.testeAte !== null && S.wk.ini < S.testeAte, { ...(vol > 0 ? { vol, vg: volPorRegiao() } : {}), ...(rec.length ? { nrec: rec.length } : {}), dur, nser: feitasAgora, sr: seriesFeitas(), fx: XS().map((x, e) => [x.nome, S.wk.ser[e].filter(q => serieFeita(x, q)).length]).filter(x => x[1]) });
    if (k === "academia" && !extra) T.novoG = gymSem() - 1;
    abreFim(antes, msg, resumo);
    encerraFicha(msg);
  },
  salvarParcial() {
    if (!S.wk || !feitas()) return;
    fechaE();
    largar();
    const k = fichaK(), nome = S.wk.nome || FICHAS[k].nome, ong = ongDoTreino(S.wk), series = seriesDaFicha();
    registraCargas(series); const antes = fimAntes(), vol = volumeWk();
    S.novos.push({ data: DATA_CENARIO.slice(0, 5), dia: DATA_TREINO_ISO, nome, tipo: k === "academia" ? "gym" : k, ong,
      teste: emTeste(), emPausa: !!S.pausa, extra: true, parcial: true, ...(vol > 0 ? { vol, vg: volPorRegiao() } : {}), series, sr: seriesFeitas(), dur: Math.round(tempoWk()) });
    S.ultimoTreino = { nome, ong, valor: 0, extra: true, parcial: true };
    abreFim(antes, "A meta e o pote ficam iguais.", { ser: feitas(), vol: volumeWk(), dur: Math.round(tempoWk()), rec: [] });
    encerraFicha("Treino parcial salvo. A meta e o pote ficam iguais.");
  },
  descartar() { abrir("Descartar este treino?", `<p class="mt">${feitas() ? `${feitas() === 1 ? "A série registrada será apagada." : `As ${feitas()} séries registradas serão apagadas.`}` : "Nenhuma série foi registrada ainda."}</p><button class="btn" data-a="fechar">Continuar treino</button><button class="btn er" data-a="descartaOk">Descartar</button>`); },
  descartaOk() { fechaE(); if (S.wk) S.ultimoTreino = { nome: S.wk.nome || FICHAS[fichaK()]?.nome || "o treino", valor: 0, ong: S.ong, motivo: "Ele foi descartado: a meta e o pote ficam iguais." }; S.wk = S.rest = null; S.tela = "inicio"; desenhar(true); },
  dmTempo() { S.wk.mais += 300; V.dm = true; desenhar(); },
  dmSer() {
    largar(); tocaWk();
    XS().forEach((x, e) => S.wk.ser[e].forEach(s => {
      if (serieFeita(x, s)) return;
      const [kg, r] = numerosDaSerie(x, s);
      if (!x.so && !(kg >= 0 && kg < 1000)) s.kg = "14";
      if (!Number.isSafeInteger(r) || r < 1 || (!x.tempo && !repeticoesValidas(r))) s.reps = "10";
      s.ok = true;
    }));
    S.wk.at = -1; S.rest = null; V.dm = true; desenhar();
  },
  /* treino que ficou aberto de outro dia */
  abertoFim() { fechaE(); if (S.wk) AC.finalizar(); else if (S.run) AC.runFim(); },
  buraco(d) { const r = S.run; if (!r?.buraco) return; const b = r.buraco; delete r.buraco; fechaE();
    if (d.v === "soma") { r.t = Math.min(RUN_MAX, r.t + b); AC.runVolta(); } else desenhar(); },
  hojeInclui(d) { const k = d.v; if (!podeIncluirHoje(k)) return;
    S.disp = [...new Set(dispDe().concat(HOJE_D))].sort(); const pl = semPlano(); pl[HOJE_D].push(k); S.semana = pl; S.compHoje = null; fixaHoje(); const metaAntes = metaSemAtual();
    /* a meta da semana de entrada acompanha o dia que entrou, sem diminuir a de nenhuma atividade */
    if (S.entrada) { const c = cabeNaEntrada(pl, S.entrada.dias); S.entrada.cabe = c.map((n, i) => Math.max(n, S.entrada.cabe?.[i] || 0)); }
    if (S.run?.k === k) Object.assign(S.run, { vale: !cFeita(k), extra: cFeita(k) });
    const meta = metaSemAtual(); desenhar(); toast(meta > metaAntes ? `Hoje entrou nos seus dias. A meta desta semana agora é ${meta} ${meta === 1 ? "treino" : "treinos"}` : "Hoje entrou nos seus dias"); },
  /* corrida */
  tipoRun(d) { S.tipoRun = d.v; desenhar(); },
  runOnde(d) { T.runOnde = d.v; desenhar(); },
  livreExAbre() { const k = cK(); if (S.run || !LIVRES[k]) return; T.livreQ = ""; T.listaN = {};
    abrir(`Exercícios de ${LIVRES[k === "corrida" ? S.tipoRun : k].toLowerCase()}`, `<label class="rot mt" for="livreq">Buscar</label><input id="livreq" class="campo" type="search" data-f="livreq" autocomplete="off" placeholder="Nome do exercício"><div id="livrelist">${livreExLista()}</div><button class="btn b2 mt" data-a="fechar">Voltar</button>`); },
  livreExPoe(d) { T.livreEx = d.v || ""; fechaE(); desenhar(); dizer(d.v ? `${d.v} escolhido` : "Sem exercício"); },
  livreIni(d) { if (treinoAtivo() || !LIVRES[d.v]) return; const modo = livreModo(ativDe(d.v)), ex = livreEsc(d.v, modo); T.livreVai = { modo, l: ex ? [etNorm({ ...ex, v: 20 })] : [] }; AC.tComeca({ v: "livre-" + d.v }); T.livreVai = null; },
  livreTodas(d) { AC.irHist(); AC.histK({ v: d.v }); },
  aulaIni() { if (S.wk || S.run) return; S.wk = { k: "funcional", aula: true, ong: S.ong, nome: "Aula de funcional", lista: [], ini: Date.now(), mais: 0, ab: 0, at: -1, er: "", ser: [] }; S.rest = null; S.tela = "treino"; S.sub.treino = "funcional"; desenhar(true); dizer("Aula começou"); },
  runIni(treino) { const k = cK(), vai = T.livreVai, modo = vai && MODOS_C[k] ? vai.modo : ""; S.run = { k, pk: treino.pk, ong: S.ong, nome: treino.nome, lista: copia(vai ? vai.l : treino.l), ...(modo === "esteira" ? { modo, semGps: true } : {}), etapa: 0, etIni: 0, st: "gravando", t: 0, anc: Date.now() + 3000, cont: true, vel: 1, vale: !cFeita(k), extra: cFeita(k), ...(calFixo() || CARDIO[k].tempo || modo === "esteira" ? {} : { gps: novoGps() }) }; kmAntes = 0; gpsSt = "procura"; gpsAcerta(); desenhar(true); dizer("Começa em 3 segundos"); },
  /* na contagem ainda não há nada para finalizar: volta para a escolha */
  runCancela() { if (!S.run) return; if (!S.run.cont) return AC.runFim(); S.run = null; kmAntes = -1; gpsAcerta(); desenhar(true); toast("Contagem cancelada"); },
  runJa() { if (!S.run?.cont) return; S.run.anc = Date.now(); delete S.run.cont; salvar(); desenhar(); dizer("Gravando"); },
  runEtapa(d) {
    const r = S.run, i = (r?.etapa || 0) + Number(d.v);
    if (!r?.lista?.length || i < 0 || i > r.lista.length) return;
    r.etapa = i; r.etIni = tempoRun(); r.etM = r.k === "natacao" ? cDist(r.k, r.etIni) : 0; desenhar();
    if (r.lista[i]) {
      dizer(`Etapa ${i + 1}: ${r.lista[i].nome}`);
      if (d.v === "-1") $("#etapa-atual")?.focus();
    } else $("#etapa-feita")?.focus();
  },
  runModo(d) {
    const r = S.run, modo = r && MODOS_C[r.k]?.find(([v]) => v === d.v);
    if (!modo || d.v === cModo(r.k)) return;
    const t = tempoRun(), anterior = cModo(r.k), tempo = tempoNoModo(r.k, t);
    r.temposModo ||= {};
    r.temposModo[anterior] = tempo;
    r.inicioModo = t;
    r.modo = d.v;
    if (r.semGps && !r.gps && !calFixo()) r.gps = novoGps();   // começou na esteira e foi para a rua
    if (r.gps) r.gps.novo = true;
    gpsAcerta(); desenhar();
    dizer(modo[1] + ". Cada modo tem sua própria medição.");
  },
  runPis(d) { const r = S.run; if (!naPiscina(r?.k, r)) return;
    /* sem piscinas no tamanho atual, "Tirar 1" desfaz a última do tamanho anterior */
    if (Number(d.v) < 0 && !r.voltas && r.m0) { r.m0 = Math.max(0, r.m0 - (r.piscAnt || 25)); desenhar(); dizer(`${cDist(r.k, 0)} m no total`); return; }
    r.voltas = Math.max(0, (r.voltas || 0) + Number(d.v)); if (etapaAnda()) return; desenhar(); dizer(`${r.voltas} ${r.voltas === 1 ? "piscina" : "piscinas"}, ${cDist(r.k, 0)} m no total`); },
  runPiscTam(d) { const r = S.run, p = Number(d.v); if (!naPiscina(r?.k, r) || ![25, 50].includes(p) || p === (r.pisc || 25)) return;
    /* as piscinas já marcadas continuam valendo o que valiam; o tamanho novo vale para as próximas */
    if (r.voltas) { r.m0 = (r.m0 || 0) + (r.pisc || 25) * r.voltas; r.voltas = 0; r.piscAnt = r.pisc || 25; }
    r.pisc = p; desenhar(); dizer(`Piscina de ${p} m${r.m0 ? `. Os ${r.m0} m já nadados continuam valendo` : ""}`); },
  treinei(d) { if (treinoAtivo() || !regTodas().includes(d.v)) return; T.rgDia = diaDoApp(); trGarante(); if (dlg.open) fechaE(); if (d.v === "bike") return AC.regFeito({ v: "bike", t: "livre-bike" }); S.treineiK = d.v; S.tela = "treinei"; desenhar(true); },
  treineiVolta() { S.tela = "inicio"; desenhar(true); },
  avAbre(d) { if (!regTodas().includes(d.v)) return; if (!FICHAS[d.v]) return AC.regFeito({ v: d.v, t: "avulso" });
    S.avK = d.v; T.av = avNovo(); T.avErr = ""; S.tela = "avulso"; desenhar(true); },
  avVolta() { T.av = null; T.avErr = ""; S.tela = "treinei"; desenhar(true); },
  avSalvar() { avLer(); T.av.salvar = !T.av.salvar; desenhar(); if (T.av.salvar) $("#avNome")?.focus(); },
  avMais() { avLer(); T.av.exs.push({ id: "", ser: "", reps: "", kg: "" }); T.avErr = ""; desenhar(); $(`#avE${T.av.exs.length - 1}`)?.focus(); },
  avTira(d) { avLer(); const i = +d.i, av = T.av; if (av.exs.length < 2) return; const [x] = av.exs.splice(i, 1); desenhar();
    toastDesf(`Exercício ${i + 1} tirado`, () => { if (T.av !== av || S.tela !== "avulso") return false; avLer(); av.exs.splice(i, 0, x); }); },
  avEscolhe(d) { avLer(); T.avPick = { i: +d.i, q: "" }; T.fMu = T.fEq = "";
    abrir("Escolha o exercício", `<div class="calbusca mt">${I.lupa}<input type="search" id="avq" data-f="avq" placeholder="Pesquise um exercício" aria-label="Pesquisar exercício" autocomplete="off" enterkeyhint="search"></div><div id="avlista">${avLista()}</div>${FECHAR}`); },
  avPoe(d) { const p = T.avPick, x = p && T.av?.exs[p.i]; if (!x || !exPor(S.avK, d.v)) return; x.id = d.v; if (exPor(S.avK, d.v).so) x.kg = ""; T.avPick = null; T.avErr = T.avCampo = ""; fechaE(); desenhar(); $(`#avR${p.i}`)?.focus(); },
  avOk() {
    const k = S.avK; if (!k || !FICHAS[k] || !T.av || !regTodas().includes(k)) return;
    avLer();
    if (regVirou()) { T.avErr = REG_VIROU; T.avCampo = ""; desenhar(); $("#avErr")?.scrollIntoView?.({ block: "center" }); return; } const a = T.av, c = regCampo(k), min = num(a.min), nomes = Object.fromEntries(a.exs.filter(x => x.id && exPor(k, x.id)).map(x => [x.id, exPor(k, x.id).nome]));
    const exs = a.exs.filter(x => x.id && nomes[x.id]); let campo = "avMin";
    let erro = !Number.isFinite(min) ? "Informe a duração em minutos, como 40." : min < c.min ? `Informe pelo menos ${c.min} min para o treino contar.` : min > c.max ? `Confira a duração: o máximo é ${c.max} min.` : "";
    if (!erro && !exs.length) { erro = "Escolha pelo menos um exercício."; campo = "avE0"; }
    if (!erro) for (const x of exs) {
      const e = exPor(k, x.id), i = a.exs.indexOf(x), r = num(x.reps), kg = !e.so && String(x.kg || "").trim() ? num(x.kg) : null, max = regDe(e) === "tempo" && !e.min ? 3600 : AV_REPS, ns = String(x.ser || "").trim() ? num(x.ser) : 1;
      if (!Number.isInteger(ns) || ns < 1 || ns > AV_SER) { erro = `Informe as séries de ${nomes[x.id]}, de 1 a ${AV_SER}.`; campo = "avS" + i; break; }
      if (!Number.isInteger(r) || r < 1 || r > max) { erro = `Informe ${{ Repetições: "as repetições", Minutos: "os minutos", Segundos: "os segundos" }[avRot(e)]} de ${nomes[x.id]}, de 1 a ${max}.`; campo = "avR" + i; break; }
      if (kg !== null && (!Number.isFinite(kg) || kg < 0 || kg > AV_KG)) { erro = `Confira os kg de ${nomes[x.id]}: o máximo é ${AV_KG}.`; campo = "avK" + i; break; }
    }
    if (erro) { T.avErr = erro; T.avCampo = campo; desenhar(); $("#" + campo)?.focus(); return; }
    T.avCampo = "";
    /* 3 séries de 10 viram três séries: histórico, cargas e volume contam cada uma */
    exs.splice(0, exs.length, ...exs.flatMap(x => Array.from({ length: num(x.ser) || 1 }, () => x)));
    const comKg = x => { const e = exPor(k, x.id); return e && !e.so && regDe(e) !== "tempo" && String(x.kg || "").trim() !== ""; };
    const lista = exs.map(x => { const e = exPor(k, x.id); return { nome: nomes[x.id], reps: num(x.reps), ...(regDe(e) === "tempo" ? { un: e.min ? "min" : "s" } : {}), ...(comKg(x) ? { kg: num(x.kg) } : {}) }; });
    let salvo = "";
    if (a.salvar) {
      if (limiteDeFichas()) return avisoLimiteDeFichas();
      const grupos = new Map(); exs.forEach(x => grupos.set(x.id, (grupos.get(x.id) || []).concat([x])));
      const l = [...grupos].map(([id, xs]) => { const e = exPor(k, id), it = itPadrao(e);
        if (regDe(e) !== "tempo") it.ser = xs.map(x => ({ kg: comKg(x) ? kgf(num(x.kg)) : "", r: String(num(x.reps)), r2: "" }));
        return it; });
      salvo = String(a.nome || "").trim().slice(0, 40) || nomeLivreDaFicha(k, n => `Treino avulso ${n}`);
      trGarante(); S.treinos.push({ id: "t" + Date.now(), pk: k, nome: salvo, de: DATA_CENARIO.slice(0, 5), l });
    }
    /* a carga mais pesada de cada exercício entra na aba Carga */
    const series = {}; exs.filter(comKg).forEach(x => (series[x.id] ||= []).push([num(x.kg), num(x.reps)]));
    if (Object.keys(series).length) registraCargas(series);
    const sr = []; exs.forEach((x, i) => { const e = exPor(k, x.id), s = [lista[i].kg || 0, lista[i].reps], ja = sr.find(q => q[0] === x.id); if (ja) ja[3].push(s); else sr.push([x.id, nomes[x.id], serMedida(e), [s]]); });
    T.av = null; T.avErr = "";
    regGrava(k, salvo || "Treino avulso", `${String(min).replace(".", ",")} min`, { exs: lista, sr });
    if (salvo) toast(`Treino registrado e salvo nos seus treinos: ${salvo}`);
  },
  regFeito(d = {}) {
    if (treinoAtivo()) return; T.rgDia = diaDoApp();
    const l = regTodas(), falta = regPendentes(), k = d.v || (l.length === 1 ? l[0] : ""), linhaK = x => `<button class="btn b2" data-a="treinei" data-v="${x}">${ativIco(x)}${ativNome(x)}</button>`;
    if (!k) return abrir("Registrar treino feito", l.length
      ? `<p class="mt">Qual atividade você fez hoje?</p>${falta.map(linhaK).join("")}${falta.length && l.length > falta.length ? '<h3 class="mt2">Como treino extra</h3>' : ""}${l.slice(falta.length).map(linhaK).join("")}<p class="s p2 mt">${REGRA_MANUAL}</p><button class="btn b2" data-a="fechar">Voltar</button>`
      : `<p class="mt">Escolha uma atividade na sua semana para registrar treinos.</p>${FECHAR}`);
    if (!l.includes(k)) return;
    const c = regCampo(k, d.m), t = d.t && d.t !== "avulso" ? treineiAchar(k, d.t) : null, avulso = d.t === "avulso";
    const ini = t && FICHAS[t.pk] ? Math.max(c.min, minEx(exsDaLista(t.pk, t.l))) : c.min;
    const tt = d.t ? ` data-t="${esc(d.t)}"` : "";
    abrir(t ? esc(t.nome) : avulso ? "Treino avulso" : `Registrar ${ativNome(k).toLowerCase()}`, `<p class="mt">Feito hoje, ${dataLonga(DATA_TREINO_ISO)}. Só dá para registrar o treino do dia: um treino de outro dia que não foi registrado fica fora da semana.</p>
      <label class="rot mt" for="rgV">${c.rot}</label><input id="rgV" class="campo" data-enter="*" inputmode="decimal" autocomplete="off" value="${String(ini).replace(".", ",")}" aria-describedby="rgMin rgErr">
      <p class="s p2 mt" id="rgMin">Para contar: pelo menos ${String(c.min).replace(".", ",")} ${c.un}.</p>
      ${k === "corrida" ? `<button class="lk" data-a="regFeito" data-v="corrida"${tt} data-m="${d.m === "esteira" ? "" : "esteira"}">${d.m === "esteira" ? "Foi na rua? Registrar em km" : "Foi na esteira? Registrar em minutos"}</button>` : ""}
      ${regTempo(k, d.m) ? `<label class="rot" for="rgT">Tempo em minutos (opcional)</label><input id="rgT" class="campo" data-enter="*" inputmode="decimal" autocomplete="off" aria-describedby="rgErr">` : ""}<p class="erro" id="rgErr" role="alert"></p>
      <p class="s p2 mt">${!regConta(k) ? `${EXTRA_CURTA}` : S.pausa ? "Conta para a meta. Com a pausa ligada, a sequência fica parada até você retomar." : "Conta para a meta e para a sequência."}${regConta(k) ? " O pote fica igual: só treinos acompanhados pelo app separam valor para a ONG." : ""}</p>
      <button class="btn" data-a="regFeitoOk" data-v="${k}"${tt} data-m="${d.m || ""}">Registrar</button><button class="btn b2" data-a="fechar">Voltar</button>`);
  },
  regFeitoOk(d = {}) {
    const k = d.v, c = k && regTodas().includes(k) && regCampo(k, d.m), v = num($("#rgV")?.value ?? "");
    if (!c) return fechaE();
    const tx = String($("#rgT")?.value ?? "").trim(), tm = tx ? num(tx) : 0, m = c.un === "km" ? v * 1000 : c.un === "m" ? v : 0;
    let campo = "rgV", erro = regVirou() ? REG_VIROU : !Number.isFinite(v) ? `Digite só o número, como ${c.un === "km" ? "5,2" : c.un === "m" ? "750" : "40"}.`
      : v < c.min ? `Informe pelo menos ${String(c.min).replace(".", ",")} ${c.un} para o treino contar.`
      : v > c.max ? `Confira o valor: o máximo para registrar é ${String(c.max).replace(".", ",")} ${c.un}.` : "";
    /* o tempo é opcional; se vier, precisa combinar com a distância */
    if (!erro && tx && !(tm > 0 && tm <= 1440)) { erro = "Confira o tempo: digite os minutos, como 32."; campo = "rgT"; }
    if (!erro && tm && m / (tm * 60) > (k === "bike" ? 20 : k === "natacao" ? 2.6 : 7)) { erro = "Confira o tempo: ele é curto demais para essa distância."; campo = "rgT"; }
    if (erro) { const e = $("#rgErr"); if (e) e.textContent = erro; if (erro !== REG_VIROU) $("#" + campo)?.setAttribute("aria-invalid", "true"); $("#" + campo)?.focus(); return; }
    fechaE();
    const t = d.t && d.t !== "avulso" ? treineiAchar(k, d.t) : null;
    regGrava(k, t ? t.nome : d.t === "avulso" ? "Treino avulso" : `${ativCurto(k)} (registrado depois)`, `${String(v).replace(".", ",")} ${c.un}`, tm && m ? { t: Math.round(tm * 60), m: Math.round(m) } : {});
  },
  gpsTenta() { gpsSt = "procura"; gpsAcerta(); desenhar(); },
  gpsSimula() { const r = S.run; if (!r?.gps || !simAnos) return; r.t = tempoRun(); delete r.cont; r.anc = Date.now(); r.st = "gravando"; r.gps = { ...novoGps(), sim: true, km: tempoNoModo(r.k, r.t) }; V.dmr = true; gpsAcerta(); desenhar(); },
  recibo(d) { const h = reciboDe(d.v); if (!h) return; T.recTr = false; abrir("Recibo do treino", reciboHtml(h, d.v)); reciboMostra(h); },
  recTr(d, e, b) { const h = reciboDe(d.v); if (!h) return; T.recTr = !T.recTr; if (b?.setAttribute) b.setAttribute("aria-checked", T.recTr); reciboMostra(h); },
  async recEnvia() { if (!T.recArq) return; if (window.poteNativo?.compartilha) return avisaApp({ tipo: "compartilhar", img: T.recUrl }, true); try { await navigator.share({ files: [T.recArq] }); } catch (e) { if (e.name !== "AbortError") toast("Não deu para compartilhar"); } },
  recSalva() { if (!T.recArq) return; const u = URL.createObjectURL(T.recArq), a = document.createElement("a"); a.href = u; a.download = T.recArq.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000); toast("Imagem salva nos downloads"); },
  verRota(d) { const h = historico().find(x => `${x.data}-${x.o}` === d.v); if (h) abrir(esc(h.nome), sessaoGpsHtml(h, `${diaCompleto(h.dia)}. ${dadosDoTreino(h)}`)); },
  runPausa() { S.run.t = tempoRun(); delete S.run.cont; S.run.st = "pausado"; if (S.run.gps) S.run.gps.novo = true; gpsAcerta(); desenhar(); dizer("Pausada"); },
  runVolta() { delete S.run.cont; S.run.anc = Date.now(); S.run.st = "gravando"; S.run.auto = false; S.run.visto = Date.now(); gpsAcerta(); desenhar(); dizer("Gravando"); },
  runVel() { S.run.t = tempoRun(); delete S.run.cont; S.run.anc = Date.now(); S.run.vel = S.run.vel > 1 ? 1 : 20; V.dmr = true; desenhar(); },
  runFim() {
    const t = tempoRun(), k = cK(), m = cDist(k, t), C = cRegra(k), pisc = S.run.pisc || 25;
    const ong = ongDoTreino(S.run), teste = emTeste(), valor = teste ? 0 : proxValor();
    const feito = cFeita(k), ok = cConta(k, t, m), conta = ok && !feito;
    const extra = ok && feito, tempo = tempoNoModo(k, t), modo = cModo(k);
    const outro = MODOS_C[k]?.find(([v]) => v !== modo && (
      S.run.temposModo?.[v] > 0 || (k === "natacao" && v === "piscina" && (S.run.voltas || S.run.m0))
    ));
    const parcial = !ok && (tempo >= 60 || m > 0 || (!outro && S.run.etapa > 0));
    const motivo = !ok ? `${ritmoImpossivel(k, t, m) && m >= C.min ? `${RITMO_IMPOSSIVEL} ` : `Para contar na semana, é preciso atingir pelo menos ${cMinTx(k)}. `}${parcial ? "Você pode salvar como parcial: entra no histórico, e a meta e o pote ficam iguais." : outro ? "Ainda não há uma medição para guardar neste modo." : "Ainda não há o que guardar deste treino."}`
      : extra ? (cFeitaHoje(k) ? "O treino extra entra no histórico. A meta e o pote ficam iguais." : FORA_TX) : "";
    const medida = C.tempo ? mmss(tempo) + (k === "bike" ? " de bike parada" : modo === "esteira" ? " na esteira" : "") : naPiscina(k)
      ? `${m} m (${S.run.voltas || 0} ${S.run.voltas === 1 ? "piscina" : "piscinas"} de ${pisc} m${S.run.m0 ? `, mais ${S.run.m0} m antes da troca` : ""}) em ${mmss(tempo)}`
      : `${k === "natacao" ? Math.round(m) + " m" : km2(m) + " km"} em ${mmss(tempo)}`;
    const medicao = { medida, t: Math.floor(tempo), etapas: S.run.etapa || 0 };
    if (modo) medicao.modo = modo;
    if (k === "corrida") medicao.pk = tipoDaSessao();
    if (!C.tempo) medicao.m = Math.round(m);
    if (S.run.gps && temDistanciaSimulada(k)) Object.assign(medicao, { gps: S.run.gps.sim ? "sim" : true, sp: S.run.gps.sp.slice(), ...(m > 0 ? { rota: rotaTexto(S.run.gps.tr) } : {}) });
    T.runFim = { sessao: S.run, k, ong, teste, valor, conta, extra, parcial, medicao };
    const msg = conta ? (teste ? TESTE_SEM_VALOR : valor === 0 ? semValorTx() : `Conta no compromisso e separa ${brl(valor)} ${ONGS[ong].para}.`) : motivo;
    abrir(`Finalizar ${k === "corrida" ? `a ${tipoDaSessao()}` : C.nome.toLowerCase()}?`, `
      <p class="mt">${medida}. ${msg}</p>
      ${outro ? `<p class="s p2 mt">Também há dados em ${outro[1]}. O registro guarda a medição do modo escolhido.</p><button class="btn b2 mt" data-a="runReverModo" data-v="${outro[0]}">Rever ${outro[1]}</button>`
        : '<p class="s p2 mt">Ao confirmar, valem os dados mostrados aqui.</p>'}
      ${modo === "esteira" && (ok || parcial) ? '<label class="rot mt2" for="rdist">Distância no painel, em km (opcional)</label><input id="rdist" class="campo" inputmode="decimal" autocomplete="off" aria-describedby="rdErr"><p class="erro" id="rdErr" role="alert"></p>' : ""}
      ${ok ? '<button class="btn" data-a="runOk">Finalizar e registrar</button><button class="btn b2" data-a="fechar">Voltar ao treino</button>'
        : `${parcial ? '<button class="btn" data-a="runOk" data-v="parcial">Salvar treino parcial</button>' : ""}<button class="btn b2" data-a="fechar">Voltar ao treino</button>${parcial ? '<p class="s p2 mt2">Encerrar sem registrar apaga este treino, inclusive as etapas marcadas.</p>' : ""}<button class="btn er" data-a="runOk">Encerrar sem registrar</button>`}`);
  },
  runReverModo(d) {
    if (!S.run || T.runFim?.sessao !== S.run || !MODOS_C[S.run.k]?.some(([v]) => v === d.v)) return;
    AC.runModo(d);
    AC.runFim();
  },
  runOk(d = {}) {
    const r = T.runFim;
    /* esteira: a distância é a do painel, digitada; só entra se combinar com o tempo */
    const km = r?.medicao.modo === "esteira" && (r.conta || r.extra || d.v === "parcial") ? String($("#rdist")?.value ?? "").trim() : "";
    if (km) {
      const v = num(km), er = !(v > 0 && v <= 100) ? "Digite só o número, como 5,2." : v * 1000 / Math.max(1, r.medicao.t) > 7 ? "Confira a distância: ela é grande demais para esse tempo." : "";
      if (er) { $("#rdErr").textContent = er; $("#rdist").setAttribute("aria-invalid", "true"); return $("#rdist").focus(); }
      r.medicao.m = Math.round(v * 1000); r.medicao.medida = `${km2(r.medicao.m)} km em ${mmss(r.medicao.t)} na esteira`;
    }
    T.runFim = null;
    if (!r) return;
    if (r.sessao !== S.run || (r.conta && (cFeita(r.k) || (!r.teste && proxValor() !== r.valor)))) {
      return abrir("Confira o treino novamente", `<p class="mt">O treino ou o valor mudou. Volte ao treino e reveja a finalização.</p>${FECHAR}`);
    }
    fechaE();
    const { k, ong, teste, conta, extra, medicao } = r, nome = S.run.nome || cNome(k), antes = fimAntes();
    let msg;
    if (conta) {
      const m = MODS.find(q => q.k === k);
      if (m) T.novoM = { k, i: Math.min(modSem(m), ativMeta(k) - 1) };
      T.festa = { de: nivelPote() }; vibrar([20, 60, 30]);
      msg = registraTreino(nome, CARDIO[k].tipo, ong, teste, medicao);
      if (k === "corrida") T.novoR = runSem() - 1;
    } else if (extra) {
      const fora = !cFeitaHoje(k);
      S.novos.push({ data: DATA_CENARIO.slice(0, 5), dia: DATA_TREINO_ISO, nome, tipo: CARDIO[k].tipo, ong, teste, emPausa: !!S.pausa, extra, ...(fora ? { fora: true } : {}), ...medicao });
      S.ultimoTreino = { nome, valor: 0, ong, extra, fora };
      msg = fora ? "Hoje não estava combinado para esta atividade: entrou como extra. A meta e o pote ficam iguais." : "Treino extra registrado. A meta e o pote ficam iguais.";
    } else if (d.v === "parcial" && r.parcial) {
      S.novos.push({ data: DATA_CENARIO.slice(0, 5), dia: DATA_TREINO_ISO, nome, tipo: CARDIO[k].tipo, ong, teste, emPausa: !!S.pausa, extra: true, parcial: true, ...medicao });
      S.ultimoTreino = { nome, valor: 0, ong, extra: true, parcial: true };
      msg = "Treino parcial salvo. A meta e o pote ficam iguais.";
    } else {
      msg = "Treino encerrado sem registro. A meta e o pote ficam iguais.";
      S.ultimoTreino = { nome, valor: 0, ong, motivo: "O treino não foi registrado e a meta e o pote ficam iguais." };
    }
    if (conta || extra || (d.v === "parcial" && r.parcial)) abreFim(antes, msg);
    S.run = null; kmAntes = -1; gpsAcerta(); S.tela = "inicio"; desenhar(true); dizer(msg);
  },
  /* progresso e impacto */
  sem(d) { const i = +d.i; S.semG = S.semG === i ? null : i; desenhar(); },
  pt(d) { S.ptG = +d.i; desenhar(); },
  progAbre(d) { S.tela = "progresso"; S.sub.progresso = d.v; S.ptG = null; if (d.v === "hist") { S.histK = ""; S.semG = null; T.histN = 20; } desenhar(true); },
  progVolta() { const k = S.sub.progresso, de = k === "hist" ? S.histDe : null; S.sub.progresso = "semana"; S.ptG = null; S.histDe = null;
    if (de === "inicio") return AC.ir({ v: "inicio" });
    if (de === "impacto") { S.tela = "perfil"; T.ps = "impacto"; return desenhar(true); } desenhar(true); const b = $(`[data-a=progAbre][data-v=${k}]`); if (b) b.focus(); },
  semInfo() { abrir("Esta semana", semanaInfo()); },
  evolTroca() { T.troca = true; abrir(TROCA_T, trocaHtml()); },
  evolRitmo(d) { if (Object.hasOwn(EVOL_NOME_RITMO, d.v)) { T.evolRitmo = d.v; T.evolMedida = null; desenhar(); trocaPoe("evolRitmo", d.v); } },
  evolVisao(d) { if (Object.hasOwn(EVOL_PERIODOS, d.v)) { T.evolPeriodo = d.v; S.ptG = null; desenhar(); trocaPoe("evolVisao", d.v); } },
  ptPeso(d) { T.ptPeso = +d.i; desenhar(); },
  pesoAbre() { const kg = pesoAtual(); abrir("Seu peso hoje", `<label class="rot" for="pesokg">Peso (kg)</label><input id="pesokg" class="campo" data-f="calc" inputmode="decimal" autocomplete="off" value="${kg ? kgf(kg) : ""}"><p class="erro" id="pesoerr" role="alert" hidden></p><button class="btn mt" data-a="pesoOk">Salvar</button><button class="btn b2 mt" data-a="fechar">Cancelar</button>`); },
  pesoOk() {
    const kg = Math.round(num($("#pesokg").value) * 10) / 10; if (!(kg >= 30 && kg <= 300)) return errosNosCampos(dlg, $("#pesoerr"), [["pesokg", "Peso entre 30 e 300 kg."]]);
    pesoAnota(kg); T.ptPeso = null; fechaE(); desenhar(); toast("Peso atualizado");
  },
  evolMedida(d) { T.evolMedida = d.v; S.ptG = null; desenhar(); trocaPoe("evolMedida", d.v); },
  evolAlim(d) { T.evolAlim = d.v === "macros" ? "macros" : "calorias"; desenhar(); },
  evolAlimVisao(d) {
    if (!Object.hasOwn(EVOL_PERIODOS, d.v)) return;
    T.evolAlimPeriodo = d.v; desenhar();
  },
  histK(d) { S.histK = d.v; T.histN = 20; desenhar(); },
  histAb(d) { T.histAb = T.histAb === d.v ? null : d.v; desenhar(); },
  histDel(d) { const h = reciboDe(d.v); if (!h || !histApaga(h)) return; T.histX = h.o - 1e5;
    confirmar(`Apagar ${esc(h.nome)}?`, `O treino sai do histórico, da meta da semana e das suas cargas.${!h.extra && S.novos.some(q => diaDe(q) === h.dia && q.tipo === h.tipo && q.extra && !q.fora && !q.parcial) ? " O treino extra do mesmo dia passa a contar no lugar." : h.v > 0 ? ` O valor de ${brl(h.v)} sai do pote.` : ""}`, "histDelOk", "Apagar treino", true); },
  histDelOk() {
    const i = T.histX, n = S.novos[i]; T.histX = null; fechaE(); if (!n || !histApaga({ ...n, dia: diaDe(n), o: 1e5 + i })) return;
    const antes = copia({ novos: S.novos, cargas: S.cargas || null, ult: S.ultimasSeries || null, fimT: S.fimT || null, comp: S.compHoje || null });
    const [x] = S.novos.splice(i, 1), dia = diaDe(x);
    /* a sessão extra do mesmo dia e da mesma atividade passa a ser a que conta */
    if (!x.extra) { const s = S.novos.find(q => diaDe(q) === dia && q.tipo === x.tipo && q.extra && !q.fora && !q.parcial); if (s) { delete s.extra; ["centavos", "semAcesso", "manual"].forEach(c => { if (x[c] !== undefined) s[c] = x[c]; }); } }
    if (x.sr) { S.cargas = cargasSalvas(); [...new Set(x.sr.map(q => q[0]))].forEach(id => { const p = cargaDaSessao(id, dia, srTrab(x.sr, id)); if (p >= 0) { S.cargas[id].splice(p, 1); if (!S.cargas[id].length) delete S.cargas[id]; } }); refazUltimas(x.sr); }
    if (S.fimT) { if (S.fimT.o === i) S.fimT = null; else if (S.fimT.o > i) S.fimT.o--; }
    S.ultimoTreino = null; T.histAb = null; const depois = JSON.stringify(S.novos); desenhar();
    toastDesf("Treino apagado", () => { if (JSON.stringify(S.novos) !== depois) return false;
      S.novos = antes.novos; for (const [c, v] of [["cargas", antes.cargas], ["ultimasSeries", antes.ult], ["fimT", antes.fimT]]) if (v) S[c] = v; else delete S[c]; });
  },
  histCorr(d) { const h = reciboDe(d.v); if (!h || !histMexe(h) || !histCorrigivel(h)) return; abrir(`Corrigir ${esc(h.nome)}`, histCorrigeHtml(h, d.v)); },
  histCorrOk(d) {
    const h = reciboDe(d.v), n = h && histMexe(h) && S.novos[h.o - 1e5]; if (!n) return;
    const erros = [], v = id => num($("#" + id, dlg)?.value ?? ""), un = n.manual && (n.medida || "").split(" ")[1], k = TIPO_K(n.tipo);
    let med = null;
    if (un) { const c = regCampo(k, un === "min" ? { bike: "indoor", corrida: "esteira" }[k] : undefined); med = v("hcM"); if (!(med >= c.min && med <= c.max)) erros.push(["hcM", `De ${String(c.min).replace(".", ",")} a ${String(c.max).replace(".", ",")} ${c.un}.`]); }
    const novo = (n.sr || []).map(([id, nome, u, ser], e) => [id, nome, u, ser.map(([kg, , ...resto], i) => {
      const a = u === "c" ? v(`hcK${e}-${i}`) : kg, r = v(`hcR${e}-${i}`), max = u === "s" ? 3600 : 999;
      if (!(a >= 0 && a <= 999)) erros.push([`hcK${e}-${i}`, "De 0 a 999 kg."]);
      if (!(Number.isInteger(r) && r >= 1 && r <= max)) erros.push([`hcR${e}-${i}`, `De 1 a ${max}.`]);
      return [a, r, ...resto]; })]);
    if (erros.length) return errosNosCampos(dlg, $("#hcErr", dlg), erros);
    const dia = diaDe(n), soma = (id, ser) => assistido(id) ? 0 : ser.reduce((t, s) => t + volReg(s), 0);
    if (un) n.medida = `${String(med).replace(".", ",")} ${un}`;
    if (n.sr) {
      S.cargas = cargasSalvas();
      [...new Set(novo.map(q => q[0]))].forEach(id => { const u = novo.find(q => q[0] === id)[2], ser = srTrab(novo, id), velho = srTrab(n.sr, id); if (!ser.length || JSON.stringify(velho) === JSON.stringify(ser)) return;
        const p = cargaDaSessao(id, dia, velho), L = S.cargas[id] || [], de = L.filter((_, i) => i < p);
        /* o recorde é conferido de novo com o que valia antes desta sessão */
        const rec = s => { const c = cargaResumo(s, id); return de.length > 0 && u === "c" && ((assistido(id) ? c[0] < Math.min(...de.map(q => q[2])) : c[0] > Math.max(...de.map(q => q[2]))) || c[3] > Math.max(...de.map(q => q[5] || 0)) || c[4] > Math.max(...de.map(q => q[6] || 0))); };
        if (p >= 0) { n.nrec = Math.max(0, (n.nrec || 0) + rec(ser) - rec(velho)); L[p] = [L[p][0], L[p][1], ...cargaResumo(ser, id)]; }
        const dif = u === "c" ? soma(id, ser) - soma(id, velho) : 0; if (n.vol) n.vol = Math.max(0, Math.round(n.vol + dif)); if (n.vg) n.vg[regiaoDe(id)] = Math.max(0, Math.round(n.vg[regiaoDe(id)] + dif)); });
      n.sr = novo; if (n.series) n.series = Object.fromEntries(novo.map(([id]) => [id, srTrab(novo, id)]));
      if (n.exs) n.exs = novo.flatMap(([, nome, u, ser]) => ser.map(([a, r]) => ({ nome, reps: r, ...(u === "s" || u === "m" ? { un: u === "m" ? "min" : "s" } : {}), ...(u === "c" && a ? { kg: a } : {}) })));
      refazUltimas(novo);
    }
    fechaE(); desenhar(); toast("Treino corrigido");
  },
  histMais() { T.histN = (T.histN || 20) + 20; desenhar(); },
  cdK(d) { S.cdK = d.v; S.ptG = null; T.evolRitmo = T.evolMedida = null; desenhar(); trocaPoe("cdK", d.v); },
  cdM(d) { S.cdM = d.v; S.ptG = null; desenhar(); },
  certOng(d) { if (ongsComSaldo().includes(d.v)) { S.certOng = d.v; desenhar(); } },
  compartilhar(d) {
    if (!ongsComSaldo().includes(d.v)) return;
    return enviaTexto("Compartilhar", `Meus treinos no Pote já somam ${brl(pote(d.v))} ${ONGS[d.v].para}. O Pote doa no fim do mês.`, POTE_SITE, "Texto copiado");
  },
  comprovante(d) {
    const repasse = REPASSES_EXEMPLO[d.k]?.find(r => r.mes === d.v && r.data);
    if (!repasse) return;
    abrir(`Comprovante de ${repasse.mes.toLowerCase()}`, `<p class="mt">A Pote doou <b>${brlRepasse(repasse.valor)}</b> ${ONGS[d.k].para}, em ${diaMes(repasse.data)}.</p><p class="s p2 mt">Comprovante de exemplo.</p>${FECHAR}`);
  },
  /* convite: só um texto e o endereço do app. Sem lista de contatos e sem dado de treino */
  async convidar() {
    const url = POTE_SITE, tx = "Estou treinando com o Pote: cada treino meu soma numa doação para uma ONG. Treina comigo?";
    return enviaTexto("Convidar um amigo", tx, url, "Convite copiado");
  },
  /* amigos */
  tmAba(d) { T.tmAba = d.v; T.tmAnt = false; desenhar(true); const b = $(`[data-a=tmAba][data-v=${d.v}]`); if (b) b.focus(); },
  tmPasso(d) { const c = $("#tela .tm-car"); if (c) tmVai(c, Math.max(0, Math.min(DISPUTAS.length - 1, (T.tmI || 0) + +d.v)), true); },
  tmSemana() { T.tmAnt = !T.tmAnt; desenhar(true); },
  tmTurma() { T.tmTela = "turma"; desenhar(true); },
  tmNova() { if (turmasCheias()) return avisoTurmas(); T.tmTela = "nova"; desenhar(true); },
  tmMuda() { const t = turma2(); if (!t) return; S.turma2 = turma(); S.turma = t; T.tmTela = null; T.tmI = 0; T.tmAnt = false; desenhar(true); toast(`${t.nome} aberta`); },
  tmFica(d) { const t = d.v === "2" ? turma2() : turma(), sai = d.v === "2" ? turma() : turma2(); if (!t || !sai) return;
    confirmar(`Ficar na ${esc(t.nome)}?`, `Você sai da ${esc(sai.nome)}. Seus treinos continuam guardados.`, d.v === "2" ? "tmFica2" : "tmFica1", "Ficar nesta turma"); },
  tmFica1() { fechaE(); S.turma2 = null; T.tmTela = null; desenhar(true); },
  tmFica2() { fechaE(); const t = turma2(); if (t) S.turma = t; S.turma2 = null; T.tmTela = null; T.tmI = 0; desenhar(true); },
  tmCodigo() { if (dlg.open) fechaE(); T.tmTela = "codigo"; desenhar(true); },
  tmVolta() { T.tmTela = null; desenhar(true); },
  tmCodOk() {
    const cod = String($("#tmCod")?.value || "").trim().toUpperCase(), er = tx => { const e = $("#tmCodEr"); if (e) { e.textContent = tx; e.hidden = false; } $("#tmCod")?.setAttribute("aria-invalid", "true"); $("#tmCod")?.focus(); };
    if (!cod) return er("Digite o código do convite.");
    if (!/^[A-Z0-9]{4,12}$/.test(cod)) return er("O código tem só letras e números, como MANHA7.");
    if (turmaDemo()) { T.tmTela = "convite"; return desenhar(true); }
    abrir("Ainda não dá para entrar", `<p class="mt">Entrar por código depende do servidor do Pote, que ainda não está no ar. Guarde o código <b>${esc(cod)}</b> para usar depois.</p>${FECHAR}`);
  },
  tmEntra(d) {
    if (dlg.open) fechaE();
    if (turma()?.ex) { T.tmTela = null; desenhar(true); return toast("Você já está nesta turma"); }
    if (turma2()?.ex) return AC.tmMuda();
    const troca = d?.v === "troca";
    if (turmasCheias() && !troca) return abrir(`Trocar de turma?`, `<p class="mt">${temPro() ? "Você já está em 2 turmas" : semAcesso() ? "Sem plano, é 1 turma por pessoa" : "O Básico tem 1 turma"}. Para entrar, saia da ${esc(turma().nome)}${temPro() ? "" : semAcesso() ? " ou reative o plano" : " ou mude de plano"}.</p><button class="btn" data-a="tmEntra" data-v="troca">Sair da ${esc(turma().nome)} e entrar</button>${temPro() ? "" : semAcesso() ? '<button class="btn b2" data-a="reativar">Reativar o plano</button>' : '<button class="btn b2" data-a="limPlanos">Ver planos</button>'}${FECHAR}`);
    turmaPoe({ ...TURMA_EXEMPLO }, troca); T.tmTela = null; desenhar(true); toast(`Você entrou na ${S.turma.nome}`); },
  tmCria() { if (turmasCheias()) return avisoTurmas(); turmaPoe({ nome: textoCurto($("#tmNome")?.value || "", 24) || "Minha turma", criou: true }); T.tmTela = "turma"; desenhar(true); return AC.tmConvida(); },
  tmConvida() { if (turmaCheia()) return toast(`A turma está completa: ${TURMA_MAX} pessoas`); const cod = turmaCodigo(); gravar(); return enviaTexto("Convidar amigos", `Entre na minha turma no Pote, a ${turma().nome}. Código: ${cod}.`, POTE_SITE, "Convite copiado"); },
  tmNomeAbre() { if (!turmaMinha()) return; abrir("Nome da turma", `<label class="rot mt" for="tmN">Nome</label><input id="tmN" class="campo" data-enter="*" maxlength="24" autocomplete="off" value="${esc(turma().nome)}"><button class="btn" data-a="tmNomeOk">Salvar</button>${FECHAR}`); $("#tmN")?.focus(); },
  tmNomeOk() { const v = textoCurto($("#tmN")?.value || "", 24); if (!turmaMinha() || !v) return $("#tmN")?.focus(); S.turma = { ...turma(), nome: v }; fechaE(); desenhar(); toast("Nome da turma salvo"); },
  tmTira(d) { const p = turmaPessoas(false).find(x => x.k === d.v && !x.eu); if (!p || !turmaMinha()) return; T.tmFora = p.k;
    confirmar(`Tirar ${esc(p.nome)} da turma?`, "A pessoa deixa de ver a turma e sai das disputas desta semana.", "tmTiraOk", "Tirar da turma", true); },
  tmTiraOk() { const k = T.tmFora, t = turma(); fechaE(); if (!k || !turmaMinha()) return; T.tmFora = null; S.turma = { ...t, fora: (t.fora || []).concat(k) }; desenhar();
    toastDesf("Pessoa tirada da turma", () => { if (!(S.turma?.fora || []).includes(k)) return false; S.turma = { ...S.turma, fora: S.turma.fora.filter(x => x !== k) }; }); },
  tmSai() { confirmar("Sair da turma?", "Você deixa de ver as disputas e os treinos dos amigos. Seus treinos continuam guardados.", "tmSaiOk", "Sair da turma", true); },
  tmSaiOk() { fechaE(); S.turma = turma2(); S.turma2 = null; T.tmTela = null; T.tmI = 0; desenhar(true); toast("Você saiu da turma"); },
  palma(d) { const p = { ...S.palmas }; if (p[d.v]) delete p[d.v]; else { p[d.v] = true; vibrar(12); } S.palmas = p; desenhar(); },
  /* perfil */
  limPlanos() { fechaE(); AC.planos(); },
  planos() { if (S.tela === "avulso") avLer(); if (dlg.open) fechaE(); S.planosDe = S.tela; S.planoSel = S.troca ? S.troca.plano : S.plano; S.tela = "planos"; desenhar(true); },
  plSel(d) { if (S.q) S.q.plano = d.v; else S.planoSel = d.v; desenhar(); },
  plDuv() { abrir("Dúvidas", plDuvidas()); },
  plTroca() {
    const x = PLANOS[S.planoSel];
    if (semAcesso()) return confirmar(`Voltar com o ${esc(x.nome)}?`, `<b>${precoPlano(x)}</b>, a partir de hoje. O pote volta a encher nos próximos treinos.`, "plTrocaOk", "Reativar");
    if (sobe(S.planoSel)) return confirmar(`Mudar para ${esc(x.nome)} agora?`, `Os recursos do ${x.nome} liberam na hora. ${emTeste() ? `O teste grátis continua até ${fimTeste()}; depois, <b>${precoPlano(x)}</b>.` : `<b>${precoPlano(x)}</b>, com a diferença deste mês cobrada na loja.`} ${S.cancel ? "A renovação volta a ser automática. " : ""}O pote de ${MES_N} fica igual.`, "plTrocaOk", "Mudar agora");
    const n1 = ORDEM_PLANO[S.planoSel] + 1, n0 = ORDEM_PLANO[S.plano] + 1, sai = BENEF.filter(([, n]) => n <= n0 && n > n1).map(([t]) => t.charAt(0).toLowerCase() + t.slice(1));
    confirmar(`Trocar para ${esc(x.nome)}?`, `${sai.length ? `<b>Você deixa de ter:</b> ${listaE(sai)}.<br><br>` : ""}<b>${precoPlano(x)}</b> ${emTeste() ? `a partir do fim do teste grátis, em ${fimTeste()}` : `na renovação, em ${renova()}`}. Até lá, continua o ${P().nome}. O pote de ${MES_N} fica igual.`, "plTrocaOk", "Confirmar troca");
  },
  plCancelaTroca() {
    if (!S.troca) return;
    confirmar(`Manter o ${P().nome}?`, "A troca agendada será cancelada e o plano atual será mantido.", "plCancelaTrocaOk", "Cancelar troca agendada");
  },
  plCancelaTrocaOk() {
    if (!S.troca) return fechaE();
    fechaE();
    S.troca = S.planoSel = null;
    if (S.tela === "planos") S.tela = planosOrigem();
    desenhar(true);
    toast("Troca agendada cancelada. Plano atual mantido.");
  },
  plTrocaOk() {
    if (semAcesso()) { S.troca = { plano: S.planoSel }; S.tela = planosOrigem(); return AC.reativarOk(); }
    fechaE();
    if (sobe(S.planoSel)) { fixarLancamentos(); S.plano = S.planoSel; S.troca = null; S.cancel = false; S.cancelAte = null; S.tela = planosOrigem(); desenhar(true); toast(`Agora você está no ${P().nome}. Os recursos novos já estão liberados.`); return; }
    S.troca = S.planoSel === S.plano ? null : { plano: S.planoSel }; S.tela = planosOrigem(); desenhar(true); toast("Troca agendada");
  },
  restaurar() { abrir("Restaurar compra", `<p class="mt">Nenhuma compra para restaurar${LOJA ? ": nada é cobrado por enquanto" : ": esta versão não faz cobranças"}.</p>${FECHAR}`); },
  /* tudo o que ainda é de mentira, num lugar só */
  sobre() { abrir("Sobre esta versão", `<p class="mt">O Pote ainda está em teste. O que muda no lançamento:</p><ul class="sobre">${SOBRE.map(([i, t, x]) => `<li>${i}<span><b>${t}</b>${x}</span></li>`).join("")}</ul>${FECHAR}`); },
  cancelar() {
    const acesso = emTeste() ? `Seu teste grátis continua ativo até ${fimTeste()}.` : acessoTx();
    confirmar("Cancelar a renovação?", `${acesso}${emTeste() ? "" : " O saldo da ONG é preservado."} Depois disso, você continua registrando treinos e refeições, mas sem os recursos dos planos, e o pote para de encher.`, "cancelOk", "Confirmar cancelamento", true);
  },
  cancelOk() { fechaE(); S.cancel = true; desenhar(); toast("Renovação cancelada"); },
  reativar() {
    if (!semAcesso()) return AC.reativarOk();
    const x = PLANOS[S.troca?.plano || S.plano];
    confirmar(`Voltar com o ${esc(x.nome)}?`, `<b>${precoPlano(x)}</b>, a partir de hoje. O pote volta a encher nos próximos treinos.`, "reativarOk", "Reativar");
  },
  reativarOk() {
    const voltou = semAcesso(); fechaE();
    /* acesso já encerrado: o período pago recomeça hoje, já com a troca de plano que estava agendada */
    if (voltou) { if (S.troca) { fixarLancamentos(); S.plano = S.troca.plano; S.troca = null; } S.pagoDe = DATA_TREINO_ISO; }
    S.cancelAte = null; S.cancel = false; desenhar(voltou); toast(voltou ? "Plano reativado. O pote volta a encher." : "Renovação reativada");
  },
  metaAtual(d) {
    if (!carencia()) return;
    const m = { g: metasAtuais().g, r: metasAtuais().r }, x = { ...S.mods };
    if (d.k === "g" || d.k === "r") m[d.k] = Math.max(0, Math.min(6, m[d.k] + +d.v));
    else { const v = Math.max(0, Math.min(6, (x[d.k] || 0) + +d.v)); if (v) x[d.k] = v; else delete x[d.k]; }
    const erro = totalErr(m.g + m.r + Object.values(x).reduce((a, b) => a + b, 0));
    if (erro) return abrir("Sua meta continua igual", `<p class="mt">${erro}</p>${FECHAR}`);
    fixarLancamentos();
    /* sem outra escolha para o mês que vem, a correção vale também para ele */
    if (proxIgual()) S.prox = { ...S.prox, ...m, x: { ...x } };
    S.metasAtuais = m; S.mods = x; desenhar(); dizer(`Metas de ${MES_N}: ${metasTx(m.g, m.r, x)} por semana`);
  },
  meta(d) {
    const metas = { ...S.prox, x: { ...S.prox.x } };
    const alvo = d.k === "g" || d.k === "r" ? metas : metas.x;
    const v = Math.max(0, Math.min(6, (alvo[d.k] || 0) + +d.v));
    if (v || alvo === metas) alvo[d.k] = v; else delete alvo[d.k];
    salvaMetaProx(metas);
  },
  fixo() { S.fixo = !S.fixo; desenhar(); },
  semFixo() { const c = semRascunho(); c.diasFixos = !c.diasFixos; desenhar(); },
  mesFixo() { if (T.mes) { T.mes.fixo = !T.mes.fixo; desenhar(); } },
  mesDisp(d) { if (!T.mes) return; const L = T.mes.disp, i = +d.v; T.mes.disp = L.includes(i) ? L.filter(x => x !== i) : L.concat(i).sort(); T.mes.metas = null; desenhar(); },
  mesMetaCabe() { const m = T.mes && metasQueCabem(diasMesCtx()); if (!m) return; T.mes.metas = m; desenhar(); toast("Meta ajustada aos dias"); },
  qMetaCabe() { const q = S.q, m = q && metasQueCabem(q); if (!m) return;
    Object.entries(m).forEach(([k, v]) => { if (k === "academia") q.g = v; else if (k === "corrida") q.r = v; else q.x[k] = v; }); desenhar(); toast("Meta ajustada aos dias"); },
  mesDepois() { S.dispAdia = MES_CENARIO; T.mes = null; S.tela = "inicio"; desenhar(true); },
  mesAbre() { S.dispAdia = null; T.mes = null; desenhar(true); },
  mesOk() { const m = T.mes; if (!m || !m.disp.length || lacunasSemana(diasMesCtx()).length) return;
    /* a meta ajustada vale para este mês e para os próximos, até a pessoa escolher outra */
    if (m.metas) { fixarLancamentos(); const L = [S.metasAtuais = { ...metasAtuais() }, S.prox = { ...S.prox, x: { ...S.prox.x } }]; S.mods = { ...S.mods };
      Object.entries(m.metas).forEach(([k, v]) => { const c = k === "academia" ? "g" : k === "corrida" ? "r" : null; if (c) L.forEach(o => { o[c] = v; }); else S.mods[k] = S.prox.x[k] = v; }); }
    if (m.disp.slice().sort().join() !== dispDe().slice().sort().join() || lacunasSemana(S).length) { S.semana = semSugere(S, m.disp, semPlano()); S.disp = m.disp.slice().sort(); S.compHoje = null; fixaHoje(); }
    S.dispMes = MES_CENARIO; S.diasFixos = m.fixo; T.mes = null; S.tela = "inicio"; desenhar(true); toast("Dias do mês salvos"); },
  simMes() { S.semRasc = S.semEd = null; S.dispMes = "10/2026"; S.dispAdia = null; T.mes = null; S.tela = "inicio"; desenhar(true); },
  refazer() { S.q = novoQ("prox"); marcarPassoQ(null); desenhar(true); },
  pausar() {
    abrir("Pausar o compromisso", `<p class="mt">Para doença, lesão ou viagem. Não precisa explicar o motivo, e não há limite de uso.</p>
      <ul style="padding-left:21px;margin-top:8px" class="s"><li>A sequência não sobe nem zera.</li><li>As notificações param.</li><li>Treinos que você não fizer não separam dinheiro, então o pote pode não encher.</li><li>A pausa não altera o estado da assinatura.</li>${emTeste() ? `<li>O teste grátis continua correndo durante a pausa: termina em ${fimTeste()}.</li>` : ""}</ul>
      <button class="btn" data-a="pausaOk" data-v="semana">Pausar só esta semana</button><button class="btn b2" data-a="pausaOk" data-v="aberta">Pausar até eu voltar</button><button class="btn b2" data-a="fechar">Voltar</button>`);
  },
  pausaOk(d) { fechaE(); S.pausa = d.v; S.pausaDe = DATA_TREINO_ISO; desenhar(); toast("Pausa ligada"); },
  /* os dias que ficaram em pausa não viram treino perdido nem quebram a sequência */
  retomar() { const de = S.pausaDe || SEGUNDA; if (S.pausa && de < DATA_TREINO_ISO) (S.pausas ||= []).push([de, DATA_TREINO_ISO]); S.pausa = S.pausaDe = null; desenhar(); toast("Compromisso retomado"); },
  mudo() {
    const c = semRascunho(), reativar = alarmesSilenciados(c);
    if (reativar) {
      delete c.lemb.silencioAte;
      delete c.lemb.silencioData;
    } else Object.assign(c.lemb, silencioSemanal());
    desenhar();
    dizer(reativar ? "Notificações reativadas" : "Notificações silenciadas por 7 dias");
  },
  tema(d) { S.tema = d.v; desenhar(); }, fonte(d) { S.fonte = +d.v; desenhar(); },
  trocaOng() { T.ongSel = S.ong; modalTrocaOng(); },
  ongEscolhe(d) {
    T.ongSel = d.v;
    modalTrocaOng();
    dlg.querySelector(`[data-a="ongEscolhe"][data-v="${d.v}"]`)?.focus();
  },
  ongOk() {
    const ong = T.ongSel;
    if (!ONGS[ong] || ong === S.ong) return dlg.close();
    if (S.wk) S.wk.ong ||= S.ong;
    if (S.run) S.run.ong ||= S.ong;
    fechaE(); S.ong = ong; desenhar(); toast(`ONG trocada: ${ONGS[ong].nome}`);
  },
  saudeAdd(d) {
    if (!["joelho", "ombro", "lombar"].includes(d.v)) return;
    const lim = (S.saude?.lim || []).filter(l => l !== d.v).concat(d.v);
    S.saude = { lim, em: S.saude?.em || DATA_CENARIO }; desenhar(); toast(`Limitação guardada: ${d.v}. Você vai revisar os exercícios antes de cada treino.`);
  },
  saudeTira(d) { const antes = S.saude; if (!antes?.lim.includes(d.v)) return; const lim = antes.lim.filter(l => l !== d.v); S.saude = lim.length ? { ...antes, lim } : null; desenhar();
    toastDesf(`Limitação tirada: ${d.v}`, () => { if (S.saude?.lim.includes(d.v)) return false; S.saude = antes; }); },
  saudeDel() { confirmar("Apagar os dados de saúde?", "As limitações físicas serão apagadas deste aparelho. Os treinos já montados continuam iguais.", "saudeOk", "Apagar", true); },
  saudeOk() { fechaE(); S.saude = null; desenhar(); toast("Dados de saúde apagados"); },
  doc(d) { const [t, ps] = DOCS[d.v]; abrir(t, `<p class="nota mt">${LOJA ? "Rascunho." : "Rascunho do protótipo."} Precisa de revisão jurídica antes do lançamento.</p>${ps.map(([h, p]) => `<h3>${h}</h3><p class="s">${p}</p>`).join("")}${FECHAR}`); },
  copiaRec() { abrir("Recuperar meus dados", copiaRecupera() + FECHAR); },
  copiaUsa() {
    const c = T.copia; if (!c || copiaErro(c.o)) return;
    T.copia = null; fechaE();
    try { localStorage.setItem(KEY, JSON.stringify({ ...c.o, q: null, wk: null, run: null, rest: null, tela: "inicio" })); } catch (e) { return abrir("Não deu para guardar", `<p class="mt">Falta espaço neste aparelho.</p>${FECHAR}`); }
    if (c.volta) nuvemPoe(c.volta);
    ler(); T.ps = null; S.tela = "inicio"; desenhar(true); toast("Dados recuperados");
  },
  async nuvemLer() {
    const c = codigoLimpo($("#copia-cod", dlg)?.value), er = tx => { const e = $("#copia-er", dlg); if (e) { e.textContent = tx; e.hidden = !tx; } };
    if (!codigoVale(c)) return er("O código tem 6 blocos de 4 letras ou números.");
    er("");
    try { const { id, prova, chave } = await nuvemChaves(c), r = await nuvemPede("ler", { id, prova }); copiaConfirma(await nuvemAbre(r.dados, chave), { codigo: c, versao: r.versao, em: r.em, st: "ok" }); }
    catch (e) { er(nuvemErroTx(e)); }
  },
  async nuvemLiga(d, e, b) {
    if (!nuvemUrl() || nuvemLe()?.codigo) return;
    nuvemPoe({ codigo: novoCodigo(), versao: 0 });
    if (await botaoAnda(b, "Criptografando e guardando", async pronto => { const ok = await nuvemEnvia(); if (ok) await pronto?.(); return ok; })) AC.nuvemCodigo(); else { nuvemPoe(null); desenhar(); abrir("A nuvem não foi ligada", `<p class="mt">Não deu para falar com o servidor. Confira a internet e tente de novo.</p>${FECHAR}`); }
  },
  nuvemCodigo() { const n = nuvemLe(); if (n?.codigo) abrir("Seu código de recuperação", `<p class="mt" style="font-size:var(--t-l);font-weight:var(--p-forte);user-select:all;-webkit-user-select:all;overflow-wrap:anywhere">${codigoTx(n.codigo)}</p><p class="mt">Guarde fora deste celular. Sem ele, ninguém recupera a cópia, nem o Pote. Não mostre a ninguém.</p><button class="btn" data-a="nuvemCopia">Copiar código</button>${FECHAR}`); },
  async nuvemCopia() { const n = nuvemLe(); try { await navigator.clipboard.writeText(codigoTx(n.codigo)); toast("Código copiado"); } catch (e) { toast("Não deu para copiar. Anote o código."); } },
  async nuvemJa(d, e, b) { toast(await botaoAnda(b, "Guardando", async pronto => { const ok = await nuvemEnvia(); if (ok) await pronto?.(); return ok; }) ? "Cópia guardada" : "Não deu para guardar agora"); },
  nuvemPega(d, e, b) { return botaoAnda(b, "Buscando a cópia", async () => { const n = nuvemLe(); try { const { id, prova, chave } = await nuvemChaves(n.codigo), r = await nuvemPede("ler", { id, prova }); copiaConfirma(await nuvemAbre(r.dados, chave), { codigo: n.codigo, versao: r.versao, em: r.em, st: "ok" }); } catch (e) { toast(nuvemErroTx(e)); } }); },
  nuvemForca() { confirmar("Manter os dados daqui?", "A cópia que está na nuvem será trocada pelos dados deste aparelho.", "nuvemForcaOk", "Trocar a cópia", true); },
  async nuvemForcaOk() { fechaE(); const n = nuvemLe(); toast(await nuvemEnvia(n.outra) ? "Cópia guardada" : "Não deu para guardar agora"); },
  nuvemDesliga() { confirmar("Desligar a cópia na nuvem?", "A cópia será apagada do servidor e o código deixa de valer. Os dados deste aparelho continuam aqui.", "nuvemDesligaOk", "Desligar e apagar", true); },
  async nuvemDesligaOk() { fechaE(); const n = nuvemLe(); try { const { id, prova } = await nuvemChaves(n.codigo); await nuvemPede("apagar", { id, prova }); clearTimeout(nuvemT); nuvemT = 0; nuvemPoe(null); desenhar(); toast("Cópia apagada da nuvem"); } catch (e) { toast(nuvemErroTx(e)); } },
  exportar(d, e, b) { return botaoAnda(b, "Juntando seus dados", pronto => exportaDados(pronto)); },
  /* o botão do Perfil exclui segurando. O toque curto só explica; teclado e leitor de tela (detail 0), que não seguram, passam por uma confirmação */
  excluir(d, e) { if (e && e.detail) { const x = $("#exctx"); if (x) x.textContent = "Continue segurando até encher."; return; }
    abrir("Excluir conta e dados?", `<ul class="ganha"><li>${I.treino}<span>Saem deste aparelho os treinos, as metas, o pote, as refeições, os dados de saúde e as fotos.</span></li><li>${I.potinho}<span>Se você assina pela loja do celular, <b>cancele lá</b>: excluir a conta não cancela a cobrança.</span></li></ul><p class="mt">Não dá para desfazer.</p>
    <button class="btn er" data-a="excluiOk">Excluir tudo</button><button class="btn b2" data-a="fechar">Voltar</button>`); },
  async excluiOk() { fechaE(); const nu = nuvemLe(), ct = contaLe();
    if (ct) { try { await contaPede("excluir", { sessao: ct.sessao }); } catch (e) { if (e.cod !== "sessao") return abrir("Nada foi excluído", `<p class="mt">Não deu para excluir a conta no servidor. Confira a internet e tente de novo.</p>${FECHAR}`); } contaPoe(null); }
    if (acompLe()) { try { await acompApaga(); } catch (e) { return abrir("Nada foi excluído", `<p class="mt">Não deu para parar o compartilhamento com o personal. Confira a internet e tente de novo.</p>${FECHAR}`); } } alunosPoe([]);
    if (nu?.codigo) { try { const { id, prova } = await nuvemChaves(nu.codigo); await nuvemPede("apagar", { id, prova }); } catch (e) { return abrir("Nada foi excluído", `<p class="mt">Não deu para apagar a cópia da nuvem. Confira a internet e tente de novo.</p>${FECHAR}`); } clearTimeout(nuvemT); nuvemT = 0; nuvemPoe(null); } for (const x of ACAD.list.slice()) await acadDel(x.id); await rascunhoLimpar(); await acadLimparCadastro(); T.ac = null; try { localStorage.removeItem(KEY); localStorage.removeItem(KEY_AVARIA); } catch (e) {} S = Object.assign(zero(), { tema: S.tema, fonte: S.fonte }); S.q = novoQ("ob");
    /* no celular ficam os avisos já agendados e o widget: saem junto */
    if (window.poteNativo?.lembretes) avisaApp({ tipo: "lembretes", lista: [], pedir: false }, true);
    if (window.poteNativo?.widget) avisaApp({ tipo: "widget", quadros: [] }, true);
    if (window.poteNativo?.arquivo) avisaApp({ tipo: "arquivo", texto: "" }, true); T.cel = null;
    desenhar(true); toast("Conta e dados excluídos deste aparelho"); },
  /* minha academia */
  persOpen(d) { S.edId = d.v; const t = edTr(); if (!t) return; if (dlg.open) fechaE(); S.persK = t.pk; S.edNovo = !!d.novo; S.persBk = JSON.stringify(t); S.persBkSem = JSON.stringify({ s: S.semana || null, t: S.semTr || null, a: S.semAl || null });
    T.pm = T.pd = T.pn = T.padd = T.tm = T.perr = null; S.tela = "pers"; protegerHistoricoFicha(); desenhar(true); },
  persBack() { const t = edTr(); if (!t) return;
    if (S.edNovo && limiteDeFichas()) return avisoLimiteDeFichas();
    if (!t.l.length) { T.perr = `Adicione pelo menos ${FICHAS[t.pk] ? "um exercício" : "uma etapa"} para salvar.`; desenhar(); return; }
    for (const campo of $$('[data-f="pser"]')) {
      const { x, i, c } = campo.dataset;
      let erro = "";
      if (["t", "m"].includes(c) && !medidaSerieValida(c, campo.value)) {
        erro = c === "t" ? "Informe um tempo maior que zero (ex.: 05:00)." : "Informe uma distância em metros maior que zero.";
      }
      if (["r", "r2"].includes(c) && !repeticoesValidas(num(campo.value))) {
        erro = "Informe de 1 a 999 repetições.";
      }
      if (c === "kg" && campo.value.trim() && !(num(campo.value) >= 0 && num(campo.value) < 1000)) {
        erro = "Informe uma carga em kg entre zero e menos de 1000, ou deixe o campo vazio.";
      }
      if (!erro && c === "r2" && num(campo.value) < num(t.l[+x].ser[+i].r)) {
        erro = "O máximo de repetições precisa ser igual ou maior que o mínimo.";
      }
      if (!erro) continue;
      const nome = itInfo(t.pk, t.l[+x]).nome;
      T.perr = `${nome}, ${FICHAS[t.pk] ? "série" : "repetição"} ${+i + 1}. ${erro}`;
      desenhar();
      const entrada = $(`[data-f="pser"][data-x="${x}"][data-i="${i}"][data-c="${c}"]`);
      entrada?.setAttribute("aria-invalid", "true");
      entrada?.setAttribute("aria-describedby", "pers-erro");
      entrada?.focus();
      return;
    }
    const nomeAntes = (JSON.parse(S.persBk || "{}") || {}).nome || "";
    if (!t.nome.trim()) t.nome = nomeAntes || "Meu treino";
    if (norm(t.nome).trim() !== norm(nomeAntes).trim() && trsDe(t.pk).some(x => x !== t && norm(x.nome).trim() === norm(t.nome).trim())) {
      T.perr = `Já existe um treino chamado “${t.nome.trim()}”. Escolha outro nome.`; desenhar();
      const n = $("#tnome"); n?.setAttribute("aria-invalid", "true"); n?.setAttribute("aria-describedby", "pers-erro"); n?.focus(); return;
    }
    limparDesfazer("ficha");
    const era = S.edNovo;
    if (era) {
      const k = ativDe(t.pk);
      if (S.semEd) preservaDiasSemFicha(k, semRascunho());
      if (!t.aluno) preservaDiasSemFicha(k, S);
    }
    t.nome = t.nome.trim(); T.perr = null; S.edNovo = false; T.padd = null;
    if (S.semEd) { semVoltaTreino(t.id); encerrarHistoricoFicha(); toast(`${t.nome} escolhido para o dia`); return; }
    S.tela = "treino"; desenhar(true); encerrarHistoricoFicha(); toast(`${t.nome} salvo`);
    if (era && t.aluno) return abrir("Treino salvo", `<p class="mt"><b>${esc(t.nome)}</b> está pronto para enviar.</p><button class="btn" data-a="tEnvia" data-v="${esc(t.id)}">${I.enviar}Enviar para aluno</button><button class="btn b2" data-a="fechar">Depois</button>`);
    if (era) AC.tDias({ v: t.id, novo: 1 }); },
  tDias(d) { trGarante(); const t = S.treinos.find(x => x.id === d.v); if (!t) return; T.tdId = t.id; T.tdNovo = !!d.novo; T.td = trDias(t); T.tdAl = ""; T.tdAlM = false; T.tm = null; tdAbre(); },
  tdTog(d) { const i = +d.v; if (!dispDe().includes(i)) return; T.td = T.td.includes(i) ? T.td.filter(x => x !== i) : T.td.concat(i).sort(); tdAbre(); const b = dlg.querySelector(`[data-a="tdTog"][data-v="${i}"]`); if (b) b.focus(); },
  tdAlarme() { const t = S.treinos.find(x => x.id === T.tdId); if (!t) return; const k = ativDe(t.pk);
    T.tdAl = tdHora(t) ? "" : DIAS.map((_, o) => alDe(o, k)).concat(DIAS.flatMap((_, o) => Object.values(S.semAl?.[o] || {}))).find(Boolean) || "18:00"; T.tdAlM = true;
    tdAbre(); dizer(T.tdAl ? `Notificação às ${T.tdAl}` : "Notificação desligada"); dlg.querySelector('[data-a="tdAlarme"]')?.focus(); },
  tdDepois() { dlg.close(); toast("Dá para escolher os dias depois, no ⋮ do treino"); },
  tdSalva() { const t = S.treinos.find(x => x.id === T.tdId); if (!t) return dlg.close();
    const antes = trDias(t), k = ativDe(t.pk), original = semPlano();
    const hora = tdHora(t), poeAl = DIAS.map((_, d) => d).filter(d => T.td.includes(d) && alDe(d, k) !== hora && (T.tdAlM || !alDe(d, k)));
    const dias = DIAS.map((_, d) => d).filter(d => antes.includes(d) !== T.td.includes(d) || poeAl.includes(d));
    if (!dias.length) { dlg.close(); if (T.tdNovo && antes.length) toast(`${t.nome}: ${diasTx(antes)}`); return; }
    const mudancas = dias.map(dia => ({ dia, antes: estadoDaAtividade(original, dia, k) }));
    if (dias.includes(HOJE_D)) fixaHoje();
    const trocas = trSetDias(t, T.td, antes);
    poeAl.forEach(d => { const a = ((S.semAl ||= {})[d] ||= {}); if (hora) { a[k] = hora; semOrdemPorAlarme(S, d); } else delete a[k]; });
    const editada = semPlano();
    for (const m of mudancas) m.depois = estadoDaAtividade(editada, m.dia, k);
    desenhar(); dlg.close();
    const msg = trocas.length ? `${capD(trocas[0][0])} passou de ${trocas[0][1]} para ${t.nome}${trocas.length > 1 ? ` e mais ${trocas.length - 1} ${trocas.length === 2 ? "dia" : "dias"}` : ""}` : `${t.nome}: ${diasTx(trDias(t))}${alTreino(t)}`;
    toastDesf(msg, () => desfazDiasDaFicha(k, mudancas), S.tela === "pers" ? "ficha" : null); },
  persDescarta() { limparDesfazer("ficha"); const t = edTr(), v = JSON.parse(S.persBk || "null");
    if (t && S.edNovo) S.treinos = S.treinos.filter(x => x !== t);
    else { if (t && v) Object.assign(t, v); const b = JSON.parse(S.persBkSem || "null"); if (b) { S.semana = b.s; S.semTr = b.t; S.semAl = b.a; } }
    S.tela = "treino"; S.edNovo = false; T.perr = null; T.padd = null;
  },
  persCancel(d = {}) {
    if (!d.ok && persMudou()) return abrirSaidaFicha(null);
    AC.persDescarta();
    if (S.semEd) semVoltaTreino(); else desenhar(true);
    encerrarHistoricoFicha();
    dizer("Mudanças descartadas");
  },
  /* no app, a pergunta pode ter aberto em outra aba: desenhar leva de volta ao editor, na aba Treino */
  persFica() { fechaE(); if (NATIVO_ABAS && window.poteNativo.aba !== "treino") desenhar(); },
  persSai() {
    const destino = T.persDestino;
    T.persDestino = null;
    fechaE();
    if (!destino) return AC.persCancel({ ok: true });
    AC.persDescarta();
    T.padd = null;
    if (S.semEd) { S.tela = "semana"; S.semEd = null; desenhar(true); }
    encerrarHistoricoFicha(() => {
      AC.ir({ v: destino });
      dizer("Mudanças descartadas");
    });
  },
  tMenu(d) { T.tm = T.tm === d.v ? null : d.v; desenhar(); },
  tComeca(d) {
    trGarante(); const livre = Object.keys(LIVRES).find(pk => d.v === "livre-" + pk);
    if (livre) { if (treinoAtivo()) return; limparDesfazer(); if (livre !== "bike") S.tipoRun = livre; return AC.comecaFicha(trLivre(livre)); }
    const t = S.treinos.find(x => x.id === d.v && !treinoEmRascunho(x));
    if (!t) return;
    limparDesfazer();
    if (S.saude?.lim?.length) { T.revisaoTreino = t; T.revTroca = {}; T.revDesm = null; return revisaoAbre(); }
    AC.comecaFicha(t);
  },
  revTroca(d) {
    const t = T.revisaoTreino, i = +d.i; if (!t || !t.l[i]) return;
    T.revDesm = $$('[data-f="revItem"]', dlg).filter(el => !el.checked).map(el => +el.value);
    const alt = altSegura(t.pk, revItens(t), i); if (!alt) return;
    T.revTroca[i] = alt; T.revDesm = T.revDesm.filter(j => j !== i); revisaoAbre(); dizer(`Trocado por ${exPor(t.pk, alt).nome} neste treino`);
  },
  tRevisado() {
    const t = T.revisaoTreino;
    if (!t || !S.treinos.includes(t)) return dlg.close();
    const itens = revItens(t), lista = $$('[data-f="revItem"]:checked', dlg).map(el => itens[+el.value]).filter(Boolean);
    if (!lista.length) return;
    T.revisaoTreino = null;
    fechaE(); AC.comecaFicha({ ...t, l: lista });
  },
  comecaFicha(t) {
    if (dlg.open) fechaE();
    T.tm = null; S.tela = "treino"; S.sub.treino = ativDe(t.pk);
    if (FICHAS[t.pk]) return AC.iniciar(t);
    AC.runIni(t);
  },
  tNovo(d) { if (LIVRES[d.v]) return; S.novoK = d.v; if (T.tm) { T.tm = null; desenhar(); } abrir("Novo treino", novoOpcoes(d.v)); },
  tVer(d) { trGarante(); const t = S.treinos.find(x => x.id === d.v && !treinoEmRascunho(x)); if (!t) return; if (T.tm) { T.tm = null; desenhar(); } abrir(esc(t.nome), tVerHtml(t)); },
  tNovoZero(d) { if (LIVRES[d.v]) return; S.novoK = d.v; if (limiteDeFichas()) return avisoLimiteDeFichas();
    const pk = d.v, nome = nomeLivreDaFicha(pk, n => `Meu treino ${n}`);
    const t = { id: "t" + Date.now(), pk, nome, de: DATA_CENARIO.slice(0, 5), l: [] };
    S.treinos.push(t); AC.persOpen({ v: t.id, novo: 1 }); },
  tRenomear(d) { AC.persOpen(d); const i = $("#tnome"); if (i) { i.focus(); i.select(); } },
  tDup(d) { if (limiteDeFichas()) return avisoLimiteDeFichas();
    trGarante(); const i = S.treinos.findIndex(x => x.id === d.v), t = S.treinos[i]; if (!t) return;
    const nome = nomeLivreDaFicha(t.pk, n => `${t.nome} (cópia${n === 1 ? "" : ` ${n}`})`);
    const c = { ...copia(t), id: "t" + Date.now(), nome, orig: null }; S.treinos.splice(i + 1, 0, c); T.tm = null; if (dlg.open) fechaE(); desenhar(); dizer(`${c.nome} criado`); },
  /* personal e aluno (js/personal.js) */
  async tEnvia(d) {
    trGarante(); const t = S.treinos.find(x => x.id === d.v && !treinoEmRascunho(x)); if (!t || !PK_ENVIA.includes(t.pk)) return;
    if (!t.l.length) return toast("Este treino está vazio");
    if (T.tm) { T.tm = null; desenhar(); } if (dlg.open) fechaE();
    const url = await linkDoTreino(t); if (url.length > LINK_MAX) return toast("Este treino é grande demais para um link");
    return enviaTexto("Enviar treino", `Treino “${t.nome}” no Pote. Abra o link, ou copie esta mensagem e cole no app em Novo treino, Receber treino por link:`, url, "Link copiado");
  },
  /* sem compartilhar nem copiar direto: a mensagem fica num campo de uma linha e o botão copia inteira */
  async enviaCopia() {
    const c = $("#envia-tx", dlg); if (!c) return; let ok = false;
    try { await navigator.clipboard.writeText(c.value); ok = true; } catch (e) { c.focus(); c.select(); c.setSelectionRange?.(0, c.value.length); try { ok = document.execCommand("copy"); } catch (x) {} }
    if (ok) { fechaE(); toast(T.envia); } else toast("Mensagem selecionada. Agora toque em Copiar no menu do celular.");
  },
  alunoTreino() { abrir("Treino de quê?", `<div class="ex mt">${PK_ENVIA.map(k => `<button class="pk" data-a="alunoNovo" data-v="${k}"><span>${persNome(k)}</span></button>`).join("")}</div>${FECHAR}`); },
  alunoNovo(d) {
    if (!PK_ENVIA.includes(d.v)) return; if (dlg.open) fechaE();
    if (treinoAtivo()) return toast("Termine o treino aberto antes de montar outro");
    if (limiteDeFichas()) return avisoLimiteDeFichas();
    trGarante(); const usados = new Set(trsAluno(d.v).map(t => norm(t.nome))); let n = 1; while (usados.has(norm(`Treino de aluno ${n}`))) n++;
    const t = { id: "t" + Date.now(), pk: d.v, nome: `Treino de aluno ${n}`, de: DATA_CENARIO.slice(0, 5), l: [], aluno: true };
    S.novoK = d.v; S.sub.treino = d.v; S.treinos.push(t); AC.persOpen({ v: t.id, novo: 1 });
  },
  linkCola() { abrir("Colar link", campoLink()); $("#link-tx", dlg)?.focus(); },
  async linkOk() {
    const er = await linkUsa($("#link-tx", dlg)?.value), e = $("#link-er", dlg);
    if (er && e) { e.textContent = er; e.hidden = false; }
  },
  recAdd() {
    const r = T.rec; if (!r) return; if (limiteDeFichas()) return avisoLimiteDeFichas();
    T.rec = null; fechaE(); const t = recebeGrava(r), aqui = !NATIVO_ABAS || window.poteNativo.aba === "treino";
    if (treinoAtivo()) { desenhar(); return toast(`${t.nome} entrou nos seus treinos`); }
    S.sub.treino = r.pk; T.tm = null; S.tela = "treino"; desenhar(true);
    if (aqui) AC.tDias({ v: t.id, novo: 1 }); toast(`${t.nome} entrou nos seus treinos`);
  },
  persTipo(d) { if (!PERSONAL.some(([k]) => k === d.v)) return; S.personal = d.v; desenhar(); },
  alunosAbre() { AC.psAbre({ v: "personal" }); },
  alunoAbre(d) { const x = alunosLe()[+d.i]; if (x) return alunoBusca(x.codigo); },
  alunoRele() { if (T.aluno) return alunoBusca(T.aluno.codigo); },
  alunoTodos() { if (T.aluno) { T.aluno.todos = true; desenhar(); } },
  alunoVolta() { T.aluno = null; desenhar(true); },
  alunoOk() {
    const x = T.alunoNovo; if (!x) return; T.alunoNovo = null; fechaE();
    const L = alunosLe(); if (!L.some(q => q.codigo === x.codigo)) alunosPoe(L.concat({ ...x, desde: DATA_TREINO_ISO }));
    AC.psAbre({ v: "personal" }); return alunoBusca(x.codigo);
  },
  alunoTira() { confirmar("Parar de acompanhar?", "Os treinos e as cargas deste aluno saem do seu Pote. Para voltar, use o mesmo link.", "alunoTiraOk", "Parar", true); },
  alunoTiraOk() { fechaE(); const c = T.aluno?.codigo; T.aluno = null; alunosPoe(alunosLe().filter(x => x.codigo !== c)); desenhar(true); toast("Aluno removido"); },
  acompPede() {
    if (calFixo() || simAnos) return toast("Dados simulados não podem ser compartilhados");
    abrir("Autorizar seu personal?", `<h3 class="mt">O que será compartilhado</h3><p class="s">Seu primeiro nome, os treinos dos últimos ${ACOMP_DIAS} dias (dia, duração, distância e séries) e as cargas de cada exercício.</p>
      <h3 class="mt">O que fica só com você</h3><p class="s">Peso, saúde, calorias, lugar dos treinos, plano e pote.</p>
      <p class="s mt">Quem tiver o link pode ver. Envie só para o seu personal. Dá para parar quando quiser.</p>
      <button class="btn" data-a="acompOk">Autorizar</button><button class="btn b2" data-a="fechar">Agora não</button>`);
  },
  async acompOk(d, e, b) {
    if (acompLe() || !nuvemUrl() || calFixo() || simAnos) return;
    acompPoe({ codigo: novoCodigo(), dono: [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, "0")).join(""), desde: DATA_TREINO_ISO });
    const ok = await botaoAnda(b, "Criando o link", async pronto => { const r = await acompEnvia(); if (r) await pronto?.(); return r; });
    if (!ok) { acompPoe(null); desenhar(); return abrir("O link não foi criado", `<p class="mt">Não deu para falar com o servidor. Confira a internet e tente de novo.</p>${FECHAR}`); }
    desenhar(); abrir("Link criado", `<p class="mt">Envie para o seu personal. Os próximos treinos aparecem lá sozinhos.</p><button class="btn" data-a="acompManda">${I.enviar}Enviar link</button>${FECHAR}`);
  },
  acompManda() { if (!acompLe()) return; if (dlg.open) fechaE(); return enviaTexto("Enviar link", "Autorizei você a acompanhar meus treinos no Pote. Abra o link, ou copie esta mensagem e cole no app em Perfil, Personal:", acompLink(), "Link copiado"); },
  acompPara() { confirmar("Parar de compartilhar?", "O resumo é apagado do servidor e o link deixa de valer. Seus treinos continuam aqui.", "acompParaOk", "Parar e apagar", true); },
  async acompParaOk() { fechaE(); try { await acompApaga(); desenhar(); toast("Compartilhamento encerrado"); } catch (e) { toast("Não deu para apagar agora. Confira a internet e tente de novo."); } },
  tDel(d) {
    trGarante();
    const t = S.treinos.find(x => x.id === d.v);
    if (!t) return;
    const dias = trDias(t);
    if (!dias.length) return abrir(`Remover ${esc(t.nome)}?`, `<p class="mt">Ele sai dos seus treinos. Dá para desfazer logo depois.</p>
      <button class="btn er" data-a="tDelOk" data-v="${esc(t.id)}">Remover treino</button><button class="btn b2" data-a="fechar">Cancelar</button>`);
    const k = ativDe(t.pk), alternativas = trsAtiv(k).filter(x => x !== t);
    abrir(`Remover ${esc(t.nome)}?`, `<p class="mt">Se remover este treino, sua agenda ficará assim:</p>
      <ul class="mt" style="padding-left:21px">${dias.map(i => {
        const prox = trDoDia(k, i, S, alternativas);
        return `<li><b>${capD(i)}</b> · ${prox ? esc(prox.nome) : "Sem treino escolhido"}</li>`;
      }).join("")}</ul>
      <button class="btn er" data-a="tDelOk" data-v="${esc(t.id)}">Remover treino</button><button class="btn b2" data-a="fechar">Cancelar</button>`);
  },
  tDelOk(d) {
    const i = S.treinos.findIndex(t => t.id === d.v);
    if (i < 0) return;
    const t = S.treinos[i], dias = trDias(t);
    if (dlg.open) fechaE();
    S.treinos.splice(i, 1);
    T.tm = null; desenhar();
    toastDesf(`${t.nome} saiu dos seus treinos.${dias.length ? ` Agenda atualizada em ${diasTx(dias)}.` : ""}`, () => {
      if (!t.orig || !trsDe(t.pk).some(x => x.orig === t.orig)) S.treinos.splice(i, 0, t);
    });
  },
  expOpen(d) {
    if (LIVRES[d.v]) return AC.semIr({ v: ativDe(d.v) });
    if (dlg.open) fechaE();
    S.expK = d.v; S.expDe = d.de || "treino"; T.tm = null; S.tela = "explorar";
    if (d.historico !== false && S.expDe === "treino") marcarSubTela("explorar", { atividade: d.v });
    desenhar(true);
  },
  expVolta() {
    if (S.expDe === "semana" && S.semEd) return semVoltaTreino();
    if (voltarDaSubTela("explorar")) return;
    S.tela = "treino"; desenhar(true);
  },
  expAdd(d) {
    if (/^[rp]-(corrida|caminhada|bike)/.test(d.v)) return;
    const r = expPks(S.expK, S.expDe === "semana" && S.semEd).flatMap(expOps).find(x => x.id === d.v);
    if (!r || (!temPro() && recInter(r))) return;
    const pk = r.pk || S.expK;
    const semana = S.expDe === "semana" && S.semEd, rascunho = semana ? semRascunho() : null;
    const treinos = trsDe(pk).concat((rascunho?.fichas || []).filter(t => t.pk === pk));
    let treino = treinos.find(t => t.orig === r.id), criado = false;
    if (!treino) {
      criado = !semana;
      const nome = treinos.some(t => t.nome === r.nome) ? `${r.nome} 2` : r.nome;
      treino = { id: "t" + Date.now(), pk, nome, de: DATA_CENARIO.slice(0, 5), l: copia(r.l).map(it => itNormK(pk, it)), orig: r.id };
      if (rascunho) {
        preservaDiasSemFicha(ativDe(pk), rascunho);
        (rascunho.fichas ||= []).push(treino);
      } else {
        S.treinos.push(treino);
      }
    }
    if (semana) { semVoltaTreino(treino.id); toast(`${treino.nome} escolhido para o dia`); return; }
    if (pk === "corrida" || pk === "caminhada") S.tipoRun = pk;
    desenhar(); $(`[data-a="tComeca"][data-v="${treino.id}"]`)?.focus({ preventScroll: true }); toast(`${treino.nome} entrou nos seus treinos`);
    if (criado) AC.tDias({ v: treino.id, novo: true });
  },
  expTira(d) { const t = expPks(S.expK).flatMap(trsDe).find(x => x.orig === d.v); if (t) AC.tDel({ v: t.id }); },
  pMenu(d) { T.pm = T.pm === +d.i ? null : +d.i; desenhar(); },
  pMover(d) { const l = persLista(), i = +d.i, j = i + +d.v; if (!l[j]) return; const desfez = trocaLugar(l, i, j); T.pm = j; desenhar(); if (desfez) toast("Bi-set separado"); dizer(`${itInfo(S.persK, l[j]).nome} agora é o ${j + 1}º`); },
  pBi(d) { const it = persLista()[+d.i]; if (!it) return; if (it.bi) delete it.bi; else it.bi = true; T.pm = null; desenhar(); toast(it.bi ? "Bi-set: sem descanso entre os dois" : "Exercícios separados"); },
  pTira(d) {
    const t = edTr(), l = persLista(), i = +d.i, removido = l[i];
    T.pm = null;
    if (l.length < 2 || !removido) { desenhar(); return; }
    const antes = copia(l), nome = itInfo(t.pk, removido).nome;
    tiraDoLugar(l, i); const depois = JSON.stringify(l); desenhar();
    toastDesf(`${nome} saiu do treino`, () => {
      if (S.tela !== "pers" || edTr() !== t) return false;
      if (JSON.stringify(t.l) === depois) t.l.splice(0, t.l.length, ...antes); else t.l.splice(Math.min(i, t.l.length), 0, removido);
    }, "ficha");
  },
  pDesc(d) { T.pd = T.pd === +d.i ? null : +d.i; desenhar(); },
  pDescV(d) { persLista()[+d.i].desc = +d.v; T.pd = null; desenhar(); },
  pNota(d) { const i = +d.i; T.pn = i; desenhar(); const t = $(`#pn${i}`); if (t) t.focus(); },
  pFaixa(d) { const it = persLista()[+d.i]; it.faixa = !it.faixa; if (it.faixa) it.ser.forEach(q => { if (!q.r2) q.r2 = String((parseInt(q.r, 10) || 10) + 5); }); desenhar(); },
  pSerAdd(d) { const it = persLista()[+d.x]; it.ser.push({ ...it.ser[it.ser.length - 1] }); desenhar(); dizer(`Série ${it.ser.length} adicionada`); },
  pSerDel(d) { const it = persLista()[+d.x], i = +d.i; if (it.ser.length < 2) return; const [q] = it.ser.splice(i, 1); desenhar();
    toastDesf(`Série ${i + 1} tirada`, () => { if (S.tela !== "pers" || !persLista().includes(it)) return false; it.ser.splice(i, 0, q); }, "ficha"); },
  pAddAbre(d) { T.pTipo = T.fMu = T.fEq = ""; if (S.tela !== "pers") return; T.padd = { troca: d.i !== undefined ? +d.i : null }; T.pq = ""; T.pm = null; desenhar(true); },
  pAddFecha() { T.padd = null; desenhar(true); },
  pVar(d) { const it = S.tela === "pers" && persLista()[+d.i]; if (!it) return; T.padd = { troca: +d.i, v: it.id, so: true }; T.pm = T.vTudo = null; desenhar(true); },
  exVar(d) { const x = S.wk && XS()[+d.e]; if (!x) return; T.vTudo = null; T.exPick = { modo: "troca", e: +d.e, v: x.id, so: true }; exVarAbre(); },
  vAbre(d) {
    T.vTudo = null;
    if (dlg.open && T.exPick) { T.exPick.v = d.m; return exVarAbre(); }
    if (S.tela !== "pers" || !T.padd) return;
    T.padd.v = d.m; T.padd.y = $("#tela").scrollTop; desenhar(true);
  },
  vPoe(d) {
    const naJanela = dlg.open && T.exPick, alvo = naJanela ? T.exPick : T.padd; if (!alvo) return;
    alvo.v = d.v; const caixa = naJanela ? dlg : $("#tela"), y = caixa.scrollTop, x = $(".esc.rolo", caixa)?.scrollLeft || 0;
    if (naJanela) exVarAbre(); else desenhar();
    caixa.scrollTop = y; const r = $(".esc.rolo", caixa); if (r) r.scrollLeft = x;
    $(`[data-a=vPoe][data-k="${d.k}"][aria-pressed=true]`, caixa)?.focus({ preventScroll: true });
  },
  vMais(d) { (T.vTudo ||= {})[d.k] = true; const p = dlg.open && T.exPick || T.padd; if (p) AC.vPoe({ v: p.v, k: d.k }); },
  vFecha() {
    if (dlg.open && T.exPick) { const p = T.exPick; if (p.so) return fechaE(); return exPickAbre(p.modo, p.e, p.q); }
    if (!T.padd) return; if (T.padd.so) return AC.pAddFecha();
    const y = T.padd.y || 0; T.padd.v = null; desenhar(true); $("#tela").scrollTop = y;
  },
  ongInfo(d) { const o = ONGS[d.v]; if (!o) return; abrir(o.nome, `<p class="s p2 mt">${o.causa} · ONG de exemplo</p><p class="mt"><b>O que faz:</b> ${o.faz}</p>
    <p class="mt"><b>Como presta contas:</b> todo mês, a ONG publica quanto recebeu do Pote e no que usou, com fotos e notas. No app, o certificado mensal mostra o valor que os seus treinos separaram.</p>${FECHAR}`); },
  listaMais(d) {
    const L = T.listaN?.[d.v], [sel, faz] = { p: ["#plist", pLista], av: ["#avlista", avLista], ex: ["#expl", () => exPickLista(T.exPick?.q || "")], ac: ["#accat", acCat], livre: ["#livrelist", livreExLista] }[d.v] || [], el = sel && $(sel);
    if (!L || !el) return;
    const antes = L.n, linhas = () => $$(".pk, .lcat button", el); const de = linhas().length; L.n = antes + 30; el.innerHTML = faz(); linhas()[de]?.focus({ preventScroll: true });
  },
  /* os passos abrem embaixo da linha, sem sair da lista */
  comoLista(d, e, b) {
    const l = b.closest(".vl"), n = l?.nextElementSibling, x = exPor(d.k, d.v); if (!l || !x?.passos?.length) return;
    const aberto = n?.classList.contains("vcomo"); if (aberto) n.remove(); else l.insertAdjacentHTML("afterend", `<div class="vcomo">${comoHtml(x)}</div>`);
    b.setAttribute("aria-expanded", String(!aberto));
  },
  /* ver os exercícios e como fazer antes de escolher o treino */
  verExs(d) {
    const q = d.v === "rapido" ? T.rap?.l && { ...rapTreino(T.rap), pk: "academia" } : null, pk = q ? "academia" : d.k, f = q || trsDe(pk).find(z => z.id === d.v) || expOps(pk).find(z => z.id === d.v); if (!f) return;
    abrir(esc(f.nome), `<div class="verexs">${f.l.map(it => { const z = itInfo(pk, it), ex = FICHAS[pk] && exPor(pk, it.id);
      const pas = ex?.passos || []; return `<details><summary><span><b>${esc(z.nome)}${ex ? seloPerigo(it.id) : ""}</b><span class="s p2">${esc(ex ? serTx({ ...itNorm(pk, it), reg: regDe(ex) }) : etTx(it) || "")}</span></span>${I.desce}</summary>${ex ? avisoPerigo(it.id) : ""}${pas.length ? `<ol class="pas">${pas.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : '<p class="s p2">Sem passo a passo.</p>'}</details>`; }).join("")}</div>${FECHAR}`);
  },
  pTipo(d) { T.pTipo = T.pTipo === d.v ? "" : d.v; if (T.pTipo) T.pMinha = false; const l = $("#plist"); if (l) { l.innerHTML = pLista(); $(`[data-a=pTipo][data-v="${d.v}"]`, l)?.focus({ preventScroll: true }); } else desenhar(); },
  pMinha() { T.pMinha = !T.pMinha; if (T.pMinha) T.pTipo = ""; const l = $("#plist"); if (l) l.innerHTML = pLista(); else desenhar(); },
  pCriar(d) {
    if (S.tela !== "pers") return;
    const nome = String(T.pq || "").trim().slice(0, FICHAS[S.persK] ? 40 : 60), pk = S.persK; if (!nome) return;
    if (FICHAS[pk]) { const p = exPropCria(pk, nome, d?.v || "reps"); T.pq = ""; return AC.pAdd({ v: p.id }); }
    S.etProp = S.etProp || {}; const l = S.etProp[pk] = S.etProp[pk] || []; if (!l.some(e => norm(e.nome) === norm(nome))) l.push({ nome, v: 10, u: "min" }); T.pq = ""; AC.pAdd({ v: l.find(e => norm(e.nome) === norm(nome)).nome });
  },
  acExAdd(d) {
    const x = exPor("academia", d.v); if (!x) return; T.acEx = d.v; const ts = trsDe("academia");
    abrir(`Colocar ${esc(x.nome)}`, `<p class="s p2 mt">Em qual treino de academia?</p><div class="ex mt">${ts.map(t => `<button class="pk" data-a="acExPara" data-v="${t.id}"><span>${esc(t.nome)}</span><span class="s p2">${t.l.some(it => exCanon(it.id) === exCanon(d.v)) ? "Já tem este exercício" : `${t.l.length} exercícios`}</span></button>`).join("")}</div>
      ${ts.length ? "" : '<p class="mt">Você ainda não tem treinos de academia.</p>'}<button class="btn b2 mt" data-a="fechar">Voltar</button>`);
  },
  acExPara(d) {
    const t = trsDe("academia").find(x => x.id === d.v), id = T.acEx, x = id && exPor("academia", id); if (!t || !x) return;
    if (t.l.some(it => exCanon(it.id) === exCanon(id))) { fechaE(); return toast(`${x.nome} já está em ${t.nome}`); }
    t.l.push(itNormK("academia", { id, n: 3 })); T.acEx = null; fechaE(); toast(`${x.nome} entrou no fim de ${t.nome}`); desenhar();
  },
  pAdd(d) { if (S.tela !== "pers") return; const pk = S.persK, l = persLista(), et = !FICHAS[pk] && etCat(pk).find(e => e.nome === d.v), x = FICHAS[pk] ? exPor(pk, d.v) : et; if (!x) return;
    const tro = T.padd && T.padd.troca, it = FICHAS[pk] ? (tro != null ? itVaria(pk, l[tro], x) : itPadrao(x)) : etNorm(et);
    if (tro != null) l[tro] = it; else l.push(it);
    T.padd = null; T.perr = null; desenhar(true); dizer(tro != null ? `Trocado por ${x.nome}` : `${x.nome} adicionado ao fim`);
    const c = $$(".rc")[tro != null ? tro : l.length - 1]; if (c) c.scrollIntoView({ block: "center" }); },
  acOpen(d = {}) {
    T.acFrom = S.tela === "acad" ? "treino" : S.tela;
    S.tela = "acad"; T.ac = { st: "carregando" };
    if (d.historico !== false) marcarSubTela("acad");
    desenhar(true); acadRestaurarCadastro();
  },
  acBack() {
    const a = T.ac;
    if (acadTemRascunho()) return acadConfirmaSaida(() => a.editId ? AC.acItem({ v: a.editId }) : AC.acLista());
    if (!a || a.st === "lista") {
      if (voltarDaSubTela("acad")) return;
      S.tela = T.acFrom || "treino"; T.ac = null; desenhar(true);
    } else AC.acLista();
  },
  acLista() { acadLimparCadastro(); abrirItemAcademia(null); desenhar(true); },
  acDescarta() {
    const destino = T.acSaida;
    T.acSaida = T.ac = null;
    fechaE();
    rascunhoLimpar();
    acadLimparCadastro();
    destino?.();
  },
  acAdd() { T.ac = { st: "foto" }; desenhar(true); },
  pratoCamera(d = {}) {
    barraFechar();
    if (d.modo === "rotulo" && !pratoRestam()) return rotuloConferir({}, "", false, true);
    const estado = T.barras = { codigo: "", modo: d.modo === "codigo" || !pratoRestam() ? "codigo" : d.modo === "rotulo" ? "rotulo" : "foto" };
    abrir("Fotografar comida, rótulo ou código de barras", pratoCameraTela(estado));
    comidaAbrirCamera(estado);
  },
  comidaModo(d) {
    const estado = T.barras;
    if (!estado?.modo || estado.modo === d.v || !["foto", "codigo", "rotulo"].includes(d.v) || (d.v === "foto" && !pratoRestam())) return;
    if (d.v === "rotulo" && !pratoRestam()) { barraFechar(); return rotuloConferir({}, "", false, true); }
    estado.modo = d.v; estado.galeria = null;
    pararLeitura(estado.camera);
    const foto = estado.modo === "foto", cod = estado.modo === "codigo", rot = estado.modo === "rotulo";
    $("#comida-foto").setAttribute("aria-pressed", String(foto));
    $("#comida-rotulo").setAttribute("aria-pressed", String(rot));
    $("#comida-codigo").setAttribute("aria-pressed", String(cod));
    $("#comida-manual").hidden = !cod;
    $("#comida-mira").hidden = foto;
    $("#comida-mira").classList.toggle("rotulo", rot);
    $("#comida-captura").hidden = cod;
    $("#comida-captura").setAttribute("aria-label", rot ? "Fotografar rótulo" : "Capturar foto");
    galeriaAtualiza(estado);
    if (estado.camera?.pronta) { comidaStatus(""); comidaLer(estado); } else if (estado.semCamera) comidaStatus(semCameraTx(estado));
  },
  comidaCapturar() {
    const estado = T.barras, camera = estado?.camera;
    if (!camera?.pronta || estado.modo === "codigo") return;
    const { video } = camera, rot = estado.modo === "rotulo";
    if (!video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement("canvas");
    const escala = Math.min(1, (rot ? 1280 : 768) / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * escala));
    canvas.height = Math.max(1, Math.round(video.videoHeight * escala));
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    const botao = $("#comida-captura");
    botao.disabled = true;
    canvas.toBlob(async foto => {
      if (!comidaAtiva(estado)) return;
      if (foto && estado.modo === "foto") await pratoArquivo(foto, null, estado);
      else if (foto && estado.modo === "rotulo") await rotuloArquivo(foto, estado);
      if (comidaAtiva(estado)) {
        botao.disabled = false;
        if (!foto) comidaStatus("Não foi possível capturar a foto. Tente de novo.");
      }
    }, "image/jpeg", .88);
  },
  async comidaFlash() {
    const estado = T.barras, camera = estado?.camera, botao = $("#comida-flash");
    if (!camera?.track || botao.disabled) return;
    botao.disabled = true;
    try {
      const torch = !camera.flash;
      await camera.track.applyConstraints({ advanced: [{ torch }] });
      camera.flash = torch;
      if (comidaAtiva(estado)) { botao.setAttribute("aria-pressed", String(torch)); botao.disabled = false; }
    } catch {
      if (comidaAtiva(estado)) comidaStatus("O flash está indisponível nesta câmera.");
    }
  },
  barraAbrir() {
    barraFechar(); T.barras = { codigo: "" }; barraEntrada(T.barras);
    $("#barra-codigo").focus();
  },
  barraVoltar() {
    if (!T.barras) return;
    T.barras.consulta?.abort();
    T.barras.consulta = null;
    T.barras.produto = null;
    T.barras.erro = null;
    barraEntrada(T.barras);
    $("#barra-codigo").focus();
  },
  async barraBuscar(d = {}) {
    const estado = T.barras;
    if (!estado || estado.consulta) return;
    estado.codigo = String(d.codigo || $("#barra-codigo")?.value || "").replace(/\s/g, "");
    barraParar(estado);
    if (!/^(?:\d{8}|\d{12,14})$/.test(estado.codigo)) {
      estado.erro = "codigo"; barraEntrada(estado); $("#barra-codigo").focus(); return;
    }
    const endpoint = barraEndpoint();
    if (!endpoint) { estado.erro = "indisponivel"; barraEntrada(estado); return; }
    const consulta = estado.consulta = new AbortController();
    const tempo = setTimeout(() => consulta.abort(), 12000);
    abrir("Buscando produto", '<p class="mt" role="status">Consultando o Open Food Facts…</p><button class="btn b2 mt2" data-a="barraVoltar">Cancelar busca</button>');
    try {
      const resp = await fetch(endpoint + "?codigo=" + encodeURIComponent(estado.codigo), { signal: consulta.signal });
      const dados = await resp.json();
      if (T.barras !== estado || estado.consulta !== consulta) return;
      if (resp.ok && dados.produto?.codigo === estado.codigo && dados.produto.nome) {
        estado.produto = dados.produto;
        barraConfirmacao(estado);
      } else {
        estado.erro = Object.hasOwn(BARRA_ERROS, dados.erro) ? dados.erro : "consulta";
        barraEntrada(estado);
      }
    } catch {
      if (T.barras === estado && estado.consulta === consulta) { estado.erro = "consulta"; barraEntrada(estado); }
    } finally {
      clearTimeout(tempo);
      if (estado.consulta === consulta) estado.consulta = null;
    }
  },
  /* o + pergunta em qual refeição o alimento entra; a da hora vem marcada como sugestão */
  calAvulso(d) {
    const fonte = d.item ? d : calFonte(d); if (!fonte) return;
    const guardado = d.rec || d.fav; T.calAtual = { ...fonte, v: d.v, rec: guardado };
    T.calEscolha = guardado ? fonte : null;
    /* com a refeição já escolhida, o + da lista adiciona direto */
    if (calPara() && !d.item) return AC.calAvulsoRef({ v: d.v, rec: guardado, ref: calPara() });
    const { item, origem } = fonte, nome = esc(item.nome.toLowerCase()), medida = fonte.med || calMedida(item), fav = calEhFav(item);
    const agora = T.calEd?.ref || refAgora(), mostraKcal = !S.pratoSemKcal && !calSemKcal(item, origem);
    abrir(`Adicionar ${nome}`, `<p class="s p2 mt">${medida}${mostraKcal ? ` · ${kcalDe(item)} kcal` : ""}</p>
      <div class="calrefs mt2" role="group" aria-label="Em qual refeição?">${REFS.map(([k, n, icn]) => `<button class="calrefb${k === agora ? " agora" : ""}" data-a="calAvulsoRef" data-v="${+d.v}"${guardado ? ' data-rec="1"' : ""} data-ref="${k}">${I[icn]}<span>${n}</span>${k === agora ? '<small><span class="sr">, </span>' + (T.calEd ? "em edição" : "agora") + '</small>' : ""}</button>`).join("")}</div>
      <button class="btn b2 mt2" data-a="calFavTroca">${fav ? calEstrela() : I.estrela}${fav ? "Tirar dos favoritos" : "Guardar nos favoritos"}</button>
      <button class="btn b2" data-a="fechar">Cancelar</button>`);
  },
  calFavTroca() {
    const a = T.calAtual; if (!a) return;
    const { item, origem } = a, chave = calChaveCatalogo(item.nome, item.unidade), era = calEhFav(item);
    if (!era && calFavs().length >= FAV_MAX) return toast(`Dá para guardar até ${FAV_MAX} favoritos`);
    S.calFav = era ? calFavs().filter(f => calChaveCatalogo(f.item.nome, f.item.unidade) !== chave) : [...calFavs(), { item: { ...item }, origem }];
    desenhar(); AC.calAvulso(a); $("[data-a=calFavTroca]")?.focus(); toast(era ? "Saiu dos favoritos" : "Entrou nos favoritos");
  },
  refRepete(d) {
    const dia = calDiaAberto(), ref = d.v, u = REFS.some(([k]) => k === ref) && refUltima(ref);
    if (!u || T.calEd || refRegistros(ref).length) return;
    const base = Date.now().toString(36), novos = u.regs.map((r, i) => pratoGuardar({ dia, ref, origem: r.origem, itens: r.itens, id: "r" + base + i + Math.random().toString(36).slice(2, 6), at: Date.now() }));
    const ids = new Set(novos.map(r => r.id)), depois = JSON.stringify(novos);
    calPoda(); T.calRefAberta = ref; desenhar();
    toastDesf(`${refNome(ref)} ${ref === "lanche" ? "repetida" : "repetido"}`, () => {
      if (JSON.stringify(calRegs(dia).filter(r => ids.has(r.id))) !== depois) return false;
      ids.forEach(id => pratoGuardar({ dia, id, itens: [] })); T.calRefAberta = ref;
    }, null, CAL_DESFAZER_MS);
  },
  rotuloSalvar() {
    const tx = id => String((dlg.querySelector("#" + id) || {}).value || "").trim(), n = id => tx(id) === "" ? NaN : Number(tx(id).replace(",", "."));
    const nome = tx("rnome"), porcao = n("rporcao"), kcal = n("rkcal"), dens = tx("runid") === "mL" ? 1.5 : 1, mac = ["rcarb", "rprot", "rgord"].map(id => tx(id) === "" ? 0 : n(id));
    const qtd = Number((dlg.querySelector('input[name="rqtd"]:checked') || {}).value) || 1, ref = tx("rref"), unid = tx("runid") === "mL" ? "mL" : "g";
    const erros = [[nome, "rnome", "Escreva o nome do produto."], [porcao > 0 && porcao <= 2000, "rporcao", "Porção entre 1 e 2.000."], [kcal >= 0 && kcal <= 3000, "rkcal", "Calorias da porção entre 0 e 3.000."],
      ...["rcarb", "rprot", "rgord"].map((id, i) => [mac[i] >= 0 && mac[i] <= 500, id, "Macros entre 0 e 500 g."]),
      /* nenhum alimento passa de 9 kcal por grama, nem tem mais macros do que pesa */
      [!(porcao > 0 && kcal > porcao * dens * 9.2), "rkcal", "São calorias demais para essa porção. Confira os dois números."],
      [!(porcao > 0 && mac.reduce((a, b) => a + b, 0) > porcao * dens * 1.05), "rcarb", "Os macros somam mais que a porção. Confira a tabela."]].filter(([ok]) => !ok).map(([, id, t]) => [id, t]);
    if (erros.length) return errosNosCampos(dlg, dlg.querySelector("#rerr"), erros);
    const k = REFS.some(([r]) => r === ref) ? ref : refPadrao();
    const id = "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const dia = calDiaAberto();
    const salvo = pratoGuardar({ dia, id, ref: k, origem: "rotulo", itens: [{ nome: nome.slice(0, 40), ...(unid === "mL" ? { unidade: "mL" } : {}), g0: porcao, kcal0: kcal, c0: mac[0], p0: mac[1], gd0: mac[2], por: qtd }] });
    calPoda(); fechaE(); desenhar(); calAvisarAdicao(dia, salvo, null);
  },
  /* adicionar na refeição aberta: desce até as opções, com ela já escolhida */
  refPara(d) {
    if (T.calEd || S.tela !== "calorias" || !REFS.some(([ref]) => ref === d.v)) return;
    T.calPara = { ref: d.v, dia: calDiaAberto() }; desenhar();
    const h = $("#caladd-t"); h?.focus({ preventScroll: true }); h?.scrollIntoView({ block: "start", behavior: calmo.matches ? "auto" : "smooth" });
  },
  refVolta() {
    T.calRefAberta = calPara() || null; T.calPara = null; desenhar();
    const h = $("#calrefeicoes-t"); h?.scrollIntoView({ block: "center", behavior: calmo.matches ? "auto" : "smooth" }); $(".calrefeicoes details[open] summary")?.focus({ preventScroll: true });
  },
  refEdita(d) {
    if (T.calEd || !REFS.some(([ref]) => ref === d.v)) return;
    T.calPara = null;
    const registros = refRegistros(d.v);
    T.calEd = { ref: d.v, dia: calDiaAberto(), base: JSON.stringify(registros), registros: refAgrupa(registros).map(r => ({
      ...r, itens: r.itens.map(refLinha)
    })) };
    desenhar();
  },
  refQuantidade(d) {
    const ed = T.calEd, linha = refNoRascunho(d), passo = +d.v;
    if (!linha || ![-1, 1].includes(passo)) return;
    const por = Math.max(0, linha.item.por + passo);
    ed.erro = "";
    if (!por) {
      const itens = ed.registros[+d.r].itens, i = +d.i;
      itens.splice(i, 1);
      toastDesf(`${linha.item.nome} saiu da refeição`, () => { if (T.calEd !== ed) return false; itens.splice(i, 0, linha); return true; });
    } else if (linha.alterado && !refAplicaPeso(linha)) {
      ed.erro = "Digite um peso maior que zero.";
    } else {
      linha.item.por = por;
      linha.peso = linha.item.g0 ? String(gDe(linha.item)) : "";
      linha.alterado = false;
    }
    desenhar();
  },
  refCatalogo() {
    const ed = T.calEd; if (!ed) return;
    ed.busca = ""; ed.limite = REF_PAGINA;
    abrir("Adicionar alimento", `<div class="calbusca">${I.lupa}<input type="search" id="refbusca" data-f="refbusca" placeholder="Pesquise um alimento" aria-label="Pesquisar alimento" autocomplete="off"></div>
      <div id="refcatalogo">${refCatalogoLista(ed)}</div><button class="btn b2" data-a="fechar">Voltar à edição</button>`);
  },
  refMais() {
    const ed = catAberto(), lista = $("#refcatalogo");
    if (!ed || !lista) return;
    const anterior = ed.limite;
    ed.limite += REF_PAGINA;
    lista.innerHTML = refCatalogoLista(ed);
    lista.querySelectorAll('[data-a="refAdiciona"]')[anterior]?.focus();
  },
  pratoMais() {
    if (!T.prato?.itens) return; T.prBusca = { busca: "", limite: REF_PAGINA };
    abrir("Adicionar alimento", `<div class="calbusca">${I.lupa}<input type="search" id="refbusca" data-f="refbusca" placeholder="Pesquise um alimento" aria-label="Pesquisar alimento" autocomplete="off"></div>
      <div id="refcatalogo">${refCatalogoLista(T.prBusca)}</div><button class="btn b2" data-a="fechar">Voltar ao prato</button>`);
  },
  pratoPeso(d) {
    const x = T.prato?.itens?.[+d.v]; if (!x) return;
    if (!refAplicaPeso({ item: x, peso: String(d.peso).trim() || "0", alterado: true })) { desenhar(); return toast(`Digite um peso de 1 a ${fmtK(PESO_MAX)}.`); }
    pratoGuardar(); desenhar(); gravar(); dizer(`${x.nome}: ${gDe(x)} ${x.unidade === "mL" ? "mililitros" : "gramas"}`);
  },
  refAdiciona(d) {
    if (S.tela === "prato") {
      const P = T.prato, a = ALIMENTOS[+d.v]; if (!P?.itens || !a) return;
      P.id ||= "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); P.novo = true;
      P.itens.push(calItemAvulso(a)); pratoGuardar(); fechaE(); desenhar(); toast(`${a[0]} entrou no prato`); return;
    }
    const ed = T.calEd, alimento = ALIMENTOS[+d.v];
    if (!ed || !alimento && !d.item) return;
    const item = d.item ? { ...d.item } : calItemAvulso(alimento), origem = d.origem || "avulso";
    const chave = refChaveItem(item, origem);
    const linha = ed.registros.flatMap(r => r.itens.filter(x => refChaveItem(x.item, r.origem) === chave))[0];
    ed.erro = "";
    if (linha) {
      if (linha.alterado && !refAplicaPeso(linha)) {
        ed.erro = refErroPeso(ed.registros);
        fechaE(); desenhar(); return;
      }
      Object.assign(linha, refLinha(refSomaItem(linha.item, item)));
    } else {
      const id = "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      ed.registros.push({ id, ref: ed.ref, origem, itens: [refLinha(item)] });
    }
    fechaE(); desenhar();
    toast(`${item.nome} entrou na edição. Falta salvar.`);
  },
  refCancela() {
    const ed = T.calEd; if (!ed) return;
    T.calRefAberta = ed.ref; T.calEd = null;
    desenhar();
  },
  refSalva() {
    const ed = T.calEd; if (!ed) return;
    if (ed.dia !== calDiaAberto() || JSON.stringify(refRegistros(ed.ref)) !== ed.base) {
      ed.erro = "A refeição mudou desde que a edição foi aberta. Cancele e abra a edição novamente.";
      desenhar(); return;
    }
    const regs = ed.registros.map(r => ({
      ...r, itens: r.itens.map(linha => ({ ...linha, item: { ...linha.item } }))
    }));
    if (regs.some(r => r.itens.some(linha => linha.alterado && !refAplicaPeso(linha) || !refAplicaKcal(linha)))) {
      ed.erro = refErroPeso(ed.registros);
      desenhar(); return;
    }
    regs.forEach(r => pratoGuardar({ ...r, dia: ed.dia, itens: r.itens.map(linha => linha.item) }));
    const depois = JSON.stringify(refRegistros(ed.ref));
    calPoda(); AC.refCancela();
    if (depois === ed.base) { toast("Refeição salva."); return; }
    toastDesf(`Alterações salvas ${refNa(ed.ref)}`, () => {
      const L = calRegs(ed.dia);
      if (JSON.stringify(refRegistros(ed.ref, L)) !== depois) return false;
      const dias = calDados().dias;
      dias[ed.dia] = L.filter(r => r.ref !== ed.ref).concat(JSON.parse(ed.base));
      if (!dias[ed.dia].length && !demoComida()) delete dias[ed.dia];
      return true;
    }, null, CAL_DESFAZER_MS);
  },
  calAvulsoRef(d) {
    const a = ALIMENTOS[+d.v], recente = d.rec ? T.calEscolha : null;
    if ((d.rec ? !recente : !a) || !REFS.some(([k]) => k === d.ref)) return;
    const item = recente ? recente.item : calItemAvulso(a), origem = recente ? recente.origem : "avulso";
    /* com a refeição aberta em edição, o alimento entra na edição, e não por fora dela */
    if (T.calEd?.ref === d.ref) { T.calEscolha = null; return AC.refAdiciona({ item, origem }); }
    const dia = calDiaAberto(), ref = d.ref, chave = refChaveItem(item, origem);
    const registros = refRegistros(ref);
    const registro = registros.find(r => r.itens.some(x => refChaveItem(x, r.origem) === chave));
    let salvo;
    if (registro) {
      const i = registro.itens.findIndex(x => refChaveItem(x, registro.origem) === chave);
      const itens = registro.itens.map((x, j) => j === i ? refSomaItem(x, item) : x);
      salvo = pratoGuardar({ ...registro, dia, itens, at: Date.now() });
    } else {
      const id = "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      salvo = pratoGuardar({ dia, id, ref, origem, itens: [item] });
    }
    T.calEscolha = null;
    /* a refeição cresce lá em cima, e a lista fica parada sob o dedo */
    const topo = () => calPara() ? $("#caladd-t")?.getBoundingClientRect().top || 0 : 0, y = topo();
    calPoda(); fechaE(); desenhar(); $("#tela").scrollTop += topo() - y; calAvisarAdicao(dia, salvo, registro, item.nome);
  },
  barraRegistrar() {
    const p = T.barras?.produto;
    if (!p?.unidade || ![p.kcal, p.carb, p.prot, p.gord].every(Number.isFinite)) return;
    const porcao = num($("#barra-porcao")?.value);
    if (!Number.isFinite(porcao) || porcao <= 0 || porcao > PESO_MAX) {
      const erro = $("#barra-erro");
      erro.textContent = `Digite uma quantidade maior que zero, até ${fmtK(PESO_MAX)}.`;
      erro.hidden = false; $("#barra-porcao").focus(); return;
    }
    const ref = $("#barra-ref")?.value, fator = porcao / 100;
    const id = "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const dia = calDiaAberto();
    const salvo = pratoGuardar({ dia, id, ref: REFS.some(([k]) => k === ref) ? ref : refPadrao(), origem: "codigo",
      itens: [{ nome: p.nome, codigo: p.codigo, unidade: p.unidade, g0: porcao,
        kcal0: p.kcal * fator, c0: p.carb * fator, p0: p.prot * fator, gd0: p.gord * fator, por: 1 }] });
    calPoda(); barraFechar(); fechaE(); desenhar(); calAvisarAdicao(dia, salvo, null);
  },
  pratoEnviar() { pratoEnviar(); },
  pratoDescrever(d) {
    const nomeRotulo = d.rotulo ? T.barras?.produto?.nome : "";
    barraFechar();
    const voz = !!d.voz && qualVozOk();
    abrir(voz ? "Descrever uma comida em áudio" : "Descrever uma comida em texto", pratoDescricaoForm(voz));
    const campo = $("#comida-desc");
    if (nomeRotulo || T.comidaTx) { campo.value = nomeRotulo || T.comidaTx; comidaEstima(); }
    campo.focus();
    if (voz && qualVozOk()) AC.pratoDitar();
  },
  pratoDitar() { iniciarDitado($("#comida-desc"), $("#comida-mic"), comidaEstima); },
  pratoSalvarDescricao() {
    const campo = id => dlg.querySelector("#comida-" + id);
    const nome = String(campo("desc").value ?? "").trim().slice(0, 160), erro = campo("erro");
    const invalido = (id, msg) => { erro.textContent = msg; erro.hidden = false; campo(id).focus(); dizer(msg); };
    if (!nome) return invalido("desc", "Descreva o que você comeu.");
    const valores = {};
    for (const id of ["gramas", "kcal", "carb", "prot", "gord"]) {
      const valor = String(campo(id).value ?? "").trim();
      valores[id] = valor ? num(valor) : 0;
      if (!Number.isFinite(valores[id])) return invalido(id, "Digite um número a partir de zero ou deixe o campo vazio.");
      const max = id === "gramas" || id === "kcal" ? PESO_MAX : 1000;
      if (valores[id] > max) return invalido(id, `Digite até ${fmtK(max)}.`);
    }
    const { gramas, kcal, carb, prot, gord } = valores;
    if (gramas && kcal > gramas * 9.2) return invalido("kcal", "São calorias demais para esse peso. Confira os dois números.");
    if (gramas && carb + prot + gord > gramas * 1.05) return invalido("carb", "Os macros somam mais que o peso.");
    /* sem números da pessoa, vale a conta pela lista de alimentos */
    const lidos = gramas || kcal || carb || prot || gord ? [] : comidaLe(nome);
    const itens = lidos.some(x => x.item) ? lidos.map(({ item, tx }) => item || { nome: cap(tx), g0: 0, kcal0: 0, c0: 0, p0: 0, gd0: 0, por: 1 }) : [{ nome, g0: gramas, kcal0: kcal, c0: carb, p0: prot, gd0: gord, por: 1 }];
    const ref = campo("ref").value;
    const id = "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const dia = calDiaAberto();
    const salvo = pratoGuardar({ dia, id, ref: REFS.some(([k]) => k === ref) ? ref : refPadrao(), origem: "descricao", itens });
    T.comidaTx = null; calPoda(); pararDitado(); fechaE(); desenhar(); calAvisarAdicao(dia, salvo, null);
  },
  calVai(d, e, el, dx) { const v = isoMais(calDiaAberto(), +d.v); T.calDia = v < diaLocal() ? v : null; T.calEd = T.calPara = null;
    /* a refeição aberta continua aberta no outro dia, para comparar */
    T.calRefAberta = calAberta(); calCarrossel(+d.v, desenhar, dx); (b => (b?.disabled ? $("[data-a=calVai]") : b)?.focus({ preventScroll: true }))($(`[data-a=calVai][data-v="${d.v}"]`)); },
  pratoVer(d) { const dia = calDiaAberto(), r = calRegs(dia).find(x => x.id === d.v); if (!r) return; T.pratoFrom = S.tela; S.tela = "prato"; marcarSubTela("prato"); T.prato = { st: "resultado", dia, id: r.id, ref: r.ref, origem: r.origem, itens: r.itens.map(x => ({ ...x })) }; desenhar(true); },
  pratoBack() {
    const P = T.prato, salvo = P?.st === "resultado" ? pratoGuardar() : null;
    T.prato = null;
    if (!voltarDaSubTela("prato")) {
      S.tela = T.pratoFrom && T.pratoFrom !== "prato" ? T.pratoFrom : "calorias";
      desenhar(true);
    }
    if (P?.novo && salvo) calAvisarAdicao(P.dia, salvo, null);
  },
  pratoPor(d) { const x = T.prato && T.prato.itens && T.prato.itens[+d.v], p = PORCOES[+d.p]; if (!x || !p) return; x.por = p[0]; pratoGuardar(); desenhar(); dizer(`${x.nome}: ${PORCAO_FALA[p[0]]}, ${gDe(x)} ${x.unidade === "mL" ? "mililitros" : "gramas"}`); },
  pratoRef(d) { if (!T.prato || !REFS.some(r => r[0] === d.v)) return; T.prato.ref = d.v; pratoGuardar(); desenhar(); dizer(`Vai para ${refNome(d.v)}`); },
  calDia(d) {
    const dia = d.v || diaLocal();
    if (S.tela !== "perfil" || T.ps !== "calorias" || !/^\d{4}-\d{2}-\d{2}$/.test(dia) || dia > diaLocal()) return;
    T.calHistorico = dia;
    desenhar();
  },
  calMetaAbrir() { abrir("Sua meta de calorias", calMetaForm()); calRascunhoPoe(); },
  calMetaSai() { T.calRasc = null; fechaE(); },
  calMetaOk() {
    const l = calMetaLer(dlg);
    if (l.vazio) return calMetaErro(dlg, [["cpeso", "Peso entre 30 e 300 kg."], ["calt", "Altura entre 120 e 230 cm."], ["cidade", "Idade entre 18 e 100 anos."]]);
    if (l.erro) return calMetaErro(dlg, l.erros || [l.erro]);
    T.calRasc = null;
    calDados().perfil = l.perfil; if (l.ob) S.obj = l.ob;
    /* o peso é um só no app: quem corrige na meta corrige também no perfil */
    if (l.perfil.peso !== pesoAtual()) pesoAnota(l.perfil.peso);
    if (S.corpo) { S.corpo.peso = l.perfil.peso; S.corpo.altura = l.perfil.altura; }
    fechaE(); desenhar(true); if (calMeta()) toast(alvoConfere(l.perfil.alvo, l.perfil.peso, l.perfil.altura)?.tx || `Meta de ${fmtK(calMeta())} kcal por dia`); else toast("Sem peso desejado, não há meta");
  },
  pratoTira(d) { const P = T.prato; if (!P || !P.itens || !P.itens[+d.v]) return; const [x] = P.itens.splice(+d.v, 1); pratoGuardar(); desenhar(true); dizer(`${x.nome} saiu do prato`); },
  pratoKcal() { S.pratoSemKcal = !S.pratoSemKcal; desenhar(); },
  qualAbre(d) { T.qual = { modo: d.v === "eq" ? "eq" : "ex", q: "" }; abrir("Qual é?", qualHtml()); if (d.voz && qualVozOk()) { qualOuvir(); return; } const c = $("#qualq"); if (c) c.focus(); },
  qualModo(d) { if (!T.qual) return; T.qual.modo = d.v === "eq" ? "eq" : "ex"; if (T.voz) T.voz.stop(); dlgPoe("Qual é?", qualHtml()); },
  qualVoz() { qualOuvir(); },
  qualEq(d) { if (!EQ.porId[d.v]) return; if (T.voz) T.voz.stop(); fechaE(); T.acFrom = S.tela; S.tela = "acad"; marcarSubTela("acad");
    T.ac = { st: "detalhe", manual: true, sel: d.v, nome: eqNome(d.v), exercicios: null, musculos: null }; desenhar(true); },
  acManual() { T.ac = { st: "corrigir", manual: true }; desenhar(true); },
  acNext() { T.ac.st = "placaQ"; T.ac.retomado = false; desenhar(true); },
  acPlaca(d) { if (d.v === "1") T.ac.st = "placa"; else { T.ac.placa = null; acIrRecorte(T.ac); } desenhar(true); },
  acAnalisar() { acIrRecorte(T.ac); desenhar(true); },
  acSamModo(d) { T.ac.modoPonto = d.v === "0" ? 0 : 1; desenhar(); },
  acSam(d, e, el) { acRecorteToque(e, el); },
  acSamDes() { const A = T.ac; if (A.pontos && A.pontos.length && !A.samOcupado) { A.pontos.pop(); acRecorteRodar(); } },
  acSamRec() { const A = T.ac; if (!A.samOcupado) { A.pontos = []; A.mascara = null; A.modoPonto = 1; desenhar(); } },
  acSamOk() { if (!T.ac.samOcupado) acRecorteConcluir(true); },
  acSamPular() { acRecorteConcluir(false); },
  acAlt(d) { AC.acPick(d); },
  acOk() { Object.assign(T.ac, { st: "detalhe", nome: eqNome(T.ac.sel) }); desenhar(true); },
  acCorr() {
    const A = T.ac;
    if (A.st === "analise") {
      T.ac = { ...A, st: "corrigir", manual: true };
      rascunhoLimpar();
    } else A.st = "corrigir";
    desenhar(true);
  },
  acPick(d) { Object.assign(T.ac, { st: "detalhe", sel: d.v, nome: eqNome(d.v), exercicios: null, musculos: null }); desenhar(true); },
  acLivre() { const n = (T.ac.livre || "").trim(); if (!n) { T.ac.livreErr = true; desenhar(); const i = $("#aclivre"); if (i) i.focus(); dizer("Digite o nome do equipamento."); return; }
    Object.assign(T.ac, { livreErr: false, st: "detalhe", sel: null, nome: n, exercicios: [], musculos: [] }); desenhar(true); },
  acSave() { acadSalvar(); },
  acItem(d) {
    if (acadTemRascunho()) return acadConfirmaSaida(() => AC.acItem(d));
    abrirItemAcademia(d.v); desenhar(true);
  },
  acEdit(d) { const x = ACAD.list.find(i => i.id === d.v); if (!x) return;
    T.ac = { st: "detalhe", editId: x.id, sel: x.idEquipamento, nome: x.nome, obs: x.observacoes, exercicios: x.exercicios, musculos: x.musculos }; desenhar(true); },
  acDel(d) { const x = ACAD.list.find(i => i.id === d.v); if (x) confirmar(`Excluir ${esc(x.nome)}?`, "As fotos também saem deste aparelho. Não dá para desfazer.", "acDelOk", "Excluir", true); T.acDel = d.v; },
  acDelOk() {
    const id = T.acDel;
    fechaE();
    acadDel(id).then(ok => {
      if (S.acItem === id && S.tela === "acad") {
        abrirItemAcademia(null); salvar(); desenhar(true);
      }
      if (ok !== false) toast("Equipamento excluído"); else if (S.tela === "acad") desenhar();
    });
  },
  /* fim de treino e aviso de cobrança */
  fimProx() { const f = S.fimT; if (!f) return; f.i++; if (f.i >= f.ps.length) return AC.fimSai(); T.metaV = false; desenhar(true);
    const st = f.ps[f.i], bate = () => vibrar([20, 60, 30]); clearTimeout(T.metaT);
    if (st !== "meta") { if (st !== "nota") bate(); return; }
    /* na sequência, o celular vibra quando o número vira. Depois da cena, redesenhar a tela não a repete */
    const aqui = () => S.fimT === f && f.ps[f.i] === "meta", { fim } = metaTempo(metaDias().length), ms = calmo.matches ? 0 : fim;
    T.metaT = setTimeout(() => { if (!aqui()) return; bate(); T.metaT = setTimeout(() => { if (aqui()) T.metaV = true; }, 3000); }, ms); },
  fimSai() { const f = S.fimT; S.fimT = null; T.nota = 0; if (f) T.festa = { de: f.antes.nivel }; desenhar(true); },
  fimNota(d) { T.nota = Math.max(1, Math.min(5, +d.v)); desenhar(); },
  fimNotaOk() { if (!T.nota) return; S.notaApp = { v: T.nota, em: DATA_TREINO_ISO }; AC.fimProx(); toast("Obrigado pela nota!"); },
  fimDepois() { S.notaApp = { em: DATA_TREINO_ISO }; AC.fimProx(); },
  cobOk(d) { S.cobVisto = d.v; desenhar(); },
  testeVi() { S.testeVisto = S.testeAte; desenhar(); },
  cobPlano() { AC.ir({ v: "perfil" }); AC.psAbre({ v: "plano" }); },
  nomeAbre() { abrir("Seu nome", `<label class="rot mt" for="nomeT">Nome</label><input id="nomeT" class="campo" data-enter="*" maxlength="40" autocomplete="given-name" autocapitalize="words" value="${esc(S.nome || "")}"><label class="rot" for="sobreT">Sobrenome</label><input id="sobreT" class="campo" data-enter="*" maxlength="40" autocomplete="family-name" autocapitalize="words" value="${esc(S.sobrenome || "")}"><button class="btn" data-a="nomeOk">Salvar</button>${FECHAR}`); },
  nomeOk() { const le = id => String(dlg.querySelector(id)?.value || "").trim().slice(0, 40); S.nome = le("#nomeT"); S.sobrenome = le("#sobreT"); fechaE(); desenhar(); toast(S.nome ? "Nome salvo" : "Nome apagado"); },
  /* questionário */
  abreOk() { S.q.abre = 0; desenhar(true); },
  qOp(d) { vibrar(12); T.qFalta = null; PORQ.toque(); const st = passos()[S.q.i]; S.q[st] = d.v; desenhar(); },
  gravador() { if (!podeGravar() || !S.wk) return; vibrar(12); const abre = !T.gravador; T.gravador = abre ? "pedindo" : null; gravadorAcerta(); if (!abre) desenhar(); },
  qGrava(d) { if (!S.q || passos()[S.q.i] !== "grava") return; vibrar(12); S.q.grava = !!d.v; AC.qNext(); },
  qPersonal(d) { if (!S.q || passos()[S.q.i] !== "personal" || !PERSONAL.some(([k]) => k === d.v)) return; vibrar(12); S.q.personal = d.v; AC.qNext(); },
  qMeta(d) { S.q.semana = null;   // a semana sugerida é refeita com as metas novas
    if (d.k === "g" || d.k === "r") S.q[d.k] = Math.max(0, Math.min(6, S.q[d.k] + +d.v)); else { const v = Math.max(0, Math.min(6, (S.q.x[d.k] || 0) + +d.v)); if (v) S.q.x[d.k] = v; else delete S.q.x[d.k]; } desenhar();
    /* no limite, o botão sai do foco: o foco passa para o botão do outro lado */
    const b = $(`[data-a="qMeta"][data-k="${d.k}"][data-v="${d.v}"]`); if (b?.disabled) $(`[data-a="qMeta"][data-k="${d.k}"][data-v="${-d.v}"]`)?.focus(); },
  qSexo(d) { S.q.sexo = d.v; if (T.qFalta === "qsexo") T.qFalta = null; desenhar(); },
  rolaIr(d) { const el = $("#q" + d.c); if (!S.q || !ROLAS[d.c] || !el) return; rolaMarca(el, +d.i, d.c); rolaVai(el, +d.i); rolaImc(); rolaDia(); gravar(); },
  alvoLimpa() { if (!S.q) return; S.q.alvo = ""; T.qErro = null; rolaAlvo(); rolaImc(); gravar(); $("#qalvo")?.focus?.({ preventScroll: true }); dizer("Sem peso desejado"); },
  qOng(d) { T.qFalta = null; S.q.ong = d.v; vibrar(12); PORQ.toque(); desenhar(); },
  qEditar(d) {
    const q = S.q, anterior = q.i;
    if (!passos().includes(d.v)) return;
    q.voltarResumo = d.v;
    q.i = passos().indexOf(d.v);
    marcarPassoQ(anterior);
    desenhar(true);
  },
  qBack() {
    const q = S.q;
    T.qFalta = null;
    if (BLOQ) BLOQ = false;
    else if (T.entrarConta) T.entrarConta = false;
    else if (q.voltarResumo) {
      delete q.voltarResumo;
      return voltarPassoQ(passoResumo());
    } else if (q.i) return voltarPassoQ(q.i - 1);
    else if (q.modo === "ob") q.abre = 1;
    else if (qMexeu()) return qSaiPergunta();
    else return AC.qSai();
    desenhar(true);
  },
  qSai() { if (S.q?.modo !== "prox") return; if (dlg.open) fechaE(); S.q = null; S.tela = "perfil"; encerrarHistoricoQ(); desenhar(true); },
  qNext() {
    const q = S.q, st = passos()[q.i];
    if (BLOQ) { BLOQ = false; return desenhar(true); }
    if (OPS[st] && !q[st] || q.modo === "ob" && st === "time" && !q.ong) {
      T.qFalta = "qops"; desenhar(); const el = $("#qops");
      $("#qops button")?.focus({ preventScroll: true }); treme(el); dizer("Escolha uma opção"); return;
    }
    if (st === "grava" && typeof q.grava !== "boolean" || st === "personal" && !q.personal) return;
    if (st === "nome") {
      rolasValem(q);
      const d = qDadosLer(q), menor = !d.erro && anosDe(d.nasc) < 18;
      /* Continuar leva ao próximo campo em branco; quem é menor para antes, sem informar o resto */
      T.qFalta = menor ? null : qEmBranco(q) || null; T.qErro = T.qFalta ? null : d.erro || null;
      const vai = T.qFalta || T.qErro?.[0];
      if (vai) { desenhar(); const el = $("#" + vai), alvo = vai === "qsexo" ? $("#qsexo button") : el;
        alvo?.focus({ preventScroll: true }); el?.scrollIntoView?.({ block: "center" }); treme(el); if (T.qFalta) dizer(`Falta: ${Q_NOMES[vai]}`); else if (vai === "qalvo") dizer(alvoAviso(q).tx); return; }
      if (menor) { BLOQ = true; S.q = Object.assign(novoQ("ob"), { i: q.i, abre: 0, obj: q.obj }); S.contaIniciada = false; desenhar(true); try { localStorage.removeItem(KEY); } catch (e) {} return; }
      S.contaIniciada = true;   // daqui em diante o plano pode ser guardado
    }
    if (q.i >= passos().length - 1) { concluirQ(); encerrarHistoricoQ(); return desenhar(true); }
    const anterior = q.i;
    if (q.voltarResumo && st === (q.voltarResumo === true ? "time" : q.voltarResumo)) {
      delete q.voltarResumo;
      return voltarPassoQ(passoResumo());
    }
    q.i++;
    marcarPassoQ(anterior);
    limparAviso();
    desenhar(true);
  },
  /* demonstração */
  duo() {
    const destino = new URLSearchParams(qs);
    if (destino.has("lado")) destino.delete("lado"); else destino.set("lado", "");
    location.search = destino.toString();
  },
  contaModo(d) {
    if (S.ob || modoDemo || S.q?.modo !== "ob") return;
    T.entrarConta = d.v === "entrar"; desenhar(true);
  },
  contaMetodo(d) {
    if ((!precisaConta() && !S.ob) || !Object.hasOwn(CONTA_METODOS, d.v) || !contaMetodoVale(d.v)) return;
    if (d.v === "email" && contasUrl() && !modoDemo) return AC.contaEmail();
    const entrar = !!T.entrarConta, acao = S.ob ? "" : entrar ? ["reiniciar", "Abrir conta de exemplo"] : ["contaLocal", "Salvar só neste aparelho"];
    abrir(`${entrar ? "Entrar com" : "Criar conta com"} ${CONTA_METODOS[d.v].nome}`, `<p class="mt2">Este método ainda não está conectado ao Pote. Nenhum dado de acesso é pedido aqui.</p>${acao ? `<button class="btn mt2" data-a="${acao[0]}">${acao[1]}</button>` : ""}<div class="mt2">${FECHAR}</div>`);
  },
  /* e-mail primeiro, depois um campo só para os 6 números: o celular oferece o código que chegou */
  contaEmail() {
    abrir("Seu e-mail", `<p class="p2 mt">Mandamos um código. Sem senha.</p><label class="rot mt2" for="conta-em">E-mail</label><input id="conta-em" class="campo" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254" value="${esc(T.contaEm || "")}" data-enter="contaManda"><p id="conta-er" class="erro" role="alert" hidden></p><button class="btn mt2" data-a="contaManda">Enviar código</button>${FECHAR}`);
    $("#conta-em", dlg)?.focus();
  },
  async contaManda(d, e, b) {
    if (T.contaVai) return;
    const em = String($("#conta-em", dlg)?.value ?? T.contaEm ?? "").trim(), er = contaErroNaTela;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return er(CONTA_ERRO.email);
    T.contaEm = em; T.contaVai = true; er("");
    try { const r = await botaoAnda(b, "Enviando", () => contaPede("codigo", { email: em })); T.contaDe = Date.now() + r.espera * 1000; if (dlg.open) { AC.contaCodigo(); toast("Código enviado"); } }
    catch (e) { er(contaErroTx(e)); } finally { T.contaVai = false; }
  },
  contaCodigo() {
    abrir("Digite o código", `<p class="p2 mt">Enviado para <b>${esc(T.contaEm)}</b>. Vale por 10 minutos.</p><label class="rot mt2" for="conta-cod">Código de 6 números</label><input id="conta-cod" class="campo codigo6" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="12" data-f="contaCod" data-enter="contaEntra"><p id="conta-er" class="erro" role="alert" hidden></p><button class="btn mt2" data-a="contaEntra">Entrar</button><button class="btn b2" data-a="contaOutro">Enviar outro código</button><button class="lk" data-a="contaEmail">Trocar e-mail</button>`);
    $("#conta-cod", dlg)?.focus();
  },
  contaOutro(d, e, b) { const s = Math.ceil(((T.contaDe || 0) - Date.now()) / 1000); if (s > 0) return contaErroNaTela(`Espere ${s} ${s === 1 ? "segundo" : "segundos"} para pedir outro.`); return AC.contaManda(d, e, b); },
  async contaEntra(d, ev, b) {
    if (T.contaVai) return;
    const codigo = String($("#conta-cod", dlg)?.value || "").replace(/\D/g, "");
    /* o código errado já esvaziou o campo: tocar em Entrar de novo não troca o aviso certo por este */
    if (!codigo && $("#conta-er", dlg)?.textContent) return $("#conta-cod", dlg)?.focus();
    if (codigo.length !== 6) return contaErroNaTela("O código tem 6 números.");
    T.contaVai = true; contaErroNaTela("");
    try {
      const r = await botaoAnda(b, "Entrando", () => contaPede("entrar", { email: T.contaEm, codigo }));
      contaPoe({ email: r.email, sessao: r.sessao }); T.contaEm = null; fechaE();
      if (contaPasso()) { AC.qNext(); toast("Conta criada"); }
      else if (T.entrarConta && !S.ob) abrir("Você entrou", `<p class="mt">Seus treinos ficam na sua cópia. Para trazê-los, use o código de recuperação ou o arquivo.</p>${copiaRecupera()}<button class="btn b2" data-a="contaDoZero">Começar um plano novo</button>`);
      else { desenhar(); toast("Você entrou"); }
    } catch (e) { contaErroNaTela(contaErroTx(e)); if (e.cod === "codigo") { const c = $("#conta-cod", dlg); if (c) { c.value = ""; c.focus(); } } }
    finally { T.contaVai = false; }
  },
  contaDoZero() { fechaE(); T.entrarConta = false; desenhar(true); },
  contaSai() { confirmar("Sair da conta?", "Seus treinos continuam neste aparelho.", "contaSaiOk", "Sair"); },
  async contaSaiOk() { fechaE(); const c = contaLe(); contaPoe(null); desenhar(); toast("Você saiu"); if (c) try { await contaPede("sair", { sessao: c.sessao }); } catch (e) {} },
  contaLocal() {
    if (!contaPasso()) return;
    fechaE(); AC.qNext();
  },
  reiniciar() { abrirModoDemo("exemplo"); },
  contaNova() { abrirModoDemo("cadastro"); },
  sairDemo() { abrirModoDemo(""); },
  simAbre() { abrirModoDemo("anos"); },
  simZera() { if (simAnos) confirmar("Recomeçar os dados simulados?", "O que você mudou nesta simulação será apagado. Sua conta de verdade não muda.", "simZeraOk", "Recomeçar", true); },
  simZeraOk() { if (!simAnos) return; localStorage.removeItem(KEY); fechaE(); ler(); salvar(); desenhar(true); dizer("Dados simulados de novo"); }
};
