/* ---------- personal e aluno: treino por link e acompanhamento ----------
   Treino por link: o treino inteiro vai dentro do endereço, depois do #. Essa parte não é enviada a servidor nenhum.
   Acompanhar: o aluno autoriza e o aparelho dele envia um resumo criptografado. A chave vai no link, que o servidor não vê (veja servidor-nuvem) */
const linkBase = () => /^(127\.0\.0\.1|localhost)$/.test(location.hostname) ? location.origin + location.pathname : POTE_SITE;
const PK_ENVIA = ["academia", "funcional", "pilates", "natacao", "danca", "calistenia", "crosstraining"];
const LINK_MAX = 16000, TREINO_MAX = 200000;
const textoCurto = (t, n) => typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]+/g, " ").trim().slice(0, n) : "";
const inteiroEm = (v, a, b, senao) => Number.isInteger(v) && v >= a && v <= b ? v : senao;
/* séries: só os campos do tipo do exercício, dentro dos limites do editor */
function serieLimpa(q, reg, faixa) {
  q = q && typeof q === "object" ? q : {};
  const tx = v => typeof v === "string" || typeof v === "number" ? String(v).trim() : "";
  if (reg === "tempo") return { t: tx(q.t).length < 7 && medidaSerieValida("t", tx(q.t)) ? tx(q.t) : "00:40" };
  if (reg === "dist") return { m: tx(q.m).length < 6 && medidaSerieValida("m", tx(q.m)) ? tx(q.m) : "100" };
  const rep = (v, s) => /^\d{1,3}$/.test(tx(v)) && +tx(v) ? tx(v) : s, r = rep(q.r, "10"), r2 = rep(q.r2, "");
  return { kg: reg === "carga" && /^\d{1,3}([.,]\d{1,2})?$/.test(tx(q.kg)) ? tx(q.kg) : "", r, r2: r2 && +r2 >= +r ? r2 : faixa ? r : "", ...(["a", "f", "d"].includes(q.tp) ? { tp: q.tp } : {}) };
}
/* o treino como vai no link: só o que o editor mostra. Sem dias, alarme, histórico nem dado de quem enviou */
function treinoParaLink(t) {
  const ex = !!FICHAS[t.pk], l = t.l.map(it => itNormK(t.pk, it)).map(it => {
    const x = ex ? exPor(t.pk, it.id) : it; if (!x) return null;
    const reg = regDe(x), prop = ex && exProprio(t.pk, it.id) && !daBase(it.id) ? { p: x.nome } : null;
    return { ...(prop || (ex ? { i: it.id } : { p: it.nome })), ...(prop || !ex ? { g: reg } : {}), d: it.desc ?? x.desc ?? 0, ...(it.nota ? { n: it.nota } : {}), ...(it.faixa ? { f: 1 } : {}), ...(it.bi ? { b: 1 } : {}),
      s: it.ser.map(q => { const c = serieLimpa(q, reg, it.faixa); if (!c.kg) delete c.kg; if (!c.r2) delete c.r2; return c; }) };
  }).filter(Boolean);
  return { v: 1, k: t.pk, n: t.nome, l };
}
/* tudo o que chega por link é conferido de novo aqui: quem monta o endereço pode escrever o que quiser */
function treinoDoLink(o) {
  if (o?.k === "hyrox") o = semHyrox(o);
  if (!o || typeof o !== "object" || o.v !== 1 || !PK_ENVIA.includes(o.k) || !Array.isArray(o.l)) return null;
  const pk = o.k, ex = !!FICHAS[pk]; let fora = 0;
  const l = o.l.slice(0, 40).map(e => {
    if (!e || typeof e !== "object" || !Array.isArray(e.s) || !e.s.length) return null;
    const conhecido = ex && typeof e.i === "string" && (FICHAS[pk].exs.some(x => x.id === e.i) || Object.hasOwn(EX, e.i)) ? exPor(pk, e.i) : null;
    const nome = conhecido ? conhecido.nome : textoCurto(e.p, 60); if (!nome || (ex && !conhecido && e.i)) return null;
    const reg = conhecido ? regDe(conhecido) : ex ? (["carga", "tempo"].includes(e.g) ? e.g : "reps") : ["dist", "reps"].includes(e.g) ? e.g : "tempo", faixa = !!e.f && !["tempo", "dist"].includes(reg);
    return { ...(conhecido ? { id: e.i } : { nome }), reg, desc: inteiroEm(e.d, 0, 600, 60), nota: textoCurto(e.n, 300), faixa, ...(e.b && ex ? { bi: true } : {}), ser: e.s.slice(0, 20).map(q => serieLimpa(q, reg, faixa)) };
  }).filter(x => x || (fora++, false));
  if (!l.length) return null;
  delete l.at(-1).bi;
  return { pk, nome: textoCurto(o.n, 40) || "Treino recebido", l, fora };
}
const b64url = b => { let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const deB64url = t => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
/* o "fim" mostra que o endereço chegou inteiro: há aplicativo que corta link comprido */
async function linkDoTreino(t) {
  let b = new TextEncoder().encode(JSON.stringify(treinoParaLink(t))), z = 0;
  if (typeof CompressionStream === "function") { b = await passaFluxo(b, new CompressionStream("gzip")); z = 1; }
  return `${linkBase()}#treino=1.${z}.${b64url(b)}.fim`;
}
/* abre o pacote sem passar do limite: um link curto pode esconder um texto enorme */
async function abreLimitado(b) {
  const r = new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(), partes = []; let n = 0;
  for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > TREINO_MAX) { r.cancel().catch(() => {}); throw new Error("grande"); } partes.push(value); }
  const t = new Uint8Array(n); let p = 0; for (const x of partes) { t.set(x, p); p += x.length; }
  return t;
}
async function leLinkTreino(tx) {
  const m = /^1\.([01])\.([\w-]+)\.fim$/.exec(tx); if (!m || tx.length > LINK_MAX) return null;
  try { const b = deB64url(m[2]); return treinoDoLink(JSON.parse(new TextDecoder().decode(m[1] === "1" ? await abreLimitado(b) : b))); } catch (e) { return null; }
}
/* aceita o endereço sozinho ou a mensagem inteira copiada da conversa */
const achaLink = tx => { const m = /#(treino|aluno)=([\w.-]+)/.exec(String(tx || "").slice(0, LINK_MAX + 2000)); return m && { tipo: m[1], v: m[2] }; };
/* manda um texto com endereço pela folha de compartilhar do celular; sem ela, copia */
async function enviaTexto(titulo, tx, url, copiado) {
  if (window.poteNativo?.convida) return avisaApp({ tipo: "convidar", texto: `${tx} ${url}` }, true);
  if (navigator.share) try { return await navigator.share({ title: "Pote", text: tx, url }); } catch (e) { if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(`${tx} ${url}`); toast(copiado); } catch (e) { T.envia = copiado; abrir(titulo, `<p class="mt">${esc(tx.match(/^.*?[.?](?= |$)/)?.[0] || tx)}</p><input class="campo mt" id="envia-tx" readonly aria-label="Mensagem com o link" value="${esc(`${tx} ${url}`)}"><button class="btn" data-a="enviaCopia">${IC_COPIA}Copiar mensagem</button>${FECHAR}`); }
}
/* resumo das séries: "3 × 10 · 40 kg", "3 × 8 a 12", "4 × 50 m" */
function serTx(it) {
  const igual = f => it.ser.every(q => f(q) === f(it.ser[0])), q = it.ser[0], n = it.ser.length;
  if (it.reg === "tempo" || it.reg === "dist") return etTx(it);
  const r = igual(x => x.r + "/" + x.r2) ? `${n} × ${q.r}${it.faixa && q.r2 ? ` a ${q.r2}` : ""}` : `${n} séries: ${it.ser.map(x => x.r + (it.faixa && x.r2 ? ` a ${x.r2}` : "")).join(", ")}`;
  const kg = it.ser.some(x => x.kg) ? igual(x => x.kg) ? ` · ${kgf(q.kg)} kg` : it.ser.every(x => x.kg) ? ` · ${it.ser.map(x => kgf(x.kg)).join(", ")} kg` : ` · ${it.ser.map((x, i) => x.kg ? `${kgf(x.kg)} kg na ${i + 1}ª` : "").filter(Boolean).join(", ")}` : "";
  return r + kg;
}
const recNome = (r, it) => it.id ? exPor(r.pk, it.id).nome : it.nome;
function recebeAbre(r) {
  T.rec = r;
  abrir("Treino recebido", `<p class="mt"><b>${esc(r.nome)}</b> · ${persNome(r.pk)}</p>
    <ol class="recl mt">${r.l.map(it => `<li><b>${esc(recNome(r, it))}</b><span class="s p2">${esc(serTx(it))}${it.desc && it.ser.length > 1 ? ` · descanso ${descTx(it.desc)}` : ""}</span>${it.nota ? `<span class="s">${esc(it.nota)}</span>` : ""}</li>`).join("")}</ol>
    ${r.fora ? `<p class="s p2 mt">${r.fora === 1 ? "1 item não pôde ser lido e ficou de fora." : `${r.fora} itens não puderam ser lidos e ficaram de fora.`}</p>` : ""}
    <button class="btn mt2" data-a="recAdd">Adicionar aos meus treinos</button><button class="btn b2" data-a="fechar">Agora não</button>`);
}
/* põe o treino recebido na lista. Exercício criado pelo personal vira um exercício da pessoa */
function recebeGrava(r) {
  trGarante();
  const l = r.l.map((it, i) => {
    const { reg, nome, id, ...resto } = it;
    if (!FICHAS[r.pk]) return { nome, reg, ...resto };
    if (id) return { id, ...resto };
    const L = ((S.exProp ||= {})[r.pk] ||= []); let p = L.find(x => norm(x.nome) === norm(nome) && (x.reg || "reps") === reg);
    if (!p) L.push(p = { id: `u-${Date.now()}-${i}`, nome, ...(reg === "reps" ? {} : { reg }) });
    return { id: p.id, ...resto };
  });
  const nome = nomeLivreDaFicha(r.pk, n => n === 1 ? r.nome : `${r.nome} (${n})`);
  const t = { id: "t" + Date.now(), pk: r.pk, nome, de: DATA_CENARIO.slice(0, 5), l, orig: null, link: true };
  preservaDiasSemFicha(ativDe(r.pk), S); S.treinos.push(t);
  return t;
}
/* link que abriu a página: fica guardado até a pessoa terminar o cadastro */
const LINK_KEY = KEY + "-link";
function linkGuarda() {
  const l = achaLink(location.hash); if (!l) return;
  try { localStorage.setItem(LINK_KEY, JSON.stringify({ ...l, em: Date.now() })); } catch (e) {}
  window.history?.replaceState?.(window.history.state, "", location.pathname + location.search);
}
function linkAbre() {
  let l = null; try { l = JSON.parse(localStorage.getItem(LINK_KEY) || "null"); } catch (e) {}
  if (!l) return false;
  try { localStorage.removeItem(LINK_KEY); } catch (e) {}
  if (!(Date.now() - l.em < 7 * 86400000)) return false;
  linkUsa(`#${l.tipo}=${l.v}`).then(er => { if (er) abrir("Não deu para abrir o link", `<p class="mt">${er}</p>${FECHAR}`); });
  return true;
}
/* devolve o texto do erro, ou nada quando abriu */
async function linkUsa(tx) {
  const l = achaLink(tx); if (!l) return "Este link não é do Pote. Copie a mensagem inteira e tente de novo.";
  if (l.tipo === "treino") { const r = await leLinkTreino(l.v); if (!r) return "O link chegou incompleto ou com erro. Peça para enviar de novo."; recebeAbre(r); return ""; }
  const c = codigoLimpo(l.v); if (!codigoVale(c)) return "O link chegou incompleto. Peça para enviar de novo.";
  if (acompLe()?.codigo === c) return "Este link é o seu. Envie para o seu personal.";
  if (!nuvemUrl()) return SEM_SERVIDOR;
  /* quem já acompanha este aluno vai direto para ele */
  if (alunosLe().some(x => x.codigo === c)) { if (dlg.open) fechaE(); AC.psAbre({ v: "personal" }); alunoBusca(c); return ""; }
  try { const r = await acompPega(c); T.alunoNovo = { codigo: c, nome: r.d.nome };
    abrir("Acompanhar este aluno?", `<p class="mt"><b>${esc(r.d.nome)}</b> autorizou você a ver os treinos e as cargas.</p><button class="btn" data-a="alunoOk">Acompanhar</button><button class="btn b2" data-a="fechar">Agora não</button>`); return "";
  } catch (e) { return acompErroTx(e); }
}

/* ---------- acompanhamento ---------- */
const SEM_SERVIDOR = "O acompanhamento ainda não foi ligado. Falta publicar o servidor do Pote.";
/* fora da cópia dos dados: o link do aluno e a prova de dono ficam só neste aparelho */
const ACOMP_KEY = KEY + "-acomp", ALUNOS_KEY = KEY + "-alunos", ACOMP_DIAS = 90;
const guardado = (k, v) => { try { if (v === undefined) return semHyrox(JSON.parse(localStorage.getItem(k) || "null")); if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch (e) { return null; } };
const acompLe = () => guardado(ACOMP_KEY), acompPoe = a => guardado(ACOMP_KEY, a);
const alunosLe = () => guardado(ALUNOS_KEY) || [], alunosPoe = L => guardado(ALUNOS_KEY, L.length ? L : null);
const acompChaves = codigo => nuvemChaves(codigo, "pote-acompanha-1");
const acompErroTx = e => e.cod === "nao_encontrada" ? "Este aluno parou de compartilhar ou o link não vale mais." : e.cod === "cheio" ? NUVEM_ERRO.cheio : "Não deu para falar com o servidor. Confira a internet e tente de novo.";
const isoDoAno = n => new Date(Date.parse("2025-12-31") + n * 86400000).toISOString().slice(0, 10);
/* só o combinado na autorização: primeiro nome, treinos dos últimos 90 dias e cargas. Sem trajeto, valor, plano, saúde ou comida */
function acompResumo() {
  const desde = isoMais(DATA_TREINO_ISO, -ACOMP_DIAS), sem0 = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v));
  const treinos = S.novos.filter(n => diaDe(n) >= desde).slice(-150).map(n => sem0({ d: diaDe(n), n: n.nome, k: TIPO_K(n.tipo), s: Math.round(n.dur || n.t || 0), m: Math.round(n.m || 0), q: n.nser, p: n.parcial ? 1 : 0, f: n.manual ? 1 : 0 }));
  const cargas = Object.entries(S.cargas || {}).map(([id, h]) => {
    const x = Object.keys(FICHAS).map(k => exPor(k, id)).find(Boolean), L = h.map(c => [isoDoAno(c[1]), c[2], c[3] * (x?.min ? 60 : 1)]).filter(c => c[0] >= desde).slice(-12);
    return x && L.length ? { n: x.nome, g: regDe(x), h: L } : null;
  }).filter(Boolean).sort((a, b) => a.h.at(-1)[0] < b.h.at(-1)[0] ? 1 : -1).slice(0, 80);
  return { v: 1, nome: (S.nome || "").trim().split(/\s+/)[0] || "Aluno", treinos, cargas };
}
/* o personal também confere o que recebe */
function acompLimpa(o) {
  if (!o || o.v !== 1 || !Array.isArray(o.treinos) || !Array.isArray(o.cargas)) throw new Error("formato");
  const dia = d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)), n = (v, max) => Number.isFinite(v) && v > 0 && v < max ? v : 0;
  return { nome: textoCurto(o.nome, 40) || "Aluno",
    treinos: o.treinos.slice(-150).filter(t => t && dia(t.d)).map(t => ({ d: t.d, n: textoCurto(t.n, 60) || "Treino", k: ATIV_KS().includes(t.k) ? t.k : "academia", s: n(t.s, 90000), m: n(t.m, 1e6), q: n(t.q, 1000), p: !!t.p, f: !!t.f })).sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0),
    cargas: o.cargas.slice(0, 80).map(c => ({ n: textoCurto(c?.n, 60), g: ["tempo", "reps"].includes(c?.g) ? c.g : "carga", h: (Array.isArray(c?.h) ? c.h : []).slice(-12).filter(h => Array.isArray(h) && dia(h[0]) && Number.isFinite(h[1]) && h[1] >= 0 && h[1] < 1000 && n(h[2], 100000)) })).filter(c => c.n && c.h.length) };
}
let acompT = 0, acompIndo = null;
/* depois de salvar algo, confere em 20 s se o resumo mudou */
function acompMarca() {
  if (acompT || !S.ob || S.q || S.run || S.wk || calFixo() || simAnos || !nuvemUrl() || !acompLe()) return;
  acompT = setTimeout(() => { acompT = 0; acompEnvia(); }, 20000);
}
function acompEnvia() {
  if (acompIndo) return acompIndo;
  return acompIndo = (async () => {
    const a = acompLe(); if (!a || window.poteInativo) return false;
    try {
      const txt = JSON.stringify(acompResumo()), sig = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt)))].slice(0, 8).join(".");
      if (a.st === "ok" && a.sig === sig && Date.now() - a.em < 7 * 86400000) return true;   // nada novo; uma vez por semana renova o prazo do servidor
      const { id, prova, chave } = await acompChaves(a.codigo), r = await nuvemPede("acompanha/guardar", { id, dono: a.dono, leitura: prova, dados: await nuvemFecha(txt, chave) });
      acompPoe({ ...a, sig, em: r.em, st: "ok" }); return true;
    } catch (e) { acompPoe({ ...a, st: "erro" }); return false; }
    finally { acompIndo = null; if (T.ps === "personal" && S.tela === "perfil" && !dlg.open) desenhar(); }
  })();
}
async function acompApaga() {
  if (acompIndo) await acompIndo;
  clearTimeout(acompT); acompT = 0;
  const a = acompLe(); if (!a) return;
  const { id } = await acompChaves(a.codigo); await nuvemPede("acompanha/apagar", { id, dono: a.dono }); acompPoe(null);
}
async function acompPega(codigo) {
  const { id, prova, chave } = await acompChaves(codigo), r = await nuvemPede("acompanha/ler", { id, leitura: prova });
  return { d: acompLimpa(await nuvemAbre(r.dados, chave)), em: r.em };
}
const acompLink = () => `${linkBase()}#aluno=${codigoTx(acompLe().codigo)}`;

