"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const arquivo = nome => fs.readFileSync(path.join(__dirname, nome), "utf8");
const html = arquivo("index.html").replaceAll("\r\n", "\n");
/* os mesmos arquivos da página, na mesma ordem e separados, como no navegador */
const nomes = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]), partes = nomes.filter(n => n.startsWith("js/") && n !== "js/carga.js");
const dependencias = ["exercicios.js", "exercicios-textos.js", "equipamentos.js", "exercicios-variacoes.js", "exercicios-modalidades.js", "minha-academia.js"].map(nome => new vm.Script(arquivo(nome), { filename: nome }));
const carregadores = [arquivo("js/carga.js").match(/\nif \(.*document\.write\(.*/)[0]];
const fonte = partes.map(arquivo).join("\n"), css = arquivo("estilo.css");
const app = partes.map(nome => {
  let codigo = arquivo(nome).replaceAll("\r\n", "\n");
  if (nome === "js/inicio.js") {
    const inicio = codigo.lastIndexOf('if (!S.ob && !S.q) S.q = novoQ("ob");');
    if (inicio < 0) throw new Error("A inicialização do protótipo mudou. Revise o carregador dos testes.");
    codigo = codigo.slice(0, inicio);
  }
  return new vm.Script(codigo, { filename: nome });
});

function elemento() {
  let texto = "", markup = "";
  return {
    hidden: true, open: false, scrollTop: 0, dataset: {}, style: {},
    atributos: new Map(),
    classList: { add() {}, remove() {}, toggle() {} },
    removeAttribute(k) { this.atributos.delete(k); }, setAttribute(k, v) { this.atributos.set(k, v); },
    getAttribute(k) { return this.atributos.get(k) ?? null; },
    getBoundingClientRect() { return { width: 390, height: 812, top: 0, right: 390, bottom: 812, left: 0 }; },
    focus() {}, select() {}, scrollIntoView() {}, addEventListener() {},
    showModal() { this.open = true; },
    close() { this.open = false; },
    get innerHTML() { return markup; },
    set innerHTML(s) { markup = String(s); texto = markup.replace(/<[^>]*>/g, " "); },
    get textContent() { return texto; },
    set textContent(s) { texto = String(s); markup = texto; },
  };
}

function aparelho() {
  const armazenamento = new Map();
  const banco = { inv: new Map(), rascunho: new Map() };
  return { armazenamento, banco, agora: Date.UTC(2026, 10, 14, 17) };
}

function abrirApp(dispositivo = aparelho(), consulta = "") {
  const elementos = new Map(), listas = new Map(), eventos = new Map(), timers = new Map();
  let timer = 0;
  const no = seletor => {
    if (!elementos.has(seletor)) {
      const el = elemento();
      el.querySelector = no;
      el.querySelectorAll = s => listas.get(s) || [];
      elementos.set(seletor, el);
    }
    return elementos.get(seletor);
  };
  const document = {
    body: no("body"), documentElement: no("html"),
    querySelector: no, querySelectorAll: s => listas.get(s) || [],
    addEventListener: (nome, fn) => { eventos.set(nome, fn); },
  };
  const dataLocal = {
    getItem: k => dispositivo.armazenamento.get(k) ?? null,
    setItem: (k, v) => dispositivo.armazenamento.set(k, String(v)),
    removeItem: k => dispositivo.armazenamento.delete(k),
  };
  // IndexedDB em memória, compartilhado apenas ao recarregar a mesma sessão de teste.
  const db = {
    transaction(store) {
      const map = dispositivo.banco[store], tx = {};
      tx.objectStore = () => ({
        get: id => ({ result: structuredClone(map.get(id)) }),
        put: item => { map.set(item.id, structuredClone(item)); return { result: item.id }; },
        delete: id => { map.delete(id); },
        getAll: () => ({ result: structuredClone([...map.values()]) }),
      });
      queueMicrotask(() => tx.oncomplete());
      return tx;
    },
  };
  const context = vm.createContext({
    document, localStorage: dataLocal, URLSearchParams, URL, Blob, performance, console,
    location: { search: consulta, pathname: "/index.html", hostname: dispositivo.fetch ? "127.0.0.1" : "" }, navigator: dispositivo.navigator || {},
    crypto, TextEncoder, TextDecoder, btoa, atob, AbortSignal, Response, CompressionStream, DecompressionStream, fetch: dispositivo.fetch,
    Date: class extends Date {
      constructor(...args) { super(...(args.length ? args : [dispositivo.agora])); }
      static now() { return dispositivo.agora; }
    },
    setTimeout(fn, delay = 0) { timers.set(++timer, { fn, quando: dispositivo.agora + delay }); return timer; },
    clearTimeout: id => timers.delete(id), setInterval() {}, clearInterval() {}, requestAnimationFrame() {}, cancelAnimationFrame() {},
    matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {},
    __db: db,
  });
  context.window = context.self = context.top = context;
  for (const dependencia of dependencias) dependencia.runInContext(context);
  /* a página pede os dados simulados com document.write; aqui o arquivo entra do mesmo jeito */
  if (dispositivo.nativo) context.poteNativo = dispositivo.nativo;
  document.write = tag => { const nome = /src="([^"]+)"/.exec(tag)[1]; new vm.Script(arquivo(nome), { filename: nome }).runInContext(context); };
  for (const s of carregadores) vm.runInContext(s, context);
  for (const parte of app) parte.runInContext(context);
  const rodar = codigo => vm.runInContext(codigo, context, { timeout: 6000 });
  rodar('if (!S.ob && !S.q) S.q = novoQ("ob"); ACAD.db = __db; ACAD.ready = true; desenhar(true)');
  /* sem um GPS de teste, a distância sai do relógio (como na conta de exemplo), para os testes das regras de meta e pote */
  if (!dispositivo.navigator) rodar('{ const ini = AC.runIni; AC.runIni = t => { ini(t); delete S.run.gps; }; }');
  function clicar(acao, dados = {}) {
    const el = { dataset: { a: acao, ...dados }, disabled: false, closest: () => null };
    return eventos.get("click")({ target: { closest: () => el } });
  }
  function preencher(campo, valor) {
    eventos.get("input")({ target: { dataset: campo, value: String(valor) } });
  }
  function campoSerie(c, valor, x = 0, i = 0) {
    const el = { ...elemento(), dataset: { f: "pser", x: String(x), i: String(i), c }, value: String(valor) };
    preencher(el.dataset, valor);
    listas.set('[data-f="pser"]', [el]);
  }
  function avancar(ms) {
    dispositivo.agora += ms;
    // Um relógio controlado acelera gravação, repouso, avisos e expiração do teste grátis.
    for (const [id, evento] of timers) {
      if (evento.quando <= dispositivo.agora) { timers.delete(id); evento.fn(); }
    }
  }
  return { rodar, clicar, preencher, campoSerie, avancar, no, listas, recarregar: (busca = consulta) => abrirApp(dispositivo, busca) };
}

module.exports = { abrirApp, aparelho, html, css, fonte };
