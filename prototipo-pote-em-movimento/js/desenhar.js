/* ---------- textos legais: rascunhos, precisam de revisão jurídica ----------
   Preencha só aqui quando a empresa existir. Os textos do app e as páginas de legal/ usam estes dados; rode node legal.mjs depois */
const EMPRESA = { nome: "", cnpj: "", endereco: "", email: "", encarregado: "" };
const empresaTx = () => EMPRESA.nome && EMPRESA.cnpj && EMPRESA.email ? `${EMPRESA.nome}, CNPJ ${EMPRESA.cnpj}${EMPRESA.endereco ? `, ${EMPRESA.endereco}` : ""}. Fale com a gente em ${EMPRESA.email}.${EMPRESA.encarregado ? ` Encarregado de dados: ${EMPRESA.encarregado}.` : ""}` : "";
const DOCS = {
  priv: ["Política de privacidade", [
    ["O que guardamos", "Seu nome e sobrenome, data de nascimento, altura, peso, peso desejado (opcional) e sexo (dá para escolher “Não dizer”). Também objetivo, experiência, se você grava os treinos, se treina com personal ou é personal, a nota que você der ao app, metas, treinos, cargas, corridas com o trajeto do GPS, ONG escolhida, plano, semana com notificações e o extrato do mês. Se você autorizar, limitações físicas. Em Minha Academia, as fotos que você tirar. O vídeo do treino que você gravar vai direto para a galeria do seu celular: o Pote não guarda nem envia o vídeo. Se você criar uma conta, seu e-mail. Em Calorias, os alimentos e porções de cada refeição, os seus favoritos e a sua meta do dia. A foto do prato em si não é guardada."],
    ["Para quê", "Montar e registrar seus treinos, calcular quanto a Pote doa para a ONG e mostrar seu progresso. A data de nascimento confirma que você tem 18 anos ou mais e, com altura, peso, peso desejado e sexo, calcula a sua meta de calorias e de macros. Se você guardar uma limitação, o app pede para você revisar os exercícios antes de iniciar o treino."],
    ["Onde fica", "Só neste aparelho. O trajeto dos treinos ao ar livre também. Se você ligar a cópia na nuvem, os dados vão para um servidor da Cloudflare já criptografados: só o seu código abre. Se você autorizar seu personal, um resumo criptografado com seu primeiro nome, os treinos dos últimos 90 dias e as cargas vai para o mesmo servidor, e só quem tem o seu link abre. As fotos não saem do aparelho, exceto a foto do prato, que é enviada para análise e não fica guardada."],
    ["Avisos, widget e convite", "Os lembretes são criados no próprio celular, e você escolhe se quer recebê-los. O widget mostra na tela inicial o pote e o treino do dia, sem dados de saúde nem de lugar. O convite leva só um texto e o endereço do app, e quem escolhe para quem mandar é você."],
    ["Dados de saúde do celular", "Se você conectar o app Saúde (iPhone) ou o Health Connect (Android), o Pote lê treinos, distância, passos, calorias gastas e peso. Só lê, não grava nada lá. Esses dados aparecem na tela e não são guardados nem enviados. Só ficam no Pote o treino que você adicionar e o peso que você escolher usar, e eles seguem as mesmas regras dos seus outros treinos e dados, inclusive na cópia da nuvem e no resumo do personal, se você ligar. Nada disso é usado em anúncios. Dá para desconectar no Perfil e retirar a permissão no próprio celular."],
    ["Treino por link", "O treino que você envia vai dentro do próprio link: nome, exercícios, séries, cargas e notas que estão nele. O Pote não guarda esse treino em servidor. Quem receber o link consegue ver."],
    ["Quem mais participa", "Ao reconhecer equipamentos, o app baixa programas do jsDelivr e do Hugging Face. Esses serviços recebem seu endereço de internet (IP), mas não seus treinos nem suas fotos. O mapa vem do OpenFreeMap, com dados do OpenStreetMap: ele recebe seu IP e a região do mapa que aparece na tela, sem o trajeto. A foto do prato vai para a Cloudflare (Workers AI), que roda o modelo Gemma, do Google. A Cloudflare diz que não guarda a foto nem a usa para treinar IA. Se você criar uma conta, o Resend recebe seu e-mail para enviar o código. Alguns desses serviços ficam fora do Brasil."],
    ["Por que podemos usar", "Para cumprir o que você contratou, no caso de treinos, metas e plano. Com a sua autorização, no caso de saúde, acompanhamento do personal, câmera, microfone, fotos, localização e avisos. Você pode retirar a autorização quando quiser. Não vendemos seus dados nem mostramos anúncios."],
    ["Por quanto tempo", "Até você apagar. Excluir a conta remove tudo deste aparelho, a cópia da nuvem, o resumo do personal e o e-mail do cadastro. Parar de compartilhar apaga o resumo na hora, e ele deixa de abrir depois de 90 dias sem uso."],
    ["Seus direitos", "Ver, corrigir, exportar e excluir seus dados, saber com quem eles foram compartilhados e retirar a autorização das limitações físicas quando quiser. Quase tudo isso está em Perfil, Configurações, Privacidade e dados. A exclusão fica no fim das Configurações. Se não resolvermos, você pode reclamar na Autoridade Nacional de Proteção de Dados (ANPD)."],
    ["Contato", empresaTx() || "O responsável pelos dados e o canal de contato ainda serão definidos."]]],
  termos: ["Termos de uso", [
    ["Quem pode usar", "Pessoas com 18 anos ou mais."],
    ["Treino registrado depois", REGRA_MANUAL],
    ["Treino do relógio", "Treinos gravados pelo relógio ou por outro app chegam pelo app Saúde ou pelo Health Connect. Você pode adicionar os desta semana. No dia combinado, contam para a meta e para a sequência, mas não separam valor para a ONG."],
    ["Assinatura", "Começa com 7 dias grátis e renova até você cancelar. O cancelamento é feito na loja do celular e vale ao fim do período pago. Avisamos 2 dias antes do fim do teste e de cada renovação. Se o preço mudar, avisamos antes, e você decide se continua."],
    ["Desistir e pedir reembolso", `Você pode desistir em até 7 dias depois de contratar, como garante o Código de Defesa do Consumidor. O pedido é feito à loja em que você assinou, ${LOJA_NOME}. Depois desse prazo, a loja decide se devolve o valor.`],
    ["Dinheiro para a ONG", "Quem doa é a empresa Pote, e não cada usuário. Os treinos cumpridos de quem apoia uma ONG definem quanto ela recebe, até o teto do plano de cada pessoa no mês. A doação é feita no último dia do mês, com comprovante. No teste grátis não há doação. O valor dos treinos não feitos fica com a empresa Pote."],
    ["Quando um treino conta", regrasContagem()],
    ["Saúde", "O app não substitui médico nem profissional de educação física. Pare se sentir dor, tontura ou falta de ar."],
    ["Foto do prato", "Uma IA estima alimentos, porções e calorias a partir da foto. É uma estimativa, pode errar e não serve para decisões médicas ou de dieta. Envie só fotos de comida, sem pessoas nem documentos. As fotos de prato e de rótulo contam juntas: 1 por dia no Básico e 3 no Pro e no Solidário."],
    ["Quem responde pelo app", empresaTx() || "Os dados da empresa e o contato ainda serão definidos."]]]
};

