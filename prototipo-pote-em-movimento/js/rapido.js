/* ---------- treino rápido: três toques (tempo, lugar e foco) e o app monta um treino para começar na hora ----------
   As listas e as contas são nossas. Só entra o que o app pode recomendar (nada perigoso, nenhuma variação) e o que
   poupa as limitações da pessoa. O treino vale como qualquer outro: conta para a meta e para a doação */
const RAP_MIN = [20, 30, 45, 60];
const RAP_ONDE = { academia: "Na academia", halter: "Em casa, com halteres", corpo: "Em casa, sem nada" };
const RAP_FOCO = { todo: "Corpo todo", cima: "Parte de cima", baixo: "Pernas e glúteos", core: "Abdômen" };
/* ordem dos músculos em cada foco; quando a lista acaba, começa de novo com outros exercícios */
const RAP_ORDEM = {
  todo: ["qu", "pe", "co", "po", "om", "cr", "gl", "tc", "bi", "pa"],
  cima: ["pe", "co", "om", "tc", "bi"],
  baixo: ["qu", "po", "gl", "pa", "ab", "ad"],
  core: ["cr", "cr", "lo", "cr", "gl"]
};
const RAP_CORE = ["prancha", "supra", "abdominal-bicicleta-peso-corporal", "prancha-lateral-peso-corporal", "abdominal-infra-peso-corporal", "toque-nos-calcanhares-peso-corporal", "abdominal-obliquo-peso-corporal", "prancha-alta-bracos-estendidos-peso-corporal"];
const RAP_LOMBAR = ["super-homem-superman-peso-corporal", "nadador-no-chao-peso-corporal", "super-homem-alternado-peso-corporal"];
/* em casa, nada que precise de banco, barra ou porta */
const RAP_EX = {
  academia: {
    qu: ["legpress", "agachamento-goblet-halteres", "extensora", "hack", "agachamento-com-halteres-ao-lado-halteres"],
    pe: ["supmaq", "supretoha", "supinc", "cruci"],
    co: ["puxada", "rembaixa", "remmaq", "remada-curvada-halteres"],
    po: ["flexora", "cadflex", "stiff-halteres"],
    om: ["desenv", "elevlat", "desenvmq", "crucifixo-invertido-halteres"],
    gl: ["elevacao-pelvica-halteres", "gluteomaq", "hipmaq", "ponte-de-gluteo-peso-corporal"],
    bi: ["roscadir", "rosca-alternada-halteres", "roscamar"],
    tc: ["pulley", "triceps-corda-polia-cabo", "triceps-coice-halteres"],
    pa: ["pantu", "pantsent", "panturrilha-em-pe-com-halteres-halteres"],
    ab: ["abdutora", "elevacao-lateral-de-perna-em-pe-peso-corporal"], ad: ["adutora", "aducao-deitado-de-lado-peso-corporal"],
    cr: ["prancha", "abdmaq", ...RAP_CORE.slice(1)], lo: RAP_LOMBAR
  },
  halter: {
    qu: ["agachamento-goblet-halteres", "afundo-halteres", "agachamento-com-halteres-ao-lado-halteres", "agachamento-frontal-com-halteres-halteres"],
    pe: ["crucifixo-no-chao-halteres", "flexao", "flexao-de-joelhos-peso-corporal", "soco-para-o-teto-deitado-halteres"],
    co: ["remada-curvada-halteres", "puxada-deitado-com-toalha-peso-corporal", "remada-com-toalha-isometrica-peso-corporal"],
    po: ["stiff-halteres", "terra-com-halteres-halteres", "flexora-em-pe-sem-peso-peso-corporal"],
    om: ["desenvolvimento-alternado-halteres", "elevlat", "crucifixo-invertido-halteres", "elevacao-frontal-halteres"],
    gl: ["elevacao-pelvica-halteres", "afundo-reverso-halteres", "ponte-de-gluteo-peso-corporal", "coice-em-quatro-apoios-peso-corporal"],
    bi: ["rosca-alternada-halteres", "roscamar", "rosca-direta-com-halteres-halteres"],
    tc: ["triceps-testa-no-chao-halteres", "triceps-coice-halteres", "frances"],
    pa: ["panturrilha-em-pe-com-halteres-halteres", "panturrilha-a-uma-perna-no-chao-peso-corporal", "panturrilha-com-joelho-dobrado-peso-corporal"],
    ab: ["fire-hydrant-peso-corporal", "elevacao-lateral-de-perna-em-pe-peso-corporal"], ad: ["agachamento-sumo-halteres", "aducao-deitado-de-lado-peso-corporal"],
    cr: RAP_CORE, lo: RAP_LOMBAR
  },
  corpo: {
    qu: ["agachapc", "afundo-peso-corporal", "agachamento-na-parede-cadeirinha-peso-corporal", "agachamento-com-pulso-peso-corporal", "elevacao-da-perna-reta-peso-corporal"],
    pe: ["flexao-de-joelhos-peso-corporal", "flexao", "flexao-na-parede-peso-corporal", "flexao-aberta-peso-corporal"],
    co: ["puxada-deitado-com-toalha-peso-corporal", "remada-com-toalha-isometrica-peso-corporal"],
    po: ["flexora-em-pe-sem-peso-peso-corporal", "isometria-de-posterior-no-chao-peso-corporal"],
    om: ["y-t-w-no-chao-peso-corporal", "flexao-escapular-peso-corporal"],
    gl: ["ponte-de-gluteo-peso-corporal", "coice-em-quatro-apoios-peso-corporal", "afundo-reverso-sem-carga-peso-corporal", "frog-pump-peso-corporal"],
    bi: ["rosca-com-toalha-peso-corporal"],
    tc: ["triceps-na-parede-peso-corporal", "flexao-de-triceps-deitado-de-lado-peso-corporal"],
    pa: ["panturrilha-a-uma-perna-no-chao-peso-corporal", "panturrilha-com-joelho-dobrado-peso-corporal", "panturrilha-no-degrau-peso-corporal"],
    ab: ["fire-hydrant-peso-corporal", "elevacao-lateral-de-perna-em-pe-peso-corporal"], ad: ["aducao-deitado-de-lado-peso-corporal", "agachamento-sumo-sem-carga-peso-corporal"],
    cr: RAP_CORE, lo: RAP_LOMBAR
  }
};
const RAP_CASA_DIFICIL = new Set(["prancha-rkc-peso-corporal", "abdominal-canivete-v-up-peso-corporal", "flexao-com-pausa-peso-corporal"]);
/* o exercício com o nome curto da ficha da academia, quando ela tem um; senão, o da base */
const rapEx = id => exPor("academia", exCanon(id)) || exPor("academia", id);
const rapServe = id => podeRecomendar("academia", EX[id]) && !riscosDe("academia", { id }).length;
/* na academia, quem cadastrou as máquinas só recebe as que tem, e as outras dela do mesmo músculo entram na roda */
function rapCands(onde, g) {
  let l = RAP_EX[onde][g] || [];
  const minha = onde === "academia" ? exsMinhaAcad() : null;
  if (minha?.size) l = l.filter(id => recTemMaquina(id, minha)).concat(BASE.lista.filter(b => b.grupo === g && b.tipo === "M" && b.nivel === "Iniciante" && PEDE_MAQUINA.has(b.equip) && !l.includes(b.id) && minha.has(exCanon(b.id)) && !REC_FORA.test(norm(b.nome))).map(b => b.id));
  return l.filter(rapServe);
}
/* a conta do tempo: 30 s de série mais o descanso. Menos tempo, menos descanso e menos exercícios; o que sobra vira uma série a mais */
const rapRitmo = min => min <= 30 ? { desc: 60, n: min <= 20 ? 4 : 6 } : min <= 45 ? { desc: 75, n: 8 } : { desc: 90, n: 8 };
function rapMonta({ min, onde, foco, v = 0 }) {
  const { desc, n } = rapRitmo(min), cs = {}, l = [];
  const ordem = RAP_ORDEM[foco]; new Set(ordem).forEach(g => { const c = rapCands(onde, g); cs[g] = c.map((_, i) => c[(i + v) % c.length]); });
  while (l.length < n && ordem.some(g => cs[g].length)) for (const g of ordem) { if (l.length < n && cs[g].length) l.push({ g, id: cs[g].shift(), n: 3 }); }
  let sobra = min * 60 - l.length * 3 * (30 + desc);
  for (const it of l.concat(l)) if (sobra >= 30 + desc && it.n < 5) { it.n++; sobra -= 30 + desc; }
  /* o tempo escolhido manda no descanso e nas séries; a experiência muda o exercício, e o objetivo, as repetições. Em casa, só entra o que não pede nada */
  const P = treinoPerfil(), base = l.map(({ id, n }) => ({ id: rapEx(id).id, n })), niv = recNivela("academia", base, P).map((it, i) => onde === "academia" || RAP_CASA_DIFICIL.has(it.id) || P.nov && exBase(it.id)?.equip === "pc" ? it : base[i]);
  return recDosa("academia", niv.map(({ id, n }) => ({ ...itPadrao({ ...rapEx(id), n }), desc })), P, true).map((it, i) => ({ g: l[i].g, ...it }));
}
/* outro exercício do mesmo músculo que ainda não está no treino */
const rapTroca = (r, i) => { const usados = new Set(r.l.map(it => exCanon(it.id))), c = rapCands(r.onde, r.l[i].g), j = c.findIndex(id => exCanon(id) === exCanon(r.l[i].id)); return c.slice(j + 1).concat(c.slice(0, Math.max(0, j))).find(id => !usados.has(exCanon(id))); };
const rapNome = r => `${RAP_FOCO[r.foco]}, ${r.min} min`;
const rapTreino = r => ({ id: "rapido", pk: "academia", nome: rapNome(r), l: r.l.map(({ g, ...it }) => copia(it)) });

