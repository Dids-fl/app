// O app do Android: a página embutida, com o recado do app escrito nela, em telas estreitas e com letra grande.
// Uso: node android.cjs
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict"), playwright = require("playwright");
const ts = fs.readFileSync(path.join(__dirname, "../app-expo/src/pagina/pagina.ts"), "utf8"), PAGINA = JSON.parse(ts.slice(ts.indexOf('= "') + 2, ts.lastIndexOf(";")));
const ORIGEM = "https://pote.teste/";
const embutida = (aba, letra) => PAGINA.replace("<head>", () => `<head><meta name="pote-nativo" content="${JSON.stringify({ abas: true, aba, ativa: false, galeria: true, roletas: true, sistema: "android", letra, loja: true, dev: false }).replace(/"/g, "&quot;")}">`);
const CONTA = `Object.assign(S, zero(), { ob: true, nome: "Ana", ong: "patas", testeAte: Date.now() + 6e8, vistoTeste: true }); S.q = null;`;

async function aparelho(navegador, w, h, letra) {
  const erros = [], contexto = await navegador.newContext({ viewport: { width: w, height: h }, screen: { width: w, height: h }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  await contexto.addInitScript(() => { window.msgs = []; window.ReactNativeWebView = { postMessage: t => window.msgs.push(JSON.parse(t)) }; });
  const abre = async aba => {
    const p = await contexto.newPage(); p.setDefaultTimeout(8000);
    p.on("pageerror", e => erros.push(String(e))); p.on("console", m => { if (/Content Security Policy|Refused to/i.test(m.text())) erros.push(m.text()); });
    await p.route("**/*", r => r.request().url() === ORIGEM ? r.fulfill({ contentType: "text/html; charset=utf-8", body: embutida(aba, letra) }) : r.abort());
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
    await p.waitForFunction(() => msgs.findLast(m => m.tipo === "roletas")?.roletas.length === 5); await p.waitForTimeout(300);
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
  "Ver impacto abre o Impacto na outra aba": async nav => {
    const d = await aparelho(nav, 384, 832, 1), a = await d.abre("inicio"), b = await d.abre("perfil");
    await a.evaluate(`poteAba("inicio", true); ${CONTA} salvar(); AC.irImpacto()`);
    assert.equal(await a.evaluate(() => msgs.findLast(m => m.tipo === "aba").t), "perfil"); await a.evaluate(() => poteAba("inicio", false));
    await b.evaluate(() => poteAba("perfil", true)); assert.equal(await b.evaluate(() => S.tela + "/" + T.ps), "perfil/impacto"); assert.match(await b.textContent("#tela h1"), /Impacto/);
    // voltar ao Perfil pela barra não repete o pedido
    await b.evaluate(() => { AC.psVolta(); poteAba("perfil", false); poteAba("perfil", true); }); assert.equal(await b.evaluate(() => T.ps), null);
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
    return d;
  },
};
(async () => {
  const nav = await playwright.chromium.launch(); let ruins = 0;
  await Promise.all(Object.entries(CASOS).map(async ([nome, f]) => { try { const d = await f(nav); assert.deepEqual(d.erros, []); await d.fecha(); console.log("ok ·", nome); } catch (e) { ruins++; console.error("FALHOU ·", nome, "\n ", e.message.slice(0, 600)); } }));
  await nav.close(); process.exit(ruins ? 1 : 0);
})();
