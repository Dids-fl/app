/* ---------- fim de treino: o que a pessoa fez e ganhou, antes de voltar ao Início ----------
   Telas em ordem: resumo do treino, meta da semana cumprida, pote cheio e, por último, a nota do app. Só entram as que aconteceram */
const fimAntes = () => ({ n: semN(), pote: pote(), nivel: nivelPote(), seq: seq() });
function abreFim(antes, msg, r = null) {
  /* o aviso da última série não fica por cima do resumo */
  limparDesfazer(); toastLugar().hidden = true;
  const o = S.novos.length - 1, h = S.novos[o]; if (!h) return;
  const teto = TETO(), v = pote(), ps = ["resumo"], N = S.notaApp || {}; let marco = 0;
  if (!S.pausa && metaSemAtual() > 0 && antes.n < metaSemAtual() && semN() >= metaSemAtual()) { marco = marcoNovo(seq()); ps.push(marco ? "marco" : "meta"); }
  if (antes.pote < teto - .004 && v >= teto - .004) ps.push("pote");
  /* a nota vem depois do auge: numa conquista ou a partir do 3º treino. Quem adia só vê de novo em 60 dias */
  if (!h.parcial && !N.v && (!N.em || isoMais(N.em, 60) <= DATA_TREINO_ISO) && (ps.length > 1 || S.novos.filter(x => !x.parcial).length >= 3)) ps.push("nota");
  S.fimT = { dia: DATA_TREINO_ISO, ...(!calFixo() && DATA_TREINO_ISO !== diaReal() ? { real: diaReal() } : {}), o, ps, i: 0, ...(marco ? { marco } : {}), antes, msg, ganho: Math.round((v - antes.pote) * 100) / 100, r };
}
const fimAtivo = () => { const f = S.fimT; return !!f && S.tela === "inicio" && f.dia === DATA_TREINO_ISO && !!S.novos[f.o] && !treinoAtivo(); };
/* a semana fechou: cada dia treinado aumenta a chama no mesmo tanto (tam, de 20% ao tamanho cheio), o último vira o número da sequência e o porquinho comemora.
   O CSS (.vai) move; sem ele, ou com reduzir movimento, fica a cena final. fim: quando o número vira, em ms */
const metaTempo = dias => { const g = Math.max(1, dias), passo = 380; return { g, passo, fim: 450 + g * passo }; };
/* os dias (0 = segunda) com treino que contou para a meta desta semana, em ordem. Dois treinos no mesmo dia são um dia só; sessão extra ou parcial não entra */
const metaDias = () => [...new Set(ativsK().flatMap(k => { const tipo = k === "academia" ? "gym" : k === "corrida" ? "run" : k;
  return (S.contaExemplo ? FEITOS.filter(f => SEM_ATUAL.has(f[0]) && f[2] === tipo).map(f => evolData({ data: f[0] })) : [])
    .concat(novosSem().filter(x => x.tipo === tipo && !x.extra).map(diaDe)).map(diaSem).sort((a, b) => a - b).slice(0, ativMeta(k)); }))].sort((a, b) => a - b);
