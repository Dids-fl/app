// Testes do servidor da foto do prato, sem Cloudflare: o modelo é simulado e o banco é o SQLite do Node.
// Rodar com: node --test teste.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import srv, { lerItens, lerRotulo, diaBrasil, LIMITE } from "./src/index.js";

const ORIGEM = "https://dids-fl.github.io";
const IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD";
function amb(resposta = { comida: true, itens: [{ nome: "arroz branco", gramas: 150, kcal: 190, carb: 42, prot: 4, gord: 0 }] }, falha) {
  const db = new DatabaseSync(":memory:"), chamadas = []; db.exec(readFileSync(new URL("./esquema.sql", import.meta.url), "utf8"));
  return {
    chamadas, usos: chave => db.prepare("SELECT n FROM usos WHERE chave = ?").get(chave)?.n ?? 0, poe: (chave, dia, n) => db.prepare("INSERT INTO usos VALUES (?, ?, ?)").run(chave, dia, n),
    env: {
      ORIGENS: `${ORIGEM},http://127.0.0.1:8766`, TOTAL_DIA: "350", PLANO_DO_APP: "sim",
      DB: { prepare: sql => ({ bind: (...v) => ({ first: async () => db.prepare(sql).get(...v) ?? null, run: async () => db.prepare(sql).run(...v) }) }) },
      AI: { run: async (m, p) => { chamadas.push([m, p]); if (falha) throw new Error(falha); return { choices: [{ message: { content: JSON.stringify(resposta) } }] }; } }
    }
  };
}
const pedido = (corpo, origem = ORIGEM, metodo = "POST") => new Request("https://pote-prato.exemplo.workers.dev/", {
  method: metodo, headers: { "Content-Type": "application/json", Origin: origem }, body: metodo === "POST" ? JSON.stringify(corpo) : undefined
});

test("devolve os alimentos e desconta a foto do dia", async () => {
  const a = amb();
  const r = await srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "aparelho-123456" }), a.env);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("Access-Control-Allow-Origin"), ORIGEM);
  const o = await r.json();
  assert.deepEqual(o, { comida: true, itens: [{ nome: "arroz branco", gramas: 150, kcal: 190, carb: 42, prot: 4, gord: 0 }], limite: 3, restantes: 2 });
  const [modelo, p] = a.chamadas[0];
  assert.equal(modelo, "@cf/google/gemma-4-26b-a4b-it");
  assert.equal(p.chat_template_kwargs.enable_thinking, false);
  assert.deepEqual(p.messages[1].content[1], { type: "image_url", image_url: { url: IMG } });
});

test("Básico: 1 foto por dia; Pro e Solidário: 3", async () => {
  assert.deepEqual(LIMITE, { basico: 1, pro: 3, solidario: 3 });
  const a = amb();
  assert.equal((await srv.fetch(pedido({ img: IMG, plano: "basico", aparelho: "aparelho-b" + "1".repeat(8) }), a.env)).status, 200);
  const r = await srv.fetch(pedido({ img: IMG, plano: "basico", aparelho: "aparelho-b" + "1".repeat(8) }), a.env);
  assert.equal(r.status, 429);
  assert.equal((await r.json()).erro, "limite");
  const s = amb();
  for (let i = 0; i < 3; i++) assert.equal((await srv.fetch(pedido({ img: IMG, plano: "solidario", aparelho: "aparelho-s12345" }), s.env)).status, 200);
  assert.equal((await srv.fetch(pedido({ img: IMG, plano: "solidario", aparelho: "aparelho-s12345" }), s.env)).status, 429);
  // plano desconhecido vale como Básico
  const d = amb();
  const o = await (await srv.fetch(pedido({ img: IMG, plano: "ouro", aparelho: "aparelho-d12345" }), d.env)).json();
  assert.equal(o.limite, 1);
});

test("falha do modelo não gasta a foto do dia", async () => {
  const a = amb(undefined, "erro qualquer");
  const r = await srv.fetch(pedido({ img: IMG, plano: "basico", aparelho: "aparelho-f12345" }), a.env);
  assert.equal(r.status, 502);
  assert.equal(a.usos(`${diaBrasil()}:aparelho-f12345`), 0); assert.equal(a.usos(`${diaBrasil()}:total`), 0);
  const c = amb(undefined, "AiError: 3036: You have used up your daily free allocation");
  assert.equal((await srv.fetch(pedido({ img: IMG, plano: "basico", aparelho: "aparelho-f12345" }), c.env)).status, 503);
});

