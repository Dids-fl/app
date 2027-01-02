/* a versão nativa em miniatura: as regras de verdade, sem celular e sem navegador. node --test testes/motor.test.mjs */
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fazVivo } from "../src/motor/vivo.js";
import { daURL, embrulho, medidaDaFoto } from "../src/motor/navegador.js";

const med = { versao: 0, largura: (f, s) => s.length * f.tam * 0.54, metrica: f => ({ a: Math.round(f.tam * 0.95), d: Math.round(f.tam * 0.24), x: f.tam * 0.52 }) };
const ABAS = ["inicio", "treino", "amigos", "calorias", "perfil"], quadro = () => new Promise(ok => setTimeout(ok, 30));
test.after(() => setImmediate(() => process.exit())); // os relógios do app continuam ligados
function abre(demo = "exemplo", tela = {}) {
  const m = new Map(), recados = [], casa = {
    busca: demo ? "?demo=" + demo : "", guarda: { getItem: k => m.get(k) ?? null, setItem: (k, v) => void m.set(k, String(v)), removeItem: k => void m.delete(k) }, leBanco: async () => null, guardaBanco: async () => {}, recarrega() {},
    tela: { w: 390, h: 760, topo: 47, pe: 34, escuro: true, teclado: 0, calmo: true, contraste: false, dpr: 3, ...tela }, pixel: 3, pedeQuadro: f => setTimeout(f, 0), rola() {}, foca() {}, aoSair() {}, escolhe() {}, sorteio: globalThis.crypto, camera: {},
    globais: { crypto: globalThis.crypto, TextEncoder, TextDecoder, URL, URLSearchParams, Blob, File, Response, FileReader: class {}, fetch: async () => { throw new Error("sem rede"); } },
  };
  const v = fazVivo(casa, med); v.w.ReactNativeWebView = { postMessage: s => recados.push(JSON.parse(s)) }; v.abre({ barra: true, aba: "inicio", letra: 1 }); return { v, m, recados };
}
const anda = (no, f) => { f(no); for (const x of no.f || []) if (x && typeof x === "object") anda(x, f); };