/* desenhos: a fatia do relógio, o lugar e o corpo com a parte escolhida cheia */
const rapRelogio = min => { const a = min / 60 * 2 * Math.PI, x = (28 + 19 * Math.sin(a)).toFixed(2), y = (28 - 19 * Math.cos(a)).toFixed(2);
  return `<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" stroke-width="3"/>${min === 60 ? '<circle cx="28" cy="28" r="19" fill="currentColor"/>' : `<path d="M28 28V9A19 19 0 ${min > 30 ? 1 : 0} 1 ${x} ${y}Z" fill="currentColor"/>`}</svg>`; };
const rapCorpo = foco => { const c = p => foco === "todo" || foco === p ? "" : ' class="ap"';
  return `<svg viewBox="14 1 56 54" aria-hidden="true" fill="currentColor"><circle cx="28" cy="7" r="5"${foco === "todo" ? "" : ' class="ap"'}/><path${c("cima")} d="M18 14h20a4 4 0 0 1 4 4v12a2.5 2.5 0 0 1-5 0V20h-1v4H20v-4h-1v10a2.5 2.5 0 0 1-5 0V18a4 4 0 0 1 4-4z"/><path${c("core")} d="M20 25.500h16V33H20z"/><path${c("baixo")} d="M20 34.500h16V51a3 3 0 0 1-6 0V40h-4v11a3 3 0 0 1-6 0z"/></svg>`; };
