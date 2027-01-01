// Uma pessoa nova monta o plano, pula a conta e passa pelas cinco abas. Falha se houver erro na página,
// algo bloqueado pela política de conteúdo ou rolagem para o lado. Uso: node cadastro.cjs [endereço]
const { spawn } = require("node:child_process"), path = require("node:path"), assert = require("node:assert/strict"), playwright = require("playwright");
const PORTA = "8799", ENDERECO = process.argv[2] || `http://127.0.0.1:${PORTA}/index.html`;

const CABEM = ["Qual seu objetivo?", "Sobre você", "Qual seu ponto de partida?", "Como você treina?", "Quem você ajuda", "Seus dias", "Escolha seu plano", "Crie sua conta"];

// O app do iPhone avisa a página que ela "carregou" a cada passo do histórico, como faz a WebView do iOS.
const comoNoApp = () => {
  window.roletas = null;
  window.ReactNativeWebView = { postMessage(t) { const m = JSON.parse(t); if (m.tipo === "roletas") window.roletas = m.roletas.map(r => ({ ...window.roletas?.find(x => x.c === r.c), ...r })); } };
  window.poteNativo = { abas: true, aba: "inicio", ativa: true, lembretes: true, tatil: true, roletas: true, sistema: "ios" };
  const avisa = () => setTimeout(() => window.poteAba?.("inicio", true), 0);
  for (const k of ["pushState", "replaceState"]) { const f = history[k]; history[k] = function () { avisa(); return f.apply(history, arguments); }; }
  addEventListener("popstate", avisa); addEventListener("load", avisa);
};

