/* o último arquivo: lê o que está guardado, liga os toques e desenha a primeira tela */
ler();
linkGuarda();
window.addEventListener("hashchange", () => { linkGuarda(); if (S.ob && !S.q && !dlg.open) linkAbre(); });
function abrirModoDemo(modo) {
  if (LOJA) return;
  /* no Expo Go, quem troca de modo é o app: vale para as cinco abas */
  if (window.poteNativo?.dev) return avisaApp({ tipo: "demo", modo });
  const destino = new URLSearchParams(qs);
  if (modo) destino.set("demo", modo);
  else { destino.delete("demo"); destino.delete("lado"); }
  location.search = destino.toString();
}
/* respostas de quem tem menos de 18 anos não são gravadas */
/* o que a pessoa está preenchendo (treino avulso, treino rápido, comida descrita) sobrevive a fechar o app */
function rascunhoPoe() {
  const r = {};
  if (T.av && S.tela === "avulso") { avLer(); r.av = T.av; r.dia = T.rgDia; }
  if (T.rap && S.tela === "rapido") r.rap = T.rap;
  if (T.comidaTx) r.comidaTx = T.comidaTx;
  if (Object.keys(r).length) S.rascunhos = r; else delete S.rascunhos;
}
function rascunhoTira() {
  const r = S.rascunhos; if (!r) return;
  if (r.av) { T.av = r.av; T.rgDia = r.dia; }
  if (r.rap) T.rap = r.rap;
  if (r.comidaTx) T.comidaTx = r.comidaTx;
}
let rascT = 0;
const gravar = () => { if (!BLOQ && (S.ob || S.contaIniciada || modoDemo)) { rascunhoPoe(); salvar(); } };   // antes de confirmar os 18 anos, nada fica guardado
let segurou = false, rep = null;
const pararRep = () => { clearTimeout(rep); clearInterval(rep); rep = null; };
/* segurar para confirmar: o botão enche em 1,1 s; soltar antes ou sair com o dedo esvazia */
let segT = null, segV = null;
/* a vibração cresce com o botão: de um toque leve e espaçado (p = 0) a pulsos longos e quase colados (p = 1) */
const segPulso = p => ({ dura: Math.round(10 + 35 * p * p), espera: Math.round(160 - 95 * p) });
function segCresce(ms) {
  const t0 = Date.now(), bate = () => { const p = (Date.now() - t0) / ms; if (p >= 1) return; const { dura, espera } = segPulso(p); vibrar(dura); segV = setTimeout(bate, espera); };
  clearTimeout(segV); bate();
}
const segSolta = () => { clearTimeout(segV); if (segT) vibrar(0); clearTimeout(segT); segT = null; $$(".segura.on").forEach(b => b.classList.remove("on")); };
document.addEventListener("pointerdown", e => { const b = e.target.closest(".segura"); if (!b || e.button > 0) return; const ms = +b.dataset.ms || 1100; segSolta(); b.classList.add("on"); segCresce(ms);
  segT = setTimeout(() => { segSolta(); T.segDica = false; vibrar(90); AC[b.dataset.ok](b.dataset, e, b); gravar(); }, ms); });
document.addEventListener("pointermove", e => { if (!segT) return; const b = $(".segura.on"), r = b?.getBoundingClientRect(); if (!r || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top - 24 || e.clientY > r.bottom + 24) segSolta(); });
["pointerup", "pointercancel"].forEach(t => document.addEventListener(t, segSolta));
document.addEventListener("contextmenu", e => { if (e.target.closest?.(".segura")) e.preventDefault(); });
document.addEventListener("pointerdown", e => { const b = e.target.closest("[data-a=mm]"); if (!b || !S.wk) return; pararRep(); segurou = false;
  rep = setTimeout(() => { rep = setInterval(() => { segurou = true; AC.mmPasso(b.dataset); }, 90); }, 450); });
