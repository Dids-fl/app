/* Minha Academia: motor de reconhecimento, trazido sem mudanças de lógica de prototipo-treino-doacao/index.html.
   Usa do script principal: T.ac (estado da tela), render(), toast(), norm() e $(). */
/* MINHA ACADEMIA · inventário de equipamentos por foto
   Tudo no aparelho: IndexedDB "pote-academia" (fotos como Blob), CLIP (transformers.js) e OCR (Tesseract.js)
   ========================================================= */
const EQ = window.POTE_EQ || { lista: [], porId: {} };
/* visão em fp16 (~23 MB): a versão int8 (q8) do MobileCLIP erra tudo em fotos reais (0/12 no teste); fp16 = fp32 em acerto.
   Os textos do catálogo vêm pré-calculados (modelo de texto fp32, conjunto de prompts) em equipamentos-emb.js. */
const CLIP_ID = "Xenova/mobileclip_s0", CLIP_MB = 23, VIS_DTYPE = "fp16";
const TF_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.1";
const TESS_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
/* Receita da rodada 3 (pote-ml/saida/rodada3/especificacao_app.md): toque → SlimSAM → máscara de MAIOR ÁREA →
   recorte quadrado na caixa da máscara (fundo da foto mantido) → zero-shot (2 vistas) + EfficientNet-Lite0, α = 0,25.
   imagem que vai aos classificadores:
   modo: "original" = foto inteira; "recorte" = quadrado na caixa de todos os pixels da máscara, lado = maior lado × (1 + 2·margem),
         centrado e deslocado para caber na foto; o que passar da foto vira `fundo`; "mascara" = idem, pintando de `fundo` o que
         está fora da máscara (piora tudo na rodada 3; fica só para teste)
   vistas: o que o CLIP vê (média L2 dos embeddings). "entrada_central" = a entrada com o recorte central do processador;
         "entrada_quadrada" = a entrada inteira num quadrado cinza (JPEG 0,9). Sem máscara, a entrada é a foto inteira.
   formato: "png" (sem perda: os classificadores veem os mesmos pixels do Python) ou "jpeg" */
const CFG_ENTRADA = { modo: "recorte", margem: 0.12, fundo: [128, 128, 128], formato: "png",
  vistas: ["entrada_central", "entrada_quadrada"] };
/* recorte por toque: SlimSAM (encoder 1× por foto, decoder a cada toque) */
/* fp16 (~21 MB): máscara 99,8% igual à fp32 (~40 MB) no teste, tempo parecido; q8 (~14 MB) desvia ~7% da fp32 (não use) */
const SAM_ID = "Xenova/slimsam-77-uniform", SAM_DTYPE = "fp16";
/* escolha: qual das 3 máscaras do SAM: "maior" (maior área; a receita da rodada 3) ou "iou" (maior iou_score: com 1 toque
   costuma ser uma peça, e derruba o acerto). webgpu: usa a GPU no encoder quando houver (senão WASM);
   limiteGPU: ms sem resposta antes de cair para o WASM */
const CFG_SAM = { escolha: "maior", webgpu: true, limiteGPU: 30000 };
/* classificador treinado (EfficientNet-Lite0 R3, fp16 6,6 MB) misturado ao zero-shot: p = alfa·p_ft + (1−alfa)·p_zs.
   Pré-processamento do classes.json: menor lado → 256 (bilinear como o PIL), recorte central 224, /255, média/desvio ImageNet, NCHW. */
const CFG_FT = { usar: true, alfa: 0.25, modelo: "modelos/efficientnet_lite0_r3_fp16.onnx", classes: "modelos/classes.json",
  /* mesma versão do onnxruntime-web que o transformers.js 3.7.1 usa: o WASM (21,6 MB) vem do dist do transformers, já em cache */
  ort: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0-dev.20250409-89f8206ba4/dist/ort.webgpu.min.mjs",
  ortWasm: "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.1/dist/", webgpu: true, limiteGPU: 20000 };
/* cabeça CLIP (cabeca_clip.js → window.POTE_CABECA): desligada; na rodada 3 ficou abaixo da EfficientNet (58% contra 64%) */
const CFG_CABECA = { usar: false, alfa: null };
const ACAD = { list: [], db: null, mem: false, ready: false, urls: new Map(), stats: { bytes: 0, msModelo: 0, msAnalise: 0, msOcr: 0, samBytes: 0, msSamModelo: 0, msSamEnc: 0, msSamDec: 0 } };

/* ---------- IndexedDB (com queda para memória) ---------- */
function idbOpen() {
  return new Promise((res, rej) => {
    try {
      const r = indexedDB.open(chaveNoModo("pote-academia"), 2);
      r.onupgradeneeded = () => { ["inv", "rascunho"].forEach(n => { if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: "id" }); }); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error("IndexedDB bloqueado"));
    } catch (e) { rej(e); }
  });
}
const idbTx = (mode, fn, store = "inv") => new Promise((res, rej) => {
  try { const tx = ACAD.db.transaction(store, mode), out = fn(tx.objectStore(store)); tx.oncomplete = () => res(out && out.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error); }
  catch (e) { rej(e); }
});
async function acadLoad() {
  try { ACAD.db = await idbOpen(); ACAD.list = (await idbTx("readonly", s => s.getAll())) || []; }
  catch (e) { ACAD.db = null; ACAD.mem = true; console.info("Minha Academia: IndexedDB indisponível; o inventário fica só em memória.", e); }
  ACAD.list.sort((a, b) => b.criado - a.criado); ACAD.ready = true;
}
async function acadPut(item) {
  const i = ACAD.list.findIndex(x => x.id === item.id); if (i >= 0) ACAD.list[i] = item; else ACAD.list.unshift(item);
  if (!ACAD.db) return;
  try { await idbTx("readwrite", s => s.put(item)); }
  catch (e) { ACAD.mem = true; toast("Não consegui gravar no aparelho. Este item fica só até fechar o app."); return false; }
}
async function acadDel(id) {
  const era = ACAD.list.find(x => x.id === id); ACAD.list = ACAD.list.filter(x => x.id !== id);
  [...ACAD.urls.keys()].filter(k => k.startsWith(id)).forEach(k => { URL.revokeObjectURL(ACAD.urls.get(k)); ACAD.urls.delete(k); });
  if (ACAD.db) try { await idbTx("readwrite", s => s.delete(id)); } catch (e) { if (era) ACAD.list = ACAD.list.concat(era).sort((a, b) => b.criado - a.criado); toast("Não consegui apagar do aparelho. Tente de novo."); return false; }
}
/* O cadastro e a recuperação da análise usam registros separados. */
const ACAD_ETAPAS_CADASTRO = new Set(["foto", "placaQ", "placa", "recorte", "analise", "resultado", "corrigir", "detalhe"]);
const ACAD_CAMPOS_CADASTRO = ["st", "manual", "cq", "livre", "nome", "obs", "sel", "editId", "exercicios", "musculos",
  "foto", "placa", "entrada", "top", "semIA", "aiErro", "texto", "textoMostrar"];
