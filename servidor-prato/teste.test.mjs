// Testes do servidor da foto do prato, sem Cloudflare: o modelo e o KV são simulados.
// Rodar com: node --test teste.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import srv, { lerItens, diaBrasil, LIMITE } from "./src/index.js";

const ORIGEM = "https://dids-fl.github.io";
const IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD";
function amb(resposta = { comida: true, itens: [{ nome: "arroz branco", gramas: 150, kcal: 190, carb: 42, prot: 4, gord: 0 }] }, falha) {
  const kv = new Map(), chamadas = [];
  return {
    kv, chamadas,
    env: {
      ORIGENS: `${ORIGEM},http://127.0.0.1:8766`, TOTAL_DIA: "350",
      LIMITES: { get: async k => kv.has(k) ? kv.get(k) : null, put: async (k, v) => { kv.set(k, v); } },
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
  assert.equal(a.kv.size, 0);
  const c = amb(undefined, "AiError: 3036: You have used up your daily free allocation");
  assert.equal((await srv.fetch(pedido({ img: IMG, plano: "basico", aparelho: "aparelho-f12345" }), c.env)).status, 503);
});

test("teto do dia para todos os aparelhos", async () => {
  const a = amb();
  a.kv.set(`${diaBrasil()}:total`, "350");
  const r = await srv.fetch(pedido({ img: IMG, plano: "pro", aparelho: "aparelho-t12345" }), a.env);
  assert.equal(r.status, 503);
  assert.equal(a.chamadas.length, 0);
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