["pointerup", "pointercancel"].forEach(t => document.addEventListener(t, pararRep));
document.addEventListener("focusin", e => { if (campoDeTexto(e.target)) document.body.classList.add("digitando"); });
/* a barra de abas volta só depois do toque: se voltasse na hora, o botão tocado logo acima dela ficaria coberto */
document.addEventListener("focusout", e => { if (campoDeTexto(e.target)) setTimeout(() => { if (!campoDeTexto(document.activeElement)) document.body.classList.remove("digitando"); }, 250); });
/* o toque redesenha a tela: guarda onde a pílula ou a chave estava e anima a partir dali */
const grupoId = g => (g.getAttribute("aria-label") || "") + "|" + g.className.replace(/ ?indo/, "");
document.addEventListener("click", e => {
  if (calmo.matches || !Element.prototype.animate) return;
  const sw = e.target.closest(".sw"), g = !sw && e.target.closest(".abas>button,.esc>button")?.parentElement;
  if (sw) { const s = sig(sw), v = sw.getAttribute("aria-checked"); requestAnimationFrame(() => { const n = sw.isConnected ? sw : s && $(s); if (!n || n.getAttribute("aria-checked") === v) return; n.classList.remove("foi"); void n.offsetWidth; n.classList.add("foi"); setTimeout(() => n.classList.remove("foi"), 450); }); return; }
  if (!g) return;
  const on = q => [...q.children].filter(b => b.getAttribute("aria-pressed") === "true"), a = on(g); if (a.length !== 1) return;
  const cx = b => [b.offsetLeft, b.offsetTop, b.offsetWidth, b.offsetHeight], de = cx(a[0]), id = grupoId(g), raiz = g.closest("dialog") || $("#tela");
  requestAnimationFrame(() => {
    const n = g.isConnected ? g : [...raiz.querySelectorAll(".abas,.esc")].find(q => grupoId(q) === id), p = n && on(n); if (!n || p.length !== 1) return;
    const para = cx(p[0]); if (de[0] === para[0] && de[1] === para[1]) return;
    n.querySelector(":scope>.desliza")?.remove();
    const i = document.createElement("i"); i.className = "desliza"; i.setAttribute("aria-hidden", "true"); n.appendChild(i); n.classList.add("indo");
    const q = c => ({ transform: `translate(${c[0]}px,${c[1]}px)`, width: c[2] + "px", height: c[3] + "px" });
    const fim = () => { if (i.isConnected) { i.remove(); n.classList.remove("indo"); } }, an = i.animate([q(de), q(para)], { duration: 280, easing: "cubic-bezier(.3,1.25,.5,1)", fill: "both" }); an.onfinish = an.oncancel = fim;
  });
}, true);
window.poteArquivo = ok => { if (!ok) abrir("Não deu para exportar", `<p class="mt">Tente de novo.</p>${FECHAR}`); };
async function exportaDados(pronto) {
    try { const url = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); }), acad = [];
      for (const x of ACAD.list) { const c = {}; const v = y => y instanceof Blob ? url(y) : y; for (const k of Object.keys(x)) c[k] = Array.isArray(x[k]) ? await Promise.all(x[k].map(v)) : await v(x[k]); acad.push(c); }
      const pacote = new Blob([JSON.stringify({ app: LOJA ? "Pote" : "Pote (protótipo)", geradoEm: new Date().toISOString(), ...dadosLegiveis(), minhaAcademia: acad, copiaTecnica: S }, null, 2)], { type: "application/json" });
      await pronto?.();
      if (window.poteNativo) {   // dentro do app não há pasta de downloads: vai pela folha de compartilhar do celular
        const arq = new File([pacote], "pote-meus-dados.json", { type: "application/json" });
        if (!navigator.canShare?.({ files: [arq] })) {   // no Android, a página não compartilha arquivos: quem cria e compartilha é o app
          if (window.poteNativo.arquivo) return avisaApp({ tipo: "arquivo", texto: await pacote.text() }, true);
          return abrir("Não deu para exportar", `<p class="mt">Atualize o app do Pote e tente de novo.</p>${FECHAR}`);
        }
        try { await navigator.share({ files: [arq] }); } catch (e) { if (e.name !== "AbortError") throw e; }
        return;
      }
      const u = URL.createObjectURL(pacote), a = document.createElement("a");
      a.href = u; a.download = "pote-meus-dados.json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000);
      abrir("Dados exportados", `<p class="mt">O arquivo <b>pote-meus-dados.json</b> foi salvo na pasta de downloads do aparelho. Ele traz seus treinos, metas, plano, ONG, semana e dados de saúde com nomes legíveis.</p>${FECHAR}`);
    } catch (e) { abrir("Não deu para exportar", `<p class="mt">Tente de novo.</p>${FECHAR}`); }
}
/* botão que vira a barra de progresso do que ele mesmo começou */
async function botaoAnda(b, txt, faz) {
  if (!b?.classList || !b.isConnected || typeof b.animate !== "function") return faz();
  if (b.classList.contains("anda")) return;
  const antes = b.innerHTML; b.classList.add("anda"); b.setAttribute("aria-busy", "true"); b.innerHTML = `<i aria-hidden="true"></i><span>${txt}</span>`; dizer(txt);
  const ini = Date.now(); let ok = true;
  try { ok = await faz(async () => { b.classList.add("cheio"); b.innerHTML = `<i aria-hidden="true"></i><span>${I.check}Pronto</span>`; if (b.isConnected) await new Promise(q => setTimeout(q, Math.max(0, 500 - (Date.now() - ini)) + 350)); }); return ok; }
  finally { if (b.isConnected) { b.classList.remove("anda", "cheio"); b.removeAttribute("aria-busy"); b.innerHTML = antes; } }
}
/* o cartão tocado cresce até virar a tela nova. Só para entrar: voltar, trocar de aba e encerrar treino ficam como eram */
const telaAtual = () => [S.tela, T.ps || "", !!S.wk, !!S.run].join();
function cartaoCresce(cx, antes) {
  const m = $("#tela"); if (!cx || dlg.open || S.q || telaAtual() === antes || fimAtivo()) return;
  const r = m.getBoundingClientRect(), n = v => `${Math.max(0, Math.round(v))}px`;
  m.animate([{ clipPath: `inset(${n(cx.top - r.top)} ${n(r.right - cx.right)} ${n(r.bottom - cx.bottom)} ${n(cx.left - r.left)} round 21px)`, opacity: .5 }, { opacity: 1, offset: .4 }, { clipPath: "inset(0px 0px 0px 0px round 0px)", opacity: 1 }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" });
}
const cartaoDe = b => calmo.matches || !$("#tela").animate || !b.closest("#tela") || /^Voltar/.test(b.getAttribute("aria-label") || "") ? null : (b.closest(".card,.hj,.pc,.lin") || b).getBoundingClientRect();
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b && !b.disabled && AC[b.dataset.a]) { const cx = cartaoDe(b), antes = telaAtual(); AC[b.dataset.a](b.dataset, e, b); gravar(); cartaoCresce(cx, antes); } });
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "barra-codigo") { e.preventDefault(); AC.barraBuscar(); return; }
  const radio = e.target.closest?.('button[role="radio"]');
  const direcao = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
  if (radio && direcao) {
    const opcoes = [...radio.closest('[role="radiogroup"]').querySelectorAll('button[role="radio"]:not(:disabled)')];
    const destino = opcoes[(opcoes.indexOf(radio) + direcao + opcoes.length) % opcoes.length];
    if (destino) {
      e.preventDefault();
      destino.focus();
      destino.click();
    }
    return;
  }
  const g = e.target.closest && e.target.closest("g[data-a]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); AC[g.dataset.a](g.dataset); gravar(); }
  if (e.key === "Enter" && e.target.matches(".tr input")) { const b = e.target.closest(".tr").querySelector("[data-a=registrar]"); if (b) b.click(); }
});
document.addEventListener("keydown", e => { const a = e.key === "Enter" && e.target.dataset?.enter; if (!a) return; e.preventDefault();
  /* "*" = o botão principal da janela, ou da tela */
  if (a === "*") (dlg.open ? dlg : $("#tela")).querySelector(".btn:not(.b2)")?.click(); else AC[a](); });
