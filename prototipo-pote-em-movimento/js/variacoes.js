/* ---------- movimentos e variações ----------
   A base tem um item por variação. Na tela, cada movimento aparece uma vez só, e a pessoa escolhe equipamento, posição e jeito de fazer.
   Os códigos dos exercícios não mudam: treinos e históricos salvos continuam valendo. */
const VAR_LIGA = new Set(["com", "sem", "no", "na", "nos", "nas", "em", "do", "da", "a", "só", "por", "abraçando", "alternando", "alternado", "alternada", "unilateral", "sentado", "ajoelhado", "meio", "lento", "lenta", "assistido", "assistida", "um", "saindo", "máquina"]);
/* nomes gerais demais para juntar outros exercícios embaixo */
const VAR_SOLTOS = new Set(["Remada", "Elevação", "Abdominal", "Rosca", "Rotação", "Extensão", "Flexão Plantar", "Corrida", "Caminhada", "Salto", "Ponte", "Clean", "Snatch", "Alongamento", "Bicicleta", "Panturrilha", "Subida", "Natação", "Hidroginástica", "Ginástica Aeróbica", "Cross Training"]);
/* variações cujo movimento tem outro nome entre os básicos */
const VAR_MESMO = { Supino: "Supino Reto", Crucifixo: "Crucifixo Reto", "Agachamento Livre": "Agachamento" };
const VAR_IGUAL = /(Lado Contrário|Ombro Contrário|Mão Contrária|Perna que Trabalha)/;
const VAR_PESO = /(^| )(?:(?:com|e|no|na) )?(?:(um|uma|dois|duas) )?(halter(?:es)?|kettlebells?|barra ez|barra hexagonal|barra|saco de areia|saco búlgaro|anilha|medicine ball|landmine|clavas?|macebell|elástico|polia|smith|mochila|colete de peso|trx)(?= |$)/;
const varClasse = t => "PBK".includes(t) ? t : "F";
/* a montagem para de tempos em tempos (yield): com o app parado, ela anda aos pedaços e não segura o toque. Quem precisa dela na hora termina de uma vez */
let FAMS = null, famsObra = null;
function fams() { while (!FAMS) famsAnda(); return FAMS; }
function famsAnda() { const p = (famsObra ||= famsMonta()).next(); if (p.done) { FAMS = p.value; famsObra = null; } }
function* famsMonta() {
  const L = BASE.lista, tem = new Set(L.map(e => varClasse(e.tipo) + e.nome).concat(L.filter(e => e.variacao).map(e => varClasse(e.tipo) + e.variacao))), raizes = new Map();
  /* sobe do nome completo até o movimento: "Afundo Reverso no Deslizante" fica dentro de "Afundo Reverso" */
  const raiz = (c, nome) => {
    const g = c + nome; if (raizes.has(g)) return raizes.get(g);
    const p = nome.split(" "); let r = nome;
    for (let i = p.length - 1; i > 0; i--) {
      const a = p.slice(0, i).join(" ");
      if (/^Saltos?$/.test(p[i + 1] || "")) continue;
      if (a.endsWith(":") ? tem.has(c + a.slice(0, -1)) : VAR_LIGA.has(p[i].toLowerCase()) && tem.has(c + a) && !VAR_SOLTOS.has(a)) { r = raiz(c, a.replace(/:$/, "")); break; }
    }
    raizes.set(g, r); return r;
  };
  const M = new Map(), de = {}; let n = 0;
  for (const e of L) {
    if (++n % 50 === 0) yield;
    const c = varClasse(e.tipo), junto = e.variacao && e.nome.startsWith(e.variacao + " e ") && e.nome.slice(e.variacao.length + 3).match(/^(Desenvolvimento|Rosca Martelo|Rosca|Elevação Lateral|Elevação Frontal|Giro de Tronco|Remada)/);
    const mov = junto ? `${e.variacao} e ${junto[0]}` : e.variacao || e.nome;
    /* supino e crucifixo: o ângulo do banco é outro exercício */
    const banco = VAR_MESMO[e.variacao] && (e.jeito || "").match(/^no Banco (Inclinado|Declinado|Reto)$/);
    let r = junto ? mov : raiz(c, mov); const nome = banco ? `${e.variacao} ${banco[1]}` : c === "F" && VAR_MESMO[r] || r, k = c + nome;
    const f = M.get(k) || M.set(k, { k, nome: frase(nome), itens: [] }).get(k);
    let resto = e.nome.startsWith(r) ? e.nome.slice(r.length).replace(/^:/, "").trim() : e.nome.replace(` na ${r}`, ""), jei = "", peso = resto;
    if (e.variacao && !junto) { const m = e.variacao.slice(r.length).replace(/^:/, "").trim(), j = e.jeito || ""; jei = [m, j].filter(Boolean).join(" "); peso = resto.slice(jei.length).trim(); if (banco) jei = ""; }
    const q = peso.toLowerCase().match(VAR_PESO);
    let pos = "";
    if (q) { const fora = (peso.slice(0, q.index) + " " + peso.slice(q.index + q[0].length)).replace(/\s+/g, " ").trim(); pos = fora; if (!e.variacao) { pos = ""; jei = fora; } else if (q[2]) pos = (/^u/.test(q[2]) ? "Um" : "Dois") + (fora ? " " + fora : ""); }
    else if (e.variacao && e.nome.startsWith(r)) pos = peso; else jei = peso;
    if (/^(Clean|Snatch)$/.test(r) && !jei) { jei = pos; pos = ""; }
    const it = { id: e.id, e, eq: e.equip, pos: pos.toLowerCase(), jei: jei.toLowerCase().replace(/^com /, ""), pt: pos, jt: jei.replace(/^com /, "") };
    f.itens.push(it); de[e.id] = { f, it };
  }
  for (const f of M.values()) {
    if (++n % 50 === 0) yield;
    /* sem dizer onde fica o peso, o básico é o comum: ao lado do corpo ou nas costas */
    const pernas = f.itens.some(i => i.pos.endsWith("no peito") && i.e.variacao);
    /* quase iguais: o lado da perna não vira outra opção */
    f.itens = f.itens.filter(it => {
      if (!it.e.variacao || !VAR_IGUAL.test(it.e.nome)) return true;
      const alvo = /alto/.test(it.pos) ? /^(um )?no alto$/ : /ombro/.test(it.pos) ? /^(em um ombro|no ombro)$/ : /^de um lado$/, o = f.itens.find(x => x !== it && x.eq === it.eq && x.jei === it.jei && alvo.test(x.pos) && !VAR_IGUAL.test(x.e.nome));
      if (o) { de[it.id] = { f, it: o }; return false; }
      /* sem par igual, fica com o nome simples do lado: a pessoa escolhe a perna */
      it.pt = /alto/.test(it.pos) ? "um no alto" : /ombro/.test(it.pos) ? "em um ombro" : /mão/.test(it.pos) ? "com uma mão" : "de um lado"; it.pos = it.pt; it.lado = true;
      return true;
    });
    f.itens = f.itens.filter((it, n) => { const o = it.lado && f.itens.find((x, m) => m < n && x.eq === it.eq && x.jei === it.jei && x.pos === it.pos); if (o) de[it.id] = { f, it: o }; return !o; });
    const vistos = new Set();
    f.itens.forEach(it => {
      if (pernas && !it.pos && !it.jei && ["ha", "kb"].includes(it.eq)) it.pos = it.pt = "ao lado";
      if (pernas && !it.pos && ["ba", "sm"].includes(it.eq)) it.pos = it.pt = "nas costas";
      let g = it.eq + "|" + it.pos + "|" + it.jei;
      if (vistos.has(g)) { it.pt = it.e.nome.slice(f.nome.length).trim() || it.e.nivel; it.pos = it.pt.toLowerCase(); g = it.eq + "|" + it.pos + "|" + it.jei; }
      if (vistos.has(g)) it.rep = true;
      vistos.add(g);
    });
  }
  return { M, de };
}
const famDe = id => fams().de[FICHA_BASE[id] || id];
/* as variações que a atividade oferece, com o código que o app usa (a ficha padrão tem códigos próprios) */
function famOps(k, f, atual) {
  return f.itens.map(it => {
    const id = exCanon(it.id), daFicha = FICHAS[k].exs.some(x => x.id === id);
    return daFicha || id === atual || id === it.id && (it.e.tipo === "K" ? cardioDe(it.e).includes(k) : daAtiv(k, it.e) || it.e.tipo === "B") ? { ...it, id } : null;
  }).filter(Boolean);
}
const EQ_CURTO = { pc: "Sem carga" }, eqCurto = e => EQ_CURTO[e.equip] || e.equipNome.split("/")[0];
/* o que o nome diz além do movimento: "Halter no peito", "Do degrau com halter no peito" */
function varTx(id) {
  const e = EX[FICHA_BASE[id] || id], d = e && famDe(e.id); if (!d) return "";
  const it = d.f.itens.find(i => i.id === e.id), eq = eqCurto(e), n = norm(frase(e.nome)), fn = norm(d.f.nome);
  let resto = n.startsWith(fn) ? e.nome.slice(d.f.nome.length) : e.variacao && e.nome.startsWith(e.variacao) ? e.nome.slice(e.variacao.length) : d.it.jt || "";
  resto = frase(resto.replace(/^:/, "").trim().replace(/^(com|e) /i, "").replace(/^./, c => c.toUpperCase()));
  if (!resto) return it?.pt ? `${eq} ${it.pt}` : eq;
  return VAR_PESO.test(norm(resto).replace("elastico", "elástico").replace("bulgaro", "búlgaro")) || norm(resto + " " + d.f.nome).includes(norm(eq).split(" ")[0]) ? resto : `${resto} · ${eq}`;
}
/* nome curto no treino quando o movimento tem variações; senão, o nome de sempre */
const movDe = (k, x) => { const d = famDe(x.id); return d && famOps(k, d.f, x.id).length > 1 ? { nome: d.f.nome, varia: varTx(x.id), f: d.f } : { nome: x.nome, varia: "", f: null }; };
/* uma linha: o que esta opção muda no corpo */
const VAR_EFEITO = [
  [/pausa|parado (na|em|no)/, "Mais tempo de esforço, menos carga"], [/4 segundos|lent/, "Descida controlada, menos carga"], [/um e meio/, "Mais repetições no ponto difícil"],
  [/do degrau|pé da frente elevado|déficit/, "Desce mais, mais glúteo"], [/no deslizante/, "Movimento contínuo, mais controle"], [/joelho alto/, "Mais equilíbrio"],
  [/meio ajoelhado|ajoelhado/, "Mais abdômen, sem ajuda das pernas"], [/sentado/, "Menos balanço do corpo"], [/em um pé|uma perna/, "Mais equilíbrio, uma perna por vez"],
  [/no alto/, "Mais ombro e abdômen, menos carga"], [/de um lado|em um ombro|contrári|em uma mão|com uma mão|em um braço|unilateral/, "Um lado por vez, mais abdômen"],
  [/no peito|à frente|nos cotovelos|abraçando/, "Mais abdômen, tronco mais reto", 1], [/nos ombros/, "Mais abdômen, tronco mais reto", 1], [/ao lado/, "Mais fácil de equilibrar", 1], [/nas costas/, "Aceita mais carga", 1],
  [/bola suíça|bosu|equilíbrio/, "Menos estável, mais abdômen"]];
