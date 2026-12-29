/* no Android, o app escreve o recado dele dentro da página */
{ const m = document.querySelector?.('meta[name="pote-nativo"]'); if (m && !window.poteNativo) try { window.poteNativo = JSON.parse(m.content); } catch (e) {} }
if (window.poteNativo?.sistema) document.documentElement.dataset.sistema = window.poteNativo.sistema;
/* carrega antes do resto. Conexão ruim: se um arquivo do app não chega, a página tenta de novo sozinha, até 2 vezes, em vez de abrir pela metade */
function poteFalta() { try { const n = +sessionStorage.getItem("pote-falta") || 0; if (n >= 2 || window.poteTenta) return; window.poteTenta = true; sessionStorage.setItem("pote-falta", n + 1); setTimeout(() => location.reload(), 800 * (n + 1)); } catch (e) {} }
document.addEventListener("error", e => { if (e.target.matches?.("[data-app]")) poteFalta(); }, true);
/* 3 anos de dados fictícios, só para teste: fora do app final (veja dados-simulados.js) */
if (/[?&]demo=anos(&|$)/.test(location.search) && (!window.poteNativo || window.poteNativo.dev)) document.write('<script src="dados-simulados.js"><\/script>');
