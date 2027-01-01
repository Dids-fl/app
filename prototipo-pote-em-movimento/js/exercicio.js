/* ---------- limitações: o que cada exercício pede de joelho, ombro e lombar ---------- */
const LIM_NOME = { joelho: "o joelho", ombro: "o ombro", lombar: "a lombar" };
/* "a, b e c" */
const listaE = l => l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l.at(-1)}`;
const RISCO_IDS = { joelho: ["boxjump", "burpee", "passadapc", "pularcorda", "thrusterha", "wallball"], ombro: ["burpee", "thrusterha", "wallball", "slamball"], lombar: ["terra", "stiff", "kbswing", "remcurv", "hiperlomb", "cleankb"] };
/* grupo principal que pede a região; para a lombar, também quando ela trabalha como secundária */
const RISCO_G = { joelho: ["qu"], ombro: ["om", "pe"], lombar: ["lo"] };
/* movimentos que dobram o joelho com carga, qualquer que seja o grupo principal */
/* movimentos que levam o braço acima da cabeça ou empurram com o peso do corpo */
const RISCO_OMBRO = /flexao|mergulho|paralela|desenvolv|supino|crucifixo|voador|crossover|elevacao lateral|elevacao frontal|nuca|arnold|frances|pullover|barra fixa|remada alta|pegada aberta|handstand|parada de mao|arranco|snatch|thruster|wall ball|burpee|landmine|muscle|lever|argolas|no alto|cluster|jerk|high pull|clean and press|subir na corda|chest-to-bar|planche|manna|coreano|parada de cabeca|bandeira|log press|arado|^vela$|cisne mergulho|antebracos na parede|tripe de cabeca|corvo|pike|kayak|caiaque|volei|tennis|natacao|cruz de ferro|maltesa|hefesto|stalder|moinho|clava|macebell|saco bulgaro|golfinho|^escorpiao$|antebracos livre|pressao nos bracos|selvagem|^balanca$|^pendulo$|^galo$|vagalume|oito angulos|espacate no ar|na regua|^tenis$|padel|handebol|jiu-jitsu|^judo$|escalada em|surfe|escalador vertical|ergometro de braco|prancha baixa|barra de braco|soco|gancho|volta ao mundo|kettlebell de fundo|cachorro filhote|suspensao invertida|cruz invertida|varrida com saco|puxada alta|invertidos?( |$)|rolamento (ajoelhado|em pe|ate|parado|com um braco)|elevacao em [ty]|squash|badminton|peteca|frescobol|pickleball|beisebol|polo aquatico|canoa|remo em barco|kitesurf|bodyboard|luta olimpica|aikido|boxe no ar|estrelinha|bracos em [ty]|saudacao|sacar a espada|cachorro virado|braco no alto/;
const RISCO_JOELHO = /agach|afundo|avanco|passada|leg press|salto|jump|bulgar|pistol|step|subida|lunge|squat|hack|sissy|thruster|corrida|^corda |subid|trilha|pato|bounding|hop|tiros|patinac|guerreiro|dragao|camarao|cossaco|zigue|polichinelo com|joelho alto|cadeira de ioga|yoke|^queda|futebol|basquete|^volei|tennis|escada|funk|muay|^heroi|carioca|trovao|lotus|^galo$|^embriao$|ra de ioga|cadeira torcida|^tenis$|padel|handebol|futevolei|jiu-jitsu|^judo$|karate|surfe|-skip|vai e vem|tres apoios|atletica|no deslizante$|prancha de equilibrio|chute circular|cavalgada|cadeira de pilates|mountain bike|bambole|pular corda|salto no reformer|joelhada|chute |barra de bale|futsal|badminton|squash|pickleball|rugbi|skate|hoquei|kickboxing|krav|kung fu|aikido|luta olimpica|capoeira|bmx|esgrima|frevo|obstaculo|triatlo|wall ball|deusa|cross training: /;
/* movimentos que carregam a lombar mesmo quando ela não aparece entre os músculos */
const RISCO_LOMBAR = /stiff|terra com |levantamento terra|terra romeno|terra e remada|terra com saco|bom dia|swing|\bclean\b|snatch|saco de areia|pedra|yoke|camelo|cisne mergulho|rocking|jefferson|kang|terra de |carregar barril|roda de conan|rei pombo|bastao invertido|ponte alta|^escorpiao$|pressao nas orelhas|^embriao$|escavar|surfe|^judo$|jiu-jitsu|selvagem|remada com macebell|remada balistica com|terra em uma perna|carregar pneu|martelo com clava|varrida com saco|chicote com|lavadeira|remada curvada|remada a partir|remada com um pe|tronco inclinado|para-brisa|lenhador|rotacao de tronco|rotacao russa|puxada alta|descida da coluna com peso|panqueca com peso|luta olimpica|rugbi|faxina|jardinagem|empurrar treno|puxar treno/;
function riscosDe(pk, it) {
  if (!FICHAS[pk] || !S.saude?.lim?.length) return [];
  const id = it.id, b = EX[FICHA_BASE[id] || id]; if (!b) return [];
  return S.saude.lim.filter(l => (RISCO_IDS[l] || []).includes(b.id) || (RISCO_G[l] || []).includes(b.grupo) || (l === "lombar" && (b.secundarios || []).includes("lo"))
    || (l === "joelho" && ((b.secundarios || []).includes("qu") || RISCO_JOELHO.test(norm(b.nome))))
    || (l === "lombar" && RISCO_LOMBAR.test(norm(b.nome)))
    || (l === "ombro" && RISCO_OMBRO.test(norm(b.nome))));
}
/* troca sugerida: um exercício da mesma atividade e do mesmo grupo muscular que não usa a região */
function altSegura(pk, itens, i) {
  const x = EX[FICHA_BASE[itens[i].id] || itens[i].id], usados = new Set(itens.map(it => exCanon(it.id)));
  if (!x) return null;
  /* só sugere troca do mesmo grupo muscular; sem uma, o item fica só desmarcado. O grupo vem primeiro na conta: a base tem milhares de itens */
  return exsDaAtiv(pk).find(e => {
    const b = EX[FICHA_BASE[e.id] || e.id];
    return b && b.grupo === x.grupo && !usados.has(e.id) && podeRecomendar(pk, b, x) && !riscosDe(pk, { id: e.id }).length && !/muscle|kipping|burpee|sprawl|salto|jump|explos|arqueiro/.test(norm(e.nome));
  })?.id || null;
}
const revItens = t => t.l.map((it, i) => T.revTroca?.[i] ? { ...it, id: T.revTroca[i] } : it);
function revisaoAbre() {
  const t = T.revisaoTreino, itens = revItens(t), desm = T.revDesm;
  const lk = S.saude.lim.filter(l => LIM_NOME[l]), outras = S.saude.lim.filter(l => !LIM_NOME[l]);
  const usadas = lk.filter(l => itens.some(it => riscosDe(t.pk, it).includes(l)));
  const temTroca = itens.some((it, i) => riscosDe(t.pk, it).length && altSegura(t.pk, itens, i)), trocou = Object.keys(T.revTroca || {}).length;
  abrir("Revise o treino antes de começar", `<p class="mt"><b>${esc(t.nome)}</b> · ${esc(listaE(S.saude.lim))}</p>
    <p class="s p2 mt">${FICHAS[t.pk] && usadas.length ? `Os itens que usam ${usadas.map(l => LIM_NOME[l]).join(" ou ")} começam desmarcados. Marque o que quiser fazer${temTroca ? ", ou troque por outro exercício neste treino" : ""}.`
      : FICHAS[t.pk] && lk.length ? `${trocou ? "Com a troca, nenhum item" : "Nenhum item"} deste treino usa ${lk.map(l => LIM_NOME[l]).join(" ou ")}. Desmarque o que preferir pular.` : "Desmarque o que prefere pular neste treino."}</p>
    ${outras.length ? `<p class="s p2 mt">O app não reconhece ${esc(listaE(outras.map(o => `“${o}”`)))} nos exercícios: confira você mesmo os itens que ${outras.length === 1 ? "usam essa região" : "usam essas regiões"}.</p>` : ""}
    <fieldset class="rev-ficha mt"><legend class="sr">Itens do treino</legend>
      ${itens.map((item, i) => {
        const info = itInfo(t.pk, item), rs = riscosDe(t.pk, item), alt = rs.length ? altSegura(t.pk, itens, i) : null;
        const marcado = desm ? !desm.includes(i) : !rs.length;
        return `<label><input type="checkbox" data-f="revItem" value="${i}" ${marcado ? "checked" : ""}><span>${esc(info.nome)}${FICHAS[t.pk] ? seloPerigo(item.id) : ""}${rs.length ? `<span class="risco">Usa ${rs.map(l => LIM_NOME[l] || l).join(" e ")}</span>` : T.revTroca?.[i] ? '<span class="s p2" style="display:block">Troca deste treino</span>' : ""}</span></label>
          ${FICHAS[t.pk] && info.passos ? `<details class="gl rcomo"><summary>Como fazer<span class="sr"> ${esc(info.nome)}</span></summary><ol class="pas">${info.passos.map(p => `<li>${p}</li>`).join("")}</ol></details>` : ""}
          ${alt ? `<button class="lk s rtroca" data-a="revTroca" data-i="${i}">Trocar por ${esc(exPor(t.pk, alt).nome)}</button>` : rs.length && !T.revTroca?.[i] ? `<p class="s p2 rtroca">Não há troca do mesmo grupo muscular que poupe ${rs.map(l => LIM_NOME[l] || "essa região").join(" e ")}.</p>` : ""}`;
      }).join("")}</fieldset>
    <p class="s mt" id="rev-erro" role="status" hidden>Selecione pelo menos um item para começar.</p>
    <button class="btn mt" data-a="tRevisado">Iniciar com a seleção</button>
    <button class="btn b2 mt" data-a="fechar">Voltar</button>`);
}

/* ---------- programas recomendados: o mesmo motor no cadastro e no Refazer, e os treinos entram em Meus treinos ---------- */
const PROGS = {
  "Corpo todo A/B": ["academia", [["Corpo todo A", [["gobletkb", 3], ["remuni", 3], ["supreto", 3], ["desenv", 3], ["prancha", 3]]], ["Corpo todo B", null]]],
  "Superior/Inferior": ["academia", [["Superior", [["supreto", 3], ["pux", 3], ["desenv", 3], ["rembaixa", 3], ["roscadir", 3], ["pulley", 3]]], ["Inferior", [["agacha", 3], ["leg", 3], ["flexora", 3], ["hipthrust", 3], ["pantu", 3]]]]],
  "A·B·C": ["academia", [["A: peito e tríceps", [["supreto", 4], ["sup", 3], ["cruci", 3], ["pulley", 3], ["testa", 3]]], ["B: costas e bíceps", [["pux", 4], ["remcurv", 3], ["rembaixa", 3], ["roscadir", 3], ["roscamar", 3]]], ["C: pernas e ombros", [["agacha", 4], ["leg", 3], ["extensora", 3], ["flexora", 3], ["desenv", 3], ["ele", 3]]]]],
  "Push·Pull·Legs": ["academia", [["Push: empurrar", [["supreto", 4], ["desenv", 3], ["sup", 3], ["ele", 3], ["pulley", 3]]], ["Pull: puxar", [["pux", 4], ["remcurv", 3], ["remuni", 3], ["cruinv", 3], ["roscadir", 3]]], ["Legs: pernas", [["agacha", 4], ["leg", 3], ["stiff", 3], ["extensora", 3], ["pantu", 3]]]]],
  "Do zero aos 5 km": ["corrida", [["Corre e caminha", [["Caminhada para aquecer", 5, "min"], ["Corre 1 min e caminha 2", 8, "× 3 min"], ["Caminhada para soltar", 5, "min"]]]]],
  "Rumo aos 10 km": ["corrida", [["Rodagem longa", [["Caminhada para aquecer", 5, "min"], ["Corrida leve", 50, "min"], ["Caminhada para soltar", 5, "min"]]], ["Ritmo de prova", [["Caminhada para aquecer", 10, "min"], ["Ritmo de prova", 20, "min"], ["Caminhada para soltar", 5, "min"]]]]]
};
/* itens de um treino do programa; sem lista própria (o "B" do Corpo todo), vale a ficha padrão da atividade */
const progItens = (pk, l) => (!l ? persPadrao(pk) : FICHAS[pk] ? l.map(([id, s]) => ({ id, n: s })) : l.map(([nm, v, u]) => ({ nome: nm, v, u }))).map(it => itNormK(pk, it));
/* nomes dos treinos de um programa */
const progTreinos = nome => { const p = PROGS[nome]; return p ? p[1].map(([n]) => n) : []; };
/* o treino do programa já com as máquinas, a experiência e o objetivo da pessoa */
const progPara = (pk, l, q = S) => { const P = treinoPerfil(q); return recDosa(pk, recNivela(pk, recNaAcademia(pk, progItens(pk, l)), P), P).map(it => itNormK(pk, it)); };
function aplicaPrograma(nome) {
  const p = PROGS[nome]; if (!p || LIVRES[p[0]]) return [];
  trGarante(); const [pk, lista] = p, novos = [];
  lista.forEach(([n, l], i) => {
    if (trsDe(pk).some(t => t.nome === n)) return;
    S.treinos.push({ id: `prog-${pk}-${Date.now()}-${i}`, pk, nome: n, de: DATA_CENARIO.slice(0, 5), l: progPara(pk, l), orig: "prog:" + nome });
    novos.push(n);
  });
  return novos;
}

/* ---------- demonstração do exercício: só abre e só toca quando a pessoa pede ---------- */
const ik = (a, b, l, lado) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), 2 * l - .01), h = Math.sqrt(l * l - d * d / 4), n = Math.hypot(dx, dy); return [(a[0] + b[0]) / 2 + lado * -dy / n * h, (a[1] + b[1]) / 2 + lado * dx / n * h]; };
const ln = (ps, c, w) => `<polyline points="${ps.map(p => p.join()).join(" ")}" fill="none" stroke="var(--${c})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const CORPO = {
  leg(t) {   // t: 0 = pernas quase estendidas, 1 = joelhos dobrados
    const q = [128, 158], u = [.77, -.64], d = 120 - 50 * t, pe = [q[0] + u[0] * d, q[1] + u[1] * d], j = ik(q, pe, 63, -1), v = [.64, .77], pl = k => [pe[0] + u[0] * 9 + v[0] * k, pe[1] + u[1] * 9 + v[1] * k];
    return ln([[150, 172], [262, 79]], "bfun", 4) + ln([[44, 112], [116, 174], [152, 176]], "bfun", 12) + ln([[60, 190], [270, 190]], "bfun", 3)
      + ln([pl(-30), pl(30)], "ferro", 9) + ln([[72, 108], q], "txt2", 24) + `<circle cx="54" cy="82" r="15" fill="var(--pele)"/>` + ln([q, j, pe], "acao", 17) + ln([[76, 112], [98, 146], [132, 166]], "pele", 9);
  },
  pux(t) {   // t: 0 = braços para cima, 1 = barra no alto do peito
    const y = 36 + 78 * t, b = (s) => { const o = [160 + s * 22, 116], m = [160 + s * 54, y]; return [o, ik(o, m, 44, s), m]; };
    return ln([[160, 8], [160, y]], "bfun", 3) + ln([[120, 8], [200, 8]], "bfun", 6) + ln([[130, 184], [190, 184]], "bfun", 12)
      + ln([[146, 172], [126, 178], [126, 196]], "acao", 15) + ln([[174, 172], [194, 178], [194, 196]], "acao", 15)
      + ln([[160, 124], [160, 160]], "txt2", 42) + `<circle cx="160" cy="84" r="16" fill="var(--pele)"/>` + ln(b(-1), "pele", 11) + ln(b(1), "pele", 11) + ln([[92, y + 6], [104, y], [216, y], [228, y + 6]], "ferro", 6);
  }
};
let A = { on: false, t0: 0, p: 0, raf: 0 };
const CICLO = 3600, REPS = 3;
function quadro(id) { const s = $(".palco"); if (s) s.innerHTML = CORPO[id]((1 - Math.cos(A.p / CICLO * 2 * Math.PI)) / 2); }
function tocar(id) {
  A.on = true; A.t0 = performance.now() - A.p; botaoT();
  const f = now => { if (!A.on || !$(".palco")) return; A.p = now - A.t0; if (A.p >= CICLO * REPS) { A.p = 0; A.on = false; quadro(id); botaoT(); return; } quadro(id); A.raf = requestAnimationFrame(f); };
  A.raf = requestAnimationFrame(f);
}
const parar = () => { A.on = false; cancelAnimationFrame(A.raf); botaoT(); };
const botaoT = () => { const b = $("[data-a=tocar]"); if (b) b.textContent = A.on ? "Pausar" : A.p ? "Continuar" : "Reproduzir"; };