/* ---------- telas ---------- */
const campoLink = () => `<label class="rot mt" for="link-tx">Link ou mensagem</label><textarea id="link-tx" class="campo" data-enter="*" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><p id="link-er" class="erro" role="alert" hidden></p>
  <button class="btn" data-a="linkOk">Abrir link</button>${FECHAR}`;
const opcaoPersonal = (a, ico, t, s) => `<button class="nop" data-a="${a}"><span class="nic">${ico}</span><span class="ntx"><b>${t}</b><small>${s}</small></span>${I.seta}</button>`;
/* atalho do Início para quem é personal ou treina com um */
function personalAtalho() {
  if (S.personal === "sou") return `<div class="nops">${alunosLe().length ? opcaoPersonal("alunosAbre", I.pessoas, "Meus alunos", "Treinos e cargas de cada um") : ""}${opcaoPersonal("alunoTreino", I.editar, "Treino para um aluno", "Monte e envie por link")}</div>`;
  if (S.personal === "com" && !(S.treinos || []).some(t => t.link)) return `<div class="nops">${opcaoPersonal("linkCola", I.link, "Treino do seu personal", "Cole o link que você recebeu")}</div>`;
  return "";
}
/* treinos montados para alunos: não entram nos dias nem nas metas de quem monta */
const trsAluno = pk => { trGarante(); return S.treinos.filter(t => t.aluno && t.pk === pk && !treinoEmRascunho(t)); };
const alunoCard = t => { const nm = esc(t.nome);
  return `<section class="ts" aria-label="${nm}, treino para aluno"><div class="tsh"><h2>${nm}</h2><button class="ib" data-a="tMenu" data-v="${t.id}" aria-expanded="${T.tm === t.id}" aria-label="Opções de ${nm}">${I.pontos}</button></div>
    ${T.tm === t.id ? `<div class="rmenu" role="group" aria-label="Opções de ${nm}"><button data-a="persOpen" data-v="${t.id}">${I.editar}Editar</button><button data-a="tDup" data-v="${t.id}">${IC_COPIA}Duplicar</button><button class="er" data-a="tDel" data-v="${t.id}">${I.tirar}Remover</button></div>` : ""}
    <p class="s p2 mt">${tResumo(t.pk, t.l)}</p><p class="s mt tnm">${esc(tNomes(t.pk, t.l))}</p>
    <button class="btn b2 mt" data-a="tEnvia" data-v="${t.id}" aria-label="Enviar para aluno: ${nm}">${I.enviar}Enviar para aluno</button></section>`; };