test("teto do dia para todos os aparelhos", async () => {
  const a = amb();
  a.poe(`${diaBrasil()}:total`, diaBrasil(), 350);
  const r = await srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "aparelho-t12345" }), a.env);
  assert.equal(r.status, 503);
  assert.equal(a.chamadas.length, 0);
  assert.equal(a.usos(`${diaBrasil()}:aparelho-t12345`), 0, "a vaga do aparelho volta");
});

test("envios ao mesmo tempo não passam do limite", async () => {
  const a = amb(), r = await Promise.all(Array.from({ length: 8 }, () => srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "aparelho-j12345" }), a.env)));
  assert.equal(r.filter(x => x.status === 200).length, 3);
  assert.equal(a.chamadas.length, 3, "a IA só roda para quem tem vaga");
});

test("sem PLANO_DO_APP, dizer que é Pro não dá mais fotos", async () => {
  const a = amb(); delete a.env.PLANO_DO_APP;
  const manda = () => srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "aparelho-m12345" }), a.env);
  assert.equal((await (await manda()).json()).limite, 1);
  assert.equal((await manda()).status, 429);
});

test("a contagem dos dias anteriores sai do banco", async () => {
  const a = amb(); a.poe("2020-01-01:total", "2020-01-01", 9);
  await srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "aparelho-v12345" }), a.env);
  assert.equal(a.usos("2020-01-01:total"), 0);
});

test("recusa origem estranha, corpo inválido e outros métodos", async () => {
  const a = amb();
  assert.equal((await srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "aparelho-o12345" }, "https://outro.site"), a.env)).status, 403);
  assert.equal((await srv.fetch(pedido({ img: "http://x/y.jpg", plano: "pro", aparelho: "aparelho-o12345" }), a.env)).status, 400);
  assert.equal((await srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "x" }), a.env)).status, 400);
  assert.equal((await srv.fetch(pedido(null, ORIGEM, "GET"), a.env)).status, 405);
  const op = await srv.fetch(pedido(null, ORIGEM, "OPTIONS"), a.env);
  assert.equal(op.status, 204);
  assert.equal(a.chamadas.length, 0);
});

test("lê o JSON do modelo mesmo com cercas e números estranhos", () => {
  const r = lerItens('```json\n{"comida": true, "itens": [{"nome": " feijão ", "gramas": "100.4", "kcal": 76, "carb": "13.6", "prot": -2}, {"nome": "", "gramas": 10, "kcal": 1}, {"nome": "água", "gramas": 0, "kcal": 0}]}\n```');
  assert.deepEqual(r, { comida: true, itens: [{ nome: "feijão", gramas: 100, kcal: 76, carb: 14, prot: 0, gord: 0 }] });
  assert.deepEqual(lerItens('{"comida": false, "itens": []}'), { comida: false, itens: [] });
  assert.throws(() => lerItens("não sei"));
});

test("o dia vira à meia-noite de Brasília", () => {
  assert.equal(diaBrasil(new Date("2026-12-17T02:30:00Z")), "2026-12-16");
  assert.equal(diaBrasil(new Date("2026-12-17T03:30:00Z")), "2026-12-17");
});

