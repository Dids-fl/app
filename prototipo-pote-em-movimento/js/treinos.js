/* ---------- Minha academia: na aba Treino, só a linha que abre; as fotos e as descrições ficam lá dentro ---------- */
const linhaAbre = (acao, ico, t, leg = "") => `<div class="tlinha"><button class="mrow" ${acao}>${ico}<span>${t}</span>${I.seta}</button>${leg ? `<p class="p2">${leg}</p>` : ""}</div>`;
const acLinha = () => linhaAbre('data-a="acOpen"', I.predio, "Minha academia", "Diga quais máquinas tem na sua academia para fazermos treinos direcionados para você");
/* botões de escolha, um embaixo do outro: [atributos, ícone, texto] */
const opcoes = l => `<div class="mop">${l.map(([at, ico, t]) => `<button ${at}>${ico}<span>${t}</span></button>`).join("")}</div>`;
const acOpcoes = () => opcoes([['data-a="acAdd"', I.camera, "Fotografar máquina"], ['data-a="qualAbre" data-v="ex"', I.teclado, "Descrever um exercício em texto"]]
  .concat(qualVozOk() ? [['data-a="qualAbre" data-v="ex" data-voz="1"', I.mic, "Descrever um exercício em áudio"]] : []));
/* ---------- "Qual é?": a pessoa descreve um exercício ou aparelho (texto ou voz) e o app mostra os 5 mais prováveis.
   Tudo no aparelho: as palavras viram marcas (músculo, equipamento, movimento) e cada item da base soma pontos pelas marcas que tem ---------- */
const QPARA = new Set("a o as os um uma uns umas de da do das dos e em no na nos nas num numa com sem para pra pro pros que se eu ele ela isso esse essa este esta tipo ao aos por pelo pela vi vejo faz fazendo fica ficar coisa cara pessoa onde tem era foi ser ta esta estava assim mais bem bom meio la ali aqui muito pouco ate".split(" "));
/* palavra do dia a dia → marcas: g = músculo principal, e = equipamento, n = começo de palavra do nome, t = tipo */
const QSIN = {
  peito: "g:pe", peitoral: "g:pe", costa: "g:co", costas: "g:co", dorsal: "g:co", ombro: "g:om", deltoide: "g:om",
  biceps: "g:bi", bicep: "g:bi", triceps: "g:tc", tricep: "g:tc", braco: "h:bi h:tc h:om", antebraco: "g:an", punho: "g:an", trapezio: "g:tr",
  perna: "h:qu h:po h:gl h:ab h:ad h:pa", coxa: "h:qu h:po", quadriceps: "g:qu", joelho: "g:qu g:po", posterior: "g:po", gluteo: "g:gl", bumbum: "g:gl", bunda: "g:gl",
  quadril: "g:gl g:ab g:ad n:pelvi n:quadr", panturrilha: "g:pa n:pantu", batata: "g:pa n:pantu", calcanhar: "g:pa n:pantu", ponta: "g:pa n:pantu",
  abdomen: "g:cr n:abdom", abdominal: "g:cr n:abdom", barriga: "g:cr n:abdom", core: "g:cr", lombar: "g:lo n:lomba", adutor: "g:ad n:aduca", abdutor: "g:ab n:abduc",
  barra: "e:ba e:ez e:hx", halter: "e:ha", haltere: "e:ha", halteres: "e:ha", kettlebell: "e:kb", kettle: "e:kb", anilha: "e:an", disco: "e:an",
  maquina: "e:mq", aparelho: "e:mq", cabo: "e:cb", polia: "e:cb", cross: "e:cb", crossover: "e:cb", smith: "e:sm", banco: "e:bc n:supino n:senta n:incli",
  elastico: "e:el", faixa: "e:el", miniband: "e:el", trx: "e:trx", fita: "e:trx", bola: "e:bs e:md e:sl", bosu: "e:bo", caixa: "e:cx", esteira: "e:es n:corri",
  bicicleta: "e:bk", bike: "e:bk", eliptico: "e:ep", remo: "e:rm n:remad", escada: "e:ec", corda: "e:cb e:cp e:cn", landmine: "e:lm", fixa: "e:fx", paralela: "e:fx n:paral",
  caneleira: "e:tz", tornozeleira: "e:tz", bloco: "e:by", reformer: "e:rf t:P", cadillac: "e:cd t:P",
  chao: "e:pc n:chao", solo: "e:pc", colchonete: "e:pc", tapete: "e:pc", corpo: "e:pc",
  deitado: "n:supino n:deita n:cruci n:pullo n:testa n:mesa", deitada: "n:supino n:deita n:cruci n:pullo n:testa n:mesa", deita: "n:supino n:deita n:cruci",
  empurrar: "n:supino n:desen n:press n:flexa", empurra: "n:supino n:desen n:press n:flexa", empurrando: "n:supino n:desen n:press n:flexa",
  puxar: "n:remad n:puxad n:pulld n:barra n:terra n:face", puxa: "n:remad n:puxad n:pulld n:barra n:terra", puxando: "n:remad n:puxad n:pulld n:barra n:terra",
  agachar: "n:agach n:afund n:sumo", agacha: "n:agach n:afund", agachando: "n:agach n:afund",
  sentado: "n:senta n:baixa e:mq", sentada: "n:senta n:baixa e:mq", inclinado: "n:incli", declinado: "n:decli",
  cima: "n:eleva", acima: "n:eleva", cabeca: "n:desen n:franc n:testa",
  levantar: "n:eleva n:levan n:desen", levanta: "n:eleva n:levan n:desen", levantando: "n:eleva n:levan n:desen", subir: "n:eleva n:subid n:step", sobe: "n:eleva n:subid", elevar: "n:eleva",
  lado: "n:later n:eleva", lados: "n:later n:eleva", lateral: "n:later", frente: "n:front", frontal: "n:front",
  abrir: "n:cruci n:voado n:abert n:abduc n:abdut", abre: "n:cruci n:voado n:abduc n:abdut", abrindo: "n:cruci n:voado n:abduc n:abdut", voador: "n:voado n:cruci",
  fechar: "n:aduca n:aduto n:cruci n:voado n:cross", fecha: "n:aduca n:aduto n:cruci n:voado", fechando: "n:aduca n:aduto n:cruci n:voado", juntar: "n:aduca n:aduto n:cruci",
  plataforma: "n:press n:leg", pedal: "e:bk", polias: "e:cb",
  dobrar: "n:rosca n:flexo", dobra: "n:rosca n:flexo", dobrando: "n:rosca n:flexo", flexionar: "n:rosca n:flexo", curl: "n:rosca",
  esticar: "n:exten n:tricep", estica: "n:exten n:tricep", esticando: "n:exten n:tricep", estender: "n:exten", estende: "n:exten",
  ponte: "n:ponte n:pelvi g:gl", pelvica: "n:pelvi g:gl", apoio: "n:flexa n:pranc",
  correr: "n:corri e:es t:K", corrida: "n:corri t:K", pular: "n:salto n:pulo e:cx e:cp", pulando: "n:salto n:pulo e:cx e:cp", salto: "n:salto", pulo: "n:pulo n:salto",
  girar: "n:rotac n:russo n:giro", gira: "n:rotac n:russo", torcer: "n:rotac n:russo", rotacao: "n:rotac",
  unilateral: "n:unila", alternado: "n:alter", pilates: "t:P", calistenia: "t:C", alongamento: "t:B n:along", alongar: "t:B n:along", mobilidade: "t:B n:mobil", cardio: "t:K"
};
/* pontos por palavra: movimento (n) 3, músculo principal (g) 3 ou secundário 1, músculo genérico (h) 1, equipamento (e) 2, tipo (t) 2.
   Palavra sem sinônimo vale 3 se aparece no nome; com sinônimo, o nome só desempata (1) */
const qPalavras = t => normTxt(t).split(" ").filter(w => w.length > 2 && !QPARA.has(w));
const qSing = w => w.length > 4 && w.endsWith("s") && !QSIN[w] ? w.slice(0, -1) : w;
/* duas palavras combinam se uma começa com a outra (mínimo 4 letras) ou se as 5 primeiras letras são iguais */
const qCasa = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a) || (a.length >= 5 && b.length >= 5 && a.slice(0, 5) === b.slice(0, 5))));
function qMarcas(txt) { return { ws: [...new Set(qPalavras(txt).map(qSing))] }; }
const GRUPO_POR_NOME = Object.fromEntries(Object.entries(BASE.GRUPOS || {}).map(([k, v]) => [norm(v), k]));
let QIDX = null;
function qIndice() {
  if (QIDX) return QIDX;
  const ex = BASE.lista.map(e => ({ tipo: "ex", id: e.id, nome: e.nome, x: e, pal: qPalavras(e.nome), tags: new Set([`g:${e.grupo}`, `e:${e.equip}`, `t:${e.tipo}`, ...e.secundarios.map(g => `s:${g}`)]) }));
  const eq = (window.POTE_EQ || { lista: [] }).lista.map(q => {
    /* aparelho: nome e palavras-chave; os nomes dos exercícios só entram nos aparelhos específicos (até 12 exercícios),
       senão barra, halteres e colchonete casariam com qualquer descrição */
    const exs = q.exercicios.map(id => EX[id]).filter(Boolean), tags = new Set(), cont = {};
    q.musculos.forEach(mu => { const g = GRUPO_POR_NOME[norm(mu)]; if (g) tags.add(`g:${g}`); });
    exs.forEach(e => { cont[e.equip] = (cont[e.equip] || 0) + 1; if (exs.length <= 12) tags.add(`s:${e.grupo}`); });
    Object.entries(cont).filter(([, n]) => n >= exs.length / 2).forEach(([k]) => tags.add(`e:${k}`));
    return { tipo: "eq", id: q.id, nome: q.nome, x: q, pal: [...new Set(qPalavras(`${q.nome} ${q.kw.join(" ")}${exs.length <= 12 ? " " + exs.map(e => e.nome).join(" ") : ""}`))], tags };
  });
  return QIDX = { ex, eq };
}
function qPontua(item, M) {
  let p = 0; const por = [];
  M.ws.forEach(w => {
    const tg = (QSIN[w] || "").split(" ").filter(Boolean), nome = item.pal.some(n => qCasa(n, w));
    if (!tg.length) { if (nome) { p += 4; por.push(w); } return; }
    const de = k => tg.filter(t => t[0] === k).map(t => t.slice(2));
    /* cada palavra vale o seu melhor ponto: movimento, músculo, equipamento ou tipo */
    let q = 0, porque = "";
    const vale = (v, tx) => { if (v > q) { q = v; porque = tx; } };
    if (de("n").some(v => item.pal.some(n => n.startsWith(v)))) vale(3, w);
    const g = de("g"), gp = g.find(v => item.tags.has("g:" + v));
    if (gp) vale(3, BASE.GRUPOS[gp]); else if (g.some(v => item.tags.has("s:" + v))) vale(1, "");
    if (de("h").some(v => item.tags.has("g:" + v) || item.tags.has("s:" + v))) vale(2, w);
    const ep = de("e").find(v => item.tags.has("e:" + v)); if (ep) vale(2, (BASE.EQUIPS || {})[ep] || w);
    if (de("t").some(v => item.tags.has("t:" + v))) vale(2, w);
    if (nome) vale(item.tipo === "eq" ? 4 : 1, item.tipo === "eq" ? w : "");
    p += q; if (porque) por.push(porque);
  });
  return { p, por: [...new Set(por.map(x => String(x).toLowerCase()))] };
}
/* gestos que as palavras soltas confundem: a frase inteira aponta o exercício e o aparelho.
   [o que a pessoa diz, nomes de exercício que ganham, aparelhos que ganham] */
