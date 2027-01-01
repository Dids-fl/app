/* ---------- desenhos ---------- */
const ic = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  inicio: ic('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
  treino: ic('<path d="M3 12h2M19 12h2M9 12h6M5 8v8M9 6v12M15 6v12M19 8v8"/>'),
  progresso: ic('<path d="M4 20h16M6 16l4-5 4 3 5-8"/>'),
  impacto: ic('<path d="M7 9h10M8 9c-2 1-3 3-3 5v3a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4v-3c0-2-1-4-3-5"/><circle cx="12" cy="4" r="1.6" fill="currentColor" stroke="none"/>'),
  calorias: ic('<path d="M17.96 10.8A8 8 0 1 0 11.3 17.89"/><circle cx="10" cy="10" r="4"/><rect x="12.5" y="13.5" width="10" height="8" rx="2"/><path d="M15.5 13.5l1-1.5h2l1 1.5"/><circle cx="17.5" cy="17.5" r="1.8"/>'),
  perfil: ic('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/>'),
  check: ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.6),
  traco: ic('<path d="M7 12h10"/>'),
  relogio: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  sino: ic('<path d="M6 10a6 6 0 0 1 12 0c0 5.5 2 7 2 7H4s2-1.5 2-7z"/><path d="M10 20.5a2.3 2.3 0 0 0 4 0"/>'),
  vazio: ic('<circle cx="12" cy="12" r="8.5"/>'),
  certo: ic('<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.8 2.8L16 9.8"/>'),
  marcado: ic('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none"/>'),
  caixa: ic('<rect x="4" y="4" width="16" height="16" rx="4"/>'),
  caixaOk: ic('<rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor"/><path d="M8 12.3l2.8 2.8L16 9.8" stroke="var(--sup)"/>'),
  voltar: ic('<path d="M15 5l-7 7 7 7"/>'),
  predio: ic('<path d="M7 1.5v6M17 1.5v6M4.5 3v3M19.5 3v3M7 4.5h10M3 22V11h18v11M1.5 22h21M9.5 22v-6h5v6"/>', 1.7),
  tirar: ic('<path d="M6 6l12 12M18 6 6 18"/>'),
  perigo: ic('<path d="M12 4 21.5 20h-19z" fill="currentColor"/><path d="M12 10v4.4M12 17.2v.01" stroke="var(--sup)" stroke-width="2.2"/>'),
  mais: ic('<path d="M12 5v14M5 12h14"/>'),
  pontos: ic('<path d="M12 5.5v.01M12 12v.01M12 18.5v.01"/>', 3.2),
  nota: ic('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h7M14 3l5 5v4M14 3v5h5M18 15v6M15 18h6"/>'),
  desce: ic('<path d="M7 10l5 5 5-5"/>'),
  sobe: ic('<path d="M7 14l5-5 5 5"/>'),
  troca: ic('<path d="M4 8h13l-3-3M20 16H7l3 3"/>'),
  marca: ic('<path d="M7 4h10v16l-5-4-5 4z"/>'),
  editar: ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  camera: ic('<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/>'),
  refCafe: ic('<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10.5h1.5a2.5 2.5 0 0 1 0 5H17M8.5 3.5v2.5M12.5 3.5v2.5"/>'),
  refAlmoco: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  refLanche: ic('<path d="M12 7.5c-2-1.5-6.5-1-7.2 2.8-.7 3.8 1.6 8.6 4.2 9.6 1.2.5 2 .1 3-.4 1 .5 1.8.9 3 .4 2.6-1 4.9-5.8 4.2-9.6C18.5 6.5 14 6 12 7.5z"/><path d="M12 7.5c0-2 1-3.5 3-4.2"/>'),
  refJantar: ic('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  lupa: ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>'),
  teclado: ic('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h1M9.5 10h1M13 10h1M16.5 10h1M6 14h1M17 14h1M9.5 14h5"/>'),
  mic: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'),
  info: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>'),
  calendario: ic('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
  marcaTira: ic('<path d="M7 4h10v16l-5-4-5 4z"/><path d="M4 3l16 18"/>'),
  estrela: ic('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
  mapa: ic('<path d="M12 21s-6.5-5.4-6.5-10.2a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="10.8" r="2.3"/>'),
  play: ic('<circle cx="12" cy="12" r="8.5"/><path d="M10 8.6l5 3.4-5 3.4z" fill="currentColor"/>'),
  meta: ic('<circle cx="12" cy="12" r="8.5" opacity=".35"/><path d="M12 3.5a8.5 8.5 0 0 1 8 11.4"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'),
  potinho: ic('<path d="M8 3h8M7 6h10"/><path d="M7 6c-1.5 1.2-2 2.6-2 4.5V18a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-7.5c0-1.9-.5-3.3-2-4.5"/><path d="M12 10.6c-1-1.3-3-.5-2.6 1 .3 1 2.6 2.5 2.6 2.5s2.3-1.5 2.6-2.5c.4-1.5-1.6-2.3-2.6-1z" fill="currentColor" stroke="none"/>'),
  link: ic('<path d="M10 14a4 4 0 0 0 5.7 0l3.1-3.1a4 4 0 0 0-5.7-5.7L12 6.3M14 10a4 4 0 0 0-5.7 0l-3.1 3.1a4 4 0 0 0 5.7 5.7l1.1-1.1"/>'),
  enviar: ic('<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>'),
  pessoas: ic('<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M15.5 5.3a3.5 3.5 0 0 1 0 6.4M18 15c1.8.8 3 2.3 3.5 4.5"/>'),
  pular: ic('<path d="M5 17V7l7 5zM12 17V7l7 5z"/>'),
  seta: '<svg class="seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  baixo: '<svg class="seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>'
};
I.amigos = I.pessoas;   // a aba usa o mesmo desenho
/* frase da marca: a mesma em todo lugar (cadastro, certificado, loja) */
const FRASE = "Cada treino enche o pote.";
/* logo: o porquinho é o próprio kettlebell. As mesmas formas desenham o topo do app, o certificado e o recibo; o ícone fica em icone/icone.svg */
const LOGO = [["alca", "M100 28H156A20 20 0 0 1 175 53L166 90H90L81 53A20 20 0 0 1 100 28ZM106 47A5 5 0 0 0 101 53L110 90H146L155 53A5 5 0 0 0 150 47Z"],
  ["pele2", "M58 110Q34 54 94 74zM198 110Q222 54 162 74z"],
  ["pele", "M128 70C196 70 230 118 230 166C230 214 190 238 128 238C66 238 26 214 26 166C26 118 60 70 128 70z"],
  ["branco", "M70 160a22 22 0 1 0 44 0a22 22 0 1 0 -44 0zM142 160a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z"],
  ["tinta", "M86.2 158a12.8 12.8 0 1 0 25.6 0a12.8 12.8 0 1 0 -25.6 0zM144.2 158a12.8 12.8 0 1 0 25.6 0a12.8 12.8 0 1 0 -25.6 0z"],
  ["branco", "M99.2 153.2a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM157.2 153.2a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"],
  ["tinta", "M70.6 127.8L112.6 132.8A5.2 5.2 0 0 1 111.4 143.2L69.4 138.2A5.2 5.2 0 0 1 70.6 127.8zM143.4 132.8L185.4 127.8A5.2 5.2 0 0 1 186.6 138.2L144.6 143.2A5.2 5.2 0 0 1 143.4 132.8z"],
  ["pele2", "M97 192a31 21 0 1 0 62 0a31 21 0 1 0 -62 0z"],
  ["tinta", "M111.8 192a5.4 8.4 0 1 0 10.8 0a5.4 8.4 0 1 0 -10.8 0zM133.4 192a5.4 8.4 0 1 0 10.8 0a5.4 8.4 0 1 0 -10.8 0z"],
  ["tinta", "M113.2 217.6Q130 223.4 141.5 212.3A3.8 3.8 0 0 1 146.5 218.1Q131.2 231 110.8 224.8A3.8 3.8 0 0 1 113.2 217.6z"]];
const LOGO_COR = { alca: "var(--txt)", pele: "var(--pele)", pele2: "var(--pele2)", tinta: "#121212", branco: "#fff" };
const LOGO_NOME = ["M12 84V236", "M12 138a42 42 0 1 0 84 0a42 42 0 1 0 -84 0z", "M130 138a42 42 0 1 0 84 0a42 42 0 1 0 -84 0z", "M258 48V150Q258 180 288 180H298M232 96H298", "M318 140H402A42 42 0 1 0 390 168"];
const MARCA = `<svg viewBox="20 25 216 216" aria-hidden="true">${LOGO.map(([k, p]) => `<path d="${p}" fill="${LOGO_COR[k]}" fill-rule="evenodd"/>`).join("")}</svg>`;
const MARCA_NOME = `<span class="marca" role="img" aria-label="Pote"><svg viewBox="0 46 416 190" aria-hidden="true"><path d="${LOGO_NOME.join("")}" fill="none" stroke="currentColor" stroke-width="24"/></svg></span>`;
const halter = (x, y) => `<g transform="translate(${x} ${y})" fill="var(--ferro)"><rect x="18" y="12" width="52" height="7" rx="3.500"/><rect x="10" width="11" height="31" rx="5"/><rect x="0" y="6" width="9" height="19" rx="4"/><rect x="67" width="11" height="31" rx="5"/><rect x="79" y="6" width="9" height="19" rx="4"/></g>`;
const tenis = (x, y) => `<g transform="translate(${x} ${y})" fill="var(--ferro)"><path d="M2 22c0-8 4-14 10-16l6 6c6 2 14 2 22 4 6 2 8 5 8 8v2H2z"/><rect x="0" y="26" width="50" height="5" rx="2.500" fill="var(--dado-f)"/></g>`;
/* o pote é um pote de vidro: as moedas sobem conforme o valor do mês (h vai de 0 a 46). A etiqueta mostra o símbolo da ONG e o valor */
const ONG_SIMB = {
  patas: '<ellipse cx="294" cy="86" rx="5.2" ry="4.2"/><circle cx="287.8" cy="80.6" r="2"/><circle cx="292" cy="77.6" r="2"/><circle cx="296.6" cy="77.6" r="2"/><circle cx="300.6" cy="80.6" r="2"/>',
  prato: '<path d="M285 82.500h18c0 4-3 6.500-6 7.500h-6c-3-1-6-3.500-6-7.500z"/><path d="M290 80c-1.600-1.600 1.600-2.800 0-4.600M294 80c-1.600-1.600 1.600-2.800 0-4.600M298 80c-1.600-1.600 1.600-2.800 0-4.600" fill="none" stroke="var(--calor)" stroke-width="1.500" stroke-linecap="round"/>',
  mar: '<path d="M284.500 82.500c3.500-6 10.500-6 14 0-3.500 6-10.500 6-14 0z"/><path d="M297 82.500l6.500-5v10z"/><circle cx="288.600" cy="81.400" r="1.100" fill="#fff"/>',
  livro: '<path d="M293.200 78.600c-2.400-1.900-5.400-2.300-8.200-1.900v10.600c2.800-.4 5.800 0 8.200 1.900zM294.800 78.600c2.400-1.900 5.400-2.300 8.200-1.900v10.600c-2.800-.4-5.800 0-8.200 1.900z"/>'
};
const ongSimb = () => ONG_SIMB[S.q?.modo === "ob" ? S.q.ong : S.ong] || ONG_SIMB.patas;
/* h0: nível de onde o pote parte. Com desce, também esvazia */
const potinho = (h, h0, desce) => { const f = Math.max(0, Math.min(1, h / 46)), y = 118 - f * 64, de = h0 === undefined ? 0 : (f - Math.max(0, Math.min(1, h0 / 46))) * 64, v = pote();
  return `<g id="anil"><defs><pattern id="moedas" width="12" height="7" patternUnits="userSpaceOnUse" y="${y.toFixed(1)}"><ellipse cx="6" cy="3.5" rx="5.2" ry="2.3" fill="none" stroke="var(--ambar-700)" stroke-width="1.2"/></pattern>
    <clipPath id="cpa"><rect x="265" y="49" width="58" height="71" rx="13"/></clipPath></defs>
  <ellipse cx="294" cy="123" rx="34" ry="4" fill="var(--ferro)" opacity=".3"/>
  <rect x="262" y="46" width="64" height="77" rx="16" fill="#fff" opacity=".22"/>
  <g clip-path="url(#cpa)"><g id="moe"${de > 0 || desce && de ? ` class="enche" style="--de:${de.toFixed(1)}px"` : ""}>${f ? `<rect x="258" y="${y.toFixed(1)}" width="72" height="80" fill="var(--ambar)"/><rect x="258" y="${y.toFixed(1)}" width="72" height="80" fill="url(#moedas)"/>
    <ellipse cx="282" cy="${y.toFixed(1)}" rx="7" ry="3" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.4"/><ellipse cx="303" cy="${(y - 2).toFixed(1)}" rx="7" ry="3" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.4"/>` : ""}</g></g>
  <rect x="262" y="46" width="64" height="77" rx="16" fill="none" stroke="var(--tinta)" stroke-width="2.5"/>
  <path d="M270 62v38" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".65"/>
  <rect x="271" y="35" width="46" height="13" rx="4" fill="var(--dado-f)" stroke="var(--tinta)" stroke-width="2.5"/><rect x="285" y="39.5" width="18" height="3.5" rx="1.75" fill="var(--tinta)"/>
  <circle id="moeda"${de > 0 ? ' class="cai"' : ""} cx="294" cy="30" r="6" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.6" opacity="0"/>
  <rect x="274" y="72" width="40" height="34" rx="6" fill="#fff" stroke="var(--tinta)" stroke-width="2"/>
  <g fill="var(--pata)">${ongSimb()}</g>
  <text class="etq${v >= 10 ? " etq2" : ""}" x="294" y="101.5" text-anchor="middle">${v < 100 ? brl(v) : "R$ " + Math.round(v)}</text></g>`; };
/* No histórico de exemplo, os treinos das semanas encerradas ocorreram em dias distintos. */
const diasTreinados = () => {
  const datas = new Set(novosSem().filter(t => !t.emPausa && !t.parcial).map(t => dataCurta(diaDe(t))));
  if (S.contaExemplo) FEITOS.forEach(f => { if (SEM_ATUAL.has(f[0])) datas.add(f[0]); });
  return datas.size;
};
/* lousa branca: "semanas de sequência" no alto, o número com um foguinho que tremula, escrito à mão, e o canetão apoiado embaixo.
   O quadro tem cores apagadas; o número, o fogo e o texto ficam em destaque */
const lousa = () => { const n = seq(), w = 10 + 32 * String(n).length, x0 = 98 - (w + 36) / 2;
  return `<g class="lousa"><rect x="10" y="-10" width="176" height="104" rx="5" fill="#ADADAD" opacity=".9"/><rect x="14" y="-6" width="168" height="96" rx="2.5" fill="#EEEDE8"/>
    <path d="M27 4q16-5 34-2" stroke="#000" stroke-width="5" opacity=".04" fill="none" stroke-linecap="round"/>
    <g font-family="Caveat,'Segoe Print','Bradley Hand',cursive" font-weight="700">
      <text x="98" y="14" text-anchor="middle" font-size="21.5" fill="#424242" stroke="#424242" stroke-width=".9" stroke-linejoin="round" transform="rotate(-2 98 14)">${n === 1 ? "semana" : "semanas"} de sequência</text>
      <g transform="rotate(-3 98 50)"><text x="${x0}" y="78" font-size="74" fill="#D62839" stroke="#D62839" stroke-width="2" stroke-linejoin="round">${n}</text>
      <g transform="translate(${x0 + w + 12} 25) scale(2.5)"><g class="fogo"><path d="M7 0c1 4 6 6 6 12a6.5 6.5 0 0 1-13 0c0-3 1.6-4.8 3-6 .2 2 1.2 3 2.4 3.4C4.6 6 5 3 7 0z" fill="#F07A2B"/>
      <path class="miolo" d="M6.6 9.5c.8 1.6 2.8 2.4 2.8 4.6a2.9 2.9 0 0 1-5.8 0c0-1.5.9-2.4 1.7-3 .1.8.6 1.2 1.1 1.3-.3-1-.2-2 .2-2.9z" fill="#FFD166"/></g></g></g></g>
    <rect x="10" y="92" width="176" height="4" rx="1.5" fill="#939393"/>
    <g transform="translate(28 87.5) rotate(-3)"><rect width="26" height="5.5" rx="2.7" fill="#F2F2EF" stroke="#ADADAD" stroke-width=".7"/><rect x="18" y="-.3" width="9.5" height="6.1" rx="2.2" fill="#D62839"/></g></g>`; };
/* no Início, o porquinho é o pote: um cofrinho de vidro, com as moedas do mês subindo dentro dele. nivel e n0, de 0 a 1: agora e de onde parte */
/* altura das moedas: a primeira do mês já aparece bem */
const cofreAlt = n => n ? 8 + 38 * n : 0, COFRE_D = "M55 15C85 15 101 36 101 58S83 89.500 55 89.500 9 80 9 58 25 15 55 15z";
const cofre = (nivel, n0) => { const y = 90 - cofreAlt(nivel), de = n0 === undefined ? 0 : cofreAlt(nivel) - cofreAlt(n0), Y = y.toFixed(1);
  return `<defs><pattern id="moedas" width="12" height="7" patternUnits="userSpaceOnUse" y="${Y}"><ellipse cx="6" cy="3.5" rx="5.2" ry="2.3" fill="none" stroke="var(--ambar-700)" stroke-width="1.2"/></pattern><clipPath id="cpa"><path d="${COFRE_D}"/></clipPath></defs>
  <path d="${COFRE_D}" fill="#fff" opacity=".2"/><g clip-path="url(#cpa)"><g id="moe"${de > 0 ? ` class="enche" style="--de:${de.toFixed(1)}px"` : ""}>${nivel ? `<rect x="5" y="${Y}" width="100" height="90" fill="var(--ambar)"/><rect x="5" y="${Y}" width="100" height="90" fill="url(#moedas)" opacity=".5"/>${[27, 55, 82].map((x, i) => `<ellipse cx="${x}" cy="${(y - i % 2 * 2).toFixed(1)}" rx="7" ry="3" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.4"/>`).join("")}` : ""}</g></g>`; };
/* a placa que ele segura: o símbolo da ONG e o valor do mês */
const placaPote = () => { const v = pote();
  return `<g id="anil"><ellipse cx="160" cy="143" rx="44" ry="3.500" fill="var(--ferro)" opacity=".3"/><rect x="119" y="99" width="82" height="43" rx="8" fill="#fff" stroke="var(--tinta)" stroke-width="2.5"/><g fill="var(--pata)" transform="translate(160 111) scale(1.15) translate(-294 -83)">${ongSimb()}</g><text class="etqp" x="160" y="136" text-anchor="middle">${v < 100 ? brl(v) : "R$ " + Math.round(v)}</text></g>`; };
/* objeto no chão da cena: tênis na corrida, halter na academia; sem objeto para quem só faz outras atividades */
const objCena = () => S.run ? "tenis" : metasAtuais().g ? "halter" : metasAtuais().r ? "tenis" : "";
/* a moeda do treino cai do alto e some por trás da cabeça, como num cofrinho, sem mostrar abertura. Fica atrás do porquinho; o CSS (.ganha) move */
const moedaCofre = () => `<g class="mcofre" transform="translate(112 34) scale(.95)"><g class="mcai"><circle cx="55" cy="4" r="12.5" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.8"/><circle cx="55" cy="4" r="7.8" fill="none" stroke="var(--ambar-700)" stroke-width="1.3" opacity=".7"/></g><path class="mbrilho" d="M55-15v-8M39-11l-4-7M71-11l4-7" fill="none" stroke="var(--ambar)" stroke-width="3.5" stroke-linecap="round"/></g>`;
const noChao = (corre, x) => corre === "tenis" ? tenis(x + 8, 100) : corre === "halter" ? halter(x, 101) : "";
/* Início: a lousa à esquerda, o porquinho-cofre à direita, com a pata na placa do valor */
const cenaCofre = (feliz, corre, de) => `${lousa()}${noChao(corre, 18)}${placaPote()}<circle id="moeda"${de !== undefined && nivelPote() > de ? ' class="cai"' : ""} cx="266.6" cy="12" r="8" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.8" opacity="0"/>${porco(205, 22, 1.12, feliz ? "feliz" : "calmo", cofre(nivelPote(), de))}`;
/* o: { toque: anilha vira botão; de: valor do pote antes, para o dourado subir dele até o atual; ganha: 1 deixa espaço no alto para a moeda, 2 também a faz cair } */
const cena = (feliz, corre, o = {}) => `<div class="cenaw"><svg class="cena${o.toque ? " vivo" : o.ganha > 1 ? " ganha" : ""}" viewBox="${o.toque ? "0 -18 358 168" : o.ganha ? "0 -12 358 162" : "0 26 358 124"}" aria-hidden="true">
  <path d="M0 150V112q60-44 138-24t220-22v84z" fill="var(--morro)"/><path d="M0 150v-16q120-26 358-6v22z" fill="var(--dado-f)" opacity=".22"/>
  ${o.toque ? cenaCofre(feliz, corre, o.de) : `${o.ganha > 1 ? moedaCofre() : ""}${porco(112, 34, .95, feliz ? "feliz" : "calmo")}${noChao(corre, 22)}${potinho(46 * nivelPote(), o.de === undefined ? undefined : 46 * o.de)}`}</svg>${o.toque ? `<button class="tporco" data-a="porco" aria-label="Porquinho. Tocar para as moedas do mês entrarem nele"></button><button class="tpote" data-a="potinho" aria-label="Pote de ${MES_N}: ${brl(pote())}. Ver quanto falta"></button>` : ""}</div>`;
/* ---------- outras atividades, além de academia e corrida ---------- */
const MODS = [
  { k: "bike", n: "Bicicleta", d: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9.5 9h6l3 7.5M9.5 9l3.5 7.5M8 6h3M15.5 9l-1-3h2.5"/>' },
  { k: "pilates", n: "Pilates", d: '<circle cx="6.2" cy="7" r="2.2"/><path d="M2.5 21h19M11.5 19.5 7.6 11.2M11.5 19.5 19.5 12M8.4 12.6 17 11.4"/>' },
  { k: "natacao", n: "Natação", d: '<circle cx="17" cy="6.5" r="2"/><path d="M4 12.5 9 9.5l3.5 2.5 2.5-2M2 16.5c2 1.4 4 1.4 6 0s4-1.4 6 0 4 1.4 6 0M2 20.5c2 1.4 4 1.4 6 0s4-1.4 6 0 4 1.4 6 0"/>' },
  { k: "funcional", n: "Funcional", d: '<path d="M8.6 10.4 7.5 7.2A2.6 2.6 0 0 1 10 3.8h4a2.6 2.6 0 0 1 2.5 3.4l-1.1 3.2"/><path d="M7.4 20.5a6.4 6.4 0 1 1 9.2 0z"/>' },
  { k: "calistenia", n: "Calistenia", d: '<path d="M3 3h18M7.5 3v5l4.5 3.5L16.5 8V3M12 11.5V16l-2.5 5M12 16l2.5 5"/><circle cx="12" cy="6.6" r="2"/>' },
  { k: "crosstraining", n: "Cross training", d: '<path d="M3 20.5v-7h8v7M11 20.5V5.5h10v15zM3 20.5h8M14.5 9.5h3M5.8 17h2.4"/>' },
  { k: "danca", n: "Dança", d: '<circle cx="13" cy="4.5" r="2"/><path d="m13 7.5-2 5.5 4 3-1.5 5M11 13l-4.5 4M12.5 9l5-2.5M12.5 9 7 8"/>' }
];
/* só conta as atividades que existem hoje: metas salvas de atividades que saíram (ginástica, aulas coletivas) ficam de fora */
const META_MINIMA = 2;
const qTot = q => q.g + q.r + MODS.reduce((a, m) => a + ((q.x || {})[m.k] || 0), 0);
// As parcelas variam 1 centavo para fechar o teto exato, então o texto diz "cerca de".
const tetoPorTreino = (plano, total, semanas) => {
  const centavos = Math.round(plano.pote * 100);
  return brl(Math.round(centavos / Math.max(1, total * semanas)) / 100);
};
/* o total do mês vem primeiro: o teto é o mesmo com qualquer meta, e cada treino é uma fatia dele */
const valorTx = (plano, total, semanas, pre = "") => `${pre}${pre ? "o" : "O"} ${plano.nome} soma até <b>${brl(plano.pote)} por mês</b> na doação da Pote para a ONG, com qualquer meta. Esse teto é dividido pelos treinos da meta: com ${total} por semana (${total * semanas} no mês), cada treino separa cerca de ${tetoPorTreino(plano, total, semanas)}. Cumprindo a meta, o total do mês é o mesmo.`;
const modsTot = () => MODS.reduce((a, m) => a + ((S.mods || {})[m.k] || 0), 0);
/* "2 de academia, 1 de corrida e 1 de pilates" */
const metasTx = (g, r, x = {}) => { const l = [[g, "academia"], [r, "corrida / caminhada"]].concat(MODS.map(m => [x[m.k] || 0, m.n.toLowerCase()])).filter(a => a[0]).map(a => `${a[0]} de ${a[1]}`);
  return l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : l[0] || "nenhuma"; };
/* bolinhas pequenas das outras atividades, para a linha da semana no Progresso */
/* linha da semana em Progresso: um anel por atividade, com o ícone no meio. O anel é dividido pela meta daquela semana e cada parte fica amarela com uma sessão feita */
const ICO_G = '<path d="M3 12h2M19 12h2M9 12h6M5 8v8M9 6v12M15 6v12M19 8v8"/>', ICO_R = '<path d="M3 16h15.5a2.5 2.5 0 0 0 0-5L13 9.5 11 6H7.5L6.5 9 3 10z"/><path d="M3 19h18"/>';
function aro(x, d, n, f) {
  const ok = f >= n, pt = a => `${(x + 10 * Math.cos(a)).toFixed(2)} ${(12 + 10 * Math.sin(a)).toFixed(2)}`, fol = n > 1 ? .38 : 0; let c = "";
  if (n === 1) c = `${ok ? `<circle cx="${x}" cy="12" r="10" fill="none" stroke="var(--dado-c)" stroke-width="4"/>` : ""}<circle cx="${x}" cy="12" r="10" fill="none" stroke="${ok ? "var(--dado-f)" : "var(--bfun)"}" stroke-width="${ok ? 2.4 : 2.2}"${ok ? "" : ' stroke-dasharray="3 2.6"'}/>`;
  else for (let k = 0; k < n; k++) { const a0 = -Math.PI / 2 + k * 2 * Math.PI / n + fol / 2, a1 = a0 + 2 * Math.PI / n - fol, feito = k < f;
    c += `${feito ? `<path d="M${pt(a0)}A10 10 0 0 1 ${pt(a1)}" fill="none" stroke="var(--dado-c)" stroke-width="4"/>` : ""}<path d="M${pt(a0)}A10 10 0 0 1 ${pt(a1)}" fill="none" stroke="${feito ? "var(--dado-f)" : "var(--bfun)"}" stroke-width="${feito ? 2.4 : 2.2}"/>`; }
  return `${ok ? `<circle cx="${x}" cy="12" r="8.6" fill="var(--dado-f)"/>` : ""}${c}<g transform="translate(${x - 6.6} 5.4) scale(.55)" fill="none" stroke="${ok ? "var(--txdado)" : "var(--txt2)"}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
}
function aneisSem(mg, fg, mr, fr, atual, apagada, d) {
  const dm = S.contaExemplo ? DIVISAO_MODS[d] : histSem(d)?.k;
  const l = [[ICO_G, mg, fg], [ICO_R, mr, fr]].concat(atual ? MODS.filter(m => S.mods[m.k]).map(m => [m.d, ativMeta(m.k), modSem(m)]) : dm ? MODS.filter(m => dm[m.k]).map(m => [m.d, ...dm[m.k]]) : []).filter(a => a[1] > 0);
  return `<svg class="mm" viewBox="0 0 ${l.length * 26 - 2} 24" aria-hidden="true"${apagada ? ' opacity=".45"' : ""}>${l.map((a, j) => aro(12 + j * 26, a[0], a[1], Math.min(a[2], a[1]))).join("")}</svg>`;
}
const modSem = m => Math.min(ativMeta(m.k), feitosSem(m.k, false));
/* uma bolinha por sessão da meta: cheia com o desenho quando feita; tracejada quando falta */
function bolinhas(m, n, feitos, novo) {
  const w = 320 / n, r = Math.min(30, w / 2 - 6), sc = r / 20;
  return `<svg class="bol" viewBox="0 0 320 76" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const cx = w * (i + .5), ok = i < feitos;
    return `<g class="${ok && i === novo ? "slam" : !ok && i === feitos ? "cur" : ""}"><circle cx="${cx}" cy="38" r="${r}" fill="${ok ? "var(--dado-f)" : "var(--sup)"}" stroke="${ok ? "var(--tinta)" : i === feitos ? "var(--dado)" : "var(--bfun)"}" stroke-width="2" ${ok ? "" : 'stroke-dasharray="6 5"'}/>
      <g transform="translate(${(cx - 12 * sc).toFixed(1)} ${(38 - 12 * sc).toFixed(1)}) scale(${sc.toFixed(3)})" fill="none" stroke="${ok ? "var(--txdado)" : "var(--txt2)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${m.d}</g></g>`; }).join("")}</svg>`;
}
/* ---------- outras atividades: um objeto da própria atividade dividido no número de sessões da semana, como a barra de anilhas e a pista.
   Cada sessão feita completa uma parte (cor cheia), a próxima pisca tracejada e as outras ficam tracejadas.
   n = meta da semana, f = feitas, novo = índice da que acabou de entrar (anima a chegada) ---------- */
const mSvg = (c, y = 0, h = 120) => `<svg class="mv" viewBox="0 ${y} 320 ${h}" aria-hidden="true">${c}</svg>`;
const mEst = (i, f) => i < f ? "f" : i === f ? "c" : "v";
/* traço das partes que faltam: a próxima em amarelo piscando, as outras em cinza */
const mFalta = (st, fundo = "none") => `class="${st === "c" ? "cur" : ""}" fill="${fundo}" stroke="${st === "c" ? "var(--dado)" : "var(--bfun)"}" stroke-width="2" stroke-dasharray="6 5"`;

/* natação: piscina vista de cima, com as raias na vertical. Cada raia é uma sessão: o nadador (palitinho cinza, visto de cima)
   espera no começo da raia; feita a sessão, ele fica no fim, a raia enche de água e o bloco de saída ganha ✓ */
function mPiscina(n, f, novo) {
  const x0 = 26, x1 = 294, y0 = 14, y1 = 104, lw = (x1 - x0) / n, ya = y1 - 22, yz = y0 + 22, s = Math.min(1, lw / 30);
  /* de cima, nadando para o alto da tela: cabeça, tronco, uma braçada à frente e outra atrás, pernas batendo */
  /* cinza claro com contorno escuro: destaca tanto na água cheia quanto na raia vazia, nos dois temas */
  const traco = "M0 -6V8M0 -4L-8 -16M0 -4L8 5M0 8L-4 18M0 8L4 17", CLARO = "#E4E4E4", CONTORNO = "#1C1C1C";
  const nadador = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${traco}" stroke="${CONTORNO}" stroke-width="6"/><path d="${traco}" stroke="${CLARO}" stroke-width="3"/></g>
    <circle cy="-11" r="5" fill="${CLARO}" stroke="${CONTORNO}" stroke-width="1.8"/>`;
  let c = `<rect x="18" y="6" width="284" height="106" rx="12" fill="var(--fundo)" stroke="var(--txt2)" stroke-width="3"/>`;
  for (let i = 0; i < n; i++) { const x = x0 + i * lw, st = mEst(i, f);
    c += st === "f" ? `<rect class="${i === novo ? "acende" : ""}" x="${(x + 2).toFixed(1)}" y="${y0}" width="${(lw - 4).toFixed(1)}" height="${y1 - y0}" rx="5" fill="var(--dado-f)"/>`
      : `<rect x="${(x + 2).toFixed(1)}" y="${y0}" width="${(lw - 4).toFixed(1)}" height="${y1 - y0}" rx="5" fill="var(--dado-f)" opacity=".22"/><rect ${mFalta(st)} x="${(x + 4).toFixed(1)}" y="${y0 + 2}" width="${(lw - 8).toFixed(1)}" height="${y1 - y0 - 4}" rx="4"/>`; }
  for (let i = 1; i < n; i++) { const x = (x0 + i * lw).toFixed(1);
    for (let y = y0 + 3, k = 0; y <= y1 - 2; y += 7, k++) c += `<circle cx="${x}" cy="${y}" r="2.3" fill="${k % 4 < 2 ? "#E5484D" : "#fff"}"/>`; }
  for (let i = 0; i < n; i++) { const xm = x0 + (i + .5) * lw, ok = i < f;
    c += `<rect x="${(xm - 10).toFixed(1)}" y="${y1 + 2}" width="20" height="12" rx="3" fill="${ok ? "var(--dado-f)" : "var(--txt2)"}"/>${ok ? `<path d="M${(xm - 4.5).toFixed(1)} ${y1 + 8}l3 3 6-6" fill="none" stroke="var(--txdado)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`;
    const y = ok ? yz : ya, corpo = `<g transform="scale(${s.toFixed(3)})">${nadador}</g>`;
    c += `<g transform="translate(${xm.toFixed(1)} ${y})">${ok && i === novo ? `<g class="nada" style="--dx:0px;--dy:${ya - yz}px;--k:1">${corpo}</g>` : corpo}</g>`; }
  return mSvg(c, 2, 118);
}
/* bicicleta: trocador de marchas de polegar preso no guidão, com o manete de freio atrás. No visor escuro, as marchas vão
   de 0 até a meta da semana, em arco, e o ponteiro laranja passa para a marcha seguinte a cada sessão feita; a faixa por
   dentro dos números pinta os trechos feitos e o próximo pisca */