/* roletas: a rolagem não sobe pela página, então é ouvida na descida; as setas do teclado andam um valor */
document.addEventListener("scroll", e => { if (e.target.classList?.contains("rola")) rolaMexeu(e.target); else rolasAoApp(); }, { capture: true, passive: true });
window.addEventListener("resize", rolasPosiciona); document.fonts?.ready?.then(rolasPosiciona);
/* no app, as roletas do celular acompanham a tela: tamanho, teclado, fim das animações e janelas que abrem por cima */
if (ROLAS_NATIVAS) {
  document.documentElement.classList.add("rolas-nativas");
  window.addEventListener("resize", () => rolasAoApp(true));
  ["resize", "scroll"].forEach(t => window.visualViewport?.addEventListener(t, () => rolasAoApp()));
  ["animationend", "transitionend"].forEach(t => document.addEventListener(t, () => rolasAoApp(), true));
  if (window.MutationObserver) new MutationObserver(() => rolasAoApp(true)).observe(dlg, { attributes: true, attributeFilter: ["open"] });
  document.fonts?.ready?.then(() => rolasAoApp());
}
document.addEventListener("keydown", e => { const el = e.target.closest?.(".rola"), x = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5 }[e.key]; if (!el || !x) return;
  e.preventDefault(); const i = Math.max(0, Math.min(el.children.length - 1, Math.round(el.scrollTop / ROLA_ALT) + x)); rolaVai(el, i, false); dizer(el.children[i].textContent); });
