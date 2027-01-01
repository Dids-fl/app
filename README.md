# Pote: cada treino enche o pote

Protótipo de um app de academia por assinatura em que cada treino cumprido separa uma parte da mensalidade para uma ONG escolhida pela pessoa. A pessoa define quantos treinos vai fazer por semana; o mascote, um porquinho-cofrinho, e o pote mostram quanto já foi separado no mês.

O documento completo da ideia (modelo de negócio, regras, pesquisa e decisões) está em [`docs/ideia-do-app.md`](docs/ideia-do-app.md).

> **Estado:** protótipo navegável, sem servidor nem contas de verdade. Todos os dados ficam no próprio aparelho (localStorage e IndexedDB). Os valores, ONGs e colegas que aparecem são de exemplo.

## O que tem no repositório

| Pasta ou arquivo | O que é |
|---|---|
| [`prototipo-pote-em-movimento/`](prototipo-pote-em-movimento/) | **Protótipo atual.** É o app que está sendo desenvolvido. |
| [`app-expo/`](app-expo/) | App do Expo: abre o protótipo no Expo Go, com a barra de abas nativa do celular. Como rodar em [`app-expo/README.md`](app-expo/README.md). |
| [`prototipo-treino-doacao/`](prototipo-treino-doacao/) | Primeira versão do protótipo. Fica como histórico; a Minha Academia nasceu aqui. |
| [`docs/ideia-do-app.md`](docs/ideia-do-app.md) | Documento da ideia, com o registro de cada mudança no protótipo. |
| [`docs/regras-de-seguranca.md`](docs/regras-de-seguranca.md), [`regras-de-autenticacao.md`](docs/regras-de-autenticacao.md), [`regras-de-dados.md`](docs/regras-de-dados.md) | Regras do projeto, com o que já existe e o que falta. |
| [`docs/mapa-de-ameacas.md`](docs/mapa-de-ameacas.md), [`checklist-de-lancamento.md`](docs/checklist-de-lancamento.md) | Riscos por prioridade e o que precisa estar pronto para lançar. |
| [`docs/cores.md`](docs/cores.md) | O que cada cor quer dizer, como os tons do tema claro são calculados e as regras ao mexer. |
| [`docs/open-saas.md`](docs/open-saas.md) | O que aproveitamos do Open SaaS, agora e quando houver assinatura. |
| [`compose.yml`](compose.yml) e [`docker/`](docker/README.md) | Sobe o protótipo e os dois servidores com um comando. |
| [`servidor-nuvem/`](servidor-nuvem/) e [`servidor-prato/`](servidor-prato/) | Servidores da cópia criptografada e da foto do prato. |
| [`AGENTS.md`](AGENTS.md) | Regras para quem mexe no código. |
| [`Pote-Resumo-da-Auditoria-v1.3.0.md`](Pote-Resumo-da-Auditoria-v1.3.0.md) | Resumo da auditoria de 08/12/2026: 630 critérios de UX, visual, acessibilidade, ciência comportamental e salvaguardas, com a lista de problemas por prioridade. |
| [`Pote-Matriz-de-Cobertura-Preenchida-v1.3.0.jsonl`](Pote-Matriz-de-Cobertura-Preenchida-v1.3.0.jsonl) | A matriz da auditoria, um critério por linha. |
| [`referencias-design-de-produto.md`](referencias-design-de-produto.md) | Guia das principais referências de design de produto por área. |
| [`biblioteca-referencias/LEIAME.md`](biblioteca-referencias/LEIAME.md) | Índice da biblioteca de referências usada no projeto, com o que é cada material. Os arquivos em si não estão no repositório porque são de outros autores; cada um pode ser baixado na fonte original. |

## Como abrir

O app é HTML, CSS e JavaScript puros, sem build e sem dependências para instalar. Para tudo funcionar, sirva a pasta por HTTP: o modelo `.onnx` da Minha Academia não carrega direto do arquivo (`file://`).

```powershell
cd prototipo-pote-em-movimento
py -m http.server 8766 --bind 127.0.0.1
```

Com Docker, `docker compose up --build` na raiz sobe também os servidores (veja [`docker/README.md`](docker/README.md)).

Abra `http://127.0.0.1:8766/index.html` para usar o app em toda a janela. No PC, abra `http://127.0.0.1:8766/index.html?demo=exemplo` para ver a conta de exemplo com a moldura e os controles de demonstração. Use `?demo=cadastro` para testar o começo de demonstração.

Na primeira vez, o app ajuda a montar o plano. Para voltar ao começo, apague a conta em Perfil, Configurações.

## Protótipo atual: `prototipo-pote-em-movimento`

### Telas

