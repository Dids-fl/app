/* no Android, o app escreve o recado dele dentro da página */
{ const m = document.querySelector?.('meta[name="pote-nativo"]'); if (m && !window.poteNativo) try { window.poteNativo = JSON.parse(m.content); } catch (e) {} }
if (window.poteNativo?.sistema) document.documentElement.dataset.sistema = window.poteNativo.sistema;
/* carrega antes do resto. Conexão ruim: se um arquivo do app não chega, a página tenta de novo sozinha, até 2 vezes, em vez de abrir pela metade */
function poteFalta() { try { const n = +sessionStorage.getItem("pote-falta") || 0; if (window.poteTenta) return; if (n >= 2) return faltaAviso(); window.poteTenta = true; sessionStorage.setItem("pote-falta", n + 1); setTimeout(() => location.reload(), 800 * (n + 1)); } catch (e) {} }
/* tentou e não veio: sem o arquivo, algum botão não funciona. A pessoa fica sabendo e tenta quando a internet voltar */
function faltaAviso() {
  if (window.poteMeio) return; window.poteMeio = true;
  addEventListener("load", () => { const d = document.createElement("div"), b = document.createElement("button"); d.className = "meio"; d.setAttribute("role", "alert");
    d.textContent = "Parte do app não carregou. Confira a internet."; b.type = "button"; b.className = "btn"; b.textContent = "Tentar de novo"; b.addEventListener("click", () => location.reload()); d.append(b); document.body.append(d); });
}
document.addEventListener("error", e => { if (e.target.matches?.("[data-app]")) poteFalta(); }, true);
/* 3 anos de dados fictícios, só para teste: fora do app final (veja dados-simulados.js) */
if (/[?&]demo=anos(&|$)/.test(location.search) && (!window.poteNativo || window.poteNativo.dev)) document.write('<script src="dados-simulados.js"><\/script>');