function acadGuardarCadastro(a) {
  if (!ACAD.db || !ACAD_ETAPAS_CADASTRO.has(a?.st)) return;
  const cadastro = Object.fromEntries(ACAD_CAMPOS_CADASTRO.filter(k => Object.hasOwn(a, k)).map(k => [k, a[k]]));
  return idbTx("readwrite", s => s.put({ id: "cadastro", cadastro }), "rascunho").catch(() => {});
}
function acadLimparCadastro() {
  if (ACAD.db) return idbTx("readwrite", s => s.delete("cadastro"), "rascunho").catch(() => {});
}
async function acadRestaurarCadastro() {
  if (!ACAD.ready) return;
  const r = ACAD.db ? await idbTx("readonly", s => s.get("cadastro"), "rascunho").catch(() => null) : null;
  if (S.tela !== "acad" || T.ac?.st !== "carregando") return;
  if (ACAD_ETAPAS_CADASTRO.has(r?.cadastro?.st)) T.ac = r.cadastro;
  else abrirItemAcademia(S.acItem);
  render();
}
function abrirItemAcademia(id) {
  S.acItem = ACAD.list.some(item => item.id === id) ? id : null;
  T.ac = S.acItem ? { st: "item", id: S.acItem } : { st: "lista" };
}
/* rascunho da análise: o Edge com "segurança aprimorada" recarrega a página no 1º uso de WebAssembly;
   guardamos as fotos antes e retomamos a análise sozinhos depois do recarregamento */
async function rascunhoSalvar(A, etapa = "analise") {
  if (!ACAD.db) return;
  let tent = 1; try { const old = await idbTx("readonly", s => s.get("analise"), "rascunho"); if (old && (old.etapa || "analise") === etapa && Date.now() - old.ts < 300000) tent = (old.tent || 0) + 1; } catch (e) {}
  if (T.ac !== A || (etapa === "analise" && A.st !== "analise")) return;
  try { await idbTx("readwrite", s => s.put({ id: "analise", etapa, voltar: A.voltar || null, foto: A.foto, placa: A.placa || null, entrada: A.entrada || null, ts: Date.now(), tent }), "rascunho"); } catch (e) {}
  return tent;
}
async function rascunhoLimpar() { if (ACAD.db) try { await idbTx("readwrite", s => s.delete("analise"), "rascunho"); } catch (e) {} }
async function rascunhoRetomar() {
  if (!ACAD.db || !S.ob) return;
  let r = null; try { r = await idbTx("readonly", s => s.get("analise"), "rascunho"); } catch (e) {}
  if (!r || Date.now() - r.ts > 300000 || !r.foto) return;
  T.acFrom = "treino"; S.tela = "acad";
  if (r.etapa === "recorte") {   // recarregou ao ativar o recorte: volta à tela em que estava (na 2ª vez, sem recorte: só a foto inteira)
    const st = ["placaQ", "placa", "recorte"].includes(r.voltar) ? r.voltar : "recorte";
    T.ac = { st, foto: r.foto, placa: r.placa, retomado: true, tent: r.tent };
    if (r.tent >= 2) { await rascunhoLimpar(); T.ac.samSt = "erro"; T.ac.semSam = true; }
    render(); return;
  }
  T.ac = { st: "analise", foto: r.foto, placa: r.placa, entrada: r.entrada || null, retomado: true, tent: r.tent };
  if (r.tent >= 2) {   // já recarregou e falhou de novo: não entra em ciclo, vai para o manual
    await rascunhoLimpar();
    Object.assign(T.ac, { st: "corrigir", aiErro: "A IA de reconhecimento não conseguiu rodar neste navegador. Escolha o equipamento na lista ou cadastre pelo nome." });
  }
  render();
}
const blobURL = (key, blob) => { if (!blob) return ""; if (!ACAD.urls.has(key)) ACAD.urls.set(key, URL.createObjectURL(blob)); return ACAD.urls.get(key); };

/* ---------- foto: reduz para lado maior ≤ max, JPEG 0,8 ---------- */
async function reduzir(blob, max) {
  let src;
  try { src = await createImageBitmap(blob); }
  catch (e) { src = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(blob); }); }
  const W = src.width, H = src.height, k = Math.min(1, max / Math.max(W, H)), c = document.createElement("canvas");
  c.width = Math.round(W * k); c.height = Math.round(H * k); c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
  return await new Promise(r => c.toBlob(r, "image/jpeg", 0.8));
}

/* ---------- reconhecimento: CLIP zero-shot (imagem) ---------- */
let TF = null, VIS = null, PROC = null;
async function tfLoad() { if (!TF) { TF = await import(TF_URL); TF.env.allowLocalModels = false; } return TF; }
async function visionLoad(onProg) {
  await tfLoad(); if (VIS) return;
  const t0 = performance.now(), files = {};
  const cb = p => { if (p.status === "progress" && p.total) { files[p.file] = p; ACAD.stats.bytes = Object.values(files).reduce((a, f) => a + f.total, 0);
    const done = Object.values(files).reduce((a, f) => a + f.loaded, 0); onProg && onProg(Math.min(1, done / Math.max(1, ACAD.stats.bytes))); } };
  PROC = await TF.AutoProcessor.from_pretrained(CLIP_ID, { progress_callback: cb });
  VIS = await TF.CLIPVisionModelWithProjection.from_pretrained(CLIP_ID, { dtype: VIS_DTYPE, device: "wasm", progress_callback: cb });
  ACAD.stats.msModelo = Math.round(performance.now() - t0);
}
/* embeddings de texto dos prompts do catálogo: vêm prontos de equipamentos-emb.js (int8 em base64);
   se faltar algum (catálogo mudou), calcula com o modelo de texto e guarda no localStorage */