const QGESTOS = [
  [/empurr\w* .*(perna|pe\b|pes\b)|(perna|pes\b).* empurr/, /^leg press/, /^leg press/],
  [/(barra|puxador|pegador|puxa\w*|desce\w*).*\b(pra|para|ate) (baixo|o peito)|polia alta/, /^puxada alta|^puxada com|^puxada/, /^puxada|graviton/, /corda|quadril|perna|deita|empurr|agach|supino/],
  [/pontas? d[oe]s? pes?\b|calcanhar|batata da perna/, /^panturrilha/, /^panturrilha/],
  [/pernas? (retas?|esticadas?|estendidas?|duras?)/, /^stiff|^levantamento terra romeno/, null, /sent|deit|barriga|abdom|levant\w* (as|a) perna/],
  [/corda.*(baixo|desce|empurr)|(baixo|desce|empurr).*corda/, /^triceps corda/, /crossover|functional/, /pular|pula|onda|chao/],
  [/barriga (pra|para) baixo.*(cotovelo|antebraco)|(parad|segur)\w*.*(cotovelo|antebraco)s?\b/, /^prancha/, /colchonete/],
  [/(pe|perna)s? (na|a|pra|para) frente.*(agach|desc|joelho|and)|and\w*.*(pe|perna)s? (na|a|pra|para) frente|passo (largo|grande|pra frente|para frente)/, /^afundo|^passada/, null],
  [/(abr\w*|afast\w*|separ\w*) .*(perna|joelho|coxa)/, /^cadeira abdutora/, /abdutora/],
  [/(estic\w*|estend\w*) .*(perna|joelho)/, /^cadeira extensora/, /^cadeira extensora/, /deit|chao|halter|barra|barriga/],
  [/(dobr\w*|flexion\w*) .*(perna|joelho)/, /^cadeira flexora|^mesa flexora/, /^cadeira flexora|^mesa flexora/, /agach|chao|halter|barra|barriga/],
  [/(fech\w*|junt\w*|apert\w*) .*(perna|joelho|coxa)/, /^cadeira adutora/, /adutora/],
  [/cabos? (d[oe]s|em|nos|para os|dos) (dois|2|ambos) lados?|dois cabos|cabo de cada lado/, /cross|cruzamento/, /crossover|functional/]
];
const qFrase = t => " " + String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
/* quanto o nome ganha com o gesto: 8 no primeiro nome da regra e um pouco menos nos parecidos */
function qGesto(txt, nome, modo) {
  const t = qFrase(txt), n = norm(nome); let p = 0;
  QGESTOS.forEach(([diz, ex, eq, nao]) => { const alvo = modo === "eq" ? eq : ex; if (alvo && diz.test(t) && !nao?.test(t) && alvo.test(n)) p = Math.max(p, 9 + (/^(leg press 45|leg press horizontal|puxada alta|panturrilha em pe|panturrilha sentado|stiff$|triceps corda|prancha$|afundo$|passada|cadeira abdutora$|cadeira adutora$|crossover)/.test(n) ? 3 : 0)); });
  if (p > 9 && n === "prancha") p += 9;
  if (p && /\bdeitad[oa]\b/.test(t) && /horizontal|45/.test(n)) p += 1;
  if (p && /\bsentad[oa]\b|\bsentar\b/.test(t) && /sentado/.test(n)) p += 2;
  return p;
}
/* adaptações de casa (mochila, cadeira, toalha, bastão): só passam à frente quando a pessoa fala do objeto */
const EQ_CASA = new Set(["mo", "ca", "dz", "bt", "tz", "bp", "by", "fi"]);
/* as variações (exercicios-variacoes.js) vêm depois do exercício básico, a não ser que a descrição combine bem mais com elas.
   quem fala a palavra que começa o nome ("agachamento", "remada") quer esse exercício, por isso ela pesa mais.
   os 5 mais prováveis; nos exercícios, o mesmo nome com equipamentos diferentes vira um item só */