test("as cinco abas saem desenhadas, com números válidos e sem peça repetida", async () => {
  const { v } = abre();
  for (const aba of ABAS) {
    v.w.poteAba?.(aba, true); await quadro(); const c = v.cena(); let pecas = 0, textos = 0; assert.ok(c, aba);
    anda(c, no => {
      pecas++; if (no.t === "tx" || no.t === "txg") textos++;
      for (const k of ["x", "y", "w", "h"]) if (k in no) assert.ok(Number.isFinite(no[k]), `${aba}: ${k} de ${no.t} é ${no[k]}`);
      const ks = (no.f || []).filter(x => x && x.k).map(x => x.k); assert.equal(new Set(ks).size, ks.length, `${aba}: peça repetida em ${no.k}`);
    });
    assert.ok(pecas > 40 && textos > 8, `${aba}: ${pecas} peças, ${textos} textos`);
  }
});
/* os dados de 3 anos usam funções do app: a aba Calorias quebrava no celular e funcionava na página */
test("com os 3 anos de dados fictícios, as cinco abas também abrem", async () => {
  const { v } = abre("anos"); assert.ok(v.w.POTE_SIM, "sem os dados fictícios");
  for (const aba of ABAS) { v.w.poteAba(aba, true); await quadro(); let n = 0; anda(v.cena(), no => { if (no.t === "tx" || no.t === "txg") n++; }); assert.ok(n > 8, `${aba}: ${n} textos`); }
  v.w.poteAba("calorias", true); assert.match(v.doc.querySelector("#tela").textContent, /kcal hoje/);
});
/* no iPhone a sombra é pintada por cima do conteúdo: contorno sem borrão tem de virar moldura, atrás de tudo */
test("o contorno do plano recomendado fica atrás da etiqueta", async () => {
  const { v } = abre("", { escuro: false }); const r = v.r; r.S().ob = false; r.S().q = r.novoQ("ob"); r.S().q.i = r.passos().indexOf("planos"); r.S().q.abre = 0; r.desenhar(true); v.pinta(); let b = null;
  anda(v.cena(), no => { if (no.ac?.papel && /recomendado/.test(no.ac.nome || "")) b = no; }); assert.ok(b, "não achei o botão do Pro"); assert.equal(b.s.boxShadow, undefined); assert.match(b.f[0].k, /^an/); assert.match(b.f[1].k, /^an/);
});
/* no iPhone, o brilho ao tocar pinta um retângulo em botão sem fundo: só quem tem cor cheia pode usar */
test("tocar num botão sem fundo não pinta um bloco", async () => {
  const { v } = abre(); v.pinta(); let botoes = 0, brilhos = 0;
  for (const b of v.doc.querySelectorAll("#tela button")) { v.doc.apertados = new Set([b]); v.doc.mudou(b, "toque"); v.pinta(); botoes++; anda(v.cena(), no => { if (no.s?.filter) { brilhos++; assert.match(String(no.s.backgroundColor), /^(#[0-9a-f]{6}|rgb\()/i, b.className + " " + b.textContent); } }); }
  assert.ok(botoes > 5 && brilhos > 0);
});
test("nada passa da largura da tela, no claro, no estreito e com letra grande", async () => {
  for (const [w, letra] of [[390, 1], [320, 1], [360, 1.5]]) {
    const { v } = abre("exemplo", { w, escuro: false }); v.w.poteLetra?.(letra);
    for (const aba of ABAS) { v.w.poteAba?.(aba, true); await quadro(); const c = v.cena(); assert.equal(c.w, w, aba); anda(c, no => { if (no.t === "rol" && no.ry && !no.rx) assert.ok(no.cw <= w + 1, `${aba} em ${w}: ${no.cw}`); }); }
  }
});
/* o motor só refaz o que mudou. Depois de cada toque ao acaso, o resultado tem de ser o mesmo de calcular a tela inteira de novo */
test("refazer só o que mudou dá a mesma tela que refazer tudo", async () => {
  const limpa = no => JSON.stringify(no, (k, x) => ["mesa", "pronta", "u", "an", "toca"].includes(k) ? undefined : x);
  for (const demo of ["exemplo", ""]) {
    const { v } = abre(demo, { calmo: false }); await quadro(); let s = 7; const sorte = n => Math.floor((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x80000000 * n), antes = [];
    const confere = onde => { v.pinta(); const a = limpa(v.cena()); assert.ok(a === limpa(v.doZero()), `${onde}, depois de ${antes.slice(-3).join(" > ")}`); };
    for (let i = 0; i < 15; i++) {
      if (demo && i % 3 === 0) { v.doc.querySelector("dialog[open]")?.close(); v.w.poteAba(ABAS[i / 3], true); antes.push(ABAS[i / 3]); confere("aba"); }
      const l = (v.doc.querySelector("dialog[open]") || v.doc.querySelector("#app")).querySelectorAll("button,summary,input").filter(e => e._cx2 && !/^(reiniciar|contaNova)/.test(e.at["data-a"] || "")); if (!l.length) continue;
      const e = l[sorte(l.length)], q = v.doc.lugar(e); antes.push(e.at["data-a"] || e.localName); v.toque.inicio(q.x + q.width / 2, q.y + q.height / 2); confere("dedo na tela"); v.toque.cancela(); e.click(); confere("toque"); await new Promise(ok => setTimeout(ok, 4)); confere("quadro seguinte");
    }
    for (const e of v.doc.querySelectorAll("*")) if (e._cx2) for (let p = e; p; p = p.parentNode) assert.notEqual(p._cs?.display, "none", "escondido, mas com lugar na tela: " + e.localName + "." + e.at.class);
  }
});
test("conta nova começa na abertura, sem dados de exemplo e sem barra", async () => {
  const { v, recados } = abre(""); await quadro(); assert.ok(v.cena()); assert.ok(!recados.some(r => r.tipo === "barra" && r.vis)); assert.match(v.w.document.body.textContent, /Começar/);
});
/* ao trocar de aba, a tela da anterior não pode aparecer na nova: cada desenho diz de que aba é, mesmo quando as letras demoram a ser medidas */
test("cada desenho sabe de que aba é, também em trocas rápidas e com letras por medir", async () => {
  const { v } = abre("anos"); v.pinta(); assert.equal(v.dona(), "inicio"); const antes = v.cena();
  let falta = true; med.faltam = () => falta; med.mede = () => { falta = false; };
  try {
    v.w.poteAba("amigos", true); v.pinta(); assert.equal(v.dona(), "inicio"); assert.equal(v.cena(), antes);
    await new Promise(ok => setTimeout(ok, 400)); assert.equal(v.dona(), "amigos", "a medida não chegou e a aba ficou presa");
  } finally { delete med.faltam; delete med.mede; }
  for (const aba of ["treino", "perfil", "calorias", "treino", "inicio"]) v.w.poteAba(aba, true);
  await quadro(); v.pinta(); assert.equal(v.dona(), "inicio"); assert.equal(v.r.S().tela, "inicio");
});
/* as outras abas são montadas fora da vista logo depois que a primeira abre */
const todas = (no, l = []) => { anda(no, x => l.push(x)); return l; };
test("preparar as outras abas não mexe na tela, nos dados nem nos recados", async () => {
  for (const demo of ["anos", "exemplo"]) {
    const { v, m, recados } = abre(demo); v.w.poteAba("inicio", true); await quadro(); await quadro(); v.pinta(); const S = JSON.stringify(v.r.S()), T = Object.keys(v.r.T).join(), guardado = JSON.stringify([...m]), html = v.doc.querySelector("#app").innerHTML, n = recados.length, antes = new Set(todas(v.cena()));
    for (const aba of ["treino", "calorias", "amigos", "perfil"]) { assert.equal(v.ensaia(aba), true, aba); assert.ok(todas(v.pronta(aba)).length > 40, aba); assert.equal(v.dona(), "inicio"); assert.equal(v.doc.querySelectorAll("#tela").length, 1); }
    assert.equal(JSON.stringify(v.r.S()), S); assert.equal(Object.keys(v.r.T).join(), T); assert.equal(JSON.stringify([...m]), guardado); assert.equal(v.doc.querySelector("#app").innerHTML, html); assert.equal(recados.length, n);
    const novas = todas(v.cena()).filter(x => !antes.has(x)).length; assert.ok(novas < 12, `${novas} peças do Início refeitas`);
    for (const aba of ["amigos", "perfil", "calorias", "treino"]) { const p = new Set(todas(v.pronta(aba))); v.w.poteAba(aba, true); v.pinta(); const l = todas(v.cena()), nova = l.filter(x => !p.has(x)).length; assert.ok(nova < l.length / 3, `${aba}: ${nova} de ${l.length} refeitas ao entrar`); }
  }
});
/* no iPhone, cada forma com "opacity" abre uma camada do tamanho do desenho: centenas delas travavam a entrada em Amigos */
const FORMA = /^(path|circle|ellipse|line|rect|polyline|polygon)$/, sem = (k, v) => k === "mesa" || k === "pronta" || k === "u" || k === "toca" ? undefined : v;
test("as cenas dos Amigos não abrem camada por forma e, na volta à aba, são reaproveitadas iguais", async () => {
  const { v } = abre("anos"), entra = async aba => { v.w.poteAba(aba, true); v.pinta(); await quadro(); await quadro(); v.pinta(); };
  for (let i = 0; i < 10; i++) {
    await entra("inicio"); v.r.T.tmI = i; await entra("amigos"); const cena = () => v.doc.querySelectorAll("#tela .tm-k svg")[0], um = cena(), antes = JSON.stringify(v.cena(), sem), l = todas(v.cena());
    const camadas = l.filter(x => FORMA.test(x.t) && !x.vivo && x.p?.opacity < 1 && !/^url/.test(x.p.fill)).length; assert.equal(camadas, 0, `disputa ${i}: ${camadas} camadas`); assert.ok(l.some(x => x.p?.fillOpacity < 1));
    await entra("inicio"); await entra("amigos"); assert.equal(cena(), um, "a cena foi lida de novo"); assert.equal(JSON.stringify(v.cena(), sem), antes); v.doc.parados.clear(); await entra("inicio"); await entra("amigos"); assert.notEqual(cena(), um); assert.equal(JSON.stringify(v.cena(), sem), antes, "reaproveitada ficou diferente da nova");
  }
  await entra("inicio"); await entra("amigos"); v.w.mudaTela({ escuro: false }); v.pinta(); const claro = JSON.stringify(v.cena(), sem); v.doZero(); assert.equal(JSON.stringify(v.cena(), sem), claro);
});
test("as cenas dos Amigos vão marcadas para virar foto, e só elas", async () => {
  const { v } = abre("anos"); for (const aba of ABAS) { v.w.poteAba(aba, true); v.pinta(); await quadro(); const n = todas(v.cena()).filter(x => x.t === "svg" && x.parado).length; assert.equal(n, aba === "amigos" ? 2 : 0, aba); }
});
test("as abas se preparam sozinhas, e o dedo na tela passa na frente", async () => {
  const { v } = abre("exemplo"), dorme = ms => new Promise(ok => setTimeout(ok, ms)), prontas = () => ABAS.filter(a => v.pronta(a)); v.w.poteAba("inicio", true); v.pinta(); await quadro();
  const dedo = setInterval(() => { v.toque.inicio(5, 5); v.toque.cancela(); }, 100); v.prepara(ABAS); await dorme(1300); clearInterval(dedo); assert.deepEqual(prontas(), [], "preparou com o dedo na tela");
  for (let i = 0; i < 60 && prontas().length < 4; i++) await dorme(200); assert.deepEqual(prontas(), ["treino", "amigos", "calorias", "perfil"]); assert.equal(v.r.S().tela, "inicio");
});
test("no cadastro, com treino aberto ou com janela na frente, nada é preparado", () => {
  const c = abre("").v; c.w.poteAba("inicio", true); c.pinta(); assert.equal(c.ensaia("treino"), false);
  const { v } = abre("exemplo"); v.w.poteAba("inicio", true); v.pinta(); v.doc.querySelector("dialog").showModal(); v.pinta(); assert.equal(v.ensaia("treino"), false); v.doc.querySelector("dialog").close(); v.pinta(); assert.equal(v.ensaia("treino"), true);
});
test("arquivos e fotos vão e voltam inteiros", async () => {
  const b = new Uint8Array(1000).map((_, i) => i * 7 & 255), f = daURL("data:image/jpeg;base64," + embrulho.b64(b), "a.jpg");
  const volta = embrulho.abre(JSON.parse(JSON.stringify(await embrulho.fecha({ l: [{ id: "x", foto: f }], n: 3, nada: null })))); assert.equal(volta.n, 3); assert.equal(volta.nada, null); assert.equal(volta.l[0].foto.type, "image/jpeg"); assert.deepEqual([...volta.l[0].foto._by], [...b]);
  for (const t of ["", "a", "ab", "abc", "ação 🐷"]) assert.equal(new TextDecoder().decode(embrulho.deB64(embrulho.b64(new TextEncoder().encode(t)))), t);
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAIAAAADCAYAAAC56t6BAAAAC0lEQVR42mNgwAUAABsAAWRlqb4AAAAASUVORK5CYII=", "base64"); assert.deepEqual(medidaDaFoto(png), [2, 3]);
});
test("o que vai no app está em dia com o protótipo", () => { execFileSync(process.execPath, ["gera-nucleo.mjs", "--confere"], { cwd: new URL("..", import.meta.url), stdio: "pipe" }); });