const limpaErro = (aviso, ...campos) => { if (aviso) { aviso.hidden = true; aviso.textContent = ""; } campos.forEach(c => { const el = $(c); el?.removeAttribute("aria-invalid"); el?.removeAttribute("aria-describedby"); }); };
document.addEventListener("input", e => {
  if (e.target.dataset.f === "contaCod") { const v = e.target.value.replace(/\D/g, "").slice(0, 6); if (v !== e.target.value) e.target.value = v; if (v.length === 6) AC.contaEntra(); return; }
  const k = e.target.dataset.k, f = e.target.dataset.f;
  if (f === "cdesc") { T.comidaTx = e.target.value.trim() ? e.target.value : null; comidaEstima(); }
  if (f === "cdesc" || S.tela === "avulso" && !dlg.open) { clearTimeout(rascT); rascT = setTimeout(gravar, 400); }
  if (f === "calbusca") calFiltra(e.target.value);
  if (f === "refpeso") {
    const linha = refNoRascunho(e.target.dataset);
    if (linha) { linha.peso = e.target.value; linha.alterado = true; }
  }
  if (f === "refkcal") { const linha = refNoRascunho(e.target.dataset); if (linha) linha.kcal = e.target.value; }
  if ((f === "refpeso" || f === "refkcal") && T.calEd) { const t = $("#refed-tot"); if (t) t.textContent = refTotalTx(T.calEd); }
  if (f === "refbusca" && catAberto()) {
    const ed = catAberto(); ed.busca = e.target.value;
    ed.limite = REF_PAGINA;
    $("#refcatalogo").innerHTML = refCatalogoLista(ed);
  }
  if (f === "expick") { const l = $("#expl"); if (T.exPick) T.exPick.q = e.target.value; if (l) l.innerHTML = exPickLista(e.target.value); }
  if (f === "avq" && T.avPick) { T.avPick.q = e.target.value; $("#avlista").innerHTML = avLista(); return; }
  if (f === "anilha") { const r = $("#anires"); if (r) r.innerHTML = anilhasTx(num($("#anikg").value), +$("#anibar").value); }
  if (f === "rotc" || f === "calc") erroSai(e.target);
  if (f === "calc" && dlg.open) calRascunho();
  if ((k === "dkg" || k === "dreps") && S.wk) { const q = S.wk.ser[+e.target.dataset.e]?.[+e.target.dataset.i]?.dr?.[+e.target.dataset.q]; if (q) { q[k.slice(1)] = e.target.value; salvar(); } }
  if ((k === "kg" || k === "reps") && S.wk && e.target.dataset.e !== undefined) {
    const entrada = e.target, serie = S.wk.ser[+entrada.dataset.e][+entrada.dataset.i];
    /* ao corrigir, o aviso e a borda vermelha somem na hora */
    if (S.wk.er && S.wk.erAt?.[0] === +entrada.dataset.e && S.wk.erAt[1] === +entrada.dataset.i) {
      S.wk.er = ""; S.wk.erAt = null; limpaErro($("#sererr"), `#k${entrada.dataset.e}-${entrada.dataset.i}`, `#r${entrada.dataset.e}-${entrada.dataset.i}`);
    }
    if (serie[k] !== entrada.value) {
      serie[k] = entrada.value;
      if (serie.ok) {
        serie.ok = false;
        const { id, selectionStart, selectionEnd } = entrada;
        desenhar();
        if (id && selectionStart != null) $(`#${id}`)?.setSelectionRange?.(selectionStart, selectionEnd);
        dizer("Série alterada. Marque como feita para registrar.");
      }
    }
  }
  if (f === "tdh" && e.target.value) { T.tdAl = e.target.value; T.tdAlM = true; }
  if (f === "semh") {
    const c = semCtx(), a = (c.semAl = c.semAl || {}), { d, v } = e.target.dataset;
    (a[d] = a[d] || {})[v] = e.target.value;
    if (semOrdemPorAlarme(c, +d) || T.semReord) T.semReord = { d: +d, v };
    $("#dia-resumo-" + d).textContent = semResumoDia(+d, c);
    const status = $("#sem-alarme-status");
    if (status) status.textContent = alMotivo(c);
  }
  if (f === "qDado" && S.q) {
    const el = e.target, c = el.dataset.c;
    S.q[c] = el.value.slice(0, 40);
    if (T.qFalta === "q" + c && el.value.trim()) { T.qFalta = null; $("#q" + c)?.classList.remove("falta"); }
    gravar(); return;
  }
  if (f === "pbusca") { T.pq = e.target.value; $("#plist").innerHTML = pLista(); return; }
  if (f === "qualq" && T.qual) { T.qual.q = e.target.value; $("#qualr").innerHTML = qualRes(); return; }
  if (f === "pser" && S.tela === "pers") persLista()[+e.target.dataset.x].ser[+e.target.dataset.i][e.target.dataset.c] = e.target.value;
  if (f === "tnome" && S.tela === "pers") { const t = edTr(); if (t) t.nome = e.target.value; }
  if (f === "pnota" && S.tela === "pers") persLista()[+e.target.dataset.x].nota = e.target.value;
  const ak = { acq: "q", accq: "cq", aclivre: "livre", acnome: "nome", acobs: "obs" }[f];
  if (ak && T.ac) { T.ac[ak] = e.target.value; if (f === "acq") $("#aclist").innerHTML = acadLista(); if (f === "accq") $("#accat").innerHTML = acCat(); acadGuardarCadastro(T.ac); return; }
  gravar();
});
/* depois de escolher o horário, a lista aparece na nova ordem; se o toque foi num botão, a ação dele redesenha */
document.addEventListener("focusout", e => {
  if (e.target.dataset?.f !== "semh" || !T.semReord) return;
  const r = T.semReord, alvo = e.relatedTarget; T.semReord = null;
  if (!semPlano(semCtx())[r.d]) return;
  if (alvo && alvo.closest("button, [data-a], a")) { dizer(semReordTx(r.d, r.v)); return; }
  desenhar();
  if (alvo?.dataset?.f === "semh") { const n = $(`[data-f="semh"][data-d="${alvo.dataset.d}"][data-v="${alvo.dataset.v}"]`); if (n) n.focus(); }
  dizer(semReordTx(r.d, r.v));
});
document.addEventListener("change", e => {
  if (e.target.dataset.f === "fmu" || e.target.dataset.f === "feq") {
    T[e.target.dataset.f === "fmu" ? "fMu" : "fEq"] = e.target.value; const id = e.target.id;
    if (T.avPick && dlg.open) $("#avlista").innerHTML = avLista(); else if (dlg.open && T.exPick) $("#expl").innerHTML = exPickLista(T.exPick.q); else if ($("#plist")) $("#plist").innerHTML = pLista();
    $("#" + id)?.focus();
  }
  if (e.target.dataset.f === "prpeso") AC.pratoPeso({ v: e.target.dataset.v, peso: e.target.value });
  if (e.target.dataset.f === "calhistorico") AC.calDia({ v: e.target.value });
  const f = e.target.dataset.f;
  if (f === "revItem") {
    const vazio = !dlg.querySelector('[data-f="revItem"]:checked');
    dlg.querySelector('[data-a="tRevisado"]').disabled = vazio;
    $("#rev-erro").hidden = !vazio;
  }
  if (f === "copiaArq") {
    const file = e.target.files?.[0]; e.target.value = "";
    if (file) file.text().then(tx => { const o = JSON.parse(tx); copiaConfirma(o.copiaTecnica || o); }).catch(() => abrir("Não deu para abrir", `<p class="mt">Este arquivo não é uma cópia do Pote.</p>${FECHAR}`));
  }
  if (f === "comida-galeria") {
    const file = e.target.files?.[0];
    e.target.value = "";
    comidaGaleria(file);
  }
  if (f === "pratofoto") pratoArquivo(e.target.files && e.target.files[0], e.target.dataset.ref);
  if ((f === "acfoto" || f === "acplacaf") && T.ac) acadArquivo(f === "acfoto" ? "acfoto" : "acplaca", e.target.files && e.target.files[0]);
});
/* lado a lado: os dois temas acompanham a mesma tela e o mesmo estado */
/* outra aba gravou. Página escondida não redesenha a cada gravação: atualiza uma vez, ao voltar a aparecer (no app, poteAba faz isso) */
let guardouFora = false;
const releFora = () => { guardouFora = false; ler(); desenhar(); };
window.addEventListener("storage", e => { if (e.key !== KEY || window.poteInativo) return; if (document.hidden) guardouFora = true; else releFora(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && guardouFora && !window.poteInativo) releFora(); });