function qualTop(txt, modo) {
  const M = qMarcas(txt); if (!M.ws.length) return [];
  const minha = new Set(ACAD.list.flatMap(x => x.exercicios || [])), L = qIndice()[modo === "eq" ? "eq" : "ex"];
  /* mobilidade e cardio só disputam com os de força quando a descrição pede ("alongar", "cardio") */
  const querExtra = M.ws.some(w => /\bt:[BK]\b/.test(QSIN[w] || ""));
  /* caneleira, bloco e outros itens de casa só ficam atrás quando a pessoa não falou deles */
  const pediu = eq => M.ws.some(w => (QSIN[w] || "").split(" ").includes("e:" + eq));
  const r = L.map(it => { const s = qPontua(it, M), gesto = qGesto(txt, it.nome, modo === "eq" ? "eq" : "ex"); s.p += gesto; return { ...it, ...s, p: s.p + (s.p && it.tipo === "ex" && minha.has(it.id) ? .5 : 0) + (s.p && it.tipo === "ex" && it.x.nivel === "Iniciante" ? .1 : 0) + (s.p && it.tipo === "ex" && BASE_FICHA[it.x.id] ? .6 : 0) + (s.p && it.tipo === "ex" && M.ws.includes(it.pal[0]) ? 1.2 : 0) - (it.tipo === "ex" && (TIPOS_EXTRA[it.x.tipo] && !querExtra || EQ_CASA.has(it.x.equip) && !pediu(it.x.equip)) ? 3 : 0) - (it.tipo === "ex" && it.x.variacao ? 5 : 0) }; })
    .filter(it => it.p >= 3).sort((a, b) => b.p - a.p || a.nome.length - b.nome.length);
  if (modo === "eq") return r.slice(0, 5);
  const vistos = new Map();
  r.forEach(it => { const k = norm(it.nome); if (!vistos.has(k)) vistos.set(k, { ...it, outros: [] }); else if (vistos.get(k).outros.length < 3) vistos.get(k).outros.push(it.x.equipNome); });
  return [...vistos.values()].slice(0, 5);
}
const qualVozOk = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
function qualRes() {
  const Q = T.qual; if (!Q) return "";
  if (qPalavras(Q.q).length === 0) return `<p class="s p2 mt">${Q.modo === "eq" ? "Diga como ele é: se você senta, deita ou fica em pé, o que se mexe e qual parte do corpo trabalha." : "Diga a posição do corpo, o que se mexe e o equipamento."}</p>`;
  const top = qualTop(Q.q, Q.modo);
  if (!top.length) return `<p class="mt">Não achei. Tente outras palavras: posição do corpo, o que se mexe e o equipamento.</p>`;
  const li = (it, i) => it.tipo === "eq"
    ? `<li><span class="pos" aria-hidden="true">${i + 1}</span><span><b>${esc(it.nome)}</b><small>${esc(it.x.musculos.join(", "))} · ${it.x.exercicios.length} ${it.x.exercicios.length === 1 ? "exercício" : "exercícios"}</small>${it.por.length ? `<span class="por">${it.por.slice(0, 3).map(p => `<span>${esc(p)}</span>`).join("")}</span>` : ""}<button class="lk" data-a="qualEq" data-v="${it.id}">Pôr na minha academia</button></span></li>`
    : `<li><span class="pos" aria-hidden="true">${i + 1}</span><span><b>${esc(frase(it.x.nome))}${seloPerigo(it.id)}</b><small>${esc(it.x.grupoNome)} · ${esc([it.x.equipNome, ...it.outros].join(", "))}</small>${it.por.length ? `<span class="por">${it.por.slice(0, 3).map(p => `<span>${esc(p)}</span>`).join("")}</span>` : ""}${exPor("academia", exCanon(it.id)) ? `<button class="lk" data-a="acExAdd" data-v="${esc(exCanon(it.id))}">Colocar num treino</button>` : ""}</span></li>`;
  return `<p class="s p2 mt">${top.length === 1 ? "O mais provável:" : `Os ${top.length} mais prováveis:`}</p><ol class="qres">${top.map(li).join("")}</ol>`;
}
function qualHtml() {
  const Q = T.qual, eq = Q.modo === "eq";
  return `<div class="esc" role="group" aria-label="Procurar">${[["ex", "Exercício"], ["eq", "Aparelho"]].map(([v, l]) => `<button data-a="qualModo" data-v="${v}" aria-pressed="${Q.modo === v}">${l}</button>`).join("")}</div>
    <label class="rot" for="qualq">${eq ? "Como é o aparelho?" : "Como é o exercício?"}</label>
    <div class="qualc"><textarea id="qualq" class="campo" data-f="qualq" rows="2" autocomplete="off" placeholder="${eq ? "Ex.: sentado, empurra uma plataforma com as pernas" : "Ex.: deitado no banco empurrando a barra para cima"}">${esc(Q.q)}</textarea>
      ${qualVozOk() ? `<button class="mic" data-a="qualVoz" aria-pressed="${!!T.voz}" aria-label="${T.voz ? "Parar de ouvir" : "Falar em vez de escrever"}">${I.mic}</button>` : ""}</div>
    <div id="qualr" aria-live="polite">${qualRes()}</div>${FECHAR}`;
}
/* voz: o reconhecimento de fala do próprio navegador vira texto e entra na mesma busca */
function pararDitado() {
  const rec = T.voz;
  if (!rec) return;
  T.voz = null;
  try { rec.abort(); } catch (e) { }
}
function iniciarDitado(campo, botao, aoTexto) {
  if (T.voz) { try { T.voz.stop(); } catch (e) { } return; }
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R || !campo) return;
  const rec = new R(), base = (campo.value || "").trim();
  rec.lang = "pt-BR"; rec.interimResults = true; rec.continuous = false;
  const marca = on => {
    botao?.setAttribute("aria-pressed", on);
    botao?.setAttribute("aria-label", on ? "Parar de ouvir" : "Falar em vez de escrever");
  };
  rec.onresult = ev => {
    if (T.voz !== rec) return;
    const fala = Array.from(ev.results).map(r => r[0].transcript).join(" ");
    campo.value = [base, fala].filter(Boolean).join(" ").slice(0, campo.maxLength > 0 ? campo.maxLength : undefined);
    aoTexto?.(campo.value);
  };
  rec.onerror = ev => {
    if (T.voz !== rec || ev.error === "aborted") return;
    toast(ev.error === "not-allowed" || ev.error === "service-not-allowed"
      ? "O microfone não foi liberado. Dá para escrever no campo."
      : "Não deu para ouvir agora. Tente de novo ou escreva.");
  };
  rec.onend = () => { if (T.voz === rec) { T.voz = null; marca(false); } };
  try { T.voz = rec; rec.start(); marca(true); dizer("Ouvindo"); }
  catch (e) { T.voz = null; toast("Não deu para ouvir agora. Escreva no campo."); }
}
function qualOuvir() {
  if (!T.qual) return;
  iniciarDitado($("#qualq"), $(".mic"), valor => {
    T.qual.q = valor;
    const r = $("#qualr");
    if (r) r.innerHTML = qualRes();
  });
}
/* ---------- editar o treino de cada atividade: o mesmo para todos os dias ou um por dia ---------- */
const persNome = pk => ({ academia: "Academia", corrida: "Corrida", caminhada: "Caminhada", bike: "Bicicleta", natacao: "Natação", danca: "Dança", funcional: "Funcional", pilates: "Pilates", calistenia: "Calistenia", crosstraining: "Cross training" })[pk];
const edTr = () => { trGarante(); return S.treinos.find(t => t.id === S.edId); };
const persLista = () => { const t = edTr(); t.l = t.l.map(it => itNormK(t.pk, it)); return t.l; };
const DESCS = [0, 30, 45, 60, 90, 120, 150, 180];
const repeticoesValidas = n => Number.isInteger(n) && n > 0 && n < 1000;
function medidaSerieValida(campo, valor) {
  const v = valor.trim();
  if (campo === "t" && /^\d+:[0-5]?\d$/.test(v)) return Number.isSafeInteger(segDe(v)) && segDe(v) > 0;
  return /^\d+$/.test(v) && Number.isSafeInteger(Number(v)) && Number(v) > 0;
}
/* um cartão por exercício, como na rotina: menu, descanso, nota e a tabela de séries */
function rotCard(pk, it, i, n) {
  const x = itInfo(pk, it), reg = regDe(x), nm = esc(x.nome), mv = FICHAS[pk] ? movDe(pk, x) : { nome: x.nome }, cg = reg === "carga", tp = reg === "tempo", ds = reg === "dist", fx = it.faixa && !tp && !ds;
  const et = !FICHAS[pk], serN = et ? "repetição" : "série";
  const cls = `rg ${cg ? "carga" : "um"}${cg && fx ? " fx" : ""}${!cg && fx ? " fx1" : ""}`;
  const repsH = tp ? `<span>Tempo</span>` : ds ? `<span>Metros</span>` : et ? `<span>Reps</span>` : `<button data-a="pFaixa" data-i="${i}" aria-label="${fx ? "Trocar para repetições" : "Trocar para faixa de repetições"}, ${nm}">${fx ? "Faixa de reps" : "Reps"}${I.desce}</button>`;
  const inp = (j, c, v, lab, mode, ph) => `<input data-f="pser" data-x="${i}" data-i="${j}" data-c="${c}" inputmode="${mode}" autocomplete="off" aria-label="${lab} da ${serN} ${j + 1}, ${nm}" value="${esc(v || "")}"${ph ? ` placeholder="${ph}"` : ""}>`;
  const linhas = it.ser.map((q, j) => `<div class="${cls}"><span class="n">${j + 1}</span>
      ${cg ? inp(j, "kg", q.kg, "Carga em kg", "decimal", "kg") : ""}
      ${tp ? inp(j, "t", q.t, "Tempo", "numeric", "00:40") : ds ? inp(j, "m", q.m, "Distância em metros", "numeric", "m") : fx ? `<span class="fxc">${inp(j, "r", q.r, "Repetições mínimas", "numeric")}<i>a</i>${inp(j, "r2", q.r2, "Repetições máximas", "numeric")}</span>` : inp(j, "r", q.r, "Repetições", "numeric")}
      <button class="ib" data-a="pSerDel" data-x="${i}" data-i="${j}" aria-label="Tirar ${serN} ${j + 1}, ${nm}" ${it.ser.length < 2 ? "disabled" : ""}>${I.tirar}</button></div>`).join("");
  return `<section class="rc" aria-label="${nm}"><div class="rh"><span class="rav">${pk === "academia" ? I.treino : pk === "corrida" || pk === "caminhada" ? TENIS : ic((MODS.find(m => m.k === pk) || {}).d || "")}</span><div class="rnm"><h2>${esc(mv.nome)}</h2>${mv.f ? `<button class="vtroca" data-a="pVar" data-i="${i}" aria-label="Trocar a variação: ${esc(mv.varia)}"><span>${esc(mv.varia)}</span>${I.desce}</button>` : ""}</div>
      <button class="ib" data-a="pMenu" data-i="${i}" aria-expanded="${T.pm === i}" aria-label="Opções de ${nm}">${I.pontos}</button></div>${avisoPerigo(et ? exDaEt(pk, it.nome) : it.id)}
    ${T.pm === i ? `<div class="rmenu" role="group" aria-label="Opções de ${nm}">
      <button data-a="pMover" data-i="${i}" data-v="-1" ${i ? "" : "disabled"}>${I.sobe}Subir na lista</button>
      <button data-a="pMover" data-i="${i}" data-v="1" ${i < n - 1 ? "" : "disabled"}>${I.desce}Descer na lista</button>
      ${!et && i < n - 1 ? `<button data-a="pBi" data-i="${i}">${IC_ELO}${it.bi ? "Separar do próximo" : "Fazer junto com o próximo (bi-set)"}</button>` : ""}
      <button data-a="pAddAbre" data-i="${i}">${I.troca}Trocar ${et ? "etapa" : "exercício"}</button>
      <button class="er" data-a="pTira" data-i="${i}" ${n < 2 ? "disabled" : ""}>${I.tirar}Tirar ${et ? "etapa" : "exercício"}</button></div>` : ""}
    ${it.bi && i < n - 1 ? `<p class="s p2 rbi">${IC_ELO}Junto com o próximo, sem descanso entre os dois</p>` : ""}
    <div class="rbt">${it.bi && i < n - 1 ? "" : `<button class="pill" data-a="pDesc" data-i="${i}" aria-expanded="${T.pd === i}">${I.relogio}${et ? "Recuperação" : "Descanso"}: ${it.desc ? descTx(it.desc) : "--"}</button>`}
      <button class="pill" data-a="pNota" data-i="${i}" aria-expanded="${T.pn === i || !!it.nota}">${I.nota}Nota</button></div>
    ${T.pd === i && !(it.bi && i < n - 1) ? `<div class="esc" role="group" aria-label="${et ? "Recuperação entre repetições" : "Descanso entre séries"}">${DESCS.map(v => `<button data-a="pDescV" data-i="${i}" data-v="${v}" aria-pressed="${(it.desc || 0) === v}">${v ? descTx(v) : "Sem"}</button>`).join("")}</div>` : ""}
    ${T.pn === i || it.nota ? `<textarea id="pn${i}" class="campo rnt" rows="2" aria-label="Nota de ${nm}" data-f="pnota" data-x="${i}" placeholder="Ex.: banco na regulagem 4">${esc(it.nota || "")}</textarea>` : ""}
    <div class="${cls} th"><span>${et ? "Rep." : "Série"}</span>${cg ? "<span>KG</span>" : ""}${repsH}<span></span></div>
    ${linhas}
    <button class="radd" data-a="pSerAdd" data-x="${i}">${I.mais}Adicionar ${serN}</button></section>`;
}
/* escolher exercício: só os da atividade que está sendo editada */
/* exercícios que a Minha academia diz que dá para fazer nos aparelhos cadastrados */
const exsMinhaAcad = () => new Set((typeof ACAD !== "undefined" && ACAD.list || []).flatMap(x => x.exercicios || []).map(exCanon));
const pLista = () => { const l = persLista(), qOrig = String(T.pq || "").trim(), q = norm(qOrig);
  const ex = !!FICHAS[S.persK], cat = ex ? exsDaAtiv(S.persK) : etCat(S.persK).map(e => ({ id: e.nome, nome: e.nome, grupo: etTx(e), sin: e.sin, ex: e.ex }));
  const minha = S.persK === "academia" ? exsMinhaAcad() : new Set(), soMinha = !!T.pMinha && minha.size > 0;
  const idsNaFicha = new Set(l.map(it => ex ? exCanon(it.id) : it.nome));
  const extra = ex ? tiposExtra(S.persK) : [], tipo = extra.some(([t]) => t === T.pTipo) ? T.pTipo : "";
  const encontrados = cat.filter(e => (!tipo || e.tipo === tipo) && (!soMinha || minha.has(e.id)) && (!ex || passaFiltro(e))).filter(buscaEx(qOrig));
  /* no cross training a corrida volta entre as estações: uma etapa pode entrar mais de uma vez */
  const achados = encontrados.filter(e => S.persK === "crosstraining" || !idsNaFicha.has(e.id)), c = ex ? movLinhas(S.persK, achados, qOrig, idsNaFicha) : achados, v = c.slice(0, listaN("p", q, 20));
  const igual = q && cat.some(e => norm(e.nome) === q);
  const apenasIncluidos = q && !c.length && encontrados.length;
  const vazio = apenasIncluidos ? "Os resultados dessa busca já estão no treino." : q
    ? `Nenhum ${ex ? "exercício" : "item"} de ${persNome(S.persK).toLowerCase()} com esse nome.`
    : ex && temFiltroEx() ? "Nenhum exercício com esses filtros." : soMinha ? "Os exercícios dos seus aparelhos já estão no treino." : "Todos os exercícios desta atividade já estão no treino.";
  const filtro = ex ? `<div class="esc mt" role="group" aria-label="Filtrar exercícios">${minha.size ? `<button data-a="pMinha" aria-pressed="${soMinha}">Na minha academia (${minha.size})</button>` : ""}${extra.map(([v, l]) => `<button data-a="pTipo" data-v="${v}" aria-pressed="${tipo === v}">${l}</button>`).join("")}</div>${filtroEx(cat)}` : "";
  const criar = !q || igual ? "" : ex ? criarExHtml(qOrig, "pCriar") : `<button class="btn b2 mt2" data-a="pCriar">${I.mais}Criar etapa “${esc(qOrig)}”</button>`;
  return `${filtro}${v.length ? `<div class="ex">${v.map(e => ex ? movLinha(S.persK, e, "pAdd", { troca: T.padd?.troca != null, nota: minha.has(e.id) ? "na minha academia" : "" }) : `<button class="pk" data-a="pAdd" data-v="${esc(e.id)}"><span>${esc(e.nome)}${e.ex ? seloPerigo(e.ex) : ""}</span><span class="s p2">${esc(e.grupo)}</span></button>`).join("")}</div>
    ${listaMais("p", v.length, c.length)}`
    : `<p class="p2 mt2" style="text-align:center">${vazio}</p>`}${criar}`; };