/* ---------- janelas ---------- */
const dlg = $("#dlg"); let volta = null;
const toastSai = () => { const el = $("#toast"); if (el?.parentNode === dlg) document.body.appendChild(el); };
/* troca o conteúdo da janela sem levar junto o aviso que está dentro dela */
function dlgPoe(titulo, html) { toastSai(); dlg.innerHTML = `<h2 id="dt">${titulo}</h2>${html}`; if (dlg.open && $("#toast")?.hidden === false) toastLugar(); }
function abrir(titulo, html) { if (!dlg.open) volta = sig(document.activeElement); dlgPoe(titulo, html); dlg.setAttribute("aria-labelledby", "dt"); if (!dlg.open) dlg.showModal(); if ($("#toast")?.hidden === false) toastLugar(); dlg.scrollTop = 0; dlg.focus(); mapaAcerta(); }
dlg.addEventListener("close", () => { if (dlg.open) return; toastSai(); pararDitado(); barraFechar(); T.runFim = T.revisaoTreino = T.troca = T.avPick = null; parar(); const f = volta && $(volta); if (f) f.focus(); });
let dlgY = null;
dlg.addEventListener("touchstart", e => { dlgY = dlg.scrollTop <= 0 && e.touches?.length === 1 ? e.touches[0].clientY : null; }, { passive: true });
dlg.addEventListener("touchend", e => { const y = e.changedTouches?.[0]?.clientY; if (dlgY != null && y - dlgY > 90 && !dlg.querySelector(".comida-camera")) dlg.close(); dlgY = null; });
dlg.addEventListener("click", e => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) dlg.close(); } });
const FECHAR = '<button class="btn b2" data-a="fechar">Fechar</button>';
const sig = el => !el || el === document.body || !el.closest || !el.closest("#app") ? null : el.id ? "#" + el.id : el.dataset.a ? `[data-a="${el.dataset.a}"]` + ["v", "e", "i", "k"].filter(k => el.dataset[k] !== undefined).map(k => `[data-${k}="${el.dataset[k]}"]`).join("") : null;
let avisoT, avisoFim;
function limparAviso() {
  clearTimeout(avisoT); clearTimeout(avisoFim);
  $("#aviso").textContent = "";
}
const dizer = t => {
  limparAviso();
  avisoT = setTimeout(() => {
    $("#aviso").textContent = t;
    avisoFim = setTimeout(limparAviso, 4500);
  }, 60);
};

