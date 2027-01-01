// O app do Android: a página embutida, com o recado do app escrito nela, em telas estreitas e com letra grande.
// Uso: node android.cjs
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict"), playwright = require("playwright");
const ts = fs.readFileSync(path.join(__dirname, "../app-expo/src/pagina/pagina.ts"), "utf8"), PAGINA = JSON.parse(ts.slice(ts.indexOf('= "') + 2, ts.lastIndexOf(";")));
const ORIGEM = "https://pote.teste/";
const embutida = (aba, letra, escuro) => PAGINA.replace("<head>", () => `<head><meta name="pote-nativo" content="${JSON.stringify({ abas: true, aba, ativa: false, galeria: true, roletas: true, sistema: "android", letra, escuro, loja: true, dev: false }).replace(/"/g, "&quot;")}">`);
const CONTA = `Object.assign(S, zero(), { ob: true, nome: "Ana", ong: "patas", testeAte: Date.now() + 6e8, vistoTeste: true }); S.q = null;`;

async function aparelho(navegador, w, h, letra, escuro = false) {
  const erros = [], contexto = await navegador.newContext({ viewport: { width: w, height: h }, screen: { width: w, height: h }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  await contexto.addInitScript(() => { window.msgs = []; window.ReactNativeWebView = { postMessage: t => window.msgs.push(JSON.parse(t)) }; });
  const abre = async aba => {
    const p = await contexto.newPage(); p.setDefaultTimeout(8000);
    p.on("pageerror", e => erros.push(String(e))); p.on("console", m => { if (/Content Security Policy|Refused to/i.test(m.text())) erros.push(m.text()); });
    await p.route("**/*", r => r.request().url() === ORIGEM ? r.fulfill({ contentType: "text/html; charset=utf-8", body: embutida(aba, letra, escuro) }) : r.abort());
    await p.goto(ORIGEM); return p;
  };
  return { abre, erros, fecha: () => contexto.close() };
}
// textos desenhados um em cima do outro
const emCima = seletor => { const L = [], w = document.createTreeWalker(document.querySelector(seletor), 4); let n;
  while ((n = w.nextNode())) { if (!n.data.trim() || n.parentElement.closest("[hidden]")) continue; const g = document.createRange(); g.selectNodeContents(n); for (const r of g.getClientRects()) if (r.width > 1) L.push([n.data.trim(), r]); }
  return L.flatMap(([a, x], i) => L.slice(i + 1).filter(([, y]) => Math.min(x.right, y.right) - Math.max(x.left, y.left) > 2 && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 4).map(([b]) => `${a} × ${b}`)); };

const CASOS = {
  "o recado do app chega antes da página": async nav => {
    const d = await aparelho(nav, 360, 780, 1.15), p = await d.abre("treino");
    assert.deepEqual(await p.evaluate(() => [NATIVO_ABAS, LOJA, document.documentElement.classList.contains("abas-nativas"), getComputedStyle(document.documentElement).getPropertyValue("--topo").trim()]), [true, true, true, "0px"]);
    await p.evaluate(`poteAba("treino", true); ${CONTA} S.tela = "treino"; desenhar(true); salvar()`);
    assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector("#app>nav")).display), "none", "a barra da página apareceu junto com a do celular");
    await p.evaluate(() => abrir("Teste", "")); await p.waitForFunction(() => msgs.some(m => m.tipo === "veu" && m.vis)); await p.evaluate(() => dlg.close()); await p.waitForFunction(() => msgs.findLast(m => m.tipo === "veu").vis === false);
    return d;
  },
  "roletas no lugar em 280 pontos": async nav => {
    const d = await aparelho(nav, 280, 653, 1), p = await d.abre("inicio");
    await p.evaluate(() => { poteAba("inicio", true); delete S.q.abre; for (let i = 0; i < 12; i++) { S.q.i = i; desenhar(true); if (document.querySelector(".rola")) break; } });
    await p.waitForFunction(() => msgs.findLast(m => m.tipo === "roletas")?.roletas.length === 6); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { rolasAoApp(true); return { larga: innerWidth, l: msgs.findLast(m => m.tipo === "roletas").roletas.map(r => { const b = document.querySelector("#q" + r.c).getBoundingClientRect(), z = 280 / innerWidth; return [r.x - b.left * z, r.y - b.top * z, r.w - b.width * z].map(Math.abs).concat(280 - r.x - r.w); }) }; });
    assert.equal(r.larga, 320); for (const [x, y, w, sobra] of r.l) assert.ok(x < 1 && y < 1 && w < 1 && sobra > 0, `roleta fora da caixa: ${[x, y, w, sobra]}`);
    return d;
  },
  "Seus dias, macros e botões com letra grande": async nav => {
    let ult; for (const [w, h, z] of [[412, 915, 2], [320, 693, 2], [320, 568, 1], [360, 780, 1.3], [360, 780, 1.15]]) {
      const d = await aparelho(nav, w, h, z), p = await d.abre("inicio"), n = `${w} com letra ${z}`;
      await p.addStyleTag({ content: "*{font-family:Arial !important}" }).catch(() => {});
      await p.evaluate(() => { poteAba("inicio", true); delete S.q.abre; Object.assign(S.q, { g: 3, r: 0, disp: [0, 2, 4] }); montaSemana(S.q); S.q.i = passos().indexOf("lemb"); desenhar(true); });
      assert.equal(await p.locator("#tela .sdh").count(), 3, n); assert.deepEqual(await p.evaluate(emCima, "#tela .dsem"), [], n);
      if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/dias-${w}-${z}.png` });
      await p.evaluate(`${CONTA} S.tela = "calorias"; desenhar(true)`);
      assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll(".calmacro-nome")].filter(e => { const g = document.createRange(); g.selectNodeContents(e); return g.getClientRects().length > 1 || g.getBoundingClientRect().right > document.querySelector("#tela").clientWidth - 5; }).map(e => e.textContent)), [], `${n}: nome do macro não cabe`);
      if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/cal-${w}-${z}.png` });
      await p.evaluate(() => { S.treinos = []; S.tela = "treino"; desenhar(true); });
      assert.deepEqual(await p.evaluate(() => { const c = document.querySelector(".tprim").getBoundingClientRect(); return [...document.querySelectorAll(".tprim button")].filter(b => b.getBoundingClientRect().right > c.right - 8 || b.scrollWidth > b.clientWidth).map(b => b.textContent); }), [], `${n}: botão passa do cartão`);
      if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/treino-${w}-${z}.png` });
      assert.deepEqual(d.erros, [], n); if (ult) await ult.fecha(); ult = d;
    } return ult;
  },
  "Ver seu pote abre a página na outra aba": async nav => {
    const d = await aparelho(nav, 384, 832, 1), a = await d.abre("inicio"), b = await d.abre("perfil");
    await a.evaluate(`poteAba("inicio", true); ${CONTA} salvar(); AC.irImpacto()`);
    assert.equal(await a.evaluate(() => msgs.findLast(m => m.tipo === "aba").t), "perfil"); await a.evaluate(() => poteAba("inicio", false));
    await b.evaluate(() => poteAba("perfil", true)); assert.equal(await b.evaluate(() => S.tela + "/" + T.ps), "perfil/impacto"); assert.match(await b.textContent("#tela h1"), /Seu pote/);
    // a seta volta para onde a pessoa estava, e abrir o Perfil pela barra não repete o pedido
    assert.equal(await b.getAttribute("[data-a=psVolta]", "aria-label"), "Voltar ao Início");
    await b.evaluate(() => AC.psVolta()); assert.equal(await b.evaluate(() => msgs.findLast(m => m.tipo === "aba").t), "inicio");
    await b.evaluate(() => { poteAba("perfil", false); poteAba("perfil", true); }); assert.equal(await b.evaluate(() => T.ps), null);
    return d;
  },
  "o peso da série fica à vista com o teclado": async nav => {
    let ult; for (const [w, h, k] of [[280, 600, 300], [320, 520, 270], [360, 720, 430]]) {
      const d = await aparelho(nav, w, h, 1), p = await d.abre("treino"), n = `em ${w}`;
      await p.evaluate(`poteAba("treino", true); ${CONTA} S.treinos = null; S.tela = "treino"; AC.iniciar(trsDe("academia")[0]); document.querySelector("#tela").scrollTop = 200`);
      const campo = p.locator("#tela input:visible").first(); await campo.focus(); await p.setViewportSize({ width: w, height: k }); await p.waitForFunction(() => document.documentElement.classList.contains("encolheu")); await p.waitForTimeout(250);
      if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/kg-${w}.png` });
      assert.ok(await campo.evaluate(e => { const b = e.getBoundingClientRect(), v = y => document.elementFromPoint(b.left + b.width / 2, y) === e; return v(b.top + 3) && v(b.bottom - 3); }), `${n}: algo cobre o campo do peso`);
      await p.setViewportSize({ width: w, height: h }); await p.waitForFunction(() => getComputedStyle(document.querySelector(".topo")).position === "sticky");
      assert.deepEqual(d.erros, [], n); if (ult) await ult.fecha(); ult = d;
    } return ult;
  },
  "a busca sobe quando o teclado abre": async nav => {
    const d = await aparelho(nav, 320, 568, 1), p = await d.abre("calorias");
    await p.evaluate(`poteAba("calorias", true); ${CONTA} S.tela = "calorias"; salvar(); desenhar(true)`);
    await p.focus("#calbusca"); await p.setViewportSize({ width: 320, height: 330 }); await p.waitForFunction(() => document.documentElement.classList.contains("encolheu")); await p.keyboard.type("arroz"); await p.waitForTimeout(300);
    const v = await p.evaluate(() => { const q = document.querySelector("#calbusca").getBoundingClientRect(), r = [...document.querySelectorAll("#tela button,#tela li")].find(e => /arroz/i.test(e.textContent) && e.getBoundingClientRect().top > q.bottom)?.getBoundingClientRect(); return [q.top, q.bottom, r?.top, innerHeight]; });
    if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/busca.png` });
    assert.ok(v[0] >= 0 && v[2] + 40 < v[3], `o resultado não aparece acima do teclado: ${v}`);
    await p.fill("#calbusca", "xqzw"); await p.waitForTimeout(150); assert.equal(await p.evaluate(() => document.querySelector("#calbusca").getBoundingClientRect().top), v[0], "sem resultados, a pesquisa não sai do lugar");
    return d;
  },
  "o círculo de rolar desce, sobe e não cobre o fim da tela": async nav => {
    const d = await aparelho(nav, 360, 740, 1), p = await d.abre("calorias");
    const ve = () => p.evaluate(() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => { const b = document.querySelector("#rolar"); ok(!b || b.hidden ? "sem" : b.getAttribute("aria-label")); }))));
    const ateOFim = async () => { for (let i = 0; i < 12 && await ve() === "Descer a página"; i++) await p.click("#rolar"); assert.equal(await ve(), "Voltar ao começo"); };
    await p.evaluate(`poteAba("calorias", true); ${CONTA} S.tela = "calorias"; salvar(); desenhar(true)`);
    assert.equal(await ve(), "Descer a página"); await ateOFim();
    assert.equal(await p.evaluate(() => Math.round(document.querySelector("#tela").getBoundingClientRect().bottom - document.querySelector("#rolar").getBoundingClientRect().bottom)), 8, "sempre a 8 da barra");
    assert.ok(await p.evaluate(() => [...document.querySelectorAll("#tela p")].at(-1).getBoundingClientRect().bottom <= document.querySelector("#rolar").getBoundingClientRect().top), "no fim, a seta fica abaixo do último texto");
    await p.click("#rolar"); assert.equal(await p.evaluate(() => document.querySelector("#tela").scrollTop), 0); assert.equal(await ve(), "Descer a página");
    await p.evaluate(() => abrir("Longa", "<p>linha</p>".repeat(60) + FECHAR)); assert.equal(await ve(), "Descer a página", "vale também nas janelas"); await ateOFim();
    assert.ok(await p.evaluate(() => document.querySelector("#dlg [data-a=fechar]").getBoundingClientRect().bottom <= document.querySelector("#rolar").getBoundingClientRect().top), "a seta não cobre o Fechar");
    await p.evaluate(() => abrir("Curta", "<p>Oi</p>" + FECHAR)); assert.equal(await ve(), "sem", "o que não rola não tem seta"); await p.evaluate(() => dlg.close());
    return d;
  },
  "deslizar o cartão do dia troca de dia": async nav => {
    const d = await aparelho(nav, 360, 740, 1), p = await d.abre("calorias");
    await p.evaluate(`poteAba("calorias", true); ${CONTA} S.tela = "calorias"; salvar(); desenhar(true)`);
    const desliza = (dx, dy) => p.evaluate(([dx, dy]) => {
      const c = document.querySelector(".calhoje"), ev = (t, x, y) => { const e = new Event(t, { bubbles: true }); e.touches = t === "touchend" ? [] : [{ clientX: x, clientY: y }]; c.dispatchEvent(e); };
      ev("touchstart", 180, 300); for (let i = 1; i <= 6; i++) ev("touchmove", 180 + dx * i / 6, 300 + dy * i / 6); ev("touchend");
      window.vizinhos = document.querySelectorAll(".calviz").length; return document.querySelector(".caldia b").textContent;
    }, [dx, dy]);
    assert.equal(await desliza(-120, 0), "Hoje", "não passa de hoje"); assert.equal(await desliza(30, 0), "Hoje", "deslize curto não troca");
    assert.equal(await desliza(60, 160), "Hoje", "rolar a tela não troca"); assert.equal(await desliza(120, 5), "Ontem");
    assert.equal(await p.evaluate(() => window.vizinhos), 1, "o dia antigo sai junto, como num carrossel"); await p.waitForFunction(() => !document.querySelector(".calviz"));
    assert.equal(await desliza(-120, 5), "Hoje");
    await p.emulateMedia({ reducedMotion: "no-preference" }); assert.equal(await desliza(120, 5), "Ontem"); assert.equal(await p.evaluate(() => window.vizinhos), 1, "igual com e sem movimento reduzido");
    return d;
  },
  "tema do celular desde o primeiro desenho": async nav => {
    // a página acha que está no claro, mas o celular está no escuro
    const d = await aparelho(nav, 412, 915, 1, true), p = await d.abre("inicio");
    assert.deepEqual([...new Set(await p.evaluate(() => { poteAba("inicio", true); return msgs.filter(m => m.tipo === "tema").map(m => m.escuro); }))], [true]);
    const tema = f => p.evaluate(f + '; [document.documentElement.dataset.tema, msgs.findLast(m => m.tipo === "tema").escuro]');
    assert.deepEqual(await tema(CONTA + "poteTema(false)"), ["claro", false]);
    assert.deepEqual(await tema('S.tema = "claro"; poteTema(true)'), ["claro", false]);
    return d;
  },
  "a janela dos dias mostra o que vai salvar": async nav => {
    const d = await aparelho(nav, 384, 832, 1), p = await d.abre("treino");
    await p.evaluate(`poteAba("treino", true); ${CONTA} S.disp = [0, 2, 4]; S.metasAtuais = { ...S.metasAtuais, g: 3 }; S.semana = [["academia"], [], ["academia"], [], ["academia"], [], []]; S.treinos = []; S.tela = "explorar"; S.expK = "academia"; desenhar(true)`);
    await p.evaluate(() => { const r = expOps("academia")[0]; AC.expAdd({ v: r.id }); });
    const marcados = () => p.evaluate(() => [...document.querySelectorAll('dialog [data-a=tdTog][aria-pressed=true]')].map(b => +b.dataset.v)), salvos = () => p.evaluate(() => trDias(trsDe("academia")[0]));
    assert.deepEqual(await marcados(), [0, 2, 4]); if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/dias.png` });
    await p.evaluate(() => { AC.tdTog({ v: 0 }); AC.tdSalva(); }); assert.deepEqual(await salvos(), [2, 4]);
    return d;
  },
  "passos, selo, botões e peso em telas estreitas": async nav => {
    const D = []; await Promise.all([[280, 653, 1], [320, 568, 1], [320, 693, 2], [360, 780, 1.3], [412, 915, 2]].map(async ([w, h, letra]) => {
      const d = await aparelho(nav, w, h, letra), n = `em ${w} com letra ${letra}`, foto = async (p, t) => { if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/${t}-${w}-${letra}.png` }); }; D.push(d);
      const p = await d.abre("inicio"); await p.evaluate(`poteAba("inicio", true); ${CONTA} S.contaExemplo = false; S.tela = "inicio"; desenhar(true)`); await foto(p, "ini");
      assert.deepEqual(await p.evaluate(`(() => { const L = [...document.querySelectorAll(".trilha li")].map(li => { const g = document.createRange(); g.selectNodeContents(li.querySelector("b")); return g.getBoundingClientRect(); });
        return L.length === 3 ? L.flatMap((a, i) => L.slice(i + 1).filter(b => a.right + 7 > b.left && a.bottom > b.top + 1).map(b => Math.round(b.left - a.right)).concat(a.right > innerWidth - 8 ? ["fora"] : [])) : ["sem os 3 passos"]; })()`), [], `${n}: passos grudados`);
      const q = await d.abre("treino"); await q.evaluate(`poteAba("treino", true); ${CONTA} S.treinos = []; S.tela = "explorar"; S.expK = "academia"; desenhar(true); AC.expAdd({ v: expOps("academia")[0].id }); dlg.close(); S.tela = "explorar"; desenhar(true)`); await foto(q, "selo");
      assert.ok(await q.evaluate(() => { const m = document.querySelector(".mrc.salvo").getBoundingClientRect(), c = document.querySelector(".mrc.salvo").closest(".ts").getBoundingClientRect(); return m.right <= c.right - 5 && m.left >= c.left; }), `${n}: selo fora do cartão`);
      const r = await d.abre("perfil"); await r.evaluate(`poteAba("perfil", true); ${CONTA} S.tela = "perfil"; T.ps = "calorias"; desenhar(true)`); await foto(r, "pref");
      assert.ok(await r.evaluate(() => { const [a, b] = [...document.querySelectorAll(".acbot .btn")].map(x => x.getBoundingClientRect()); return b.top - a.bottom >= 7; }), `${n}: botões colados`);
      await r.evaluate(() => AC.calMetaAbrir()); await foto(r, "meta");
      const s = await d.abre("inicio"); await s.evaluate(() => { poteAba("inicio", true); S.ob = false; S.q = novoQ("ob"); delete S.q.abre; for (let i = 0; i < 12; i++) { S.q.i = i; desenhar(true); if (document.querySelector(".rola")) break; } S.q.peso = "110"; desenhar(true); document.documentElement.classList.remove("rolas-nativas"); document.querySelector("#qpeso").scrollIntoView({ block: "center" }); }); await foto(s, "peso");
      assert.deepEqual(await s.evaluate(() => { const o = [...document.querySelectorAll("#qpeso .ri")].find(x => x.textContent.trim() === "110"), g = document.createRange(); g.selectNodeContents(o); const t = g.getBoundingClientRect(), b = document.querySelector("#qpeso").getBoundingClientRect(); return [t.left >= b.left, t.right <= b.right, o.scrollWidth <= o.clientWidth]; }), [true, true, true], `${n}: 110 kg não cabe`);
    }));
    const [d, ...resto] = D; for (const x of resto) { assert.deepEqual(x.erros, []); await x.fecha(); } return d;
  },
  "terceira volta: rodapé à vista, planos, Calorias, treino e dias travados": async nav => {
    const D = []; await Promise.all([[320, 568, 1], [320, 693, 2], [360, 780, 1.3], [448, 940, 1.3, true], [412, 915, 2, true]].map(async ([w, h, letra, escuro]) => {
      const d = await aparelho(nav, w, h, letra, escuro), n = `em ${w} com letra ${letra}`; D.push(d);
      const foto = async (p, t) => { if (process.env.FOTO) await p.screenshot({ path: `${process.env.FOTO}/${t}-${w}-${letra}.png` }); };
      const cabe = (p, sel) => p.evaluate(sel => { const f = Math.min(16, innerHeight), ruins = [], W = innerWidth; if (document.documentElement.scrollWidth > W) ruins.push("rola de lado");
        for (const e of document.querySelectorAll(sel)) { const w = document.createTreeWalker(e, 4); let t; while ((t = w.nextNode())) { if (!t.data.trim() || t.parentElement.closest("svg,html:not(.enorme) .recom")) continue; const g = document.createRange(); g.selectNodeContents(t); const r = g.getBoundingClientRect(), c = e.getBoundingClientRect(); if (r.left < c.left - 1 || r.right > c.right + 1 || r.right > W) ruins.push(t.data.trim()); if (parseFloat(getComputedStyle(t.parentElement).fontSize) < f * .74) ruins.push("letra pequena: " + t.data.trim()); } }
        return ruins; }, sel);
      const visivel = p => p.evaluate(() => { const b = [...document.querySelectorAll("#tela>.qrod .btn")].map(x => x.getBoundingClientRect()); return b.length > 0 && b.every(r => r.top >= 0 && r.bottom <= innerHeight + 1); });
      const c = await d.abre("inicio"); await c.evaluate(() => { poteAba("inicio", true); S.ob = false; S.q = novoQ("ob"); S.q.abre = 1; desenhar(true); }); await foto(c, "abre"); assert.ok(await visivel(c), `${n}: Começar escondido`);
      await c.evaluate(() => { delete S.q.abre; S.q.i = 0; desenhar(true); }); await foto(c, "obj"); assert.ok(await visivel(c), `${n}: Continuar escondido`);
      await c.evaluate(() => { for (let i = 0; i < 14; i++) { S.q.i = i; desenhar(true); if (document.querySelector(".plseg")) break; } }); await foto(c, "plano"); assert.deepEqual([await c.locator(".plseg button").count(), await cabe(c, ".plseg button")], [3, []], `${n}: planos`);
      const q = await d.abre("calorias"); await q.evaluate(`poteAba("calorias", true); ${CONTA} S.contaExemplo = false; S.cal = { ...S.cal }; S.tela = "calorias"; desenhar(true)`); await foto(q, "cal"); assert.deepEqual([await q.locator(".calvias button").count(), await cabe(q, ".calvias button,.calmacro-lista li")], [5, []], `${n}: Calorias`);
      assert.deepEqual(await q.locator(".calvias button").allTextContents(), ["Foto do prato", "Rótulo nutricional", "Código de barras", "Áudio", "Texto"], `${n}: ordem dos botões`);
      await q.evaluate(() => document.querySelector(".calvias").scrollIntoView({ block: "center" })); await foto(q, "vias");
      const t = await d.abre("treino"); await t.evaluate(`poteAba("treino", true); ${CONTA} S.contaExemplo = false; S.disp = [0, 2, 4]; S.treinos = []; S.tela = "explorar"; S.expK = "academia"; desenhar(true); AC.expAdd({ v: expOps("academia")[0].id })`); await foto(t, "dias");
      assert.deepEqual(await t.evaluate(() => [...document.querySelectorAll("dialog .dias button:disabled")].map(b => getComputedStyle(b).opacity).filter(o => o !== "1")), [], `${n}: dia apagado demais`);
      await t.evaluate(() => { dlg.close(); AC.semOpen({}); }); await foto(t, "sem"); assert.deepEqual(await t.evaluate(() => [document.querySelectorAll(".rdias.trava li").length, document.querySelectorAll(".rdias.trava .ok").length, document.querySelectorAll(".rdias.trava button").length]), [7, 3, 0]); assert.deepEqual(await cabe(t, ".rdias.trava li"), [], `${n}: dias travados`);
      await t.click("[data-a=semSalva]"); await t.waitForFunction(() => document.querySelector("#aviso").textContent === "Nada mudou na sua semana"); await t.evaluate(() => { AC.iniciar(trsDe("academia")[0]); }); await foto(t, "th"); assert.deepEqual(await t.evaluate(() => { const L = [...document.querySelector(".hv .tr.th").children].map(e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); }).filter(r => r.width > 1); return L.slice(1).map((r, i) => r.left - L[i].right).filter(v => v < 1); }), [], `${n}: cabeçalhos do treino grudados`);
      await t.evaluate(() => salvar()); const g = await d.abre("perfil"); await g.evaluate(() => { poteAba("perfil", true); S.novos = []; S.tela = "perfil"; desenhar(true); }); await foto(g, "prog");
      assert.deepEqual(await g.evaluate(() => [document.querySelectorAll('#tela [data-a=progAbre][data-v=comida]').length, document.querySelectorAll("#tela .rsem").length, !!S.wk]), [1, 0, true], `${n}: Perfil da conta nova com treino aberto`);
      const m = await d.abre("amigos"); await m.evaluate(() => { poteAba("amigos", true); S.contaExemplo = false; S.turma = { nome: "Turma da Ana" }; S.tela = "amigos"; desenhar(true); }); await foto(m, "amigos"); assert.deepEqual([await m.locator(".tm-lam").count(), await m.evaluate(() => /Pedro|Júlia|Rafa/.test(document.querySelector("#tela").textContent))], [10, false], `${n}: Amigos`);
    }));
    const [d, ...resto] = D; for (const x of resto) { assert.deepEqual(x.erros, []); await x.fecha(); } return d;
  },
};
(async () => {
  const nav = await playwright.chromium.launch(); let ruins = 0;
  await Promise.all(Object.entries(CASOS).map(async ([nome, f]) => { try { const d = await f(nav); assert.deepEqual(d.erros, []); await d.fecha(); console.log("ok ·", nome); } catch (e) { ruins++; console.error("FALHOU ·", nome, "\n ", e.message.slice(0, 600)); } }));
  await nav.close(); process.exit(ruins ? 1 : 0);
})();