/* a variação de um movimento: chega pela lista ou pelo nome da variação no cartão */
function pVariar() {
  const tro = T.padd.troca, l = persLista(), atual = tro != null ? l[tro]?.id : "", v = varEscolha(S.persK, T.padd.v, atual); if (!v) { T.padd.v = null; return pEscolher(); }
  const ja = v.s.id === atual ? "Já é a escolhida" : l.some((it, i) => i !== tro && exCanon(it.id) === v.s.id) ? "Já está no treino" : "";
  return `<div class="qtopo"><button data-a="vFecha" aria-label="Voltar">${I.voltar}</button></div>
    <h1 tabindex="-1">${esc(v.f.nome)}</h1><p class="p2">${v.grupo}</p>${v.html}
    <div class="qrod sempre"><button class="btn" data-a="pAdd" data-v="${esc(v.s.id)}" ${ja ? "disabled" : ""}>${ja || (tro != null ? "Trocar" : `${I.mais}Adicionar`)}</button></div>`;
}
function pEscolher() {
  if (T.padd.v) return pVariar();
  const tro = T.padd.troca;
  return `<div class="qtopo"><button data-a="pAddFecha" aria-label="Voltar para a edição">${I.voltar}</button></div>
    <h1 tabindex="-1">${tro != null ? "Trocar" : "Adicionar"} ${FICHAS[S.persK] ? "exercício" : "etapa"}</h1><p class="p2">${FICHAS[S.persK] ? "Exercícios" : "Etapas"} de ${persNome(S.persK).toLowerCase()}</p>
    <label class="rot" for="pbusca">Buscar</label><input id="pbusca" class="campo" type="search" data-f="pbusca" value="${esc(T.pq || "")}" autocomplete="off" placeholder="Nome, músculo ou equipamento">
    <div id="plist">${pLista()}</div>`;
}
function persTela() {
  if (T.padd) return pEscolher();
  const t = edTr(); if (!t) { S.tela = "treino"; return V.treino(); }
  const pk = S.persK = t.pk, ex = !!FICHAS[pk], l = persLista();
  const add = `<button class="btn mt2" data-a="pAddAbre">${I.mais}Adicionar ${ex ? "exercício" : "etapa"}</button>`;
  return `<div class="rtopo"><button class="btn b2" data-a="persCancel">Cancelar</button><h1 tabindex="-1">${S.edNovo ? "Novo treino" : "Editar treino"}</h1><button class="btn" data-a="persBack">Salvar</button></div>
    <p class="p2">${persNome(pk)}${t.aluno ? " · para aluno" : ""}${S.semEd ? ` · ${capD(S.semEd.d)}` : ""}</p>
    <label class="rot" for="tnome">Nome do treino</label><input id="tnome" class="campo" data-f="tnome" value="${esc(t.nome)}" autocomplete="off" maxlength="40">
    ${S.edNovo || t.aluno ? "" : (dd => `<div class="cfg mt"><span>Dias</span><button class="tdia" data-a="tDias" data-v="${t.id}" aria-label="Dias deste treino: ${dd.length ? dd.map(d => DIAS_L[d]).join(", ") : "nenhum"}${alTreino(t)}. Escolher dias e notificação">${I.calendario}<span>${diasTx(dd)}${alTreino(t)}</span></button></div>`)(trDias(t))}
    ${T.perr ? `<p id="pers-erro" class="erro mt" role="alert">${esc(T.perr)}</p>` : ""}
    ${l.length ? l.map((it, i) => rotCard(pk, it, i, l.length)).join("") + add : `<p class="p2 mt2">Ainda sem ${ex ? "exercícios" : "etapas"}. ${ex ? "Comece pelo primeiro." : "Comece pela primeira."}</p>${add}`}`;
}
/* ---------- meus treinos e explorar ---------- */
const bid = nome => (BASE.lista.find(e => e.nome.toLowerCase() === nome.toLowerCase()) || {}).id || nome;
/* recomendados: dois por atividade, com o motivo */
const RECS = () => ({
  academia: [["Costas e bíceps", "Para ganhar força", [["remcurv", 4], ["pux", 3], ["roscadir", 3], ["roscamar", 3]]],
    ["Superiores para começar", "Bom para quem está começando", [["supreto", 3], ["desenv", 3], ["elevlat", 3], ["flexao", 3], ["supra", 3]]],
    ["Corpo todo leve", "Para perder gordura", [["leg", 3], ["rembaixa", 3], ["supreto", 3], ["flexora", 3], ["desenv", 3], ["prancha", 3]]]],
  funcional: [["Circuito metabólico", "Para perder gordura", [["burpee", 3], ["kbswing", 3], ["escalador", 3], ["boxjump", 3]]],
    ["Força com kettlebell", "Para ganhar força", [["kbs", 4], ["gob", 4], ["remreneg", 3], ["thrusterha", 3]]]],
  pilates: [["Core para iniciantes", "Bom para quem está começando", [["cem", 3], ["rol", 3], ["cir", 3], [bid("Criss-Cross"), 3], [bid("Teaser"), 3]]],
    ["Coluna e postura", "Para aliviar as costas", [["rol", 3], [bid("Cisne (Swan)"), 3], [bid("Serrote (Saw)"), 3], [bid("Nado (Swimming)"), 3], ["pon", 3]]]],
  corrida: [["Intervalado leve", "Para ganhar velocidade", [["Caminhada para aquecer", 5, "min"], ["Tiros", 6, "× 400 m"], ["Caminhada para soltar", 5, "min"]]],
    ["Ritmo para os 5 km", "Para quem quer correr 5 km", [["Caminhada para aquecer", 10, "min"], ["Ritmo de prova", 15, "min"], ["Caminhada para soltar", 5, "min"]]]],
  caminhada: [["Caminhada com subidas", "Para gastar mais energia", [["Caminhada leve", 5, "min"], ["Subida", 4, "× 3 min"], ["Alongamento", 5, "min"]]],
    ["Caminhada longa", "Para ganhar fôlego", [["Caminhada leve", 5, "min"], ["Caminhada em ritmo firme", 45, "min"], ["Alongamento", 5, "min"]]]],
  bike: [["Tiros na bicicleta", "Para ganhar velocidade", [["Aquecimento leve", 10, "min"], ["Tiros fortes", 8, "× 1 min"], ["Volta à calma", 5, "min"]]],
    ["Pedal longo", "Para ganhar fôlego", [["Aquecimento leve", 5, "min"], ["Pedal em ritmo constante", 60, "min"], ["Volta à calma", 5, "min"]]]],
  natacao: [["Resistência 1500 m", "Para ganhar fôlego", [["Aquecimento em crawl leve", 300, "m"], ["Nado livre contínuo", 1000, "m"], ["Costas para soltar", 200, "m"]]],
    ["Tiros de 100 m", "Para ganhar velocidade", [["Aquecimento em crawl leve", 200, "m"], ["Crawl em tiros", 6, "× 100 m"], ["Costas para soltar", 100, "m"]]]],
  danca: [["Aula curta de 20 min", "Para dias corridos", [["Aquecimento", 5, "min"], ["Coreografia 1: passos básicos", 10, "min"], ["Alongamento", 5, "min"]]],
    ["Aula de ritmos", "Para variar a coreografia", [["Aquecimento", 5, "min"], ["Coreografia 3: ritmo latino", 10, "min"], ["Coreografia 4: axé", 10, "min"], ["Alongamento", 5, "min"]]]],
  calistenia: [["Rumo à barra fixa", "Para fazer a primeira barra", [["suspensao-na-barra-dead-hang-barra-fixa-paralelas", 3], ["barra-fixa-negativa-barra-fixa-paralelas", 3], ["barra-fixa-com-elastico-elastico-miniband", 3], ["remada-australiana-invertida-barra-fixa-paralelas", 3], ["canoinha-hollow-hold-peso-corporal", 3]]],
    ["Força na barra", "Para ganhar força", [["barrafixa", 4], ["mergulho-nas-paralelas-triceps-barra-fixa-paralelas", 4], ["flexao-pike-peso-corporal", 3], ["agachamento-bulgaro-peso-corporal", 3], ["elevacao-de-joelhos-na-barra-barra-fixa-paralelas", 3]]]],
  /* formatos comuns do cross training: o máximo de voltas, um exercício por minuto, a série por tempo e a corrida entre estações */
  crosstraining: [["Voltas em 12 minutos", "Para ganhar fôlego", [["Aquecimento", 8, "min"], ["Voltas: 5 flexões, 10 agachamentos", 12, "min"], ["Descanso", 3, "min"], ["Remo", 500, "m"], ["Prancha", 1, "min"], ["Alongamento", 5, "min"]]],
    ["Um exercício por minuto", "Para manter o ritmo", [["Aquecimento", 8, "min"], ["Swing: 12 por minuto", 5, "min"], ["Burpee: 6 por minuto", 5, "min"], ["Wall ball: 10 por minuto", 5, "min"], ["Descanso", 2, "min"], ["Prancha", 1, "min"], ["Alongamento", 5, "min"]]],
    ["Série por tempo", "Para treinar resistência", [["Aquecimento", 8, "min"], ["Corrida", 400, "m"], ["Wall ball", 30, "reps"], ["Corrida", 400, "m"], ["Burpee", 20, "reps"], ["Corrida", 400, "m"], ["Caminhada do fazendeiro", 100, "m"], ["Corrida", 400, "m"], ["Agachamento", 40, "reps"], ["Alongamento", 5, "min"]]],
    ["Corrida com estações", "Para juntar fôlego e força", [["Aquecimento", 8, "min"], ["Corrida", 400, "m"], ["Remo", 300, "m"], ["Corrida", 400, "m"], ["Empurrar trenó", 20, "m"], ["Corrida", 400, "m"], ["Caminhada do fazendeiro", 60, "m"], ["Corrida", 400, "m"], ["Agachamento", 25, "reps"], ["Alongamento", 5, "min"]]]]
});
const recsDe = pk => RECS()[pk].map(([nome, por, l], i) => ({ id: `r-${pk}-${i}`, pk, nome, por, rec: true,
  l: FICHAS[pk] ? l.map(([id, n]) => ({ id, n })) : l.map(([nome, v, u]) => ({ nome, v, u })) }));
