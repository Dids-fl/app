/* ---------- foto do prato: o servidor (pasta servidor-prato) manda a foto para o Gemma 4 na Cloudflare
   e devolve alimentos, gramas e calorias. Limite por plano e por dia. A foto não é guardada no app nem no servidor ---------- */
const PRATO_URL = "";   // endereço do Worker publicado (….workers.dev). Vazio: o app mostra um resultado de exemplo
const PRATO_LIM = { basico: 1, pro: 3, solidario: 3 };
const PRATO_EXEMPLO = { comida: true, itens: [{ nome: "arroz branco", gramas: 150, kcal: 190, carb: 42, prot: 4, gord: 0 }, { nome: "feijão carioca", gramas: 100, kcal: 76, carb: 14, prot: 5, gord: 1 }, { nome: "frango grelhado", gramas: 120, kcal: 190, carb: 0, prot: 38, gord: 4 }, { nome: "salada de alface e tomate", gramas: 60, kcal: 12, carb: 2, prot: 1, gord: 0 }] };
/* a conta de exemplo vive no dia do cenário, para treinos, alimentação e plano falarem da mesma data; o limite de fotos segue o dia real */
const diaLocal = () => calFixo() ? DATA_TREINO_ISO : diaReal();
/* diaReal fica junto do calendário */
const pratoLim = () => semAcesso() ? 0 : PRATO_LIM[S.plano] || 1;
const pratoUsadas = () => S.pratoDia && S.pratoDia.d === diaReal() ? S.pratoDia.n : 0;
const pratoRestam = () => Math.max(0, pratoLim() - pratoUsadas());
/* prato e rótulo usam o mesmo modelo e gastam o mesmo limite do plano; quem manda é a conta do servidor */
const pratoGasta = restantes => { S.pratoDia = { d: diaReal(), n: Math.max(pratoUsadas() + 1, Number.isInteger(restantes) ? pratoLim() - restantes : 0) }; };
const PRATO_FIM = "As fotos e os rótulos de hoje acabaram. Amanhã tem de novo.";
/* porção em toques: 1× é a quantidade que a IA viu na foto */
const PORCOES = [[0.25, "¼"], [0.5, "½"], [1, "1×"], [1.5, "1½"], [2, "2×"]];
const PORCAO_FALA = { 0.25: "um quarto", 0.5: "meia porção", 1: "uma porção", 1.5: "uma porção e meia", 2: "duas porções" };
const gDe = it => Math.round(it.g0 * it.por);
const kcalDe = it => Math.round(it.kcal0 * it.por);
const pratoKcal = itens => itens.reduce((a, it) => a + kcalDe(it), 0);
/* a estimativa por foto erra; mostra uma faixa de 15% para cada lado, arredondada de 10 em 10 */
const faixaKcal = t => `${Math.round(t * 0.85 / 10) * 10} a ${Math.round(t * 1.15 / 10) * 10} kcal`;
const fmtK = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ".");
const itemNovo = x => ({ nome: String(x.nome || "").slice(0, 40), g0: Math.max(1, Math.round(+x.gramas || 0)), kcal0: Math.max(0, Math.round(+x.kcal || 0)), c0: +x.carb || 0, p0: +x.prot || 0, gd0: +x.gord || 0, por: 1 });
/* itens salvos antes das porções (gramas, g0, kcal0) viram a porção equivalente */
const itemNorm = x => ({ nome: x.nome, g0: x.g0 || x.gramas || 1, kcal0: x.kcal0 ?? x.kcal ?? 0, c0: x.c0 || 0, p0: x.p0 || 0, gd0: x.gd0 || 0, por: x.por ?? (x.gramas && x.g0 ? x.gramas / x.g0 : 1) });
function aparelhoId() {
  if (!S.aparelho) S.aparelho = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "ap-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  return S.aparelho;
}
/* ---------- dia de calorias: S.cal = { perfil, dias: { "AAAA-MM-DD": [{ id, ref, itens }] } } ---------- */
const REFS = [["cafe", "Café da manhã", "refCafe"], ["almoco", "Almoço", "refAlmoco"], ["jantar", "Jantar", "refJantar"], ["lanche", "Refeição extra", "refLanche"]];
const refNa = k => (k === "lanche" ? "na " : "no ") + refNome(k).toLowerCase();
const refNome = k => (REFS.find(r => r[0] === k) || REFS[1])[1];
const refAgora = (h = new Date().getHours()) => h < 10 ? "cafe" : h < 15 ? "almoco" : h < 18 ? "lanche" : "jantar";
/* "Adicionar" dentro de uma refeição deixa ela escolhida, no dia aberto, até voltar às refeições, mudar o dia ou sair da aba */
const calPara = () => T.calPara?.dia === calDiaAberto() && ["calorias", "prato"].includes(S.tela) ? T.calPara.ref : "";
const refPadrao = () => calPara() || refAgora();
/* o título de adicionar diz a refeição escolhida e o dia, quando não é hoje */
function calTituloAdd() {
  const h = diaLocal(), d = calDiaAberto(), k = calPara(), de = d === h ? "" : d === isoMais(h, -1) ? " de ontem" : ` de ${diaMes(d)}`;
  return k ? `Adicionar ${k === "lanche" ? "à" : "ao"} ${refNome(k).toLowerCase()}${de}` : de ? "Adicionar alimentos" + de : "Adicionar alimentos nas refeições";
}
function calDados() {
  if (!S.cal) S.cal = { dias: {} };
  if (!S.cal.dias) S.cal.dias = {};
  if (S.pratoUlt) {   // o último prato da versão anterior vira o almoço daquele dia
    const u = S.pratoUlt; delete S.pratoUlt;
    if (u.itens && u.itens.length) (S.cal.dias[u.d] = S.cal.dias[u.d] || []).push({ id: "r" + Date.now().toString(36), ref: "almoco", itens: u.itens.map(itemNorm) });
  }
  return S.cal;
}
/* em Calorias dá para voltar até 30 dias, para anotar o que ficou para trás. Fora dessas telas, vale sempre hoje */
const CAL_VOLTA = 30;
const calDiaAberto = () => { const h = diaLocal(), d = T.calDia; return d && d < h && d >= isoMais(h, -CAL_VOLTA) && ["calorias", "prato"].includes(S.tela) ? d : h; };
function calRegs(d = calDiaAberto()) {
  return calDados().dias[d] || (simAnos ? window.POTE_SIM.refeicoes(d, S.simDia) : demoHistorico() ? demoRefeicoes(d) : []);
}
const calItens = d => calRegs(d).flatMap(r => r.itens);
const calMacros = itens => itens.reduce((a, it) => [a[0] + it.c0 * it.por, a[1] + it.p0 * it.por, a[2] + it.gd0 * it.por], [0, 0, 0]).map(Math.round);
/* guarda só os últimos 60 dias */
const calPoda = () => { const D = calDados().dias, ks = Object.keys(D).sort(); ks.slice(0, -60).forEach(k => delete D[k]); };
/* meta do dia: Mifflin-St Jeor com fator 1,2 (dia parado). Os treinos do Pote entram à parte, com metade do gasto estimado */
/* a conta mistura o objetivo da pessoa com o rumo do peso (desejado menor, igual ou maior que o atual): kcal por dia, proteína em g por kg e o resumo */
const CAL_MISTURA = {
  ganhar: { menos: [-250, 2.2, "Secar ganhando músculo e força"], igual: [0, 2, "Ganhar músculo e força no mesmo peso"], mais: [300, 1.8, "Ganhar peso com músculo e força"] },
  perder: { menos: [-400, 2, "Perder peso e gordura"], igual: [0, 2, "Trocar gordura por músculo"], mais: [150, 2, "Ganhar peso com pouca gordura"] },
  manter: { menos: [-400, 1.8, "Perder peso com disposição"], igual: [0, 1.6, "Manter o peso com disposição"], mais: [300, 1.8, "Ganhar peso com disposição"] },
  render: { menos: [-250, 1.8, "Perder peso sem perder o ritmo"], igual: [0, 1.6, "Manter o peso e render mais"], mais: [200, 1.8, "Ganhar peso e render mais"] }
};
/* o rumo é visto a cada conta: perto do desejado (menos de 1 kg) já é manter. Ninguém é levado a emagrecer abaixo do saudável nem a engordar acima dele */
function calRumo(p) {
  const [de, ate] = pesoSaudavel(p.altura), d = p.alvo - p.peso;
  return Math.abs(d) < 1 || d < 0 && p.peso < de || d > 0 && p.alvo > ate ? "igual" : d < 0 ? "menos" : "mais";
}
const calPlano = p => (CAL_MISTURA[p.obj] || CAL_MISTURA.manter)[calRumo(p)];
const CAL_MET = { gym: 5, run: 8, bike: 7, natacao: 7, funcional: 6, danca: 6, pilates: 3, calistenia: 5, hyrox: 8 };
function calMeta() {
  const p = S.cal && S.cal.perfil; if (!p?.alvo) return 0;   // sem peso desejado não há meta
  const bmr = 10 * p.peso + 6.25 * p.altura - 5 * (p.nasc ? anosDe(p.nasc) : p.idade) + (p.sexo === "f" ? -161 : p.sexo === "m" ? 5 : -78);
  const piso = p.sexo === "f" ? 1200 : p.sexo === "m" ? 1500 : 1350;
  return Math.round(Math.max(piso, bmr * 1.2 + calPlano(p)[0]) / 10) * 10;
}
function calTreino() {
  const p = S.cal && S.cal.perfil; if (!p) return 0;
  const dia = calDiaAberto(), g = S.novos.filter(n => diaDe(n) === dia || dia === diaLocal() && diaDe(n) === DATA_TREINO_ISO).reduce((a, n) => a + (CAL_MET[n.tipo] || 5) * p.peso * ((medidasSessao(n).t || 45 * 60) / 3600), 0);
  return Math.round(g / 2 / 10) * 10;
}
const calMacTx = itens => { const [c, p, g] = calMacros(itens);
  return `<p class="calmac"><span><i style="background:var(--cal-carbo)"></i>Carbo ${c} g</span><span><i style="background:var(--cal-prot)"></i>Prot ${p} g</span><span><i style="background:var(--cal-gord)"></i>Gord ${g} g</span></p>`; };
