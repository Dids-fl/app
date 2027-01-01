# Regras para quem mexe no código

Vale para pessoas e para assistentes de IA.

## Onde fica cada coisa

- `prototipo-pote-em-movimento/`: o app, sem build: `index.html`, `estilo.css` e `js/`. Estado em `S`, telas em `V` e ações em `AC`. Os arquivos de `js/` dividem o mesmo escopo e carregam na ordem do `index.html`: só `js/inicio.js` pode executar algo que dependa de todos.
- `app-expo/`: a casca nativa. Leia também o `AGENTS.md` de lá. Depois de mudar `.js` ou `.css` do protótipo, rode também `node app-expo/gera-nucleo.mjs` e confira a tela na versão nativa.
- `servidor-nuvem/` e `servidor-prato/`: Workers da Cloudflare.
- `testes-navegador/`: o cadastro inteiro no Chrome e no WebKit. Roda no GitHub a cada envio.
- `docs/`: ideia, regras, ameaças, checklist e materiais de lançamento.

## Antes de enviar

```powershell
node prototipo-pote-em-movimento/versao.mjs
node --test prototipo-pote-em-movimento/fluxos.test.cjs prototipo-pote-em-movimento/cenarios.test.cjs
node --test servidor-nuvem/teste.test.mjs servidor-prato/teste.test.mjs
```

Tela nova ou mudada também é vista em celular pequeno (320 px), claro e escuro, no Chrome e no WebKit.

## Telas

- Três tamanhos de texto (16, 21, 34) e raio 21. Espaços só com 1, 2, 3, 5, 8, 13, 21, 34 e 55.
- Texto à esquerda, em 3 ou 4 linhas verticais. O espaço separa; linha só em campo e escolha.
- Título em uma linha. Uma pergunta por tela. Um botão principal por bloco.
- Laranja só no que dá para tocar, amarelo no progresso e prata na doação. Cinza sempre neutro. No tema claro, o que é laranja no escuro continua laranja (`--acao` no botão, `--foco` em link, ícone e aba), forma amarela leva contorno (`--dado-f` com `--dado-c`), e texto, traço e borda de progresso usam `--dado`, também amarelo. Só o fundo muda entre os temas: nenhuma cor troca de lugar, e nada de cartão preto no claro. Cor nova do claro sai de `docs/cores-equivalentes.cjs`; o porquê está em `docs/cores.md`. Exceção aprovada: calorias e macros têm cor própria (`--cal-kcal`, `--cal-prot`, `--cal-carbo`, `--cal-gord`) nos círculos, gráficos e legendas.
- Erro: triângulo e texto, nunca só a cor, e sem fundo vermelho cheio.
- Ícones só do conjunto `I` e da função `ic()`.
- Datas como se fala: "Hoje", "segunda-feira", "21 de dezembro".
- Alvos de 48 ou mais, estado apertado em todo botão e respeito ao movimento reduzido.

## Segurança

- Nada de chaves, senhas ou dados de pessoas no repositório.
- Texto digitado ou vindo de fora passa por `esc()`.
- Nada de `<script>` solto nem `onclick=` no HTML: a política de conteúdo bloqueia. Biblioteca ou servidor novo entra na lista do `index.html`.
- O servidor confere tudo: o que vem do app não é prova de plano, de idade nem de treino.
- Dados simulados não vão para o app final.