function embDecode(o) {
  const b = atob(o.q), v = new Float32Array(b.length); let n = 0;
  for (let i = 0; i < b.length; i++) { const x = (b.charCodeAt(i) << 24 >> 24) * o.s; v[i] = x; n += x * x; }
  n = Math.sqrt(n) || 1; for (let i = 0; i < v.length; i++) v[i] /= n; return v;
}
function embEncode(arr) {
  let m = 0; arr.forEach(x => { m = Math.max(m, Math.abs(x)); }); const s = m / 127 || 1; let str = "";
  arr.forEach(x => { str += String.fromCharCode(Math.round(x / s) & 255); }); return { s: +s.toPrecision(6), q: btoa(str) };
}
/* conjunto de prompts: modelos gerais × nome em inglês e sinônimos; o embedding do equipamento é a média */
const PROMPT_TPL = [x => "a photo of the " + x + ".", x => "the " + x + " in a gym.", x => "gym equipment: " + x + ".", x => "a person exercising on the " + x + "."];
const promptsDe = x => x.en && x.en.length ? [].concat(...x.en.map(n => PROMPT_TPL.map(f => f(n)))) : [x.prompt];
const promptKey = x => promptsDe(x).join("|");
async function textosMedios(lista, dtype) {
  const listas = lista.map(promptsDe), raw = await textRaw(listas.flat(), dtype); let k = 0;
  return listas.map(ps => { const v = new Float32Array(raw[0].length); ps.forEach(() => { const r = raw[k++]; for (let d = 0; d < v.length; d++) v[d] += r[d]; });
    let n = 0; for (let d = 0; d < v.length; d++) n += v[d] * v[d]; n = Math.sqrt(n) || 1; return Array.from(v, y => y / n); });
}
async function textEmbeds() {
  const pre = (window.POTE_EQ_EMB && window.POTE_EQ_EMB.modelo === CLIP_ID && window.POTE_EQ_EMB.itens) || {};
  let cache = {}; try { cache = JSON.parse(localStorage.getItem("pote-eq-emb") || "{}"); } catch (e) {}
  const emb = {}, falta = [];
  EQ.lista.forEach(x => { const key = promptKey(x), o = (pre[x.id] && pre[x.id].p === key && pre[x.id]) || (cache[x.id] && cache[x.id].p === key && cache[x.id]); if (o) emb[x.id] = embDecode(o); else falta.push(x); });
  if (falta.length) {   // catálogo mudou: calcula no aparelho com o modelo de texto q8 (mais leve; o arquivo pronto usa fp32)
    const raw = await textosMedios(falta, "q8");
    falta.forEach((x, i) => { const o = Object.assign({ p: promptKey(x) }, embEncode(raw[i])); cache[x.id] = o; emb[x.id] = embDecode(o); });
    try { localStorage.setItem("pote-eq-emb", JSON.stringify(cache)); } catch (e) {}
  }
  return emb;
}
async function textRaw(prompts, dtype = "q8") {
  await tfLoad();
  const tok = await TF.AutoTokenizer.from_pretrained(CLIP_ID), tm = await TF.CLIPTextModelWithProjection.from_pretrained(CLIP_ID, { dtype, device: "wasm" });
  const out = [];
  for (let i = 0; i < prompts.length; i += 16) {
    const inp = tok(prompts.slice(i, i + 16), { padding: "max_length", truncation: true }), { text_embeds } = await tm(inp);
    out.push(...text_embeds.normalize(2, -1).tolist());
  }
  return out;
}
/* gera o conteúdo de equipamentos-emb.js (usado só para montar o protótipo) */
window.acadGerarEmb = async () => {
  const raw = await textosMedios(EQ.lista, "fp32"), itens = {};
  EQ.lista.forEach((x, i) => { itens[x.id] = Object.assign({ p: promptKey(x) }, embEncode(raw[i])); });
  return "/* gerado automaticamente: embeddings de texto (MobileCLIP-S0, modelo de texto fp32, média do conjunto de prompts, guardado em int8) de equipamentos.js */\nwindow.POTE_EQ_EMB = " + JSON.stringify({ modelo: CLIP_ID, dim: raw[0].length, itens }) + ";\n";
};
/* A = { foto, entrada }: entrada = imagem preparada pelo recorte (null = sem recorte: usa a foto inteira no mesmo caminho).
   Receita da rodada 3: zero-shot (2 vistas) + EfficientNet na MESMA imagem, p = α·p_ft + (1−α)·p_zs. */
async function clipProbs(A, onProg) {
  const img = A.entrada || A.foto, zs = await zeroShot(img, onProg);
  let fin = zs; ACAD.stats.ft = false;
  if (CFG_FT.usar) {
    try { const ft = await ftProbs(img); fin = misturarFT(zs, ft); ACAD.stats.ft = true; }
    catch (e) { console.info("Minha Academia: classificador treinado indisponível; só o zero-shot.", e); }
  }
  ACAD.stats.ultimo = { zs, fin };
  return fin;
}
async function zeroShot(img, onProg) {
  await visionLoad(onProg);
  const emb = await textEmbeds(), t0 = performance.now();
  /* vistas (CFG_ENTRADA): média L2 dos embeddings de cada uma */
  const vista = async bl => { const { image_embeds } = await VIS(await PROC(await TF.RawImage.fromBlob(bl))); return image_embeds.normalize(2, -1).data; };
  const fonte = { entrada_central: () => img, entrada_quadrada: () => prepararImagem(img, null, { modo: "original", quadrado: true, fundo: [127, 127, 127], formato: "jpeg" }) };
  let nomes = CFG_ENTRADA.vistas.filter(n => fonte[n]); if (!nomes.length) nomes = ["entrada_central", "entrada_quadrada"];
  let v = null;
  for (const n of nomes) { const e = await vista(await fonte[n]()); if (!v) v = new Float32Array(e.length); for (let i = 0; i < e.length; i++) v[i] += e[i]; }
  let nn = 0; for (let i = 0; i < v.length; i++) nn += v[i] * v[i]; nn = Math.sqrt(nn) || 1; for (let i = 0; i < v.length; i++) v[i] /= nn;
  const logits = EQ.lista.map(x => { let d = 0; const t = emb[x.id]; for (let i = 0; i < v.length; i++) d += v[i] * t[i]; return 100 * d; });
  const mx = Math.max(...logits), ex = logits.map(l => Math.exp(l - mx)), sum = ex.reduce((a, b) => a + b, 0), out = {};
  EQ.lista.forEach((x, i) => { out[x.id] = ex[i] / sum; });
  const fin = misturarCabeca(out, v);
  ACAD.stats.msAnalise = Math.round(performance.now() - t0); ACAD.stats.vistas = nomes.join("+"); ACAD.stats.cabeca = fin !== out;
  return fin;
}
/* probabilidades de classes treinadas → ids do catálogo: a classe vale para o id de mesmo nome e para os membros do seu
   grupo, repartida entre eles na proporção do zero-shot (ex.: legpress → leg45/leghor/legvert). Classes sem id no
   catálogo são descartadas e o resto renormaliza. */
function repartir(pc, classes, grupos, zs) {
  const ph = {}; let tot = 0;
  classes.forEach((c, k) => {
    const mem = [...new Set([c].concat((grupos && grupos[c]) || []))].filter(id => EQ.porId[id]); if (!mem.length) return;
    const z = mem.reduce((a, id) => a + (zs[id] || 0), 0), p = pc[k];
    mem.forEach(id => { ph[id] = (ph[id] || 0) + p * (z > 0 ? (zs[id] || 0) / z : 1 / mem.length); }); tot += p;
  });
  if (tot > 0) Object.keys(ph).forEach(id => { ph[id] /= tot; });
  return tot > 0 ? ph : null;
}
function misturarFT(zs, ft) {
  const ph = repartir(ft.p, ft.classes, ft.grupos, zs); if (!ph) return zs;
  const a = CFG_FT.alfa, out = {}; EQ.lista.forEach(x => { out[x.id] = a * (ph[x.id] || 0) + (1 - a) * zs[x.id]; });
  return out;
}