- **Início:** cartão Hoje com a atividade do dia e o próximo passo (e a tela Minha semana para planejar cada dia), cena com o porquinho, uma lousa com a sequência de dias de treino (com um foguinho animado) e o pote da ONG. Abaixo, a meta da semana desenhada para cada atividade:
  - academia: barra que ganha uma anilha de cada lado por treino;
  - corrida: pista vista de cima, com um corredor que avança;
  - outras atividades: um objeto da própria atividade, dividido no número de sessões da semana e completado em partes (piscina vista de cima em que o nadador vai do começo ao fim de cada raia, trocador de marchas de polegar da bicicleta, com visor de 0 até a meta da semana, ponteiro e o freio atrás, molas do reformer de pilates, kettlebell do funcional, que enche de baixo para cima e traz escrito o "peso" em sessões feitas/sessões da semana e, na dança fitness, o mesmo boneco em passos de uma coreografia, um por sessão da meta).
- **Treino rápido:** tempo, lugar (academia, casa com halteres ou casa sem nada) e parte do corpo, e o treino sai pronto.
- **App Saúde e Health Connect:** no Perfil, passos, calorias gastas, peso e os treinos do relógio, que entram na meta com um toque. Precisa do app instalado; nas demonstrações, os dados são inventados.
- **Treino:** ficha no estilo do Hevy (série, anterior, kg, repetições), com cronômetro de descanso, volume e séries feitas; corrida com gravação de distância e ritmo. As abas do topo trazem todas as atividades da pessoa: funcional e pilates usam a ficha de exercícios; bicicleta, natação e dança usam uma lista de etapas antes de gravar. Cada atividade mostra a lista "Meus treinos", com o treino de hoje no topo, "Começar" em cada cartão e os dias em que é feito e um menu ⋮ para editar, escolher dias, renomear, duplicar ou remover; "Novo treino" cria um do zero e "Explorar" traz o treino base e os recomendados. Em Minha semana, cada dia escolhe qual treino fazer.
- **Minha Academia:** a pessoa fotografa os aparelhos da academia e o app reconhece cada um no próprio aparelho, sem enviar fotos para a internet.
- **Amigos:** a turma e 10 disputas da semana num carrossel (Treinos, Dias ativos, Tempo, Volume, Séries, Recordes, Evolução, A pé, Pedal e Maior percurso), cada uma com uma cena desenhada a partir dos números, a classificação e a regra. A aba Treinos mostra o que cada pessoa fez, com o coração para comemorar. Pedro, Júlia e Rafa só existem na conta de exemplo. Sem o servidor de contas, a turma de verdade tem só você.
- **Progresso, dentro do Perfil:** a semana, um gráfico da evolução (o botão Trocar muda atividade, medida e período) e as páginas Recordes, Histórico e Alimentação. No Histórico, cada treino mostra tempo, volume e séries; os da semana aberta podem ser corrigidos ou apagados.
- **Seu pote, dentro do Perfil:** quanto foi separado para a ONG.
- **Perfil:** a pessoa e três números no topo, meta da semana (com Minha semana e notificações), pote, ONG, plano, personal, meta de calorias e convite. A engrenagem abre Configurações: nome, conta, dados de saúde, aparência, pausa, cópia dos dados, privacidade e exclusão da conta.
- **Montar o plano (primeira abertura):** uma pergunta por tela: objetivo, idade (só para maiores de 18), nome, ponto de partida, o que treinar, vezes por semana, limitações (opcional, com consentimento), ONG e dias. Depois mostra o plano, a assinatura e, por último, a conta, que pode ficar para depois.

### Regras principais

- Planos de exemplo: **Pro** (R$ 29 por mês, até R$ 10 por mês para a ONG, com proteção de sequência) e **Básico** (R$ 23 por mês, até R$ 5 por mês).
- A meta é de pelo menos 2 treinos por semana, somando todas as atividades, sem teto no total (cada atividade vai de 0 a 6), sem dia fixo. As metas valem o mês inteiro.
- Cada treino cumprido separa uma parcela do teto do plano. O valor dos treinos não feitos fica com a empresa, e o app diz isso de forma clara.
- A sequência conta semanas com a meta cumprida; a pausa congela a sequência sem quebrar.

### Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | A página: política de conteúdo e a lista dos arquivos, na ordem em que carregam. |
| `estilo.css` | Todos os estilos, com os tokens no topo, em variáveis CSS. |
| `js/base.js`, `js/estado.js`, `js/desenhos.js` | Datas e textos, o que fica guardado e os desenhos em SVG. |
| `js/variacoes.js` | Junta as variações de cada movimento: a lista curta, a escolha da variação e o nome curto no treino. |
| `js/porquinho.js` | O porquinho do cadastro: poses e movimentos. |
| `js/telas.js`, `js/academia.js`, `js/percurso.js`, `js/fim.js`, `js/exercicio.js`, `js/treinos.js`, `js/semana.js` | Início e treinos: academia, corrida com mapa, fim de treino, exercícios, meus treinos e semana. |
| `js/rapido.js` | Treino rápido: as três perguntas, as listas de exercícios por lugar e a conta do tempo. |
| `js/celular.js` | Dados do app Saúde e do Health Connect: a tela, o aviso no Início e a entrada do treino do relógio. |
| `js/amigos.js`, `js/amigos-cenas.js` | A aba Amigos (turma, disputas e treinos dos amigos) e as 10 cenas desenhadas em SVG a partir dos números da semana. |
| `js/progresso.js`, `js/perfil.js`, `js/calorias.js`, `js/cadastro.js` | Progresso, Perfil com Seu pote e gráficos de evolução, Calorias, e o cadastro com os planos. |
| `js/desenhar.js`, `js/acoes.js`, `js/inicio.js` | Monta a tela, responde aos toques (`AC`) e liga tudo. |
| `js/carga.js` | Carrega primeiro: tenta de novo se a conexão falhar e busca as fontes. |
| `versao.mjs` | Marca a versão de cada arquivo. Rode depois de mudar `.js` ou `.css`. |
| `minha-academia.js` | Motor de reconhecimento de aparelhos por foto: CLIP (transformers.js), OCR da placa (Tesseract.js), SlimSAM para recortar o aparelho e o classificador treinado. Guarda as fotos no IndexedDB. |
| `equipamentos.js` | Catálogo de aparelhos de academia, com nome, músculos e exercícios de cada um. |
| `equipamentos-emb.js` | Vetores de texto do catálogo, pré-calculados para o reconhecimento. |
| `exercicios.js` | Base de exercícios em português. |
| `exercicios-textos.js` | Como fazer cada um dos 2.521 exercícios de `exercicios.js` (posição, movimento e cuidado), os outros nomes que a busca aceita e a lista dos perigosos, com o motivo. |
| `exercicios-variacoes.js` | Monta 3.886 variações de musculação, funcional e calistenia (onde fica o peso, a postura ou o apoio), com texto próprio. |
| `exercicios-modalidades.js` | Mais 1.240 exercícios (496 novos e 744 variações) de pilates, mobilidade, cardio, caneleira, máquinas, cross training e calistenia. Usa as ferramentas do arquivo de variações. Total da base: 7.647 exercícios. |
| `catalogo.mjs` | Gera `docs/catalogo-de-exercicios.csv` a partir da base. Rode depois de mudar os exercícios. |
| `modelos/` | Classificador EfficientNet-Lite0 (ONNX, fp16) treinado com fotos de aparelhos e a lista de classes. |
| `icone/` | Ícone do app em vários tamanhos. |
| `tokens.json` | Tokens de design (cores dos dois temas, tipografia, espaçamentos e raios), para levar ao app nativo. |
| `pesquisa-marca.md` | Resumo da pesquisa de marca que orientou a identidade visual. |

### Como o código está organizado

O código segue um padrão simples, sem framework:

- **Estado:** o objeto `S`, salvo no `localStorage` pela função `salvar()`. `T` guarda o estado passageiro da tela (animações, toques).
- **Telas:** cada tela é uma função em `V` que devolve HTML em texto. `desenhar()` monta a tela atual e liga as animações.
- **Ações:** os botões têm `data-a="nome"`; um único ouvinte de clique chama `AC.nome()`.
- **Desenhos:** tudo é SVG gerado em código (porquinho, pote, lousa, anilhas, pista e os mapas das atividades), com as cores dos temas claro e escuro. Laranja é o que se toca, amarelo é progresso e prata é doação. Os tons do tema claro são calculados para o olho ver o mesmo que no escuro: veja [`docs/cores.md`](docs/cores.md).
- **Acessibilidade:** alvos de toque de pelo menos 48 px, contraste conferido nos dois temas, textos para leitor de tela nos desenhos e animações desligadas quando o aparelho pede movimento reduzido.

### Tecnologias

- HTML, CSS e JavaScript, sem build.
- Fontes: Barlow Condensed (números e títulos) e Caveat (lousa), pelo Google Fonts.
- Minha Academia: [transformers.js](https://github.com/huggingface/transformers.js) (MobileCLIP e SlimSAM), [Tesseract.js](https://github.com/naptha/tesseract.js) e [ONNX Runtime Web](https://onnxruntime.ai/), carregados por CDN quando a pessoa usa a função.
- O classificador foi treinado com datasets de aparelhos de academia sob licença CC BY 4.0 (GymBro, Bangkit, FitFuel, xuejun-hong e xiaoshis); os detalhes estão no documento da ideia.

## Próximos passos

- Testar com 8 a 12 adultos que treinam, no celular.
- Resolver os itens P0 e P1 da auditoria.
- Revisão jurídica de LGPD, assinatura e repasse para ONGs antes de qualquer lançamento.