/* ---------- desenhar ---------- */
const escuroSis = matchMedia("(prefers-color-scheme: dark)");
/* a letra segue a escolhida no celular (o app manda em poteNativo.letra), de 100% a 200%: acima disso as palavras já não cabem na tela */
function letra() {
  const h = document.documentElement; h.style.fontSize = S.fonte * Math.max(1, +window.poteNativo?.letra || 1) + "%";
  if (typeof getComputedStyle !== "function") return;
  let px = parseFloat(getComputedStyle(h).fontSize); if (px > 32) h.style.fontSize = (px = 32) + "px";
  /* "grande" troca as fileiras por linhas: vale a partir de 125%, ou antes, quando a letra cresce num celular estreito */
  h.classList.toggle("grande", px >= 20 || px > 16 && window.innerWidth / px < 21);
  h.classList.toggle("enorme", px >= 20 && window.innerWidth / px < 16);   // perto de 200%: nem três colunas cabem
}
window.poteLetra = v => { if (window.poteNativo) window.poteNativo.letra = v; letra(); window.dispatchEvent(new Event("resize")); };   // o resize põe as roletas do iPhone no lugar novo
/* em aparelho com menos de 320 pontos de largura (dobrável fechado), a tela é montada com 320 e o celular encolhe para caber */
function larguraMinima() {
  const m = document.querySelector?.('meta[name="viewport"]'); if (!m?.setAttribute || !window.screen?.width) return;
  const c = screen.width < 320 ? "width=320,viewport-fit=cover" : "width=device-width,initial-scale=1,viewport-fit=cover";
  if (m.getAttribute("content") !== c) m.setAttribute("content", c);
}
larguraMinima(); window.addEventListener?.("resize", () => { larguraMinima(); letra(); });
function tema() { const t = temaFixo || (S.tema === "sistema" ? (window.poteNativo?.escuro ?? escuroSis.matches ? "escuro" : "claro") : S.tema); document.documentElement.dataset.tema = t; letra(); }
/* título numa linha só: se não cabe no tamanho grande, usa o médio; se nem assim, quebra */
function cabeTitulo(m) {
  const h = m.querySelector?.("h1:not(.sr)"); if (!h?.classList || !h.clientWidth) return;
  if (h.scrollWidth > h.clientWidth + 1) { h.classList.add("menor"); if (h.scrollWidth > h.clientWidth + 1) h.classList.add("livre"); }
}
/* a barra de status (hora, sinal e bateria) tem a cor do fundo da tela */
function corStatus() {
  if (typeof getComputedStyle !== "function") return;
  const c = getComputedStyle(document.documentElement).getPropertyValue("--fundo").trim(), m = document.querySelector('meta[name="theme-color"]');
  if (c && m && m.content !== c) m.content = c;
  if (window.poteNativo) avisaApp({ tipo: "tema", escuro: document.documentElement.dataset.tema === "escuro", doCelular: S.tema === "sistema" });
}
/* o teclado do celular cobre a página sem avisar: medimos o que sobrou da tela */
if (window.visualViewport?.addEventListener) {
  let largo = 0, cheio = 0, tinha = false;
  const vv = window.visualViewport, mede = () => {
    /* no Android, é a página que encolhe quando o teclado abre: guardamos a altura inteira */
    if (window.innerWidth !== largo) { largo = window.innerWidth; cheio = 0; }
    cheio = Math.max(cheio, window.innerHeight);
    const alto = Math.max(0, Math.round(window.innerHeight - vv.height)), e = document.activeElement;
    const abriu = alto > 120 && vv.scale < 1.05 && !!e?.matches?.("input,textarea,[contenteditable]"), R = document.documentElement;
    R.classList.toggle("encolheu", cheio - window.innerHeight > 120 && !!e?.matches?.("input,textarea,[contenteditable]")); R.style.setProperty("--cheio", cheio + "px");
    R.style.setProperty("--teclado", abriu ? alto + "px" : "0px");
    if (abriu !== R.classList.contains("teclado")) R.classList.toggle("teclado", abriu);
    /* ao abrir, o campo sobe para a vista; na busca, para o alto, com os resultados embaixo */
    const agora = abriu || R.classList.contains("encolheu"), busca = e?.type === "search";
    if (agora && !tinha && !$("#tela>.qrod")) requestAnimationFrame(() => e.scrollIntoView({ block: busca ? "start" : "center" }));
    tinha = agora;
    if (abriu) { if (window.scrollY) window.scrollTo(0, 0); e.scrollIntoView({ block: "nearest" }); }
  };
  vv.addEventListener("resize", mede); vv.addEventListener("scroll", mede); mede();
}
/* no iPhone, o estado apertado só funciona se a página escutar o toque */
document.addEventListener("touchstart", () => {}, { passive: true });
escuroSis.addEventListener("change", () => { tema(); corStatus(); });
/* o app avisa quando o celular muda de claro para escuro. Na abertura, a página do Android ainda não sabia e piscava clara */
window.poteTema = v => { if (window.poteNativo) window.poteNativo.escuro = v; tema(); corStatus(); };
const ABAS = [["inicio", "Início"], ["treino", "Treino"], ["amigos", "Amigos"], ["calorias", "Calorias"], ["perfil", "Perfil"]];
/* as páginas do Progresso ficam dentro do Perfil */
const abaDaTela = t => t === "progresso" ? "perfil" : t;
const abaDe = k => abaDaTela(S.tela) === k || (k === abaDaTela(planosOrigem()) && S.tela === "planos") || (k === abaDaTela(S.semDe) && S.tela === "semana") || (k === "inicio" && (S.tela === "treinei" || S.tela === "avulso")) || (k === "calorias" && S.tela === "prato") || (k === "treino" && (S.tela === "acad" || S.tela === "pers" || S.tela === "explorar" || S.tela === "rapido"));
const abaAtual = () => (ABAS.find(([k]) => abaDe(k)) || [])[0];
/* No app do Expo com a barra de abas nativa, cada aba é uma cópia da página. Só a aba visível grava;
   ao aparecer, ela relê o estado salvo pelas outras. A barra da página fica escondida. */
const NATIVO_ABAS = !!window.poteNativo?.abas;
/* em telas de menos de 320 pontos, a página é desenhada em 320 e reduzida: o que o app põe por cima usa os pontos da tela */
const escalaTela = () => window.screen?.width < 320 ? screen.width / innerWidth : 1;
let ultAviso = {}, abaAcesa = null, jaAcendeu = false, ensaiando = false;
function avisaApp(m, sempre) { if (ensaiando) return; const k = JSON.stringify(m); if (!sempre && ultAviso[m.tipo] === k) return; ultAviso[m.tipo] = k; try { window.ReactNativeWebView?.postMessage(k); } catch (e) {} }
/* janela aberta: o app escurece também a faixa do relógio */
if (NATIVO_ABAS && typeof MutationObserver === "function") new MutationObserver(() => { if (!window.poteInativo) avisaApp({ tipo: "veu", vis: !!dlg.open }); }).observe(dlg, { attributes: true, attributeFilter: ["open"] });
/* a câmera do treino é do app, numa janelinha por cima da página. A página só diz se ela deve estar aberta, a altura da barra do
   descanso (para não cobri-la) e se há uma folha na frente. Quem grava, salva na galeria e fecha é o app, que conta por poteGravacao */