test("consulta por GTIN usa a identidade exata e normaliza o rótulo por 100 mL", async ({ mock }) => {
  const requisicao = mock.method(globalThis, "fetch", async (url, opts) => {
    assert.equal(url.hostname, "world.openfoodfacts.org");
    assert.equal(url.pathname, "/api/v3/product/3017620422003");
    assert.match(opts.headers["User-Agent"], /^Pote\//);
    return Response.json({ product: { code: "3017620422003", product_name_pt: "Bebida", brands: "Marca", quantity: "500 ml",
      product_quantity_unit: "ml", nutriments: { "energy-kcal_100g": 40, carbohydrates_100g: 10, proteins_100g: 0 } } });
  });
  const url = "https://pote-prato.exemplo.workers.dev/alimento?codigo=";
  const options = { headers: { Origin: ORIGEM } };
  const env = { ORIGENS: ORIGEM };
  assert.equal((await srv.fetch(new Request(url + "3017620422004", options), env)).status, 400);
  assert.equal(requisicao.mock.callCount(), 0);
  const resp = await srv.fetch(new Request(url + "3017620422003", options), env);
  assert.equal(resp.status, 200);
  assert.deepEqual(await resp.json(), { produto: { codigo: "3017620422003", nome: "Bebida", marca: "Marca", embalagem: "500 ml",
    unidade: "mL", kcal: 40, carb: 10, prot: 0, gord: null } });
  requisicao.mock.mockImplementation(async () => Response.json({product: {code:"12345678", product_name:"Outro"}}));
  assert.equal((await srv.fetch(new Request(url + "3017620422003", options), env)).status, 404);
});

const pedidoRotulo = corpo => new Request("https://pote-prato.exemplo.workers.dev/rotulo", {
  method: "POST", headers: { "Content-Type": "application/json", Origin: ORIGEM }, body: JSON.stringify(corpo)
});
test("rótulo: lê a coluna da porção, e gasta o mesmo limite diário da foto do prato", async () => {
  const a = amb({ rotulo: true, nome: "Biscoito integral", porcao: 30, unidade: "g", kcal: 128, carb: 20.4, prot: 2.6, gord: 4.1 });
  const r = await srv.fetch(pedidoRotulo({ img: IMG, aparelho: "aparelho-r12345" }), a.env);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { rotulo: true, nome: "Biscoito integral", porcao: 30, unidade: "g", kcal: 128, carb: 20.4, prot: 2.6, gord: 4.1, limite: 1, restantes: 0 });
  const [, p] = a.chamadas[0];
  assert.equal(p.response_format.json_schema.name, "rotulo");
  assert.match(p.messages[0].content, /coluna da PORÇÃO/);
  const dia = diaBrasil();
  assert.equal(a.usos(`${dia}:aparelho-r12345`), 1, "o rótulo conta junto com o prato");
  assert.equal(a.usos(`${dia}:total`), 1);
  // no Básico, o rótulo usou a vez do dia: nem outro rótulo nem um prato passam
  assert.equal((await srv.fetch(pedidoRotulo({ img: IMG, aparelho: "aparelho-r12345" }), a.env)).status, 429);
  assert.equal((await srv.fetch(pedido({ img: IMG, plano: "basico", aparelho: "aparelho-r12345" }), a.env)).status, 429);
  assert.equal(a.chamadas.length, 1, "sem vaga, o modelo não é chamado");
  // no Pro, 2 pratos e 1 rótulo somam as 3 vezes; o quarto pedido, de qualquer tipo, é recusado
  const s = amb(), c = { img: IMG, plano: "pro", aparelho: "aparelho-r99999" };
  const resta = [];
  for (const p of [pedido, pedidoRotulo, pedido]) { const x = await srv.fetch(p(c), s.env); resta.push(x.status, (await x.json()).restantes); }
  assert.deepEqual(resta, [200, 2, 200, 1, 200, 0]);
  assert.equal((await srv.fetch(pedidoRotulo(c), s.env)).status, 429); assert.equal((await srv.fetch(pedido(c), s.env)).status, 429);
});
test("rótulo: falha do modelo devolve a vez do dia", async () => {
  const a = amb(undefined, "erro qualquer");
  assert.equal((await srv.fetch(pedidoRotulo({ img: IMG, aparelho: "aparelho-r54321" }), a.env)).status, 502);
  assert.equal(a.usos(`${diaBrasil()}:aparelho-r54321`), 0);
});
test("rótulo: sem tabela legível ou com valores absurdos, devolve rotulo=false", () => {
  assert.deepEqual(lerRotulo('{"rotulo": false, "porcao": 0, "unidade": "g", "kcal": 0, "carb": 0, "prot": 0, "gord": 0}'), { rotulo: false });
  assert.deepEqual(lerRotulo('```json\n{"rotulo": true, "porcao": 200, "unidade": "ml", "kcal": 9999, "carb": 1, "prot": 1, "gord": 1}\n```'), { rotulo: false });
  assert.deepEqual(lerRotulo('{"rotulo": true, "porcao": "200", "unidade": "ml", "kcal": "88", "carb": "9,6", "prot": 6, "gord": 3.1}'),
    { rotulo: true, nome: "", porcao: 200, unidade: "mL", kcal: 88, carb: 9.6, prot: 6, gord: 3.1 });
});

test("/up diz que está de pé, sem origem e sem segredo", async () => {
  const r = await srv.fetch(new Request("https://pote.teste/up"), {});
  assert.equal(r.status, 200); assert.equal(await r.text(), "ok");
});