if (!S.ob && !S.q) S.q = novoQ("ob");
/* questionário salvo quando ainda havia o passo dos dias: segue para a confirmação */
if (S.q && S.q.i >= passos().length) S.q.i = passos().length - 1;
if (!precisaConta() && S.q && (window.history?.state?.[HIST_Q] !== S.q.modo || window.history.state.passo !== S.q.i)) {
  marcarPassoQ(null, false);
} else if (!S.q) {
  if (S.tela === "pers") protegerHistoricoFicha(); else marcarAba();
}
window.addEventListener("popstate", e => {
  const q = S.q, estado = e.state;
  if (!T.aposHistoricoFicha && !T.encerrandoQ && fundaVolta(estado)) return;
  if (!q) {
    if (T.aposHistoricoFicha) {
      const apos = T.aposHistoricoFicha;
      T.aposHistoricoFicha = null;
      apos();
      gravar();
    } else if (S.tela === "pers" && !estado?.[HIST_EDITOR]) {
      protegerHistoricoFicha();
      if (dlg.open) dlg.close(); else if (T.padd) AC[T.padd.v ? "vFecha" : "pAddFecha"](); else abrirSaidaFicha();
    } else if (T.encerrandoQ) {
      T.encerrandoQ = false;
      marcarAba();
    } else if (estado?.[HIST_SUB] === "acad" && S.tela !== "acad") {
      AC.acOpen({ historico: false });
      gravar();
    } else if (estado?.[HIST_SUB] === "explorar" && S.tela !== "explorar" && !LIVRES[estado.atividade]) {
      AC.expOpen({ v: estado.atividade, historico: false });
      gravar();
    } else if (estado?.[HIST_SUB] === "rapido" && S.tela !== "rapido") {
      marcarAba();
    } else if (estado?.[HIST_EDITOR] && S.tela !== "pers") {
      marcarAba();
    } else if (estado?.[HIST_Q]) {
      window.history.go(-(estado.profundidade || estado.passo || 1));
    } else if (ABAS.some(([k]) => k === estado?.[HIST_ABA]) && S.tela !== estado[HIST_ABA]) {
      AC.ir({ v: estado[HIST_ABA], historico: false });
      gravar();
    }
    return;
  }
  if (estado?.[HIST_Q] === q.modo && Number.isInteger(estado.passo)) {
    q.i = estado.passo;
    if (passos()[q.i] !== "time") delete q.voltarResumo;
    BLOQ = false;
  } else if (q.modo === "prox") {
    if (qMexeu()) { marcarPassoQ(null); return qSaiPergunta(); }
    S.q = null;
    S.tela = "perfil";
  }
  limparAviso();
  desenhar(true);
  gravar();
});
if (qs.has("lado") && self === top) {
  $("#app").remove(); tema(); barra();
  document.body.insertAdjacentHTML("beforeend", `<div id="duo">${["claro", "escuro"].map(t => `<div><p>Tema ${t}</p><iframe title="Tema ${t}" src="${location.pathname}?${new URLSearchParams({ tema: t, ...(modoDemo ? { demo: modoDemo } : {}) })}"></iframe></div>`).join("")}</div>`);
  const mudarFonte = AC.fonte;
  AC.fonte = d => { ler(); mudarFonte(d); barra(); };
  window.addEventListener("storage", barra);
  desenhar = () => barra(); descanso = () => {};
} else {
  rascunhoTira();
  if (S.tela === "acad") T.ac = { st: "carregando" };
  if (NATIVO_ABAS) {
    document.documentElement.classList.add("abas-nativas");
    window.poteInativo = !window.poteNativo.ativa;
    if (window.poteInativo && !S.q && abaAtual() !== window.poteNativo.aba) S.tela = window.poteNativo.aba;
  }
  desenhar(true);
  if (!window.poteTenta) try { sessionStorage.removeItem("pote-falta"); } catch (e) {}
  if (typeof acadLoad === "function") acadLoad().then(async () => {
    await rascunhoRetomar();
    if (S.tela === "acad" && T.ac?.st === "carregando") await acadRestaurarCadastro();
    else if (["acad", "treino"].includes(S.tela)) desenhar();
  });
}
/* ao abrir "Como fazer", os passos entram na tela, e não atrás dos botões */
document.addEventListener("toggle", e => { if (e.target.open && e.target.closest?.(".verexs")) e.target.scrollIntoView({ block: "nearest" }); }, true);