/* ---------- minha academia: telas (o motor está em minha-academia.js) ---------- */
const T = { ac: null, acFrom: "treino" };
let toastT = 0;
const render = manter => desenhar(!manter);
/* com uma folha aberta, o aviso vai para dentro dela: fora, ficaria escondido e sem toque */
let toastEl = null;
const toastLugar = () => { const el = toastEl ||= $("#toast"), casa = dlg.open ? dlg : document.body; if (el && casa?.appendChild && (el.isConnected === false || el.parentNode && el.parentNode !== casa)) casa.appendChild(el); return el; };
const toast = t => { limparDesfazer(); const el = toastLugar(); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 4000); dizer(t); };
const eqNome = id => (EQ.porId[id] || {}).nome || "";
const chips = l => l.length ? `<div class="chips">${l.slice(0, 40).map(t => `<span>${esc(t)}</span>`).join("")}${l.length > 40 ? `<span>mais ${l.length - 40}</span>` : ""}</div>` : `<p class="s p2 mt">Nenhum.</p>`;
const exChips = ids => chips(ids.map(id => EX[id] ? exName(id) : id));
const exBotoes = ids => { const ok = ids.filter(id => EX[id] && exPor("academia", exCanon(id))), resto = ids.filter(id => !ok.includes(id));
  return `${ok.length ? `<div class="ex">${ok.map(id => `<button class="pk" data-a="acExAdd" data-v="${esc(exCanon(id))}"><span>${esc(exPor("academia", exCanon(id)).nome)}</span><span class="s p2">Colocar num treino</span></button>`).join("")}</div>` : ""}${resto.length ? exChips(resto) : ""}`; };