// Cada volta ocupa um raio próprio para manter a cor das voltas já completas.
const CAL_VOLTAS = [[20.625, 4.75, 100], [16, 3, 78], [11.5, 3, 61], [7, 3, 47], [2.5, 2, 36]];
const CAL_VOLTAS_KCAL = [[67, 8, 100], [60, 1.4, 78], [58.35, 1.35, 61], [56.7, 1.3, 47]];
function calArcos(voltas, aneis, centro, cor, classe) {
  const arcos = aneis.map(([raio, largura, tom], i) => {
    const p = Math.min(100, Math.max(0, (voltas - i) * 100));
    const tinta = i ? `color-mix(in srgb,${cor} ${tom}%,#000)` : cor;
    return p > 0 ? `<circle class="${classe}" cx="${centro}" cy="${centro}" r="${raio}" stroke-width="${largura}" stroke="${tinta}" pathLength="100" ${p < 100 ? `stroke-dasharray="${p.toFixed(2)} 100"` : ""}/>` : "";
  }).join("");
  return `<g transform="rotate(-90 ${centro} ${centro})">${arcos}</g>`;
}
function calMacroAnel(gramas, referencia) {
  return `<svg class="calmacro-anel" viewBox="1 1 46 46" aria-hidden="true">
    <circle class="calmacro-trilho" cx="24" cy="24" r="20.625" stroke-width="4.75"/>
    ${referencia ? calArcos(gramas / referencia, CAL_VOLTAS, 24, "var(--macro-cor)", "calmacro-volta") : ""}
  </svg>`;
}
/* macros do dia, em gramas: proteína pelo peso (o menor entre o atual, o desejado e o maior saudável, até 35% das kcal), gordura 30% das kcal e carboidrato com o resto */
function calMetaMacros(meta) {
  const p = S.cal?.perfil; if (!meta || !p?.alvo) return [0, 0, 0];
  const prot = Math.min(Math.min(p.peso, p.alvo, pesoSaudavel(p.altura)[1]) * calPlano(p)[1], meta * .35 / 4), gord = meta * .3 / 9;
  return [prot, (meta - prot * 4 - gord * 9) / 4, gord].map(Math.round);
}
/* sem meta não há com o que comparar: só os gramas, com o anel vazio */
function calMacroCirculos(itens, meta) {
  const [carbo, proteina, gordura] = calMacros(itens);
  const metas = calMetaMacros(meta), macros = [["Proteínas", proteina], ["Carboidratos", carbo], ["Gorduras", gordura]];
  return `<ul class="calmacro-lista" aria-label="Macronutrientes do dia">${macros.map(([nome, gramas], i) => {
    const referencia = metas[i];
    return `<li>${calMacroAnel(gramas, referencia)}<span class="calmacro-texto"><span class="calmacro-valor"><b>${fmtK(gramas)}</b><small>${meta ? ` / ${fmtK(referencia)}` : ""} g</small></span><span class="calmacro-nome">${nome}</span></span></li>`;
  }).join("")}</ul>`;
}
/* O anel cresce pelo que foi registrado no dia. */
function calAnel(comido, meta) {
  const total = fmtK(comido), alvo = fmtK(meta);
  const txt = meta ? `${total} kcal registradas de uma meta de ${alvo} kcal.` : `${total} kcal no dia.`;
  const fonte = (valor, maior) => Math.min(maior, Math.floor(120 / Math.max(4, valor.length)));
  const miolo = meta ? `
    <text x="80" y="75" class="caln" style="font-size:${fonte(total, 30)}px">${total}<tspan dx="3" class="calfracao-unidade">kcal</tspan></text>
    <line x1="52" x2="108" y1="83" y2="83" class="calfracao-linha"/>
    <text x="80" y="103" class="calfracao-meta" style="font-size:${fonte(alvo, 20)}px">${alvo}<tspan dx="3" class="calfracao-unidade">kcal</tspan></text>`
    : `<text x="80" y="84" class="caln" style="font-size:${fonte(total, 36)}px">${total}</text><text x="80" y="104" class="calr">${calDiaAberto() === diaLocal() ? "kcal hoje" : "kcal no dia"}</text>`;
  return `<div class="calanel"><svg viewBox="9 9 142 142" aria-hidden="true">
    <circle cx="80" cy="80" r="67" class="caltr"/>
    ${meta ? calArcos(comido / meta, CAL_VOLTAS_KCAL, 80, "var(--cal-kcal)", "calarc") : ""}
    <circle cx="80" cy="80" r="55" class="calbo"/>${miolo}
  </svg><p class="sr">${txt}</p></div>`;
}
const refRegistros = (ref, regs = calRegs()) => regs.filter(r => r.ref === ref);
const refNoRascunho = d => T.calEd?.registros[+d.r]?.itens[+d.i];
const refCamposPorcao = ["g0", "kcal0", "c0", "p0", "gd0"];
const refChaveItem = (item, origem) => JSON.stringify([
  semAcento(item.nome), item.unidade || "g", item.codigo || "", origem || "",
  !!item.g0, origem === "descricao" ? item.kcal0 > 0 : true
]);
function refSomaItem(a, b) {
  const soma = { ...a, por: 1 };
  refCamposPorcao.forEach(k => {
    soma[k] = (a[k] || 0) * a.por + (b[k] || 0) * b.por;
  });
  return soma;
}
function refAgrupa(registros) {
  const grupos = new Map();
  return registros.map(r => {
    const itens = [];
    r.itens.forEach(item => {
      const chave = refChaveItem(item, r.origem), grupo = grupos.get(chave);
      if (grupo) {
        grupo.itens[grupo.i] = refSomaItem(grupo.itens[grupo.i], item);
      } else {
        grupos.set(chave, { itens, i: itens.length });
        itens.push(item);
      }
    });
    return { ...r, itens };
  });
}
/* mais que isto num alimento só é erro de digitação */
const PESO_MAX = 5000;
const refErroPeso = regs => regs.some(r => r.itens.some(l => !refAplicaKcal({ ...l, item: { ...l.item } }))) ? "As calorias vão de 0 a 5.000." : regs.some(r => r.itens.some(l => l.alterado && num(l.peso) > PESO_MAX)) ? "O peso de cada alimento vai até 5.000 g." : "Digite um peso maior que zero.";
const refLinha = item => ({ item: { ...item }, peso: item.g0 ? String(gDe(item)) : "", alterado: false });
function refAplicaPeso(linha) {
  if (linha.peso === "") return !linha.item.g0;
  const peso = num(linha.peso), x = linha.item;
  if (!Number.isFinite(peso) || peso <= 0 || peso > PESO_MAX) return false;
  const porcao = peso / x.por;
  if (x.g0 && porcao !== x.g0) {
    const fator = porcao / x.g0;
    const nutrientes = ["kcal0", "c0", "p0", "gd0"];
    if (nutrientes.some(k => !Number.isFinite(x[k] * fator))) return false;
    nutrientes.forEach(k => { x[k] *= fator; });
  }
  x.g0 = porcao;
  return true;
}
/* comida descrita sem calorias pode ganhar as calorias depois */
const refSemKcal = (item, origem) => origem === "descricao" && !(item.kcal0 > 0);
function refAplicaKcal(linha) {
  const tx = String(linha.kcal ?? "").trim(); if (!tx) return true;
  const v = num(tx); if (!Number.isFinite(v) || v < 0 || v > PESO_MAX) return false;
  linha.item.kcal0 = v / linha.item.por; return true;
}
/* o total acompanha o que está sendo editado, antes de salvar */
function refTotal(ed) {
  return ed.registros.flatMap(r => r.itens).reduce((t, l) => { const x = { ...l, item: { ...l.item } }; if (x.alterado) refAplicaPeso(x); refAplicaKcal(x); return t + kcalDe(x.item); }, 0);
}
const refTotalTx = ed => `Total: ${fmtK(refTotal(ed))} kcal`;
function refEdicaoHtml(ed) {
  const lista = ed.registros.flatMap((r, ri) => r.itens.map(({ item, peso, kcal }, ii) => {
    const nome = esc(item.nome), un = item.unidade === "mL" ? "mL" : "g", medida = un === "mL" ? "Volume" : "Peso", dados = `data-r="${ri}" data-i="${ii}"`;
    return `<li class="refed"><b>${nome}</b><div class="refed-controles">
      <div><span class="s p2">Porções</span><div class="stp" role="group" aria-label="Porções de ${nome}">
        <button id="refdim-${ri}-${ii}" type="button" aria-label="Diminuir porções de ${nome}" data-a="refQuantidade" ${dados} data-v="-1">${I.traco}</button>
        <span class="n">${String(item.por).replace(".", ",")}</span>
        <button id="refaum-${ri}-${ii}" type="button" aria-label="Aumentar porções de ${nome}" data-a="refQuantidade" ${dados} data-v="1">${I.mais}</button>
      </div></div>
      <label class="refed-peso s p2">${medida} (${un})<input class="campo n" inputmode="decimal" data-f="refpeso" ${dados} aria-label="${medida} de ${nome} em ${un}" value="${esc(peso)}"></label>
    </div>${!S.pratoSemKcal && refSemKcal(item, r.origem) ? `<label class="refed-kcal s p2">Calorias, se souber<input class="campo n" inputmode="decimal" data-f="refkcal" ${dados} aria-label="Calorias de ${nome}" value="${esc(kcal ?? "")}"></label>` : ""}</li>`;
  })).join("");
  return `${lista ? `<ul>${lista}</ul>` : '<p class="refvazia s p2">Nenhum alimento registrado nesta refeição.</p>'}
    <div class="refed-acoes">
      ${lista && !S.pratoSemKcal ? `<p class="refed-tot" id="refed-tot">${refTotalTx(ed)}</p>` : ""}
      ${ed.erro ? `<p class="erro s" role="alert">${ed.erro}</p>` : ""}
      <button class="btn b2 ic" data-a="refCatalogo">${I.mais}Adicionar</button>
      <button class="btn b2" data-a="refCancela">Cancelar</button>
      <button class="btn" data-a="refSalva">Salvar</button>
    </div>`;
}
function calRefeicoes(regs, sem, consulta = false) {
  if (!consulta && T.calEd && T.calEd.dia !== calDiaAberto()) T.calEd = null;
  const aberta = consulta ? null : T.calEd?.ref || T.calRefAberta || calPara();
  if (!consulta) T.calRefAberta = null;
  return `<section class="calrefeicoes mt2" aria-labelledby="calrefeicoes-t">
    <h2 id="calrefeicoes-t">${consulta ? "Refeições do dia" : calDiaAberto() === diaLocal() ? "Refeições de hoje" : calDiaAberto() === isoMais(diaLocal(), -1) ? "Refeições de ontem" : `Refeições de ${diaMes(calDiaAberto())}`}</h2>
    ${REFS.map(([ref, , icn]) => {
      const itens = refAgrupa(refRegistros(ref, regs)).flatMap(r => r.itens.map(item => ({
        item, temKcal: r.origem !== "descricao" || item.kcal0 > 0
      })));
      const comKcal = itens.filter(x => x.temKcal);
      const ant = consulta || itens.length || T.calEd || calDiaAberto() !== diaLocal() ? null : refRepeteDe(ref);
      const resumo = !itens.length ? ant ? `${ant.quando[0].toUpperCase()}${ant.quando.slice(1)}: ${esc(ant.tx.toLowerCase())}` : "Sem registros" : sem ? ""
        : !comKcal.length ? "Calorias não informadas"
        : `${fmtK(pratoKcal(comKcal.map(x => x.item)))} kcal${comKcal.length < itens.length ? " registradas" : ""}`;
      const ed = !consulta && T.calEd?.ref === ref ? T.calEd : null;
      const repete = ant ? `<p class="s p2 refantes">${esc(ant.tx)}</p><button class="btn" data-a="refRepete" data-v="${ref}">Repetir de ${ant.quando}</button>` : "";
      return `<div class="refc${ant ? " rapida" : ""}"><details name="calrefeicoes"${aberta === ref ? " open" : ""}>
        <summary>${I[icn]}<span>${refNome(ref)}${resumo ? `<small>${resumo}</small>` : ""}</span>${I.baixo}</summary>
        ${ed ? refEdicaoHtml(ed) : `${itens.length ? `<ul>${itens.map(({ item, temKcal }) => `<li>
          <span class="refcomida">${calEhFav(item) ? calEstrela() : ""}${esc(item.nome)}${item.g0 || item.por > 1 ? `<small>${item.g0 ? `${fmtK(gDe(item))} ${item.unidade === "mL" ? "mL" : "g"}` : ""}${item.por > 1 ? `${item.g0 ? " · " : ""}${String(item.por).replace(".", ",")} porções` : ""}</small>` : ""}</span>
          ${!sem && temKcal ? `<span class="refkcal">${fmtK(kcalDe(item))} kcal</span>` : ""}
        </li>`).join("")}</ul>` : consulta ? '<p class="refvazia s p2">Nenhum alimento registrado nesta refeição.</p>' : ""}
        ${consulta ? "" : `<div class="refed-acoes">${repete}<div class="refed-duas"><button class="btn${repete ? " b2" : ""} ic" data-a="refPara" data-v="${ref}" aria-label="Adicionar alimento ${refNa(ref)}"${T.calEd ? " disabled" : ""}>${I.mais}Adicionar</button>${itens.length ? `<button class="btn b2" data-a="refEdita" data-v="${ref}"${T.calEd ? " disabled" : ""}>Editar</button>` : ""}</div></div>`}`}
      </details>${ant ? `<button class="refrep" data-a="refRepete" data-v="${ref}" aria-label="Repetir ${esc(refNome(ref).toLowerCase())} de ${ant.quando}">Repetir</button>` : ""}</div>`;
    }).join("")}
  </section>`;
}
/* setas para andar entre os dias */
function calDiaHtml() {
  const h = diaLocal(), d = calDiaAberto(), tx = d === h ? "Hoje" : d === isoMais(h, -1) ? "Ontem" : dataLonga(d), fim = d <= isoMais(h, -CAL_VOLTA);
  return `<div class="caldia" role="group" aria-label="Dia mostrado"><button data-a="calVai" data-v="-1" aria-label="Dia anterior"${fim ? " disabled" : ""}>${I.voltar}</button><b aria-live="polite">${tx}</b><button data-a="calVai" data-v="1" aria-label="Dia seguinte"${d === h ? " disabled" : ""}>${I.seta}</button></div>`;
}
/* o cartão do dia aberto: círculos, macros e refeições */
function calCartao() {
  const sem = S.pratoSemKcal;
  const regs = calRegs(), itens = regs.flatMap(x => x.itens), comido = pratoKcal(itens), base = calMeta(), tr = calTreino(), meta = base ? base + tr : 0;
  const resumo = sem ? '<p class="nota mt2">As calorias estão escondidas.</p>'
    : `<div class="calresumo">${calAnel(comido, meta)}${calMacroCirculos(itens, meta)}</div>${base ? "" : `<button class="btn b2 mt" data-a="calMetaAbrir">Definir meta</button>`}`;
  return `${calDiaHtml()}${resumo}${calRefeicoes(regs, sem)}`;
}
/* a troca de dia é um carrossel: o cartão do outro dia fica ao lado do atual (v = -1, à esquerda; 1, à direita) e os dois andam juntos */
const CAL_VAO = 13, calAberta = () => REFS[$$(".calhoje>.calrefeicoes details").findIndex(x => x.open)]?.[0] || null;
function calVizinho(c, v, html) {
  c.querySelector(".calviz")?.remove();
  const x = document.createElement("div"); x.className = "calhoje calviz"; x.inert = true; x.setAttribute("aria-hidden", "true");
  x.style[v < 0 ? "right" : "left"] = `calc(100% + ${CAL_VAO}px)`;
  x.innerHTML = html.replace(/ (id|name|aria-live|aria-labelledby)="[^"]*"/g, ""); c.append(x);
}
/* o cartão do dia ao lado, montado sem sair do dia aberto */
function calDiaAoLado(v) {
  const dia = T.calDia, aberta = calAberta(), d = isoMais(calDiaAberto(), v);
  T.calDia = d < diaLocal() ? d : null; T.calRefAberta = aberta;
  try { return calCartao(); } finally { T.calDia = dia; T.calRefAberta = null; }
}
/* vale também com movimento reduzido, como as páginas do próprio iPhone: é a pessoa que move o cartão, e sem isso a troca passa despercebida.
   troca o dia com muda() e anima: o cartão novo entra pelo lado dele e empurra o antigo, a partir de onde o dedo parou */
