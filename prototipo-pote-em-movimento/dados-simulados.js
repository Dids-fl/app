/* DADOS FICTÍCIOS, SÓ PARA TESTE. Este arquivo NÃO vai para o app final.
   A página só o carrega com ?demo=anos, e o app do celular só pede esse modo em desenvolvimento (Expo Go).
   Para tirar de vez: apague este arquivo. Sem ele, ?demo=anos abre o app normal.
   Tudo sai de contas com a data, sem sorteio: no mesmo dia, a web e o celular mostram os mesmos dados.
   Os dados ficam numa chave própria do navegador e nunca se misturam com a conta de verdade. */
window.POTE_SIM = (() => {
  const INICIO = "2023-12-18";   // segunda-feira
  /* fases da conta, pelo mês do pote: metas por semana, plano e ONG */
  const FASES = [
    { de: "2023-12", plano: "basico", ong: "patas", g: 2, r: 1, x: {} },
    { de: "2024-05", plano: "basico", ong: "patas", g: 3, r: 1, x: {} },
    { de: "2024-09", plano: "pro", ong: "prato", g: 3, r: 1, x: { bike: 1 } },
    { de: "2025-04", plano: "pro", ong: "mar", g: 3, r: 2, x: { bike: 1 } },
    { de: "2026-01", plano: "pro", ong: "patas", g: 3, r: 2, x: { natacao: 1, bike: 1 } }
  ];
  const SEMANA = { 0: ["academia"], 1: ["corrida"], 2: ["academia"], 3: ["natacao"], 4: ["academia"], 5: ["corrida"], 6: ["bike"] };
  const PAUSAS = ["2024-07-21", "2025-01-05", "2025-07-20", "2026-01-11", "2026-07-19"];   // domingos das semanas de viagem
  const A = [["leg", 80, 200, 5, 12], ["pux", 35, 80, 5, 10], ["sup", 10, 28, 2, 10], ["ele", 4, 12, 1, 12], ["abd", 0, 0, 1, 15]];
  const B = [["agacha", 30, 100, 2.5, 10], ["extensora", 25, 75, 5, 12], ["flexora", 20, 60, 5, 12], ["pantu", 30, 90, 5, 15]];
  const dias = iso => Math.round((Date.parse(iso) - Date.parse(INICIO)) / 86400000);
  /* número de 0 a 1 que depende só do texto */
  const h = t => { let x = 2166136261; for (const c of t) x = Math.imul(x ^ c.charCodeAt(0), 16777619); x ^= x >>> 13; x = Math.imul(x, 1540483477); return ((x ^ x >>> 15) >>> 0) / 4294967296; };
  const fase = mes => FASES.filter(f => f.de <= mes).at(-1) || FASES[0];
  /* evolução: rápida no começo e mais lenta depois */
  const prog = iso => 1 - Math.exp(-dias(iso) / 420);

  function sessao(k, iso) {
    const v = h(iso + k) - .5, p = prog(iso);
    if (k === "academia") {
      const pernas = diaSem(iso) === 2, dur = Math.round((46 + v * 16) * 60);
      return { nome: pernas ? "Pernas pesado" : "Corpo todo B", tipo: "gym", dur, exs: pernas ? B : A };
    }
    const [dist, ritmo, nome, un] = k === "corrida" ? diaSem(iso) === 1 ? [3200 + 4300 * p, 430 - 95 * p, "Corrida leve", 1000] : h("cam" + iso) < .3 ? [4000 + 1200 * p, 690 - 40 * p, "Caminhada no parque", 1000] : [4200 + 6300 * p, 440 - 90 * p, "Longão de sábado", 1000]
      : k === "bike" ? [12000 + 16000 * p, 190 - 45 * p, "Pedalada", 1000] : [600 + 900 * p, 175 - 40 * p, "Técnica de crawl", 100];
    const passo = k === "natacao" ? 25 : 10, m = Math.round(dist * (1 + v * .24) / passo) * passo, t = Math.round(m / un * ritmo * (1 + (h("r" + iso) - .5) * .08));
    const s = { nome, tipo: k === "corrida" ? "run" : k, m, t, medida: `${k === "natacao" ? m + " m" : km2(m) + " km"} em ${mmss(t)}` };
    if (k === "corrida") s.pk = /Caminhada/.test(nome) ? "caminhada" : "corrida";
    if (k === "bike") s.modo = "rua";
    if (k === "natacao") s.modo = "piscina";
    return s;
  }
  /* cargas do treino: as séries de cada exercício, a mais pesada e o volume */
  function series(exs, iso) {
    const p = prog(iso);
    return exs.map(([id, de, ate, passo, reps]) => {
      const v = h(iso + id), kg = Math.max(de, Math.round((de + (ate - de) * p * (.96 + v * .06)) / passo) * passo), r = reps - (v > .7 ? 2 : v > .4 ? 1 : 0);
      if (!ate) return [id, [0, 1, 2].map(i => [0, Math.round(reps + 10 * p) - i])];
      return [id, [[Math.max(passo, kg - passo), reps], [kg, r], [kg, Math.max(6, r - 1)]]];
    });
  }

  /* a conta inteira no dia `hoje`: todos os treinos até ontem. Hoje fica livre para testar */
  function estado(hoje) {
    const novos = [], semHist = [], cargas = {}, ultimasSeries = {};
    let mes = "", feitosMes = 0, somaMes = 0, seqN = 0, prot = 0;
    const domHoje = domDe(hoje);
    for (let seg = INICIO; seg <= hoje; seg = isoMais(seg, 7)) {
      const dom = isoMais(seg, 6), m = dom.slice(0, 7), f = fase(m), P = PLANOS[f.plano], atual = dom === domHoje;
      if (m !== mes) { mes = m; feitosMes = somaMes = prot = 0; }
      const meta = { academia: f.g, corrida: f.r, ...f.x }, total = Object.values(meta).reduce((a, b) => a + b, 0), nMes = total * domingosDe(m)[0];
      const ate = k => Math.round(P.pote * 100 * k / nMes), feitos = {}, pausa = PAUSAS.includes(dom), ruim = !atual && h("ruim" + dom) < .12;
      for (let d = 0; d < 7; d++) {
        const dia = isoMais(seg, d); if (dia >= hoje) break;
        for (const k of SEMANA[d]) {
          if (!meta[k] || pausa || (ruim && h("falta" + dia) < .5)) continue;
          if ((feitos[k] || 0) >= meta[k]) continue;
          const { exs, ...s } = sessao(k, dia), teste = dia < isoMais(INICIO, 7), manual = !teste && h("man" + dia) < .02;
          const n = { data: dataCurta(dia), dia, ong: f.ong, teste, emPausa: false, ...s };
          if (exs) {
            const L = series(exs, dia); n.vol = n.nser = 0;
            L.forEach(([id, ss]) => {
              const [kg, r] = ss[1][0] ? ss[1] : ss[0], vol = ss.reduce((a, q) => a + q[0] * q[1], 0);
              n.nser += ss.length;
              if (cargas[id] && kg > Math.max(...cargas[id].map(c => c[2]))) n.nrec = (n.nrec || 0) + 1;
              (cargas[id] ||= []).push([n.data, Math.round((Date.parse(dia) - Date.parse("2025-12-31")) / 86400000), kg, r, vol]);
              ultimasSeries[id] = ss; n.vol += vol;
            });
            n.vol = Math.round(n.vol);
          }
          if (manual) { n.manual = true; delete n.exs; }
          else if (teste) n.centavos = 0;
          else { feitosMes++; n.centavos = Math.max(0, Math.min(P.pote * 100 - somaMes, ate(feitosMes) - ate(feitosMes - 1))); somaMes += n.centavos; }
          feitos[k] = (feitos[k] || 0) + 1; novos.push(n);
          /* de vez em quando, uma caminhada a mais no mesmo dia */
          if (!teste && h("extra" + dia) < .03) novos.push({ data: n.data, dia, nome: "Caminhada no parque", tipo: "run", ong: f.ong, teste, emPausa: false, extra: true, fora: k !== "corrida", pk: "caminhada", m: 2000, t: 1380, medida: "2,00 km em 23:00" });
        }
      }
      if (atual) break;
      const n = Object.values(feitos).reduce((a, b) => a + b, 0), w = { ate: dom, n, m: total, k: Object.fromEntries(Object.entries(meta).map(([k, q]) => [k, [q, feitos[k] || 0]])) };
      if (pausa) w.e = "pausa";
      else if (n < total) { if (seqN > 0 && prot < P.prot) { w.e = "prot"; prot++; seqN++; } else seqN = 0; }
      else { seqN++; if (dom <= isoMais(INICIO, 7)) w.e = "teste"; }
      semHist.push(w);
    }
    const f = fase(domHoje.slice(0, 7));
    const S = Object.assign(zero(), {
      ob: true, contaIniciada: true, contaExemplo: false, cadastro: INICIO, calDia: hoje, simDia: hoje, tela: "inicio",
      testeAte: new Date(isoMais(INICIO, 7) + "T12:00:00").getTime(), pagoDe: isoMais(INICIO, 7),
      plano: f.plano, ong: f.ong, ong0: f.ong,
      metasAtuais: { g: f.g, r: f.r }, mods: { ...f.x }, prox: { g: f.g, r: f.r, x: { ...f.x } }, fixo: true,
      semana: JSON.parse(JSON.stringify(SEMANA)), disp: [0, 1, 2, 3, 4, 5, 6], diasFixos: true, semAl: {}, semTr: { 2: { academia: "sim-pernas" } },
      salvos: [{ id: "sim-pernas", pk: "academia", nome: "Pernas pesado", de: "18/12", l: [{ id: "agacha", n: 3 }, { id: "extensora", n: 3 }, { id: "flexora", n: 3 }, { id: "pantu", n: 3 }] }],
      novos, semHist, semG: semHist.length, cargas, ultimasSeries, perdasVistas: [],
      cal: { perfil: { peso: 74, altura: 173, idade: 31, sexo: "", obj: "manter" }, dias: {} }
    });
    return S;
  }

  /* refeições: calculadas na hora, para 3 anos não ocuparem a memória do aparelho. Alguns dias ficam sem anotação */
  const REF = [["cafe", [[5, 9, 7], [4, 5, 8], [10, 7, 11]], 1, 8], ["almoco", [[0, 1, 2], [0, 1, 3], [6, 1, 2]], 1.6, 12], ["lanche", [[10, 8], [9, 7], [5, 11]], 1, 16], ["jantar", [[0, 1, 4], [6, 2, 11], [0, 3, 6]], 1.4, 20]];
  function refeicoes(dia, ultimo) {
    if (dia < INICIO || dia > ultimo || (dia < ultimo && h("sem" + dia) < .1)) return [];
    const p = prog(dia), at = new Date(dia + "T00:00:00").getTime();
    return REF.filter(([ref]) => dia < ultimo ? ref !== "lanche" || h("lan" + dia) < .7 : ref === "cafe").map(([ref, op, base, hora]) => ({
      id: `sim-${dia}-${ref}`, ref, origem: "avulso", at: at + hora * 3600000,
      itens: op[Math.floor(h(dia + ref) * op.length)].map((i, j) => {
        const it = calItemAvulso(ALIMENTOS[i]), q = base * (1.12 - .12 * p) * (.88 + h(dia + ref + j) * .3);
        return { ...it, g0: Math.round(it.g0 * q), kcal0: Math.round(it.kcal0 * q), c0: it.c0 * q, p0: it.p0 * q, gd0: it.gd0 * q };
      })
    }));
  }
  /* percurso fictício: vai pelas avenidas a oeste do Parque Ibirapuera e volta por dentro dele. O balanço imita o erro do GPS */
  const VOLTA = [[5800, 6618], [5807, 6628], [5815, 6636], [5841, 6681], [5851, 6685], [5853, 6681], [5871, 6654], [5873, 6648], [5873, 6642], [5877, 6641], [5933, 6648], [5943, 6647], [5954, 6643], [5966, 6632],
    [5945, 6612], [5918, 6603], [5894, 6583], [5868, 6576], [5841, 6588], [5818, 6598], [5800, 6618]].map(([a, b]) => [-(23 + a / 1e4), -(46 + b / 1e4)]);
  let marcos = null;
  function percurso(m) {
    marcos ||= VOLTA.reduce((D, p, i) => D.concat(i ? D[i - 1] + metrosEntre(VOLTA[i - 1], p) : 0), []);
    const q = m % marcos.at(-1), i = Math.max(1, marcos.findIndex(d => d >= q)), f = (q - marcos[i - 1]) / (marcos[i] - marcos[i - 1] || 1), e = 5e-5;
    return [VOLTA[i - 1][0] + (VOLTA[i][0] - VOLTA[i - 1][0]) * f + e * Math.sin(m / 47), VOLTA[i - 1][1] + (VOLTA[i][1] - VOLTA[i - 1][1]) * f + e * Math.cos(m / 61)];
  }
  const trajeto = ({ m }) => { const n = Math.min(400, Math.ceil(m / 25)); return [Array.from({ length: n + 1 }, (_, i) => percurso(m * i / n))]; };
  return { inicio: INICIO, estado, refeicoes, percurso, trajeto };
})();