/* quem tinha o modelo antigo (S.pers com o treino atual e S.salvos) passa para a lista única, sem perder nada */
const nomePadrao = pk => FICHAS[pk] ? FICHAS[pk].nome : ETAPAS[pk].nome;
function trGarante() {
  if (Array.isArray(S.treinos)) return;
  const L = []; S.semTr = S.semTr || {};
  Object.keys(FICHAS).concat(Object.keys(ETAPAS)).forEach(pk => {
    const P = (S.pers || {})[pk], nome = P && P.nome || nomePadrao(pk);
    L.push({ id: "t-" + pk, pk, nome, de: DATA_CENARIO.slice(0, 5), l: copia(P ? P.todos : persPadrao(pk)), orig: P ? null : "p-" + pk });
    if (P && P.porDia) Object.keys(P.dias || {}).forEach(d => { if (JSON.stringify(P.dias[d]) === JSON.stringify(P.todos)) return;
      const id = `t-${pk}-${d}`; L.push({ id, pk, nome: `${nome} (${DIAS[d].toLowerCase()})`, de: DATA_CENARIO.slice(0, 5), l: copia(P.dias[d]) });
      (S.semTr[d] = S.semTr[d] || {})[pk === "caminhada" ? "corrida" : pk] = id; });
  });
  (S.salvos || []).forEach(x => L.push({ id: x.id, pk: x.pk, nome: x.nome, de: x.de || DATA_CENARIO.slice(0, 5), l: copia(x.l), orig: x.orig || (typeof x.rec === "string" ? x.rec : null) }));
  S.treinos = L; delete S.pers; delete S.salvos;
}
const treinoEmRascunho = t => S.edNovo && t.id === S.edId;
/* corrida, caminhada e bicicleta não têm treino para montar: é tocar em Iniciar. As fichas antigas continuam guardadas em S.treinos, sem aparecer */
const LIVRES = { corrida: "Corrida", caminhada: "Caminhada", bike: "Bicicleta" };
const trLivre = pk => ({ id: "livre-" + pk, pk, nome: LIVRES[pk], l: [], orig: "livre" });
const trsDe = pk => { trGarante(); if (LIVRES[pk]) return [trLivre(pk)]; return S.treinos.filter(t => t.pk === pk && !t.aluno && !treinoEmRascunho(t)); };
function nomeLivreDaFicha(pk, nomePara) {
  const nomes = new Set(trsDe(pk).map(t => norm(t.nome).trim()));
  let n = 1;
  while (nomes.has(norm(nomePara(n)).trim())) n++;
  return nomePara(n);
}
const LIMITE_FICHAS_BASICAS = 3;
function limiteDeFichas() {
  if (semAcesso()) return true;
  if (temPro()) return false;
  trGarante();
  return nProprios() >= LIMITE_FICHAS_BASICAS;
}
const nProprios = () => { trGarante(); return S.treinos.filter(t => !t.orig && !LIVRES[t.pk] && !treinoEmRascunho(t)).length; };
const PRO_GANHA = () => `<ul class="ganha"><li>${I.treino}<span><b>Treinos seus sem limite</b></span></li><li>${I.progresso}<span><b>A carga certa na hora certa</b></span></li><li>${I.potinho}<span><b>A Pote doa o dobro do Básico</b>: até ${brl(PLANOS.pro.pote)} por mês</span></li></ul>`;
const avisoLimiteDeFichas = () => semAcesso() ? avisoSemPlano("Criar treinos") : abrir("Limite do plano Básico", `<p class="mt">Você já tem ${LIMITE_FICHAS_BASICAS} treinos próprios. Para criar outro, remova um ou mude de plano. Com o Pro:</p>${PRO_GANHA()}<button class="btn" data-a="limPlanos">Ver planos</button>${FECHAR}`);
const trsAtiv = k => k === "corrida" ? trsDe("corrida").concat(trsDe("caminhada")) : trsDe(k);
const trPadrao = pk => ({ id: "p-" + pk, pk, nome: nomePadrao(pk).replace(/ [AB]$/, ""), por: "Treino base do app", l: persPadrao(pk) });
/* Um dia sem escolha explícita usa o primeiro treino. Null preserva um dia planejado sem ficha. */
const semTreinosAtiv = (c, k) => trsAtiv(k).concat((c.fichas || []).filter(t => ativDe(t.pk) === k && !LIVRES[t.pk]));
const trDoDia = (k, d, c = S, treinos = semTreinosAtiv(c, k)) => {
  const id = c.semTr?.[d]?.[k];
  if (LIVRES[k]) { const pk = S.treinos.find(t => t.id === id)?.pk; return treinos.find(t => t.id === id || t.pk === pk) || treinos[0]; }
  return id === null ? undefined : treinos.find(t => t.id === id) || treinos[0];
};
function preservaDiasSemFicha(k, c) {
  const plano = semPlano(c), treinos = semTreinosAtiv(c, k);
  DIAS.forEach((_, d) => {
    if (plano[d].includes(k) && !trDoDia(k, d, c, treinos)) {
      c.semTr ||= {};
      (c.semTr[d] ||= {})[k] = null;
    }
  });
}
/* resumo e nomes de um treino guardado */
const tResumo = (pk, l) => { if (LIVRES[pk]) return `conta a partir de ${cMinTx(ativDe(pk), CARDIO[ativDe(pk)])}`; if (FICHAS[pk]) { const L = exsDaLista(pk, l); return `${L.length} ${L.length === 1 ? "exercício" : "exercícios"} · cerca de ${minEx(L)} min`; } return `${l.length} ${l.length === 1 ? "etapa" : "etapas"} · ${etTot(l)}`; };
const tNomes = (pk, l) => { const n = (FICHAS[pk] ? exsDaLista(pk, l) : l).map(x => x.nome); return n.slice(0, 3).join(" · ") + (n.length > 3 ? ` e mais ${n.length - 3}` : ""); };
/* dias de um treino: os dias da semana em que a atividade está no plano e este é o treino escolhido */
const ativDe = pk => pk === "caminhada" ? "corrida" : pk;
/* "na segunda", "no sábado" */
const naDia = d => (d >= 5 ? "no " : "na ") + DIAS_L[d];
const capD = d => DIAS_L[d][0].toUpperCase() + DIAS_L[d].slice(1);
const diasTx = l => l.length === 7 ? "Todos os dias" : l.length ? l.map(d => DIAS[d]).join(", ") : "Nenhum dia";
const trDias = t => { const k = ativDe(t.pk), pl = semPlano(); return DIAS.map((_, d) => d).filter(d => pl[d].includes(k) && trDoDia(k, d)?.id === t.id); };
/* marca os dias escolhidos: cada atividade tem um treino por dia; desmarcar tira a atividade daquele dia */
function recolocarNaOrdem(lista, referencia, posicao) {
  const seguinte = referencia.slice(posicao + 1).find(item => lista.includes(item));
  if (seguinte !== undefined) { lista.splice(lista.indexOf(seguinte), 0, referencia[posicao]); return; }
  const anterior = referencia.slice(0, posicao).reverse().find(item => lista.includes(item));
  lista.splice(anterior === undefined ? Math.min(posicao, lista.length) : lista.indexOf(anterior) + 1, 0, referencia[posicao]);
}
const estadoDaAtividade = (pl, d, k) => ({
  ordem: pl[d].slice(), ficha: S.semTr?.[d]?.[k], alarme: S.semAl?.[d]?.[k]
});
function restauraCampoDaAtividade(campo, dia, k, valor) {
  if (valor === undefined) { if (S[campo]?.[dia]) delete S[campo][dia][k]; return; }
  ((S[campo] ||= {})[dia] ||= {})[k] = valor;
}
function desfazDiasDaFicha(k, mudancas) {
  const pl = semPlano();
  let aplicado = false;
  for (const { dia, antes, depois } of mudancas) {
    const atual = estadoDaAtividade(pl, dia, k);
    const tinha = antes.ordem.includes(k), ficou = depois.ordem.includes(k);
    const mudouPresenca = tinha !== ficou;
    if (atual.ordem.includes(k) !== ficou || atual.ficha !== depois.ficha) continue;
    if (mudouPresenca && atual.alarme !== depois.alarme) continue;
    if (mudouPresenca) {
      if (tinha) recolocarNaOrdem(pl[dia], antes.ordem, antes.ordem.indexOf(k));
      else pl[dia] = pl[dia].filter(x => x !== k);
      (S.semana ||= pl)[dia] = pl[dia];
    }
    if (antes.ficha !== depois.ficha) restauraCampoDaAtividade("semTr", dia, k, antes.ficha);
    if (antes.alarme !== depois.alarme && atual.alarme === depois.alarme) restauraCampoDaAtividade("semAl", dia, k, antes.alarme);
    if (!mudouPresenca && atual.ordem.join() === depois.ordem.join() && atual.ordem.join() !== antes.ordem.join()) (S.semana ||= pl)[dia] = antes.ordem.slice();
    aplicado = true;
  }
  return aplicado;
}
function trSetDias(t, D, antes) {
  const k = ativDe(t.pk), trocas = [];
  if (!S.semana) S.semana = semPlano(); const pl = S.semana; S.semTr = S.semTr || {};
  DIAS.forEach((_, d) => { const tem = antes.includes(d), quer = D.includes(d), l = pl[d] || (pl[d] = []);
    if (quer && !tem) { if (l.includes(k)) { const c = trDoDia(k, d); if (c && c.id !== t.id) trocas.push([d, c.nome]); } else l.push(k); (S.semTr[d] = S.semTr[d] || {})[k] = t.id; }
    if (!quer && tem) { pl[d] = l.filter(x => x !== k); if (S.semTr[d]) delete S.semTr[d][k]; if (S.semAl && S.semAl[d]) delete S.semAl[d][k]; } });
  return trocas;
}
/* alarme do treino na janela dos dias: sem mexer, vale o que já está em cada dia */
const tdHora = t => T.tdAlM ? T.tdAl : T.td.concat(trDias(t)).map(d => alDe(d, ativDe(t.pk))).find(Boolean) || "";
const alTreino = t => { const hs = [...new Set(trDias(t).map(d => alDe(d, ativDe(t.pk))).filter(Boolean))]; return hs.length > 1 ? " · com notificação" : hs.length ? ` · notificação às ${hs[0]}` : ""; };
function tdAlarmeTx(t) {
  if (!T.td.length) return "";
  const h = tdHora(t), k = ativDe(t.pk), varios = !T.tdAlM && new Set(T.td.map(d => alDe(d, k)).filter(Boolean)).size > 1;
  return `<div class="cfg mt"><span class="ml">${I.sino}Notificação</span><span class="tdal">${h ? `<input type="time" value="${h}" data-f="tdh" aria-label="Horário da notificação">` : ""}<button class="sw" role="switch" data-a="tdAlarme" aria-checked="${!!h}" aria-label="Notificação nos dias deste treino"></button></span></div>
    ${varios ? '<p class="s p2">Cada dia tem um horário. Mudar aqui vale para todos.</p>' : ""}${h && alarmesSilenciados(S) ? `<p class="s p2 mt">Notificações silenciadas até ${diaMes(S.lemb.silencioData)}.</p>` : ""}${lembAviso(S, h)}`;
}
/* janela para escolher os dias de um treino, com o que muda antes de salvar */
function tdHtml() {
  const t = S.treinos.find(x => x.id === T.tdId), k = ativDe(t.pk), pl = semPlano(), antes = trDias(t), D = T.td, nm = esc(t.nome), notas = [];
  D.filter(d => !antes.includes(d) && pl[d].includes(k)).forEach(d => { const c = trDoDia(k, d); if (c && c.id !== t.id) notas.push(`${capD(d)}: sai ${esc(c.nome)}`); });
  antes.filter(d => !D.includes(d)).forEach(d => notas.push(`${capD(d)}: ${ativCurto(k).toLowerCase()} sai do dia`));
  const nk = DIAS.filter((_, d) => D.includes(d) || (pl[d].includes(k) && !antes.includes(d))).length, meta = ativMetaPadrao(k);
  return `<p class="p2 mt">${nm} · ${persNome(t.pk)}</p>
    <div class="dias d4" role="group" aria-label="Dias de ${nm}">${DIAS.map((x, d) => dispDe().includes(d) ? `<button data-a="tdTog" data-v="${d}" aria-pressed="${D.includes(d)}" aria-label="${DIAS_L[d]}">${x}</button>` : `<button disabled aria-label="${DIAS_L[d]}, fora dos seus dias">${x}</button>`).join("")}</div>
    ${notas.length ? `<ul class="tdn s" role="status">${notas.map(n => `<li>${I.info}${n}</li>`).join("")}</ul>` : ""}
    <p class="s p2 mt">${ativCurto(k)} na semana: ${nk} ${nk === 1 ? "dia" : "dias"}${meta ? `, meta de ${meta}` : ""}.${dispDe().length < 7 ? " Tracejado: fora dos seus dias do mês." : ""}</p>
    ${tdAlarmeTx(t)}
    <button class="btn mt2" data-a="tdSalva">Salvar</button><button class="btn b2 mt" data-a="${T.tdNovo ? "tdDepois" : "fechar"}">${T.tdNovo ? "Depois" : "Cancelar"}</button>`;
}
const tdAbre = () => abrir(T.tdNovo ? "Em quais dias você faz este treino?" : "Dias e notificação", tdHtml());
/* o que dá para fazer com um treino: no ⋮ do treino em destaque e na folha dos outros */
const tMenuHtml = t => `<div class="rmenu" role="group" aria-label="Opções de ${esc(t.nome)}">
      <button data-a="persOpen" data-v="${t.id}">${I.editar}Editar</button>
      <button data-a="tDias" data-v="${t.id}">${I.calendario}Dias e notificação</button>
      <button data-a="tRenomear" data-v="${t.id}">${IC_NOME}Renomear</button>
      <button data-a="tDup" data-v="${t.id}">${IC_COPIA}Duplicar</button>
      <button data-a="tEnvia" data-v="${t.id}">${I.enviar}Enviar por link</button>
      <button class="er" data-a="tDel" data-v="${t.id}">${I.tirar}Remover</button></div>`;
/* "Quarta-feira", "Seg, Qui" ou "Sem dia marcado", com o alarme se houver */
const tQuando = t => { const d = trDias(t); return `${d.length === 1 ? capD(d[0]) : d.length ? diasTx(d) : "Sem dia marcado"}${alTreino(t)}`; };
const tCurto = t => tResumo(t.pk, t.l).replace("cerca de ", "");
/* o treino em destaque: o de hoje ou, sem treino hoje, o próximo da semana. É o único botão laranja da tela */
const trDestaque = (t, hoje) => { const nm = esc(t.nome);
  return `<section class="tdest" aria-label="${nm}${hoje ? ", treino de hoje" : ""}"><div class="tdl"><b${hoje ? ' class="hoje"' : ""}>${hoje ? "Hoje" : tQuando(t)}</b><button class="ib" data-a="tMenu" data-v="${t.id}" aria-expanded="${T.tm === t.id}" aria-label="Opções de ${nm}">${I.pontos}</button></div>
    ${T.tm === t.id ? tMenuHtml(t) : ""}<h2>${nm}</h2><p class="p2">${tCurto(t)}</p>
    <button class="btn" data-a="tComeca" data-v="${t.id}" aria-label="Iniciar treino: ${nm}">Iniciar treino</button></section>`; };
const trLinha = t => { const nm = esc(t.nome), q = tQuando(t);
  return `<li><button class="slin tlin" data-a="tVer" data-v="${t.id}" aria-label="${nm}, ${q}. Ver treino">${ativIco(ativDe(t.pk))}<span><span class="nm">${nm}</span><span class="s p2">${q}</span></span>${I.seta}</button></li>`; };
/* folha de um treino da lista: o que tem nele, iniciar e as opções */
const tVerHtml = t => `<p class="p2">${tQuando(t)} · ${tCurto(t)}</p>
    <ol class="tvl">${(FICHAS[t.pk] ? exsDaLista(t.pk, t.l) : t.l).map(x => `<li>${esc(x.nome)}${FICHAS[t.pk] ? seloPerigo(x.id) : ""}</li>`).join("")}</ol>
    <button class="btn" data-a="tComeca" data-v="${t.id}">Iniciar treino</button>${tMenuHtml(t)}`;