function calCarrossel(v, muda, dx = 0) {
  const c = $(".calhoje"); c?.querySelector?.(".calviz")?.remove?.(); const antigo = c?.innerHTML;
  muda();
  const n = $(".calhoje"); if (!n?.animate) return;
  calVizinho(n, -v, antigo);
  n.animate([{ transform: `translateX(${v * (n.offsetWidth + CAL_VAO) + dx}px)` }, { transform: "none" }], { duration: dx ? 300 : 400, easing: "cubic-bezier(.3,.7,.2,1)" }).onfinish = () => n.querySelector(".calviz")?.remove();
}
/* deslizar o cartão: para a direita, o dia anterior; para a esquerda, o seguinte */
let calGesto = null;
const calSolta = () => {
  const g = calGesto; calGesto = null; if (!g?.lado) return null;
  if (g.pode && Math.abs(g.dx) >= 55) return g;
  g.c.style.transform = ""; if (g.c.animate) g.c.animate([{ transform: `translateX(${g.anda}px)` }, { transform: "none" }], { duration: 200, easing: "ease-out" }).onfinish = () => { if (calGesto?.c !== g.c) g.c.querySelector(".calviz")?.remove(); };
  return null;
};
document.addEventListener("touchstart", e => {
  calSolta(); const c = e.touches.length === 1 && S.tela === "calorias" && !T.calEd && e.target.closest?.(".calhoje");
  if (c) calGesto = { c, x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, anda: 0 };
}, { passive: true });
document.addEventListener("touchmove", e => {
  const g = calGesto; if (!g) return;
  const dx = e.touches[0].clientX - g.x, dy = Math.abs(e.touches[0].clientY - g.y), v = dx < 0 ? 1 : -1;
  if (!g.lado) { if (dy > 10 && dy >= Math.abs(dx)) calGesto = null; if (!calGesto || Math.abs(dx) < 13 || Math.abs(dx) < dy) return; g.lado = true; g.c.getAnimations?.().forEach(x => x.finish()); }
  if (v !== g.v) { g.v = v; g.pode = !$(`[data-a=calVai][data-v="${v}"]`, g.c)?.disabled; if (g.pode) calVizinho(g.c, v, calDiaAoLado(v)); else g.c.querySelector(".calviz")?.remove(); }
  g.dx = dx; g.anda = g.pode ? dx : dx / 5;
  g.c.style.transform = `translateX(${g.anda}px)`;
}, { passive: true });
document.addEventListener("touchcancel", () => { if (calGesto) calGesto.pode = false; calSolta(); });
document.addEventListener("touchend", () => { const g = calSolta(); if (g) { vibrar(10); AC.calVai({ v: String(g.v) }, null, null, g.dx); } });
function caloriasTela() {
  const lim = pratoLim(), r = pratoRestam(), fotos = n => n === 1 ? "foto ou rótulo" : "fotos ou rótulos", sem = S.pratoSemKcal;
  calTodos = calCatalogo();
  const via = (acao, icn, nome, fala) => `<button data-a="${acao} aria-label="${fala}">${icn}<span aria-hidden="true">${nome}</span></button>`;
  /* a pesquisa fica colada nos alimentos e filtra a lista enquanto a pessoa digita */
  const lista = `<section id="callista" aria-labelledby="calalh"><h2 class="calalh" id="calalh">Alimentos</h2>
    <ul class="calal">${calListaHtml()}</ul>
    <p id="calnada" class="nota mt2" role="status"${calTodos.some(calCasa) ? " hidden" : ""}>Nenhum alimento com esse nome. Tente outra palavra ou descreva a comida em texto.</p></section>`;
  return `<h1 tabindex="-1">Calorias</h1>
    <div class="calhoje">${calCartao()}</div>
    <div class="caladd">
      <h2 id="caladd-t" tabindex="-1">${calTituloAdd()}</h2>
      <section class="calcaixa" aria-labelledby="caladd-t"><p class="calcomo">Adicione com foto do prato, código de barras, rótulo nutricional${qualVozOk() ? ", áudio" : ""} ou texto</p>
      <div class="calvias">${via('pratoCamera" data-modo="foto"' + (r === 0 ? " disabled" : ""), IC_PRATO, "Foto", "Fotografar prato de comida")}${via('pratoCamera" data-modo="codigo"', IC_BARRAS, "Código", "Ler código de barras")}${via('pratoCamera" data-modo="rotulo"', IC_ROTULO, "Rótulo", r === 0 ? "Digitar rótulo nutricional" : "Fotografar rótulo nutricional")}${qualVozOk() ? via('pratoDescrever" data-voz="1"', I.mic, "Áudio", "Descrever uma comida em áudio") : ""}${via('pratoDescrever"', I.teclado, "Texto", "Descrever uma comida em texto")}</div>
      ${lim ? `<p class="s p2">${r} de ${lim} ${fotos(lim)} ${r === 1 || lim === 1 ? "disponível" : "disponíveis"} hoje</p>` : ""}${calPara() ? '<button class="btn b2 mt" data-a="refVolta">Voltar às refeições</button>' : ""}</section>
      ${lim === 0 ? `<div class="nota mt2">A foto do prato e a leitura de rótulo fazem parte dos planos. ${SO_COM_PLANO}<button class="btn b2 mt" data-a="reativar">Reativar o plano</button></div>` : r === 0 ? `<p class="nota mt2">Você já usou ${lim === 1 ? "a foto ou o rótulo" : `as ${lim} fotos ou rótulos`} de hoje. Amanhã tem de novo. O rótulo você ainda pode digitar.${S.plano === "basico" ? " No Pro e no Solidário são 3 por dia." : ""}</p>` : ""}
      <p class="calou">ou</p>
      <div id="calcomidas"${semAcento(T.calBusca || "") ? ' class="busca"' : ""}>
        <div class="calbusca">${I.lupa}<input type="search" id="calbusca" data-f="calbusca" placeholder="Pesquise uma comida" aria-label="Pesquisar comida para adicionar" autocomplete="off" enterkeyhint="search" value="${esc(T.calBusca || "")}"></div>
        ${lista}
      </div>
    </div>
    <p class="s p2 mt">A busca acha mais de ${Math.floor((ALIMENTOS.length - 1) / 10) * 10} alimentos. Valores da Tabela TACO (Unicamp), com porções aproximadas. Macarrão, leite desnatado, pizza, whey e sorvete vêm do USDA; lanches prontos, sushi e barra de cereal são médias.</p>`;
}
/* a lista tem mais de cem alimentos: entram os primeiros, e o resto conforme a pessoa rola. calTodos: o catálogo da última vez que a tela foi montada */
const CAL_LOTE = 20, calAosPoucos = typeof IntersectionObserver === "function"; let calTodos = [], calOlho = null;
const calLinha = ({ nome, med, kcal, i, rec, fav, sin }) => `<li data-n="${esc(semAcento(nome))}"${sin ? ` data-s="${sin}"` : ""}><span><b>${fav ? calEstrela() : ""}${esc(nome)}</b><small>${med}</small></span>${S.pratoSemKcal || kcal == null ? "" : `<span class="kc">${kcal} kcal</span>`}<button class="calmais" data-a="calAvulso" data-v="${i}"${rec ? ' data-rec="1"' : ""}${fav ? ' data-fav="1"' : ""} aria-label="Adicionar ${esc(nome)}, ${med}">${I.mais}</button></li>`;
const calListaHtml = () => { const l = calTodos.filter(calCasa); return (calAosPoucos ? l.slice(0, T.calN ||= CAL_LOTE) : l).map(calLinha).join(""); };
function caloriasDepois() {
  calOlho?.disconnect(); calOlho = null;
  const ul = calAosPoucos && S.tela === "calorias" && $("#callista .calal"), fim = ul && ul.lastElementChild, l = fim ? calTodos.filter(calCasa) : []; if (l.length <= T.calN) return;
  calOlho = new IntersectionObserver(v => { if (!v.some(x => x.isIntersecting)) return;
    ul.insertAdjacentHTML("beforeend", l.slice(T.calN, T.calN += CAL_LOTE).map(calLinha).join("")); caloriasDepois(); }, { root: $("#tela"), rootMargin: "0px 0px 1200px" });
  calOlho.observe(fim);
}
/* busca dos alimentos: sem acento e sem diferença de maiúscula; filtra a lista sem redesenhar a tela */
const semAcento = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const calBate = (texto, q) => q.split(/\s+/).every(p => texto.includes(p));
/* sem busca, os alimentos menos comuns ficam escondidos */
const calCasa = ({ nome, sin, extra }) => { const q = semAcento(T.calBusca || ""); return q ? calBate(semAcento(`${nome} ${sin || ""}`), q) : !extra; };
function calFiltra(v) {
  T.calBusca = v;
  const q = semAcento(v), ul = $("#callista .calal"), nada = $("#calnada"); T.calN = 0;
  if (ul) ul.innerHTML = calListaHtml();
  if (nada) nada.hidden = calTodos.some(calCasa);
  $("#calcomidas")?.classList.toggle("busca", !!q);
  caloriasDepois();
}
/* alimentos comuns, valores médios por porção: [nome, porção, gramas ou mL, kcal, carbo, prot, gord, unidade] */
const ALIMENTOS = [
  ["Arroz branco cozido", "4 colheres (100 g)", 100, 128, 28, 2.5, 0.2],
  ["Feijão cozido", "1 concha (100 g)", 100, 76, 13.6, 4.8, 0.5],
  ["Peito de frango grelhado", "1 filé (100 g)", 100, 159, 0, 32, 2.5],
  ["Carne bovina grelhada", "1 bife (100 g)", 100, 219, 0, 36, 7.3, "", "bife churrasco"],
  ["Ovo cozido", "1 unidade (50 g)", 50, 73, 0.6, 6.6, 4.8],
  ["Pão francês", "1 unidade (50 g)", 50, 150, 29, 4, 1.6],
  ["Batata-doce cozida", "1 pedaço (100 g)", 100, 77, 18.4, 0.6, 0.1],
  ["Banana", "1 unidade (70 g)", 70, 69, 18, 0.9, 0.1],
  ["Maçã", "1 unidade (130 g)", 130, 73, 20, 0.4, 0],
  ["Leite integral", "1 copo (200 mL)", 200, 123, 9.8, 6.6, 6.6, "mL"],
  ["Iogurte natural", "1 pote (170 g)", 170, 87, 6.6, 6.5, 4.9],
  ["Queijo minas", "1 fatia (30 g)", 30, 79, 1, 5.2, 6]
];
const CAL_COMUNS = ALIMENTOS.length;   // sem busca, a lista mostra só estes, os favoritos e os recentes
/* valores por 100 g da Tabela TACO, 4ª edição (NEPA/Unicamp); macarrão, leite desnatado, pizza, whey e sorvete: USDA, que a TACO não tem prontos. A medida caseira é aproximada.
   [nome, medida, gramas ou mL, kcal, carbo, prot, gord, unidade, outros nomes para a busca] */