function gravadorAcerta() {
  if (!podeGravar() || window.poteInativo) return;
  if (!S.wk) T.gravador = null;
  const d = $("#desc"), t = d && !d.hidden && d.getBoundingClientRect?.().top;
  avisaApp(T.gravador ? { tipo: "gravar", abre: true, folha: !!dlg.open, base: t > 0 ? Math.round((innerHeight - t) * escalaTela()) : 0 } : { tipo: "gravar", abre: false });
}
const GRAV_TX = { salvo: "Vídeo salvo na galeria", limite: "A gravação parou nos 10 minutos. O vídeo está na galeria", erro: "A gravação parou. Tente de novo", naosalvou: "O vídeo não foi salvo. Veja se há espaço no celular" };
const GRAV_BLOQ = { semcamera: ["A câmera está bloqueada", "Para gravar o treino, permita a câmera nos ajustes do celular."], semgaleria: ["A galeria está bloqueada", "O vídeo fica na sua galeria. Permita adicionar fotos nos ajustes do celular."] };
window.poteGravacao = e => {
  if (e === "aberta" || e === "fechada" || GRAV_BLOQ[e]) {
    const antes = T.gravador; T.gravador = e === "aberta" && S.wk ? "aberta" : null;
    if (window.poteInativo) return;
    if (antes !== T.gravador) desenhar(); else gravadorAcerta();
    if (GRAV_BLOQ[e]) abrir(GRAV_BLOQ[e][0], `<p class="mt">${GRAV_BLOQ[e][1]}</p><button class="btn" data-a="lembAjustes">Abrir ajustes</button>${FECHAR}`);
  } else if (GRAV_TX[e]) { if (window.poteInativo) T.gravRecado = GRAV_TX[e]; else dizer(GRAV_TX[e]); }
};
/* a câmera do celular para fotografar aparelhos não abre com a do treino ligada */
document.addEventListener("click", e => { if (T.gravador && e.target.closest?.("input[capture]")) { T.gravador = null; gravadorAcerta(); } }, true);
if (typeof MutationObserver === "function") new MutationObserver(() => fundaAcerta()).observe(dlg, { attributes: true, attributeFilter: ["open"] });
if (typeof MutationObserver === "function") new MutationObserver(gravadorAcerta).observe(dlg, { attributes: true, attributeFilter: ["open"] });
window.poteAba = (t, ativa) => {
  window.poteNativo.aba = t;
  clearTimeout(mapaFolga);
  if (!ativa) { abaAcesa = null; gpsGuarda(); window.poteInativo = true; gpsAcerta(); mapaFolga = setTimeout(mapaSolta, 20000); return; }
  /* no iPhone, o app avisa "carregou" a cada passo do histórico. Com a aba já aberta, o que está na tela vale mais que o
     guardado: reler apagava o começo do cadastro, que só é guardado depois da idade, e o Continuar voltava ao objetivo */
  if (abaAcesa === t) return;
  const estavaParada = window.poteInativo, abriuApp = !jaAcendeu && t === "inicio";
  abaAcesa = t; jaAcendeu = true; window.poteInativo = false; ultAviso = {};
  if (estavaParada) ler();
  /* cada aba é uma cópia da página: a parte do Perfil que a outra aba pediu (Ver impacto) vem guardada */
  if (t === "perfil" && S.psIr != null) { T.ps = PSEC[S.psIr] ? S.psIr : null; T.aluno = null; S.psIr = null; gravar(); }
  else if (t === "perfil" && S.psDe) { S.psDe = null; gravar(); }
  if (T.gravRecado) { dizer(T.gravRecado); T.gravRecado = null; }
  /* o cadastro terminou em outra aba: a marca dele no histórico desta aba faria o primeiro Voltar não funcionar */
  if (!S.q && window.history?.state?.[HIST_Q]) window.history.replaceState({ [HIST_ABA]: t }, "");
  /* o app fechou no editor de treino e abriu de novo no Início: desenhar pede a aba Treino, onde o editor continua */
  if (!S.q && abaAtual() !== t && !(abriuApp && S.tela === "pers")) AC.ir({ v: t, historico: false }); else desenhar();
  window.poteSaudeVer?.();
};
/* monta outra aba fora da vista, para o app já deixá-la desenhada antes do primeiro toque. Nada é guardado, avisado nem animado,
   e a tela de agora volta como estava. Só com o app parado: sem treino, janela, cadastro ou campo aberto */