async function pessoa(motor, navegador, aparelho, tema, app) {
  const nome = `${motor} · ${aparelho} · ${tema}${app ? " · dentro do app" : ""}`, erros = [], telas = [];
  const contexto = await navegador.newContext({ ...playwright.devices[aparelho], colorScheme: tema }), p = await contexto.newPage();
  p.setDefaultTimeout(8000);
  if (app) await p.addInitScript(comoNoApp);
  p.on("pageerror", e => erros.push(String(e)));
  p.on("console", m => { if (/Content Security Policy|Refused to/i.test(m.text())) erros.push(m.text()); });
  const toca = texto => p.locator("#tela .op, #tela label, #tela button").filter({ hasText: texto }).first().click();
  const lado = async onde => assert.equal(await p.evaluate(() => document.querySelector("#tela").scrollWidth - document.querySelector("#tela").clientWidth), 0, `${nome}: ${onde} rola para o lado`);
  // no app, a roleta é do celular: a página diz onde ela fica e o que mostra, e recebe a posição escolhida
  const roletaDoCelular = async (c, v) => {
    await p.waitForFunction(c => { const r = window.roletas?.find(x => x.c === c), b = document.querySelector("#q" + c).getBoundingClientRect(); return r && ["x", "y"].every(k => Math.abs(r[k] - b[k]) < 1) && Math.abs(r.w - b.width) < 1 && r.h >= 60; }, c);
    assert.equal(await p.evaluate(c => getComputedStyle(document.querySelector(`#q${c} .ri`)).visibility, c), "hidden", `${nome}: a roleta da página aparece junto com a do celular`);
    await p.evaluate(([c, v]) => window.poteRoleta(c, window.roletas.find(x => x.c === c).itens.indexOf(v)), [c, v]);
    if (v === "fev") assert.deepEqual(await p.evaluate(() => { const r = window.roletas.find(x => x.c === "d"); return [S.q.nasc.slice(0, 5), r.itens[r.i]]; }), ["28/02", "28"], `${nome}: o dia não voltou para 28`);
    if (v === "168") {
      await p.evaluate(() => abrir("Teste", "")); await p.waitForFunction(() => window.roletas.length === 0);
      await p.evaluate(() => document.querySelector("#dlg").close()); await p.waitForFunction(() => window.roletas.length === 6);
      if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/nativa-${motor}.png` });
    }
  };
  const passos = {
    "Qual seu objetivo?": async () => {
      // cada toque numa opção toca a animação dela: ao trocar, ao tocar de novo na marcada e com reduzir movimento ligado
      const mexe = async (tx, quando) => { await toca(tx); assert.ok(await p.evaluate(() => new Promise(ok => { const vistos = new Set(), t0 = performance.now(); (function q() { vistos.add(document.querySelector(".obc[aria-checked=true] .fig").innerHTML); if (vistos.size >= 6 || performance.now() - t0 > 4000) ok(vistos.size >= 6); else requestAnimationFrame(q); })(); })), `${nome}: ${tx} não se mexeu ${quando}`); };
      for (const tx of ["Perder gordura", "Ter mais disposição", "Correr melhor", "Ganhar massa muscular", "Treinar para competição", "Ficar mais forte"]) await mexe(tx, "ao ser escolhido");
      await mexe("Ficar mais forte", "no segundo toque"); await p.emulateMedia({ reducedMotion: "reduce" });
      await mexe("Correr melhor", "com reduzir movimento"); await mexe("Ficar mais forte", "com reduzir movimento"); await p.emulateMedia({ reducedMotion: null }); },
    "Sobre você": async () => { await p.fill("#qnome", "Ana"); await p.fill("#qsobrenome", "Lima");
      // com o teclado aberto, o Continuar não sobe: nem quando ele cobre a página (iPhone), nem quando a página encolhe (Android)
      const fim = () => p.evaluate(() => Math.round(document.querySelector("#tela .qrod .btn").getBoundingClientRect().bottom)), antes = await fim(), tam = p.viewportSize();
      await p.evaluate(() => { document.documentElement.classList.add("teclado"); document.documentElement.style.setProperty("--teclado", "300px"); }); await p.waitForTimeout(250);
      assert.equal(await fim(), antes, `${nome}: o Continuar subiu com o teclado do iPhone`); await p.evaluate(() => document.documentElement.classList.remove("teclado"));
      await p.focus("#qnome"); await p.setViewportSize({ width: tam.width, height: tam.height - 280 }); await p.waitForFunction(() => document.documentElement.classList.contains("encolheu")); await p.waitForTimeout(250);
      assert.equal(await fim(), antes, `${nome}: o Continuar subiu com o teclado do Android`); await p.setViewportSize(tam); await p.waitForFunction(() => !document.documentElement.classList.contains("encolheu"));
      assert.ok(antes <= tam.height, `${nome}: o Continuar passa do fim da tela`);
      // a unidade fica na linha do nome, menos em telas de 320 px. Mede com a Arial: a letra padrão muda de um computador para outro
      if (aparelho === "iPhone 13") assert.deepEqual(await p.evaluate(() => { const l = [...document.querySelectorAll(".rog .rot")]; l.forEach(e => { e.style.fontFamily = "Arial"; }); const r = l.map(e => Math.round(e.offsetHeight / parseFloat(getComputedStyle(e).lineHeight)) === 1); l.forEach(e => { e.style.fontFamily = ""; }); return r; }), [true, true, true, true], `${nome}: a unidade caiu para a linha de baixo`);
      // a roleta rola até o valor e o dia 31 vira 28 em fevereiro; altura e peso podem ficar como estão
      const vai = async (id, v) => { if (app) return roletaDoCelular(id.slice(1), v);
        await p.evaluate(([id, v]) => { const el = document.getElementById(id); el.scrollTop = [...el.children].findIndex(x => x.textContent === v) * ROLA_ALT; }, [id, v]);
        await p.waitForFunction(([id, v]) => document.querySelector(`#${id} [aria-selected=true]`)?.textContent === v, [id, v]); };
      for (const [id, v] of [["qd", "31"], ["qm", "fev"], ["qaltura", "168"]]) await vai(id, v);
      await p.waitForFunction(() => S.q.nasc === "28/02/1995");
      // nome e sobrenome têm a mesma largura, e as duas roletas de peso também. O desejado segue o atual até ser tocado; fora do saudável, o aviso aparece e nada rola
      const meta = () => p.evaluate(() => { const el = document.querySelector("#qalvo"); return el.children[+el.dataset.i].textContent; });
      await vai("qpeso", "82"); await p.waitForFunction(() => { const el = document.querySelector("#qalvo"); return +el.dataset.i === 52; }); assert.equal(await meta(), "82", nome); assert.equal(await p.evaluate(() => S.q.alvo + document.querySelector("#qalvo").classList.contains("segue")), "true", nome);
      const larg = await p.evaluate(() => [["#qnome", "#qsobrenome"], ["#qpeso", "#qalvo"]].map(l => { const [a, b] = l.map(x => document.querySelector(x).getBoundingClientRect()); return Math.abs(a.width - b.width) < 1 && Math.abs(a.top - b.top) < 1; })); assert.deepEqual(larg, [true, true], nome);
      const rolagem = () => p.evaluate(() => { const t = document.querySelector("#tela"); return t.scrollHeight - t.clientHeight; });
      await vai("qalvo", "45"); await p.waitForFunction(() => !document.querySelector("#qimc").hidden); assert.ok(await rolagem() <= 0, `${nome}: Sobre você rola com o aviso de peso`);
      await p.locator("#tela .qrod .btn").click(); assert.equal(await p.evaluate(() => passos()[S.q.i]), "nome", `${nome}: seguiu com peso fora do saudável`); await p.waitForTimeout(500);
      await vai("qalvo", "75"); await p.waitForFunction(() => document.querySelector("#qimc").classList.contains("leve")); assert.ok(await p.evaluate(() => !document.querySelector("#qimc").hidden && !qDadosLer(S.q).erro), `${nome}: a meta no caminho não valeu`); assert.ok(await rolagem() <= 0, `${nome}: Sobre você rola com o aviso leve`);
      await vai("qalvo", "60"); await p.waitForFunction(() => document.querySelector("#qimc").hidden); await vai("qpeso", "80"); await p.waitForTimeout(200); assert.equal(await meta(), "60", `${nome}: o desejado mudou depois de escolhido`);
      assert.ok(await p.evaluate(() => { const t = document.querySelector("#tela"); return t.scrollHeight - t.clientHeight; }) <= 0, `${nome}: Sobre você rola`);
      // sem o sexo, Continuar chacoalha o campo em vermelho e não sai da tela
      await p.locator("#tela .qrod .btn").click();
      assert.ok(await p.evaluate(() => { const el = document.querySelector("#qsexo"), s = getComputedStyle(el), v = document.createElement("i"); v.style.color = "var(--erro)"; el.append(v); const cor = getComputedStyle(v).color; v.remove(); return el.classList.contains("treme") && s.animationName === "treme" && s.outlineStyle === "solid" && s.outlineColor === cor; }), `${nome}: o sexo não chacoalhou em vermelho`);
      await toca("Feminino"); },
    "Qual seu ponto de partida?": () => toca("Estou voltando"), "Quem você ajuda": () => toca("Prato Cheio"),
    // treinos e dias começam zerados, sem erro em vermelho, e só liberam o botão com o mínimo escolhido
    "Quantos treinos por semana?": async () => { assert.deepEqual(await p.evaluate(() => [qTot(S.q), document.querySelector("#tela .qrod .btn").disabled, !!document.querySelector("#tela .erro")]), [0, true, false], `${nome}: os treinos não começaram zerados`);
      for (let i = 0; i < 3; i++) await p.click('[data-a="qMeta"][data-k="g"][data-v="1"]'); },
  };
  await p.goto(ENDERECO);
  // a abertura: Entrar à vista, a cena roda sozinha, enche o pote e o zera na virada do mês, sem rolar em nenhum aparelho
  assert.match(await p.evaluate(() => document.querySelector("#tela h1").textContent), /a Pote doa/, nome); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector("#tela h1")).fontSize), "21px", nome); assert.ok(await p.locator("#tela .btn + .jaconta").isVisible(), `${nome}: sem Entrar na abertura`); await lado("abertura");
  assert.ok(await p.evaluate(() => { const t = document.querySelector("#tela"); return t.scrollHeight - t.clientHeight; }) <= 0, `${nome}: a abertura rola sem precisar`);
  const mesAntes = await p.evaluate(() => document.querySelector("#obcena text").textContent); await p.locator("#obcena #moe").waitFor({ state: "attached" });
  // a cena anda no máximo 100 ms por quadro: num computador lento ela leva mais tempo de relógio, então a espera é folgada
  await p.waitForFunction(m => !document.querySelector("#obcena #moe") && document.querySelectorAll("#obcena text").length === 1 && document.querySelector("#obcena text").textContent !== m, mesAntes, { timeout: 60000 }).catch(() => { throw new Error(`${nome}: o pote não zerou na virada do mês`); });
  await p.click('[data-a="abreOk"]');
  for (let i = 0; i < 20 && await p.evaluate(() => !!S.q); i++) {
    const h = await p.evaluate(() => document.querySelector("#tela h1").textContent);
    telas.push(h); await lado(h);
    // todos os títulos do cadastro têm o mesmo tamanho e cabem em uma linha. Mede com a Arial: a letra padrão muda de um computador para outro
    assert.deepEqual(await p.evaluate(() => { const t = document.querySelector("#tela h1"), antes = t.getAttribute("style"), v = document.createRange(); t.style.setProperty("font-family", "Arial", "important"); t.style.whiteSpace = "nowrap"; v.selectNodeContents(t);
      const r = [getComputedStyle(t).fontSize, v.getBoundingClientRect().width <= t.clientWidth]; antes === null ? t.removeAttribute("style") : t.setAttribute("style", antes); return r; }), ["21px", true], `${nome}: o título de ${h} mudou de tamanho ou não cabe em uma linha`);
    // nada vem marcado: Continuar sem escolher chacoalha as opções em vermelho e não sai da tela
    if (["Qual seu objetivo?", "Qual seu ponto de partida?", "Quem você ajuda"].includes(h)) {
      assert.equal(await p.locator('#tela [aria-checked="true"]').count(), 0, `${nome}: ${h} veio com opção marcada`); await p.locator("#tela .qrod .btn").first().click();
      assert.ok(await p.evaluate(() => { const e = document.querySelector("#qops"), v = document.createElement("i"); v.style.color = "var(--erro)"; e.append(v); const cor = getComputedStyle(v).color; v.remove(); return e.classList.contains("treme") && getComputedStyle(e.querySelector("button")).borderTopColor === cor; }), `${nome}: ${h} não avisou que falta escolher`);
    }
    // num celular comum, estas perguntas cabem inteiras: nada de rolar por alguns pontos
    if (aparelho === "iPhone 13" && CABEM.includes(h)) assert.ok(await p.evaluate(() => { const t = document.querySelector("#tela"); return t.scrollHeight - t.clientHeight; }) <= 0, `${nome}: ${h} rola sem precisar`);
    if (h === "Crie sua conta") await toca("Agora não");
    else if (h === "Seus dias") {
      assert.deepEqual(await p.evaluate(() => [document.querySelectorAll("#tela [data-a=qDisp][aria-pressed=true]").length, document.querySelector("#tela .segura").disabled, !!document.querySelector("#tela .erro")]), [0, true, false], `${nome}: os dias não começaram zerados`);
      for (const d of [0, 2, 4]) await p.click(`#tela [data-a="qDisp"][data-v="${d}"]`);
      await p.locator("#tela .qrod .btn").click(); assert.equal(await p.evaluate(() => passos()[S.q.i]), "lemb", `${nome}: um toque curto confirmou a semana`); 
      // segura como uma pessoa: só solta quando a tela muda. Tempo fixo falhava em máquina lenta
      await p.locator("#tela .qrod .btn").hover(); await p.mouse.down();
      await p.waitForFunction(() => passos()[S.q.i] !== "lemb").catch(() => { throw new Error(`${nome}: segurar não confirmou a semana`); }); await p.mouse.up(); }
    else { await passos[h]?.(); await p.locator("#tela .qrod .btn").first().click(); }
    await p.waitForFunction(a => !S.q || document.querySelector("#tela h1")?.textContent !== a, h).catch(async e => {
      throw new Error(`${nome}: não saiu de "${h}". ${await p.evaluate(() => JSON.stringify({ q: S.q, erro: T.qErro, dica: T.segDica, foco: document.activeElement?.id }))}. ${e.message}`); });
  }
  if (app) assert.deepEqual(await p.evaluate(() => window.roletas), [], `${nome}: sobrou roleta do celular na tela`);
  assert.deepEqual(await p.evaluate(() => [S.ob, S.nome, S.tela]), [true, "Ana", "inicio"], `${nome}: parou em ${telas.at(-1)}`);
  for (const aba of ["treino", "amigos", "calorias", "perfil", "inicio"]) { await p.evaluate(v => AC.ir({ v }), aba); await p.waitForTimeout(150); await lado(aba); }
  await p.reload();
  assert.deepEqual(await p.evaluate(() => [S.nome, S.corpo.altura, calMeta() > 1000]), ["Ana", 168, true], `${nome}: o plano não ficou guardado`);
  // a conta nova escolhe o primeiro treino na aba Treino
  await p.locator('#tela .btn[data-a="primeiro"]').click(); await lado("escolha do treino");
  assert.deepEqual(await p.evaluate(() => [S.tela, S.sub.treino, S.treinos.length, !!document.querySelector('#tela [data-a="expOpen"]')]), ["treino", "academia", 0, true], `${nome}: Escolher treino não abriu a aba Treino`);
  if (app) {   // a letra do celular chega à página e para em 200%
    for (const [v, px] of [[1.235, 19.76], [3.1, 32], [0.8, 16]]) {
      await p.evaluate(v => window.poteLetra(v), v);
      assert.equal(await p.evaluate(() => +parseFloat(getComputedStyle(document.documentElement).fontSize).toFixed(2)), px, `${nome}: letra ${v}`);
      for (const aba of ["treino", "amigos", "calorias", "perfil", "inicio"]) { await p.evaluate(v => AC.ir({ v }), aba); await p.waitForTimeout(100); await lado(`${aba} com letra ${v}`); }
    }
  }
  assert.deepEqual(erros, [], nome);
  await contexto.close();
  console.log("ok", nome, `(${telas.length} telas)`);
}