const ALIM_100 = [
  ["Macarrão cozido", "1 prato", 150, 158, 30.9, 5.8, 0.9, "", "massa espaguete"],
  ["Arroz integral cozido", "4 colheres", 100, 124, 25.8, 2.6, 1],
  ["Feijão preto cozido", "1 concha", 100, 77, 14, 4.5, 0.5],
  ["Lentilha cozida", "1 concha", 100, 93, 16.3, 6.3, 0.5],
  ["Lasanha", "1 pedaço", 200, 164, 32.5, 5.8, 1.2, "", "massa macarrao"],
  ["Farofa temperada", "2 colheres", 30, 406, 80.3, 2.1, 9.1, "", "farinha mandioca"],
  ["Farinha de mandioca torrada", "1 colher", 15, 365, 89.2, 1.2, 0.3],
  ["Aveia em flocos", "2 colheres", 30, 394, 66.6, 13.9, 8.5],
  ["Cuscuz de milho", "1 fatia", 100, 113, 25.3, 2.2, 0.7, "", "nordestino flocao"],
  ["Cuscuz paulista", "1 fatia", 100, 142, 22.5, 2.6, 4.7],
  ["Polenta", "1 pedaço", 100, 103, 23.3, 2.3, 0.3, "", "angu fuba"],
  ["Tapioca com manteiga", "1 unidade", 100, 348, 63.6, 0.1, 10.9, "", "beiju"],
  ["Pão de forma integral", "2 fatias", 50, 253, 49.9, 9.4, 3.6],
  ["Pão de forma de milho", "2 fatias", 50, 292, 56.4, 8.3, 3.1],
  ["Pão de queijo", "1 unidade", 40, 363, 34.2, 5.1, 24.6],
  ["Bolo de chocolate", "1 fatia", 60, 410, 54.7, 6.2, 18.5],
  ["Biscoito cream cracker", "5 unidades", 30, 432, 68.7, 10.1, 14.4, "", "bolacha agua e sal"],
  ["Biscoito maisena", "6 unidades", 30, 443, 75.2, 8.1, 12, "", "bolacha"],
  ["Biscoito recheado de chocolate", "3 unidades", 30, 472, 70.5, 6.4, 19.6, "", "bolacha"],
  ["Milho verde em lata", "4 colheres", 100, 98, 17.1, 3.2, 2.4],
  ["Pipoca com óleo", "1 saquinho", 25, 448, 70.3, 9.9, 15.9],
  ["Batata cozida", "1 unidade", 100, 52, 11.9, 1.2, 0, "", "inglesa"],
  ["Batata frita", "1 porção", 100, 267, 35.6, 5, 13.1],
  ["Mandioca cozida", "1 pedaço", 100, 125, 30.1, 0.6, 0.3, "", "aipim macaxeira"],
  ["Mandioca frita", "1 porção", 100, 300, 50.2, 1.4, 11.2, "", "aipim macaxeira"],
  ["Cará cozido", "1 pedaço", 100, 78, 18.9, 1.5, 0.1, "", "inhame"],
  ["Abóbora cozida", "3 colheres", 100, 48, 10.8, 1.4, 0.7, "", "cabotia jerimum moranga"],
  ["Abobrinha cozida", "3 colheres", 100, 15, 3, 1.1, 0.2],
  ["Beterraba cozida", "3 fatias", 50, 32, 7.2, 1.3, 0.1],
  ["Cenoura crua", "1 unidade", 70, 34, 7.7, 1.3, 0.2],
  ["Cenoura cozida", "3 colheres", 70, 30, 6.7, 0.8, 0.2],
  ["Chuchu cozido", "3 colheres", 100, 19, 4.8, 0.4, 0],
  ["Brócolis cozido", "3 ramos", 80, 25, 4.4, 2.1, 0.5],
  ["Couve-flor cozida", "3 ramos", 80, 19, 3.9, 1.2, 0.3],
  ["Couve refogada", "2 colheres", 40, 90, 8.7, 1.7, 6.6, "", "mineira manteiga"],
  ["Alface", "4 folhas", 40, 11, 1.7, 1.4, 0.2, "", "salada"],
  ["Tomate", "1 unidade", 100, 15, 3.1, 1.1, 0.2, "", "salada"],
  ["Pepino", "5 fatias", 50, 10, 2, 0.9, 0, "", "salada"],
  ["Repolho cru", "2 colheres", 40, 17, 3.9, 0.9, 0.1, "", "salada"],
  ["Berinjela cozida", "3 colheres", 80, 19, 4.5, 0.7, 0.1],
  ["Espinafre refogado", "2 colheres", 50, 67, 4.2, 2.7, 5.4],
  ["Cebola crua", "3 fatias", 30, 39, 8.8, 1.7, 0.1],
  ["Abacate", "4 colheres", 100, 96, 6, 1.2, 8.4],
  ["Abacaxi", "1 fatia", 100, 48, 12.3, 0.9, 0.1],
  ["Açaí com xarope de guaraná", "1 tigela", 200, 110, 21.5, 0.7, 3.7],
  ["Banana-da-terra", "1 unidade", 120, 128, 33.7, 1.4, 0.2, "", "pacova"],
  ["Caqui", "1 unidade", 110, 71, 19.3, 0.4, 0.1],
  ["Goiaba", "1 unidade", 150, 54, 13, 1.1, 0.4],
  ["Kiwi", "1 unidade", 75, 51, 11.5, 1.3, 0.6],
  ["Laranja", "1 unidade", 130, 37, 8.9, 1, 0.1],
  ["Suco de laranja", "1 copo", 200, 33, 7.5, 0.7, 0.1, "mL"],
  ["Mamão papaia", "Meia unidade", 150, 40, 10.4, 0.5, 0.1, "", "papaya"],
  ["Mamão formosa", "1 fatia", 150, 45, 11.6, 0.8, 0.1],
  ["Manga", "1 fatia grande", 150, 72, 19.4, 0.4, 0.2, "", "palmer"],
  ["Maracujá", "1 unidade", 50, 68, 12.3, 2, 2.1],
  ["Melancia", "1 fatia", 200, 33, 8.1, 0.9, 0],
  ["Melão", "1 fatia", 150, 29, 7.5, 0.7, 0],
  ["Morango", "10 unidades", 120, 30, 6.8, 0.9, 0.3],
  ["Pera", "1 unidade", 130, 53, 14, 0.6, 0.1],
  ["Pêssego", "1 unidade", 100, 36, 9.3, 0.8, 0],
  ["Tangerina", "1 unidade", 130, 38, 9.6, 0.8, 0.1, "", "mexerica bergamota ponkan"],
  ["Uva", "1 cacho pequeno", 100, 49, 12.7, 0.6, 0.2],
  ["Carne moída", "4 colheres", 100, 212, 0, 26.7, 10.9, "", "acem bovina"],
  ["Picanha grelhada", "1 fatia", 100, 289, 0, 26.4, 19.5, "", "churrasco carne bovina"],
  ["Contrafilé grelhado", "1 bife", 100, 194, 0, 35.9, 4.5, "", "carne bovina churrasco"],
  ["Alcatra grelhada", "1 bife", 100, 241, 0, 31.9, 11.6, "", "carne bovina churrasco"],
  ["Costela assada", "1 pedaço", 100, 373, 0, 28.8, 27.7, "", "carne bovina churrasco"],
  ["Carne-seca cozida", "3 colheres", 80, 313, 0, 26.9, 21.9, "", "charque jaba bovina"],
  ["Fígado grelhado", "1 bife", 100, 225, 4.2, 29.9, 9, "", "carne bovina"],
  ["Coxa de frango cozida", "1 unidade", 50, 167, 0, 26.9, 5.8],
  ["Sobrecoxa de frango assada", "1 unidade", 80, 233, 0, 29.2, 12],
  ["Peito de frango cozido", "1 filé", 100, 163, 0, 31.5, 3.2, "", "desfiado"],
  ["Frango à milanesa", "1 filé", 100, 221, 7.5, 28.5, 7.8, "", "empanado"],
  ["Bisteca de porco grelhada", "1 unidade", 100, 280, 0, 28.9, 17.4, "", "suina"],
  ["Lombo de porco assado", "1 fatia", 100, 210, 0, 35.7, 6.4, "", "suino"],
  ["Pernil assado", "1 fatia", 100, 262, 0, 32.1, 13.9, "", "porco suino"],
  ["Linguiça de porco grelhada", "1 gomo", 60, 296, 0, 23.2, 21.9, "", "churrasco calabresa toscana"],
  ["Linguiça de frango grelhada", "1 gomo", 60, 244, 0, 18.2, 18.4, "", "churrasco"],
  ["Presunto", "2 fatias", 30, 94, 2.1, 14.3, 2.7],
  ["Mortadela", "2 fatias", 30, 269, 5.8, 11.9, 21.6],
  ["Hambúrguer grelhado", "1 unidade", 80, 210, 11.3, 13.2, 12.4, "", "carne bovina"],
  ["Atum em lata", "3 colheres", 60, 166, 0, 26.2, 6, "", "peixe"],
  ["Sardinha em lata", "2 unidades", 60, 285, 0, 15.9, 24.1, "", "peixe"],
  ["Sardinha assada", "2 unidades", 100, 164, 0, 32.2, 3, "", "peixe"],
  ["Salmão grelhado", "1 filé", 100, 243, 0, 26.1, 14.5, "", "peixe"],
  ["Pescada frita", "1 filé", 100, 154, 0, 28.6, 3.6, "", "peixe"],
  ["Merluça assada", "1 filé", 100, 122, 0, 26.6, 0.9, "", "peixe file grelhado"],
  ["Camarão cozido", "6 unidades", 100, 90, 0, 19, 1],
  ["Ovo frito", "1 unidade", 50, 240, 1.2, 15.6, 18.6],
  ["Omelete de queijo", "1 unidade", 100, 268, 0.4, 15.6, 22, "", "ovo mexido"],
  ["Clara de ovo cozida", "1 unidade", 35, 59, 0, 13.4, 0.1],
  ["Iogurte desnatado", "1 pote", 170, 41, 5.8, 3.8, 0.3],
  ["Iogurte de morango", "1 pote", 170, 70, 9.7, 2.7, 2.3],
  ["Queijo muçarela", "2 fatias", 30, 330, 3, 22.6, 25.2, "", "mussarela"],
  ["Queijo prato", "2 fatias", 30, 360, 1.9, 22.7, 29.1],
  ["Queijo parmesão ralado", "1 colher", 10, 453, 1.7, 35.5, 33.5],
  ["Ricota", "1 fatia", 50, 140, 3.8, 12.6, 8.1, "", "queijo"],
  ["Creme de leite", "1 colher", 15, 221, 4.5, 1.5, 22.5],
  ["Manteiga", "1 colher de chá", 5, 726, 0.1, 0.4, 82.4],
  ["Margarina", "1 colher de chá", 5, 596, 0, 0, 67.4],
  ["Azeite", "1 colher", 8, 884, 0, 0, 100, "", "oliva"],
  ["Maionese", "1 colher", 12, 302, 7.9, 0.6, 30.5],
  ["Feijoada", "1 concha", 200, 117, 11.6, 8.7, 6.5],
  ["Estrogonofe de carne", "1 concha", 150, 173, 3, 15, 10.8, "", "strogonoff"],
  ["Estrogonofe de frango", "1 concha", 150, 157, 2.6, 17.6, 8, "", "strogonoff"],
  ["Baião de dois", "4 colheres", 150, 136, 20.4, 6.2, 3.2, "", "arroz feijao"],
  ["Vaca atolada", "1 concha", 150, 145, 10.1, 5.1, 9.3, "", "mandioca costela"],
  ["Vatapá", "2 colheres", 100, 255, 9.8, 6, 23.2],
  ["Acarajé", "1 unidade", 100, 289, 19.1, 8.3, 19.9],
  ["Coxinha de frango", "1 unidade", 80, 283, 34.5, 9.6, 11.8, "", "salgado"],
  ["Pastel de carne", "1 unidade", 80, 388, 43.8, 10.1, 20.1, "", "salgado"],
  ["Pastel de queijo", "1 unidade", 80, 422, 48.1, 8.7, 22.7, "", "salgado"],
  ["Quibe assado", "1 pedaço", 100, 136, 12.9, 14.6, 2.7, "", "kibe"],
  ["Quibe frito", "1 unidade", 80, 254, 12.3, 14.9, 15.8, "", "kibe salgado"],
  ["Empada de frango", "1 unidade", 60, 358, 47.5, 6.9, 15.6, "", "salgado"],
  ["Yakisoba", "1 prato", 300, 113, 18.2, 7.5, 2.6, "", "macarrao"],
  ["Salada com maionese", "3 colheres", 100, 96, 8.9, 1.1, 7, "", "legumes"],
  ["Tacacá", "1 cuia", 300, 47, 3.4, 7, 0.4],
  ["Amendoim torrado", "1 punhado", 30, 606, 18.7, 22.5, 54],
  ["Paçoca", "1 unidade", 20, 487, 52.4, 16, 26.1, "", "amendoim doce"],
  ["Castanha-de-caju", "1 punhado", 30, 570, 29.1, 18.5, 46.3],
  ["Castanha-do-pará", "2 unidades", 8, 643, 15.1, 14.5, 63.5, "", "brasil"],
  ["Nozes", "3 unidades", 15, 620, 18.4, 14, 59.4],
  ["Chocolate ao leite", "4 quadradinhos", 25, 540, 59.6, 7.2, 30.3, "", "doce"],
  ["Doce de leite", "1 colher", 20, 306, 59.5, 5.5, 6],
  ["Mel", "1 colher", 15, 309, 84, 0, 0],
  ["Açúcar", "1 colher de chá", 5, 387, 99.5, 0.3, 0],
  ["Rapadura", "1 pedaço", 30, 352, 90.8, 1, 0.1, "", "doce"],
  ["Café sem açúcar", "1 xícara", 50, 9, 1.5, 0.7, 0.1, "mL"],
  ["Refrigerante de cola", "1 lata", 350, 34, 8.7, 0, 0, "mL", "coca coca-cola refri"],
  ["Refrigerante de guaraná", "1 lata", 350, 39, 10, 0, 0, "mL"],
  ["Água de coco", "1 copo", 200, 22, 5.3, 0, 0, "mL"],
  ["Caldo de cana", "1 copo", 200, 65, 18.1, 0, 0, "mL", "garapa"],
  ["Achocolatado em pó", "2 colheres", 20, 401, 91.2, 4.2, 2.2],
  ["Leite de soja natural", "1 copo", 200, 39, 4.3, 2.4, 1.6, "mL"],
  ["Tofu", "1 fatia", 50, 64, 2.1, 6.5, 4, "", "soja queijo"],
  ["Cerveja pilsen", "1 lata", 350, 41, 3.3, 0.6, 0, "mL", "chopp"],
  ["Leite desnatado", "1 copo", 200, 34, 5, 3.4, 0.1, "mL"],
  ["Água", "1 copo", 200, 0, 0, 0, 0, "mL"],
  ["Chá sem açúcar", "1 xícara", 200, 1, 0.3, 0, 0, "mL", "mate camomila verde preto"],
  ["Hambúrguer com pão", "1 unidade", 110, 250, 29, 12.3, 9.4, "", "sanduiche lanche burger"],
  ["X-salada", "1 unidade", 200, 249, 20, 13, 13, "", "xis cheeseburger cheese burger lanche sanduiche"],
  ["Misto-quente", "1 unidade", 110, 268, 26, 14, 12, "", "sanduiche presunto queijo"],
  ["Sanduíche natural de frango", "1 unidade", 150, 191, 20, 12, 7, "", "lanche"],
  ["Sushi", "6 peças", 150, 145, 28, 5, 1.4, "", "japones hot roll uramaki temaki"],
  ["Macarrão instantâneo", "1 pacote", 85, 440, 62, 9.5, 17, "", "miojo lamen"],
  ["Vitamina de banana", "1 copo", 300, 81, 13, 2.8, 2, "mL", "leite batida"],
  ["Barra de cereal", "1 unidade", 22, 389, 72, 5, 9, "", "barrinha"],
  ["Creatina", "1 dose", 5, 0, 0, 0, 0, "", "suplemento"],
  ["Pizza de queijo", "1 fatia", 107, 266, 33.6, 11.2, 9.3, "", "mussarela muçarela"],
  ["Whey protein em pó", "1 dose", 30, 352, 6.3, 78.1, 1.6, "", "proteina suplemento scoop"],
  ["Sorvete de creme", "1 bola", 60, 207, 23.6, 3.5, 11, "", "baunilha gelato"]
];
ALIMENTOS.push(...ALIM_100.map(([nome, med, g, kcal, c, p, gd, un, sin]) => { const f = v => Math.round(v * g) / 100;
  return [nome, `${med} (${g} ${un || "g"})`, g, Math.round(f(kcal)), f(c), f(p), f(gd), un || undefined, sin]; }));