window.poteEnsaia = (t, usa) => {
  if (!S.ob || S.q || S.wk || S.run || S.fimT || dlg.open || ensaiando || window.poteInativo || !jaAcendeu || precisaConta() || precisaDiasMes()) return false;
  if (abaAcesa === t || S.tela !== abaAcesa || campoDeTexto(document.activeElement)) return false;
  const m = $("#tela"), novo = m.cloneNode(false), app = $("#app"), casca = ["header", "#cenario", "nav"].map(c => [$(c), $(c).innerHTML]), classe = app.className;
  const antes = { tela: S.tela, sub: { ...S.sub }, tipoRun: S.tipoRun }, temp = { ...T };
  ensaiando = window.poteInativo = true; novo.classList.remove("rolavel"); m.replaceWith(novo); S.tela = t;
  try { if (t === "treino" && !T.trAuto) treinoDeHoje(); desenhar(true); usa(); }
  finally {
    Object.assign(S, antes); for (const k in T) if (!(k in temp)) delete T[k]; Object.assign(T, temp);
    novo.replaceWith(m); casca.forEach(([e, h]) => { e.innerHTML = h; }); app.className = classe;
    ensaiando = window.poteInativo = false; rolarAcerta();
  }
  return true;
};
/* botão Voltar do Android: fecha a folha, volta uma tela, vai ao Início e só então sai do app */
window.poteVoltar = () => {
  if (dlg.open) { const f = $('[data-a="fechar"]', dlg); if (f) f.click(); else dlg.close(); return; }
  const visivel = e => e.getClientRects().length > 0;
  const b = $$('#tela button[aria-label^="Voltar"], #tela .rtopo button[data-a$="Cancel"]').find(visivel);
  if (b) return b.click();
  if (S.ob && !S.q) {
    if (!ABAS.some(([k]) => k === S.tela)) return window.history.back();
    if (S.tela !== "inicio") return avisaApp({ tipo: "aba", t: "inicio" }, true);
  }
  avisaApp({ tipo: "sair" }, true);
};
function protegerSaidaFicha(e) {
  if (S.tela !== "pers" || S.q) return;
  e.preventDefault();
  e.returnValue = "";
}
/* O SVG pode crescer na vertical. Compensa apenas a escala dos rótulos, em torno do meio de cada texto.
   É um atributo do SVG, e não CSS: o Safari erra o transform-origin de texto e levava as datas para dentro do gráfico */
const rotuloSemEsticar = (y, escala) => `matrix(1 0 0 ${escala} 0 ${(y - 4) * (1 - escala)})`;
const observaGraficosEvolucao = typeof ResizeObserver === "function" ? new ResizeObserver(entradas => {
  entradas.forEach(({ target, contentRect: { width, height } }) => {
    if (!width || !height) return;
    const caixa = target.viewBox.baseVal;
    const proporcao = (width / caixa.width) / (height / caixa.height);
    target.querySelectorAll("text").forEach(t => t.setAttribute("transform", rotuloSemEsticar(+t.getAttribute("y"), proporcao)));
  });
}) : null;
/* com um treino em andamento, as outras abas têm o caminho de volta para ele */
function treinoAberto() {
  const k = treinoAtivo(); if (!k || !["amigos", "calorias", "perfil", "progresso"].includes(S.tela)) return "";
  return `<button class="andando" data-a="hojeIr" data-v="${k}">${ativIco(k)}<span><b>${esc(S.wk?.nome || S.run?.nome || ativNome(k))}</b><small id="andTx">${andandoTx()}</small></span>${I.seta}</button>`;
}
function desenhar(topo) {
  const emEdicao = S.tela === "pers" && !S.q;
  if (emEdicao !== !!T.protegeSaidaFicha && window.removeEventListener) {
    if (emEdicao) window.addEventListener("beforeunload", protegerSaidaFicha);
    else window.removeEventListener("beforeunload", protegerSaidaFicha);
    T.protegeSaidaFicha = emEdicao;
  }
  if (topo) T.calN = 0;   // a lista de alimentos recomeça do começo
  if (S.tela === "impacto") { S.tela = "perfil"; T.ps = "impacto"; }   // estado salvo antes da aba Calorias
  if (S.tela === "progresso" && !PROG_PAG[S.sub.progresso]) { S.tela = "perfil"; S.sub.progresso = "semana"; T.ps = T.aluno = null; }   // o resumo do Progresso mora no Perfil
  acertaCalendario();
  tema(); const m = $("#tela"), y = m.scrollTop, f = sig(document.activeElement), qz = !S.ob || S.q, conta = precisaConta();
  $("header").innerHTML = `${MARCA}${MARCA_NOME}${qz ? "" : `<span class="ong">${ONGS[S.ong].nome}</span>`}`;
  const faixa = '<button class="lk sobrev" data-a="sobre">' + (modoDemo === "exemplo" ? "Conta de exemplo" : simAnos ? "Dados simulados" : modoDemo ? "Plano de demonstração" : "Protótipo") + (calFixo() ? ' · dia simulado: ' + diaMes(DATA_TREINO_ISO) : '') + '</button>'
    + (simAnos ? '<button class="lk" data-a="simZera">Recomeçar</button><button class="lk" data-a="sairDemo">Sair</button>' : modoDemo ? '<button class="lk" data-a="sairDemo">Sair da demonstração</button>' : "");
  const semTopo = !qz && (LOJA || S.tela !== "perfil" || !!T.ps);   // aviso de protótipo e dia simulado só no Perfil
  $("#app").classList.toggle("so-faixa", !qz && !semTopo);
  $("#app").classList.toggle("sem-topo", semTopo);
  $("#app").classList.toggle("em-conta", conta);
  /* no meio do plano, só a pergunta: logo e aviso de protótipo ficam na abertura */
  const meio = !!qz && !conta && S.q && !naAbertura() && !modoDemo;
  $("#app").classList.toggle("sem-topo", semTopo || meio);
  $("#cenario").innerHTML = LOJA || semTopo || conta || meio ? "" : faixa;
  const mes = !qz && precisaDiasMes();
  const fim = !qz && !mes && fimAtivo();
  m.innerHTML = conta ? contaTela() : qz ? (S.q ? questionario() : "") : mes ? diasMesTela() : fim ? fimTela() : V[S.tela]();
  if (!qz && !mes && !fim) m.insertAdjacentHTML?.("afterbegin", treinoAberto());
  if (observaGraficosEvolucao) {
    observaGraficosEvolucao.disconnect();
    m.querySelectorAll("svg.evol-graf").forEach(g => observaGraficosEvolucao.observe(g));
  }
  const nv = $("nav"); nv.hidden = !!qz || mes || fim;
  nv.innerHTML = ABAS.map(([k, l]) => `<button data-a="ir" data-v="${k}" ${abaDe(k) ? 'aria-current="page"' : ""}>${I[k]}${l}</button>`).join("");
  if (NATIVO_ABAS && !window.poteInativo) {
    avisaApp({ tipo: "barra", vis: !nv.hidden });
    const a = abaAtual(); if (!qz && a && a !== window.poteNativo.aba) { if (a === "perfil") { S.psIr = T.ps || ""; gravar(); } avisaApp({ tipo: "aba", t: a }); }
    if (LEMB_NATIVO && !modoDemo && !qz) { lembMarcas(); avisaApp({ tipo: "lembretes", lista: lembretesLista(), pedir: false }); }
    if (window.poteNativo.widget && !modoDemo && !S.q) avisaApp({ tipo: "widget", quadros: widgetQuadros() });
  }
  gpsAcerta(); mapaAcerta();
  descanso(); barra(); corStatus(); gravadorAcerta();
  rolarAcerta(); m.scrollTop = topo ? 0 : y; rolasPosiciona(); rolasAoApp(true); rolarVe();
  cabeTitulo(m);
  if (ensaiando) return void amigosDepois();
  if (topo) { const h = $("h1", m); if (h) h.focus({ preventScroll: true }); } else { const q = f && $(f); if (q) q.focus({ preventScroll: true }); }
  T.irImp = false; fundaAcerta();
  acadDepois(); amigosDepois(); caloriasDepois(); animar(); PORQ.anima(); if (!fim) T.flash = T.novoG = T.novoR = null;
  if (T.avaria && !dlg.open && !window.poteInativo) { T.avaria = false;
    abrir("Não deu para abrir seus dados", `<p class="mt">O que estava guardado neste aparelho estragou. Deixamos uma cópia dele aqui, sem apagar nada.</p><p class="mt">Se você tem uma cópia dos dados, dá para voltar por ela.</p><button class="btn" data-a="copiaRec">Recuperar meus dados</button><button class="btn b2" data-a="fechar">Começar de novo</button>`); }
  if (!qz && !mes && !fim && !dlg.open && !window.poteInativo) avisaAberto() || avisaBuraco() || S.tela !== "pers" && linkAbre() || S.tela === "inicio" && !treinoAtivo() && (avisaVirada() || avisaPerdas());
}
/* o círculo que rola: seta para baixo enquanto a tela (ou a janela) ainda desce, seta para cima no fim.
   No fim sobra um vão do tamanho dele, para não cobrir o último botão; com rodapé preso, o vão fica antes do rodapé */