/* as telas que trocam só um pedaço têm de ficar iguais às desenhadas inteiras */
async function aosPoucos(motor, navegador) {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(), erros = [];
  p.on("pageerror", e => erros.push(e.message));
  await p.goto(ENDERECO + "?demo=exemplo"); await p.waitForFunction(() => document.querySelector("#tela")?.children.length > 0);
  const r = await p.evaluate(async () => {
    if (dlg.open) dlg.close();
    S.tela = "treino"; S.sub.treino = "academia"; desenhar(true); AC.iniciar(trsDe("academia")[0]);
    const tela = () => document.querySelector("#tela").innerHTML.replace(/ (pop|bate)(?=[" ])/g, "").replace(/<svg class="mini.*?<\/svg>/s, "").replace(/id="rel">[^<]*/, "").replace(/<h1[^>]*>/, "") + [...document.querySelectorAll("#tela input")].map(i => i.value);
    const ruins = [], toca = i => { document.querySelectorAll("#tela .ck")[i].click(); if (dlg.open) document.querySelector("#dlg [data-a=certo]")?.click(); const a = tela(), f = sig(document.activeElement); desenhar(); if (a !== tela() || f !== sig(document.activeElement)) ruins.push("série " + i); };
    const n = document.querySelectorAll("#tela .ck").length;
    for (let i = 0; i < n; i++) { ["k", "r"].forEach(q => { const k = document.querySelectorAll("#tela .ck")[i].dataset, c = document.querySelector(`#${q}${k.e}-${k.i}`); if (c && !c.value) { c.value = "10"; c.dispatchEvent(new Event("input", { bubbles: true })); } }); toca(i); if (i === 2) { toca(i); toca(i); } }
    const pronto = !!document.querySelector("#tela .pronto"); AC.ir({ v: "calorias" });
    const nos = document.querySelectorAll("#callista li").length, b = document.querySelector("#calbusca"); b.value = "a"; b.dispatchEvent(new Event("input", { bubbles: true }));
    const m = document.querySelector("#tela"), todos = calTodos.filter(calCasa).length; for (let i = 0; i < 100 && document.querySelectorAll("#callista li").length < todos; i++) { m.scrollTop = m.scrollHeight; await new Promise(r => setTimeout(r, 30)); }
    return { n: n > 5, ruins, pronto, nos: nos <= 40, comidas: todos > 50 && document.querySelectorAll("#callista li").length === todos };
  });
  assert.deepEqual([r, erros], [{ n: true, ruins: [], pronto: true, nos: true, comidas: true }, []], `${motor}: troca aos poucos`);
  await c.close(); console.log(`ok · ${motor}: marcar série e lista de comida aos poucos`);
}

(async () => {
  const servidor = process.argv[2] ? null : spawn(process.execPath, ["docker/web.mjs"], { cwd: path.join(__dirname, ".."), env: { ...process.env, PORTA }, stdio: "inherit" });
  try {
    if (servidor) for (let i = 0; i < 50 && !await fetch(`http://127.0.0.1:${PORTA}/up`).then(r => r.ok, () => false); i++) await new Promise(r => setTimeout(r, 100));
    await Promise.all(["chromium", "webkit"].map(async motor => {
      const navegador = await playwright[motor].launch();
      try { await Promise.all([pessoa(motor, navegador, "iPhone SE", "light"), pessoa(motor, navegador, "iPhone 13", "dark"), pessoa(motor, navegador, "iPhone 13", "light", true), aosPoucos(motor, navegador)]); } finally { await navegador.close(); }
    }));
  } finally { servidor?.kill(); }
})().catch(e => { console.error(e.message || e); process.exit(1); });