const fileBtn = (f, l, cls) => `<label class="${cls} filebtn">${l}<input type="file" accept="image/*" capture="environment" data-f="${f}" aria-label="${l}"></label>`;
const acTopo = n => `<div class="qtopo"><button data-a="acBack" aria-label="${T.ac && T.ac.st === "lista" ? "Voltar ao treino" : "Voltar à Minha academia"}">${I.voltar}</button>${n ? `<div class="qbar" aria-hidden="true"><i style="width:${n * 25}%"></i></div><span class="s p2 n">${n} de 4</span>` : ""}</div>`;
const mini = (k, b, alt) => b ? `<img class="acmini" src="${blobURL(k, b)}" alt="${alt}">` : "";
function acadLista() {
  const q = normTxt((T.ac && T.ac.q) || ""), L = ACAD.list.filter(x => !q || normTxt(x.nome + " " + eqNome(x.idEquipamento)).includes(q));
  if (!L.length) return `<p class="p2 mt">Nada com esse nome na Minha academia.</p>`;
  return `<div class="acgrid">${L.map(x => `<button class="acitem" data-a="acItem" data-v="${x.id}"><span class="ph">${x.thumb ? `<img src="${blobURL(x.id + ":t", x.thumb)}" alt="">` : I.treino}</span><b>${esc(x.nome)}</b><span class="ct">${(n => `${n} ${n === 1 ? "exercício" : "exercícios"}`)((x.exercicios || []).length)}</span></button>`).join("")}</div>`;
}
function acCat() {
  const q = normTxt((T.ac && T.ac.cq) || ""), T0 = EQ.lista.filter(x => !q || normTxt(x.nome + " " + x.kw.join(" ")).includes(q)), L = T0.slice(0, listaN("ac", q, 8));
  return L.length ? `<div class="card menu lcat">${L.map(x => `<button data-a="acPick" data-v="${x.id}"><span><b>${esc(x.nome)}</b><small>${x.musculos.join(", ")} · ${x.exercicios.length} ${x.exercicios.length === 1 ? "exercício" : "exercícios"}</small></span>${I.seta}</button>`).join("")}</div>${listaMais("ac", L.length, T0.length)}`
    : `<p class="p2 mt">Nada no catálogo. Use o nome livre abaixo.</p>`;
}
function acProgUI() {
  const A = T.ac, el = $("#acprog"); if (!el || !A || !A.etapas) return;
  const ic = { ok: `<span style="color:var(--ok)">${I.certo}</span>`, run: `<span style="color:var(--pend)">${I.relogio}</span>`, err: `<span style="color:var(--erro)">${I.traco}</span>`, off: `<span class="p2">${I.vazio}</span>` };
  el.innerHTML = `<ol class="et">${A.etapas.filter(e => e.st !== "skip").map(e => `<li>${ic[e.st] || ic.off}<b>${e.t}</b>${e.st === "err" ? '<br><span class="s p2">Indisponível</span>' : ""}</li>`).join("")}</ol>
    <div class="meter" aria-hidden="true"><i style="width:${Math.round((A.pct || 0) * 100)}%"></i></div><p class="s p2 mt">${A.msg || ""}</p>`;
}