function treinosAba(k) {
  const gym = !!FICHAS[k], pk = k === "corrida" ? S.tipoRun : k, ts = trsDe(pk), da = descansoAviso();
  const hj = semPlano()[HOJE_D].includes(k) && pendenteHoje(k) ? trDoDia(k, HOJE_D) : null, hid = hj && hj.pk === pk ? hj.id : null;
  /* sem treino hoje, o destaque é o do próximo dia combinado */
  const prox = [1, 2, 3, 4, 5, 6, 7].map(i => (HOJE_D + i) % 7).filter(d => semPlano()[d].includes(k)).map(d => trDoDia(k, d)?.id).find(id => ts.some(t => t.id === id));
  const um = ts.find(t => t.id === hid) || ts.find(t => t.id === prox) || ts[0], outros = ts.filter(t => t !== um);
  const aviso = gym ? (k === "academia" ? runFeita() : da) : (k === "corrida" ? gymHoje() : da), feito = gym ? feitoHoje(k) : vale(k) && cFeita(k);
  return `<div class="tblocos">${temDistanciaSimulada(k) && calFixo() ? `<p class="s p2">${medicaoTx()}</p>` : ""}
    ${aviso ? da : ""}
    ${um ? `${feito ? '<p class="p2">Já contou hoje. Outro treino entra como extra.</p>' : ""}${trDestaque(um, um.id === hid)}
      <div class="touts">${outros.length ? "<h2>Outros treinos</h2>" : ""}<ul class="slista">${outros.map(trLinha).join("")}<li><button class="slin tlin" data-a="tNovo" data-v="${pk}">${I.mais}<span class="nm">Adicionar novo treino</span>${I.seta}</button></li></ul></div>`
      : `<section class="tprim" aria-labelledby="tprim-t">${vazioSvg()}<h2 id="tprim-t">Escolha seu primeiro treino</h2>${novoOpcoes(pk, nProprios() > 0 || semAcesso())}</section>`}
    ${k === "academia" ? rapLinha() : ""}
    ${k === "funcional" ? linhaAbre('data-a="aulaIni"', I.relogio, "Aula guiada por tempo", `Conta a partir de ${AULA_MIN / 60} min, sem registrar séries`) : ""}
    ${k === "academia" ? acLinha() : linhaAbre(`data-a="qualAbre" data-v="ex"${qualVozOk() ? ' data-voz="1"' : ""}`, qualVozOk() ? I.mic : I.teclado, "Descrever um exercício")}
    ${alunosTreinos(pk)}</div>`;
}
/* corrida, caminhada e bicicleta: escolher o tipo, iniciar e rever as últimas */
const livreHist = k => historico().filter(h => TIPO_K(h.tipo) === k).slice(0, 3);
function livreLinha(h, k) {
  const id = `${h.data}-${h.o}`, tem = trajetoDe(h).length, m = h.m || 0, kmh = k === "bike";
  const tit = m ? `${km2(m)} km` : esc(h.medida || h.nome), r = m > 20 && h.t ? kmh ? `${(m / 1000 / (h.t / 3600)).toFixed(1).replace(".", ",")}\u00a0km/h` : `${mmss(h.t / (m / 1000))}\u00a0min/km` : "";
  const sub = [diaHumano(h.dia), h.pk && LIVRES[h.pk], h.t && m && mmss(h.t), r].filter(Boolean).join(" · ");
  const dentro = `${tem ? I.mapa : ativIco(k)}<span><span class="nm">${tit}</span><span class="s p2">${sub}</span></span>`;
  return `<li>${tem ? `<button class="slin tlin" data-a="verRota" data-v="${id}" aria-label="Ver no mapa: ${tit}, ${sub}">${dentro}${I.seta}</button>` : `<div class="slin tlin">${dentro}</div>`}</li>`;
}
const livreModo = k => k === "corrida" && T.runOnde === "esteira" ? "esteira" : "rua";
/* o exercício é opcional e vira a única etapa do treino. Na esteira, só os da esteira */
const livreExs = (pk, modo) => etBase(pk).filter(e => pk === "bike" || (e.eq === "Esteira") === (modo === "esteira"));
const livreEsc = (pk, modo) => livreExs(pk, modo).find(e => e.nome === T.livreEx) || null;
function livreExLista() {
  const k = cK(), pk = k === "corrida" ? S.tipoRun : k, modo = livreModo(k), q = String(T.livreQ || "").trim(), L = livreExs(pk, modo).map(e => ({ ...e, grupo: "" })).filter(buscaEx(q)), v = L.slice(0, listaN("livre", q, 25)), on = livreEsc(pk, modo);
  return `${on ? `<button class="btn b2 mt" data-a="livreExPoe" data-v="">Tirar ${esc(on.nome)}</button>` : ""}${v.length ? `<div class="ex mt">${v.map(e => `<button class="pk" data-a="livreExPoe" data-v="${esc(e.nome)}"><span>${esc(e.nome)}${seloPerigo(e.ex)}</span>${e.nome === on?.nome ? I.certo : ""}</button>`).join("")}</div>${listaMais("livre", v.length, L.length)}` : '<p class="p2 mt2">Nenhum exercício com esse nome.</p>'}`;
}
function livreTela(k) {
  const pk = k === "corrida" ? S.tipoRun : k, modo = livreModo(k), ult = livreHist(k), aqui = ondeEstou(), ex = livreEsc(pk, modo);
  const esc1 = (rot, ops) => `<div class="esc" role="radiogroup" aria-label="${rot}" style="margin-top:var(--e3)">${ops.map(([v, l, a, on]) => `<button ${attrsRadio(on)} aria-pressed="${on}" data-a="${a}" data-v="${v}">${l}</button>`).join("")}</div>`;
  const gps = modo === "rua", C = cRegra(k, { modo });
  return `${k === "corrida" ? esc1("Tipo de atividade", [["corrida", "Corrida"], ["caminhada", "Caminhada"]].map(([v, l]) => [v, l, "tipoRun", S.tipoRun === v])) + esc1("Onde você vai", MODOS_C.corrida.map(([v, l]) => [v, l, "runOnde", modo === v])) : ""}
    ${gps && aqui ? mapaHtml("aqui", [[aqui]]) : ""}
    <button class="btn livre-ini mt2" data-a="livreIni" data-v="${pk}" aria-label="Iniciar ${pk === "bike" ? "pedal" : pk}">${I.play}Iniciar</button>
    ${foraHtml(k) || `<p class="s p2 mt">${!vale(k) && !feitoHoje(k) ? FORA_TX : cFeita(k) ? EXTRA_TX : `Conta a partir de ${cMinTx(k, C).replace(" ", "&nbsp;")}.`}</p>`}
    ${gps && calFixo() ? `<p class="s p2">${medicaoTx()}</p>` : ""}
    <div class="lis mt2">${linha("livreExAbre", "", ex ? I.troca : I.mais, ex ? esc(ex.nome) : "Escolher exercício", ex ? "" : "Opcional")}</div>
    ${(a => a ? `<div class="mt">${a}</div>` : "")(descansoAviso())}
    ${ult.length ? `<h2 class="sech">Últimas</h2><ul class="slista">${ult.map(h => livreLinha(h, k)).join("")}</ul><button class="lk" data-a="livreTodas" data-v="${k}">Ver todas</button>` : ""}`;
}
/* posição atual no mapa antes de começar: só para quem já permitiu a localização; o pedido aparece ao tocar em Iniciar */
let ondeP = null, ondeEm = 0;
function ondeEstou() {
  if (simAnos) return window.POTE_SIM.percurso(0);
  const geo = typeof navigator !== "undefined" && navigator.geolocation;
  if (calFixo() || !geo || window.poteInativo) return null;
  if (Date.now() - ondeEm > 60000) {
    ondeEm = Date.now();
    navigator.permissions?.query({ name: "geolocation" }).then(q => { if (q.state === "granted" || ondeP) geo.getCurrentPosition(p => { const novo = !ondeP; ondeP = [p.coords.latitude, p.coords.longitude]; if (!S.run && S.tela === "treino") novo ? desenhar() : mapaTrajeto("aqui", [[ondeP]]); }, () => {}, { enableHighAccuracy: true, maximumAge: 60000, timeout: 15000 }); }).catch(() => {});
  }
  return ondeP;
}
/* as três saídas para ter um treino: na aba vazia e na folha Novo treino */
function novoOpcoes(pk, limite = true) {
  return `${opcoes([[`data-a="expOpen" data-v="${pk}" data-de="treino"`, I.estrela, "Ver treinos recomendados"], [`data-a="tNovoZero" data-v="${pk}"`, I.editar, "Criar do zero"], ['data-a="linkCola"', I.link, "Receber treino por link"]])}
    ${!limite || temPro() ? "" : semAcesso() ? `<p class="s p2 mt">Criar treinos faz parte dos planos. Os que você já tem continuam aqui. <button class="lk" data-a="reativar">Reativar</button></p>` : `<p class="s p2 mt">Plano Básico: ${nProprios()} de ${LIMITE_FICHAS_BASICAS} treinos seus${limiteDeFichas() ? ". Para criar outro, remova um ou mude de plano." : "."} <button class="lk" data-a="planos">Ver planos</button></p>`}`;
}
/* Treinei essa atividade: escolher o treino feito entre os seus, os recomendados ou um avulso.
   Nada aqui entra nos seus treinos: só fica anotado como o treino feito hoje */
