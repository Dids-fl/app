// Gera as páginas públicas que as lojas pedem, com os mesmos textos do app: node legal.mjs   (com --confere, só avisa se falta rodar)
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const { abrirApp } = createRequire(import.meta.url)("./fluxos-harness.cjs"), a = abrirApp();
const { docs, email } = JSON.parse(a.rodar("JSON.stringify({ docs: DOCS, email: EMPRESA.email })"));
const contato = email ? `Escreva para <a href="mailto:${email}">${email}</a> com o e-mail da sua conta.` : "O contato para pedir por e-mail ainda será definido.";
const excluir = ["Excluir sua conta do Pote", [
  ["Pelo app", "Abra Perfil, vá até o fim da tela e segure o botão Segure para excluir conta e dados até ele encher."],
  ["Sem o app", contato],
  ["O que sai", "Treinos, metas, pote, refeições, dados de saúde, fotos, a cópia da nuvem e o e-mail do cadastro."],
  ["Assinatura", "Excluir a conta não cancela a cobrança. Cancele na App Store ou no Google Play."]]];
const pagina = ([t, ps]) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<meta name="robots" content="noindex">
<title>${t} · Pote</title>
<style>:root{color-scheme:light dark}body{max-width:40rem;margin:0 auto;padding:34px 21px 55px;font:16px/1.6 system-ui,sans-serif;background:Canvas;color:CanvasText}h1{font-size:34px;line-height:1.2}h2{font-size:21px;margin:34px 0 8px}p{margin:0}.aviso{border:1px solid;border-radius:13px;padding:13px}a{color:inherit}</style>
</head>
<body>
<h1>${t}</h1>
<p class="aviso">Rascunho. Precisa de revisão jurídica antes do lançamento.</p>
${ps.map(([h, p]) => `<h2>${h}</h2>\n<p>${p}</p>`).join("\n")}
</body>
</html>
`;
let falta = false; mkdirSync(new URL("legal/", import.meta.url), { recursive: true });
for (const [nome, doc] of [["privacidade", docs.priv], ["termos", docs.termos], ["excluir-conta", excluir]]) {
  const url = new URL(`legal/${nome}.html`, import.meta.url), novo = pagina(doc); let antes = ""; try { antes = readFileSync(url, "utf8").replaceAll("\r\n", "\n"); } catch {}
  if (antes !== novo) { falta = true; if (!process.argv.includes("--confere")) writeFileSync(url, novo); }
}
if (falta && process.argv.includes("--confere")) { console.error("Rode: node legal.mjs"); process.exit(1); }