const VAR_EFEITO_EQ = { mq: "Caminho guiado, mais estável", sm: "Caminho guiado, mais estável", el: "Fica mais pesado no fim do movimento", cb: "Carga igual do começo ao fim" };
function varEfeito(it) {
  const tx = `${it.jei} ${it.pos}`, perna = ["qu", "gl", "po", "ad", "ab"].includes(it.e.grupo), r = VAR_EFEITO.find(([re, , so]) => re.test(tx) && (!so || perna));
  if (r) return r[1];
  if (VAR_EFEITO_EQ[it.eq]) return VAR_EFEITO_EQ[it.eq];
  const s = it.e.secundariosNomes || []; return s.length ? `Também trabalha ${listaE(s.slice(0, 2).map(q => q.toLowerCase()))}` : it.e.grupoNome;
}
/* lista curta: uma linha por movimento. Quem digita uma variação vê e adiciona essa variação */
const VAR_ACESSORIO = new Set(["md", "bs", "bo", "trx", "ag", "bc"]);   // bola, bosu, TRX, argola e banco
const ehAcessorio = r => VAR_ACESSORIO.has(EX[FICHA_BASE[r.id] || r.id]?.equip);
function movLinhas(k, c, q, usados) {
  const R = new Map(), t = norm(String(q || "").trim()), ps = palavrasBusca(q), grupo = ps.length && Object.values(BASE.GRUPOS || {}).some(g => ps.every(p => norm(g).includes(p)));
  c.forEach(e => {
    const d = famDe(e.id);
    if (!d) return void R.set("u" + e.id, { e, id: e.id });
    const id = exCanon(d.it.id); if (R.has(d.f.k) || id !== e.id && usados?.has(id)) return;
    R.set(d.f.k, { e, id, f: d.f });
  });
  /* sem pedir uma variação pelo nome, o movimento abre no jeito básico: Flexão abre sem carga, e não com medicine ball */
  R.forEach(r => { if (!r.f || norm(r.e.nome) === norm(r.f.nome) || ps.some(p => !norm(r.f.nome).includes(p))) return;
    const b = famOps(k, r.f).find(i => i.eq === "pc" && !i.e.perigo && !i.jei && !i.pos && !usados?.has(i.id)); if (b && ehAcessorio(r)) { r.e = b.e; r.id = b.id; } });
  const L = [...R.values()]; if (!t || grupo) return L;
  const nota = r => { const n = norm(r.f ? r.f.nome : r.e.nome); return (n === t ? r.f && ehAcessorio(r) ? 1.5 : 0 : n.startsWith(t) ? r.id === "flexao" ? .5 : 1 : ps.length && ps.every(p => n.includes(p)) ? 2 : 3) * 2 + (perigoDe(r.id) ? 1 : 0); };
  return L.map((r, i) => ({ r, i, n: nota(r) })).sort((a, b) => a.n - b.n || a.i - b.i).map(q => q.r);
}
const nomeCheio = id => { const e = EX[FICHA_BASE[id] || id], n = exName(e.id), v = eqCurto(e); return VAR_PESO.test(e.nome.toLowerCase()) || norm(n).includes(norm(v).split(" ")[0]) ? n : `${n} · ${v}`; };
/* os passos de um exercício, com o aviso dos perigosos */
const comoHtml = x => `${avisoPerigo(x.id)}<ol class="pas">${x.passos.map(p => `<li>${esc(p)}</li>`).join("")}</ol>`;
function movLinha(k, r, a, o = {}) {
  const ico = o.troca ? I.troca : I.mais, vb = o.troca ? "Trocar por" : "Adicionar", selo = seloPerigo(r.id), varios = r.f && famOps(k, r.f).length > 1, e = r.e;
  const nota = o.nota ? `<span class="s p2"> · ${o.nota}</span>` : "";
  if (!varios && e.grupo === "Criado por você") return `<div class="vl"><button class="pk" data-a="${a}" data-v="${esc(r.id)}" aria-label="${vb} ${esc(e.nome)}"><span>${esc(e.nome)}</span><span class="s p2">${esc(e.grupo)}</span></button><button class="mais" data-a="exPropAbre" data-v="${esc(r.id)}" aria-label="Editar ${esc(e.nome)}">${IC_LAPIS}</button></div>`;
  const como = nm => exPor(k, r.id)?.passos?.length ? `<button class="como" data-a="comoLista" data-k="${k}" data-v="${esc(r.id)}" aria-expanded="false" aria-label="Como fazer ${esc(nm)}">${I.play}</button>` : "";
  if (!varios) return `<div class="vl"><button class="pk" data-a="${a}" data-v="${esc(r.id)}" aria-label="${vb} ${esc(e.nome)}"><span>${esc(e.nome)}${selo}</span><span class="s p2">${esc(e.grupo.replace("Peso corporal", "Sem carga"))}${nota}</span></button>${como(e.nome)}<button class="mais" data-a="${a}" data-v="${esc(r.id)}" aria-hidden="true" tabindex="-1">${ico}</button></div>`;
  const b = EX[FICHA_BASE[r.id] || r.id];
  return `<div class="vl"><button class="pk" data-a="vAbre" data-m="${esc(r.id)}" aria-label="${esc(r.f.nome)}: escolher a variação"><span>${esc(r.f.nome)}${selo}</span><span class="s p2">${b.grupoNome} · ${esc(varTx(r.id))}${nota}</span></button>${como(nomeCheio(r.id))}<button class="mais" data-a="${a}" data-v="${esc(r.id)}" aria-label="${vb} ${esc(nomeCheio(r.id))}">${ico}</button></div>`;
}
/* escolher a variação: cada opção já leva para uma combinação que existe na base */
const VAR_MAX = 8;
function varEscolha(k, id, atual) {
  const d = famDe(id); if (!d) return null;
  const alvo = exCanon(d.it.id), L = famOps(k, d.f, atual), s = L.find(i => i.id === alvo) || L.find(i => i.id === id) || L[0]; if (!s) return null;
  const unicos = (l, c) => [...new Set(l.map(i => i[c]))], quero = (l, ...cs) => { for (const f of cs) { const o = l.filter(f); if (o.length) return o.find(i => !i.e.perigo) || o[0]; } return l.find(i => !i.e.perigo) || l[0]; };
  const mEq = L.filter(i => i.eq === s.eq), mPos = mEq.filter(i => i.pos === s.pos);
  const eqs = unicos(L, "eq").map(v => { const l = L.filter(i => i.eq === v); return { l, tx: eqCurto(l[0].e), on: v === s.eq, ir: v === s.eq ? s : quero(l, i => i.pos === s.pos && i.jei === s.jei, i => i.jei === s.jei, i => i.pos === s.pos) }; });
  const comum = mEq.some(i => !i.pos && !i.jei);
  const poss = unicos(mEq, "pos").map(v => { const l = mEq.filter(i => i.pos === v); return { l, tx: v ? cap(frase(cap(l[0].pt))) : comum ? "Normal" : "Outras", on: v === s.pos, ir: v === s.pos ? s : quero(l, i => i.jei === s.jei, i => !i.jei) }; }).sort((a, b) => (a.tx === "Outras") - (b.tx === "Outras"));
  const pt = mEq.map(i => i.pos).join("|"), tPos = /segundos|um e meio|metade|baixando|repetições/.test(pt) ? "Ritmo" : /(^|\|| )(no peito|nos ombros|no ombro|ao lado|nas costas|à frente|no alto|de um lado|em um ombro)/.test(pt) ? "Posição do peso" : "Como segurar";
  const jeis = unicos(mPos, "jei").map(v => { const l = mPos.filter(i => i.jei === v); return { l, tx: v ? cap(frase(cap(l[0].jt))) : "Normal", on: v === s.jei, ir: v === s.jei ? s : l[0] }; });
  const grupo = (t, c, os) => {
    if (os.length < 2) return "";
    const tudo = c === "eq" || T.vTudo?.[c] || os.length <= VAR_MAX + 1, ver = tudo ? os : os.filter((o, i) => i < VAR_MAX || o.on);
    return `<h2 class="vh" id="v-${c}">${t}</h2><div class="esc${c === "eq" ? " rolo" : ""}" role="group" aria-labelledby="v-${c}">${ver.map(o => `<button data-a="vPoe" data-k="${c}" data-v="${esc(o.ir.id)}" aria-pressed="${o.on}">${esc(o.tx)}${o.l.every(i => i.e.perigo) ? seloPerigo(o.l[0].id) : ""}</button>`).join("")}${tudo ? "" : `<button data-a="vMais" data-k="${c}">Mais ${os.length - ver.length}</button>`}</div>`;
  };
  return { s, f: d.f, grupo: s.e.grupoNome, html: `${grupo("Equipamento", "eq", eqs)}${grupo(tPos, "pos", poss)}${grupo("Jeito de fazer", "jei", jeis)}
    <div class="vr" role="status"><b>${esc(nomeCheio(s.id))}</b><span class="p2">${varEfeito(s)}</span></div>${avisoPerigo(s.id)}${exPor(k, s.id)?.passos?.length ? `<div class="verexs"><details><summary><span><b>Como fazer</b></span>${I.desce}</summary><ol class="pas">${exPor(k, s.id).passos.map(p => `<li>${esc(p)}</li>`).join("")}</ol></details></div>` : ""}` };
}
/* trocar só a variação guarda o plano: séries, repetições, descanso e nota. A carga recomeça, porque cada variação tem a sua */
function itVaria(k, velho, x) {
  const it = itPadrao(x), a = velho && exPor(k, velho.id), da = a && famDe(a.id), dx = famDe(x.id);
  if (!da || !dx || da.f !== dx.f || !velho.ser || regDe(a) !== regDe(x)) return it;
  return { ...it, desc: velho.desc, faixa: velho.faixa, ...(velho.bi ? { bi: velho.bi } : {}), ser: velho.ser.map((s, i) => ({ ...s, ...(regDe(x) === "carga" ? { kg: it.ser[Math.min(i, it.ser.length - 1)]?.kg || "" } : {}) })) };
}
/* evolução: as variações do mesmo movimento que já têm registro; cada uma com o seu gráfico */
function varsComHist(x, acha) {
  const d = famDe(x.id); if (!d) return [x];
  const ids = new Set([x.id, ...Object.keys(cargasSalvas()), ...EXS.map(q => q.id)]);
  return [...ids].filter(id => famDe(id)?.f === d.f).map(id => id === x.id ? x : acha(id)).filter(q => q && (q.id === x.id || histDe(q).length));
}
/* monta os movimentos com o app parado, para a primeira lista abrir na hora */
if (typeof requestIdleCallback === "function") {
  const aosPoucos = prazo => { while (!FAMS && prazo.timeRemaining() > 4) famsAnda(); if (!FAMS) requestIdleCallback(aosPoucos); };
  requestIdleCallback(aosPoucos);
}