const IC_CASA = ic('<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500"/>');
const RAP_ICO = { academia: () => I.predio, halter: () => I.treino, corpo: () => IC_CASA };
const RAP_PASSOS = [
  ["min", "Quanto tempo você tem?", () => RAP_MIN.map(m => [m, rapRelogio(m), `${m} min`])],
  ["onde", "Onde vai treinar?", () => Object.entries(RAP_ONDE).map(([k, t]) => [k, RAP_ICO[k](), t])],
  ["foco", "O que quer treinar?", () => Object.entries(RAP_FOCO).map(([k, t]) => [k, rapCorpo(k), t])]
];
const rapLinha = () => linhaAbre('data-a="rapAbre"', I.relogio, "Treino rápido", "Diga quanto tempo tem, na academia ou em casa, e o treino sai pronto");
function rapidoTela() {
  const r = T.rap ||= { passo: 0 };
  const topo = `<div class="qtopo"><button data-a="rapVolta" aria-label="${r.passo === 0 ? "Voltar aos seus treinos" : "Voltar"}">${I.voltar}</button></div>`;
  if (r.passo < 3) {
    const [k, t, ops] = RAP_PASSOS[r.passo];
    return `${topo}<h1 tabindex="-1">${t}</h1><div class="rap${k === "onde" ? " um" : ""}" role="group" aria-label="${t}">${ops().map(([v, svg, tx]) => `<button data-a="rapEsc" data-v="${v}">${svg}<span>${tx}</span></button>`).join("")}</div>`;
  }
  const lim = (S.saude?.lim || []), usa = lim.filter(l => LIM_NOME[l]), outras = lim.filter(l => !LIM_NOME[l]);
  const muda = [`${r.min} min`, RAP_ONDE[r.onde], RAP_FOCO[r.foco]];
  return `${topo}<h1 tabindex="-1">Treino pronto</h1>
    <div class="rapm" role="group" aria-label="Mudar as escolhas">${muda.map((t, i) => `<button data-a="rapMuda" data-v="${i}" aria-label="${t}. Mudar"><span>${t}${I.desce}</span></button>`).join("")}</div>
    ${r.l.length ? `<button class="btn" data-a="rapComeca">Começar treino</button>
    <p class="p2 rapr">${tResumo("academia", r.l)}${usa.length ? `. Poupa ${listaE(usa.map(l => LIM_NOME[l]))}` : ""}</p>
    ${outras.length ? `<p class="nota">O app não reconhece ${esc(listaE(outras.map(o => `“${o}”`)))} nos exercícios. Confira a lista antes de começar.</p>` : ""}
    <ol class="rapl">${r.l.map((it, i) => { const nm = esc(exPor("academia", it.id).nome);
      return `<li><span><b>${nm}</b><span class="s p2">${it.ser.length} séries · ${BASE.GRUPOS[it.g]}</span></span>${rapTroca(r, i) ? `<button class="ib" data-a="rapTroca" data-i="${i}" aria-label="Trocar ${nm} por outro exercício">${I.troca}</button>` : ""}</li>`; }).join("")}</ol>
    <button class="btn b2" data-a="verExs" data-v="rapido">Como fazer</button>
    <button class="btn b2 mt" data-a="rapOutro">Montar outro</button>
    <button class="lk rapsv" data-a="rapSalva">Salvar nos meus treinos</button>`
    : `<p class="mt">Nenhum exercício deste foco poupa ${listaE(usa.map(l => LIM_NOME[l]))}. Escolha outra parte do corpo.</p><button class="btn mt" data-a="rapMuda" data-v="2">Escolher outra parte</button>`}`;
}
const rapRefaz = () => { const r = T.rap; r.l = rapMonta(r); };
const RAP_ACOES = {
  rapAbre(d = {}) {
    if (treinoAtivo()) return;
    if (semAcesso()) return avisoSemPlano("Treino rápido");
    T.rap = { passo: 0, v: S.rapN || 0 }; T.tm = null; S.tela = "rapido"; marcarSubTela("rapido"); desenhar(true);
  },
  rapEsc(d) {
    const r = T.rap, k = RAP_PASSOS[r?.passo]?.[0]; if (!k) return;
    const v = k === "min" ? +d.v : d.v, igual = r.l && r[k] === v; r[k] = v; r.passo = r.volta || r.passo === 2 ? 3 : r.passo + 1; r.volta = false;
    if (r.passo === 3 && !igual) rapRefaz();   // tocar na mesma opção não desfaz as trocas
    desenhar(true);
  },
  rapMuda(d) { const r = T.rap; if (!r) return; r.passo = +d.v; r.volta = true; desenhar(true); },
  rapVolta() {
    const r = T.rap;
    if (r?.volta) { r.volta = false; r.passo = 3; return desenhar(true); }
    if (r?.passo) { r.passo--; return desenhar(true); }
    T.rap = null; if (voltarDaSubTela("rapido")) return;
    S.tela = "treino"; desenhar(true);
  },
  rapTroca(d) { const r = T.rap, i = +d.i, id = r?.l?.[i] && rapTroca(r, i); if (!id) return;
    const it = r.l[i], x = rapEx(id); r.l[i] = { g: it.g, ...itPadrao({ ...x, n: it.ser.length }), desc: it.desc };
    desenhar(); $(`[data-a="rapTroca"][data-i="${i}"]`)?.focus({ preventScroll: true }); dizer(`Trocado por ${x.nome}`); },
  rapOutro() { const r = T.rap; if (!r) return; r.v = (r.v || 0) + 1; rapRefaz(); desenhar(true); dizer("Outro treino montado"); },
  rapComeca() { const r = T.rap; if (!r?.l?.length || treinoAtivo()) return; limparDesfazer(); S.rapN = (r.v || 0) + 1; T.rap = null; AC.comecaFicha(rapTreino(r)); },
  rapSalva() {
    const r = T.rap; if (!r?.l?.length) return; if (limiteDeFichas()) return avisoLimiteDeFichas();
    trGarante(); const t = { ...rapTreino(r), id: "t" + Date.now(), nome: nomeLivreDaFicha("academia", n => rapNome(r) + (n === 1 ? "" : ` (${n})`)), de: DATA_CENARIO.slice(0, 5), orig: null };
    S.treinos.push(t); T.rap = null; S.tela = "treino"; S.sub.treino = "academia"; desenhar(true); toast(`${t.nome} entrou nos seus treinos`); AC.tDias({ v: t.id, novo: true });
  }
};