/* ---------- classificador treinado: EfficientNet-Lite0 R3 (onnxruntime-web) ---------- */
let ORT = null, FT = null;
async function ftLoad() {
  if (FT) return FT;
  const t0 = performance.now();
  if (!ORT) { ORT = await import(CFG_FT.ort); ORT.env.wasm.wasmPaths = CFG_FT.ortWasm; ORT.env.logLevel = "error"; }
  const [info, buf] = await Promise.all([fetch(CFG_FT.classes).then(r => r.json()),
    fetch(CFG_FT.modelo).then(r => { if (!r.ok) throw new Error("modelo " + r.status); return r.arrayBuffer(); })]);
  let sess = null, dev = "wasm";
  if (CFG_FT.webgpu && await temGPU()) {
    try { sess = await ORT.InferenceSession.create(buf, { executionProviders: ["webgpu"] }); dev = "webgpu"; }
    catch (e) { console.info("Minha Academia: WebGPU indisponível para o classificador; usando WASM.", e); }
  }
  if (!sess) sess = await ORT.InferenceSession.create(buf, { executionProviders: ["wasm"] });
  const e = info.entrada || {};
  FT = { sess, dev, buf, classes: info.classes, grupos: info.grupos || {}, tam: e.tamanho || 224,
    mean: e.mean || [0.485, 0.456, 0.406], std: e.std || [0.229, 0.224, 0.225], entrada: e.nome || "entrada", saida: (info.saida && info.saida.nome) || "logits" };
  ACAD.stats.ftDevice = dev; ACAD.stats.ftBytes = buf.byteLength; ACAD.stats.msFtModelo = Math.round(performance.now() - t0);
  return FT;
}
/* redimensiona RGBA como o PIL (Image.resize BILINEAR): filtro triangular com suporte proporcional à redução,
   separável (horizontal e depois vertical), arredondando para 0–255 entre as passadas */
function redimPIL(src, W, H, nw, nh) {
  const pesos = (n, N) => {
    const esc = N / n, sup = Math.max(1, esc), out = [];
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * esc, a = Math.max(0, Math.floor(c - sup + 0.5)), b = Math.min(N, Math.floor(c + sup + 0.5)), w = [];
      let s = 0; for (let j = a; j < b; j++) { const t = Math.max(0, 1 - Math.abs((j - c + 0.5) / sup)); w.push(t); s += t; }
      out.push({ a, w: w.map(t => t / (s || 1)) });
    }
    return out;
  };
  const px = pesos(nw, W), py = pesos(nh, H), tmp = new Uint8ClampedArray(nw * H * 4), out = new Uint8ClampedArray(nw * nh * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < nw; x++) {
    const { a, w } = px[x]; let r = 0, g = 0, b = 0;
    for (let k = 0; k < w.length; k++) { const i = (y * W + a + k) * 4; r += src[i] * w[k]; g += src[i + 1] * w[k]; b += src[i + 2] * w[k]; }
    const o = (y * nw + x) * 4; tmp[o] = Math.round(r); tmp[o + 1] = Math.round(g); tmp[o + 2] = Math.round(b);
  }
  for (let y = 0; y < nh; y++) {
    const { a, w } = py[y];
    for (let x = 0; x < nw; x++) {
      let r = 0, g = 0, b = 0;
      for (let k = 0; k < w.length; k++) { const i = ((a + k) * nw + x) * 4; r += tmp[i] * w[k]; g += tmp[i + 1] * w[k]; b += tmp[i + 2] * w[k]; }
      const o = (y * nw + x) * 4; out[o] = Math.round(r); out[o + 1] = Math.round(g); out[o + 2] = Math.round(b);
    }
  }
  return out;
}
/* tensor de entrada: menor lado → tam/0,875 (256), recorte central tam (224), /255, ImageNet, NCHW */
async function ftTensor(img, M) {
  const bm = img instanceof Blob ? await createImageBitmap(img) : img, W = bm.width, H = bm.height;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); g.drawImage(bm, 0, 0);
  const src = g.getImageData(0, 0, W, H).data, s = Math.round(M.tam / 0.875);
  const nw = W <= H ? s : Math.round(W * s / H), nh = W <= H ? Math.round(H * s / W) : s, rs = redimPIL(src, W, H, nw, nh);
  const T = M.tam, l = Math.floor((nw - T) / 2), t = Math.floor((nh - T) / 2), x = new Float32Array(3 * T * T);
  for (let yy = 0; yy < T; yy++) for (let xx = 0; xx < T; xx++) {
    const i = ((yy + t) * nw + xx + l) * 4;
    for (let ch = 0; ch < 3; ch++) x[ch * T * T + yy * T + xx] = (rs[i + ch] / 255 - M.mean[ch]) / M.std[ch];
  }
  return x;
}
async function ftProbs(img) {
  const M = await ftLoad(), t0 = performance.now(), T = M.tam;
  const feeds = { [M.entrada]: new ORT.Tensor("float32", await ftTensor(img, M), [1, 3, T, T]) };
  let r;
  try {
    r = await (M.dev === "webgpu" ? Promise.race([M.sess.run(feeds), new Promise((_, rej) => setTimeout(() => rej(new Error("WebGPU sem resposta")), CFG_FT.limiteGPU))])
      : M.sess.run(feeds));
  } catch (e) {   // WebGPU falhou ou travou: refaz a sessão no WASM
    if (M.dev !== "webgpu") throw e;
    console.info("Minha Academia: classificador no WebGPU falhou; voltando ao WASM.", e);
    M.sess = await ORT.InferenceSession.create(M.buf, { executionProviders: ["wasm"] }); M.dev = ACAD.stats.ftDevice = "wasm"; r = await M.sess.run(feeds);
  }
  const lg = Array.from(r[M.saida].data), mx = Math.max(...lg), ex = lg.map(v => Math.exp(v - mx)), sm = ex.reduce((a, b) => a + b, 0);
  ACAD.stats.msFtInf = Math.round(performance.now() - t0);
  return { p: ex.map(v => v / sm), classes: M.classes, grupos: M.grupos, logits: lg };
}
/* cabeça CLIP treinada (opcional). Formato de window.POTE_CABECA: { modelo, dim, classes[K], W[K][dim], b[K], escala,
   grupos: { classe: [ids do catálogo] }, combinar: { alfa } }. Uma classe vale para o id do catálogo de mesmo nome
   e para os membros do seu grupo (ex.: abdadut = a máquina combinada + adutora + abdutora); a prob. da classe é repartida entre os membros na proporção do zero-shot.
   Classes que não existem no catálogo são descartadas (renormaliza). Sem arquivo, modelo diferente ou erro: devolve o zero-shot. */