/* favoritos: uma cópia do alimento com a porção, para valer também para o que veio de foto, rótulo ou código */
const FAV_MAX = 30;
const calFavs = () => Array.isArray(S.calFav) ? S.calFav : [];
const calEhFav = item => calFavs().some(f => calChaveCatalogo(f.item.nome, f.item.unidade) === calChaveCatalogo(item.nome, item.unidade));
/* a estrela cheia marca o favorito em toda lista de comida */
const calEstrela = () => `${I.estrela.replace("<svg", '<svg class="favst"')}<span class="sr">Favorito: </span>`;
const calMedida = item => item.g0 ? `${fmtK(gDe(item))} ${item.unidade === "mL" ? "mL" : "g"}` : "Última porção";
const calSemKcal = (item, origem) => origem === "descricao" && !item.kcal0;
/* alimento por trás do botão +: dos favoritos, dos recentes ou da lista */
function calFonte(d) {
  if (d.fav) return calFavs()[+d.v] || null;
  if (d.rec) return calRecentes()[+d.v] || null;
  const a = ALIMENTOS[+d.v]; return a ? { item: calItemAvulso(a), origem: "avulso", med: a[1] } : null;
}
/* repetir: a última vez que esta refeição foi registrada, até 60 dias atrás */
function refUltima(ref) {
  const hoje = diaLocal();
  for (let n = 1; n <= 60; n++) { const dia = isoMais(hoje, -n), regs = refRegistros(ref, calRegs(dia)).filter(r => r.itens.length); if (regs.length) return { dia, regs }; }
  return null;
}
const refDiaFala = dia => { const n = (Date.parse(diaLocal()) - Date.parse(dia)) / 864e5; return n === 1 ? "ontem" : n < 7 ? ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"][new Date(dia + "T00:00:00Z").getUTCDay()] : dataLonga(dia); };
function refRepeteDe(ref) {
  const u = refUltima(ref); if (!u) return null;
  const itens = refAgrupa(u.regs).flatMap(r => r.itens), nomes = itens.slice(0, 3).map((x, i) => i ? x.nome.toLowerCase() : x.nome);
  return { quando: refDiaFala(u.dia), tx: nomes.join(", ") + (itens.length > 3 ? ` e mais ${itens.length - 3}` : "") };
}
const calChaveCatalogo = (nome, unidade) => JSON.stringify([semAcento(nome), unidade || "g"]);
function calRecentes() {
  const D = calDados().dias, hoje = diaLocal();
  const dias = demoComida() ? { ...D, [hoje]: calRegs(hoje) } : D;
  const vistos = new Set(), recentes = [];
  for (const dia of Object.keys(dias).sort().reverse()) {
    const regs = [...dias[dia]].reverse().sort((a, b) => (b.at || 0) - (a.at || 0));
    for (const { origem, itens } of regs) {
      for (const item of itens) {
        const chave = calChaveCatalogo(item.nome, item.unidade);
        if (vistos.has(chave)) continue;
        vistos.add(chave);
        recentes.push({ item, origem });
        if (recentes.length === 5) return recentes;
      }
    }
  }
  return recentes;
}
function calCatalogo() {
  const chaves = new Set(), novo = (nome, un) => { const c = calChaveCatalogo(nome, un); return !chaves.has(c) && !!chaves.add(c); };
  const linha = (tipo) => ({ item, origem }, i) => novo(item.nome, item.unidade) ? [{ i, [tipo]: true, nome: item.nome, med: calMedida(item), kcal: calSemKcal(item, origem) ? null : kcalDe(item) }] : [];
  return [
    ...calFavs().flatMap(linha("fav")),
    ...calRecentes().flatMap(linha("rec")),
    ...ALIMENTOS.flatMap(([nome, med, , kcal, , , , unidade, sin], i) =>
      novo(nome, unidade) ? [{ nome, med, kcal, i, sin, extra: i >= CAL_COMUNS }] : [])
  ];
}
function calItemAvulso([nome, , g0, kcal0, c0, p0, gd0, unidade]) {
  return { nome, g0, kcal0, c0, p0, gd0, por: 1, ...(unidade ? { unidade } : {}) };
}
const DEMO_REFEICOES = [
  ["cafe", [[5, 9, 7], [4, 5, 8], [10, 7, 11]], 1],
  ["almoco", [[0, 1, 2], [0, 1, 3], [6, 1, 2]], 1.6],
  ["jantar", [[0, 1, 4], [6, 2, 11], [0, 3, 6]], 1.4],
  ["lanche", [[10, 8], [9, 7], [5, 11]], 1]
];
function demoRefeicoes(dia) {
  const hoje = diaLocal();
  if (dia < demoInicioHistorico(hoje) || dia > hoje) return [];
  const at = Date.parse(dia + "T12:00:00Z"), n = Math.floor(at / 86400000);
  return DEMO_REFEICOES.map(([ref, opcoes, base], i) => {
    const opcao = opcoes[(n + i) % opcoes.length];
    const itens = opcao.map((id, j) => {
      const item = calItemAvulso(ALIMENTOS[id]), qtd = base * (0.87 + ((n * 3 + i * 7 + j * 5) % 12) * 0.035);
      return { ...item, g0: Math.round(item.g0 * qtd), kcal0: Math.round(item.kcal0 * qtd),
        c0: item.c0 * qtd, p0: item.p0 * qtd, gd0: item.gd0 * qtd };
    });
    return { id: `demo-${dia}-${ref}`, ref, origem: "avulso", at: at + i * 3600000, itens };
  });
}
const REF_PAGINA = 5;
/* o mesmo catálogo serve à refeição em edição e ao prato da foto */
const catAberto = () => S.tela === "prato" ? T.prBusca : T.calEd;
function refCatalogoLista(ed) {
  const achados = ALIMENTOS.map((a, i) => ({ a, i })).filter(({ a }) => calBate(semAcento(`${a[0]} ${a[8] || ""}`), semAcento(ed.busca || "")));
  const linhas = achados.slice(0, ed.limite).map(({ a: [nome, med, , kcal, , , , unidade], i }) => `<li><span><b>${calEhFav({ nome, unidade }) ? calEstrela() : ""}${nome}</b><small>${med}</small></span>
    ${S.pratoSemKcal ? "" : `<span class="kc">${kcal} kcal</span>`}<button class="calmais" data-a="refAdiciona" data-v="${i}" aria-label="Adicionar ${nome}">${I.mais}</button></li>`).join("");
  return `${linhas ? `<ul class="calal">${linhas}</ul>` : '<p class="nota mt2" role="status">Nenhum alimento encontrado.</p>'}
    ${achados.length > ed.limite ? '<button class="btn b2" data-a="refMais">Carregar mais</button>' : ""}`;
}
function pratoCameraTela(estado) {
  const foto = estado.modo === "foto", cod = estado.modo === "codigo", rot = estado.modo === "rotulo";
  return `<section class="comida-camera">
    <video id="barra-video" muted playsinline webkit-playsinline autoplay hidden></video>
    <div id="comida-mira" class="comida-mira${rot ? " rotulo" : ""}" aria-hidden="true" ${foto ? "hidden" : ""}></div>
    <div class="comida-topo">
      <button class="comida-fechar" data-a="fechar" aria-label="Fechar câmera">${I.voltar}</button>
      <div class="comida-modos" role="group" aria-label="Modo da câmera">
        <button id="comida-foto" data-a="comidaModo" data-v="foto" aria-pressed="${foto}" aria-label="Fotografar prato de comida" ${pratoRestam() > 0 ? "" : "disabled"}>${I.camera}<span>Prato</span></button>
        <button id="comida-rotulo" data-a="comidaModo" data-v="rotulo" aria-pressed="${rot}" aria-label="${pratoRestam() > 0 ? "Ler" : "Digitar"} rótulo nutricional">${IC_ROTULO}<span>Rótulo</span></button>
        <button id="comida-codigo" data-a="comidaModo" data-v="codigo" aria-pressed="${cod}" aria-label="Ler código de barras">${IC_BARRAS}<span>Código</span></button>
      </div>
    </div>
    <div class="comida-centro">
      <p id="barra-status" role="status"></p>
    </div>
    <div class="comida-base">
      <label class="comida-galeria${cod ? " off" : ""}">${ic(GALERIA_IC)}<input type="file" accept="image/*" data-f="comida-galeria" ${cod ? "disabled" : ""} aria-label="Usar foto da galeria"></label>
      <button id="comida-captura" data-a="comidaCapturar" aria-label="${rot ? "Fotografar rótulo" : "Capturar foto"}" ${cod ? "hidden" : ""} disabled></button>
      <button id="comida-manual" data-a="barraAbrir" ${cod ? "" : "hidden"}>Digitar código de barras</button>
      <button id="comida-flash" data-a="comidaFlash" aria-label="Flash" aria-pressed="false" disabled>${ic('<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>')}</button>
    </div>
  </section>`;
}
const FORMATOS_BARRA = ["ean_13", "ean_8", "upc_a"];
const OFF_FONTE = "https://world.openfoodfacts.org/product/";
const BARRA_ERROS = {
  codigo: "Confira os dígitos impressos na embalagem.",
  nao_encontrado: "Esse produto não foi encontrado. Confira o código ou descreva a comida pelo rótulo.",
  limite: "A consulta atingiu o limite agora. Tente novamente mais tarde ou preencha pelo rótulo.",
  consulta: "Não foi possível consultar o Open Food Facts agora. Tente de novo ou preencha pelo rótulo.",
  indisponivel: "A consulta por código ainda não está configurada nesta versão. Você pode preencher pelo rótulo."
};
function barraEndpoint() {
  if (location.hostname === "127.0.0.1" || location.hostname === "localhost") return "http://127.0.0.1:8767/alimento";
  return PRATO_URL ? new URL("/alimento", PRATO_URL).href : "";
}
function barraEntrada(estado) {
  abrir("Ler código de barras", `
    <label class="rot" for="barra-codigo">Digite o código da embalagem</label>
    <input class="campo" id="barra-codigo" inputmode="numeric" autocomplete="off" maxlength="14" value="${esc(estado.codigo)}">
    ${estado.erro ? `<p class="erro mt" role="alert">${BARRA_ERROS[estado.erro]}</p>` : ""}
    <div class="acbot mt2"><button class="btn" data-a="barraBuscar">Buscar produto</button>
    ${estado.erro ? '<button class="btn b2" data-a="pratoDescrever">Preencher pelo rótulo</button>' : ""}
    <button class="btn b2" data-a="pratoCamera" data-modo="codigo">Voltar à câmera</button></div>`);
}
function barraParar(estado = T.barras) {
  const camera = estado?.camera;
  if (!camera) return;
  estado.camera = null;
  pararLeitura(camera);
  camera.stream?.getTracks().forEach(track => track.stop());
  if (camera.video) { camera.video.srcObject = null; camera.video.hidden = true; }
}
function barraFechar() {
  const estado = T.barras;
  barraParar(estado);
  estado?.consulta?.abort();
  T.barras = null;
}
async function leitorDeBarras() {
  const nativo = window.BarcodeDetector;
  if (nativo?.getSupportedFormats) {
    const formatos = await nativo.getSupportedFormats().catch(() => []);
    if (FORMATOS_BARRA.every(f => formatos.includes(f))) return new nativo({ formats: FORMATOS_BARRA });
  }
  const { BarcodeDetector } = await import("https://fastly.jsdelivr.net/npm/barcode-detector@3.2.6/dist/es/ponyfill.min.js");
  return new BarcodeDetector({ formats: FORMATOS_BARRA });
}
const comidaAtiva = estado => T.barras === estado && dlg.open;
/* no código de barras não há galeria: o caminho é digitar os números */
const semCameraTx = estado => `Câmera indisponível. ${estado.modo === "codigo" ? "Digite o código de barras." : "Você pode usar uma foto da galeria."}`;
const comidaStatus = texto => { $("#barra-status").textContent = texto; };
const codigoDetectado = itens => itens.find(item => /^(?:\d{8}|\d{12,14})$/.test(item.rawValue))?.rawValue;
function pararLeitura(camera) {
  if (!camera) return;
  clearTimeout(camera.timer);
  camera.leitura?.mira.classList.remove("lendo");
  camera.leitura = null;
}
function comidaRecorte(camera) {
  const { video } = camera;
  if (!video.videoWidth || !video.videoHeight) return null;
  const quadro = video.getBoundingClientRect(), mira = $("#comida-mira").getBoundingClientRect();
  if (!quadro.width || !quadro.height || !mira.width || !mira.height) return null;
  // O object-fit: cover centraliza o vídeo e corta o excesso nas bordas.
  const escala = Math.max(quadro.width / video.videoWidth, quadro.height / video.videoHeight);
  const esquerda = quadro.left + (quadro.width - video.videoWidth * escala) / 2;
  const topo = quadro.top + (quadro.height - video.videoHeight * escala) / 2;
  const largura = mira.width / escala, altura = mira.height / escala;
  const recorte = camera.recorte ||= document.createElement("canvas");
  const w = Math.max(1, Math.round(largura)), h = Math.max(1, Math.round(altura));
  if (recorte.width !== w) recorte.width = w;
  if (recorte.height !== h) recorte.height = h;
  recorte.getContext("2d").drawImage(video, (mira.left - esquerda) / escala, (mira.top - topo) / escala,
    largura, altura, 0, 0, w, h);
  return recorte;
}
async function comidaLer(estado, aviso = "") {
  const camera = estado.camera;
  if (!camera?.pronta || estado.modo !== "codigo") return;
  pararLeitura(camera);
  const leitura = camera.leitura = { mira: $("#comida-mira") };
  const ativa = () => comidaAtiva(estado) && estado.camera === camera && camera.leitura === leitura;
  try {
    comidaStatus(aviso);
    leitura.mira.classList.add("lendo");   // o laser anda enquanto o leitor ainda baixa
    const detector = camera.detector ||= await leitorDeBarras();
    if (!ativa()) return;
    async function quadro() {
      if (!ativa()) return;
      try {
        const recorte = camera.video.readyState >= 2 ? comidaRecorte(camera) : null;
        const codigo = recorte ? codigoDetectado(await detector.detect(recorte)) : null;
        if (!ativa()) return;
        if (codigo) { AC.barraBuscar({ codigo }); return; }
        camera.timer = setTimeout(quadro, 250);
      } catch {
        if (ativa()) {
          pararLeitura(camera);
          comidaStatus("A leitura falhou. Use uma foto ou digite o código.");
        }
      }
    }
    quadro();
  } catch {
    if (ativa()) {
      pararLeitura(camera);
      comidaStatus("A leitura está indisponível. Digite o código da embalagem.");
    }
  }
}
const GALERIA_IC = '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 4 4 4-5 5 6"/>';
/* galeria só na foto do prato; no código de barras fica apagada (sem sumir) */
function galeriaAtualiza(estado) {
  const g = $(".comida-galeria"), inp = g && g.querySelector("input"); if (!inp) return;
  const off = estado.modo === "codigo";
  g.classList.toggle("off", off); inp.disabled = off;
}
/* galeria: no app do celular, abre direto as fotos (sem o menu do iPhone com câmera e arquivos).
   O app avisa que sabe fazer isso com window.poteNativo.galeria e devolve a foto em poteGaleriaFoto */
window.poteGaleriaFoto = async url => {
  if (typeof url !== "string" || !/^data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(url) || url.length > 12000000) return;
  try { const b = await (await fetch(url)).blob(); comidaGaleria(new File([b], "galeria.jpg", { type: b.type || "image/jpeg" })); } catch (e) { toast("Não deu para abrir essa foto. Tente outra."); }
};
document.addEventListener("click", e => {
  const g = e.target.closest && e.target.closest(".comida-galeria");
  if (!g) return;
  if (g.classList.contains("off")) { e.preventDefault(); e.stopPropagation(); return; }
  if (!window.poteNativo?.galeria || !window.ReactNativeWebView) return;
  e.preventDefault(); e.stopPropagation();
  window.ReactNativeWebView.postMessage(JSON.stringify({ tipo: "galeria" }));
}, true);
async function comidaAbrirCamera(estado) {
  const video = $("#barra-video");
  const camera = estado.camera = { video };
  comidaStatus("Abrindo a câmera…");
  try {
    // sem pedir tamanho, o iPhone entrega 640×480; pede Full HD (ou o mais perto que a câmera tiver)
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    if (!comidaAtiva(estado)) { stream.getTracks().forEach(track => track.stop()); return; }
    camera.stream = stream;
    video.srcObject = stream;
    video.hidden = false;
    // no iPhone, o play() pode nunca terminar se o navegador não deixar o vídeo na página: desiste depois de 6 s
    await Promise.race([video.play(), new Promise((ok, erro) => setTimeout(() => video.readyState >= 2 ? ok() : erro(new Error("tempo")), 6000))]);
    if (!comidaAtiva(estado) || estado.camera !== camera) return;
    camera.pronta = true;
    camera.track = stream.getVideoTracks?.()[0];
    $("#comida-captura").disabled = false;
    $("#comida-flash").disabled = !camera.track?.getCapabilities?.().torch;
    comidaStatus("");
    comidaLer(estado);
  } catch {
    if (!comidaAtiva(estado) || estado.camera !== camera) return;
    barraParar(estado);
    estado.semCamera = true; comidaStatus(semCameraTx(estado));
  }
}
async function comidaGaleria(file) {
  const estado = T.barras;
  if (!estado?.modo || !file) return;
  if (estado.modo === "foto") { await pratoArquivo(file, null, estado); return; }
  if (estado.modo === "rotulo") { await rotuloArquivo(file, estado); return; }
  pararLeitura(estado.camera);
  const leitura = estado.galeria = {};
  const ativa = () => comidaAtiva(estado) && estado.modo === "codigo" && estado.galeria === leitura;
  comidaStatus("Lendo código na foto…");
  try {
    const detector = estado.camera?.detector || await leitorDeBarras();
    const codigo = codigoDetectado(await detector.detect(file));
    if (!ativa()) return;
    if (codigo) { AC.barraBuscar({ codigo }); return; }
  } catch {
    if (!ativa()) return;
  }
  const aviso = "Não foi possível ler a foto. Aponte a câmera para o código ou digite o número.";
  comidaStatus(aviso);
  comidaLer(estado, aviso);
}
function barraConfirmacao(estado) {
  const p = estado.produto, completos = p.unidade && [p.kcal, p.carb, p.prot, p.gord].every(v => Number.isFinite(v));
  abrir("Confirme o produto", `<h3 class="mt">${esc(p.nome)}</h3>
    <p class="s p2">${[p.marca, p.embalagem].filter(Boolean).map(esc).join(" · ")}</p>
    <p class="s p2">Código ${esc(p.codigo)} · <a href="${OFF_FONTE}${esc(p.codigo)}" target="_blank" rel="noopener noreferrer">Open Food Facts</a></p>
    ${completos ? `<p class="s p2 mt">Por 100 ${p.unidade}: ${fmtK(p.kcal)} kcal · ${p.carb.toLocaleString("pt-BR")} g de carboidratos · ${p.prot.toLocaleString("pt-BR")} g de proteínas · ${p.gord.toLocaleString("pt-BR")} g de gorduras</p>
      <label class="rot" for="barra-porcao">Quantidade consumida (${p.unidade})</label>
      <input class="campo" id="barra-porcao" inputmode="decimal" autocomplete="off" placeholder="Ex.: 100">
      <label class="rot" for="barra-ref">Refeição</label>
      <select class="campo" id="barra-ref">${REFS.map(([k, nome]) => `<option value="${k}"${k === refPadrao() ? " selected" : ""}>${nome}</option>`).join("")}</select>
      <p class="erro" id="barra-erro" role="alert" hidden></p>
      <div class="acbot mt2"><button class="btn" data-a="barraRegistrar">Confirmar e registrar</button><button class="btn b2" data-a="barraVoltar">Trocar código</button></div>`
    : '<p class="nota mt">O cadastro está incompleto. Preencha os valores conforme o rótulo.</p><div class="acbot mt2"><button class="btn" data-a="pratoDescrever" data-rotulo="1">Preencher pelo rótulo</button><button class="btn b2" data-a="barraVoltar">Trocar código</button></div>'}`);
}
function calHistoricoHtml(dia, sem) {
  const regs = calRegs(dia), itens = regs.flatMap(r => r.itens);
  if (!itens.length) return '<p class="p2 mt">Nenhuma comida registrada neste dia.</p>';
  const [c, p, g] = calMacros(itens);
  const totais = [["Calorias", pratoKcal(itens), "kcal"], ["Proteínas", p, "g"], ["Carboidratos", c, "g"], ["Gorduras", g, "g"]];
  return `${sem ? "" : `<dl class="calhist-totais">${totais.map(([nome, valor, unidade]) =>
    `<div><dt>${nome}</dt><dd>${fmtK(valor)} ${unidade}</dd></div>`).join("")}</dl>`}
    ${calRefeicoes(regs, sem, true)}`;
}
function calPreferencias() {
  const hoje = diaLocal(), dia = T.calHistorico && T.calHistorico <= hoje ? T.calHistorico : hoje;
  const regs = calRegs(), meta = calMeta(), sem = S.pratoSemKcal;
  return `<div class="acbot mt2">
      <button class="btn b2" data-a="calMetaAbrir">${meta ? "Ajustar meta" : "Calcular minha meta"}</button>
      <button class="btn b2" data-a="pratoKcal" aria-pressed="${!!sem}">${sem ? "Mostrar as calorias" : "Esconder as calorias"}</button>
    </div>
    <section class="mt2" aria-labelledby="calhist-t"><h2 id="calhist-t">Histórico alimentar</h2>
      <label class="rot" for="calhist-data">Data</label>
      <input class="campo" type="date" id="calhist-data" data-f="calhistorico" max="${hoje}" value="${dia}">
      ${dia === hoje ? '<p class="s p2 mt">Escolha uma data anterior para consultar os registros.</p>' : calHistoricoHtml(dia, sem)}
    </section>
    <section class="mt2" aria-labelledby="refh"${dia === hoje ? "" : " hidden"}><h2 id="refh">Registros de hoje</h2>
      ${regs.length ? `<ul class="calref">${REFS.map(([k, n, icn]) => {
        const rs = regs.filter(x => x.ref === k);
        return rs.length ? `<li><div class="calrh">${I[icn]}<b>${n}</b>${sem ? "" : `<span class="p2">${fmtK(pratoKcal(rs.flatMap(x => x.itens)))} kcal</span>`}</div>${rs.map(x => `<button class="calit" data-a="pratoVer" data-v="${esc(x.id)}"><span>${esc(x.itens.map(i => i.nome).join(", "))}</span>${I.seta}</button>`).join("")}</li>` : "";
      }).join("")}</ul>` : '<p class="p2">Nenhuma comida registrada hoje.</p>'}
    </section>`;
}
/* "2 ovos e arroz" vira alimentos da lista, com a quantidade. O que não está na lista fica com o nome escrito e sem calorias */
const COMIDA_N = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, meio: .5, meia: .5 };
const COMIDA_G = { colher: 25, copo: 200, xicara: 150, concha: 100, prato: 250, tigela: 200, lata: 350, garrafa: 600 };
const COMIDA_M = "colher|copo|xicara|concha|prato|tigela|lata|garrafa|fatia|unidade|pedaco|bife|file|posta|gomo|pote|porcao|punhado|bola|dose|cacho|folha|ramo|quadradinho|cuia|saquinho|scoop";
const comidaUm = p => p.replace(/(aes|oes)$/, "ao").replace(/([rzs])es$/, "$1").replace(/s$/, "");
const comidaPal = t => semAcento(t).split(/[^a-z0-9]+/).filter(p => p && !["de", "do", "da", "dos", "das", "o", "a", "os", "as", "no", "na"].includes(p)).map(comidaUm);
function comidaAcha(tx) {
  const q = comidaPal(tx); if (!q.length) return null;
  if (q.join() === "salada") q[0] = "alface";
  if (q.join() === "hamburguer" || q.join() === "burger") q.push("pao");
  if (q.join() === "peixe") q.push("file");
  let melhor = null;
  ALIMENTOS.forEach((a, i) => {
    const nome = comidaPal(a[0]), sin = comidaPal(a[8] || "");
    if (!q.every(p => nome.includes(p) || sin.includes(p))) return;
    const hifen = semAcento(a[0]).startsWith(semAcento(q[0]) + "-");
    const nota = (nome.join(" ") === q.join(" ") ? 0 : !hifen && (i < CAL_COMUNS && q.every(p => nome.includes(p)) || q.every((p, j) => nome[j] === p)) ? 1 : q.every(p => nome.includes(p)) ? 2 : 3) * 1000 + i;
    if (!melhor || nota < melhor[0]) melhor = [nota, a];
  });
  return melhor && melhor[1];
}
function comidaParte(tx) {
  let t = semAcento(tx).replace(/^(eu )?(comi|bebi|tomei|almocei|jantei)\s+/, "").trim(), n = 1, u = "", tem = false;
  const m = t.match(/^(\d+(?:[.,]\d+)?|[a-z]+)\s*(.*)$/), v = m && (COMIDA_N[m[1]] ?? (/^\d/.test(m[1]) ? +m[1].replace(",", ".") : null));
  if (v != null) { n = v; t = m[2]; tem = true; }
  const p = t.match(/^(kg|quilos?|g|gramas?|ml|litros?|l)\b\s*(?:de\s+)?(.*)$/) || t.match(new RegExp(`^(${COMIDA_M})(?:s|es)?\\b(?:\\s+de\\s+\\w+(?=\\s+de))?\\s*(?:de\\s+)?(.+)$`));
  if (p && p[2]) { u = p[1]; t = p[2]; }
  const a = comidaAcha(t); if (!a) return null;
  const [, med = "", med2 = ""] = semAcento(a[1]).match(/^(\S+)\s+([a-z]+)/) || [], base = COMIDA_N[med] || +med || 1, dela = med2 && comidaUm(med2), por = a[2] / base;
  const g = /^(kg|quilo|litro|l$)/.test(u) ? n * 1000 : /^(g|ml)/.test(u) ? n
    : u ? n * (dela.startsWith(u) || u.startsWith(dela) ? por : COMIDA_G[u] || a[2])
    : tem && /^(unidade|fatia|gomo|bife|file|pedaco)/.test(med2) ? n * por : n * a[2];
  const f = Math.min(g, PESO_MAX) / a[2], x = calItemAvulso(a), r = k => Math.round(x[k] * f * 100) / 100;
  return { ...x, g0: Math.max(1, Math.round(x.g0 * f)), kcal0: Math.round(x.kcal0 * f), c0: r("c0"), p0: r("p0"), gd0: r("gd0") };
}
/* "arroz feijão" e "arroz com feijão" são dois alimentos da lista, não um prato pronto */
function comidaSepara(t) {
  const p = comidaPal(t).filter(x => x !== "com"), base = new Set(ALIMENTOS.slice(0, CAL_COMUNS).map(a => comidaPal(a[0])[0]).concat("frango", "salada"));
  return p.length > 1 && p.every(x => base.has(x)) && new Set(p).size === p.length ? p : null;
}
/* devolve [{ item, tx }]; item nulo = não está na lista */
function comidaLe(texto) {
  const parte = t => { const s = comidaSepara(t); if (s) return s.flatMap(parte); const i = comidaParte(t); if (i) return [{ item: i, tx: t }]; const c = t.split(/\s+com\s+/i); return c.length > 1 ? c.flatMap(parte) : [{ item: null, tx: t }]; };
  return String(texto).split(/[,;+\n]|\se\s/i).map(t => t.trim().replace(/^(e|com)\s+/i, "").replace(/[.!]+$/, "")).filter(Boolean).slice(0, 12).flatMap(parte);
}
function comidaEstima() {
  const e = $("#comida-est", dlg), c = $("#comida-desc", dlg); if (!e || !c) return;
  const L = comidaLe(c.value), ok = L.filter(x => x.item), sem = L.filter(x => !x.item);
  e.hidden = !L.length || S.pratoSemKcal && !sem.length;
  e.innerHTML = !L.length ? "" : `${ok.length ? `<b>${S.pratoSemKcal ? "" : `Cerca de ${fmtK(pratoKcal(ok.map(x => x.item)))} kcal`}</b><span>${ok.map(({ item }) => { const a = ALIMENTOS.find(x => x[0] === item.nome); return `${esc(item.nome)}, ${a && a[2] === gDe(item) && a[1].includes("(") ? a[1] : `${gDe(item)} ${item.unidade || "g"}`}`; }).join("<br>")}</span>` : ""}${sem.length ? `<span class="p2">Sem calorias na lista: ${sem.map(x => esc(x.tx)).join(", ")}</span>` : ""}`;
}
function pratoDescricaoForm(voz) {
  const campos = [
    ["gramas", "Porção (g)"], ["kcal", "Calorias (kcal)"], ["carb", "Carboidratos (g)"],
    ["prot", "Proteínas (g)"], ["gord", "Gorduras (g)"]
  ];
  const temVoz = qualVozOk();
  return `<label class="rot" for="comida-desc">O que você comeu?</label>
    <div class="caldesc-entrada">
      <textarea class="campo" id="comida-desc" data-f="cdesc" maxlength="160" placeholder="Ex.: 2 ovos, arroz e feijão"></textarea>
      ${voz && temVoz ? `<button id="comida-mic" class="mic" data-a="pratoDitar" aria-label="Começar a ouvir" aria-pressed="false">${I.mic}</button>` : ""}
    </div>
    ${voz && !temVoz ? '<p class="s p2 mt">O ditado não está disponível neste navegador. Você pode escrever a descrição.</p>' : ""}
    <p id="comida-est" class="comida-est" role="status" hidden></p>
    <label class="rot" for="comida-ref">Refeição</label>
    <select class="campo" id="comida-ref">${REFS.map(([k, nome]) => `<option value="${k}"${k === refPadrao() ? " selected" : ""}>${nome}</option>`).join("")}</select>
    <details class="mais"><summary>Adicionar porção e dados nutricionais</summary>
      <p class="s p2">Opcional. O que você informar aqui vale no lugar da conta do app.</p>
      <div class="avn">${campos.map(([id, nome]) => `<div><label class="rot" for="comida-${id}">${nome}</label><input class="campo" id="comida-${id}" inputmode="decimal"></div>`).join("")}</div>
    </details>
    <p class="erro" id="comida-erro" role="alert" hidden></p>
    <div class="acbot mt2"><button class="btn" data-a="pratoSalvarDescricao">Registrar comida</button><button class="btn b2" data-a="fechar">Cancelar</button></div>`;
}
/* a meta de calorias já nasce pronta para quem informou altura e peso no cadastro e peso desejado. O objetivo do cadastro vira um destes quatro, e calPlano o mistura com o peso desejado */
const calObj = obj => ({ forca: "ganhar", massa: "ganhar", gordura: "perder", correr: "render", competir: "render" })[obj] || "manter";
const calDoCorpo = (c, obj) => c?.altura && c.peso ? { dias: {}, perfil: { peso: c.peso, altura: c.altura, idade: anosDe(c.nasc), nasc: c.nasc, sexo: c.sexo, ...(c.alvo ? { alvo: c.alvo } : {}), obj: calObj(obj) } } : null;
function calMetaForm() {
  return `${calMetaCampos((S.cal && S.cal.perfil) || { ...S.corpo, obj: calObj(S.obj) })}
    <div class="acbot mt2"><button class="btn" data-a="calMetaOk">Salvar meta</button><button class="btn b2" data-a="calMetaSai">Cancelar</button></div>`;
}
/* lê e confere os campos da meta; devolve { perfil } ou { erro: [campo, texto] }. Tudo vazio: { vazio: true } */
function calMetaLer(raiz) {
  const tx = id => String((raiz.querySelector("#" + id) || {}).value || "").trim(), r = n => (raiz.querySelector(`input[name="${n}"]:checked`) || {}).value;
  if (!tx("cpeso") && !tx("calt") && !tx("cidade")) return { vazio: true };
  const v = id => Number(tx(id).replace(",", "."));
  const peso = v("cpeso"), alt1 = v("calt"), altura = alt1 > 0 && alt1 < 3 ? Math.round(alt1 * 100) : alt1, idade = v("cidade");
  const erros = [[peso >= 30 && peso <= 300, "cpeso", "Peso entre 30 e 300 kg."], [altura >= 120 && altura <= 230, "calt", "Altura entre 120 e 230 cm."], [idade >= 18 && idade <= 100, "cidade", "Idade entre 18 e 100 anos."]].filter(([ok]) => !ok).map(([, id, t]) => [id, t]), erro = erros[0] || null;
  const alvo = v("calvo");
  if (!erro && tx("calvo") && !(alvo >= 30 && alvo <= 300)) return { erro: ["calvo", "Peso desejado entre 30 e 300 kg."] };
  const fora = erro ? null : alvoConfere(alvo, peso, altura); if (fora && !fora.segue) return { erro: ["calvo", fora.tx] };
  if (erro) return { erro, erros };
  const ob = r("cobj");
  const nasc = S.corpo?.nasc && anosDe(S.corpo.nasc) === Math.round(idade) ? { nasc: S.corpo.nasc } : {};
  return { perfil: { peso: Math.round(peso * 10) / 10, altura: Math.round(altura), idade: Math.round(idade), ...nasc, sexo: r("csexo") || "n", ...(alvo ? { alvo: Math.round(alvo * 10) / 10 } : {}), obj: calObj(ob || S.obj) }, ob };
}
/* cada erro aparece embaixo do seu campo, todos de uma vez; o primeiro usa o aviso que já está na janela */
function errosNosCampos(raiz, p, erros) {
  raiz.querySelectorAll?.(".erro.ext").forEach(x => x.remove()); raiz.querySelectorAll?.("[aria-invalid]").forEach(x => x.removeAttribute("aria-invalid"));
  erros.forEach(([id, texto], i) => {
    const c = raiz.querySelector("#" + id); let e = p;
    if (i) { if (!c.insertAdjacentHTML) return; c.insertAdjacentHTML("afterend", '<p class="erro ext"></p>'); e = c.nextElementSibling; if (!e) return; } else c.after?.(p);
    e.textContent = texto; e.dataset.de = id; e.hidden = false; c.setAttribute("aria-invalid", "true");
  });
  raiz.querySelector("#" + erros[0][0]).focus(); dizer(erros.map(x => x[1]).join(" "));
}
/* ao corrigir um campo, só o erro dele some */
function erroSai(el) { el.removeAttribute("aria-invalid"); const e = [...(dlg.querySelectorAll?.(".erro[data-de]") || [])].find(x => x.dataset.de === el.id && !x.hidden); if (!e) return false; if (e.classList.contains("ext")) e.remove(); else { e.hidden = true; e.textContent = ""; } return true; }
function calMetaErro(raiz, erros) { const p = raiz.querySelector("#calerr"); errosNosCampos(raiz, p, erros); if (erros[0][0] === "calvo") p.insertAdjacentHTML?.("afterbegin", I.perigo); }
/* tocar fora ou voltar não perde o que foi digitado: a janela abre de novo como estava. Cancelar descarta */
const CAL_CAMPOS = ["cpeso", "calt", "calvo", "cidade"];
const calRascunho = () => { T.calRasc = { c: CAL_CAMPOS.map(id => $("#" + id, dlg)?.value || ""), r: ["csexo", "cobj"].map(n => dlg.querySelector(`input[name="${n}"]:checked`)?.value) }; };
function calRascunhoPoe() {
  const r = T.calRasc; if (!r) return;
  CAL_CAMPOS.forEach((id, i) => { const c = $("#" + id, dlg); if (c) c.value = r.c[i]; });
  ["csexo", "cobj"].forEach((n, i) => { const c = r.r[i] && dlg.querySelector(`input[name="${n}"][value="${r.r[i]}"]`); if (c) c.checked = true; });
}
/* a mesma pergunta do cadastro: a resposta da pessoa ou, se a meta veio de outro objetivo, a primeira que dá a mesma conta */
const calObDe = o => calObj(S.obj) === o && S.obj ? S.obj : OPS.obj[1].map(([v]) => v).find(v => calObj(v) === o);
function calMetaCampos(p) {
  const rad = (n, v, l, on) => `<label><input type="radio" data-f="calc" name="${n}" value="${v}"${on ? " checked" : ""}>${l}</label>`;
  return `<p class="s p2 mt">Serve só para a conta da meta e fica neste aparelho. Sem peso desejado, não há meta.</p>
    <div class="avn"><div><label class="rot" for="cpeso">Peso (kg)</label><input id="cpeso" class="campo" data-f="calc" inputmode="decimal" autocomplete="off" value="${p.peso ? String(p.peso).replace(".", ",") : ""}"></div>
    <div><label class="rot" for="calt">Altura (cm)</label><input id="calt" class="campo" data-f="calc" inputmode="numeric" autocomplete="off" value="${p.altura || ""}"></div></div>
    <label class="rot" for="calvo">Peso desejado (kg), opcional</label><input id="calvo" class="campo" data-f="calc" inputmode="decimal" autocomplete="off" value="${p.alvo ? String(p.alvo).replace(".", ",") : ""}">
    <label class="rot" for="cidade">Idade</label><input id="cidade" class="campo" data-f="calc" inputmode="numeric" autocomplete="off" value="${p.nasc ? anosDe(p.nasc) : p.idade || ""}">
    <fieldset class="calop mt2"><legend class="rot">Sexo</legend>${SEXOS.map(([v, l]) => rad("csexo", v, l, (p.sexo || "n") === v)).join("")}</fieldset>
    <fieldset class="calop mt2"><legend class="rot">Objetivo</legend>${OPS.obj[1].map(([v, l]) => rad("cobj", v, l, v === calObDe(p.obj))).join("")}</fieldset>
    <p id="calerr" class="erro" role="alert" hidden></p>
    <p class="s p2 mt2">Os treinos registrados no Pote somam metade do gasto estimado. É uma estimativa e não substitui nutricionista ou médico.</p>`;
}
function pratoTela() {
  const P = T.prato || { st: "erro", msg: "Fotografe o prato de novo." };
  const topo = `<div class="qtopo"><button data-a="pratoBack" aria-label="${T.pratoFrom === "perfil" ? "Voltar para registros de comida" : "Voltar para Calorias"}">${I.voltar}</button></div>`;
  const foto = P.img ? `<img class="prfoto" src="${P.img}" alt="Foto do prato">` : "";
  if (P.st === "confirmar") return `${topo}<h1 tabindex="-1">Enviar a foto?</h1>${foto ? `<div class="mt">${foto}</div>` : ""}
    <ul class="mt2 s"><li>A foto vai para um servidor na Cloudflare, onde uma IA (Gemma, do Google) lista os alimentos.</li>
    <li class="mt">A foto não fica guardada lá nem é usada para treinar IA.</li>
    <li class="mt">É uma estimativa: pode errar alimentos e porções e não substitui nutricionista ou médico.</li></ul>
    <div class="acbot mt2"><button class="btn" data-a="pratoEnviar">Enviar foto</button><button class="btn b2" data-a="pratoBack">Cancelar</button></div>`;
  if (P.st === "enviando") return `${topo}<h1 tabindex="-1">Analisando o prato</h1>${foto ? `<div class="mt">${foto}</div>` : ""}<p class="mt" role="status">A IA está olhando a foto. Leva alguns segundos.</p><ul class="esqs" aria-hidden="true">${[70, 50, 60].map(w => `<li><span><i class="esq l" style="width:${w}%"></i><i class="esq l" style="width:${w - 25}%"></i></span><i class="esq q"></i></li>`).join("")}</ul>`;
  if (P.st === "erro") return `${topo}<h1 tabindex="-1">Não deu certo</h1><p class="mt">${esc(P.msg)}</p>
    <div class="acbot mt2">${P.img && P.tentar && pratoRestam() > 0 ? `<button class="btn" data-a="pratoEnviar">Tentar de novo</button>` : ""}<button class="btn b2" data-a="pratoBack">Voltar</button></div>`;
  const it = P.itens || [], sem = S.pratoSemKcal, codigo = P.origem === "codigo", manual = P.origem === "descricao";
  const informado = manual || codigo;
  if (!it.length) return `${topo}<h1 tabindex="-1">Seu prato</h1>${foto ? `<div class="mt">${foto}</div>` : ""}<p class="mt">${P.id ? "Você tirou todos os alimentos: este prato saiu das refeições de hoje." : "Não encontrei comida nesta foto. Tente fotografar o prato inteiro, de cima e com boa luz."}</p>
    <div class="acbot mt2"><button class="btn" data-a="pratoMais">${I.mais}Adicionar alimento</button><button class="btn b2" data-a="pratoBack">Voltar</button></div>`;
  return `${topo}<div class="duas" style="align-items:center">${foto}<div><h1 tabindex="-1">Seu prato</h1><span class="ia">${codigo ? "Dados do Open Food Facts" : manual ? "Registro por descrição" : "Estimativa por IA"}${P.exemplo ? " · exemplo" : ""}</span></div></div>
    ${P.exemplo ? `<p class="nota mt">Resultado de exemplo: o servidor da foto ainda não foi ligado.</p>` : ""}
    ${sem ? "" : `<p class="s p2 mt2">${informado ? "Total da porção" : "Total estimado"}</p><p class="prtot">${informado ? `${fmtK(pratoKcal(it))} kcal` : faixaKcal(pratoKcal(it))}</p>${calMacTx(it)}`}
    <p class="rot">Refeição</p><div class="esc" role="group" aria-label="Refeição">${REFS.map(([k, n]) => `<button data-a="pratoRef" data-v="${k}" aria-pressed="${P.ref === k}">${n}</button>`).join("")}</div>
    <ol class="prlista${T.pratoChega ? " chega" : ""}" aria-label="Alimentos do prato">${it.map((x, i) => `<li><span><b>${esc(x.nome)}</b><small>${!manual || x.g0 ? `${gDe(x)} ${x.unidade || "g"}` : "Porção sem peso informado"}${sem || (manual && !x.kcal0) ? "" : ` · ${informado ? "" : "cerca de "}${kcalDe(x)} kcal`}</small></span>
      <span class="prq"><button data-a="pratoTira" data-v="${i}" aria-label="Tirar ${esc(x.nome)}">${I.tirar}</button></span>
      ${x.g0 ? `<label class="prpeso s p2">${x.unidade === "mL" ? "Volume (mL)" : "Peso (g)"}<input class="campo n" inputmode="numeric" data-f="prpeso" data-v="${i}" autocomplete="off" aria-label="${x.unidade === "mL" ? "Volume em mL" : "Peso em gramas"} de ${esc(x.nome)}" value="${gDe(x)}"></label>` : ""}
      <div class="prpor" role="group" aria-label="Porção de ${esc(x.nome)}">${PORCOES.map(([v, l], j) => `<button data-a="pratoPor" data-v="${i}" data-p="${j}" aria-pressed="${Math.abs(x.por - v) < 0.01}">${l}</button>`).join("")}</div></li>`).join("")}</ol>
    <button class="btn b2 mt2 ic" data-a="pratoMais">${I.mais}Adicionar alimento</button>
    <p class="s p2 mt">${informado ? "1× é a porção registrada. Toque para mudar ou remover." : "1× é a porção que a IA viu. Toque para mudar ou tire o que não estiver no prato."}</p>
    <button class="btn b2 mt2" data-a="pratoKcal" aria-pressed="${!!sem}">${sem ? "Mostrar as calorias" : "Esconder as calorias"}</button>
    ${codigo ? `<p class="s p2 mt2">Fonte: <a href="${OFF_FONTE}${esc(it[0].codigo)}" target="_blank" rel="noopener noreferrer">Open Food Facts</a>.</p>`
      : manual ? "" : '<p class="s p2 mt2">Estimativa feita por IA (Gemma, do Google) a partir da foto. Pode errar alimentos e porções e não substitui nutricionista ou médico.</p>'}
    <div class="acbot mt2"><button class="btn" data-a="pratoBack">Concluir</button></div>`;
}
/* grava o prato aberto na refeição dele; prato sem alimentos sai do dia */
function pratoGuardar(P = T.prato) {
  if (!P || !P.itens || !P.id || !P.dia) return;
  const D = calDados().dias, L = D[P.dia] = calRegs(P.dia), i = L.findIndex(r => r.id === P.id);
  if (!P.itens.length) { if (i >= 0) L.splice(i, 1); if (!L.length && !demoComida()) delete D[P.dia]; return; }
  const r = { id: P.id, ref: P.ref || "almoco", itens: P.itens.map(x => ({ ...x })), at: P.at ?? L[i]?.at ?? Date.now() };
  if (P.origem) r.origem = P.origem;
  if (i >= 0) L[i] = r; else L.push(r);
  return r;
}
const CAL_DESFAZER_MS = 4000;
function calAvisarAdicao(dia, salvo, antes, nome) {
  const qtd = salvo.itens.length;
  const msg = nome || qtd === 1 ? `${nome || salvo.itens[0].nome} entrou ${refNa(salvo.ref)}`
    : `${qtd} alimentos entraram ${refNa(salvo.ref)}`;
  const esperado = JSON.stringify(salvo);
  toastDesf(msg + (dia === diaLocal() ? "" : ` de ${refDiaFala(dia)}`), () => {
    const atual = calRegs(dia).find(r => r.id === salvo.id);
    if (JSON.stringify(atual) !== esperado) return false;
    pratoGuardar(antes ? { ...antes, dia } : { dia, id: salvo.id, itens: [] });
    return true;
  }, null, CAL_DESFAZER_MS);
}
/* ---------- rótulo nutricional: a IA lê a coluna da porção e a pessoa confere antes de salvar ---------- */
const IC_PRATO = '<svg class="talheres" viewBox="0 0 36 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4v4.5a1.75 1.75 0 0 0 3.5 0V4M4.25 4v16"/><circle cx="18" cy="12" r="8"/><circle cx="18" cy="12" r="4.2"/><path d="M33 20V4c-2.2 1.6-2.8 4.4-2.8 7.5H33"/></svg>';
const IC_BARRAS = ic('<path d="M3 6v12M7 6v12m4-12v12m3-12v12m4-12v12m3-12v12"/>');
const IC_ROTULO = ic('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h3m2 0h3"/>');
const ROTULO_EXEMPLO = { rotulo: true, nome: "Biscoito integral", porcao: 30, unidade: "g", kcal: 128, carb: 20.4, prot: 2.6, gord: 4.1 };
const ROTULO_QTD = [[0.5, "½"], [1, "1"], [1.5, "1½"], [2, "2"], [3, "3"]];
async function rotuloArquivo(file, estado) {
  if (!file) return;
  if (pratoRestam() <= 0) { toast(PRATO_FIM); return; }
  let img;
  try {
    const b = await reduzir(file, 1280);
    img = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
  } catch (e) { toast("Não deu para abrir essa foto. Tente outra."); return; }
  if (estado && (!comidaAtiva(estado) || estado.modo !== "rotulo")) return;
  const cap = $("#comida-captura"); if (cap) cap.disabled = true;
  comidaStatus("Lendo o rótulo…");
  const exemplo = !PRATO_URL;
  let o = null, aviso = "";
  try {
    if (exemplo) { await new Promise(r => setTimeout(r, 900)); o = ROTULO_EXEMPLO; pratoGasta(); }
    else {
      const r = await fetch(new URL("/rotulo", PRATO_URL).href, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ img, plano: S.plano, aparelho: aparelhoId() }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) pratoGasta(j.restantes); else if (r.status === 429) S.pratoDia = { d: diaReal(), n: pratoLim() };
      if (r.ok && j.rotulo) o = j;
      else aviso = r.status === 429 ? "As fotos e os rótulos de hoje acabaram. Preencha os valores olhando a embalagem."
        : r.status === 503 ? "A leitura de rótulos atingiu o limite de hoje. Preencha os valores olhando a embalagem."
        : r.ok ? "Não achei a tabela nutricional na foto. Preencha os valores olhando a embalagem."
        : "A leitura falhou. Preencha os valores olhando a embalagem.";
    }
  } catch (e) { aviso = "Sem conexão com o servidor. Preencha os valores olhando a embalagem."; }
  gravar(); if (S.tela === "calorias") desenhar();   // a conta do dia muda mesmo se a pessoa fechou a câmera
  if (estado && !comidaAtiva(estado)) return;
  barraFechar();
  rotuloConferir(o || {}, aviso, exemplo);
}
/* mao: sem leitura disponível hoje, a pessoa copia os valores da embalagem; não gasta nada do limite */
function rotuloConferir(o, aviso = "", exemplo = false, mao = false) {
  const v = x => x === undefined || x === null ? "" : String(x).replace(".", ",");
  const campo = (id, rot, val, modo = "decimal") => `<div><label class="rot" for="${id}">${rot}</label><input id="${id}" class="campo" data-f="rotc" inputmode="${modo}" autocomplete="off" value="${esc(v(val))}"></div>`;
  abrir(mao ? "Digite o rótulo" : "Confira o rótulo", `${mao ? '<p class="s p2 mt">Copie os valores da tabela da embalagem.</p>' : aviso ? `<p class="nota mt" role="alert">${aviso}</p>` : exemplo ? '<p class="nota mt">Exemplo: a leitura de rótulos ainda não está ligada nesta versão.</p>' : '<p class="s p2 mt">Confira com a embalagem antes de salvar.</p>'}
    <label class="rot" for="rnome">Nome do produto</label><input id="rnome" class="campo" data-f="rotc" maxlength="40" autocomplete="off" placeholder="Ex.: biscoito integral" value="${esc(o.nome || "")}">
    <h3 class="mt2">Por porção, como na tabela</h3>
    <div class="avn">${campo("rporcao", "Porção", o.porcao)}<div><label class="rot" for="runid">Medida</label><select id="runid" class="campo">${["g", "mL"].map(u => `<option${(o.unidade || "g") === u ? " selected" : ""}>${u}</option>`).join("")}</select></div>
      ${campo("rkcal", "Calorias (kcal)", o.kcal)}${campo("rcarb", "Carboidratos (g)", o.carb)}${campo("rprot", "Proteínas (g)", o.prot)}${campo("rgord", "Gorduras (g)", o.gord)}</div>
    <fieldset class="calop mt2"><legend class="rot">Quantas porções você comeu?</legend>${ROTULO_QTD.map(([q, l]) => `<label><input type="radio" name="rqtd" value="${q}"${q === 1 ? " checked" : ""}>${l}</label>`).join("")}</fieldset>
    <label class="rot" for="rref">Refeição</label><select id="rref" class="campo">${REFS.map(([k, n]) => `<option value="${k}"${k === refPadrao() ? " selected" : ""}>${n}</option>`).join("")}</select>
    <p id="rerr" class="erro" role="alert" hidden></p>
    <div class="acbot mt2"><button class="btn" data-a="rotuloSalvar">Registrar comida</button>${pratoRestam() > 0 ? '<button class="btn b2" data-a="pratoCamera" data-modo="rotulo">Tirar outra foto</button>' : ""}<button class="btn b2" data-a="fechar">Cancelar</button></div>`);
}
async function pratoArquivo(file, ref, estado) {
  if (!file) return;
  if (pratoRestam() <= 0) { toast(PRATO_FIM); return; }
  let img;
  try {
    const b = await reduzir(file, 768);
    img = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
  } catch (e) { toast("Não deu para abrir essa foto. Tente outra."); return; }
  if (estado && (!comidaAtiva(estado) || estado.modo !== "foto")) return;
  if (estado) barraParar(estado);
  if (dlg.open) fechaE();
  T.pratoFrom = S.tela; S.tela = "prato"; marcarSubTela("prato");
  T.prato = { st: S.pratoOk ? "enviando" : "confirmar", img, ref: REFS.some(r => r[0] === ref) ? ref : refPadrao() };
  desenhar(true); gravar();
  if (S.pratoOk) pratoEnviar();
}
const pratoErro = (msg, tentar) => { T.prato = { ...T.prato, st: "erro", msg, tentar }; desenhar(true); dizer(msg); };
async function pratoEnviar() {
  const P = T.prato; if (!P || !P.img) return;
  if (pratoRestam() <= 0) return pratoErro(PRATO_FIM, false);
  S.pratoOk = true; P.st = "enviando"; desenhar(true); gravar(); dizer("Analisando o prato");
  let o, exemplo = !PRATO_URL;
  try {
    if (exemplo) { await new Promise(r => setTimeout(r, 900)); o = PRATO_EXEMPLO; }
    else {
      const r = await fetch(PRATO_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ img: P.img, plano: S.plano, aparelho: aparelhoId() }) });
      o = await r.json().catch(() => ({}));
      if (r.status === 429) { S.pratoDia = { d: diaReal(), n: pratoLim() }; gravar(); return pratoErro(PRATO_FIM, false); }
      if (r.status === 503) return pratoErro("O serviço de fotos atingiu o limite de hoje. Tente amanhã.", false);
      if (!r.ok) return pratoErro("A IA não conseguiu analisar a foto agora. Tente de novo em instantes.", true);
    }
  } catch (e) { return pratoErro("Sem conexão com o servidor. Confira a internet e tente de novo.", true); }
  if (T.prato !== P) return;   // a pessoa saiu da tela enquanto esperava
  const dia = calDiaAberto(), itens = (o.itens || []).map(itemNovo).filter(x => x.nome);
  pratoGasta(o.restantes);
  T.prato = { st: "resultado", img: P.img, dia, exemplo, ref: P.ref || refPadrao(), id: itens.length ? "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) : null, itens, novo: true };
  pratoGuardar(); calPoda(); T.pratoChega = true; desenhar(true); T.pratoChega = false; gravar();
  dizer(itens.length ? `${itens.length} alimentos encontrados. Vão para ${refNome(T.prato.ref)}` : "Não encontrei comida nesta foto");
}
