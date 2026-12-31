/* ---------- academia ---------- */
function academia(k) {
  const F = FICHAS[k], da = descansoAviso();
  if (!S.wk) return treinosAba(k);
  if (S.wk.aula) return aulaTela();
  const EXS = XS(), N_SER = nSer(), T_MIN = tMin();
  const fz = feitas(), fm = faltaSer(), tudo = fz === N_SER && !fm, falta = Math.ceil((T_MIN - tempoWk()) / 60), f = fz / N_SER, f0 = T.miniF ?? f; T.miniF = f;
  const extra = feitoHoje(k) || !vale(k), inclui = incluiHojeBt(k);
  const vol = volumeWk();
  return `<div class="topo"><div class="linha"><h1 tabindex="-1">${esc(S.wk.nome || F.nome)}</h1>
    <div class="acoes">${!extra && !emTeste() && proxValor() > 0 ? anilhaMini(f0, f, !!T.flash) : ""}<button class="btn fz${tudo ? "" : " b2"}" data-a="finalizar">Finalizar</button></div></div>
    <div class="stats"><div><small>Duração</small><b class="rel" id="rel">${mmss(tempoWk())}</b></div>${EXS.every(x => x.so) ? "" : `<div><small>Volume</small><b>${vol.toLocaleString("pt-BR")} kg</b></div>`}<div><small>Séries</small><b>${fz}/${N_SER}</b></div></div><p class="s p2 tmin">${extra ? EXTRA_CURTA : fm ? `Para contar: pelo menos ${SER_MIN} séries e ${Math.ceil(T_MIN / 60)} min de treino. ${fm === 1 ? "Falta adicionar 1 série" : `Faltam ${fm} séries`}.` : `Para contar: ${N_SER === 1 ? "a série" : `todas as ${N_SER} séries`} e ${Math.ceil(T_MIN / 60)} min de treino.`}</p></div>${inclui}${gravaBt("comeco")}
    ${EXS.map(exercicio).join("")}
    <button class="btn b2 mt" data-a="exAdd">${I.mais}Adicionar exercício</button>${gravaBt("fim")}
    ${tudo ? `<div class="pronto" role="status"><p class="est co">${I.certo}${N_SER === 1 ? "A série foi registrada" : `Todas as ${N_SER} séries registradas`}</p><p class="s p2 mt">${falta > 0 ? `Para ${extra ? "o treino ficar completo" : "contar na semana"}, o treino precisa de mais ${falta} min. Dá para corrigir séries enquanto isso.` : extra ? "Pode finalizar. O treino extra entra no histórico, e a meta e o pote ficam iguais." : emTeste() || proxValor() === 0 || metaDaAtivCumprida(k) ? `Pode finalizar. ${impactoDoTreino(emTeste(), emTeste() ? 0 : proxValor(), ongDoTreino(S.wk), metaDaAtivCumprida(k))}` : "Pode finalizar. O valor é separado para a ONG na hora."}</p><button class="btn ${falta > 0 ? "b2" : ""}" data-a="finalizar">${falta > 0 ? "Ver o que falta" : "Finalizar treino"}</button></div>` : ""}
    <button class="lk" style="color:var(--erro);margin-top:13px" data-a="descartar">Descartar treino</button>${T.gravador === "aberta" ? '<div class="vagagrava" aria-hidden="true"></div>' : ""}
    ${LOJA ? "" : `<details ${V.dm ? "open" : ""}><summary>Ferramentas da demonstração</summary><p class="s p2" style="margin-bottom:8px">O treino conta com todas as séries feitas e pelo menos ${Math.ceil(T_MIN / 60)} min.</p>
    <div class="ctl"><button data-a="dmTempo">Avançar 5 min</button><button data-a="dmSer">Preencher séries</button></div></details>`}`;
}
/* abre a câmera do treino, que é do app. Quem disse no cadastro que grava vê o botão no começo; os outros, no fim */
const gravaBt = no => podeGravar() && no === (S.grava ? "comeco" : "fim") ? `<button class="btn b2 mt" data-a="gravador">${IC_FILMA}${T.gravador === "aberta" ? "Fechar câmera" : "Gravar treino"}</button>` : "";
const IC_FILMA = ic('<rect x="3" y="6.5" width="12" height="11" rx="2.5"/><path d="M15 10.8l6-3.3v9l-6-3.3z"/>');
/* aula guiada: conta pelo tempo, como a dança */
const aulaFalta = () => { const f = Math.ceil((AULA_MIN - tempoWk()) / 60); return f > 0 ? `Faltam ${f} min para ${feitoHoje("funcional") || !vale("funcional") ? "o treino extra ficar completo" : "contar"}.` : feitoHoje("funcional") || !vale("funcional") ? "Pode finalizar. O treino extra não muda a meta nem o pote." : "Já conta. Finalize quando a aula acabar."; };
function aulaTela() {
  return `<div class="topo"><div class="linha"><h1 tabindex="-1">${esc(S.wk.nome)}</h1><div class="acoes"><button class="btn fz" data-a="finalizar">Finalizar</button></div></div>
    <div class="stats"><div><small>Duração</small><b class="rel" id="rel">${mmss(tempoWk())}</b></div><div><small>Para contar</small><b>${AULA_MIN / 60} min</b></div></div></div>
    ${foraHtml("funcional")}<p class="mt">Siga a aula do professor. O cronômetro corre sozinho e a aula conta a partir de ${AULA_MIN / 60} min.</p>
    <p class="s p2 mt" role="status" id="aula-st">${aulaFalta()}</p>${gravaBt("comeco")}${gravaBt("fim")}
    <button class="lk" style="color:var(--erro);margin-top:13px" data-a="descartar">Descartar aula</button>${T.gravador === "aberta" ? '<div class="vagagrava" aria-hidden="true"></div>' : ""}
    ${LOJA ? "" : `<details ${V.dm ? "open" : ""}><summary>Ferramentas da demonstração</summary><div class="ctl"><button data-a="dmTempo">Avançar 5 min</button></div></details>`}`;
}
const descTx = d => `${Math.floor(d / 60) ? Math.floor(d / 60) + " min" : ""}${d % 60 ? ` ${d % 60} s` : ""}`.trim();
function exercicio(x, e) {
  const ss = S.wk.ser[e], fl = T.flash, ea = S.wk.erAt, er = ea && ea[0] === e ? S.wk.er : "";
  const mv = movDe(fichaK(), x), rec = recordeNoTreino(x, e), recJ = rec ? ss.findIndex(q => q.tp !== "a" && serieFeita(x, q) && (m => m[0] === rec.s[0] && m[1] === rec.s[1])(numerosDaSerie(x, q))) : -1, g = grupoDe(x);
  const sobe = cargaSugerida(x, e);
  return `<section class="hv" aria-label="${esc(x.nome)}"><div class="hvh"><div class="hvt"><h2>${esc(mv.nome)}</h2>${mv.f ? `<button class="vtroca" data-a="exVar" data-e="${e}" aria-label="Trocar a variação: ${esc(mv.varia)}"><span>${esc(mv.varia)}</span>${I.desce}</button>` : g ? `<p class="s p2">${esc(g)}</p>` : ""}</div><span class="hvb"><button data-a="demo" data-e="${e}" aria-label="Vídeo: como fazer ${esc(x.nome)}">${I.play}</button><button data-a="exMenu" data-e="${e}" aria-label="Opções de ${esc(x.nome)}">${IC_MAIS3}</button></span></div>${avisoPerigo(x.id)}
    <div class="chips">${x.desc ? `<button class="chip" data-a="exDesc" data-e="${e}" aria-label="Descanso de ${descTx(x.desc)}. Mudar"><span>${I.relogio}${descTx(x.desc)}</span></button>` : ""}${x.plano?.bi && XS()[e + 1] ? `<p class="chip bi"><span>${IC_ELO}Bi-set com ${esc(XS()[e + 1].nome)}</span></p>` : ""}${sobe ? `<button class="chip sobe" data-a="cargaSobe" data-e="${e}"><span>${sobe.assist ? I.desce : I.sobe}${sobe.tx}</span></button>` : ""}</div>${sobe ? `<p class="s p2 motivo">${sobe.porque}</p>` : ""}
    ${x.plano && x.plano.nota ? `<button class="exnota" data-a="exNota" data-e="${e}" aria-label="Nota de ${esc(x.nome)}: ${esc(x.plano.nota)}. Editar">${I.nota}<span>${esc(x.plano.nota)}</span></button>` : ""}
    <div class="tr th" aria-hidden="true"><span>Série</span><span class="thu">Último<br>${x.so ? (x.min ? "min" : x.tempo ? "seg" : "reps") : "kg"}</span><span class="thu">${x.so ? "" : "Kg<br>atual"}</span><span>${x.min ? "Min" : x.tempo ? "Seg" : "Reps"}</span><span></span></div>
    ${ss.map((q, j) => { const a = q.tp === "a" ? null : antL(x)?.[serNum(ss, j) - 1], ok = serieFeita(x, q), bad = ea && ea[0] === e && ea[1] === j;
      return `<div class="tr${ok ? " ok" : ""}${fl && fl.e === e && fl.i === j ? " pop" : ""}"><button class="n" data-a="serTipo" data-e="${e}" data-i="${j}" aria-label="Série ${j + 1}, ${TIPOS_SER[q.tp || ""][1].toLowerCase()}${q.rpe ? `, esforço RPE ${q.rpe}` : ""}. Trocar o tipo"><span class="sertp${q.tp ? " t" + q.tp : ""}">${j + 1}: ${TIPOS_SER[q.tp || ""][1]}</span></button><span class="ult" aria-label="Última vez: ${a ? (x.so ? a[1] : kgf(a[0]) + " kg") : "sem registro"}">${a ? (x.so ? a[1] : kgf(a[0])) : "·"}</span>
        ${x.so ? `<span class="an" aria-hidden="true"></span>` : `<input id="k${e}-${j}" data-e="${e}" data-i="${j}" data-k="kg" inputmode="decimal" autocomplete="off" aria-label="Carga em kg da série ${j + 1}, ${esc(x.nome)}${a ? `. Última vez: ${kgf(a[0])}` : ""}" value="${esc(q.kg)}"${a ? ` placeholder="${kgf(a[0])}"` : ""}${bad && [].concat(S.wk.erK).includes("kg") ? ' aria-invalid="true" aria-describedby="sererr"' : ""}>`}
        <input id="r${e}-${j}" data-e="${e}" data-i="${j}" data-k="reps" inputmode="numeric" autocomplete="off" aria-label="${x.min ? "Minutos" : x.tempo ? "Segundos" : "Repetições"} da série ${j + 1}, ${esc(x.nome)}" value="${esc(q.reps)}"${(p => p && x.plano.faixa && p.r2 ? ` placeholder="${esc(p.r)}-${esc(p.r2)}"` : a ? ` placeholder="${a[1]}"` : "")(x.plano && x.plano.ser[j])}${bad && [].concat(S.wk.erK).includes("reps") ? ' aria-invalid="true" aria-describedby="sererr"' : ""}>
        <button class="ck" data-a="${ok ? "desmarcar" : "registrar"}" data-e="${e}" data-i="${j}" aria-pressed="${ok}" aria-label="Série ${j + 1} de ${esc(x.nome)} feita"><i>${I.check}</i></button></div>${bad && er ? `<p class="erro" id="sererr" role="alert">${er}</p>` : ""}${q.tp === "d" && q.dr && !x.so ? q.dr.map((r, n) => `<div class="tr qd${ok ? " ok" : ""}"><span class="qdl">↳ ${n + 1}ª queda</span><span aria-hidden="true"></span><input data-e="${e}" data-i="${j}" data-q="${n}" data-k="dkg" inputmode="decimal" autocomplete="off" aria-label="Carga em kg da ${n + 1}ª queda da série ${j + 1}, ${esc(x.nome)}" value="${esc(r.kg)}" placeholder="${quedaSug(q, n)}"><input data-e="${e}" data-i="${j}" data-q="${n}" data-k="dreps" inputmode="numeric" autocomplete="off" aria-label="Repetições da ${n + 1}ª queda da série ${j + 1}, ${esc(x.nome)}" value="${esc(r.reps)}" placeholder="${esc(q.reps)}"><button class="ib qx" data-a="quedaRem" data-e="${e}" data-i="${j}" data-q="${n}" aria-label="Tirar a ${n + 1}ª queda">${I.tirar}</button></div>`).join("") + (q.dr.length < 5 ? `<button class="qmais" data-a="quedaMais" data-e="${e}" data-i="${j}">${I.mais}Mais uma queda</button>` : "") : ""}${j === recJ ? `<p class="exrec"><span>${IC_TROFEU}Recorde · ${listaE(rec.tipos)}</span></p>` : ""}`; }).join("")}
    ${x.tempo && prox(e) >= 0 ? `<button class="radd" data-a="cronoAbre" data-e="${e}">${I.relogio}Cronômetro da série ${Math.max(1, prox(e) + 1)}</button>` : ""}
    <button class="radd" data-a="serMais" data-e="${e}">${I.mais}Adicionar série</button></section>`;
}
/* ---------- treino no estilo dos apps de musculação: tipos de série, recorde na hora, editar a lista durante o treino ---------- */
const TIPOS_SER = { "": ["N", "Normal", "Conta em tudo"], a: ["A", "Aquecimento", "Sem recorde"], f: ["F", "Até a falha", "Sem sobrar"], d: ["D", "Drop set", "Baixa a carga"] };
/* bi-set: a marca fica no primeiro dos dois. Trocar os dois de lugar mantém o par; levar um para longe desfaz. Devolve se desfez */
function trocaLugar(l, e, o) {
  const a = Math.min(e, o), b = a + 1, dentro = !!l[a].bi, fim = !!l[b].bi, antes = !!l[a - 1]?.bi;
  [l[a], l[b]] = [l[b], l[a]]; delete l[a].bi; delete l[b].bi;
  if (dentro) { l[a].bi = true; if (fim) l[b].bi = true; return false; }
  if (antes) delete l[a - 1].bi;
  return antes || fim;
}
function tiraDoLugar(l, e) { const [x] = l.splice(e, 1); if (l[e - 1]?.bi && !(x.bi && l[e])) delete l[e - 1].bi; return x; }
const GRUPO_C = {};
function grupoDe(x) { const k = fichaK(); let m = GRUPO_C[k]; if (!m || !(x.id in m)) m = GRUPO_C[k] = Object.fromEntries(exsDaAtiv(k).map(o => [o.id, o.grupo || ""])); return m[x.id] || ""; }
/* só o que leva anilha: barra, Smith e as máquinas carregadas à mão */
const EQ_ANILHA = new Set(["ba", "ez", "hx", "sm", "lm"]);
const usaAnilha = x => { const b = exBase(x.id); return !x.so && (!b || EQ_ANILHA.has(b.equip) || /leg press|hack|barra t\b/.test(norm(b.nome))); };
const barraDe = x => { const b = exBase(x.id); return !b || ["ba", "hx", "sm"].includes(b.equip) ? 20 : b.equip === "ez" ? 10 : 0; };
const IC_FOGO = ic('<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.5-5.3 3.8-8.3.6 1.8 1.6 2.9 2.7 3.4.4-2.6 1.6-4.8 3.5-6.4-.1 3 2.5 5 3 8.2.5 4.3-2.4 9.3-6.5 9.3z"/>');
const IC_ANILHA = ic('<path d="M2.5 12h2M19.5 12h2M9 12h6"/><rect x="4.5" y="6" width="2.5" height="12" rx="1"/><rect x="7" y="8" width="2" height="8" rx=".8"/><rect x="17" y="6" width="2.5" height="12" rx="1"/><rect x="15" y="8" width="2" height="8" rx=".8"/>');
const IC_LIXO = ic('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>');
const serNum = (ss, j) => ss.slice(0, j + 1).filter(q => !q.tp || q.tp !== "a").length;
const IC_MAIS3 = ic('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>', 2.4);
const IC_ELO = ic('<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>');
const IC_LAPIS = ic('<path d="M4 20h4L19 9l-4-4L4 16z"/>');
const IC_NOME = ic('<path d="M5 8V5h14v3M12 5v14M9 19h6"/>');   /* Renomear: letra, para não repetir o lápis de Editar */
const IC_COPIA = ic('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>');
const IC_TROFEU = ic('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6"/>');
/* melhor série, comparando carga e depois repetições (ou só repetições, ou tempo) */
const melhorSer = (x, l) => l.reduce((m, a) => !m || (x.so ? a[1] > m[1] : (assistido(x.id) ? a[0] < m[0] : a[0] > m[0]) || (a[0] === m[0] && a[1] > m[1])) ? a : m, null);
/* recorde batido neste treino: a melhor série de hoje, sem aquecimento, passa a melhor de antes */
/* recordes batidos neste treino, sem aquecimento: carga, 1RM estimado e volume da série (ou repetições, ou tempo) */
function recordeNoTreino(x, e) {
  const H = histDe(x).map(p => [p[2], p[3]]);
  if (!H.length) return null;
  const T0 = S.wk.ser[e].filter(q => q.tp !== "a" && serieFeita(x, q)).map(q => numerosDaSerie(x, q));
  if (!T0.length) return null;
  const maior = (l, f) => l.reduce((m, a) => !m || f(a) > f(m) ? a : m, null), tipos = [];
  let s = null;
  if (x.so) { const h = maior(T0, a => a[1]); if (h[1] > maior(H, a => a[1])[1]) { s = h; tipos.push(x.tempo ? "tempo" : "repetições"); } }
  else {
    const hb = melhorSer(x, T0), ab = melhorSer(x, H);
    if (melhorSer(x, [ab, hb]) === hb && (hb[0] !== ab[0] || hb[1] !== ab[1])) { s = hb; tipos.push(assistido(x.id) ? "menos ajuda" : "carga"); }
    const ultima = (antDe(x) || []).filter(Boolean);
    if (!assistido(x.id)) for (const [nome, f, i] of [["1RM", a => rm1(a[0], a[1]), 6], ["volume da série", a => a[0] * a[1], 5]]) {
      const h = maior(T0, f), antes = Math.max(...H.concat(ultima).map(f), ...histDe(x).map(p => p[i] || 0)); if (f(h) > antes + 1e-9) { s ||= h; tipos.push(nome); }
    }
  }
  return s ? { s, tipos } : null;
}
const wkIt = e => (S.wk.lista[e] = itNorm(fichaK(), S.wk.lista[e]));
/* desfazer no treino aberto: volta a lista e as séries como estavam, se nada mudou depois */
const wkFoto = () => JSON.stringify([S.wk.lista, S.wk.ser, !!S.wk.mudou]);
function wkDesfazer(foto, tx) {
  const ini = S.wk.ini, depois = wkFoto();
  toastDesf(tx, () => {
    if (S.wk?.ini !== ini || wkFoto() !== depois) return false;
    [S.wk.lista, S.wk.ser, S.wk.mudou] = JSON.parse(foto); S.wk.ab = 0; S.wk.at = -1;
  });
}
const DESCANSOS = [30, 45, 60, 90, 120, 150, 180];
/* máquina ocupada: ao trocar, primeiro o que treina o mesmo músculo. Em cima, as máquinas da Minha academia; depois peso livre */
const TROCA_N = 8;
function exMesmoMusculo(c) {
  const p = T.exPick, x = p?.modo === "troca" && exBase(S.wk.lista[p.e]?.id);
  if (!x) return [];
  const minha = fichaK() === "academia" ? exsMinhaAcad() : new Set(), sec = x.secundarios || [];
  const nota = b => (minha.has(exCanon(b.id)) ? 8 : LIVRE_EQ.has(b.equip) ? 4 : 0) + (b.registro === x.registro ? 2 : 0) + (b.nivel === (S.exp === "exp" ? "Intermediário" : "Iniciante") ? 1 : 0) + (b.secundarios || []).filter(g => sec.includes(g)).length * .4;
  return c.map((o, i) => ({ o, i, b: exBase(o.id) })).filter(({ b }) => podeRecomendar(fichaK(), b, x) && b.grupo === x.grupo && !REC_FORA.test(norm(b.nome)))
    .map(q => ({ ...q, n: nota(q.b), minha: minha.has(exCanon(q.b.id)) })).sort((a, b) => b.n - a.n || a.i - b.i)
    .filter((q, i, l) => { const f = famDe(q.o.id)?.f; return !f || l.findIndex(z => famDe(z.o.id)?.f === f) === i; }).slice(0, TROCA_N);
}
/* exercício que não está na base: a pessoa cria e diz como ele é anotado */
const REG_EX = [["carga", "Carga e reps"], ["reps", "Só reps"], ["tempo", "Tempo"]];
/* muda o jeito de anotar, também nos treinos que usam o exercício; o que já tem registro não muda */
function exPropPoeReg(k, p, reg) {
  if ((p.reg || "reps") === reg || exPropTravado(k, p.id)) return;
  p.reg = reg;
  (S.treinos || []).filter(t => t.pk === k).forEach(t => { t.l = t.l.map(it => it.id === p.id ? { ...itPadrao(exPor(k, p.id)), desc: it.desc, nota: it.nota || "", ...(it.bi ? { bi: true } : {}) } : it); });
}
function exPropCria(k, nome, reg) {
  S.exProp = S.exProp || {}; const l = S.exProp[k] = S.exProp[k] || [];
  let p = l.find(x => norm(x.nome) === norm(nome));
  if (!p) l.push(p = { id: "u-" + Date.now(), nome, reg }); else if (p.fora) { delete p.fora; exPropPoeReg(k, p, reg); }
  return p;
}
const criarExHtml = (nome, acao) => `<div class="excriar mt2"><p class="s p2">Criar “${esc(nome.slice(0, 40))}”, anotado por:</p><div class="esc">${REG_EX.map(([r, l]) => `<button data-a="${acao}" data-v="${r}">${l}</button>`).join("")}</div></div>`;
function exPickLista(q) {
  const k = fichaK(), usados = new Set(S.wk.lista.map(it => it.id)), t = norm(String(q || "").trim());
  const todos = exsDaAtiv(k), achou = todos.filter(passaFiltro).filter(buscaEx(q)), c = achou.filter(x => !usados.has(x.id));
  const troca = T.exPick?.modo === "troca", bt = (r, nota) => movLinha(k, r, "exPick", { troca, nota });
  const mesmo = t || temFiltroEx() ? [] : exMesmoMusculo(c), ja = new Set(mesmo.map(m => famDe(m.o.id)?.f || m.o.id)), resto = movLinhas(k, c, q, usados).filter(r => !ja.has(r.f || r.id)), v = resto.slice(0, listaN("ex", q, 25));
  const nomeQ = String(q || "").trim(), igual = nomeQ && exsDaAtiv(k).some(x => norm(x.nome) === t);
  const criar = nomeQ && !igual ? criarExHtml(nomeQ, "exCriar") : "";
  const topo = mesmo.length ? `<h3 class="pkh">Mesmo músculo: ${esc(mesmo[0].b.grupoNome.toLowerCase())}</h3>${mesmo.map(m => bt({ e: m.o, id: m.o.id, f: famDe(m.o.id)?.f }, m.minha ? "na sua academia" : "")).join("")}${v.length ? '<h3 class="pkh">Outros exercícios</h3>' : ""}` : "";
  return filtroEx(todos) + criar + topo + (v.length ? v.map(r => bt(r)).join("")
    + listaMais("ex", v.length, resto.length)
    : topo ? "" : `<p class="p2 mt2">${achou.length ? achou.length === 1 ? "Esse exercício já está no treino." : "Os resultados dessa busca já estão no treino." : t ? "Nenhum exercício com esse nome." : "Nenhum exercício com esses filtros."}</p>`);
}
/* quem já anotou o exercício não troca o jeito de anotar: misturaria quilos com segundos na evolução */
const exPropTravado = (k, id) => !!(cargasSalvas()[id]?.length || S.ultimasSeries?.[id] || S.wk && fichaK() === k && S.wk.lista.some(it => it.id === id));
function exPropTela() {
  const e = T.exProp, trava = exPropTravado(e.k, e.id), n = (S.treinos || []).filter(t => t.pk === e.k && t.l.some(it => it.id === e.id)).length;
  abrir("Seu exercício", `<label class="rot mt" for="exp-nome">Nome</label><input id="exp-nome" class="campo" maxlength="40" autocomplete="off" data-enter="exPropSalva" value="${esc(e.nome)}"><p id="exp-er" class="erro" role="alert" hidden></p>
    <h3 class="mt2">Anotado por</h3><div class="esc" role="group" aria-label="Anotado por">${REG_EX.map(([r, l]) => `<button data-a="exPropReg" data-v="${r}" aria-pressed="${r === e.reg}"${trava ? " disabled" : ""}>${l}</button>`).join("")}</div>
    ${trava ? '<p class="s p2 mt">Já tem registro: o jeito de anotar não muda.</p>' : ""}
    <button class="btn mt2" data-a="exPropSalva">Salvar</button><button class="btn er" data-a="exPropTira">Tirar da lista</button>
    ${n ? `<p class="s p2 mt">Está em ${n} ${n === 1 ? "treino" : "treinos"}, e continua ${n === 1 ? "nele" : "neles"}.</p>` : ""}${FECHAR}`);
}
function exPropVolta() {
  const v = T.exProp?.volta; T.exProp = null;
  if (v && S.wk) { T.exPick = v; return exPickAbre(v.modo, v.e, v.q); }
  fechaE(); desenhar();
}
const RPES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
/* aquecimento a partir da carga de trabalho: 50% × 10, 70% × 5, 85% × 3 */
const AQUECE = [[.5, 10], [.7, 5], [.85, 3]];
const ANILHAS = [25, 20, 15, 10, 5, 2.5, 1.25];
function anilhasTx(kg, barra) {
  if (!(kg > 0)) return '<p class="s p2">Digite a carga total para ver as anilhas.</p>';
  const lado = (kg - barra) / 2;
  if (lado < 0) return `<p class="s p2">A carga é menor que a barra (${barra} kg).</p>`;
  let resto = lado; const usa = [];
  for (const a of ANILHAS) { const n = Math.floor((resto + 1e-9) / a); if (n) { usa.push([n, a]); resto -= n * a; } }
  return `<p><b>Em cada lado:</b> ${usa.length ? usa.map(([n, a]) => `${n} × ${kgf(a)} kg`).join(", ") : "nenhuma anilha"}</p>
    ${resto > 0.01 ? `<p class="s p2 mt">Sobram ${kgf(Math.round(resto * 2 * 100) / 100)} kg que não fecham com anilhas comuns.</p>` : `<p class="s p2 mt">${kgf(kg)} kg = barra de ${barra} kg + ${kgf(lado)} kg em cada lado.</p>`}`;
}
const AVISO_TROCA = '<p class="nota mt">As séries feitas neste exercício saem do treino.</p>';
/* escolher a variação sem sair do treino */
function exVarAbre() {
  const p = T.exPick, k = fichaK(), troca = p.modo === "troca", atual = troca ? S.wk.lista[p.e].id : "", v = varEscolha(k, p.v, atual); if (!v) return;
  const ja = v.s.id === atual ? "Já é a escolhida" : S.wk.lista.some((it, i) => !(troca && i === p.e) && exCanon(it.id) === v.s.id) ? "Já está no treino" : "";
  abrir(esc(v.f.nome), `${troca && S.wk.ser[p.e].some(q => q.ok) ? AVISO_TROCA : ""}${v.html}
    <div class="vrod"><button class="btn" data-a="exPick" data-v="${esc(v.s.id)}" ${ja ? "disabled" : ""}>${ja || (troca ? "Trocar" : `${I.mais}Adicionar`)}</button><button class="btn b2" data-a="vFecha">Voltar</button></div>`);
}
function exPickAbre(modo, e, q = "") {
  if (!q && !T.exPick) T.fMu = T.fEq = "";
  T.exPick = { modo, e, q };
  abrir(modo === "troca" ? `Trocar ${XS()[e].nome}` : "Adicionar exercício", `${modo === "troca" && S.wk.ser[e].some(q => q.ok) ? AVISO_TROCA : ""}
    <div class="calbusca mt">${I.lupa}<input type="search" id="expq" data-f="expick" value="${esc(q)}" placeholder="Pesquise um exercício" aria-label="Pesquisar exercício" autocomplete="off" enterkeyhint="search"></div>
    <div class="ex mt" id="expl">${exPickLista(q)}</div>${FECHAR}`);
}
/* resumo do fim do treino */
const linhaGradeGraf = (x1, x2, y) => `<line class="graf-grade" x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" aria-hidden="true"/>`;
const verticalGradeGraf = (x, y1, y2) => `<line class="graf-grade" x1="${x}" x2="${x}" y1="${y1}" y2="${y2}" aria-hidden="true"/>`;
const marcaEixoGraf = (x, base) => verticalGradeGraf(x, base, base + 5);
/* gráfico simples da evolução de um exercício */
/* gráficos de evolução: os últimos 12 treinos ou tudo. Com mais de 40, "Tudo" junta por mês (ou por semana, se o período for curto) */
const GRAF_N = 12, GRAF_JUNTA = 40;
const dataAno = iso => diaMes(iso) + (iso.slice(0, 4) === DATA_TREINO_ISO.slice(0, 4) ? "" : "\u00a0" + iso.slice(0, 4));
function pontosGraf(h, junta) {
  const um = p => ({ ...p, d: dataAno(p.dia) });
  if (h.length <= GRAF_N || !T.grafTudo) return { pts: h.slice(-GRAF_N).map(um), por: "" };
  if (h.length <= GRAF_JUNTA) return { pts: h.map(um), por: "" };
  const meses = new Set(h.map(p => p.dia.slice(0, 7))).size >= 6, G = new Map();
  h.forEach(p => { const c = meses ? p.dia.slice(0, 7) : domDe(p.dia); G.set(c, (G.get(c) || []).concat(p.v)); });
  return { por: meses ? "mês" : "semana", pts: [...G].map(([c, vs]) => ({ dia: c, v: junta(vs), d: meses ? `${MESES[+c.slice(5) - 1].slice(0, 3)}/${c.slice(2, 4)}` : dataAno(c) })) };
}
const grafAbas = (n, e = "") => n > GRAF_N ? `<div class="abas mt" role="group" aria-label="Período do gráfico">${[["", `Últimos ${GRAF_N}`], ["1", "Tudo"]].map(([v, l]) => `<button data-a="grafTudo" data-v="${v}" data-e="${e}" aria-pressed="${!!v === !!T.grafTudo}">${l}</button>`).join("")}</div>` : "";
function grafEx(h, fmt) {
  const vs = h.map(p => p.v), mn = Math.min(...vs), mx = Math.max(...vs), f = (mx - mn) * .15 || Math.max(1, mx * .1), lo = Math.max(0, mn - f), hi = mx + f;
  const P = h.map((p, i) => [h.length === 1 ? 163 : 24 + i / (h.length - 1) * 278, 120 - (p.v - lo) / (hi - lo) * 96]);
  return `<svg class="gl" viewBox="0 0 326 146" role="img" aria-label="De ${fmt(vs[0])} em ${h[0].d} para ${fmt(vs[vs.length - 1])} em ${h[h.length - 1].d}">
    ${[24, 72, 120].map(y => linhaGradeGraf(24, 302, y)).join("")}
    ${verticalGradeGraf(24, 24, 120)}
    ${[...new Set([P[0][0], P.at(-1)[0]])].map(x => marcaEixoGraf(x, 120)).join("")}
    <polyline points="${P.map(p => p.join()).join(" ")}" fill="none" stroke="var(--dado)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${h.length > GRAF_N ? 2 : 4}" fill="var(--dado)"/>`).join("")}
    <text x="${P[0][0]}" y="142" text-anchor="start">${h[0].d}</text>${h.length > 1 ? `<text x="${P[P.length - 1][0]}" y="142" text-anchor="end">${h[h.length - 1].d}</text>` : ""}</svg>`;
}
const rm1 = (kg, r) => r > 1 ? kg * (1 + r / 30) : kg;
const varAbas = (a, vs, x, mais = "", pre = "") => `<div class="esc rolo mt" role="group" aria-label="Variação">${vs.map(q => `<button data-a="${a}" data-v="${pre}${esc(q.id)}"${mais} aria-pressed="${q.id === x.id}">${esc(varTx(q.id))}</button>`).join("")}</div>`;
function histHtml(x, vs = [x]) {
  const as = assistido(x.id), H = histDe(x), carga = !x.so && !x.tempo && !as, med = as ? [["carga", "Menor ajuda"]] : carga ? [["carga", "Carga máx."], ["rm", "1RM estimado"], ["vol", "Volume"]] : [["carga", x.tempo ? "Maior tempo" : "Mais repetições"]];
  const ok = med.filter(([m]) => m !== "vol" || (temPro() && H.filter(p => p[4] > 0).length > 0)), m = ok.find(q => q[0] === T.hm) ? T.hm : "carga";
  const pts = H.filter(p => m !== "vol" || p[4] > 0).map(p => ({ dia: isoMais("2025-12-31", p[1]), v: m === "rm" ? Math.round(rm1(p[2], p[3]) * 10) / 10 : m === "vol" ? p[4] : x.so ? p[3] : p[2] }));
  const fmt = v => m === "vol" ? `${Math.round(v).toLocaleString("pt-BR")} kg` : x.min ? `${v} min` : x.tempo ? `${v} s` : x.so ? `${v} reps` : `${kgf(v)} kg`;
  const b = melhorSer(x, H.map(p => [p[2], p[3]])), g = pontosGraf(pts, vs => (as ? Math.min : Math.max)(...vs));
  return `${ok.length > 1 ? `<div class="esc mt" role="group" aria-label="Medida do gráfico">${ok.map(([k, l]) => `<button data-a="histM" data-v="${k}" data-e="${T.histE}" aria-pressed="${k === m}">${l}</button>`).join("")}</div>` : ""}
    ${pts.length > 1 ? grafAbas(pts.length, T.histE) + (g.por ? `<p class="s p2 mt">Melhor de cada ${g.por}.</p>` : "") + grafEx(g.pts, fmt) : '<p class="s p2 mt">O gráfico aparece a partir do segundo treino com este exercício.</p>'}
    <div class="stats mt"><div><small>Melhor série</small><b>${val(x, b[0], b[1])}</b></div>${carga ? `<div><small>1RM estimado</small><b>${kgf(Math.round(rm1(b[0], b[1]) * 10) / 10)} kg</b></div>` : ""}</div>
    ${carga ? '<p class="s p2 mt">1RM estimado: a carga que você levantaria uma vez, calculada pela melhor série.</p>' : ""}
    <h3 class="mt2">Treinos</h3>${vs.length > 1 ? tabHistVars(vs) : tabHist(x)}`;
}
const campo = (k, l, v) => `<div class="cp"><label for="c${k}">${l}</label><div class="stp"><button data-a="mm" data-k="${k}" data-v="-1" aria-label="Diminuir ${k === "kg" ? "carga" : "repetições"}">−</button><input id="c${k}" data-k="${k}" inputmode="decimal" autocomplete="off" value="${esc(v)}"><button data-a="mm" data-k="${k}" data-v="1" aria-label="Aumentar ${k === "kg" ? "carga" : "repetições"}">+</button></div></div>`;