function misturarCabeca(zs, v) {
  const H = window.POTE_CABECA;
  if (!CFG_CABECA.usar || !H || !H.W || !H.classes || H.modelo !== CLIP_ID || (H.dim && H.dim !== v.length)) return zs;
  try {
    const alfa = CFG_CABECA.alfa != null ? CFG_CABECA.alfa : (H.combinar && H.combinar.alfa != null ? H.combinar.alfa : 0.5), esc = H.escala || 1;
    const lg = H.classes.map((c, k) => { const w = H.W[k]; let d = (H.b && H.b[k]) || 0; for (let i = 0; i < v.length; i++) d += w[i] * v[i]; return esc * d; });
    const mx = Math.max(...lg), ex = lg.map(l => Math.exp(l - mx)), sm = ex.reduce((a, b) => a + b, 0);
    const ph = repartir(ex.map(e => e / sm), H.classes, H.grupos, zs); if (!ph) return zs;
    const out = {}; EQ.lista.forEach(x => { out[x.id] = alfa * (ph[x.id] || 0) + (1 - alfa) * zs[x.id]; });
    return out;
  } catch (e) { console.info("Minha Academia: cabeça CLIP ignorada.", e); return zs; }
}
/* gera a imagem que vai aos classificadores (igual a entrada_da_mascara / quadrado_da_caixa do pote-ml).
   img: Blob ou ImageBitmap; mascara: { w, h, data: Uint8Array (1 = aparelho) } na resolução da foto, ou null
   cfg: { modo: "original" | "recorte" | "mascara", margem, fundo: [r,g,b], quadrado (só no "original"), formato: "png" | "jpeg" } → Blob
   recorte: caixa [x0, x1) de TODOS os pixels da máscara; lado S = round(maior lado × (1 + 2·margem)); canto = centro − S/2,
   deslocado para caber na foto (se S passar da foto, fica centrado); o que passar da foto vira `fundo`. Sem redimensionar. */
async function prepararImagem(img, mascara, cfg = CFG_ENTRADA) {
  const bm = img instanceof Blob ? await createImageBitmap(img) : img, W = bm.width, H = bm.height;
  const fundo = cfg.fundo || [128, 128, 128], cor = `rgb(${fundo.join(",")})`;
  const blob = c => new Promise(r => cfg.formato === "png" ? c.toBlob(r, "image/png") : c.toBlob(r, "image/jpeg", 0.9));
  let modo = mascara ? (cfg.modo || "recorte") : "original", caixa = null;
  if (modo !== "original") {
    const m = mascara.data, mw = mascara.w, mh = mascara.h; let a = mw, b = mh, c = -1, d = -1;
    for (let y = 0; y < mh; y++) { const o = y * mw; for (let x = 0; x < mw; x++) if (m[o + x]) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } }
    if (c < 0) modo = "original";   // máscara vazia: foto inteira
    else { const sx = W / mw, sy = H / mh; caixa = [Math.round(a * sx), Math.round(b * sy), Math.round((c + 1) * sx), Math.round((d + 1) * sy)]; }
  }
  if (modo === "original") {
    if (!cfg.quadrado) return img instanceof Blob ? img : await blob((() => { const c = document.createElement("canvas"); c.width = W; c.height = H; c.getContext("2d").drawImage(bm, 0, 0); return c; })());
    const L = Math.max(W, H), c = document.createElement("canvas"); c.width = c.height = L;   // a foto inteira num quadrado (vista B)
    const g = c.getContext("2d"); g.fillStyle = cor; g.fillRect(0, 0, L, L); g.drawImage(bm, Math.floor((L - W) / 2), Math.floor((L - H) / 2));
    return await blob(c);
  }
  const [x0, y0, x1, y1] = caixa, S = Math.max(1, Math.round(Math.max(x1 - x0, y1 - y0) * (1 + 2 * (cfg.margem || 0))));
  const pos = (cc, L) => S <= L ? Math.round(Math.min(Math.max(cc - S / 2, 0), L - S)) : Math.round((L - S) / 2);
  const px = pos((x0 + x1) / 2, W), py = pos((y0 + y1) / 2, H);
  let fonte = bm;
  if (modo === "mascara") {   // pinta de `fundo` o que está fora da máscara (piora o acerto; só para teste)
    const sc = document.createElement("canvas"); sc.width = W; sc.height = H;
    const sg = sc.getContext("2d"); sg.drawImage(bm, 0, 0); const id = sg.getImageData(0, 0, W, H), M = mascara;
    for (let y = 0; y < H; y++) { const my = Math.min(M.h - 1, Math.floor(y * M.h / H));
      for (let x = 0; x < W; x++) if (!M.data[my * M.w + Math.min(M.w - 1, Math.floor(x * M.w / W))]) { const i = (y * W + x) * 4; id.data[i] = fundo[0]; id.data[i + 1] = fundo[1]; id.data[i + 2] = fundo[2]; } }
    sg.putImageData(id, 0, 0); fonte = sc;
  }
  const c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d"); g.fillStyle = cor; g.fillRect(0, 0, S, S); g.drawImage(fonte, -px, -py);   // 1:1, sem reamostrar
  return await blob(c);
}

/* ---------- recorte por toque: SlimSAM (transformers.js) ---------- */
let SAM = null, SAMP = null, SAMC = null, SAMJOB = null;   // modelo, processador, cache da foto atual { foto, inp, emb }, tarefa em segundo plano
/* WebGPU disponível? { f16 } ou null (usado no encoder do SAM e no classificador treinado) */
async function temGPU() {
  try { if (!navigator.gpu) return null; const ad = await navigator.gpu.requestAdapter(); return ad ? { f16: ad.features.has("shader-f16") } : null; } catch (e) { return null; }
}
async function samLoad(onProg, semGPU) {
  await tfLoad(); if (SAM) return;
  const t0 = performance.now(), files = {};
  const cb = p => { if (p.status === "progress" && p.total) { files[p.file] = p; ACAD.stats.samBytes = Object.values(files).reduce((a, f) => a + f.total, 0);
    const done = Object.values(files).reduce((a, f) => a + f.loaded, 0); onProg && onProg(Math.min(1, done / Math.max(1, ACAD.stats.samBytes))); } };
  if (!SAMP) SAMP = await TF.AutoProcessor.from_pretrained(SAM_ID, { progress_callback: cb });
  /* logSeverityLevel 3: o onnxruntime avisa (como erro no console) que não dobra constantes fp16; é inofensivo */
  const so = { logSeverityLevel: 3 }, gpu = semGPU || !CFG_SAM.webgpu ? null : await temGPU();
  if (gpu) {
    try {
      SAM = await TF.SamModel.from_pretrained(SAM_ID, { device: { vision_encoder: "webgpu", prompt_encoder_mask_decoder: "wasm" },
        dtype: { vision_encoder: gpu.f16 ? "fp16" : "fp32", prompt_encoder_mask_decoder: SAM_DTYPE }, progress_callback: cb, session_options: so });
      ACAD.stats.samDevice = "webgpu" + (gpu.f16 ? "-fp16" : "-fp32");
    } catch (e) { console.info("Minha Academia: WebGPU indisponível para o recorte; usando WASM.", e); SAM = null; }
  }
  if (!SAM) { SAM = await TF.SamModel.from_pretrained(SAM_ID, { dtype: SAM_DTYPE, device: "wasm", progress_callback: cb, session_options: so }); ACAD.stats.samDevice = "wasm-" + SAM_DTYPE; }
  ACAD.stats.msSamModelo = Math.round(performance.now() - t0);
}
async function samEncode(foto) {
  if (SAMC && SAMC.foto === foto) return SAMC;
  const t0 = performance.now(), inp = await SAMP(await TF.RawImage.fromBlob(foto));
  let emb;
  const gpu = /^webgpu/.test(ACAD.stats.samDevice || ""), limite = ms => new Promise((_, rej) => setTimeout(() => rej(new Error("WebGPU sem resposta")), ms));
  try { emb = await (gpu ? Promise.race([SAM.get_image_embeddings(inp), limite(CFG_SAM.limiteGPU)]) : SAM.get_image_embeddings(inp)); }
  catch (e) {   // WebGPU carregou mas falhou ou travou ao rodar: recarrega tudo no WASM e tenta de novo
    if (!/^webgpu/.test(ACAD.stats.samDevice || "")) throw e;
    console.info("Minha Academia: encoder no WebGPU falhou; voltando ao WASM.", e);
    SAM = null; await samLoad(null, true); emb = await SAM.get_image_embeddings(inp);
  }
  ACAD.stats.msSamEnc = Math.round(performance.now() - t0);
  return (SAMC = { foto, inp, emb });
}
/* começa a preparar o recorte (baixar o SAM + rodar o encoder) assim que há foto, em segundo plano.
   As tarefas rodam em fila (uma sessão do onnxruntime não roda duas vezes ao mesmo tempo). */