const ROLAR_MIN = 21, ROLAR_DIST = 8, rolarVaos = new WeakMap(), ROLAR_PRESO = ".qrod,.rbarra,.vrod";
let rolarEl = null, rolarQuadro = 0;
const rolarCaixa = () => dlg.open ? dlg : $("#tela");
const rolarTira = () => $$("#tela,.rolavao").forEach(x => { x.classList.remove("rolavel", "rolavao"); rolarVaos.delete(x); });
function rolarAcerta() {
  const c = rolarCaixa(); if (!(c?.scrollHeight > 0) || !c.getBoundingClientRect) return;
  const R = document.documentElement.classList, preso = [...c.querySelectorAll(ROLAR_PRESO)].filter(x => getComputedStyle(x).position === "sticky").at(-1);
  if (preso && c.classList.contains("rolavel")) { c.classList.remove("rolavel"); rolarVaos.delete(c); }
  const alvo = preso || c, classe = preso ? "rolavao" : "rolavel", tem = alvo.classList.contains(classe);
  const alcance = c.scrollHeight - c.clientHeight - (tem ? rolarVaos.get(alvo) || 0 : 0);
  const vale = alcance > ROLAR_MIN && !R.contains("teclado") && !R.contains("encolheu") && !c.querySelector(".comida-camera");
  if (vale && !tem) { const antes = c.scrollHeight; alvo.classList.add(classe); rolarVaos.set(alvo, c.scrollHeight - antes); }
  else if (tem && alcance <= ROLAR_MIN) { alvo.classList.remove(classe); rolarVaos.delete(alvo); }
  if (!rolarEl) { if (!vale) return; rolarEl = document.createElement("button"); rolarEl.id = "rolar"; rolarEl.type = "button"; rolarEl.dataset.a = "rolar"; rolarEl.innerHTML = ic('<path d="M12 5v14M6 13l6 6 6-6"/>'); }
  rolarEl.hidden = !vale; if (!vale) return;
  const casa = dlg.open ? dlg : $("#app"); if (rolarEl.parentNode !== casa) casa.appendChild(rolarEl);
  const r = c.getBoundingClientRect(), raiz = getComputedStyle(document.documentElement), [abas, pe] = ["--pad-abas", "--pe"].map(k => parseFloat(raiz.getPropertyValue(k)) || 0);
  /* sempre a ROLAR_DIST do que está embaixo: a barra de abas (medida, em cada sistema), o botão preso ou a borda da tela */
  const chao = Math.min(r.bottom, innerHeight - Math.max(abas, pe)), base = Math.min(chao, preso ? preso.getBoundingClientRect().top : Infinity) - ROLAR_DIST;
  rolarEl.style.left = Math.round(r.left + r.width / 2 - 24) + "px"; rolarEl.style.top = Math.round(base - 48) + "px";
  const fim = c.scrollTop + c.clientHeight >= c.scrollHeight - 8;
  rolarEl.classList.toggle("sobe", fim); rolarEl.setAttribute("aria-label", fim ? "Voltar ao começo" : "Descer a página");
}
const rolarVe = () => { if (!rolarQuadro && typeof requestAnimationFrame === "function") rolarQuadro = requestAnimationFrame(() => { rolarQuadro = 0; rolarAcerta(); }); };
function rolarVai() {
  const c = rolarCaixa(), sobe = rolarEl?.classList.contains("sobe");
  c.scrollTo?.({ top: sobe ? 0 : c.scrollTop + c.clientHeight * .8, behavior: calmo.matches ? "auto" : "smooth" });
}
if (typeof MutationObserver === "function") { const o = new MutationObserver(rolarVe), q = { childList: true, subtree: true, attributes: true, attributeFilter: ["open", "hidden"] }; o.observe($("#tela"), q); o.observe(dlg, q); }
if (typeof ResizeObserver === "function") { const o = new ResizeObserver(rolarVe); o.observe($("#tela")); o.observe(dlg); }
["scroll", "load", "animationend", "transitionend"].forEach(t => document.addEventListener(t, rolarVe, { capture: true, passive: true }));
window.addEventListener("resize", rolarVe); document.fonts?.ready?.then(rolarVe);
/* marcar uma série muda pouca coisa: a tela é montada na memória e só os pedaços diferentes são trocados. O resultado é o mesmo de desenhar() */
function trocaDiferente(a, b) {
  if (a.isEqualNode(b)) return;
  if (a.nodeType === 3 && b.nodeType === 3) { a.nodeValue = b.nodeValue; return; }
  if (a.nodeName !== b.nodeName || a.nodeType !== 1 || a.nodeName === "svg") return a.replaceWith(b);   // o desenho entra novo, para a animação dele recomeçar
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  for (const { name, value } of b.attributes) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  const x = [...a.childNodes], y = [...b.childNodes]; let fim = null;
  while (x.length && y.length && x[0].isEqualNode(y[0])) { x.shift(); y.shift(); }
  while (x.length && y.length && x.at(-1).isEqualNode(y.at(-1))) { fim = x.pop(); y.pop(); }
  if (x.length === y.length) return x.forEach((n, i) => trocaDiferente(n, y[i]));
  y.forEach(n => a.insertBefore(n, fim)); x.forEach(n => n.remove());
}
function desenharSerie() {
  const m = $("#tela"); if (!m.isEqualNode || S.tela !== "treino" || !S.wk || S.q || !S.ob || !m.querySelector(".tr") || diaDoApp() !== DATA_TREINO_ISO) return desenhar();
  const novo = m.cloneNode(false), f = sig(document.activeElement); novo.innerHTML = V.treino();
  trocaDiferente(m, novo);
  /* o que foi digitado e desfeito: o campo mostra o que está guardado */
  m.querySelectorAll("input").forEach(c => { if (c.value !== c.defaultValue) c.value = c.defaultValue; });
  rolarAcerta(); descanso(); cabeTitulo(m); animar(); T.flash = null;
  if (f && (!document.activeElement || document.activeElement === document.body)) $(f)?.focus({ preventScroll: true });
}
/* faixa de sem internet, nas telas todas */
const semNet = () => { const el = $("#semnet"); if (el) el.hidden = navigator.onLine !== false; };
["online", "offline"].forEach(q => window.addEventListener?.(q, semNet)); semNet();
/* resposta ao toque e animação da anilha do topo */
const calmo = matchMedia("(prefers-reduced-motion: reduce)");
/* no iPhone a página não pode vibrar: quem vibra é o app, com a força que a duração pede.
   Reduzir Movimento não corta a vibração: no iPhone, ela tem o próprio ajuste, em Sons e Tato */