const treineiPks = k => k === "corrida" ? ["corrida", "caminhada"] : [k];
const treineiRecs = k => { if (LIVRES[k]) return []; const meus = trsAtiv(k); return treineiPks(k).flatMap(expOps).filter(r => !meus.some(t => t.orig === r.id) && (temPro() || !recInter(r))); };
const treineiAchar = (k, id) => trsAtiv(k).concat(treineiRecs(k)).find(t => t.id === id);
function treineiTela() {
  const k = S.treineiK, meus = trsAtiv(k), recs = treineiRecs(k);
  const linha = t => `<li><button class="slin tlin" data-a="regFeito" data-v="${k}" data-t="${esc(t.id)}" aria-label="Fiz ${esc(t.nome)}: ${tResumo(t.pk, t.l)}">${ativIco(k)}<span><span class="nm">${esc(t.nome)}</span><span class="s p2">${tResumo(t.pk, t.l)}</span></span>${I.seta}</button></li>`;
  return `<div class="qtopo"><button data-a="treineiVolta" aria-label="Voltar ao Início">${I.voltar}</button></div>
    <h1 tabindex="-1">${"O que você fez?"}</h1><p class="p2">${ativNome(k)} · hoje</p>
    ${meus.length ? `${LIVRES[k] ? '<div class="mt"></div>' : '<h2 class="sech">Seus treinos</h2>'}<ul class="slista">${meus.map(linha).join("")}</ul>` : ""}
    ${recs.length ? `<h2 class="sech">Recomendados</h2><ul class="slista">${recs.map(linha).join("")}</ul>` : ""}
    ${LIVRES[k] ? "" : `<h2 class="sech">Outro treino</h2><ul class="slista"><li><button class="slin tlin" data-a="avAbre" data-v="${k}" aria-label="Montar um treino avulso${FICHAS[k] ? ". Dá para salvar nos seus treinos" : ""}">${I.mais}<span><span class="nm">Montar treino avulso</span>${FICHAS[k] ? '<span class="s p2">Dá para salvar nos seus treinos</span>' : ""}</span>${I.seta}</button></li></ul>`}`;
}
/* registro de treino feito fora do app: conta para a meta, sem valor para a ONG */
const REG_VIROU = "O dia virou enquanto você preenchia. Toque de novo para registrar no dia de hoje.";
const regVirou = () => { const h = diaDoApp(), v = !!T.rgDia && T.rgDia !== h; T.rgDia = h; return v; };
/* quem registra distância pode dizer também o tempo, e aí o ritmo aparece */
const regTempo = (k, m) => ["km", "m"].includes(regCampo(k, m).un);
function regGrava(k, nome, medida, mais = {}) {
  const conta = regConta(k), msg = conta ? "Conta para a meta e o pote fica igual." : "Treino extra: a meta e o pote ficam iguais.";
  const tipo = k === "academia" ? "gym" : k === "corrida" ? "run" : k, antes = fimAntes();
  S.novos.push({ data: DATA_CENARIO.slice(0, 5), dia: DATA_TREINO_ISO, nome, tipo, ong: S.ong, teste: emTeste(), emPausa: !!S.pausa, manual: true, ...(conta ? {} : { extra: true, ...(vale(k) ? {} : { fora: true }) }), medida, ...mais });
  S.ultimoTreino = { nome, valor: 0, ong: S.ong, manual: true, ...(conta ? {} : { extra: true }) };
  const m = MODS.find(q => q.k === k); if (m && conta) T.novoM = { k, i: Math.min(modSem(m), ativMeta(k)) - 1 };
  abreFim(antes, msg);
  S.tela = "inicio"; desenhar(true); toast(conta ? "Treino registrado. Conta para a meta e o pote fica igual." : "Treino extra registrado. A meta e o pote ficam iguais.");
}
/* treino avulso de academia, funcional ou pilates: duração, exercícios, repetições e carga opcional. Não vira treino salvo */
const AV_KG = 999, AV_REPS = 999, AV_SER = 20;
/* o que cada exercício pede: repetições, segundos ou minutos, e a carga só em quem usa peso */
const avRot = x => !x || regDe(x) !== "tempo" ? "Repetições" : x.min ? "Minutos" : "Segundos";
/* listas compridas: mostra um pedaço e abre mais no toque. Busca nova volta ao começo */
const listaN = (k, q, n) => { const L = T.listaN ||= {}; if (!L[k] || L[k].q !== q) L[k] = { q, n }; return L[k].n; };
const listaMais = (k, v, tot) => tot > v ? `<button class="btn b2 mt" data-a="listaMais" data-v="${k}">Mostrar mais (${v} de ${tot})</button>` : "";
function avLista() {
  const k = S.avK, q = T.avPick?.q || "", cat = exsDaAtiv(k), t = norm(q.trim()), nota = x => { const n = norm(x.nome); return !t || n === t ? 0 : n.startsWith(t) ? 1 : 2; };
  const l = cat.filter(passaFiltro).filter(buscaEx(q)).map((x, i) => [x, nota(x), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([x]) => x), v = l.slice(0, listaN("av", q, 25));
  return filtroEx(cat) + (v.length ? `<div class="ex mt">${v.map(x => `<button class="pk" data-a="avPoe" data-v="${esc(x.id)}"><span>${esc(x.nome)}${seloPerigo(x.id)}</span><span class="s p2">${esc(x.grupo.replace("Peso corporal", "Sem carga"))}</span></button>`).join("")}</div>${listaMais("av", v.length, l.length)}` : `<p class="p2 mt2">Nenhum exercício ${q ? "com esse nome" : "com esses filtros"}.</p>`);
}
const avNovo = () => ({ min: "", exs: [{ id: "", ser: "", reps: "", kg: "" }], salvar: false, nome: "" });
function avLer() { const a = T.av; if (!a) return;
  a.min = $("#avMin")?.value ?? a.min; a.nome = $("#avNome")?.value ?? a.nome;
  a.exs.forEach((x, i) => { x.ser = $(`#avS${i}`)?.value ?? x.ser; x.reps = $(`#avR${i}`)?.value ?? x.reps; x.kg = $(`#avK${i}`)?.value ?? x.kg; }); }
function avulsoTela() {
  const k = S.avK, a = T.av || (T.av = avNovo()), c = regCampo(k), ruim = id => T.avCampo === id ? ' aria-invalid="true" aria-describedby="avErr"' : "";
  return `<div class="qtopo"><button data-a="avVolta" aria-label="Voltar à escolha do treino">${I.voltar}</button></div>
    <h1 tabindex="-1">Treino avulso</h1><p class="p2">${ativNome(k)} · hoje</p>
    <label class="rot" for="avMin">Duração (min)</label><input id="avMin" class="campo" inputmode="numeric" autocomplete="off" value="${esc(a.min)}"${ruim("avMin") || ' aria-describedby="avMinD"'}><p class="s p2 mt" id="avMinD">Para contar: pelo menos ${c.min} min.</p>
    <h2 class="sech">Exercícios</h2><p class="s p2">O kg é opcional.</p>
    <ol class="avl">${a.exs.map((x, i) => { const e = x.id && exPor(k, x.id); return `<li class="avx"><div class="avh"><span class="rot">Exercício ${i + 1}</span>${a.exs.length > 1 ? `<button class="ib" data-a="avTira" data-i="${i}" aria-label="Tirar o exercício ${i + 1}">${I.tirar}</button>` : ""}</div>
      <button id="avE${i}" class="campo avesc" data-a="avEscolhe" data-i="${i}" aria-haspopup="dialog" aria-label="Exercício ${i + 1}: ${e ? esc(e.nome) : "escolher"}"${ruim("avE" + i)}><span>${e ? esc(e.nome) : "Escolha o exercício"}</span>${I.desce}</button>
      <div class="avn a3"><div><label class="rot" for="avS${i}">Séries</label><input id="avS${i}" class="campo" inputmode="numeric" autocomplete="off" value="${esc(x.ser || "")}" placeholder="1"${ruim("avS" + i)}></div><div><label class="rot" for="avR${i}">${{ Repetições: "Reps", Minutos: "Min", Segundos: "Seg" }[avRot(e)]}<span class="sr"> (${avRot(e).toLowerCase()} por série)</span></label><input id="avR${i}" class="campo" inputmode="numeric" autocomplete="off" value="${esc(x.reps)}"${ruim("avR" + i)}></div>
      ${e && e.so ? "" : `<div><label class="rot" for="avK${i}">Kg<span class="sr"> (opcional)</span></label><input id="avK${i}" class="campo" inputmode="decimal" autocomplete="off" value="${esc(x.kg)}"${ruim("avK" + i)}></div>`}</div></li>`; }).join("")}</ol>
    <button class="btn b2 mt" data-a="avMais">${I.mais}Adicionar exercício</button>
    <div class="cfg mt2"><span>Salvar nos meus treinos</span><button class="sw" role="switch" aria-checked="${!!a.salvar}" data-a="avSalvar" aria-label="Salvar nos meus treinos"></button></div>
    ${a.salvar ? `<label class="rot" for="avNome">Nome do treino</label><input id="avNome" class="campo" maxlength="40" autocomplete="off" value="${esc(a.nome)}" placeholder="${esc(nomeLivreDaFicha(k, n => `Treino avulso ${n}`))}">` : ""}
    <p class="erro mt" id="avErr" role="alert">${T.avErr || ""}</p>
    <button class="btn mt" data-a="avOk">Registrar treino</button>`;
}
/* ---------- recomendados com as máquinas da Minha academia ----------
   Só quem cadastrou alguma máquina vê diferença. Barra, halteres e peso do corpo toda academia tem: a troca só acontece
   no que pede uma máquina, polia ou Smith que a pessoa não cadastrou */
const exBase = id => EX[FICHA_BASE[id] || id];
const PEDE_MAQUINA = new Set(["mq", "cb", "sm"]), LIVRE_EQ = new Set(["ba", "ez", "ha", "an", "pc"]);
const REC_FORA = /muscle|kipping|burpee|salto|jump|explos|arqueiro|unilateral|pistol|nuca/;
const recTemMaquina = (id, minha) => { const b = exBase(id); return !b || !PEDE_MAQUINA.has(b.equip) || minha.has(exCanon(b.id)); };
/* troca pelo mesmo músculo: primeiro o que as máquinas da pessoa fazem, depois peso livre; de iniciante antes */
function recTroca(id, minha, usados) {
  const x = exBase(id); if (!x) return null;
  const c = BASE.lista.filter(b => podeRecomendar("academia", b) && b.grupo === x.grupo && !usados.has(exCanon(b.id)) && !REC_FORA.test(norm(b.nome)) && (minha.has(exCanon(b.id)) || LIVRE_EQ.has(b.equip)));
  const nota = b => (minha.has(exCanon(b.id)) ? 4 : 0) + (b.nivel === "Iniciante" ? 2 : 0) + (b.registro === "carga" ? 1 : 0);
  const b = c.reduce((m, q) => !m || nota(q) > nota(m) ? q : m, null);
  return b && exCanon(b.id);
}
function recNaAcademia(pk, l) {
  const minha = pk === "academia" ? exsMinhaAcad() : null; if (!minha?.size || l.every(it => recTemMaquina(it.id, minha))) return l;
  const usados = new Set(l.map(it => exCanon(it.id)));
  return l.map(it => { if (recTemMaquina(it.id, minha)) return it; const id = recTroca(it.id, minha, usados); if (!id) return it; usados.add(id); return { id, n: it.ser ? it.ser.length : it.n || 3 }; });
}
/* um treino de corpo todo só com as máquinas cadastradas: um exercício por músculo, do maior para o menor */
function recDasMaquinas() {
  const minha = exsMinhaAcad(), l = [];
  for (const g of ["qu", "pe", "co", "po", "om", "gl", "bi", "tc", "pa", "cr"]) {
    const c = BASE.lista.filter(b => b.grupo === g && b.tipo === "M" && !b.perigo && !b.variacao && PEDE_MAQUINA.has(b.equip) && minha.has(exCanon(b.id)) && !REC_FORA.test(norm(b.nome)));
    const b = c.find(q => q.equip === "mq" && q.nivel === "Iniciante") || c.find(q => q.nivel === "Iniciante") || c[0];
    if (b && l.length < 6) l.push({ id: exCanon(b.id), n: 3 });
  }
  return l.length < 3 ? [] : [{ id: "r-academia-maquinas", pk: "academia", nome: "Com as suas máquinas", por: "Feito para a sua academia", rec: true, maquinas: true, l }];
}
/* ---------- recomendados para a pessoa: objetivo, rumo do peso e experiência do cadastro ----------
   Muda só o que o app sugere; o treino que já está em Meus treinos fica como está. Sem objetivo e experiência, nada muda */
const treinoPerfil = (q = S) => ({ foco: q.obj === "forca" ? "forca" : q.obj && calObj(q.obj), exp: q.exp, nov: q.exp === "nunca" || q.exp === "volta", rumo: S.cal?.perfil?.alvo ? calRumo(S.cal.perfil) : "" });
/* o mesmo músculo, um passo mais difícil (quem treina há mais de 1 ano, fora do Básico) ou mais fácil (quem nunca treinou ou está voltando) */
const REC_DIFICIL = { leg: ["agacha"], gobletkb: ["agacha"], supreto: ["supino-com-pausa-barra"], pux: ["barrafixa"], rembaixa: ["remada-no-banco-inclinado-seal-row-halteres"], remuni: ["remcurv"], desenv: ["desenvolvimento-militar-barra"],
  ele: ["elevacao-lateral-na-polia-polia-cabo"], elevlat: ["elevacao-lateral-na-polia-polia-cabo"], roscadir: ["rosca-inclinada-halteres"], roscamar: ["rosca-martelo-inclinada-halteres"], pulley: ["testa"], flexora: ["stiff"], hipthrust: ["elevacao-pelvica-com-pausa-barra"],
  abd: ["abdominal-canivete-v-up-peso-corporal"], supra: ["abdominal-canivete-v-up-peso-corporal"], prancha: ["prancha-rkc-peso-corporal"], flexao: ["flexao-com-pausa-peso-corporal"], rkb: ["remreneg"], gob: ["agachamento-com-kettlebell-no-rack-kettlebell"],
  agachapc: ["agachamento-bulgaro-peso-corporal"], "remada-australiana-invertida-barra-fixa-paralelas": ["barrafixa"], "mergulho-no-banco-banco": ["mergulho-nas-paralelas-triceps-barra-fixa-paralelas"], pon: ["ponte-com-uma-perna-esticada-peso-corporal"], rol: ["saca-rolhas-corkscrew-peso-corporal"] };
const REC_FACIL = { agacha: ["gobletkb", "extensora"], remcurv: ["remuni", "rembaixa"], testa: ["pulley", "triceps-corda-polia-cabo"], stiff: ["flexora"], flexao: ["flexao-de-joelhos-peso-corporal"], remreneg: ["rkb"], pto: ["prancha"], rol: ["meio-enrolar-half-roll-back-peso-corporal"], "teaser-peso-corporal": ["teaser-com-joelhos-dobrados-peso-corporal"] };
/* o que já nasceu para quem começa não fica mais difícil */
const REC_DE_INICIO = new Set(["Corpo todo leve", "Superiores para começar", "Core para iniciantes", "Rumo à barra fixa"]);
function recNivela(pk, l, P = treinoPerfil()) {
  const mapa = P.exp === "exp" && temPro() ? REC_DIFICIL : P.nov ? REC_FACIL : null; if (!mapa) return l;
  const minha = pk === "academia" ? exsMinhaAcad() : null, usados = new Set(l.map(it => exCanon(it.id))), c = S.cal?.perfil || S.corpo; let mudou = false;
  const pesado = c?.peso && c.altura && c.peso > pesoSaudavel(c.altura)[1] * 1.2;   // bem acima do peso, a puxada continua melhor que a barra fixa
  const r = l.map(it => { const id = (mapa[it.id] || []).find(n => { const b = exBase(n); return b && (podeRecomendar(pk, b, exBase(it.id)) || !b.perigo && FICHAS[pk].exs.some(x => x.id === n)) && !(n === "barrafixa" && pesado) && !usados.has(exCanon(n)) && !riscosDe(pk, { id: n }).length && (!minha?.size || recTemMaquina(n, minha)); });
    if (!id) return it; usados.add(exCanon(id)); mudou = true; return { id, n: it.ser ? it.ser.length : it.n || 3 }; });
  return mudou ? r : l;
}
/* repetições (de, até) e descanso dos exercícios principais e dos que isolam um músculo só */
const REC_DOSE = { forca: [[4, 6, 180], [8, 10, 90]], ganhar: [[6, 10, 120], [10, 15, 90]], perder: [[8, 12, 90], [12, 15, 60]], manter: [[8, 12, 90], [10, 15, 60]], render: [[5, 8, 120], [8, 12, 60]] };
const REC_DOSE_PC = { forca: [5, 8, 120], ganhar: [6, 12, 90], perder: [8, 15, 60], manter: [8, 12, 60], render: [8, 12, 60] };
const REC_TEMPO = { nunca: "00:20", volta: "00:30", ini: "00:40", exp: "01:00" };
const recPrincipal = b => !!b?.secundarios?.length && !["bi", "tc", "pa", "cr", "an", "ab", "ad"].includes(b.grupo);
function recReps(pk, it, P, soReps) {
  const x = exPor(pk, it.id), b = exBase(it.id), reg = x && regDe(x); if (!x || !b || pk === "pilates") return null;
  if (reg === "tempo") return b.grupo === "cr" && REC_TEMPO[P.exp] ? { t: b.nivel === "Iniciante" || P.exp !== "exp" ? REC_TEMPO[P.exp] : "00:30" } : null;
  if (!P.foco) return null;
  if (pk === "funcional") return P.nov ? [8, 10, 60] : P.foco === "perder" ? [12, 15, 45] : P.foco === "forca" || P.foco === "ganhar" ? [8, 10, 90] : [10, 12, 60];
  /* treino rápido: descanso curto não combina com carga máxima, e em casa os exercícios são leves */
  if (soReps && reg === "reps" && b.grupo !== "cr" && b.equip !== "fx") return P.nov ? [8, 12] : [10, 15];
  if (soReps && P.foco === "forca" && !P.nov && recPrincipal(b) && reg !== "reps") return [6, 8];
  if (reg === "reps") return b.grupo === "cr" ? [10, 15, 60] : P.nov ? [6, 10, 90] : REC_DOSE_PC[P.foco];
  const c = recPrincipal(b); if (P.nov) return c ? [10, 12, 90] : [12, 15, 60];
  return P.foco === "forca" && c && P.exp !== "exp" ? [6, 8, 120] : REC_DOSE[P.foco][c ? 0 : 1];
}
/* séries: quem nunca treinou faz menos; quem treina há mais de 1 ano faz uma a mais nos principais, e menos delas quando está secando, porque se recupera pior */
function recDosa(pk, l, P = treinoPerfil(), soReps) {
  if (!FICHAS[pk] || !P.foco && !P.exp) return l;
  let c = 0; const mais = P.exp !== "exp" ? 0 : P.rumo === "menos" ? 1 : 2;
  return l.map((item, i) => {
    const it = copia(itNorm(pk, item)), d = recReps(pk, it, P, soReps); if (!d) return it;
    if (!soReps && pk === "academia" && P.foco) { const n = P.exp === "nunca" && i > 1 ? 2 : P.nov ? 3 : recPrincipal(exBase(it.id)) && c++ < mais ? 4 : P.exp === "exp" ? 3 : it.ser.length;
      it.ser = Array.from({ length: n }, (_, j) => ({ ...it.ser[Math.min(j, it.ser.length - 1)] })); }
    if (d.t) { it.ser.forEach(s => { s.t = d.t; }); return it; }
    it.faixa = true; it.ser.forEach(s => { s.r = String(d[0]); s.r2 = String(d[1]); }); if (!soReps) it.desc = d[2];
    return it;
  });
}
/* primeiro o que combina com o objetivo e com a experiência */
const REC_COMBINA = { forca: /força|barra/, ganhar: /força/, perder: /gordura|energia/, manter: /costas|postura|fôlego/, render: /fôlego|velocidade|5 km|ritmo da prova/ };
const recNota = (r, P = treinoPerfil()) => (REC_COMBINA[P.foco]?.test(r.por) ? 2 : 0) + (P.exp === "exp" && temPro() ? recInter(r) ? 1 : REC_DE_INICIO.has(r.nome) || /começando/.test(r.por) ? -3 : 0 : recInter(r) ? -4 : /começando/.test(r.por) && P.nov ? 1 : 0);
/* "secar ganhando músculo e força": o objetivo já misturado com o peso desejado */
const querTx = q => { if (!q.obj) return ""; const p = S.cal?.perfil; if (p?.alvo) { const t = calPlano({ ...p, obj: calObj(q.obj) })[2]; return t[0].toLowerCase() + t.slice(1); }
  return { forca: "ficar mais forte", gordura: "perder gordura", saude: "ter mais disposição", correr: "correr melhor", massa: "ganhar massa muscular", competir: "treinar para competição" }[q.obj]; };
/* quem quer secar e só faz força ganha uma sugestão de caminhada leve */
const recCaminhada = () => treinoPerfil().rumo === "menos" && !["corrida", "bike", "natacao", "danca", "crosstraining"].some(ativMeta);
/* explorar: o treino base do app e os recomendados, para pôr nos seus treinos */
/* quem treina há menos de 1 ano não recebe treino intermediário feito para outro objetivo. O que já está em Meus treinos continua */
const recServe = (pk, r, P) => !FICHAS[pk] || !P.exp || P.exp === "exp" || !recInter(r) || !!REC_COMBINA[P.foco]?.test(r.por) && !P.nov || trsDe(pk).some(t => t.orig === r.id);
const expOps = pk => (pk === "academia" ? recDasMaquinas() : []).concat([trPadrao(pk)], recsDe(pk)).filter(r => recServe(pk, r, treinoPerfil())).map((r, i) => [r, r.maquinas ? 9 : recNota(r), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(([r]) => {
  const l = recNaAcademia(pk, r.l), a = l === r.l ? r : { ...r, l, ajustado: true }; if (!FICHAS[pk]) return a;
  const P = treinoPerfil(), n = P.exp === "exp" && REC_DE_INICIO.has(r.nome) || r.maquinas ? l : recNivela(pk, l, P), d = recDosa(pk, n, P);
  return d === a.l ? a : { ...a, l: d, ...(n !== l ? { nivel: P.nov ? "Mais fácil" : "Mais difícil" } : {}) }; });
/* corrida e caminhada dividem a aba: fora da Minha semana, o Explorar mostra as duas */
const expPks = (pk, semana) => !semana && (pk === "corrida" || pk === "caminhada") ? ["corrida", "caminhada"] : [pk];
function explorarTela() {
  const pk = S.expK, ts = trsDe(pk), dia = S.expDe === "semana" ? S.semEd?.d : undefined;
  const semana = dia !== undefined;
  return `<div class="qtopo"><button data-a="expVolta" aria-label="${semana ? "Voltar à Minha semana" : "Voltar aos seus treinos"}">${I.voltar}</button></div>
    <h1 tabindex="-1">Recomendados</h1><p class="p2">${persNome(pk)}${semana ? ` · ${capD(dia)}` : ""}${expOps(pk).some(r => r.ajustado || r.maquinas) ? ". Ajustados às máquinas da sua academia" : ""}</p>${FICHAS[pk] && pk !== "pilates" && querTx(S) ? `<p class="p2">Para ${querTx(S)}${pk === "academia" && recCaminhada() ? ". Some 1 ou 2 caminhadas leves na semana" : ""}.</p>` : ""}
    ${temDistanciaSimulada(ativDe(pk)) ? `<p class="s p2 mt">${medicaoTx()}</p>` : ""}
    ${expPks(pk, semana).map((gk, _, gs) => `${gs.length > 1 ? `<h2 class="sech">${persNome(gk)}</h2>` : ""}${expOps(gk).map(r => {
      const pk = gk, ts = trsDe(gk), salvo = ts.find(t => t.orig === r.id);
      const pendente = semana && semRascunho().fichas?.find(t => t.orig === r.id);
      const ficha = salvo || pendente || r, nm = esc(ficha.nome), trava = !temPro() && recInter(r) && !salvo && !pendente;
      return `<section class="ts r" aria-label="${nm}"><div class="tsh"><h2>${nm}</h2>${salvo ? `<span class="mrc salvo">${I.certo}Nos seus treinos</span>` : ""}</div>
        <p class="s p2 mt">${tResumo(pk, ficha.l)}${ficha === r ? ` · ${r.por}` : ""}${ficha === r && r.nivel ? ` · ${r.nivel}` : r.rec ? ` · ${recInter(r) ? "Intermediário" : "Iniciante"}` : ""}</p><p class="s mt tnm">${esc(tNomes(pk, ficha.l))}</p><button class="lk" data-a="verExs" data-k="${pk}" data-v="${ficha.id}" aria-label="Ver os exercícios de ${nm}">Ver ${FICHAS[pk] ? "exercícios" : "etapas"}</button>
        ${trava ? `<p class="s p2 mt">No Básico, os treinos prontos são os de iniciante.</p><button class="btn b2 mt" data-a="planos" aria-label="Ver planos para usar ${nm}">Ver planos</button>`
          : semana ? `<button class="btn mt" data-a="expAdd" data-v="${r.id}" aria-label="Escolher ${nm} para ${DIAS_L[dia]}">Escolher este treino</button>`
          : salvo ? `<button class="btn mt" data-a="tComeca" data-v="${salvo.id}" aria-label="Começar agora: ${nm}">Começar agora</button>
          <button class="lk mt" style="color:var(--erro)" data-a="expTira" data-v="${r.id}" aria-label="Remover ${nm} dos seus treinos">Remover dos meus treinos</button>`
          : `<button class="btn b2 mt" data-a="expAdd" data-v="${r.id}" aria-label="Adicionar ${nm} aos meus treinos">${I.mais}Adicionar aos meus treinos</button>`}</section>`; }).join("")}`).join("")}`;
}