function samPreparar(A) {
  const foto = A.foto;
  if (SAMJOB && SAMJOB.foto === foto) return SAMJOB;
  const ant = SAMJOB, J = { foto, fase: "baixando", pct: null };
  J.p = (ant ? ant.p.catch(() => {}) : Promise.resolve()).then(async () => {
    if (SAMJOB !== J) return J.fase = "cancelado";   // outra foto chegou antes de começar
    let rasc = false;
    try {
      if (!SAM) {   // 1º uso de WebAssembly/modelo: o Edge reforçado pode recarregar aqui; guarda a foto para retomar
        A.tent = await rascunhoSalvar(Object.assign({}, A, { voltar: A.st === "foto" ? "placaQ" : A.st }), "recorte"); rasc = true;
        await samLoad(p => { J.pct = p; samAviso(J); });
      }
      J.fase = "codificando"; J.pct = null; samAviso(J);
      await samEncode(foto); J.fase = "pronto";
    } catch (e) { console.info("Minha Academia: recorte (SAM) indisponível.", e); J.fase = "erro"; }
    if (rasc) rascunhoLimpar();
    samAviso(J); return J.fase;
  });
  return (SAMJOB = J);
}
/* reflete o andamento da tarefa na tela de recorte, se ela estiver aberta com a mesma foto */
function samAviso(J) {
  const A = T.ac; if (!A || A.foto !== J.foto || A.st !== "recorte" || A.samSt === "pronto" || A.samSt === "erro") return;
  if (J.fase === "pronto" || J.fase === "erro") { A.samSt = J.fase; A.samPct = null; render(true); return; }
  A.samPct = J.pct; A.samMsg = J.fase === "baixando" ? `Baixando o modelo de recorte, só na primeira vez${J.pct != null ? ` · ${Math.round(J.pct * 100)}%` : ""}` : "Preparando o recorte…";
  acRecorteStatus();
}
/* pontos: [{ x, y, l }] normalizados (0–1); l = 1 (aparelho) ou 0 (remover) → máscara { w, h, data, iou } */
async function samDecode(foto, pontos) {
  const C = await samEncode(foto), t0 = performance.now(), [rh, rw] = C.inp.reshaped_input_sizes[0];
  const input_points = new TF.Tensor("float32", pontos.flatMap(p => [p.x * rw, p.y * rh]), [1, 1, pontos.length, 2]);
  const input_labels = new TF.Tensor("int64", pontos.map(p => p.l === 0 ? 0n : 1n), [1, 1, pontos.length]);
  const { pred_masks, iou_scores } = await SAM({ ...C.emb, input_points, input_labels });
  const masks = await SAMP.post_process_masks(pred_masks, C.inp.original_sizes, C.inp.reshaped_input_sizes);
  const m = masks[0], [, n, H, W] = m.dims, iou = iou_scores.data, area = [];
  for (let k = 0; k < n; k++) { let s = 0; for (let i = k * W * H, f = i + W * H; i < f; i++) if (m.data[i]) s++; area.push(s / (W * H)); }
  let best = 0;   // CFG_SAM.escolha: "maior" = maior área (receita da rodada 3); "iou" = maior iou_score
  for (let k = 1; k < n; k++) if (CFG_SAM.escolha === "iou" ? iou[k] > iou[best] : area[k] > area[best]) best = k;
  const data = new Uint8Array(W * H), src = m.data, off = best * W * H; for (let i = 0; i < W * H; i++) data[i] = src[off + i] ? 1 : 0;
  ACAD.stats.msSamDec = Math.round(performance.now() - t0);
  return { w: W, h: H, data, iou: +iou[best], area: area[best], k: best };
}
/* desenha foto, fundo escurecido fora da máscara e pontos no canvas #acsamc */
async function acRecorteDesenhar() {
  const A = T.ac, cv = $("#acsamc"); if (!cv || !A || !A.foto) return;
  if (!A.bmp || A.bmpDe !== A.foto) { A.bmp = await createImageBitmap(A.foto); A.bmpDe = A.foto; }
  const bm = A.bmp; cv.width = bm.width; cv.height = bm.height;
  cv.style.width = `min(100%, ${Math.round(420 * bm.width / bm.height)}px)`;   // altura ≤ 420 px sem distorcer (o toque usa a caixa do canvas)
  const g = cv.getContext("2d"); g.drawImage(bm, 0, 0);
  if (A.mascara) {
    const M = A.mascara, mc = document.createElement("canvas"); mc.width = M.w; mc.height = M.h;
    const mg = mc.getContext("2d"), id = mg.createImageData(M.w, M.h);
    /* destaque: escurece o que ficou fora do recorte; a parte recortada fica com a cor original */
    for (let i = 0; i < M.data.length; i++) if (!M.data[i]) id.data[i * 4 + 3] = 165;
    mg.putImageData(id, 0, 0);
    g.drawImage(mc, 0, 0, cv.width, cv.height);
  }
  const r = Math.max(6, Math.round(cv.width / 60)), cor = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();   // pontos com as cores das escalas: verde inclui, vermelho tira
  (A.pontos || []).forEach(p => { g.beginPath(); g.arc(p.x * cv.width, p.y * cv.height, r, 0, 7); g.fillStyle = cor(p.l === 0 ? "--vermelho-700" : "--lima-700"); g.fill(); g.lineWidth = r / 3; g.strokeStyle = cor("--branco"); g.stroke();
    if (p.l === 0) { g.beginPath(); g.moveTo(p.x * cv.width - r * .55, p.y * cv.height); g.lineTo(p.x * cv.width + r * .55, p.y * cv.height); g.lineWidth = r / 3; g.strokeStyle = cor("--branco"); g.stroke(); } });
}
function acRecorteStatus() {
  const A = T.ac, el = $("#acsamst"), box = $(".acsam"); if (!A) return;
  if (box) box.classList.toggle("ocupado", !!A.samOcupado);
  if (!el) return;
  const rem = A.modoPonto === 0;
  const msg = A.samSt === "erro" ? "Recorte indisponível neste navegador. Siga com a foto inteira."
    : A.samSt !== "pronto" ? `${A.samMsg || "Preparando o recorte"}${A.samPct != null ? `<div class="meter"><i style="width:${Math.round(A.samPct * 100)}%"></i></div>` : ""}`
    : A.samOcupado ? "Recortando" : rem ? "Toque no que não é a máquina para tirar do recorte."
    : A.mascara ? "Pegou a máquina toda? Se faltar um pedaço, toque nele." : "Toque na máquina.";
  el.innerHTML = msg; el.style.display = msg ? "" : "none";
  el.style.borderLeftColor = rem && A.samSt === "pronto" ? "var(--erro)" : "";
}
/* tela de recorte aberta: usa a tarefa em segundo plano (já pode ter terminado; aí o toque responde na hora) */
function acRecortePreparar() {
  const A = T.ac; if (!A || A.samSt) return;
  const J = samPreparar(A);
  if (J.fase === "pronto" || J.fase === "erro") { A.samSt = J.fase; return; }
  A.samSt = "carregando"; samAviso(J);
  J.p.then(() => samAviso(J));
}
async function acRecorteRodar() {
  const A = T.ac; if (!A || A.samSt !== "pronto") return;
  if (!A.pontos.some(p => p.l !== 0)) { A.mascara = null; A.modoPonto = 1; acRecorteDesenhar(); acRecorteStatus(); render(true); return; }   // sem ponto de aparelho não há o que recortar
  A.samOcupado = true; acRecorteStatus();
  try { const m = await samDecode(A.foto, A.pontos); if (T.ac === A) A.mascara = m; }
  catch (e) { console.info("Minha Academia: falha no recorte.", e); toast("Não consegui recortar. Tente tocar em outro ponto ou pule."); }
  A.samOcupado = false; if (T.ac === A && A.st === "recorte") render(true);
}
async function acRecorteToque(ev, cv) {
  const A = T.ac; if (!A || A.samSt !== "pronto" || A.samOcupado) return;
  const r = cv.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
  if (x < 0 || x > 1 || y < 0 || y > 1) return;
  (A.pontos = A.pontos || []).push({ x, y, l: A.modoPonto === 0 ? 0 : 1 }); acRecorteDesenhar(); acRecorteRodar();
}
async function acRecorteConcluir(usar) {
  const A = T.ac; if (!A) return;
  A.entrada = null;
  if (usar && A.mascara) { try { A.entrada = await prepararImagem(A.foto, A.mascara, CFG_ENTRADA); } catch (e) { console.info("Minha Academia: falha ao preparar o recorte.", e); } }
  if (ACAD.urls.has("ac:entrada")) { URL.revokeObjectURL(ACAD.urls.get("ac:entrada")); ACAD.urls.delete("ac:entrada"); }
  A.bmp = null; A.retomado = false; A.st = "analise"; render();
}
const acIrRecorte = A => Object.assign(A, { st: "recorte", pontos: [], mascara: null, entrada: null, samSt: A.semSam ? "erro" : null, samPct: null, modoPonto: 1 });
/* ---------- OCR da placa (Tesseract.js, português) ---------- */
function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("não carregou " + src)); document.head.appendChild(s); });
}
/* pré-processa a placa: escala de cinza, aumenta e binariza (limiar de Otsu); também devolve a original para uma 2ª leitura */
async function prepOCR(blob) {
  const bmp = await createImageBitmap(blob), k = Math.min(2, 2000 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const g = c.getContext("2d"); g.drawImage(bmp, 0, 0, c.width, c.height);
  const im = g.getImageData(0, 0, c.width, c.height), d = im.data, n = d.length / 4, gray = new Uint8Array(n), hist = new Array(256).fill(0);
  for (let i = 0; i < n; i++) { const v = Math.round(.299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2]); gray[i] = v; hist[v]++; }
  let sum = 0; for (let t = 0; t < 256; t++) sum += t * hist[t];
  let sB = 0, wB = 0, best = 0, th = 128;
  for (let t = 0; t < 256; t++) { wB += hist[t]; if (!wB) continue; const wF = n - wB; if (!wF) break; sB += t * hist[t];
    const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > best) { best = v; th = t; } }
  /* faixas escuras (ex.: cabeçalho branco sobre vermelho) são invertidas linha a linha: todo texto fica escuro sobre claro */
  const W = c.width, H = c.height, escuro = new Float32Array(H);
  for (let y = 0; y < H; y++) { let z = 0; for (let x = 0; x < W; x++) if (gray[y * W + x] <= th) z++; escuro[y] = z / W; }
  const R = Math.max(4, Math.round(H / 80));
  for (let y = 0; y < H; y++) {
    let s = 0, q = 0; for (let j = Math.max(0, y - R); j <= Math.min(H - 1, y + R); j++) { s += escuro[j]; q++; }
    const inv = s / q > 0.55;
    for (let x = 0; x < W; x++) { const i = y * W + x, on = (gray[i] > th) !== inv ? 255 : 0; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = on; d[i * 4 + 3] = 255; }
  }
  g.putImageData(im, 0, 0);
  return [await new Promise(r => c.toBlob(r, "image/png")), blob];
}
async function lerPlaca(blob, onProg) {
  if (!window.Tesseract) await loadScript(TESS_URL);
  const t0 = performance.now();
  const w = await Tesseract.createWorker("por", 1, { logger: m => { if (m.status === "recognizing text" && onProg) onProg(m.progress); } });
  try {
    let imgs = [blob]; try { imgs = await prepOCR(blob); } catch (e) {}
    try { await w.setParameters({ tessedit_pageseg_mode: "11" }); } catch (e) {}   // texto esparso: placas têm blocos soltos e títulos grandes
    const textos = [];
    for (const im of imgs) { const { data } = await w.recognize(im); textos.push((data && data.text || "").trim()); }
    ACAD.stats.msOcr = Math.round(performance.now() - t0);
    /* mostra a leitura com mais palavras reais; a pontuação usa as duas */
    const nota = t => (normTxt(t).match(/\b[a-z]{4,}\b/g) || []).length;
    const melhor = textos.slice().sort((a, b) => nota(b) - nota(a))[0] || "";
    return { texto: melhor, todos: textos.join("\n") };
  } finally { try { await w.terminate(); } catch (e) {} }
}
/* ---------- pontuação: imagem + bônus das palavras da placa ---------- */
const normTxt = t => norm(t).replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
/* palavra-chave aparece no texto? tolera erros do OCR: distância de edição ≤ 1 a cada ~6 letras */
function lev(a, b) {
  const m = a.length, n = b.length; let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
function temKw(tx, kw) {
  const k = normTxt(kw); if (!k) return false;
  if (tx.includes(" " + k + " ")) return true;
  const tol = Math.floor(k.length / 6); if (!tol) return false;
  const pal = tx.trim().split(" "), nk = k.split(" ").length;
  for (let i = 0; i + nk <= pal.length; i++) { const w = pal.slice(i, i + nk).join(" "); if (Math.abs(w.length - k.length) <= tol && lev(w, k) <= tol) return true; }
  return false;
}
function pontuar(probs, texto) {
  const tx = " " + normTxt(texto || "") + " ", out = EQ.lista.map(x => {
    const hits = texto ? x.kw.filter(k => temKw(tx, k)) : [];
    return { id: x.id, img: probs ? probs[x.id] : 0, bonus: Math.min(1.5, 0.5 * hits.length), hits };
  });
  out.forEach(o => { o.s = o.img + o.bonus; });
  /* máquinas parecidas (ex.: leg press 45° e horizontal) somam a probabilidade da imagem; o grupo é representado pelo melhor membro */
  const G = {};
  out.forEach(o => { const g = (EQ.porId[o.id] || {}).grupo || o.id; (G[g] = G[g] || []).push(o); });
  const grupos = Object.values(G).map(m => { m.sort((a, b) => b.s - a.s); const best = m[0];
    return Object.assign({}, best, { img: m.reduce((a, o) => a + o.img, 0), sg: m.reduce((a, o) => a + o.img, 0) + Math.max(...m.map(o => o.bonus)), membros: m.map(o => o.id) }); });
  const tot = grupos.reduce((a, o) => a + o.sg, 0) || 1;
  grupos.forEach(o => { o.conf = o.sg / tot; });
  return grupos.sort((a, b) => b.sg - a.sg);
}
async function analisar() {
  const A = T.ac; if (!A || A.rodando) return; A.rodando = true;
  if (!A.retomado) A.tent = await rascunhoSalvar(A);
  if (T.ac !== A || A.st !== "analise") return;
  const etapas = A.etapas = [{ t: "Olhando a máquina", st: "run" }, { t: "Lendo a placa", st: A.placa ? "off" : "skip" }, { t: "Comparando com o catálogo", st: "off" }];
  const prog = (pct, msg) => { if (T.ac !== A || A.st !== "analise") return; A.pct = pct; if (msg !== undefined) A.msg = msg; acProgUI(); };
  let probs = null, texto = "", erroIA = null;
  try {
    const t0 = performance.now();
    if (SAMJOB) await SAMJOB.p.catch(() => {});   // não roda o CLIP junto com o encoder do SAM
    probs = await clipProbs(A, p => prog(p * 0.6, `Baixando o modelo de IA (~${CLIP_MB} MB), só na primeira vez · ${Math.round(p * 100)}%`));
    A.tempoImg = Math.round(performance.now() - t0); etapas[0].st = "ok"; prog(0.6, "");
  } catch (e) { erroIA = e; etapas[0].st = "err"; console.info("Minha Academia: modelo de imagem indisponível.", e); prog(0.6, ""); }
  if (T.ac !== A || A.st !== "analise") return;
  if (A.placa) {
    etapas[1].st = "run"; prog(0.62, "Lendo o texto da placa…");
    try { const r = await lerPlaca(A.placa, p => prog(0.62 + p * 0.15)); texto = r.todos; A.textoMostrar = r.texto; etapas[1].st = "ok"; }
    catch (e) { etapas[1].st = "err"; console.info("Minha Academia: OCR indisponível.", e); }
  }
  if (T.ac !== A || A.st !== "analise") return;
  etapas[2].st = "run"; prog(0.95, "");
  A.texto = texto; A.rodando = false; rascunhoLimpar();
  const sc = pontuar(probs, texto);
  if (!probs && !(sc[0] && sc[0].bonus > 0)) {   // sem IA e sem placa útil: cadastro manual
    A.aiErro = "A IA de reconhecimento não carregou (sem internet ou navegador sem suporte). Escolha o equipamento na lista ou cadastre pelo nome.";
    A.st = "corrigir"; render(); return;
  }
  etapas[2].st = "ok"; A.res = sc; A.top = sc.slice(0, 5); A.sel = A.top[0].id; A.semIA = !probs; A.st = "resultado"; render();
}
async function acadSalvar() {
  const A = T.ac, e = EQ.porId[A.sel], nome = (A.nome || "").trim() || (e ? e.nome : "");
  if (!nome) { toast("Dê um nome ao equipamento."); return; }
  if (A.salvando) return; A.salvando = true;
  const agora = Date.now(), old = A.editId ? ACAD.list.find(x => x.id === A.editId) : null;
  let thumb = old ? old.thumb : null;
  try { if (!old && A.foto) thumb = await reduzir(A.foto, 240); } catch (er) { thumb = null; }
  const item = Object.assign({}, old || {}, {
    id: old ? old.id : "eq" + agora, nome, idEquipamento: e ? e.id : (old ? old.idEquipamento : null),
    fotos: old ? old.fotos : (A.foto ? [A.foto] : []), thumb, fotoPlaca: old ? old.fotoPlaca : (A.placa || null), textoPlaca: old ? old.textoPlaca : (A.textoMostrar || A.texto || ""),
    exercicios: A.exercicios || (e ? e.exercicios.slice() : (old ? old.exercicios : [])), musculos: A.musculos || (e ? e.musculos.slice() : (old ? old.musculos : [])),
    observacoes: A.obs || "", criado: old ? old.criado : agora, atualizado: agora
  });
  const gravou = await acadPut(item);
  await acadLimparCadastro();
  ["ac:foto", "ac:placa", "ac:entrada"].forEach(k => { if (ACAD.urls.has(k)) { ACAD.urls.delete(k); } });
  if (T.ac === A && S.tela === "acad") { abrirItemAcademia(item.id); salvar(); render(); }
  if (gravou !== false) toast(old ? "Equipamento atualizado" : "Salvo na Minha academia");
}
async function acadArquivo(f, file) {
  if (!file) return;
  const a = T.ac;
  try { const b = await reduzir(file, 1024); if (T.ac !== a || S.tela !== "acad") return; const k = f === "acfoto" ? "foto" : "placa"; if (ACAD.urls.has("ac:" + k)) { URL.revokeObjectURL(ACAD.urls.get("ac:" + k)); ACAD.urls.delete("ac:" + k); } a[k] = b; render(); }
  catch (e) { toast("Não consegui abrir essa imagem."); }
}