const vibrar = p => { if (window.poteNativo?.tatil) { if (p) avisaApp({ tipo: "tatil", ms: p }, true); return; } try { const u = navigator.userActivation; if (!calmo.matches && navigator.vibrate && (!u || u.hasBeenActive)) navigator.vibrate(p); } catch (e) { } };
function reage(sel, c) { const g = $(sel); if (!g) return; g.classList.remove(c); void g.getBoundingClientRect(); g.classList.add(c); clearTimeout(g._t); g._t = setTimeout(() => g.classList.remove(c), 1000); }
function animar() {
  if ($(".vivo") && !T.porcoVisto) { T.porcoVisto = true; reage(".vivo .pc", "entra"); reage(".vivo .sb", "entra"); }
  /* a moeda do treino cai uma vez só: voltar à tela não repete */
  if ($(".ganha") && S.fimT) { const o = S.fimT.o; clearTimeout(T.moedaT); T.moedaT = setTimeout(() => { T.moedaV = o; }, 2600); }
  const o = $(".mini .ouro"); if (o) requestAnimationFrame(() => requestAnimationFrame(() => o.style.transform = `translateY(${o.dataset.y}px)`));
}
/* o aviso rápido sobe quando a barra do descanso aparece, para não cobri-la */
const deskH = d => { gravadorAcerta(); const st = $("#toast")?.style, t = !d.hidden && d.getBoundingClientRect?.().top, v = t > 0 ? Math.round(innerHeight - t + 12) + "px" : ""; if (st?.setProperty && st.getPropertyValue("--toast-b") !== v) st.setProperty("--toast-b", v); };
/* o app pede ao celular um aviso para o fim do descanso; em 0, o aviso é cancelado */
const avisaDescanso = () => { if (!window.poteNativo?.descanso) return; const vai = S.rest && S.wk && S.rest > Date.now(); avisaApp({ tipo: "descanso", em: vai ? S.rest : 0, corpo: vai && proxSerTx() || "" }); };
const andandoTx = () => S.run?.st === "pausado" ? "Treino pausado" : S.wk && S.rest > Date.now() ? `Descanso ${mmss(Math.ceil((S.rest - Date.now()) / 1000))}` : "Treino em andamento";
function descanso() {
  avisaDescanso(); const an = $("#andTx"); if (an) an.textContent = andandoTx();
  const d = $("#desc"), r = S.rest && S.wk && S.tela === "treino" && FICHAS[S.sub.treino] ? (S.rest - Date.now()) / 1000 : 0;
  if (r <= 0) { if (S.rest && S.wk && Date.now() >= S.rest) { S.rest = null; salvar(); vibrar([30, 80, 30]); dizer("Descanso terminado"); } if (!d.hidden) { d.hidden = true; d.innerHTML = ""; deskH(d); } return; }
  if (d.hidden) { d.hidden = false; d.innerHTML = '<svg class="anel" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24"/><circle id="dfc" cx="28" cy="28" r="24" pathLength="100"/><circle id="df" cx="28" cy="28" r="24" pathLength="100"/></svg><div><span class="num" id="dn"></span><span class="s p2 dprox" id="dprox"></span></div><div class="bs"><button data-a="rs" data-v="-15" aria-label="Menos 15 segundos">−15 s</button><button data-a="rs" data-v="15" aria-label="Mais 15 segundos">+15 s</button><button class="pr" data-a="rs" data-v="0" aria-label="Pular o descanso">Pular</button></div>'; const p = proxSerTx(), dp = $("#dprox"); if (dp) dp.textContent = p ? `Próxima: ${p}` : ""; }
  deskH(d); $("#dn").textContent = mmss(Math.ceil(r)); $("#dfc").style.strokeDashoffset = $("#df").style.strokeDashoffset = 100 - Math.min(100, r * 1000 / (S.restTot || r * 1000) * 100);
}
function barra() {
  if (self !== top) return;
  const b = (a, v, l, on) => `<button data-a="${a}" data-v="${v}" aria-pressed="${on}">${l}</button>`, duo = qs.has("lado");
  $("#demo").innerHTML = (duo ? "" : b("tema", "sistema", "Tema do aparelho", S.tema === "sistema") + b("tema", "claro", "Claro", S.tema === "claro") + b("tema", "escuro", "Escuro", S.tema === "escuro"))
    + b("fonte", S.fonte === 100 ? 150 : 100, "Texto 150%", S.fonte === 150) + b("duo", "", "Lado a lado", duo)
    + '<button data-a="contaNova">Montar plano (demonstração)</button><button data-a="reiniciar">Conta de exemplo</button><button data-a="simAbre">3 anos de dados</button>'
    + (modoDemo ? '<button data-a="sairDemo">Sair da demonstração</button>' : "");
}
let kmAntes = -1;
setInterval(() => {
  if (window.poteInativo) return;
  /* virou o dia com o app aberto: redesenha, sem atrapalhar quem está digitando ou com uma folha aberta */
  if (diaDoApp() !== DATA_TREINO_ISO && !dlg.open && !campoDeTexto(document.activeElement)) desenhar();
  if (T.crono?.t0) { const c = T.crono, sg = Math.floor((Date.now() - c.t0) / 1000), el = $("#crn"); if (el) el.textContent = mmss(sg); if (c.meta && sg >= c.meta && !c.vib) { c.vib = true; vibrar([30, 80, 30]); dizer(`Meta de ${descTx(c.meta)} batida`); } }
  if (S.wk && S.tela === "treino") { const r = $("#rel"); if (r) r.textContent = mmss(tempoWk()); if (S.wk.aula) { const st = $("#aula-st"), tx = aulaFalta(); if (st && st.textContent !== tx) st.textContent = tx; } }
  if (S.wk && S.rest) descanso();
  if (S.run?.cont) {
    if (Date.now() >= S.run.anc) { delete S.run.cont; salvar(); if (S.tela === "treino") desenhar(); dizer("Gravando"); }
    else { const st = $("#rst"), tx = `Começa em ${runCont()}`; if (st && !st.textContent.endsWith(tx)) st.innerHTML = I.relogio + tx; }
  }
  if (runVe() && !campoDeTexto(document.activeElement)) desenhar();
  if (S.run) {
    gpsAcerta();
    const t = tempoRun(), c = runMedida(t), kc = cK(), m = cDist(kc, t), k = Math.floor(c.m / 1000);
    if (S.run.st === "gravando" && t >= RUN_MAX) { S.run.t = t; S.run.st = "pausado"; S.run.auto = true; salvar(); if (S.tela === "treino") desenhar(); return; }
    const et = $("#etapa-tempo"); if (et) { const tx = etapaTempoTx(); if (tx && et.textContent !== tx) et.textContent = tx; }
    etapaAnda();
    if (kmAntes >= 0 && k > kmAntes && !cRegra(kc).tempo && kc !== "natacao") { vibrar([20, 60, 20]); dizer(`Km ${k} concluído em ${mmss(c.sp[k - 1])}`); } kmAntes = k;
    const ki = $("#kmi"); if (ki) ki.textContent = km2(c.m);
    const d = $("#rd"), po = (id, v) => { const e = $(id); if (e) e.textContent = v; }; if (d) { d.textContent = cMostra(kc, t, m); po("#rt", mmss(tempoNoModo(kc, t))); po("#rp", cRitmo(kc, t, m)); po("#rk", ritmoV(c.resto, c.m % 1000)); const mt = $("#rmeta"), mh = rMeta(t, m); if (mt && mh !== rMetaEst) { if (cConta(kc, t, m) && rMetaEst.includes("para contar")) dizer("Já conta na semana"); mt.innerHTML = rMetaEst = mh; } const rf = $("#rf"); if (rf) rf.setAttribute("stroke-dasharray", `${Math.min(100, m / LAP * 100)} 200`); }
  }
}, 500);

