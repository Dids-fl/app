/* carrega antes do resto. Conexão ruim: se um arquivo do app não chega, a página tenta de novo sozinha, até 2 vezes, em vez de abrir pela metade */
function poteFalta() { try { const n = +sessionStorage.getItem("pote-falta") || 0; if (n >= 2 || window.poteTenta) return; window.poteTenta = true; sessionStorage.setItem("pote-falta", n + 1); setTimeout(() => location.reload(), 800 * (n + 1)); } catch (e) {} }
document.addEventListener("error", e => { if (e.target.matches?.("[data-app]")) poteFalta(); }, true);
/* letras do recibo e da lousa: chegam depois, sem segurar a página */
(() => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Caveat:wght@600;700&display=swap"; document.head.append(l); })();
/* 3 anos de dados fictícios, só para teste: fora do app final (veja dados-simulados.js) */
if (/[?&]demo=anos(&|$)/.test(location.search) && (!window.poteNativo || window.poteNativo.dev)) document.write('<script src="dados-simulados.js"><\/script>');