function mMarcha(n, f, novo) {
  const px = 150, py = 112, a0 = 200, passo = (325 - 200) / Math.max(1, n), rad = a => a * Math.PI / 180;
  const pt = (a, r, dx = 0, dy = 0) => `${(px + dx + r * Math.cos(rad(a))).toFixed(1)} ${(py + dy + r * Math.sin(rad(a))).toFixed(1)}`;
  const arco = (g1, g2, r) => `M${pt(a0 + g1 * passo + 2, r)}A${r} ${r} 0 0 1 ${pt(a0 + g2 * passo - 2, r)}`;
  const VISOR = "#191919", LIMA = "#FC9850", BRANCO = "#F8FAFC", LARANJA = "#FF6A2B";
  const num = `style="font-family:var(--f-placar);font-weight:var(--p-placar);font-size:19px" text-anchor="middle" dominant-baseline="central"`;
  /* guidão, manopla preta com frisos e o freio: abraçadeira preta no guidão e alavanca longa e curva por baixo da manopla,
     saindo de trás do trocador, com um brilho na borda de cima e a ponta virada para cima */
  const PRETO = "#272727", BRILHO = "#5E5E5E", alavanca = "M222 42C246 72 272 90 298 94Q311 95 314 83";
  let c = `<rect x="0" y="22" width="320" height="16" rx="8" fill="var(--bfun)"/>
    <rect x="232" y="15" width="86" height="30" rx="13" fill="${PRETO}" stroke="var(--txt2)" stroke-width="1.5"/>`;
  for (let x = 242; x < 314; x += 7) c += `<path d="M${x} 19v22" stroke="#373737" stroke-width="2.5" stroke-linecap="round"/>`;
  c += `<rect x="184" y="9" width="44" height="40" rx="14" fill="${PRETO}" stroke="var(--txt2)" stroke-width="1.5"/><circle cx="219" cy="40" r="3.2" fill="${BRILHO}"/>
    <path d="${alavanca}" fill="none" stroke="var(--txt2)" stroke-width="16" stroke-linecap="round"/><path d="${alavanca}" fill="none" stroke="${PRETO}" stroke-width="13" stroke-linecap="round"/>
    <path d="${alavanca}" fill="none" stroke="${BRILHO}" stroke-width="2" stroke-linecap="round" transform="translate(0 -4)" opacity=".8"/>`;
  /* corpo prateado com o botão de baixo e o visor */
  const corpo = `M${pt(175, 94)}A94 94 0 0 1 ${pt(352, 94)}L${px + 60} 164H${px - 70}Z`;
  c += `<path d="${corpo}" fill="var(--txt2)" stroke="var(--txt2)" stroke-width="17" stroke-linejoin="round"/><path d="${corpo}" fill="#BDBDBD" stroke="#BDBDBD" stroke-width="14" stroke-linejoin="round"/>
    <path d="M${pt(200, 98)}A98 98 0 0 1 ${pt(300, 98)}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <rect x="${px - 38}" y="140" width="72" height="26" rx="8" fill="#2D2D2D" stroke="var(--tinta)" stroke-width="1.5"/><path d="M${px - 15} 153h26" stroke="#585858" stroke-width="2" stroke-linecap="round"/>
    <path d="M${pt(185, 80)}A80 80 0 0 1 ${pt(340, 80)}L${px + 16} ${py + 18}Z" fill="${VISOR}" stroke="${VISOR}" stroke-width="8" stroke-linejoin="round"/>`;
  for (let g = 0; g < n; g++) { const st = mEst(g, f);
    c += st === "f" ? `<path class="${g === novo ? "fill" : ""}" d="${arco(g, g + 1, 47)}" pathLength="100" fill="none" stroke="${LIMA}" stroke-width="7" stroke-linecap="round"/>`
      : `<path class="${st === "c" ? "cur" : ""}" d="${arco(g, g + 1, 47)}" fill="none" stroke="${st === "c" ? LIMA : "#707070"}" stroke-width="3" stroke-dasharray="5 4"/>`; }
  for (let g = 0; g <= n; g++) { const a = a0 + g * passo;
    c += `<text x="${(px + 65 * Math.cos(rad(a))).toFixed(1)}" y="${(py + 65 * Math.sin(rad(a))).toFixed(1)}" ${num} fill="${g <= f && g > 0 ? LIMA : BRANCO}">${g}</text>`; }
  const ang = a0 + Math.min(f, n) * passo, de = novo !== undefined ? -passo : 0;
  c += `<g transform="translate(${px} ${py})"><g${de ? ` class="ponteiro" style="--de:${de.toFixed(1)}deg"` : ""}><g transform="rotate(${ang.toFixed(1)})">
      <path d="M-8 -3.5L52 -.9Q54 0 52 .9L-8 3.5Z" fill="${LARANJA}"/></g></g><circle r="6" fill="#2D2D2D" stroke="${LARANJA}" stroke-width="1.5"/></g>`;
  return mSvg(c, 6, 166);
}
/* pilates: molas do reformer, presas na barra e no carrinho; cada sessão engata uma mola */
function mMolas(n, f, novo) {
  const sp = 92 / n, a = Math.min(9, sp / 2 - 2.5), xa = 62, xb = 236, k = 16;
  let c = `<rect x="20" y="8" width="14" height="104" rx="7" fill="var(--txt2)"/><rect x="262" y="12" width="42" height="96" rx="9" fill="var(--sup)" stroke="var(--txt2)" stroke-width="2.5"/>
    <rect x="276" y="22" width="14" height="76" rx="7" fill="var(--txt2)" opacity=".45"/>`;
  for (let i = 0; i < n; i++) { const y = 14 + (i + .5) * sp, st = mEst(i, f);
    let d = `M38 ${y.toFixed(1)}H${xa}`; for (let j = 1; j <= k; j++) d += `L${(xa + (xb - xa) * (j - .5) / k).toFixed(1)} ${(y + (j % 2 ? -a : a)).toFixed(1)}`; d += `L${xb} ${y.toFixed(1)}H262`;
    c += st === "f" ? `<g class="${i === novo ? "acende" : ""}" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke="var(--tinta)" stroke-width="8"/><path d="${d}" stroke="var(--dado-f)" stroke-width="4.5"/></g>`
      : `<path class="${st === "c" ? "cur" : ""}" d="${d}" fill="none" stroke="${st === "c" ? "var(--dado)" : "var(--bfun)"}" stroke-width="2.5" stroke-linejoin="round" opacity="${st === "c" ? 1 : .6}"/>`;
    c += `<circle cx="36" cy="${y.toFixed(1)}" r="4" fill="var(--txt2)"/><circle cx="263" cy="${y.toFixed(1)}" r="4" fill="var(--txt2)"/>`; }
  return mSvg(c);
}
/* funcional: um kettlebell de ferro que enche de baixo para cima, uma faixa por sessão; o peso escrito nele é sessões feitas / sessões da semana */
function mKettlebell(n, f, novo) {
  const FERRO = "#202020", ALCA = "#3E3E3E", VAZIO = "#3E3E3E", PLACA = "#191919", LIMA = "#FC9850", BRANCO = "#F8FAFC";
  const cx = 160, cy = 80, r = 40, yb = 116, meio = Math.sqrt(r * r - (yb - cy) ** 2), yt = cy - r, bh = (yb - yt) / n;
  const corpo = `M${(cx - meio).toFixed(1)} ${yb}A${r} ${r} 0 1 1 ${(cx + meio).toFixed(1)} ${yb}Z`, alca = "M134 60C124 34 132 12 160 12S196 34 186 60";
  let c = `<g transform="matrix(1.3 0 0 1.3 -48 4)"><path d="M92 ${yb + 1}H228" stroke="var(--borda)" stroke-width="2"/>
    <path d="${alca}" fill="none" stroke="var(--txt2)" stroke-width="17" stroke-linecap="round"/><path d="${alca}" fill="none" stroke="${ALCA}" stroke-width="12" stroke-linecap="round"/>
    <defs><clipPath id="kbCorpo"><path d="${corpo}"/></clipPath></defs>
    <path d="${corpo}" fill="${FERRO}" stroke="var(--txt2)" stroke-width="3" stroke-linejoin="round"/><g clip-path="url(#kbCorpo)">`;
  /* como a pista da corrida: uma faixa separada por sessão; feita fica amarela, a próxima tem contorno tracejado */
  for (let i = 0; i < n; i++) { const y = yb - (i + 1) * bh + 1.5, h = bh - 3, st = mEst(i, f);
    c += st === "f" ? `<rect${i === novo ? ` class="carga"` : ""} x="${cx - r}" y="${y.toFixed(1)}" width="${2 * r}" height="${h.toFixed(1)}" fill="${LIMA}"/>`
      : `<rect x="${cx - r}" y="${y.toFixed(1)}" width="${2 * r}" height="${h.toFixed(1)}" fill="${VAZIO}"/>` + (st === "c" ? `<rect class="cur" x="${cx - r + 4}" y="${(y + 1).toFixed(1)}" width="${2 * r - 8}" height="${(h - 2).toFixed(1)}" rx="3" fill="none" stroke="${LIMA}" stroke-width="2" stroke-dasharray="6 5"/>` : ""); }
  c += `</g><path d="M${cx - 30} ${cy - 26}A34 34 0 0 1 ${cx - 6} ${cy - 36}" fill="none" stroke="${BRANCO}" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="${BRANCO}" stroke="${PLACA}" stroke-width="6" stroke-linejoin="round" paint-order="stroke" style="font-family:var(--f-placar);font-weight:var(--p-placar);font-size:27px">${f}/${n}</text></g>`;
  return mSvg(c, 2, 158);
}
/* dança fitness: o mesmo boneco em passos de uma coreografia, da esquerda para a direita, um passo por sessão da meta
   da semana; cada sessão feita pinta o passo seguinte. A sequência termina sempre na pose final */
