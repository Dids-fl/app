# Regras para quem mexe no código

Vale para pessoas e para assistentes de IA.

## Onde fica cada coisa

- `prototipo-pote-em-movimento/`: o app. Um `index.html` sem build, com estado em `S`, telas em `V` e ações em `AC`.
- `app-expo/`: a casca nativa. Leia também o `AGENTS.md` de lá.
- `servidor-nuvem/` e `servidor-prato/`: Workers da Cloudflare.
- `docs/`: ideia, regras, ameaças e checklist de lançamento.

## Antes de enviar

```powershell
node --test prototipo-pote-em-movimento/fluxos.test.cjs prototipo-pote-em-movimento/cenarios.test.cjs
node --test servidor-nuvem/teste.test.mjs servidor-prato/teste.test.mjs
```

Tela nova ou mudada também é vista em celular pequeno (320 px), claro e escuro, no Chrome e no WebKit.

## Telas

- Três tamanhos de texto (16, 21, 34) e raio 21. Espaços só com 1, 2, 3, 5, 8, 13, 21, 34 e 55.
- Texto à esquerda, em 3 ou 4 linhas verticais. O espaço separa; linha só em campo e escolha.
- Título em uma linha. Uma pergunta por tela. Um botão principal por bloco.
- Verde-limão só no que dá para tocar. Ícones só do conjunto `I` e da função `ic()`.
- Datas como se fala: "Hoje", "segunda-feira", "21 de dezembro".
- Alvos de 48 ou mais, estado apertado em todo botão e respeito ao movimento reduzido.

## Segurança

- Nada de chaves, senhas ou dados de pessoas no repositório.
- Texto digitado ou vindo de fora passa por `esc()`.
- O servidor confere tudo: o que vem do app não é prova de plano, de idade nem de treino.
- Dados simulados não vão para o app final.