const alunosTreinos = pk => (L => L.length ? `<h2 class="sech">Para alunos (${L.length})</h2>${L.map(alunoCard).join("")}` : "")(trsAluno(pk));
const personalCurto = () => ({ so: "Por conta própria", com: "Com personal", sou: "Sou personal" })[S.personal] || "Definir";
function personalAjuste() {
  const alunos = alunosLe(), a = acompLe(), noAr = nuvemUrl();
  const meus = S.personal === "sou" || alunos.length ? `<h2 class="sech">Meus alunos</h2>
    ${alunos.length ? `<ul class="slista">${alunos.map((x, i) => `<li><button class="slin tlin" data-a="alunoAbre" data-i="${i}">${I.perfil}<span><span class="nm">${esc(x.nome)}</span><span class="s p2">Desde ${dataLonga(x.desde)}</span></span>${I.seta}</button></li>`).join("")}</ul>`
      : LOJA && !noAr ? "" : `<p class="s p2 mt">${noAr ? "O aluno autoriza no Pote dele e envia um link para você." : SEM_SERVIDOR}</p>`}
    <button class="btn mt" data-a="alunoTreino">Montar treino para um aluno</button>${noAr ? `<button class="btn b2 mt" data-a="linkCola">Colar link do aluno</button>` : ""}` : "";
  const st = a && (a.st === "erro" ? ["pe", "Sem conexão com o servidor"] : a.em ? ["co", `Atualizado ${quandoTx(a.em)}`] : ["pe", "Enviando"]);
  const acomp = !a && (S.personal !== "com" || LOJA && !noAr) ? "" : `<h2 class="sech">Acompanhamento</h2>
    ${a ? `<p class="est ${st[0]} mt" role="status">${st[0] === "co" ? I.certo : I.relogio}${st[1]}</p><p class="s p2 mt">Quem tem o seu link vê seus treinos e cargas.</p>
      <button class="btn mt" data-a="acompManda">${I.enviar}Enviar link ao personal</button><button class="lk mt" style="color:var(--erro)" data-a="acompPara">Parar de compartilhar</button>`
      : noAr ? `<p class="s p2 mt">Seu personal vê os treinos feitos e as cargas. Você autoriza e para quando quiser.</p><button class="btn mt" data-a="acompPede">Autorizar meu personal</button>` : `<p class="s p2 mt">${SEM_SERVIDOR}</p>`}`;
  const rec = S.personal === "com" ? `<h2 class="sech">Treino do personal</h2><p class="s p2 mt">Recebeu um link? Cole aqui para ver o treino.</p><button class="btn b2 mt" data-a="linkCola">Colar link do treino</button>` : "";
  return `${radios("persTipo", PERSONAL, S.personal)}${meus}${rec}${acomp}`;
}
const alunoFeitoTx = t => [diaHumano(t.d), t.m ? `${km2(t.m)}\u00a0km` : "", t.s ? `${Math.max(1, Math.round(t.s / 60))} min` : "", t.q ? `${t.q} ${t.q === 1 ? "série" : "séries"}` : "", t.p ? "parcial" : t.f ? "registrado depois" : ""].filter(Boolean).join(" · ");
const alunoCargaTx = (c, h) => c.g === "tempo" ? (h[2] >= 60 && h[2] % 60 === 0 ? `${h[2] / 60} min` : `${h[2]} s`) : c.g === "reps" ? `${h[2]} reps` : `${kgf(h[1])} kg × ${h[2]}`;
/* diferença entre o primeiro e o último registro do período: em kg, ou em repetições e segundos */
function alunoDifTx(c) {
  if (c.h.length < 2) return "primeiro registro no período";
  const i = c.g === "carga" ? 1 : 2, d = Math.round((c.h.at(-1)[i] - c.h[0][i]) * 100) / 100, un = c.g === "carga" ? "kg" : c.g === "tempo" ? "s" : "reps", desde = `desde ${dataLonga(c.h[0][0])}`;
  return d ? `${d > 0 ? "+" : "−"}${kgf(Math.abs(d))} ${un} ${desde}` : `igual ${desde}`;
}
function alunoTela() {
  const a = T.aluno, x = alunosLe().find(q => q.codigo === a.codigo), topo = `<div class="qtopo"><button data-a="alunoVolta" aria-label="Voltar aos seus alunos">${I.voltar}</button></div><h1 tabindex="-1">${esc(a.d?.nome || x?.nome || "Aluno")}</h1>`;
  const tira = `<button class="lk mt2" style="color:var(--erro)" data-a="alunoTira">Parar de acompanhar</button>`;
  if (a.st === "carregando") return `${topo}<p class="p2 mt" role="status">Buscando os treinos</p>`;
  if (a.st === "erro") return `${topo}<p class="mt" role="alert">${a.er}</p><button class="btn b2 mt" data-a="alunoRele">Tentar de novo</button>${tira}`;
  const d = a.d, em = n => d.treinos.filter(t => t.d > isoMais(DATA_TREINO_ISO, -n)).length, bloco = (n, dias) => `<div><b>${n}</b><small>${n === 1 ? "treino" : "treinos"} em ${dias} dias</small></div>`;
  return `${topo}<p class="s p2">Atualizado ${quandoTx(a.em)}</p>
    <div class="alnum mt">${bloco(em(7), 7)}${bloco(em(30), 30)}</div>
    <h2 class="sech">Cargas</h2>${d.cargas.length ? `<ul class="slista">${d.cargas.map(c => `<li><div class="slin alin"><span class="nm">${esc(c.n)}</span><b>${alunoCargaTx(c, c.h.at(-1))}</b><span class="s p2">${alunoDifTx(c)}</span></div></li>`).join("")}</ul>` : `<p class="s p2 mt">Nenhuma carga registrada em ${ACOMP_DIAS} dias.</p>`}
    <h2 class="sech">Treinos feitos</h2>${d.treinos.length ? `<ul class="slista">${d.treinos.slice(0, a.todos ? 150 : 10).map(t => `<li><div class="slin tlin">${ativIco(t.k)}<span><span class="nm">${esc(t.n)}</span><span class="s p2">${alunoFeitoTx(t)}</span></span></div></li>`).join("")}</ul>${d.treinos.length > 10 && !a.todos ? '<button class="lk mt" data-a="alunoTodos">Ver todos</button>' : ""}` : `<p class="s p2 mt">Nenhum treino em ${ACOMP_DIAS} dias.</p>`}
    <button class="btn b2 mt2" data-a="alunoTreino">Montar treino para um aluno</button>${tira}`;
}
async function alunoBusca(codigo) {
  T.aluno = { codigo, st: "carregando" }; desenhar(true);
  const poe = x => { if (T.aluno?.codigo !== codigo) return; T.aluno = { codigo, ...x }; if (T.ps === "personal" && S.tela === "perfil") desenhar(); };
  try { const r = await acompPega(codigo); alunosPoe(alunosLe().map(x => x.codigo === codigo ? { ...x, nome: r.d.nome } : x)); poe({ st: "ok", ...r }); } catch (e) { poe({ st: "erro", er: acompErroTx(e) }); }
}