const PASSOS = [ /* cabeça, pescoço, quadril, cotovelo e mão esquerdos, cotovelo e mão direitos, joelho e pé esquerdos, joelho e pé direitos */
  [[2, -38], [1, -29], [2, 0], [-10, -28], [-21, -27], [12, -28], [23, -29], [-3, 20], [-8, 40], [9, 19], [15, 40]],   // passo para o lado, braços abertos
  [[0, -38], [0, -29], [0, 0], [-10, -38], [-17, -50], [10, -38], [17, -50], [-4, 20], [-5, 40], [4, 20], [5, 40]],       // junta os pés, braços em V
  [[-1, -38], [-1, -29], [-1, 0], [-16, -40], [-5, -59], [14, -40], [3, -59], [-3, 20], [-3, 40], [12, 10], [10, 28]],    // palma no alto, joelho sobe
  [[-6, -36], [-5, -27], [-2, 2], [-14, -35], [-23, -43], [3, -16], [9, -7], [-12, 21], [-17, 40], [8, 22], [16, 40]],  // afundo para o lado, aponta
  [[0, -46], [0, -37], [0, -8], [-10, -45], [-18, -56], [10, -45], [18, -56], [-8, 8], [-14, 25], [8, 8], [14, 25]],    // salto em estrela
  [[1, -38], [1, -29], [0, 0], [-8, -18], [-3, -7], [9, -39], [14, -51], [-2, 20], [-4, 40], [3, 19], [-7, 39]]         // pose final
];
/* pose 0: de pé, pernas juntas e braços para baixo; é a pose de partida do boneco do primeiro dia */
const POSE0 = [[0, -38], [0, -29], [0, 0], [-7, -15], [-9, -1], [7, -15], [9, -1], [-4, 20], [-5, 40], [4, 20], [5, 40]];
function mDanca(n, f, novo) {
  const ps = n > 1 ? PASSOS.slice(0, n - 1).concat([PASSOS[PASSOS.length - 1]]) : [PASSOS[0]];
  /* bonecos menores e de traço grosso, com folga entre eles: a escala cabe na vaga de cada um com sobra */
  const w = 320 / ps.length, sx = Math.min(.95, w / 62), sy = sx, yq = 72, chao = Math.round(yq + 40 * sy + 1);
  const mexe = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let c = `<path d="M6 ${chao + 1}H314" stroke="var(--borda)" stroke-width="2"/>`;
  ps.forEach((p, i) => { const x = w * (i + .5), pt = a => `${(x + a[0] * sx).toFixed(1)} ${(yq + a[1] * sy).toFixed(1)}`;
    const traco = ([, pes, qua, ce, me, cd, md, je, pe, jd, pd]) => `M${pt(pes)}L${pt(qua)}M${pt(me)}L${pt(ce)}L${pt(pes)}L${pt(cd)}L${pt(md)}M${pt(pe)}L${pt(je)}L${pt(qua)}L${pt(jd)}L${pt(pd)}`;
    /* cada boneco espera na sua pose de partida (a do passo anterior; o 1º, na pose 0). Feito o dia, ele fica na pose seguinte,
       e o do dia que acabou de ser registrado se move de uma até a outra */
    const st = mEst(i, f), ini = i ? ps[i - 1] : POSE0, pose = st === "f" ? p : ini, cor = st === "f" ? "var(--dado-f)" : "var(--bfun)";
    const cab = q => [(x + q[0][0] * sx).toFixed(1), (yq + q[0][1] * sy).toFixed(1)], d = traco(pose), [hx, hy] = cab(pose);
    const ant = i === novo && st === "f" && mexe ? ini : null;
    const anima = (atr, de, ate) => ant ? `<animate attributeName="${atr}" values="${de};${de};${ate}" keyTimes="0;.3;1" calcMode="spline" keySplines="0 0 1 1;.45 0 .2 1" dur="1.3s" fill="freeze"/>` : "";
    const dA = ant ? traco(ant) : "", [ax, ay] = ant ? cab(ant) : [];
    const corpo = (cr, larg, r) => `<path d="${d}" stroke="${cr}" stroke-width="${larg}">${anima("d", dA, d)}</path><circle cx="${hx}" cy="${hy}" r="${r}" fill="${cr}">${anima("cx", ax, hx)}${anima("cy", ay, hy)}</circle>`;
    let b = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"${i === novo && !ant ? ' class="acende"' : ""}>`;
    if (st === "c") b += `<ellipse class="cur" cx="${x.toFixed(1)}" cy="${chao}" rx="${Math.round(20 * sx)}" ry="4.5" stroke="var(--dado)" stroke-width="2" stroke-dasharray="5 4"/>`;
    if (st === "f") b += corpo("var(--tinta)", 10.5, 8.6);
    b += corpo(cor, 7, st === "f" ? 6.6 : 7) + "</g>";
    c += b; });
  return mSvg(c, 4, 116);
}
/* calistenia: a escada horizontal do parque. Cada sessão é uma barra; quem treina atravessa a escada, pendurado na última barra feita */
function mEscada(n, f, novo) {
  const x0 = 34, w = 252 / n, xs = i => x0 + w * (i + .5), alto = 18, baixo = 52;
  let c = `<path d="M20 ${alto - 6}V114M300 ${alto - 6}V114" stroke="var(--txt2)" stroke-width="9" stroke-linecap="round"/><path d="M8 114H312" stroke="var(--borda)" stroke-width="2"/>
    <path d="M20 ${alto}H300M20 ${baixo}H300" stroke="var(--txt2)" stroke-width="6" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) { const x = xs(i).toFixed(1), st = mEst(i, f), d = `M${x} ${alto + 5}V${baixo - 5}`;
    c += st === "f" ? `<g class="${i === novo ? "acende" : ""}" stroke-linecap="round"><path d="${d}" stroke="var(--tinta)" stroke-width="15"/><path d="${d}" stroke="var(--dado-f)" stroke-width="11"/></g>`
      : `<path class="${st === "c" ? "cur" : ""}" d="${d}" stroke="${st === "c" ? "var(--dado)" : "var(--bfun)"}" stroke-width="${st === "c" ? 5 : 4}" stroke-linecap="round"${st === "c" ? ' stroke-dasharray="6 7"' : ""}/>`; }
  const px = f ? xs(f - 1) : 44, cor = f ? "var(--dado-f)" : "var(--txt2)", no = f ? 0 : 4;
  const corpo = f ? `M-9 53L-8 66L0 77L8 66L9 53M0 77V91L-6 107M0 91L5 107` : `M-8 92L0 80L8 92M0 80V95L-5 112M0 95L5 112`;
  const boneco = (cr, l, r) => `<path d="${corpo}" stroke="${cr}" stroke-width="${l}"/><circle cy="${f ? 65 : 69}" r="${r}" fill="${cr}" stroke="none"/>`;
  c += `<g transform="translate(${px.toFixed(1)} 0)" fill="none" stroke-linecap="round" stroke-linejoin="round">${f ? boneco("var(--tinta)", 9, 7.6) : ""}${boneco(cor, 5.5, 6)}</g>`;
  return mSvg(c, 4, 116);
}
/* cross training: caixas de salto em escada. Cada sessão é uma caixa, mais alta que a anterior; a pessoa fica em cima da última que subiu */
function mCaixas(n, f, novo) {
  const x0 = 52, w = Math.min(84, 260 / n), chao = 114, alt = i => Math.round(22 + (n > 1 ? 38 * i / (n - 1) : 20));
  let c = `<path d="M8 ${chao}H312" stroke="var(--borda)" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) { const st = mEst(i, f), h = alt(i), x = x0 + w * i + 2, l = w - 4, y = chao - h, at = `x="${x.toFixed(1)}" y="${y}" width="${l.toFixed(1)}" height="${h - 1}" rx="5"`;
    const alca = cor => `<path d="M${(x + l / 2 - 5).toFixed(1)} ${y + 12}h10" stroke="${cor}" stroke-width="4" stroke-linecap="round"/>`;
    c += st === "f" ? `<g class="${i === novo ? "acende" : ""}"><rect ${at} fill="var(--dado-f)" stroke="var(--tinta)" stroke-width="2"/>${alca("var(--tinta)")}</g>` : `<rect ${at} ${mFalta(st)}/>`; }
  const px = f ? x0 + w * (f - .5) : 26, pe = f ? chao - alt(f - 1) - 3 : chao - 3;
  c += `<g transform="translate(${px.toFixed(1)} ${pe})" fill="none" stroke="var(--txt2)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="${f ? "M-10 -42L-7 -31L0 -28L7 -31L10 -42" : "M-8 -15L0 -28L8 -15"}M0 -28V-14L-5 0M0 -14L5 0"/><circle cy="-38" r="6" fill="var(--txt2)" stroke="none"/></g>`;
  return mSvg(c, 4, 116);
}
const MAPA = { natacao: mPiscina, bike: mMarcha, pilates: mMolas, funcional: mKettlebell, danca: mDanca, calistenia: mEscada, crosstraining: mCaixas };
/* "Pilates da semana feito", "Natação da semana feita" */
const NOME_MASC = ["pilates", "funcional", "crosstraining"];
function modsVis(so, quieto, semBotao) {
  const nv = quieto ? null : T.novoM; T.novoM = null;
  return MODS.filter(m => ativMeta(m.k) > 0 && (!so || m.k === so)).map(m => { const n = ativMeta(m.k), f = modSem(m);
    return `<section class="vis" aria-label="${m.n}: ${f} de ${n} nesta semana"><div class="vh"><span class="vt">${ic(m.d)}${m.n}</span><b class="vn">${f}<small>/${n}</small></b></div>
      ${(MAPA[m.k] || ((n2, f2, v2) => bolinhas(m, n2, f2, v2)))(n, f, nv && nv.k === m.k ? nv.i : undefined)}${so || semBotao ? "" : treinoAtivo() === m.k ? botaoHoje(m.k) : f >= n ? feito(`${m.n} da semana ${NOME_MASC.includes(m.k) ? "feito" : "feita"}`) : botaoHoje(m.k)}</section>`; }).join("");
}
/* ---------- semana em desenho ---------- */
const gymSem = () => Math.min(ativMeta("academia"), feitosSem("gym", false)), runSem = () => Math.min(ativMeta("corrida"), feitosSem("run", false));
/* barra de anilhas: cada treino de academia põe uma anilha de cada lado. novo = índice da anilha que acabou de entrar */
function barraAnilhas(n, feitos, novo) {
  const g = n > 3 ? 3 : 5, w = Math.min(26, (104 - g * n) / n), h = 96, cy = 60, ini = 112, fim = 208, s = Math.min(1, (w - 4) / 13);
  const anilha = (k, x) => { const st = k < feitos ? "f" : k === feitos ? "c" : "v";
    return st === "f" ? `<g class="${k === novo ? "slam" : ""}"><rect x="${x}" y="${cy - h / 2}" width="${w}" height="${h}" rx="5" fill="var(--dado-f)" stroke="var(--tinta)" stroke-width="2"/><path d="M${(x + w / 2 - 6.25 * s).toFixed(1)} ${cy}l${(4.5 * s).toFixed(1)} ${(4.5 * s).toFixed(1)} ${(8 * s).toFixed(1)}-${(9 * s).toFixed(1)}" fill="none" stroke="var(--txdado)" stroke-width="${(2.6 * Math.max(s, .7)).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/></g>`
      : `<rect class="${st === "c" ? "cur" : ""}" x="${x + 1}" y="${cy - h / 2 + 1}" width="${w - 2}" height="${h - 2}" rx="5" fill="var(--sup)" stroke="${st === "c" ? "var(--dado)" : "var(--bfun)"}" stroke-width="2" stroke-dasharray="${w < 18 ? "5 4" : "6 5"}"/>`; };
  let p = "";
  for (let k = 0; k < n; k++) p += anilha(k, ini - (k + 1) * (w + g)) + anilha(k, fim + g + k * (w + g));
  return `<svg class="bar" viewBox="0 0 320 120" aria-hidden="true"><defs><pattern id="grip" width="4" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="2" height="8" fill="var(--txt2)"/></pattern></defs>
    <rect x="4" y="${cy - 5}" width="312" height="10" rx="3" fill="var(--bfun)"/><rect x="${ini + 6}" y="${cy - 5}" width="${fim - ini - 12}" height="10" fill="url(#grip)"/>
    <rect x="${ini - 2}" y="${cy - 16}" width="8" height="32" rx="2" fill="var(--txt2)"/><rect x="${fim - 6}" y="${cy - 16}" width="8" height="32" rx="2" fill="var(--txt2)"/>${p}</svg>`;
}
/* pista vista de cima: retas e curvas; t em [0,1) começa na linha de chegada, embaixo no meio */
const TRK = { cx: 170, cy: 100, a: 70, rin: 50, rout: 86, r: 68 };
function trkPt(t, R) {
  const { cx, cy, a } = TRK, arc = Math.PI * R, P = 4 * a + 2 * arc; let s = (((t % 1) + 1) % 1) * P;
  if (s < a) return [cx + s, cy + R]; s -= a;
  if (s < arc) { const q = Math.PI / 2 - s / R; return [cx + a + R * Math.cos(q), cy + R * Math.sin(q)]; } s -= arc;
  if (s < 2 * a) return [cx + a - s, cy - R]; s -= 2 * a;
  if (s < arc) { const q = -Math.PI / 2 - s / R; return [cx - a + R * Math.cos(q), cy + R * Math.sin(q)]; } s -= arc;
  return [cx - a + s, cy + R];
}
const trkPath = (t0, t1, R, n) => { const k = Math.max(2, Math.ceil(n * (t1 - t0))), o = []; for (let i = 0; i <= k; i++) { const q = trkPt(t0 + (t1 - t0) * i / k, R); o.push(q[0].toFixed(1) + " " + q[1].toFixed(1)); } return "M" + o.join("L"); };
function pista(n, feitos, novo) {
  const { cx, cy, rin, rout, r } = TRK, gap = n > 1 ? .012 : .02, todas = feitos >= n;
  const faixa = trkPath(0, 1, rout, 200) + "Z" + trkPath(0, 1, rin, 200) + "Z";
  const segs = Array.from({ length: n }, (_, k) => { const d = trkPath(k / n + gap, (k + 1) / n - gap, r, 160);
    return k < feitos ? `<path class="${k === novo ? "fill" : ""}" d="${d}" pathLength="100" fill="none" stroke="var(--dado-c)" stroke-width="16" stroke-linecap="round"/><path class="${k === novo ? "fill" : ""}" d="${d}" pathLength="100" fill="none" stroke="var(--dado-f)" stroke-width="14" stroke-linecap="round"/>`
      : `<path class="${k === feitos ? "cur" : ""}" d="${d}" fill="none" stroke="${k === feitos ? "var(--dado)" : "var(--bfun)"}" stroke-width="4" stroke-dasharray="8 7"/>`; }).join("");
  let xadrez = ""; const q = 9, lin = Math.round((rout - rin) / q);
  for (let j = 0; j < lin; j++) for (let c = 0; c < 2; c++) xadrez += `<rect x="${cx - q + c * q}" y="${cy + rin + j * q}" width="${q}" height="${q}" fill="${(j + c) % 2 ? "var(--txt)" : "var(--fundo)"}"/>`;
  const pt = trkPt(todas ? 0 : feitos / n, r);
  return `<svg class="trk" viewBox="0 0 340 200" aria-hidden="true"><path d="${faixa}" fill="var(--fundo)" fill-rule="evenodd" stroke="var(--borda)" stroke-width="1.5"/>
    ${xadrez}${segs}<text class="num" x="${cx}" y="${cy + 15}" text-anchor="middle">${feitos}/${n}</text>
    <g transform="translate(${pt[0].toFixed(1)} ${pt[1].toFixed(1)})"><circle r="13" fill="var(--dado-f)" stroke="var(--tinta)" stroke-width="2.5"/>
    <g fill="none" stroke="var(--txdado)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="1.2" cy="-6.7" r="2.4" fill="var(--txdado)" stroke="none"/><path d="M.6 -3.6L-.4 2.6M-.4 2.6L1.6 5.6L2.8 8.8M-.4 2.6L-2 5.8L-3.9 8.3M.4 -2.4L2.6 .2L3.9 2.2M.4 -2.4L-2.2 .4L-3 2.7"/></g></g></svg>`;
}
const TENIS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 16h15.5a2.5 2.5 0 0 0 0-5L13 9.5 11 6H7.5L6.5 9 3 10z"/><path d="M3 19h18"/></svg>`;
/* cartão da semana: o, { botao, novoG, novoR } */
function semanaVis(o = {}) {
  const g = gymSem(), r = runSem(), mg = ativMeta("academia"), mr = ativMeta("corrida");
  return `${mg ? `<section class="vis" aria-label="Academia: ${g} de ${mg} nesta semana"><div class="vh"><span class="vt">${I.treino}Academia</span><b class="vn">${g}<small>/${mg}</small></b></div>
      ${barraAnilhas(mg, g, o.novoG)}${o.botao ? o.botao.g : ""}</section>` : ""}
    ${mr ? `<section class="vis" aria-label="Corrida ou caminhada: ${r} de ${mr} nesta semana"><div class="vh"><span class="vt">${TENIS}Corrida / caminhada</span></div>
      ${pista(mr, r, o.novoR)}${o.botao ? o.botao.r : ""}</section>` : ""}`;
}
const feito = t => `<p class="ok">${I.certo}${t}</p>`;
/* Início: a semana em linhas curtas. Tocar abre a atividade na aba Treino; os desenhos grandes ficam em Progresso */
function semanaLista() {
  const at = treinoAtivo(), hj = at || hojeFila()[0], nm = T.novoM; T.novoM = null;
  const ls = [];
  if (ativMeta("academia")) ls.push(["academia", I.treino, "Academia", gymSem(), ativMeta("academia"), T.novoG, "feita"]);
  if (ativMeta("corrida")) ls.push(["corrida", TENIS, "Corrida / caminhada", runSem(), ativMeta("corrida"), T.novoR, "feita"]);
  MODS.filter(m => ativMeta(m.k) > 0).forEach(m => ls.push([m.k, ic(m.d), m.n, modSem(m), ativMeta(m.k), nm && nm.k === m.k ? nm.i : undefined, NOME_MASC.includes(m.k) ? "feito" : "feita"]));
  /* entrou no fim da semana, sem dia combinado até domingo */
  if (!ls.length) return '<p class="p2 mt">A meta da semana começa na segunda-feira.</p>';
  return `<ul class="slista">${ls.map(([k, ico, n, f, t, novo, g]) => { const ok = t && f >= t;
    const rot = `${n}: ${f} de ${t} nesta semana${at === k ? ", em andamento" : ok ? `. ${n} da semana ${g}` : ""}. Abrir`;
    return `<li><button class="slin${k === hj ? " hoje" : ""}" data-a="semIr" data-v="${k}" aria-label="${rot}">${ico}<span class="nm">${n}</span><span class="pts" aria-hidden="true">${Array.from({ length: t }, (_, i) => `<u class="${i < f ? "f" : ""}${i === novo ? " novo" : ""}"></u>`).join("")}</span><b class="vn" aria-hidden="true">${f}<small>/${t}</small></b>${ok ? I.certo.replace("<svg", '<svg class="ok"') : I.seta}</button></li>`; }).join("")}</ul>`;
}