function metaCena(dias, de, s) {
  const { g, passo } = metaTempo(dias), tam = i => .2 + .8 * i / g, num = (c, v) => `<text class="${c}" text-anchor="middle">${v}</text>`;
  return `<svg class="metac vivo" viewBox="0 0 296 212" aria-hidden="true"><g transform="translate(39.5 2.5) scale(11)">${Array.from({ length: g }, (_, i) => `<g class="grau" style="--k:${(tam(i) / tam(i + 1)).toFixed(3)};--d:${300 + i * passo}ms">`).join("")}<g class="soco"><g class="fogo"><path d="M7 0c1 4 6 6 6 12a6.5 6.5 0 0 1-13 0c0-3 1.6-4.8 3-6 .2 2 1.2 3 2.4 3.4C4.6 6 5 3 7 0z" transform="translate(-3)" fill="#F07A2B"/><path class="miolo" d="M4.500 18.300c-2.200 0-3.700-1.500-3.700-3.500 0-1.700 1.200-2.600 1.900-3.600.6 1 1.200 1.500 1.900 1.700-.1-1.200.2-2.100.8-3 .9 1.300 2.700 2.800 2.700 4.900 0 2-1.500 3.500-3.600 3.500z" fill="#FFC94D"/></g><g transform="translate(3.5 17) scale(.1163)">${num("nd", de)}${num("nv", s)}</g></g>${"</g>".repeat(g)}</g>
    <g class="antes">${porco(174, 114, .88)}</g><g class="fest">${porco(174, 114, .88, "feliz")}</g></svg>`;
}
const confete = () => `<div class="confete" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--t:${(i * 53) % 90 / 100}s;--c:var(--${["acao", "ambar", "dado", "calor"][i % 4]})"></i>`).join("")}</div>`;
/* os números do treino: o primeiro é o principal */
function fimNumeros(h, r) {
  const k = TIPO_K(h.tipo), t = h.t || h.dur || r?.dur || 0, ser = r?.ser || 0, L = [];
  if (h.m > 0) { L.push(["Distância", k === "natacao" ? fmtKg(h.m) : km2(h.m), k === "natacao" ? "m" : "km"]); if (t) { L.push(["Tempo", mmss(t), ""]); L.push(k === "bike" ? ["Velocidade", (h.m / 1000 / (t / 3600)).toFixed(1).replace(".", ","), "km/h"] : ["Ritmo", k === "natacao" ? mmss(t / (h.m / 100)) : ritmoV(t, h.m), cRitmoUn(k)]); } return L; }
  const vol = h.vol || r?.vol;
  if (vol) L.push(["Volume", vol.toLocaleString("pt-BR"), "kg"]);
  if (t) L.push(["Tempo", String(Math.max(1, Math.round(t / 60))), "min"]); else if (h.medida) L.push(["Feito", esc(h.medida), ""]);
  if (ser) L.push([ser === 1 ? "Série" : "Séries", ser, ""]);
  if (h.etapas) L.push(["Etapas", h.etapas, ""]);
  return L;
}
function fimTela() {
  const f = S.fimT, st = f.ps[f.i], h = S.novos[f.o], nome = primeiroNome(S);
  const rod = (tx = "Continuar", a = "fimProx", mais = "", dis = false) => `<div class="qrod fixa"><button class="btn" data-a="${a}" ${dis ? "disabled" : ""}>${tx}</button>${mais}</div>`;
  if (st === "meta") { const s = seq(), n = metaSemAtual(), dias = metaDias(), { passo, fim } = metaTempo(dias.length), vai = !T.metaV, de = Math.max(0, Math.min(f.antes.seq ?? s, s - 1));
    return `<section class="auge${vai ? " vai" : ""}" style="--fim:${fim}ms">${vai ? confete() : ""}${metaCena(dias.length, de, s)}<h1 tabindex="-1">Semana completa!</h1>
      <p class="p2 metatx">${s === 1 ? "Sua sequência começou: 1 semana." : `${s} semanas seguidas cumprindo a meta.`}</p>
      <div class="bolas" role="img" aria-label="${n} de ${n} treinos: ${dias.map(d => DIAS_L[d]).join(", ")}">${dias.map((d, i) => `<span><i style="--d:${300 + i * passo}ms">${I.check}</i>${DIAS[d]}</span>`).join("")}</div></section>${rod("Continuar", "fimProx", '<button class="btn b2 mt" data-a="convidar">Convidar um amigo</button>')}`; }
  if (st === "marco") return marcoTela(f, rod);
  if (st === "pote") return `<section class="auge pote">${confete()}<svg class="augep" viewBox="250 22 88 108" aria-hidden="true">${potinho(46, 46 * f.antes.nivel)}</svg><h1 tabindex="-1">Você encheu o pote!</h1>
      <p class="num din">${brl(pote())}</p><p class="p2">A Pote doa ${ONGS[S.ong].para} em ${diaDoacao()}. Os próximos treinos de ${MES_N} contam para a meta.</p></section>${rod()}`;
  if (st === "nota") { const v = T.nota || 0;
    return `<section class="auge nota5"><svg class="augeo" viewBox="-24 -6 158 112" aria-hidden="true">${porco(0, 0, 1, v > 3 ? "feliz" : "calmo")}</svg><h1 tabindex="-1">Gostou do Pote?</h1>
      <div class="estrelas" role="radiogroup" aria-label="Nota de 1 a 5">${[1, 2, 3, 4, 5].map(i => `<button ${attrsRadio(v === i, !v && i === 1)} class="${i <= v ? "on" : ""}" data-a="fimNota" data-v="${i}" aria-label="${i} ${i === 1 ? "estrela" : "estrelas"}">${I.estrela}</button>`).join("")}</div>
      <p class="s p2">A nota fica só neste aparelho.</p></section>${rod("Enviar nota", "fimNotaOk", '<button class="btn b2 mt" data-a="fimDepois">Agora não</button>', !v)}`; }
  const r = f.r, N = fimNumeros(h, r), [pri, ...outros] = N, n = semN(), meta = metaSemAtual(), s = seq(), tr = trajetoDe(h), sp = h.sp || [], pior = Math.max(1, ...sp);
  const tit = h.parcial ? "Treino parcial salvo" : h.manual ? "Treino registrado" : h.extra ? "Treino extra feito" : "Treino concluído";
  const pct = (a, b) => Math.round((a - b) / b * 100), sinal = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v), falta = Math.max(0, meta - n);
  const comp = r?.ant ? [r.vol && r.ant.vol ? `volume ${sinal(pct(r.vol, r.ant.vol))}%` : "", r.ant.dur && r.dur ? `tempo ${sinal(Math.round((r.dur - r.ant.dur) / 60))} min` : ""].filter(x => x && !/ 0(%| min)$/.test(x)).join(" · ") || (r.ant.vol && r.vol || r.ant.dur && r.dur ? "igual ao último" : "") : "";
  return `<section class="fimt"><div class="fimc">${cena(!h.parcial, h.tipo === "gym" ? "halter" : h.tipo === "run" ? "tenis" : "", { de: f.antes.nivel, ganha: f.ganho > 0 && !h.parcial ? T.moedaV === f.o ? 1 : 2 : 0 })}</div>
    <h1 tabindex="-1">${tit}${nome && !h.parcial ? `, ${esc(nome)}` : ""}!</h1><p class="p2">${esc(h.nome)}</p>
    ${pri ? `<div class="fimn"><p class="fimg"><b>${pri[1]}</b>${pri[2] ? ` <span>${pri[2]}</span>` : ""}<small>${pri[0]}</small></p>${outros.length ? `<div class="fimo">${outros.map(([l, v, u]) => `<p><b>${v}</b>${u ? ` <span>${u}</span>` : ""}<small>${l}</small></p>`).join("")}</div>` : ""}</div>` : ""}
    ${tr.length ? mapaHtml("hfim", tr, TIPO_K(h.tipo)) : ""}
    <h2 class="sech">O que você ganhou</h2>
    <ul class="ganhos">
      <li class="${f.ganho > 0 ? "din" : ""}">${I.potinho}<span><b>${f.ganho > 0 ? `+ ${brl(f.ganho)} no pote` : "Pote igual"}</b><small>${f.ganho > 0 ? `${ONGS[h.ong].para}` : esc(f.msg.replace(/^Treino registrado\. /, ""))}</small></span></li>
      <li>${I.meta}<span><b>${n} de ${meta} na semana</b><small>${falta ? `${falta === 1 ? "Falta 1 treino" : `Faltam ${falta} treinos`} para a meta` : "Meta da semana cumprida"}</small><span class="seg" aria-hidden="true">${meta <= 14 ? Array.from({ length: meta }, (_, i) => `<i class="${i < f.antes.n ? "f" : i < n ? "f novo" : ""}"></i>`).join("") : ""}</span></span></li>
      <li>${I.estrela}<span><b>${s ? `${s} ${s === 1 ? "semana seguida" : "semanas seguidas"}` : "Sequência"}</b><small>${S.pausa ? "Parada durante a pausa" : falta ? s ? "Feche a semana para aumentar" : "Feche a semana para começar" : "Sequência em dia"}</small></span></li>
    </ul>
    ${r?.rec?.length ? `<h2 class="sech">${r.rec.length === 1 ? "1 recorde" : `${r.rec.length} recordes`}</h2><ul class="rlista">${r.rec.map(t => `<li>${IC_TROFEU} ${esc(t)}</li>`).join("")}</ul>` : ""}
    ${comp ? `<p class="s p2 mt2">${comp === "igual ao último" ? `Igual ao último ${esc(r.nome)}` : `Comparado ao último ${esc(r.nome)}: ${comp}`}</p>` : ""}
    ${sp.length ? `<h2 class="sech">Cada km</h2><ol class="voltas-km">${sp.map((q, i) => `<li><span class="s p2">Km ${i + 1}</span><i style="width:${Math.max(8, q / pior * 100)}%"></i><b>${mmss(q)}</b></li>`).join("")}</ol>` : ""}
    ${r?.tid && r.mudou ? `<p class="s p2 mt2">Você mudou exercícios ou séries durante o treino.</p><button class="btn b2 mt" data-a="rotSalvar">Salvar mudanças na rotina</button>` : ""}
    ${h.parcial ? "" : `<button class="btn b2 ic mt2" data-a="recibo" data-v="${h.data}-${1e5 + f.o}">${IC_RECIBO}Ver o recibo do treino</button>`}
    </section>${rod()}`;
}
/* ---------- marcos da sequência: uma moeda para cada um ---------- */
const MARCOS = [4, 12, 26, 52], MARCO_TX = { 4: "1 mês", 12: "3 meses", 26: "Meio ano", 52: "1 ano" };
const marcoDe = s => s >= 52 ? s - s % 52 : MARCOS.filter(m => m <= s).at(-1) || 0;
const marcoProx = m => m >= 52 ? m + 52 : MARCOS.find(x => x > m);
const marcoTx = m => MARCO_TX[m] || `${m / 52} anos`;
/* devolve o marco que esta semana alcançou. A semana coberta pela proteção soma sem treino e pode passar por cima do número exato, por isso compara com o último festejado */
function marcoNovo(s) { const v = S.marcoV, base = v == null || s < v ? marcoDe(s - 1) : v, m = marcoDe(s); S.marcoV = m; return m > base ? m : 0; }
const MARCO_COR = m => m >= 52 ? ["var(--laranja-400)", "var(--laranja-300)", "var(--laranja-700)"] : m >= 26 ? ["var(--ambar-400)", "var(--ambar-300)", "var(--ambar-700)"] : m >= 12 ? ["var(--amarelo-400)", "var(--amarelo-300)", "var(--amarelo-700)"] : ["var(--pele-300)", "#F8CDC1", "#A8543F"];
/* moeda com orelhas de porquinho: a borda serrilhada é a da moeda que cai no pote */
const moedaMarco = m => { const [c, c2, c3] = MARCO_COR(m); return `<svg class="moedam" viewBox="0 0 200 200" aria-hidden="true">
  <path d="M34 78C14 70 6 48 14 32c5-9 13-10 22-7 17 5 32 14 42 28zM166 78c20-8 28-30 20-46-5-9-13-10-22-7-17 5-32 14-42 28z" fill="${c}" stroke="${c3}" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="100" cy="108" r="80" fill="${c}" stroke="${c3}" stroke-width="5"/><circle cx="100" cy="108" r="71" fill="none" stroke="${c3}" stroke-width="5" stroke-dasharray="3 8.150"/>
  <path d="M32 62c-7-7-9-16-6-24 11 2 22 8 30 16M168 62c7-7 9-16 6-24-11 2-22 8-30 16" fill="${c3}" opacity=".35"/><circle cx="100" cy="108" r="60" fill="${c2}"/><rect x="82" y="33.500" width="36" height="7" rx="3.500" fill="#121212"/><path d="M58 82a50 50 0 0 1 32-23" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/>
  <text x="100" y="${m > 99 ? 124 : 127}" text-anchor="middle" font-size="${m > 99 ? 50 : 62}">${m}</text><text class="u" x="100" y="148" text-anchor="middle" font-size="16">semanas</text></svg>`; };
/* treinos feitos dentro da sequência; a conta de exemplo não tem as semanas antigas */
const treinosDaSeq = s => { if (S.contaExemplo) return 0; let n = semN(), falta = s - 1; for (const w of semHist().slice().reverse()) { if (falta <= 0) break; n += w.n || 0; if (w.e !== "pausa") falta--; } return n; };
function marcoTela(f, rod) {
  const m = f.marco, s = seq(), px = marcoProx(m), n = treinosDaSeq(s), L = m >= 52 ? [m - (m > 52 ? 52 : 26), m, px] : MARCOS;
  return `<section class="auge marco">${confete()}${moedaMarco(m)}<h1 tabindex="-1">${marcoTx(m)} de sequência!</h1>
    <p class="p2">${s} semanas seguidas cumprindo a meta${n ? `, com <b>${n} treinos</b>` : ""}.</p>
    <ol class="marcos" aria-label="Marcos da sequência">${L.map(x => `<li class="${x <= m ? "ok" : ""}${x === m ? " agora" : ""}"><i>${x <= m ? I.check : ""}</i><b>${x}</b><span class="sr"> semanas${x <= m ? ", alcançado" : ""}</span></li>`).join("")}</ol>
    <p class="s p2">Próximo marco: ${px} semanas. Faltam ${px - s}.</p></section>${rod()}`;
}
/* ---------- recibo do treino: uma imagem para guardar ou compartilhar ---------- */
const IC_RECIBO = ic('<path d="M5 3v18l2.300-1.500L9.700 21l2.300-1.500 2.300 1.500 2.400-1.500L19 21V3z"/><path d="M9 8h6M9 12h6"/>');
const reciboDe = id => historico().find(x => `${x.data}-${x.o}` === id);
/* tudo o que vai na imagem sai daqui. Sem o nome da pessoa e sem lugar: o trajeto só entra se a pessoa ligar */
function reciboDados(h) {
  const N = fimNumeros({ ...h, vol: volDe(h) }, { ser: h.nser }), fx = h.fx || [];
  if (!N.length && h.medida) N.push(["Feito", h.medida, ""]);
  return { titulo: h.nome, quando: `${diaCompleto(h.dia)}`, linhas: N.map(([l, v, u]) => [l, `${v}${u ? ` ${u}` : ""}`]),
    itens: fx.slice(0, 8).map(([n, q]) => [n, `${q} ${q === 1 ? "série" : "séries"}`]).concat(fx.length > 8 ? [[`e mais ${fx.length - 8} ${fx.length === 9 ? "exercício" : "exercícios"}`, ""]] : []),
    km: (h.sp || []).slice(0, 12).map((q, i) => [`Km ${i + 1}`, mmss(q)]), valor: h.v > 0 ? brl(h.v) : "", para: ONGS[h.ong] ? ONGS[h.ong].para : "",
    pe: simAnos || h.demo || S.contaExemplo ? "Dados simulados. Não é comprovante de doação." : "Não é comprovante de doação." };
}
const reciboTx = d => [d.titulo, d.quando, ...d.linhas.concat(d.itens, d.km).map(x => x.filter(Boolean).join(": ")), d.valor ? `${d.valor} no pote ${d.para}` : ""].filter(Boolean).join(". ");
function reciboDesenha(d, tr) {
  const W = 360, E = 3, M = 28, cv = document.createElement("canvas"), c = cv.getContext("2d"), TX = "#121212", T2 = "#535353", PL = '"Barlow Condensed","Arial Narrow",system-ui,sans-serif', SI = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  const fonte = (t, p = 400, f = SI) => { c.font = `${p} ${t}px ${f}`; };
  const quebra = (t, w) => { const L = [""]; String(t).split(" ").forEach(p => { const a = L.at(-1), b = a ? `${a} ${p}` : p; if (c.measureText(b).width <= w || !a) L[L.length - 1] = b; else L.push(p); }); return L; };
  const corta = (t, w) => { t = String(t); if (c.measureText(t).width <= w) return t; while (t && c.measureText(t + "…").width > w) t = t.slice(0, -1); return t.trimEnd() + "…"; };
  const pinta = real => { let y = 30;
    const tx = (t, x, a = "left", cor = TX) => { if (real) { c.fillStyle = cor; c.textAlign = a; c.fillText(t, x, y); } };
    const corte = () => { y += 14; if (real) { c.strokeStyle = "#A2A2A2"; c.lineWidth = 1.5; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(M, y); c.lineTo(W - M, y); c.stroke(); c.setLineDash([]); } y += 14; };
    const par = (l, v, t = 15, p = 400) => { y += t + 8; fonte(t, 600); const lv = c.measureText(v).width; tx(v, W - M, "right"); fonte(t, p); const nm = corta(l, W - 2 * M - lv - 14); tx(nm, M, "left", p > 400 ? TX : T2);
      if (real && v) { const a = M + c.measureText(nm).width + 6, b = W - M - lv - 6; c.fillStyle = "#D4D4D4"; for (let x = a; x < b; x += 6) c.fillRect(x, y - 2, 2, 2); } };
    /* marca: o mesmo logo do topo do app */
    if (real) { const cor = { alca: TX, pele: "#F2AE9C", pele2: "#DD8672", tinta: TX, branco: "#fff" }; c.save(); c.translate(W / 2 - 58, y - 14); c.scale(.17, .17); c.translate(-14, -10); LOGO.forEach(([k, p]) => { c.fillStyle = cor[k]; c.fill(new Path2D(p), "evenodd"); }); c.restore();
      c.save(); c.translate(W / 2 - 10, y - 9); c.scale(.17, .17); c.translate(0, -46); c.strokeStyle = TX; c.lineWidth = 24; c.stroke(new Path2D(LOGO_NOME.join(""))); c.restore(); }
    y += 16;
    y += 28; fonte(13); tx("Recibo do treino", W / 2, "center", T2);
    corte(); fonte(26, 800, PL); quebra(d.titulo, W - 2 * M).slice(0, 3).forEach(l => { y += 27; fonte(26, 800, PL); tx(l, W / 2, "center"); });
    y += 21; fonte(13); tx(d.quando, W / 2, "center", T2);
    if (d.linhas.length) { corte(); y -= 4; d.linhas.forEach(([l, v], i) => i ? par(l, v) : par(l, v, 22, 600)); }
    if (d.itens.length) { corte(); y -= 4; d.itens.forEach(([l, v]) => par(l, v, 14)); }
    if (d.km.length) { corte(); y -= 4; d.km.forEach(([l, v]) => par(l, v, 14)); }
    if (tr) { corte(); const H = 150, P = tr.flat(), k = Math.cos(P[0][0] * Math.PI / 180), X = P.map(p => p[1] * k), Y = P.map(p => -p[0]), x0 = Math.min(...X), y0 = Math.min(...Y), dx = Math.max(...X) - x0 || 1e-9, dy = Math.max(...Y) - y0 || 1e-9, z = Math.min((W - 2 * M - 20) / dx, (H - 20) / dy), ox = (W - dx * z) / 2, oy = y + (H - dy * z) / 2;
      if (real) { c.strokeStyle = "#B38300"; c.lineWidth = 4; c.lineJoin = c.lineCap = "round"; tr.forEach(L => { c.beginPath(); L.forEach((p, i) => c[i ? "lineTo" : "moveTo"](ox + (p[1] * k - x0) * z, oy + (-p[0] - y0) * z)); c.stroke(); }); } y += H; }
    if (d.valor) { corte(); y += 8; if (real) { c.fillStyle = "#EBEBEB"; c.beginPath(); c.rect(M - 8, y - 8, W - 2 * M + 16, 74); c.fill(); }
      y += 26; fonte(34, 800, PL); tx(`+ ${d.valor}`, W / 2, "center", "#333333"); y += 22; fonte(13, 600); tx(corta(`no pote ${d.para}`, W - 2 * M), W / 2, "center", "#4A4A4A"); y += 10; }
    corte(); y += 8; fonte(12); if (d.valor) { tx("Quem doa é a empresa Pote, no fim do mês.", W / 2, "center", T2); y += 17; } tx(d.pe, W / 2, "center", T2);
    return y + 34; };
  const H = Math.ceil(pinta(false)); cv.width = W * E; cv.height = H * E; c.scale(E, E);
  /* papel branco com o fim picotado */
  c.fillStyle = "#fff"; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, H - 10); for (let i = 0; i < 24; i++) c.lineTo(W - (i + .5) * W / 24, i % 1 ? H : H - 1), c.lineTo(W - (i + 1) * W / 24, H - 10); c.closePath(); c.fill();
  pinta(true); return cv;
}
window.poteCompartilhou = ok => { if (!ok) toast("Não deu para compartilhar"); };
const reciboHtml = (h, id) => { const d = reciboDados(h), tr = trajetoDe(h).length;
  return `<div class="recf"><img id="recimg" alt="${esc(`Recibo do treino. ${reciboTx(d)}`)}"></div>
    ${tr ? `<div class="cfg mt"><span id="rectr">Mostrar o trajeto<small class="s p2" style="display:block">O desenho pode revelar onde você mora ou treina.</small></span><button class="sw" role="switch" aria-checked="${!!T.recTr}" data-a="recTr" data-v="${id}" aria-labelledby="rectr"></button></div>` : ""}
    <div id="recacao"></div>${FECHAR}`; };
async function reciboMostra(h) {
  const vez = T.recN = (T.recN || 0) + 1; T.recArq = null;
  try {
    if (document.fonts?.load) await Promise.race([document.fonts.load('800 30px "Barlow Condensed"'), new Promise(ok => setTimeout(ok, 800))]);
    const cv = reciboDesenha(reciboDados(h), T.recTr && trajetoDe(h).length ? trajetoDe(h) : null), img = $("#recimg"); if (vez !== T.recN || !img) return;
    const b = await new Promise(ok => cv.toBlob(ok, "image/png")); if (!b) throw new Error("imagem");
    const url = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); }); if (vez !== T.recN || !$("#recacao")) return;
    img.src = url;
    const arq = new File([b], `pote-treino-${h.dia}.png`, { type: "image/png" }); T.recArq = arq;
    T.recUrl = url; const da = !!window.poteNativo?.compartilha || !!navigator.canShare?.({ files: [arq] });
    $("#recacao").innerHTML = da ? '<button class="btn" data-a="recEnvia">Compartilhar</button>' : window.poteNativo ? '<p class="s p2 mt centro">Para compartilhar neste celular, tire um print desta tela.</p>' : '<button class="btn" data-a="recSalva">Salvar imagem</button>';
  } catch (e) { const a = vez === T.recN && $("#recacao"); if (a) a.innerHTML = '<p class="s p2 mt" role="status">Não deu para montar a imagem. Feche e tente de novo.</p>'; }
}
function concluirQ() {
  const q = S.q, r = recomenda(q), corpo = q.modo === "ob" ? corpoDoQ(q) : null, keep = { tema: S.tema, fonte: S.fonte };
  if (q.modo === "prox") { S.prox = { g: q.g, r: q.r, x: { ...q.x } }; S.progDez = r.g; S.obj = q.obj; S.exp = q.exp; if (S.cal?.perfil) S.cal.perfil.obj = calObj(q.obj);
    const novos = [r.g, r.r].filter(Boolean).flatMap(aplicaPrograma); S.q = null; S.tela = "perfil";
    dizer(`Metas de ${MES_P} salvas${novos.length ? `. ${novos.length === 1 ? "Novo treino" : "Novos treinos"} em Meus treinos: ${novos.join(", ")}` : ""}`); return; }
  S = Object.assign(zero(), keep, { ob: true, contaExemplo: false, testeAte: Date.now() + 7 * 86400000, semG: 0, entrada: HOJE_D ? { dias: DIAS_ENTRADA, cabe: cabeNaEntrada(semPlano(q), DIAS_ENTRADA) } : null,
    metasAtuais: { g: q.g, r: q.r }, ong: q.ong, ong0: q.ong, plano: q.plano, prox: { g: q.g, r: q.r, x: { ...q.x } }, mods: { ...q.x }, progDez: r.g,
    lemb: {}, semana: semPlano(q), semAl: semCamposAtivos(q, "semAl"), disp: q.disp.slice(), diasFixos: !!q.diasFixos, dispMes: MES_CENARIO, corpo, pesos: corpo?.peso ? [[diaDoApp(), corpo.peso]] : [], cal: calDoCorpo(corpo, q.obj),
    nome: (q.nome || "").trim().slice(0, 40), sobrenome: (q.sobrenome || "").trim().slice(0, 40), obj: q.obj, exp: q.exp, grava: q.grava ?? null, personal: q.personal || null, cadastro: DATA_TREINO_ISO, calDia: DATA_TREINO_ISO, semHist: [], treinos: [], semTr: {} });
}