/* pote pequeno do topo do treino: as moedas sobem a cada série */
const anilhaMini = (f0, f, bate) => `<svg class="mini${bate ? " bate" : ""}" viewBox="0 0 30 30" aria-hidden="true"><clipPath id="cpm"><rect x="6.5" y="9.5" width="17" height="18" rx="4.5"/></clipPath><rect x="5" y="8" width="20" height="21" rx="6" fill="#fff" opacity=".18"/><rect class="ouro" x="5" y="9.5" width="20" height="18" fill="var(--ambar)" clip-path="url(#cpm)" data-y="${((1 - f) * 18).toFixed(2)}" style="transform:translateY(${((1 - f0) * 18).toFixed(2)}px)"/><rect x="5" y="8" width="20" height="21" rx="6" fill="none" stroke="var(--txt)" stroke-width="1.6"/><rect x="8" y="3.5" width="14" height="5" rx="1.5" fill="var(--dado-f)" stroke="var(--txt)" stroke-width="1.4"/><g fill="var(--pote)"><ellipse cx="15" cy="20.5" rx="2.2" ry="1.8"/><circle cx="12.4" cy="18" r=".9"/><circle cx="14.2" cy="16.8" r=".9"/><circle cx="15.8" cy="16.8" r=".9"/><circle cx="17.6" cy="18" r=".9"/></g></svg>`;

