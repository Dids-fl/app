# App de academia: treino que vira doação

Nov 13, 2026 · @diego · atualizado em 14/11/2026

## Resumo

Um app de academia por assinatura em que cada treino verificado libera uma doação para uma ONG escolhida pelo usuário. O usuário define quantas vezes vai treinar por semana; cada treino cumprido libera uma fatia do "pote da ONG", e cada treino prometido e não cumprido fica com o app, de forma explícita. Um mascote irritante, no estilo da coruja do Duolingo, provoca o usuário: a sensação é de estar tirando dinheiro do mascote para dar à ONG. No fim do mês, o usuário recebe um certificado para postar nas redes, no estilo das corridas do Strava.

## Como funciona

1. O usuário assina um plano (mensal ou anual). Cada plano tem duas partes: uma **fixa**, que fica com o app, e o **pote da ONG**.
2. O usuário escolhe uma ONG entre as parceiras.
3. Na primeira abertura, um **questionário** define as metas semanais: **quantos treinos de academia e quantas corridas por semana**. Não há dias fixos. Qualquer um dos dois tipos pode ficar em zero, mas o total precisa ser de pelo menos 2 por semana. Desde 11/12/2026 não há teto no total; cada atividade vai de 0 a 6. O app calcula o total do mês. Durante a semana, não dá para trocar um treino de academia por uma corrida, nem o contrário. As metas só mudam no mês seguinte (Perfil → metas do próximo mês ou "Refazer questionário"). Dias preferidos são opcionais e servem só para lembretes.

   **Questionário inicial** (uma pergunta por tela, toque único, e só pergunta sobre o tipo de treino que a pessoa escolheu):
   - **O que vai treinar:** academia, corrida ou os dois.
   - **Academia:** objetivo (massa, perder gordura, força, saúde, definição), experiência, onde treina (academia completa, de condomínio, em casa com halteres, só peso corporal), tempo por treino e meta semanal.
   - **Corrida:** objetivo (começar, perder peso, 5 km, 10 km, meia maratona, correr mais rápido), nível atual, tempo por corrida e meta semanal.
   - **Limitações** (opcional): joelho, ombro, lombar. Servem para tirar exercícios de risco. **Atenção à LGPD:** isso é dado de saúde, um dado sensível; no app real, precisa de consentimento específico e de explicação de como é usado.
   - **Time (ONG)** → tela "Montando seu plano…" (ilusão de esforço) → **"Seu plano"**, com o programa de academia e o plano de corrida recomendados e o motivo, mais "cada treino vai liberar R$ X pro seu time" → planos de assinatura → "Tudo pronto".
4. **Valor por treino = pote da ONG ÷ total de treinos comprometidos no mês.**
5. Cada treino verificado libera esse valor para a ONG, até o limite semanal.
6. Cada treino comprometido e não cumprido fica com o app. Isso é **explícito**: antes de assinar, um texto neutro diz que o valor dos treinos não feitos fica com a empresa Pote. O mascote faz a piada, mas não é a única explicação.
7. Se o usuário cumprir 100%, todo o pote vai para a ONG.
8. No fim do mês, o app mostra quanto foi liberado e gera o certificado para compartilhar.

**Exemplo (plano Pro, R$29,90, pote de R$10):** compromisso de 3x por semana num mês de 4 semanas = 12 treinos → cada treino libera R$0,83. Se fizer 10 dos 12, R$8,33 vão para a ONG e R$1,67 ficam com o app.

### Regras do compromisso

- **Limite semanal:** só contam para a doação até N treinos por semana (N = compromisso). Não dá para concentrar treinos numa semana para compensar outra.
- **Treinos extras** (acima do compromisso) não liberam dinheiro. Só o primeiro extra da semana rende pontos, e o app sugere descanso para quem já treinou no dia.
- **Semanas na virada do mês:** a semana pertence ao mês em que termina (domingo). Por isso o mês tem 4 ou 5 semanas, e o valor por treino usa esse mesmo número. Os centavos são distribuídos para que cumprir 100% dê exatamente o teto do plano.
- **Não dá para mudar o compromisso no meio do mês.**
- **Pergunta mensal:** por padrão, o app pergunta o compromisso na primeira vez que o usuário abre o app no mês, já preenchido com o valor do mês anterior e com uma provocação do mascote ("vai manter os 3 ou vai amarelar?"). O usuário pode ativar a opção de compromisso fixo, que repete o mesmo valor todo mês.

### Regras do dinheiro e dos dados (08/12/2026, já no protótipo)

- **Cada treino guarda a ONG e o valor do momento em que foi feito.** O pote é a soma desses lançamentos.
- **Trocar de ONG** pede confirmação e vale só para os próximos treinos. O que já foi liberado continua com a ONG anterior, e o certificado mostra o valor de cada uma.
- **Treino feito no teste grátis nunca vira dinheiro,** nem depois que a assinatura começa.
- **Trocar de plano** vale a partir da próxima renovação, com a data na tela. No teste grátis, a troca é na hora, porque nada foi cobrado nem liberado.
- **O treino é contado ao finalizar,** uma única vez. O botão "Continuar" do resumo só navega.
- **O tempo do treino segue a hora real,** mesmo com a tela bloqueada. Ausência de mais de 1 hora no treino não conta; na corrida, mais de 4 horas pausa a gravação.
- **Limitações físicas (dado de saúde)** só são guardadas com autorização específica. Sem ela, o app funciona sem a adaptação. Dá para apagar em Perfil → Configurações; os treinos já montados ficam.

### Regras definidas na correção dos P1 (09/12/2026, já no protótipo)

- **Estados do dinheiro:** separado (treino registrado) → conferido (no fechamento do mês) → repassado (no mês seguinte, com comprovante). Nada aparece como "doado" ou "liberado" em carimbo antes do repasse. O certificado do mês em andamento é uma **prévia**. Um extrato mostra cada treino, o valor e a ONG.
- **Pausa** (doença, lesão ou viagem): por uma semana ou até a pessoa voltar, sem justificar e sem limite de uso. A sequência não sobe nem zera. Treinos não feitos na pausa não separam dinheiro, e a assinatura segue normal.
- **Idade mínima: 18 anos.** A faixa de idade é a primeira pergunta, e menores não concluem o cadastro. *Falta a revisão jurídica (LGPD e ECA Digital).*
- **Cancelar** fica no cartão do plano, sem telas de retenção, e leva à loja.
- **Privacidade e dados** (Perfil): política, termos, exportar e excluir conta. *Os textos são rascunhos; faltam a revisão jurídica e o contato do responsável pelos dados.*
- **Alarmes:** cada treino da semana pode ter o seu alarme, no horário que a pessoa escolher em Minha semana; silêncio de 7 dias com um toque; o alarme não toca se o treino já foi feito, se a pausa está ligada ou se a semana foi cumprida.
- **Valores fora do comum** (300 kg ou mais, mais de 100 repetições): o app pergunta antes de marcar a série. A partir de 1.000 kg, não aceita.
- **Descartar treino e finalizar corrida** pedem confirmação quando há dados a perder.

### Verificação do treino

O compromisso pode misturar academia e corrida (ex.: 2 de academia + 1 de corrida por semana). Não há check-in por GPS na academia.

- **Academia:** o treino vale quando a pessoa marca ✓ em **todas as séries de todos os exercícios** do treino **e** o tempo do treino passa do **tempo mínimo** estimado para aqueles exercícios. Se ela terminar antes, o app avisa quanto falta e o treino só conta quando o tempo for atingido.
  - **Tempo mínimo (proposta):** soma, para cada série, de um tempo de execução (cerca de 30 s) mais o descanso configurado entre as séries (sem descanso depois da última série de cada exercício), com uma margem de cerca de 70% para não punir quem é rápido. Exemplo: 4 exercícios × 4 séries, descanso de 2 min → (16 × 30 s + 12 × 120 s) × 0,7 ≈ 22 min.
  - Séries de aquecimento não entram no cálculo.
- **Corrida:** verificada por GPS (com filtros contra saltos impossíveis) ou por relógio, Apple Health e Google Fit.
- Tudo validado no servidor.

## Mascote e gamificação

**Mascote:** irritante de propósito. Lembra o usuário de treinar, e faz piada de si mesmo, pão-duro e derrotado. **Não culpa a pessoa** por faltar, parar ou descartar um treino. O tom é ajustável (debochado, leve ou neutro), e saúde, dinheiro e erro são sempre neutros. O usuário deve sentir que está tirando dinheiro do mascote para dar à ONG. É a personalidade da marca e a principal fonte de conteúdo para as redes sociais.

**Gamificação:**
- Pontos e elogios (inclusive por treinos extras)
- Conquistas
- Progressão de carga, aumento de km e de duração de treino
- Ligas entre amigos
- Rankings mensais, em abas:
  - Quanto doou
  - Quantas vezes foi à academia
  - Quantos km correu
  - Ranking por ONG
  - Peso levantado: **só no ranking entre amigos**, porque é anotado à mão e fácil de burlar. No ranking geral, usar **% de progressão de carga** (compara a pessoa com ela mesma).

## ONGs como times

A ONG apoiada funciona como o **time** do usuário, e as ONGs disputam entre si quem libera mais dinheiro no mês. A rivalidade incentiva cada time a passar o outro, e o usuário passa a treinar "pelo time".

- **Identidade de time:** cada ONG tem escudo e cor próprios. O escudo aparece na barra superior, no perfil e no certificado ("Jogando pelo time Patas Felizes").
- **Clássico do mês:** confronto direto entre duas ONGs, com placar no estilo transmissão esportiva ("PATAS R$ 2.340 × R$ 2.415 MAR LIMPO"), "faltam R$ 75 pra virar", dias restantes e quem mais liberou no time.
- **Tabela das ONGs:** ranking mensal com total liberado, número de membros e média por membro.
- **Em todo lugar:** o resumo do treino mostra "+R$ 0,77 pro placar do seu time", e o porquinho cutuca quando o rival está na frente.
- **Ponto de atenção (justiça):** ONGs com mais membros tendem a ganhar no total. Opções: emparelhar os clássicos por tamanho parecido; ou ter dois títulos, um por total e outro por média por membro.
- **Ponto de atenção (parceiras):** combinar com as ONGs que a rivalidade é amistosa. Uma ideia é um bônus simbólico do app ou de um patrocinador para a ONG campeã do mês.

## Certificado e transparência

- **Quem doa formalmente é a empresa.** O usuário paga pela assinatura do app, e a empresa doa conforme os treinos dele.
- **Certificado do mês (ilustrativo):** no formato de stories, com o mascote, o valor e o nome da ONG. Texto no modelo: "Você liberou R$8,33, doados pela [marca] à [ONG]". Não usar "você doou", para evitar problemas com as lojas e com o Código de Defesa do Consumidor. Feito para postar no Instagram, Facebook e outras redes: o usuário mostra que treina e faz o bem, e o app ganha divulgação gratuita.
- **Comprovantes:** os repasses às ONGs são feitos uma vez por mês, em lote, e os comprovantes ficam públicos no app.
- **ONGs parceiras:** começar com 3 a 5.
- A pendência é verificar a regra da Apple sobre doações em apps antes de lançar.

## Funções do app

- **Treinos não vêm prontos.** No questionário, a pessoa escolhe só os dias. Dentro do app, para cada dia de academia, ela escolhe entre:
  - **Treino pronto:** biblioteca de treinos recomendados, por nível e divisão (corpo todo, A·B·C, superior/inferior, push·pull·legs). O destaque "Recomendado para você" combina com o número de dias escolhidos. Pode distribuir a divisão pela semana inteira ou usar o treino só num dia.
  - **Montar o meu:** escolhe exercícios na biblioteca (por grupo muscular), define séries e descanso, ordena e salva em "Meus treinos" para reutilizar. O tempo mínimo é calculado na hora.
- **Base de exercícios completa:** todos os grupos musculares; todos os equipamentos (peso livre, todas as máquinas comuns de academia, polia, smith, kettlebell, elástico, TRX, peso corporal etc.); e os tipos musculação, calistenia, funcional, cardio em aparelho, mobilidade e pilates de solo. Busca e filtros por grupo, equipamento e tipo. Cada exercício tem as colunas certas: carga (kg + reps), peso corporal (+kg), assistido (−kg), só reps, tempo (prancha) ou distância + tempo (esteira).
  - **No app real:** começar por uma base aberta em vez de escrever tudo do zero, e traduzir e revisar. Opções: wger (código aberto) e free-exercise-db (cerca de 800 exercícios com imagens). Há também APIs pagas com GIFs, como a ExerciseDB. Conferir a licença de cada uma antes de usar.
- Aba de exercícios: montar treino e anotar carga
- Aba de corrida: km, tempo e pace
- Aba de pilates (ideia)
- Check-in, mascote, pote e rankings

**Ordem de construção sugerida:** check-in + mascote + pote + ranking → treino com carga → corrida → pilates.

## O que aproveitar de outros apps

Extraído das cópias de estudo em `rea/` (app de idiomas, app de registro de treino, app de academia e app de corrida). São mecânicas genéricas, que devem ser reimplementadas do zero com identidade própria (nada de código, nome, mascote ou arte desses apps).

### Do app de idiomas: hábito e competição
- **Sequência (ofensiva) com proteção.** Lá é diária: +1 por dia, zera se falhar, e há no máximo 2 proteções guardadas, cada uma salva um dia perdido. **Aqui:** sequência **semanal** (semanas com o compromisso cumprido), porque treinar todo dia não é saudável. A proteção vem com o plano (Pro 1 por mês, Solidário 2) e é usada sozinha quando a semana não fecha. Para doença, lesão ou viagem existe a **pausa**, em qualquer plano. A proteção salva a sequência, **não** libera dinheiro.
- **Ligas semanais.** 10 níveis; grupos de cerca de 30 pessoas; os 7 primeiros sobem, os 5 últimos descem; o primeiro nível não rebaixa (números estimados). **Aqui:** liga por pontos de treino verificado, que reinicia toda semana.
- **Missões** com modelos que mudam o número ("ganhe X pontos", "complete X lições"). **Aqui:** missões semanais, como "cumpra o compromisso", "bata um recorde", "corra 5 km", "treine antes das 8h".
- **Comemorações em marcos:** sequências de 5, 10, 15, 20 e 25 acertos seguidos e "lição perfeita". **Aqui:** o mascote reage a marcos (5º treino seguido cumprido, mês 100%, pote cheio).
- **Resumo no fim da sessão:** total de pontos, tempo e precisão. **Aqui:** resumo do treino com tempo, volume, recordes e "R$0,83 liberados".
- **Moeda virtual e loja:** proteção da sequência, bônus em dobro por tempo limitado. **Aqui:** pontos compram proteção e itens visuais para o mascote. A moeda **nunca** compra doação.
- **Não usar:** a energia que limita o uso. Ela bloqueia quem quer treinar, o oposto do objetivo.

### Do app de registro de treino: musculação
- **1RM estimado** = peso ÷ fator da tabela de repetições (1→1; 5→0,89; 10→0,75; 20→0,60; 30→0,50). Acima de 30 repetições, usar 0,5.
- **Recordes pessoais automáticos:** maior peso, melhor 1RM, melhor volume de série e melhor volume do treino. Só conta valor **estritamente maior**; o primeiro registro vira o recorde. Isso alimenta o ranking de "% de progressão de carga" e as comemorações do mascote.
- **Coluna "anterior":** mostra o que a pessoa fez na mesma série do último treino, o que ajuda a progredir a carga.
- **Descanso:** cronômetro com notificação, botões −15 s e +15 s, opção de pular; opções de 0 a 120 s de 5 em 5 e de 135 a 300 s de 15 em 15.
- **Tipos de série:** normal, aquecimento, falha e drop set, com a opção de contar ou não o aquecimento nas estatísticas.
- **Checagens de bom senso:** treino com mais de 5 horas pergunta "Treino de X horas?". Do app de academia vem o aviso de carga a partir de 300 kg. **Aqui:** essas checagens também protegem o ranking contra dados absurdos.
- **Rotinas prontas** por nível e frequência ("Iniciante · 3x por semana"). **Aqui:** sugerir uma rotina que combine com o compromisso semanal escolhido.
- **Título automático** pelo horário (matinal, da tarde, noturno, de madrugada) e gráfico das últimas 12 semanas.

### Do app de academia: personalização e metas
- **Onboarding em 4 etapas** (metas, perfil, atividade, saúde), com uma tela de "processando" e um "Tudo pronto, {nome}!". **Aqui:** é o formato do questionário do compromisso, com o mascote já provocando no final.
- **Divisão sugerida do dia** (A → B → C → A, "sugerido para hoje").
- **Metas com prazo:** tipo, valor e período; o quadro mostra atual, quanto falta, se atingiu e quantos dias restam.
- **Medidas corporais e fotos de antes e depois,** com lembretes de reavaliação (29, 30 e 45 dias).
- **Aviso de saúde:** "Esta análise é informativa e não substitui a avaliação de um profissional".
- **Fora do escopo:** bioimpedância, nutrição com IA e teleconsulta.

### Do app de corrida: gravação e comunidade
- **Gravação de corrida:** estados (gravando, pausa automática, pausado, salvo, descartado). A pausa automática no pedal usa a velocidade do GPS (abaixo de 0,33 m/s por 10 s); na corrida usa o acelerômetro.
- **Filtros de GPS:** ignora pontos com aceleração de 11 m/s² ou mais e pontos a menos de 3 m do anterior. **Aqui:** os mesmos filtros servem para **verificar treinos e barrar GPS falso** (saltos impossíveis).
- **Parciais por km,** ritmo da parcial atual (só depois de 5 s) e subida acumulada com limiar de 8 m (ignora saltos acima de 10 m).
- **Melhores marcas** de 1 km, 5 km e 10 km.
- **Desafios mensais** ("X de Y este mês", "Desafio concluído!"), clubes e eventos. **Aqui:** cada ONG vira um **clube** com meta coletiva ("a comunidade da ONG X liberou R$ 2.340 este mês") e desafios mensais.
- **Privacidade da atividade:** todos, seguidores ou só eu; opção de esconder do feed.
- **Feed** com curtidas e comentários. Fica para depois do MVP.

### Do app de treino com anilhas: detalhes de academia
- **Fórmulas de 1RM:** Brzycki (padrão), Epley e uma híbrida (Brzycki abaixo de 8 repetições, Epley acima de 10, mistura entre as duas). Também estima o peso para X repetições.
- **Calculadora de anilhas:** quantas anilhas pôr de cada lado, conforme a barra (olímpica 20 kg, curta 15, EZ 7, hexagonal 34) e as anilhas disponíveis (50 a 0,125 kg). Mostra o peso que sobra se não fechar exato.
- **Aquecimento automático:** barra vazia × 5, 50% × 3 e 80% × 3 do peso de trabalho, nunca abaixo do peso da barra.
- **Descanso:** começa sozinho ao concluir a série (padrão 120 s, ajuste de 30 s); aquecimento e drop set sem descanso; supersérie com 60 s.
- **Séries de aquecimento** não contam em volume, gráficos nem recordes.
- **Recordes por tipo de exercício:** carga (1RM, volume, peso máximo), peso corporal (repetições, carga adicional), cardio (melhor ritmo, maior distância, maior duração).
- **Colunas por tipo de exercício:** carga (kg + reps), peso corporal (+kg), assistido (−kg), só reps, cardio (km + tempo), duração (tempo).
- **Mensagens de marco:** "Parabéns! Este é o treino número N!" e "Salvar como modelo de treino?".

### Prioridade para o seu app
1. **MVP:** onboarding com compromisso, sequência semanal com proteção, barra de progresso do pote, resumo do treino com valor liberado, certificado, liga semanal e clubes por ONG.
2. **Fase 2 (musculação):** registro com coluna "anterior", recordes e 1RM, descanso, rotinas sugeridas e checagens de bom senso.
3. **Fase 3 (corrida):** gravação com pausa automática, parciais, melhores marcas e filtros de GPS.
4. **Depois:** metas com prazo, medidas e fotos, feed social e pilates.

## Estrutura do app e design

### Identidade visual: "Arena + Recibo" (decidido em 14/11/2026)
A primeira versão do protótipo ficou parecida demais com o Duolingo (trilha de círculos em zigue-zague, botões "3D" redondos, fonte arredondada, fundo azul-petróleo). A identidade escolhida mistura duas direções:

- **Personalidade:** competitivo, debochado e generoso.
- **Arena (o app em geral):** visual de placar esportivo.
  - Base quase preta (#0B0B0C), cartões grafite, texto branco.
  - **Laranja-sinal (#FF5A1F)** como cor da marca e dos botões principais.
  - **Fonte condensada e itálica** (Barlow Condensed) para títulos, números e botões, em maiúsculas; fonte neutra para texto corrido.
  - **Botões com corte diagonal** (forma de paralelogramo) no lugar do botão "3D" redondo; cartões retos ou com cantos pequenos.
  - Barra inferior limpa, sem caixinhas: a aba ativa é marcada por um traço laranja.
- **Elemento-assinatura: a barra de anilhas.** A barra da tela inicial tem **só os treinos de academia** da semana: cada treino cumprido coloca um par de anilhas laranja, e a semana completa é a barra carregada. Logo abaixo da barra fica o botão **"INICIAR TREINO"**, para deixar claro que o treino começa por ali. **Corrida tem a mesma importância:** um bloco do mesmo tamanho, com uma **pista de atletismo oval** dividida em trechos, um por corrida da semana. Cada corrida feita enche um trecho de amarelo e o corredor avança; a semana completa fecha a volta. No centro aparecem os km da semana, e embaixo fica o botão amarelo "INICIAR CORRIDA". Quem não marcou academia vê só a pista; quem não marcou corrida vê só a barra. O mês é uma pilha de barras. O mesmo símbolo vai para o ícone do app, o carregamento e as comemorações.
- **Recibo (tudo o que envolve dinheiro):** pote, resumo do valor liberado, certificado e comprovantes.
  - Papel creme (#EDE6D6) sobre o fundo escuro, linhas tracejadas, valores em fonte monoespaçada (Space Mono).
  - **Carimbo "SEPARADO" em rosa**, levemente torto; "PAGO" só aparece depois do repasse. Sobre o papel, o rosa é mais escuro (#A81E55), para dar leitura; sobre o preto, #E0457B. O rosa é exclusivo de dinheiro e ONG.
  - Valores liberados em verde-dinheiro (#7CF29C) quando aparecem fora do recibo.
- **Mascote:** o porquinho continua, redesenhado com traço grosso e expressões mais exageradas. A versão final (e o logo) deve ser feita por um ilustrador antes do lançamento.
- **Feedback de jogo:** vibração, sons curtos, anilha "batendo" na barra, carimbo descendo no recibo, números subindo ("+R$0,77") e o porquinho reagindo.

### Nova direção em teste: "Pote em Movimento" (09/12/2026)

Direção escolhida no brief visual v1.0. O estudo de aceitação recomenda mantê-la no protótipo e testar com pessoas antes de consolidar. Está em uma cópia separada, `app/prototipo-pote-em-movimento/index.html`. **A "Arena + Recibo" continua no protótipo completo até a nova ser aprovada.**

- **Feito na cópia (app inteiro desde 09/12/2026):** questionário de entrada, Início, Treino (Academia e Corrida), Progresso, Impacto, Perfil e Planos, nos temas claro e escuro, que seguem o celular.
- **Cor e forma:** verde-petróleo na ação principal, âmbar na ilustração e no estado pendente, fonte do sistema. Formas mais retas na ficha e mais suaves no resto.
- **Ficha:** mostra a "Carga anterior" com a data, separada da "Carga de hoje". Histórico a um toque. Série registrada pode ser corrigida.
- **Demonstração:** só toca quando a pessoa pede, com pausa, posições paradas e passos em texto. Há animação em 2 exercícios.
- **Progresso:** separa zero de "sem dados", a meta antiga da atual e a carga medida da estimativa.
- **Impacto:** cada etapa tem texto (separado, conferência, repasse), e a tela diz que a ONG ainda não recebeu.
- **Porquinho (decidido em 09/12/2026):** redesenhado sem contorno preto, só no Início e no fim do treino. Fora da ficha.
- **Menu (decidido em 09/12/2026):** 5 abas: Início, Treino (Academia | Corrida), Progresso (Treinos por semana | Carga | Liga da semana, com a sequência no topo), Impacto (Seu pote | Times das ONGs) e Perfil. As ligas ficam dentro de Progresso e Impacto, não numa aba própria.
- **Questionário:** abre no primeiro uso. Idade (menor de 18 é bloqueado e nada é guardado), objetivo, experiência, metas, limitações com autorização separada, ONG, plano recomendado, planos com 7 dias grátis, a semana com alarmes. "Refazer o questionário" no Perfil passa só pelas perguntas de treino.
- **Metas na demonstração:** a conta de exemplo mostra novembro já em andamento; as respostas do questionário e as metas mudadas no Perfil valem a partir de dezembro.
- **Corrida:** GPS simulado, corrida ou caminhada, pausa, parciais por km. Conta a partir de 1 km e só 1 por semana entra no pote.
- **Perfil:** plano (trocar vale na renovação, cancelar e reativar), metas de dezembro, pausa, Minha semana com o próximo alarme, tom do porquinho, aparência, trocar de ONG, dados de saúde, privacidade (rascunhos de política e termos, exportar, excluir).
- **Minha Academia (levada em 09/12/2026):** fica dentro de Treino > Academia. Mesmo motor do protótipo completo (recorte por toque, CLIP, leitura da placa e classificador treinado), em `minha-academia.js`, com as telas refeitas na nova identidade e sem o porquinho. Exportar dados leva as fotos, e excluir a conta apaga o inventário.
- **Sistema de design (09/12/2026):** tokens em `tokens.json` e no topo do `index.html`: espaço em múltiplos de 4, tipo 12/14/16/20/28/48 com pesos 400/600/700, raios 8 (ficha), 16 (botões), 20 (cartões), sombra só no que flutua, movimento de 150 a 250 ms. O destino final é a loja de apps; o refino segue no protótipo e os tokens vão para o Expo (NativeWind e react-native-reusables).
- **Início refeito (09/12/2026):** um elemento principal (o próximo treino, com o porquinho) e um resumo em linhas, sem cartões: semana, carga do leg press e pote do mês. Pausa vira um aviso dentro do topo; o aviso de conta de exemplo foi para o fim.
- **Ficha de treino refeita (09/12/2026):** durante o treino somem as abas Academia/Corrida; topo com tempo, séries e barra de progresso; "Exercício N de 5" acima do nome; "Finalizar" do topo vira botão secundário; quando todas as séries estão feitas aparece um bloco no fim com o único botão principal ("Finalizar treino", ou "Ver o que falta" se ainda faltar tempo); descanso com barra que esvazia. Corrigir uma série agora abre o exercício certo.
- **Resumo do treino refeito (09/12/2026):** o valor separado sobe para o topo, junto do porquinho e da fala dele, com o botão "Voltar ao início"; depois vem a semana (N de 3, com o que falta) e a comparação com 31/10 em lista: melhor série de hoje e a diferença em texto (+10 kg, +2 reps, igual à última vez, primeira vez). Link para a evolução da carga.
- **Corrida refeita (09/12/2026):** antes de começar, "Tipo de atividade" tem rótulo e a ilustração da rota ficou mais baixa. Durante, os números ficam numa faixa sem cartões (tempo, ritmo médio e km atual, com min/km fora do valor), e uma barra até 1 km diz quanto falta para contar na semana; ao passar de 1 km vira "Já conta na semana" (também falado pelo leitor de tela). "Pausar"/"Retomar" é o botão principal e "Finalizar" o secundário, com confirmação. O fim segue o resumo do treino: porquinho com fala, valor no topo, semana e parciais em lista.
- **Progresso refeito (09/12/2026):** abas internas viram um controle segmentado numa linha só, em todo o app (Academia | Corrida, Semanas | Carga | Liga, Seu pote | Times). A sequência saiu do topo de todas as abas e foi para Semanas, sem cartão ("5 semanas seguidas com a meta cumprida", proteções e "Pausar o compromisso"). Na Carga, os exercícios ficam numa fileira que rola para o lado.
- **Impacto refeito (09/12/2026):** em Seu pote, o valor de novembro fica no topo, sem cartão, com uma barra até o teto do plano, o aviso de que a ONG ainda não recebeu e as três etapas (separado, conferência, repasse). Outubro vira uma linha em "Meses anteriores"; o certificado é o único cartão; "Para onde vai o dinheiro" é texto simples no fim. Em Times, a tabela virou uma lista (posição e ONG, pessoas embaixo, valor à direita, seu time destacado), seguida do desafio da comunidade e dos repasses do time.
- **Perfil refeito (09/12/2026):** virou um índice, como os ajustes do celular, em três grupos (Assinatura e metas, Preferências, Time e dados); cada linha mostra o valor atual e abre uma tela própria com voltar. Privacidade e dados continuam no fim, com Excluir em vermelho. A página caiu de cerca de 2.600 px para 1.200 px.
- **Planos refeitos (09/12/2026):** cada cartão de plano mostra preço, valor para a ONG e uma frase com o que o diferencia; a lista de benefícios aparece uma vez só, abaixo, para o plano escolhido ("O que o Pro inclui"). A tela caiu de cerca de 1.640 px para 1.380 px e fica mais fácil comparar. O questionário já seguia o padrão (uma pergunta por tela, barra de passos, botão no fim) e não mudou.
- **Minha Academia revisada (09/12/2026):** com itens cadastrados, o texto de abertura vira só a contagem ("2 equipamentos cadastrados…"); a academia vazia deixa de ser cartão e vira um aviso centralizado com ícone; a dica "sem pessoas ao fundo" foi para a etapa da foto; o catálogo mostra 8 resultados sem rolagem dentro da página ("Mostrando 8 de 78. Digite para achar o seu"); na tela do item, o nome do catálogo só aparece quando é diferente do nome dado.
- **Teste da análise por foto (09/12/2026):** com fotos reais do conjunto de teste, que o modelo não viu no treino, a puxada alta acertou (41%). A cadeira extensora saiu como "cadeira flexora" (29%), com a extensora em 4º lugar (6%). A tela de dúvida funcionou: o usuário achou a certa nas opções. O recorte do SAM às vezes piora ao somar um segundo ponto. Mudanças: o recorte passou a escurecer o fundo em vez de pintar a máquina de laranja; tocar numa opção leva direto à confirmação; "Outras opções" não repete os "Parecidos". Extensora × flexora é um par a reforçar no próximo treino do modelo.
- **Paleta v2 (09/12/2026):** o visual verde-menta não passava ar de academia. Nova paleta escolhida pelo usuário: escuro como padrão, fundo grafite #121212, cartões #1E1E1E, ação em verde-cítrico #A3E635, dados (gráficos, metas, barras) em ciano #38BDF8, texto #F8FAFC, vermelho só para alerta. O tema claro segue a mesma família (botão verde-cítrico escuro #65A30D, ciano #0284C7). Tokens atualizados em `tokens.json`.
- **Paleta v2.1 (09/12/2026):** cor secundária âmbar #FBBF24 para tudo que é dinheiro e doação (valores do pote, barra do pote, certificado); coral #FB7185 para a sequência de semanas; borda sutil #33452A nos cartões verdes (destaque do Início e abas) para não ficarem chapados. Regra: verde = esforço físico, âmbar = recompensa e doação, ciano = dados.
- **Identidade v2 (09/12/2026):** depois de pesquisar o padrão da categoria (fundo escuro com uma cor forte; fonte pesada e condensada nos números), o Pote ganhou a fonte de placar Barlow Condensed 800 em números, valores e títulos, a marca "POTE" em caixa alta e um símbolo novo: uma anilha verde que enche de dourado (treino que vira doação). No protótipo a fonte vem do Google Fonts; no app da loja, vai embutida. Na ilustração do Início, o pote também virou uma anilha em pé que enche de dourado conforme o valor do mês.
- **Ícone e frase (09/12/2026):** ícone de app só com a anilha (pasta `icone/`, SVG e PNG de 48 a 1024 px), com uma linha escura marcando o nível do dourado para que ele apareça também em preto e branco. A frase fixa é "Cada treino enche o pote.", usada no título da página, no primeiro passo do cadastro, no certificado e na imagem compartilhada. Base: pesquisa-marca.md (Wheeler, Neumeier, Aaker).
- **Escalas de cor (09/12/2026):** cada cor virou uma escala de 100 a 900 (lima, âmbar, amarelo, ciano, coral, vermelho, cinza), mais fundos escuros próprios (e1 a e4) e o grafite. Os tokens do app e do tokens.json agora só apontam para um passo da escala; as cores na tela não mudaram. Os pontos marcados na foto da Minha Academia, que ainda usavam a paleta antiga, passaram para lima-700 e vermelho-700.
- **Cores e formas pelas referências (09/12/2026):** amarelo fundido no âmbar (uma cor por função), superfície elevada mais clara no escuro (#262626, para janelas e folhas), toque mínimo de 48 px, raios na escala do Material 3 (4, 8, 16, 20, 28 e pílula), botão principal em pílula como a anilha e sombras neutras. As decisões e as fontes estão no fim de pesquisa-marca.md.
- **Mais interativo e mais simples (09/12/2026):** ficha de treino só com a série atual, com as séries em bolinhas (as feitas são tocáveis para corrigir), Histórico e Como fazer viraram ícones, e segurar + ou − acelera. Ao registrar, a série dá um pulo, o celular vibra de leve e uma anilha pequena no topo enche de dourado. Ao finalizar, a anilha da cena enche do valor antigo até o novo e o valor do treino conta de R$ 0 até o total. No Início, tocar na anilha mostra quanto falta para encher o pote. O Impacto ficou com valor, barra, caminho do dinheiro em 3 passos e o certificado; o resto foi para Ver detalhes. No Perfil, duas seções viraram uma. Tudo respeita o reduzir movimento do celular.
- **Menos texto, mais desenho (09/12/2026):** voltou a contagem da semana do protótipo antigo. A academia é uma barra de halteres que ganha uma anilha de cada lado a cada treino, e a corrida é uma pista oval com o corredor e o número de corridas no meio. O Início ficou só com o porquinho, a barra, a pista e os botões Treinar e Correr. No fim do treino, a anilha nova cai na barra; no fim da corrida, o trecho da pista se pinta. Explicações longas (sequência, parciais, comparação de cargas) foram para dentro de "ver mais".
- **Ficha em tabela e pote de verdade (09/12/2026):** a ficha de treino virou tabela como nos apps de treino conhecidos: todas as séries à vista, com Série, Anterior, kg, Reps e um ✓ por linha (a linha marcada fica verde; tocar de novo desmarca). No topo, Duração, Volume e Séries. O pote deixou de ser uma anilha e virou um pote de vidro com tampa verde, moedas douradas que sobem com o valor do mês e uma etiqueta com a pata da ONG e o valor (R$ 4). O porquinho ganhou faixa de academia na testa, moeda entrando no cofre, olhos com brilho, bochecha e luz no corpo.
- **Mascote no estilo de app de idiomas (09/12/2026):** o porquinho agora fica de frente, com corpo redondo, olhos grandes com brilho, formas chapadas sem contorno, bochechas, faixa verde de academia e moeda entrando no cofre no alto da cabeça. Feliz, fecha os olhos e abre a boca. O pote de vidro foi aprovado pelo usuário.
- **Mascote menos infantil (09/12/2026):** olhos menores, sobrancelhas firmes (cara de quem vai treinar), bochecha bem discreta e meio sorriso de canto. Feliz, ergue as sobrancelhas e mostra um sorriso aberto com dentes, sem língua.
- **Porquinho animado no Início (09/12/2026):** respira de leve, pisca de vez em quando e a moeda do cofre balança. Ao tocar nele, ele pula (encolhe, sobe e cai) e diz uma frase nova, conforme o tom escolhido. Fora do Início ele fica parado, e tudo desliga com reduzir movimento.
- **Porquinho mais vivo (09/12/2026):** entra pulando na primeira visita ao Início, respira, pisca, olha para o pote e de volta, mexe uma orelha de cada vez e a ponta da faixa balança. Cada toque alterna três reações (pulo com a moeda do cofre girando no ar, balanço de um lado para o outro, giro), solta moedinhas e o balão de fala salta com a frase nova. Corrigido: antes ele parava de respirar depois do primeiro toque.
- **Piscar de verdade e sem moeda na cabeça (09/12/2026):** a piscada agora é uma pálpebra cor de pele que desce sobre cada olho, com a linha dos cílios na borda, e sobe de novo. A moeda no alto da cabeça saiu; a fenda do cofre continua.
- **Lousa da sequência no Início (09/12/2026):** saiu o balão de fala do Início e o giro do porquinho (o toque alterna pulo e balanço). Atrás dele entrou uma lousa de giz, com letra de mão (fonte Caveat), que mostra a sequência em dias de treino ("12 dias de treino!"), risquinhos de contagem em grupos de 5 e uma estrelinha. A conta: treinos da semana atual mais os das semanas seguidas com a meta cumprida; a semana pausada não conta nem quebra. O halter saiu do Início para não cobrir a lousa.
- **Lousa branca (09/12/2026):** a lousa virou um quadro branco com só o número da sequência escrito à mão em vermelho (fonte Caveat) e um canetão vermelho apoiado na bandeja de baixo. O halter voltou para o chão da cena, na frente do quadro.
- **Lousa discreta (09/12/2026):** o quadro branco ficou com cores apagadas e um pouco transparente, sem pés, e foi para trás do porquinho (ele cobre o lado direito). Ao lado do número entrou um foguinho; o canetão continua apoiado embaixo.
- **Lousa com título (09/12/2026):** no alto do quadro branco entrou "dias de sequência" à mão, em cinza-escuro; o número voltou ao vermelho vivo e maior, e o foguinho ficou laranja com miolo amarelo, também maior. O quadro segue em cores apagadas, sem pés, atrás do porquinho; o canetão foi para a direita da bandeja.
- **Cena mais alta e fogo animado (09/12/2026):** a cena do porquinho no Início ficou mais vertical; a lousa e o texto dela cresceram (título e número bem maiores) e o foguinho tremula sem parar (desligado com movimento reduzido).
- **Texto da lousa em negrito (09/12/2026):** título e número da lousa maiores e mais grossos (contorno da mesma cor por cima da fonte Caveat, que já está no peso máximo); o quadro ficou um pouco mais largo para caber.
- **Fogo mais mole (09/12/2026):** a chama da lousa ficou lenta (3,4 s por ciclo) e dança de um lado para o outro com a base parada; o miolo amarelo dança em outro ritmo (2,3 s), para não repetir igual.
- **Outras atividades (09/12/2026):** além de academia e corrida, a pessoa pode escolher bicicleta, pilates, natação, ginástica, aulas coletivas e funcional/dança. No questionário, na etapa de metas, há botões com desenho para cada uma; ao tocar, entra uma linha com a meta por semana (o total de 2 a 6 conta todas). No Início, cada atividade escolhida ganha um cartão com uma bolinha por sessão (cheia com o desenho quando feita) e o botão Registrar, que soma ao pote.
- **Outras atividades no Perfil e no Progresso (09/12/2026):** no Perfil, a seção Metas mostra novembro com todas as atividades e deixa ajustar dezembro com os mesmos botões de desenho e linhas de meta (o limite de 6 por semana soma tudo); "Refazer o questionário" já começa com elas. No Progresso, a semana atual mostra bolinhas pequenas das outras atividades embaixo da barra, e a meta da semana passa a somar tudo (ex.: 2 de 6).
- **Mapas das outras atividades (09/12/2026):** cada atividade nova ganhou no Início um desenho dividido no número de sessões da semana, como a barra da academia e a pista da corrida: natação é uma raia vista de cima com boias, e o nadador avança; bicicleta é uma estrada com marcos e bandeira de chegada, e a bike avança; pilates é um reformer, e o carrinho desliza esticando as molas; ginástica é uma trave, e a ginasta anda nela; aulas coletivas são plataformas de step, e cada sessão põe uma pessoa na turma; funcional/dança é uma pista com ladrilhos que acendem, e quem dança pula para o último aceso. Ao registrar, o boneco anda até a nova posição e o trecho acende.
- **Objetos das outras atividades (11/12/2026):** os mapas com bonecos de traço fino saíram. Agora cada atividade tem um objeto dela mesma, dividido no número de sessões da semana e completado em partes, como a barra de anilhas e a pista: natação é uma piscina vista de cima, e cada sessão enche uma raia de água; bicicleta é uma roda, e cada sessão pinta um pedaço do pneu; pilates são as molas do reformer, e cada sessão engata uma mola; ginástica é um colchão dobrável, e cada sessão completa um painel; aulas coletivas são plataformas de step, e cada sessão monta um step; funcional/dança são caixas de salto em escada, e cada sessão põe uma caixa mais alta. A parte feita fica verde com ✓ (água em ciano na piscina), a próxima pisca tracejada e as outras ficam tracejadas com fundo escuro. Ao registrar, a parte nova cai, acende ou se pinta; tudo desliga com movimento reduzido.
- **Sem teto semanal e exemplo com 6 de tudo (11/12/2026):** saiu o bloqueio de no máximo 6 treinos por semana somando as atividades; fica só o mínimo de 2, e cada atividade continua indo de 0 a 6. A conta de exemplo agora tem academia, corrida e as seis outras atividades com 6 por semana em novembro e em dezembro (48 por semana). O valor de cada treino passou a dividir o teto do plano por todos os treinos do mês, somando as outras atividades (antes só academia e corrida entravam na conta); com 48 por semana, cada treino separa cerca de R$ 0,04 no Pro e o pote de exemplo cai para R$ 0,25. A semana cumprida, o desafio do porquinho e os lembretes passaram a contar todas as atividades. As anilhas afinam para caber até 6 de cada lado, e no Progresso as bolinhas das outras atividades ficam uma linha por atividade. As semanas passadas de novembro continuam com a meta antiga (2 de academia e 1 de corrida).
- **Marchas da bicicleta e nadadores (11/12/2026):** a roda da bicicleta virou um trocador de marchas de guidão, com as marchas de 0 a 7 numa janela e uma seta na marcha atual: cada sessão sobe uma marcha (fica verde), a próxima pisca tracejada e as que passam da meta da semana ficam apagadas. A piscina ficou em perspectiva, com a borda de saída perto e a de chegada no fundo. Em cada raia de sessão não feita, um nadador visto de cima espera no começo (grande, perto); feita a sessão, ele aparece no fim da raia, menor por estar longe, com touca verde, a raia fica mais azul e o bloco de saída ganha ✓. Ao registrar, o nadador atravessa a raia diminuindo; desligado com movimento reduzido.
- **Nadadores de palitinho e marcha circular (11/12/2026):** a piscina voltou a ser vista de cima, sem perspectiva, com as raias na vertical. Os nadadores viraram bonecos de palitinho cinza, neutros, vistos de cima (cabeça, braçada à frente e atrás, pernas): esperam no começo da raia da sessão não feita e ficam no fim da raia quando a sessão é feita; ao registrar, o nadador atravessa a raia. A bicicleta virou uma marcha circular, como um mostrador de 0 a 7: o ponteiro passa para a marcha seguinte a cada sessão, o arco até ali fica verde, o próximo trecho pisca e as marchas acima da meta da semana ficam apagadas.
- **Trocador de marchas de polegar (11/12/2026):** a marcha da bicicleta ganhou o estilo de um trocador de polegar de guidão, a partir de uma foto de referência do usuário (sem marca): corpo prateado preso no guidão, botão escuro embaixo, manopla com frisos e o manete de freio saindo por trás do trocador. No visor escuro, as marchas de 0 a 7 ficam em arco e um ponteiro laranja gira para a marcha seguinte a cada sessão; uma faixa por dentro dos números fica verde nos trechos feitos, o próximo pisca, e as marchas acima da meta da semana ficam apagadas. O visor e o corpo têm cores fixas, iguais nos dois temas.
- **Freio da bicicleta (11/12/2026):** o manete de freio ganhou o estilo de uma segunda foto de referência do usuário: abraçadeira preta presa no guidão e alavanca preta longa e curva, que sai de trás do trocador, desce por baixo da manopla e termina com a ponta virada para cima, com um brilho na borda de cima. A manopla ficou preta com frisos.
- **Contraste dos nadadores (11/12/2026):** os bonecos de palitinho da natação passaram de cinza médio para cinza bem claro com contorno escuro, e a cabeça ganhou o mesmo contorno. Assim eles se destacam tanto na raia cheia de água quanto na raia vazia, nos temas escuro e claro.
- **Corrida / caminhada no Início (11/12/2026):** o cartão da pista no Início passou a se chamar "Corrida / caminhada" (e "Corrida ou caminhada" para o leitor de tela), para deixar claro que a caminhada também conta; ela já era uma opção dentro de Treino > Corrida. O mesmo cartão aparece no fim do treino e da corrida, com o mesmo nome.
- **Funcional e dança fitness separados (11/12/2026):** "Funcional/dança" virou duas atividades. O funcional fica com as caixas de salto e ganhou um ícone de kettlebell. A dança fitness ganhou o ícone do boneco dançando e, no Início, uma mesa de som com equalizador: cada sessão é uma coluna que acende de baixo para cima. A conta de exemplo tem 6 de cada.
- **Ginástica e aulas coletivas saíram (11/12/2026):** as atividades passam a seguir o ranking das 10 mais praticadas, e as duas não estão nele. "Aulas coletivas" é um formato, não uma modalidade: funcional, dança, yoga e pilates podem ser dados em aula coletiva, e o mesmo treino poderia contar duas vezes. "Ginástica" sozinha fica perto do funcional e do alongamento. Saíram da lista, do questionário, das metas e do Início, junto com o colchão e os steps. Metas salvas dessas duas atividades deixam de entrar na conta. A conta de exemplo fica com 42 treinos por semana. Do top 10 ainda faltam yoga e alongamento/mobilidade.
- **Kettlebell do funcional (11/12/2026):** a escada de caixas de salto saiu. No lugar entrou um kettlebell de ferro dividido em faixas, uma por sessão da semana, que fica verde de baixo para cima a cada treino registrado. A faixa da próxima sessão tem contorno tracejado. No meio do kettlebell, onde viria o peso, aparece sessões feitas/sessões da semana (por exemplo 3/6), com contorno escuro para dar leitura sobre o verde e sobre o ferro.
- **Coreografia da dança fitness (11/12/2026):** o equalizador saiu. No lugar entraram 7 bonecos de palitinho lado a lado, que são o mesmo dançarino em 7 momentos de uma sequência: posição de partida, passo para o lado com braços abertos, pés juntos com braços em V, palma no alto com joelho erguido, afundo apontando para cima, salto em estrela e pose final. O primeiro é a partida; cada sessão registrada pinta de verde o passo seguinte. O próximo passo tem uma marca tracejada no chão, e os passos além da meta da semana ficam apagados.
- **Desenhos seguem a meta da semana (11/12/2026):** a marcha da bicicleta vai de 0 até a meta (com meta 3, de 0 a 3). A dança fitness mostra um boneco por sessão da meta, sempre terminando na pose final, e os bonecos ficaram mais largos. O kettlebell do funcional ganhou faixas separadas, como os trechos da pista da corrida: feita fica verde, a próxima tem contorno tracejado e as que faltam ficam cinza. Molas do pilates e raias da natação já seguiam a meta e foram conferidas com 1, 3 e 6. Também corrigido: depois de uma corrida no dia, o cartão dizia "Corrida da semana feita" mesmo sem a meta completa; agora diz "Corrida de hoje feita" até a semana fechar.
- **Sem barra de rolagem (11/12/2026):** a área principal continua rolando com o dedo, a roda do mouse ou o teclado, mas sem barra visível. Em telas com barra fixa, ela ocupava uns 15 px à direita e deixava os cartões fora do centro; agora a margem é igual dos dois lados.
- **Alça do kettlebell e boneco que dança (11/12/2026):** a alça do kettlebell estava cortada no alto depois que o desenho foi ampliado; o desenho desceu e a alça ficou em ferro sólido. Na dança fitness, quando uma sessão é registrada, o boneco daquele dia sai da pose do dia anterior e se move até a sua, em pouco mais de 1 segundo. O boneco do primeiro dia sai da pose 0: de pé, pernas juntas e braços para baixo. Com movimento reduzido no aparelho, ele aparece direto na pose final.
- **Poses uma para a frente (11/12/2026):** cada boneco da dança que ainda falta espera na sua pose de partida: o do 1º dia na pose 0 (pernas juntas, braços para baixo), o do 2º dia na pose do 1º passo, e assim por diante. Ao completar o dia, o boneco sai dessa pose e vai até a seguinte, onde fica, pintado de verde.
- **Bonecos da dança mais grossos (11/12/2026):** os bonecos ficaram menores, com traço bem mais grosso, e com espaço livre entre um e outro. As poses de pernas juntas e a da palma no alto foram abertas um pouco para os traços grossos não se fundirem.
- **Questionário inicial mais curto (11/12/2026):** a tela de metas virou um bloco só, com academia, corrida / caminhada e todas as outras atividades com o mesmo seletor de − e + (começam em 0); a parte "Faz outra atividade?" saiu. A tela "Seu plano de treino" saiu da abertura, e o resumo final não mostra mais o programa de academia e corrida; o questionário passou de 10 para 9 telas. A recomendação continua no "Refazer o questionário" do Perfil, até decidir onde ela fica. Nos lembretes, a chave "Horário diferente por dia" abre um horário para cada dia escolhido, para quem não treina sempre na mesma hora; a mesma chave está na tela de lembretes do Perfil.
- **Mesma altura (11/12/2026):** no Início, todos os cartões das atividades (academia, corrida / caminhada, bicicleta, pilates, natação, funcional e dança fitness) têm a altura do mais alto, com o desenho centralizado no espaço que sobra. Nas metas do questionário e do Perfil, todas as linhas de − e + também têm a mesma altura.
- **Marcador da pista (11/12/2026):** o círculo azul com o corredor, que mostra onde a pessoa está na pista de corrida / caminhada, virou um círculo verde-limão (a cor de ação do app) com um boneco de palito andando, combinando com o nome "Corrida / caminhada".
- **Pista verde (11/12/2026):** os trechos feitos e o próximo trecho da pista de corrida / caminhada passaram do azul para o verde-limão, igual aos outros cartões. A pista pequena das semanas, em Progresso, também ficou verde.
- **Semana atual em Progresso (11/12/2026):** com 6 treinos por semana, a barra pequena de academia ficava com anilhas de 3 px e as outras atividades viravam uma grade de bolinhas espremida. A barra ficou mais larga, com espaço para 6 anilhas de cada lado, e cada outra atividade virou um anel com o ícone no meio: o arco verde enche com as sessões feitas, e o anel fica todo verde quando a semana daquela atividade fecha.
- **Ícone do pilates (11/12/2026):** o ícone antigo era confuso. Agora mostra um boneco sentado no colchonete na pose em V do pilates, com tronco e pernas erguidos e os braços esticados em direção aos pés. Vale em todo lugar onde o ícone aparece: Início, metas, Perfil e Progresso.
- **Semanas em Progresso só com anéis (11/12/2026):** cada linha de semana deixou de repetir a barra e a pista do Início. Agora cada atividade é um anel com o ícone no meio, dividido em tantas partes quanto a meta daquela semana; cada parte fica verde com uma sessão feita, e o anel fica todo verde quando a meta fecha. As semanas antigas mostram academia e corrida; a semana atual mostra também as outras atividades. Semana pausada fica apagada.
- **Todas as atividades no Treino (11/12/2026):** as abas do topo do Treino agora trazem Academia, Corrida / caminhada e todas as outras atividades da pessoa, com ícone, numa fileira que rola para o lado. Funcional (Funcional A) e pilates (Pilates solo) usam a mesma tela da academia, com ficha de exercícios própria; sem carga, o pilates não mostra volume. Bicicleta, natação e dança fitness usam, por enquanto, a tela da corrida: pedalada conta a partir de 3 km, natação a partir de 500 m e dança a partir de 20 min, contados por tempo. No Início, o botão "Registrar" das outras atividades virou "Treinar" e leva para a aba delas.
- **Grade de atividades no Treino (11/12/2026):** a fileira de abas que rolava para o lado virou uma grade de ícones com o nome embaixo, 4 por linha. Uma linha com menos de 4 atividades fica centralizada, e todos os botões têm a mesma altura (68 px). Assim, todas as atividades aparecem de uma vez, sem precisar rolar.
- **Mascote só no Início (11/12/2026):** o porquinho e a fala dele saíram da tela de fim de treino (academia, funcional, pilates), da tela de fim de corrida, pedalada, natação e dança, e do "Tudo pronto" do questionário. Essas telas mostram só o resultado: título, tempo ou distância, valor separado para a ONG e o desenho da semana. As falas "treino salvo" e "corrida registrada" do porquinho foram apagadas.
- **Treino sem tela de resultado (11/12/2026):** a aba Treino tem só a tela de iniciar (exercícios ou distância) e a tela do treino em andamento. Ao finalizar, o app volta para o Início: o cartão da atividade anima a nova sessão, o pote sobe do valor anterior e o porquinho comemora; um aviso lido pelo leitor de tela diz o valor separado. No Início, o botão "Ver treino de hoje" virou o selo "Academia de hoje feita". Saíram as comparações com o treino anterior e as parciais por km.
- **Etapas no lugar dos desenhos no Treino (11/12/2026):** as abas de corrida / caminhada, bicicleta, natação e dança fitness não mostram mais os desenhos do Início (pista, trocador, raias, bonecos). Antes de iniciar, aparece uma lista de etapas no mesmo formato da lista de exercícios da academia: Corrida leve ou Caminhada firme, Pedal contínuo, Nado contínuo e Aula de dança fitness, com tempo ou distância de cada etapa e o mínimo para contar na semana no subtítulo.
- **Treinar verde em todos os cartões (11/12/2026):** no Início, o botão de cada atividade agora se chama "Treinar" e é verde, igual ao da academia. O "Correr" de corrida / caminhada virou "Treinar", e os botões das outras atividades, que tinham só contorno, ficaram verdes. Com isso, a regra de um único botão verde por tela deixa de valer no Início.
- **Personalizar o treino (11/12/2026):** cada atividade do Treino tem um cartão "Personalizar" abaixo do botão de iniciar. Na tela, a chave "Treino diferente por dia" funciona como o horário dos lembretes: desligada, a lista vale para todos os dias; ligada, aparecem os dias da semana e cada um tem a sua lista, começando como cópia da lista geral. Dá para tirar itens (sempre fica pelo menos um), mudar o número de séries (1 a 8) ou a quantidade de cada etapa (minutos de 5 em 5, metros de 50 em 50, tiros de 1 em 1) e adicionar itens do catálogo da atividade. "Voltar ao treino padrão" desfaz tudo. A tela de iniciar mostra a lista de hoje (no protótipo, sábado, 14/11) e o treino começa com ela. Uma série a mais repete os números da última série da vez anterior.
- **"Personalizar" virou "Editar treino" (11/12/2026):** o cartão e o título da tela agora dizem "Editar treino". A descrição do cartão explica o que dá para fazer lá dentro: trocar, tirar ou adicionar exercícios (ou etapas), mudar as séries (ou o tempo e a distância) e escolher entre o mesmo treino todo dia ou um diferente para cada dia da semana.
- **Descrição da Minha academia (11/12/2026):** o cartão "Minha academia", no Treino, ganhou uma descrição do que dá para fazer lá dentro: fotografar as máquinas para o app descobrir qual é cada uma, ver os exercícios possíveis e os músculos trabalhados (para conferir se combina com o que a pessoa quer treinar), anotar a regulagem e consultar sem internet, com as fotos guardadas só no celular. Com máquinas cadastradas, a contagem aparece embaixo, em negrito.
- **Editar treino no estilo de rotina (11/12/2026):** em academia, funcional e pilates, a edição virou um cartão por exercício, como a rotina do Hevy: nome com menu (subir, descer, trocar e tirar), botões "Descanso" (sem, 30s a 3min) e "Nota", e a tabela de séries com SÉRIE, KG e REPS. O cabeçalho REPS troca para "Faixa de reps" (por exemplo, 10 a 15); exercícios de tempo mostram TEMPO (00:40). Cada série pode ser editada ou tirada, e "Adicionar série" copia a última. "Adicionar exercício" abre a base de exercícios filtrada pela atividade: musculação e calistenia na academia, funcional no funcional e pilates no pilates, com busca por nome, músculo ou equipamento. O topo tem Cancelar (desfaz tudo desde que abriu) e Salvar. Ao iniciar, o treino usa a rotina: carga e repetições planejadas, a nota no cartão, o descanso escolhido, a faixa como dica no campo e "Seg" nos exercícios de tempo. O nome dos exercícios passou para um azul mais claro no tema escuro, porque o anterior tinha contraste baixo.
- **Rotina em todas as atividades e nomes em verde (11/12/2026):** corrida, caminhada, bicicleta, natação e dança passaram a usar a mesma edição em cartões da academia. Cada etapa virou uma lista de séries de TEMPO (05:00) ou de METROS (200), e "4 × 50 m" agora são 4 séries de 50 m. Valem o mesmo menu, descanso, nota, adicionar e tirar série, e "Adicionar exercício" mostra as etapas daquela atividade, com mais opções em cada uma (por exemplo, pull buoy na natação e pedal em pé na bicicleta). O ícone de cada cartão é o da atividade. A tela de iniciar resume cada etapa ("6 × 1 min") e soma o total. Os nomes dos exercícios e o descanso, na edição e no treino em andamento, saíram do azul e ficaram no verde padrão (o mesmo dos links), com bom contraste nos dois temas.
- **Treinos salvos e recomendados (11/12/2026):** abaixo do "Editar treino", cada atividade ganhou o cartão "Treinos salvos", com descrição e a contagem ("1 salvo · 2 recomendados"). A página mistura os treinos que a pessoa guardou e dois recomendados por atividade, cada um com o motivo ("Para ganhar força", "Bom para quem está começando"). O marcador diferencia os dois: "Salvo" é uma etiqueta verde cheia com o ícone de marcador, em cartão de borda contínua; "Recomendado" é uma etiqueta contornada com estrela âmbar, em cartão de borda tracejada. Filtros no topo: Todos, Salvos e Recomendados. Cada cartão mostra o resumo, os primeiros exercícios e as ações: "Usar este treino" (vira o treino de todos os dias, e o nome dele aparece na tela de iniciar), "Salvar" no recomendado (depois vira "Já salvo") e "Apagar" no salvo. No fim, "Salvar o treino atual". A conta de exemplo começa com três salvos: Pernas pesado (academia), Longão de domingo (corrida) e Técnica de crawl (natação).
- **Recomendado salvo sai de Todos (11/12/2026):** depois de salvar um recomendado, a aba Todos mostra só a cópia salva (com a etiqueta "Salvo"), sem repetir o recomendado. Na aba Recomendados ele continua, mas o botão "Já salvo" virou "Remover treino", com o ícone de marcador cortado por um traço; tocar nele tira o treino dos salvos e ele volta para Todos como recomendado. Os botões dos cartões ficaram com letra um pouco menor para "Remover treino" caber numa linha, e o resumo diz "1 exercício" e "1 etapa" no singular.
- **"Apagar" virou "Remover treino" (11/12/2026):** nos cartões de treino salvo (abas Todos e Salvos), o botão "Apagar" passou a ser igual ao dos recomendados salvos: "Remover treino", com o ícone de marcador cortado por um traço. O aviso falado diz que o treino saiu dos salvos.
- **Melhorias de caminho e decisão (11/12/2026):** (1) No topo do Início entrou o cartão **Hoje**: mostra a atividade do dia, o nome e o resumo do treino e um botão Treinar; quando o dia está feito, mostra o próximo dia com treino. Ele também diz quanto falta para a meta da semana e leva a **Minha semana**. Os cartões das atividades ficam embaixo, sob o título "Sua semana". (2) **Minha semana** é uma tela nova (pelo cartão Hoje ou pelo Perfil) com os 7 dias e as atividades de cada um para marcar, o horário do lembrete do dia e um aviso quando uma atividade tem menos dias marcados do que a meta. Sem plano salvo, o app espalha a meta de cada atividade pela semana. Tem Cancelar e Salvar. (3) A aba Treino abre na atividade de hoje na primeira visita da sessão. (4) Os três cartões com parágrafos embaixo do "Iniciar" viraram atalhos com ícone: Editar, Salvos (com a contagem) e, na academia, Máquinas. (5) **Dicas de primeira vez** no Início, no Treino, em Editar treino, em Treinos salvos e em Minha semana, cada uma some ao tocar em Entendi. (6) A lista vazia de treinos salvos tem o botão "Ver recomendados"; Dados de saúde explica para que servem e leva ao questionário. (7) O porquinho aponta o próximo passo ("Hoje é dia de bicicleta", "Faltam 40 para fechar a semana"). (8) Questionário e metas de dezembro avisam, sem bloquear, quando o total passa de 7 por semana. (9) No Perfil, as metas viraram "42 treinos por semana" com ícones e números. (10) Remover um treino salvo, tirar um exercício ou voltar ao treino padrão mostra um aviso com **Desfazer** por 6 segundos. O valor do Impacto foi conferido: não havia erro, o número sobe numa animação de R$ 0,00 até o total.
- **Pular no cartão Hoje (11/12/2026):** quando o dia tem mais de uma atividade a fazer, aparece o botão **Pular** embaixo de Treinar. Ele abre uma pergunta ("Pular academia hoje?") que diz qual será a próxima atividade e o treino dela; ao confirmar, o cartão passa para essa atividade. Na última atividade do dia o botão não aparece. Pulando tudo, o cartão diz "Hoje está encerrado" e mostra o próximo dia. Um link "Trazer de volta" desfaz os pulos de hoje.
- **Ordem e alarmes em Minha semana (11/12/2026):** cada dia, depois das atividades marcadas, tem a lista "Ordem e alarmes". As setas sobem e descem cada treino, e essa ordem é a que o cartão Hoje e o botão Pular seguem. Uma atividade marcada depois entra no fim da lista. Cada treino tem o botão "+ Adicionar alarme": ligado, ele vira "Alarme" e aparece um campo de horário (começa no horário do lembrete do dia, ou 07:00), para quem treina em horários diferentes no mesmo dia. O cartão Hoje mostra "alarme às 06:30" quando o treino de agora tem alarme. Cancelar desfaz ordem e alarmes. Saiu o horário do lembrete do cabeçalho de cada dia.
- **Lembretes viraram Minha semana (11/12/2026):** a tela de Lembretes (dias, um horário só ou um por dia, no máximo por semana) saiu de todos os lugares. No questionário da primeira abertura, a etapa agora se chama "Sua semana" e usa o mesmo editor de Minha semana: atividades de cada dia, ordem e um alarme por treino, já com a semana espalhada pelas metas escolhidas. O resumo final mostra "6 dias com treino, 1 alarme". No Perfil, a linha Lembretes saiu; a linha Minha semana mostra os dias, o número de alarmes e o próximo alarme. O botão de silenciar por 7 dias foi para o fim de Minha semana, e o Cancelar também desfaz o silêncio. Saiu a regra de parar depois de 3 avisos sem treino. A conta de exemplo tem alarme às 18:00 na academia de segunda, quarta, sexta e sábado, no lugar do antigo lembrete das 18:00.
- **Sua semana pergunta os dias antes de sugerir (11/12/2026):** no questionário, nada vem marcado sem explicação. Primeiro a pessoa escolhe em quais dias pode treinar (botões em 4 + 3, nenhum marcado, com "5 dias escolhidos para 6 treinos por semana"). Ao tocar em "Montar minha semana", o app distribui as metas só nesses dias: cada atividade no máximo uma vez por dia, no dia menos cheio e evitando dois dias seguidos da mesma atividade (com 3 de academia e 2 de corrida de segunda a sexta: academia segunda, quarta e sexta; corrida terça e quinta). Um aviso no topo diz "Montamos esta semana com as suas metas e os seus dias. Toque para ajustar.", com "Limpar tudo" (deixa a semana em branco, e o botão vira "Usar a sugestão") e "Escolher outros dias". Se os dias não bastam para uma meta, aparece "Academia: 2 dias para uma meta de 3". Em Minha semana, pelo Perfil, a semana abre como a pessoa deixou.
- **"Corrida / caminhada" como nome da atividade (11/12/2026):** onde a atividade aparecia só como "Corrida", agora aparece "Corrida / caminhada": botões e lista de ordem de Minha semana, avisos de meta, próximo alarme, metas de dezembro no Perfil, cartão do questionário e resumo final, frase das metas, "Corrida / caminhada de hoje feita" no Início, aviso de semana feita, regra "quando um treino conta" e tabela dos planos. Continuam só "Corrida" ou só "Caminhada" os lugares em que o modo escolhido importa: a escolha entre corrida e caminhada no Treino, o nome do treino, o histórico e "Voltar para a corrida", que agora diz "caminhada" quando é o caso.
- **Rótulos dos atalhos do Treino (12/12/2026):** "Editar" virou "Editar treinos" e "Salvos" virou "Treinos salvos", também na dica de primeira vez e no nome lido pelo leitor de tela. Os três atalhos da academia continuam em uma linha só no celular.
- **Aba Treino virou "Meus treinos" (12/12/2026):** inspirada no jeito como apps de treino já conhecidos organizam rotinas, sem copiar o visual. Saiu o "treino atual" escondido e a tela de Treinos salvos. Agora cada atividade mostra: o título com a atividade (na academia, um ícone de câmera leva a Minha academia); os botões "+ Novo treino" e "Explorar"; e a lista "Meus treinos (N)", um cartão por treino com nome, resumo, os primeiros exercícios numa linha e o botão Começar. O treino de hoje (de Minha semana) vem primeiro, com o selo "Hoje" e a borda verde. O ⋮ de cada cartão tem Editar, Renomear, Duplicar e Remover (com Desfazer); o último treino de uma atividade não pode ser removido, e o app explica por quê. **Novo treino** abre o editor em branco, com o campo "Nome do treino", e só salva com pelo menos um exercício ou etapa; Cancelar descarta o treino novo. **Explorar** mostra o treino base do app e os recomendados, com "Adicionar aos meus treinos" ou "Remover treino" (selo "Nos seus treinos"). O editor perdeu a chave "Treino diferente por dia" e o "Voltar ao treino padrão": o treino de cada dia agora se escolhe em **Minha semana**, num seletor por atividade ("Ordem, treinos e alarmes"), e o treino base volta pelo Explorar. Começar usa o treino escolhido, e o nome dele aparece no treino em andamento e no histórico. Por dentro, o treino atual e os salvos viraram uma lista só (S.treinos), e S.semTr guarda o treino de cada dia; quem tinha dados antigos é convertido sem perder nada (um treino diferente num dia vira "Nome (dia)" e fica escolhido para aquele dia).
- **Escolha antes do Novo treino (12/12/2026):** "+ Novo treino" agora abre uma tela com duas opções grandes: **Treinos recomendados**, com o número de opções num selo (leva ao Explorar, e o voltar retorna a esta tela), e **Criar do zero**, que abre o editor em branco. Cancelar no editor de um treino novo volta para esta escolha. Na academia o texto diz "Monte com os seus exercícios"; nas atividades de etapas, "Monte com as suas etapas".
- **Dias de cada treino (12/12/2026):** cada cartão de "Meus treinos" mostra, com o calendário, os dias em que a pessoa faz aquele treino ("Seg, Qui", "Todos os dias" ou "Nenhum dia"). Tocar nos dias, usar "Escolher dias" no ⋮ ou a linha "Dias" do editor abre uma janela com os 7 dias como botões. Antes de salvar, a janela mostra o que muda ("Segunda: sai Corpo todo B", "Sexta: academia sai do dia") e quantos dias a atividade fica na semana, com a meta. Cada atividade tem um treino por dia: marcar um dia troca o treino daquele dia; desmarcar tira a atividade do dia (e o alarme dela). Depois de salvar, um aviso com Desfazer resume a mudança. Ao salvar um treino novo, o app pergunta "Em quais dias você faz este treino?", com Salvar e Depois. Tudo grava no mesmo plano de Minha semana, então mudar num lugar muda no outro; Cancelar no editor desfaz também os dias mudados ali.
- **Modalidade sem treino salvo (12/12/2026):** o último treino pode ser removido pelo menu ou em Explorar. No Início, Treinar abre a aba da modalidade para criar ou escolher um treino quando a lista está vazia. Se houver um treino salvo, o botão inicia o treino do dia ou o primeiro disponível.
- **Fluxo diário e transparência (12/12/2026):** cartão Hoje no topo com o próximo treino do dia e confirmação ao finalizar, botões com o próximo passo e início direto por Explorar, agenda semanal dobrável, detalhes por modalidade em Progresso e extrato de treinos com saldo imediato em Impacto.
- **Fala pós-treino do mascote (12/12/2026):** a cena do porquinho volta ao topo do Início, seguida pelo cartão Hoje. Ao encerrar uma sessão, o porquinho aparece à esquerda de um balão logo abaixo da cena, com o valor separado ou o motivo de a sessão não contar.
- **Atalhos para treinos em Minha semana (12/12/2026):** toda modalidade planejada abre um seletor, mesmo com zero ou um treino salvo. Criar ou escolher um recomendado retorna ao mesmo dia com a ficha selecionada, para confirmar a semana.
- **Ordem do seletor em Minha semana (12/12/2026):** Criar treino e Treinos recomendados aparecem primeiro com os ícones do app, separados das fichas salvas por uma linha cinza.
- **Correções após simular o uso (12/12/2026):** o cadastro abre com as metas escolhidas e histórico vazio. Treinos durante os sete dias grátis contam para as metas; ficam sem valor para a ONG mesmo após o fim do teste. Sessões por etapas mostram a atual e a próxima. Sair do editor pela navegação pede confirmação antes de descartar.
- **Correções de Progresso, Impacto e Perfil (12/12/2026):** o pote e o certificado usam o saldo real de cada ONG, o histórico guarda a melhor série de cada sessão por exercício, Minha semana só aplica as mudanças ao salvar, e durante a pausa o Início oculta os alarmes e o Progresso oferece retomar.
- **Limite do Básico, ONG da sessão e alarmes (12/12/2026):** o Básico permite até três treinos próprios, incluindo cópias. Sessões em andamento mantêm a ONG do início. O próximo alarme é escolhido pelo menor horário dentro do dia, independentemente da ordem dos treinos.
- **Confirmações de sessão, metas e fichas agendadas (12/12/2026):** a finalização mantém a medição exibida na confirmação, o Perfil preserva a última meta válida quando uma edição fica abaixo de dois treinos, e a remoção de uma ficha agendada informa a substituição para cada dia antes de executar.
- **Agenda, metas, sequência e repasses (12/12/2026):** alternar Corrida ou Caminhada no catálogo não troca a ficha do dia. A revisão do questionário carrega as metas já salvas. A sequência conta datas distintas e ignora treinos registrados durante a pausa. O histórico de repasses e os comprovantes são exibidos somente no time a que pertencem.
- **Teto do pote, revisão da ficha e treinos extras (12/12/2026):** o extrato para no teto mensal do plano, e os treinos seguintes continuam contando na meta. Com limitação guardada, a pessoa escolhe quais exercícios ou etapas incluir antes de iniciar a sessão. O Início avisa quando a atividade do dia já contou e a próxima sessão será extra.
- **Agenda sem ficha e metas por modalidade (12/12/2026):** ao escolher os dias de uma ficha nova, os outros dias preservam a atividade e o alarme que já estavam planejados. A contagem da meta semanal respeita a meta de cada modalidade, e o alarme continua ativo enquanto houver uma meta pendente.
- **Alarmes por meta da modalidade (12/12/2026):** o próximo alarme ignora modalidades com a meta semanal cumprida. A programação fica guardada em Minha semana e volta a valer na segunda.
- **Revisão dos fluxos do app (12/12/2026):** em Minha semana, as recomendações só entram em Meus treinos depois de salvar, o resumo do alarme acompanha a edição e desmarcar e remarcar uma atividade preserva seu horário. O Início indica a próxima modalidade pendente. Explorar mostra a ficha salva que será iniciada, o editor valida tempo e distância, sessões extras válidas ficam no histórico sem mudar a meta ou o pote, e Minha academia protege um cadastro em edição. A revisão de metas orienta iniciar as sessões na aba Treino.
- **Séries, etapas e recuperação de edições (12/12/2026):** a coluna Anterior mostra as séries da última sessão registrada, fichas rejeitam repetições inválidas, exercícios por tempo aparecem em segundos no histórico e as etapas têm opção de voltar. Limpar um horário remove o alarme ao salvar, Minha academia recupera o cadastro após recarregar e o botão de voltar em Explorar retorna direto à lista.
- **Agendamento, edições e sessões parciais (12/12/2026):** Desfazer restaura somente o exercício ou agendamento afetado. Rever os mesmos dias no cadastro preserva a semana, e desmarcar e remarcar conserva a posição e o horário. É possível guardar séries de uma sessão parcial sem alterar a meta ou o pote. A ficha valida carga, sugere nomes ainda livres e o retorno de Planos respeita a aba de origem.
- **Registro de séries e coerência entre telas (12/12/2026):** editar uma série feita pede novo registro e o histórico ignora valores antigos inválidos. O Pote explica o teste grátis, a ficha pulada perde o selo Hoje, cópias ganham nomes distintos e remarcar várias modalidades mantém a ordem da agenda.
- **Correções da jornada geral (14/12/2026):** piscina e águas abertas acumulam tempo separadamente. O valor já separado para a ONG é preservado ao trocar de plano ou ajustar a meta do mês. A exportação inclui a medição confirmada das sessões de cardio registradas.
- **Nova rodada de fluxos (14/12/2026):** modos de bicicleta têm medições próprias e a finalização oferece rever os dados do outro modo. O próximo alarme ignora horários já passados hoje. A tela de planos distingue liberação imediata de recursos da primeira cobrança. Extrato identifica como o treino foi medido e a semana exportada inclui fichas e alarmes.
- **Correções de metas, lembretes e busca (14/12/2026):** o teto exibido por treino cobre o arredondamento em centavos. Silenciar os alarmes guarda um prazo de sete dias. As modalidades podem voltar à meta do mês, e zerar a meta preserva o treino registrado na semana. O editor avisa quando os resultados da busca já estão na ficha.
- **Simulação do primeiro mês e duas correções (15/12/2026):** um roteiro com Playwright usou o app como uma pessoa real por 30 dias simulados, nos temas escuro e claro, em tamanho de celular: questionário, treinos série por série, cardio gravado, Minha semana, Meus treinos, Explorar, Progresso, Impacto, Perfil, toques ao acaso e exclusão da conta no fim. Foram cerca de 2.100 ações por tema, sem erro de JavaScript. Saíram dois ajustes: (1) a ficha não mostra mais travessão; em "Anterior" sem série anterior aparece um ponto discreto, e a coluna de carga dos exercícios sem peso fica vazia; (2) o aviso com Desfazer não bloqueia mais o toque no que está embaixo dele, só o botão Desfazer é tocável, agora com 48 px. Limite conhecido: o calendário do protótipo é a semana fixa de 9 a 15/11, então depois do sétimo dia os treinos seguem somando na mesma semana.
- **Ordem segue o horário do alarme (15/12/2026):** em "Ordem e alarmes", quando a pessoa escolhe um horário ou liga um alarme, o dia se reorganiza sozinho: as atividades com alarme ficam primeiro, do horário mais cedo ao mais tarde, e as sem alarme vêm depois, na ordem em que estavam. Para a lista não pular enquanto a pessoa digita, a nova ordem aparece quando ela sai do campo; se ela toca direto em Salvar, a ordem já vai certa. As setas continuam valendo para ajustes à mão, e o leitor de tela avisa a nova posição ("Corrida / caminhada agora é o 1º de sábado, pelo horário do alarme"). Listas salvas antes continuam como estavam até a pessoa mexer num horário daquele dia.
- **Conta nova sem treinos prontos, sem tabelas e dias centralizados (15/12/2026):** quem acaba de se cadastrar começa com Meus treinos vazio; nenhum treino (como Corpo todo A) é salvo sozinho. A aba Treino mostra as duas saídas em destaque, "Treinos recomendados" e "Criar do zero", e o cartão Hoje oferece "Escolher treino". Contas que já existiam e o "Refazer" de quem já usa o app continuam como estavam. Os links "Ver como tabela" saíram de Últimas semanas e da evolução de carga; cada semana e cada ponto do gráfico já têm descrição para o leitor de tela. Na escolha dos dias (questionário e dias de um treino), Sex, Sáb e Dom ficam centralizados na linha de baixo.
- **Cadastro sem o passo dos dias (15/12/2026):** como a conta nova começa sem treinos, o passo "Escolha os dias" saiu do questionário, que passou de 9 para 8 passos. Os dias entram quando a pessoa escolhe ou cria cada treino, na pergunta "Em quais dias você faz este treino?", e os alarmes ficam em Minha semana. A confirmação final perdeu as linhas "Treinos" e "Semana" e o aviso de agenda incompleta. A conta nova chega ao Início com o cartão "Escolha seu primeiro treino", que leva à aba Treino com "Treinos recomendados" e "Criar do zero"; depois do primeiro treino, o cartão Hoje volta ao normal. Um questionário salvo no antigo 9º passo abre direto na confirmação.
- **Porquinho sem faixa e novo ícone (15/12/2026):** o porquinho do Início e da fala depois do treino perdeu a faixa verde da cabeça (e a animação dela); o resto do desenho e das animações ficou igual. O ícone do app (pasta `icone/`, SVG e PNG de 48 a 1024 px), que aparece na tela inicial do celular e na área de trabalho, trocou a anilha pelo rosto do porquinho sobre um fundo todo verde, com um halter grande e de linhas grossas embaixo do queixo. Foram testadas outras quatro versões do porquinho (sereno, traço fino, confiante e cofrinho de perfil); a escolha foi manter o atual sem a faixa. Na primeira tentativa do ícone, os discos ao lado da cabeça pareciam fones de ouvido, por isso o halter foi para baixo; depois o fundo escuro em volta do selo saiu e o porquinho e o halter cresceram, com o halter mais grosso, para ler melhor em tamanho pequeno.
- **Ajustes do teste com personas (15/12/2026):** quatro perfis simulados (iniciante com pressa, quem já treina, quem desconfia do dinheiro e quem usa texto grande ou leitor de tela) usaram o app em iPhone SE, iPhone 13, Galaxy S8 e Pixel 7 emulados. Correções: "Ver plano", no aviso do teste, agora abre o Plano no Perfil; o nome do treino volta a aparecer em telas baixas, em uma linha; o aviso de "Desfazer" some ao começar o treino; a carga de uma série feita passa para a seguinte vazia, e o aviso de carga vazia sugere começar leve; "Finalizar" fica discreto até o treino estar completo, e o aviso de "Ainda não dá para contar" oferece descartar; o cabeçalho da ficha perdeu o rótulo "Série" para não sobrepor "Anterior" e "kg"; o cadastro tem menos texto nas metas, um motivo direto na idade, links das ONGs com alvo maior e planos do mais barato ao mais caro, com o rodapé fixo menor; o Explorar mostra os treinos de iniciante primeiro, chama o treino base de "Corpo todo" e dá nome a cada botão "Adicionar"; os nomes da base de exercícios usam maiúscula só no começo, menos nomes próprios e siglas; o alarme ligado num dia sugere o horário já usado nos outros dias e ganhou "Usar nos outros dias"; o cartão Hoje mostra o próximo treino pelo nome e com o alarme; o seletor de atividade some quando só há uma; o Impacto diz quanto o próximo treino separa; cancelar no teste não fala mais de saldo; o caminho do dinheiro é lido inteiro pelo leitor de tela; e o "Entendi" das dicas tem 48 px. Com texto grande no celular, o topo do treino rola junto com a ficha e o descanso ocupa uma linha a menos.
- **Ajustes do teste com testadores automáticos (15/12/2026):** quatro pessoas simuladas usaram o app no navegador do celular e depois instalado no Android e no iPhone (pacote só de teste, fora deste repositório). Correções: em telas baixas (iPhone SE) ou com letra grande, o botão fixo do questionário segue o conteúdo em vez de cobrir a resposta de idade e os planos; o rodapé do plano no cadastro ficou mais curto ("Começar o teste grátis"); a confirmação mostra o preço depois do teste e a data da primeira cobrança, com "Alterar" sempre na mesma posição; o cartão "Escolha seu primeiro treino" responde ao toque em qualquer parte; "Ver plano" tem linha própria no aviso do teste; depois de registrar uma série, a próxima aparece acima do painel de descanso; com o teclado aberto no celular, a barra de abas some; Cancelar e Salvar do editor e da Minha semana ficam visíveis ao rolar; em Explorar, remover um treino virou um link discreto longe do lugar do Adicionar; "Usar nos outros dias" mostra um aviso na tela; a barra de abas tem folga entre os rótulos em telas de 320 px; o cronômetro tem contraste AA no tema claro; o cabeçalho respeita a área segura do topo do iPhone; a letra de 120% ou mais do sistema liga o modo de letra grande.
- **Animações com reduzir movimento (15/12/2026):** antes, com "Reduzir movimento" ligado no aparelho, o app parava todas as animações. Agora ficam as suaves: o porquinho respira, pisca, olha e mexe as orelhas, o pote enche, os gráficos riscam e as folhas e avisos aparecem aos poucos. Saem só as fortes: a entrada pulando do porquinho, o pulo e o balanço ao tocar nele, as moedinhas, a chama tremendo, o giro do pote, o carimbo das metas e as folhas subindo; o que pulava ou batia passa a só aparecer. Sem essa opção ligada, nada muda.
- **Início mais simples (15/12/2026):** para o app se explicar sozinho, o Início ganhou, logo abaixo do desenho, uma trilha de 3 passos com ícones: Treine, Bata a meta da semana, O pote enche para a ONG. O cartão de hoje ficou com uma ação principal (Iniciar treino) e duas secundárias lado a lado, "Já treinei" (antes "Registrar treino feito") e "Pular"; a linha "A seguir hoje" saiu. "Sua semana" virou uma lista curta, uma linha por atividade com bolinhas e a contagem; tocar na linha abre a atividade na aba Treino sem começar o treino, e "Minha semana" virou "Editar dias" no título da seção. Os desenhos grandes de cada atividade (barra com anilhas, pista e os outros) foram para Progresso, em "Esta semana". A tela ficou cerca de 3 vezes mais curta. Em telas baixas, como o iPhone SE, a trilha encolhe para o botão de começar caber sem rolar.
- **Início sem topo fixo (15/12/2026):** no Início, o topo fixo com o símbolo, o nome Pote e a ONG saiu, e a tela começa direto no desenho do porquinho. A faixa do protótipo (dia simulado e "Sair da demonstração") passa a rolar junto com o conteúdo. Nas outras abas, o topo continua igual.
- **Início sem avisos de plano e de protótipo (15/12/2026):** o aviso "Teste grátis até ..." com "Ver plano" saiu do Início; a data do fim do teste e da primeira cobrança continua no Perfil, em Plano. A faixa do protótipo (dia simulado e "Sair da demonstração") também saiu do Início e segue nas outras abas.
- **Início sem o aviso da semana de entrada (15/12/2026):** o aviso verde "Semana de entrada", que aparecia embaixo de "Sua semana" na conta nova, saiu do Início. A explicação continua na confirmação do cadastro e em Progresso, em "Últimas semanas".
- **Minha semana com menos avisos (15/12/2026):** saíram a dica "Toque num dia para mudar..." e o aviso "Para tirar um alarme, desligue o interruptor..." (que também dizia que os alarmes pausam ao cumprir a meta e que o protótipo não envia notificações). O aviso do modelo semanal saiu do topo e ficou no fim da tela, no lugar do aviso de alarme.
- **Minha semana sem "já passou" (15/12/2026):** como os dias configurados valem para todas as semanas seguintes, os dias anteriores a hoje deixaram de ser marcados com "já passou", e o aviso do modelo semanal perdeu a frase sobre os dias que já passaram. Fica só "o que você marcar aqui se repete toda semana. Treino feito em qualquer dia conta." O dia de hoje continua marcado.
- **Sem avisos com "Entendi" e grade de atividades enxuta (15/12/2026):** saíram do app todos os avisos que sumiam ao tocar em "Entendi": as dicas de primeira vez da lista de treinos, do editor de treino e do Explorar, e o aviso da conta de exemplo no Início. Na aba Treino, a grade de atividades mostra só as modalidades que a pessoa faz de fato: as que têm dia marcado na Minha semana ou sessão nesta semana, mais a que estiver aberta. Numa conta sem nenhum dia marcado, mostra todas as da meta. Na conta de exemplo as 7 continuam, porque todas têm treinos na semana.
- **"Pular atividade atual" (15/12/2026):** no cartão de hoje do Início, o botão "Pular" virou "Pular atividade atual", para não parecer que pula o dia inteiro. Com o texto maior, "Já treinei" e "Pular atividade atual" ficam um embaixo do outro, cada um numa linha, com 48 px de altura.
- **"Treinei essa atividade" (15/12/2026):** no cartão de hoje, o "Já treinei" virou "Treinei essa atividade". Ele abre a aba "Qual treino você fez?", com três caminhos: um dos seus treinos, um recomendado (os de iniciante no Básico, e os que você ainda não tem) ou "Montar treino avulso", com nome opcional. Depois de escolher, a pessoa confirma a duração (ou a distância), já preenchida com a estimativa do treino, e ele fica anotado com o nome escolhido. Nada disso entra nos seus treinos: o recomendado e o avulso só ficam como o treino feito hoje. Continua valendo a regra de antes: conta para a meta e não separa valor para a ONG. Quando a atividade de hoje já está feita mas outra da semana está pendente, segue o "Já treinei" de antes, que pergunta a atividade.
- **Compromisso pelos dias combinados (15/12/2026):** a etapa "Escolha os dias" voltou ao cadastro e agora é obrigatória ("Planejar depois" saiu). Os dias escolhidos viram o compromisso: a semana montada e os dias disponíveis ficam na conta, e o resumo final mostra os dias com "Alterar". Só conta para a meta e para o pote o treino feito no dia combinado, na atividade combinada para aquele dia. Treino fora disso entra no histórico como sessão extra, e o app avisa que hoje não estava combinado. Um treino perdido no dia não pode ser marcado em outro dia, e o valor dele fica fora do pote. Para ninguém marcar o dia de hoje na hora só para fazer contar, mudar o dia de hoje na Minha semana vale a partir da próxima semana. A Minha semana ganhou "Dias disponíveis" no topo; os outros dias aparecem apagados, com "Fora dos seus dias", e não abrem. O mesmo vale para a escolha de dias de um treino e para a revisão da semana no cadastro. No cartão de hoje, o botão virou "Já treinei essa atividade" e só aparece para a atividade combinada. O treino avulso não pede nome: pede a duração e, em academia, funcional e pilates, os exercícios com as repetições e os kg (opcionais), e fica anotado como "Treino avulso", sem entrar nos seus treinos. A barra de abas agora volta um instante depois de sair de um campo, para o toque no botão logo acima dela não cair na barra.
- **Evolução do cardio (15/12/2026):** o Progresso ganhou a aba "Cardio", que aparece quando a pessoa tem corrida ou caminhada, bicicleta, natação ou dança. Para cada atividade, um gráfico mostra a distância, o ritmo (ou a velocidade, na bicicleta) e o tempo de cada sessão; tocar num ponto mostra a data e o valor. No ritmo, o gráfico fica de cabeça para baixo: mais alto é mais rápido. Abaixo, a última sessão é comparada com a anterior (o que melhorou fica em verde) e "Seus recordes" mostra a maior distância, o melhor ritmo e o treino mais longo. Treino registrado depois entra com o número informado. A conta de exemplo tem medidas de exemplo para os treinos de cardio que já fez. A aba é aberta para todos os planos.
- **Dias de treino por mês (15/12/2026):** no cadastro, a etapa "Escolha os dias" avisa que a escolha vale só para este mês e ganhou a chave "Manter estes dias todo mês". O resumo mostra "este mês" ou "todo mês". Na primeira vez que a pessoa abre o app num mês novo, se a chave estiver desligada, aparece a tela "Seus dias deste mês" antes de tudo; ao confirmar, os dias novos recebem a sugestão de atividades pelas metas. Em Minha semana, os dias ficam travados (com cadeado) durante o mês, e a mesma chave fica ali. Como o dia do protótipo é fixo, Minha semana tem o link "Protótipo: simular o começo do próximo mês".
- **Aviso de treino perdido (15/12/2026):** ao abrir o Início, um pop-up lista os treinos combinados desta semana que passaram sem ser feitos, com o ícone, a atividade e o dia. Ele diz que esses treinos não contam para a meta nem para o pote (no teste grátis, só para a meta) e que treino feito em outro dia não substitui. Cada treino perdido aparece uma vez só. Conta a partir do dia do cadastro e não aparece com o compromisso pausado. No protótipo, aparece na conta de exemplo, que tem 5 treinos perdidos na semana.
- **Treino avulso salvo e cargas na aba Carga (15/12/2026):** no treino avulso de academia, funcional ou pilates, a chave "Salvar nos meus treinos" pede um nome (opcional) e guarda os exercícios, repetições e kg em Seus treinos, respeitando o limite do Básico. Os kg informados no avulso entram no histórico do exercício e aparecem na aba Carga do Progresso.
- **Histórico de treinos (15/12/2026):** o Progresso ganhou a aba "Histórico", logo depois de Semanas. Ela lista todos os treinos, do mais novo ao mais antigo, agrupados por dia ("Sexta, 13/11"). Cada linha tem o ícone da atividade, o nome, a medida quando houver e uma marca: o valor que foi para o pote, "Contou", "Registrado depois" ou "Teste grátis" (em verde, porque contaram para a meta), ou "Extra", "Fora do dia", "Incompleto" e "Na pausa". No alto, o total de treinos e quantos contaram para a meta, com filtro por atividade. A lista mostra 20 treinos por vez, com "Mostrar mais". Com cinco abas, o Progresso quebra as abas em duas linhas (3 e 2) em telas estreitas, como a do iPhone SE.
- **Novo Progresso (15/12/2026):** o topo do Progresso ganhou um resumo fixo da semana: os 7 dias com o que aconteceu em cada um (feito, feito em parte como "5/6", perdido, hoje, combinado ou fora dos seus dias), quantos treinos já contaram, a sequência e o pote do mês. Embaixo ficaram só três abas: Semanas, Evolução e Histórico. A Evolução junta Carga e Cardio: na academia (e no funcional ou pilates com carga), o gráfico mostra o volume de cada treino, a soma de kg × repetições de todas as séries, em vez de exercício por exercício; o treino concluído e o avulso guardam esse volume. No Básico, o volume da academia fica no Pro e o cardio continua aberto. O Histórico passou a ter só duas marcas, "Contou" (ou o valor do pote) e "Não contou", e tocar no treino mostra o motivo. A Liga saiu do Progresso e foi para o Impacto, ao lado de Seu pote e Times.
- **Por atividade e grade da Evolução (16/12/2026):** em Progresso > Semanas, os desenhos grandes de cada atividade (barra de anilhas, pista e os outros) saíram. No lugar, o cartão "Esta semana por atividade" usa o mesmo desenho das Últimas semanas: uma linha por atividade, com o nome, uma bolinha com o ícone para cada treino da meta (cheia quando feito, tracejada quando falta) e "5/6" ou o sinal de feito no fim. Na aba Evolução, a escolha da atividade virou a mesma grade do Treino, em linhas de 4 com ícone e nome, mostrando só as atividades que a pessoa faz.
- **Porquinho sem falas e moedas no pote (16/12/2026):** tocar no porquinho não mostra mais frases. Ele reage (pulo ou balanço) e as moedas do pote sobem de novo, do fundo até o nível do mês, com uma moeda caindo pela fenda. O nível do pote agora conta os treinos do mês que valeram para a meta, sobre a meta do mês (inclui o período de teste; sessões extras, parciais e em pausa ficam de fora). Funciona com qualquer nível de animação do celular: com "reduzir movimento" as moedas sobem do mesmo jeito e a moeda só aparece e some no lugar, sem cair. No tema escuro, o contorno das moedas ficou em âmbar escuro para elas aparecerem.
- **Impacto mais enxuto (16/12/2026):** em Seu pote, o extrato por treino saiu e virou o botão "Ver quanto cada treino separou", que abre o Histórico do Progresso, onde cada treino já mostra o valor. Ao tocar num treino do Histórico, aparece também de onde veio a medida (piscinas registradas, bike parada ou distância estimada). A explicação dos treinos de outubro ficou só em "Ver detalhes". Na Liga, as pessoas de exemplo têm pontos perto dos seus (múltiplos de 50, com mínimo de 300 como base), a tabela mostra só os 5 que sobem e, se você estiver abaixo, você e quem está do seu lado; a lista completa fica em "Ver a liga inteira". O Desafio do porquinho saiu da Liga e foi para Progresso > Semanas, logo abaixo das atividades da semana.
- **Minha academia em destaque e "Qual é?" (16/12/2026):** no Treino de Academia, um cartão mostra os últimos aparelhos salvos com a foto, o nome identificado e dois exercícios recomendados, com os botões Fotografar e Descrever. A identificação por foto agora dá 5 opções (antes 3). Em toda atividade há "Viu um exercício? Descreva": a pessoa escreve ou fala (microfone do próprio navegador, em português) como era o exercício ou o aparelho, e o app mostra os 5 mais prováveis, com as palavras que pesaram. Tudo é feito no aparelho, sem servidor: as palavras viram marcas de músculo, equipamento e movimento, e cada item da base soma pontos. Do resultado dá para colocar o exercício num treino ou pôr o aparelho na Minha academia. A voz depende do navegador: não foi testada no Expo Go nem em celular de verdade.
- **Botões da Minha academia mais claros (16/12/2026):** no cartão, "Fotografar máquina" e "Descrever um exercício" ficam um embaixo do outro. O antigo "Viu um exercício? Descreva" virou "Descrever um exercício em áudio" e já abre ouvindo. Se o aparelho não reconhece voz, o botão vira "Descrever um exercício" nas outras atividades e some na Academia, que já tem esse botão no cartão.
- **Cartão da Minha academia com três botões (16/12/2026):** o cartão explica que é ali que a pessoa conta os aparelhos e exercícios que viu na academia, para o app recomendar exercícios feitos para ela. Embaixo, um por linha e todos verdes: "Fotografar máquina" (câmera), "Descrever um exercício em texto" (teclado) e "Descrever um exercício em áudio" (microfone, só quando o aparelho reconhece voz). O desenho grande de câmera saiu; o ícone fica só no botão. Nas outras atividades continua um botão de descrever fora do cartão.
- **Foto do prato (16/12/2026):** no Início, o cartão "Seu prato" fotografa o prato inteiro. Uma IA (Gemma 4, do Google, licença Apache 2.0) roda no Workers AI da Cloudflare, no plano grátis, e devolve os alimentos, as gramas e as calorias; o app mostra uma faixa de 15% para cada lado e deixa ajustar as porções de 10 em 10 g, tirar alimentos e esconder as calorias. Limite por aparelho e por dia: Básico 1 foto; Pro e Solidário 3. Antes da primeira foto, o app explica para onde ela vai e que não é orientação de nutricionista ou médico. A foto não é guardada; só a lista do dia fica no aparelho. O servidor está em `servidor-prato/` e ainda não foi publicado: enquanto `PRATO_URL` estiver vazio, o app mostra um resultado de exemplo. No protótipo o plano vem do app e não é conferido pelo servidor. Política de privacidade e termos ganharam a foto do prato.
- **Aba Calorias no lugar do Impacto (16/12/2026):** a barra de baixo passou a ser Início, Treino, Progresso, Calorias e Perfil. A aba Calorias tem o desenho de um prato visto de cima com uma câmera na frente (o mesmo ícone da aba), o botão "Fotografar prato", as fotos que restam no dia e o resultado de hoje; o cartão do prato saiu do Início. O Impacto (Seu pote, Times e Liga) virou a primeira seção do Perfil, e o "Ver impacto" do pote abre o Perfil já nessa seção.
- **Resumo do dia nas Calorias (16/12/2026):** inspirado no jeito como apps de contagem de calorias mostram o dia, no desenho do próprio Pote (modelo B, "prato que enche"). A borda de um prato é o anel do dia e o miolo mostra quanto falta para a meta (ou quanto passou); sem meta, mostra o total do dia. Embaixo: comidas, meta, o bônus do treino e três pílulas de macros (carboidrato, proteína e gordura). As refeições ficam separadas (café da manhã, almoço, lanche e jantar), cada uma com o total, os pratos do dia e uma câmera própria; o botão grande escolhe a refeição pela hora. Depois da foto, a porção é escolhida em toques (¼, ½, 1×, 1½, 2×) em vez de ±10 g, e dá para trocar a refeição. A meta usa a conta de Mifflin-St Jeor (peso, altura, idade e sexo, com "Prefiro não dizer") × 1,2, menos 400 para perder peso ou mais 300 para ganhar massa, com piso de 1.200 a 1.500 kcal. Os treinos registrados no Pote naquele dia somam metade do gasto estimado (MET × peso × horas). Até 5% acima da meta o anel continua verde; acima disso fica âmbar. O servidor da foto passou a pedir também os macros de cada alimento. O app guarda 60 dias; o prato salvo na versão anterior vira o almoço daquele dia. "Esconder as calorias" também esconde o anel e os números da aba. Peso, altura, idade e sexo entraram na Política de privacidade e na exportação.
- **Macros ao lado do anel (16/12/2026):** na aba Calorias, o anel do dia fica à esquerda e os gramas aparecem em três círculos à direita. Os centros são cinza. De cima para baixo, os anéis externos usam vermelho para proteínas, azul para carboidratos e amarelo para gorduras. O número e a unidade ficam na mesma linha. Cada anel tem uma faixa suave que ganha cor com os gramas registrados, usando a meta de calorias do dia ou uma escala visual de 2.000 kcal quando a meta ainda está vazia. O grupo do anel e dos macros tem um leve deslocamento para a direita para compensar o peso visual do anel maior.
- **Remoção do Desafio do Porquinho (16/12/2026):** o cartão saiu de Progresso > Semanas e o benefício deixou de constar na comparação de planos.
- **Últimas semanas (16/12/2026):** em Progresso, a lista mostra a semana atual e até quatro semanas anteriores.
- **Registro de comida (16/12/2026):** Calorias mostra três ações, para fotografar, digitar ou ditar uma descrição. Texto e ditado usam o mesmo formulário editável, com porção e dados nutricionais opcionais. A meta e os registros de hoje ficam em Perfil > Preferências de calorias.
- **Código de barras em Calorias (16/12/2026):** o botão de câmera separa foto da comida e leitura da embalagem. O código também pode ser digitado. A consulta usa o Open Food Facts e o app pede confirmação da porção antes de registrar. Se o cadastro estiver ausente ou incompleto, dá para preencher pelo rótulo.
- **16/12/2026 · Câmera de Calorias:** abre direto na prévia, com modos de prato e código de barras no topo e galeria, captura e flash na base. O modo de barras também aceita leitura de uma foto e digitação manual.
- **16/12/2026 · Mira de código de barras:** na câmera de Calorias, a leitura usa o retângulo central com linha vermelha e entorno acinzentado.
- **16/12/2026 · Linha de leitura:** a linha vermelha se move dentro da mira enquanto a câmera busca o código de barras. Com movimento reduzido, a linha fica parada.
- **16/12/2026 · Leitura automática:** o modo de código de barras segue procurando enquanto a câmera está aberta e consulta o produto assim que encontra um código. O botão de captura aparece apenas no modo de foto do prato.
- **16/12/2026 · Digitação na câmera:** o botão Digitar código de barras fica no centro da base no modo de barras, e a leitura automática começa sem aviso na tela.
- **16/12/2026 · Moldura do leitor:** a mira ganhou cantos em verde, borda discreta e brilho suave na linha vermelha.
- **16/12/2026 · Acabamento da mira:** os cantos ficaram brancos e mais arredondados, e a linha vermelha ganhou brilho mais intenso.
- **16/12/2026 · Borda da mira:** o contorno é branco em toda a volta, e a linha vermelha encosta nas laterais da moldura com o brilho contido no interior.
- **16/12/2026 · Seletor da câmera:** os dois modos usam botões simétricos com ícones e destaque discreto para a seleção.
- **16/12/2026 · Barra inferior:** o app preenche a área visível em retrato e paisagem. Os botões respeitam as áreas seguras do celular, e a moldura fica reservada à demonstração no desktop.
- **Câmera no iPhone (16/12/2026):** o vídeo da câmera fica dentro da tela do app (antes o iPhone abria o player em tela cheia) e a espera desiste em 6 s em vez de travar. O laser do código de barras sobe e desce dentro da caixa assim que a câmera abre, sem esperar o leitor baixar, também com "Reduzir movimento". No modo código de barras a galeria fica desativada e mais apagada, sem sumir; o flash continua como antes. A câmera da página pede imagem Full HD; sem isso o iPhone entregava 640×480. No app do celular, a galeria abre direto nas fotos, sem o menu do iPhone com câmera e arquivos. O botão da galeria, embaixo à esquerda, pode mostrar a foto mais recente que a pessoa liberou: o app do celular manda a miniatura e a página só aceita imagem JPEG ou PNG.
- **Perfil em painel (16/12/2026):** o Perfil abre com seis cartões que mostram o estado de cada coisa: pote do mês, treinos por semana, plano, ONG, pausa e meta de calorias. Cada cartão abre o seu ajuste; o do pote abre o Impacto (Seu pote, Times e Liga), e quem levava ao Impacto abre essa página. Semana, tom do porquinho, aparência e saúde ficam em "Mais ajustes"; política, termos, exportar e excluir, em "Privacidade e dados".
- **Calorias no cadastro e alimentos avulsos (16/12/2026):** o último passo do cadastro deixa de ser "Confirme suas escolhas" e pergunta peso, altura, idade, sexo e objetivo para a meta de calorias. É opcional: em branco, segue; preenchido errado, avisa o campo. O preço e a data da primeira cobrança continuam na tela, antes de "Começar". Na aba Calorias, o anel foi um pouco para a esquerda e, abaixo das fotos, há uma lista de 12 alimentos comuns com valores médios por porção: o + abre um menu para escolher café da manhã, almoço, jantar ou refeição extra (a da hora vem marcada como "agora") e soma uma porção nela. "Lanche" passou a se chamar "Refeição extra" em todo o app. Acima da lista, uma barra de pesquisa com lupa ("Pesquise uma comida para adicionar") filtra os alimentos enquanto a pessoa digita, sem diferença de acento ou maiúscula, e avisa quando nada combina.
- **Rótulo nutricional (17/12/2026):** a câmera de Calorias ganhou o modo "Rótulo", entre "Foto do prato" e "Código de barras", com uma moldura alta para a tabela. A foto (ou uma da galeria) vai ao servidor da IA, que lê a coluna da porção; abre a tela "Confira o rótulo" com nome, porção, kcal e macros editáveis, quantas porções a pessoa comeu (½ a 3) e a refeição. Se a leitura falhar, a mesma tela vem vazia para preencher olhando a embalagem. Ler rótulo não gasta as fotos do prato (limite próprio de 10 por dia). Sem o servidor publicado, aparece um exemplo. Na aba Calorias, o botão de câmera virou um cartão "Fotografar" com três atalhos (Prato de comida, com garfo e faca ao lado do prato; Código de barras; Rótulo nutricional), e cada um abre a câmera já no modo certo. A faixa do topo (logo, ONG, dia simulado e "Sair da demonstração") agora aparece só no Perfil; Início, Treino, Progresso e Calorias começam direto no conteúdo.
- **Metas sem o editor de dezembro (17/12/2026):** Perfil > Metas mostra só as metas de novembro, a chave "Repetir as mesmas metas todo mês" e "Refazer o questionário". As metas do mês seguinte continuam sendo escolhidas no fim do mês (ou refazendo o questionário); a estimativa de dezembro continua na tela de Planos.
- **Treino de musculação mais completo (17/12/2026):** durante o treino de academia, cada série pode ser Normal, Aquecimento (A, fica fora dos recordes), Até a falha (F) ou Drop set (D), tocando no número dela. Dá para adicionar e remover séries, e pelos três pontinhos de cada exercício: trocar, mudar de posição, juntar com o próximo em bi-set (sem descanso entre os dois), mudar o descanso, anotar (ajuste do aparelho, pegada) e remover. "Adicionar exercício" fica no fim da lista. O recorde aparece na hora em que a série passa a melhor anterior. O descanso tem −15 s, +15 s e Pular, mostra a próxima série e vibra no fim. Ao finalizar, abre o resumo com duração, volume, séries, recordes, comparação com a última vez e o botão para salvar as mudanças na rotina. O histórico do exercício virou "Evolução", com gráfico de carga máxima, 1RM estimado e, no Pro, volume.
- **Treino de musculação, segundo pacote (17/12/2026):** cada série pode ter o esforço (RPE de 6 a 10), que aparece embaixo do número ("@8"). O recorde agora diz o tipo: carga, 1RM estimado ou volume da série (repetições ou tempo nos exercícios sem carga). Exercícios por tempo, como a prancha, têm um cronômetro que anota os segundos e registra a série, e vibra ao chegar na meta. No menu do exercício: "Adicionar aquecimento" (50% × 10, 70% × 5 e 85% × 3 da primeira carga, arredondados a 2,5 kg) e "Calculadora de anilhas" (barra de 20, 15, 10 kg ou sem barra). Na busca de "Adicionar exercício", dá para criar um exercício novo, anotado por carga e reps, só reps ou tempo. O RPE vale só durante o treino; ainda não fica no histórico.
- **Visual novo do treino (17/12/2026):** o cartão do exercício mostra o grupo muscular embaixo do nome e só o botão de opções no topo; descanso, bi-set, evolução e "como fazer" viraram etiquetas. Cada série tem um selo colorido (A âmbar, F vermelho, D azul; nas normais, o número) com o RPE dentro, e o recorde aparece como selo verde logo abaixo da série que bateu. O descanso ganhou um anel de progresso, o tempo grande e os três botões numa linha, com Pular em destaque; os avisos rápidos sobem para não cobrir a barra. A janela da série mostra os quatro tipos em 2×2 (Normal com o selo N) e o RPE de 6 a 10 lado a lado, sem fechar a cada toque, com "Pronto". O menu do exercício virou uma grade de ícones. Arrastar uma janela para baixo também a fecha. Ajuste no mesmo dia: Evolução, vídeo e opções voltaram a ser ícones, numa linha no canto do cartão; cada série mostra "número: tipo" (ex.: "1: Aquecimento") na cor do tipo; a coluna Anterior saiu e os valores da última vez aparecem em cinza dentro de kg e reps. Os três ícones viraram mini caixas discretas com o nome embaixo (Evolução, Vídeo, Opções); em telas estreitas descem para uma linha abaixo do nome. O drop set agora tem a carga inicial na linha da série e as quedas embaixo ("↳ 1ª queda", "↳ 2ª queda"), cada uma com kg e reps; as cargas vêm sugeridas em cinza (80%, 60%... da inicial), dá para pôr até 5 quedas ou tirar, o ✓ da série registra tudo e as quedas entram no volume (não nos recordes). Os números do esforço (RPE) ficaram centralizados. Depois: tirar todas as quedas faz o drop set voltar a ser série normal, e o esforço vai de 1 a 10, em duas linhas de cinco. A coluna "Último kg" voltou, entre a série e o kg, com a carga da mesma série no treino passado (ou reps/segundos nos exercícios sem carga), em quadrados escuros como os de kg e reps, só que com o número mais apagado; a coluna de kg passou a se chamar "Kg atual".
- **Falta:** teste com 8 a 12 adultos de níveis diferentes, teste em celular, fonte e símbolo finais e revisão jurídica dos textos.

### Barra superior (fixa)
Avatar · escudo do time (ONG) · 🔥 sequência semanal · **pote do mês** (um jarro que enche de moedas a cada treino; tocar mostra "R$ 6,64 de R$ 10") · pontos.

### Barra inferior (5 abas)
1. **Início** (ícone de casa; antes se chamava "Trilha")
2. **Treinar** (academia)
3. **Correr**
4. **Ligas** (ligas, duelos, clubes das ONGs)
5. **Perfil**

### 1. Trilha (tela inicial)
- **Cartão do topo:** "MÊS 11 · SEMANA 2" + nome da divisão sugerida ("Treino B · Costas e bíceps").
- **Trilha da semana:** um ícone de treino para cada treino comprometido (3x por semana = 3 ícones), no lugar de círculos: haltere e anilha para academia, tênis para corrida, garrafa e toalha como enfeites e recompensas. O próximo fica grande, com anel de destaque; os feitos ficam coloridos; os futuros, cinza.
- **No fim da semana, um baú:** pontos e chance de ganhar proteção de sequência.
- **No fim do mês, um troféu:** abre o certificado.
- **Mascote ao lado da trilha,** com fala e humor ácido conforme a situação ("Sábado e nada? O pote é meu.").
- **Cartão lateral do dia,** como um lembrete: o próximo dia de treino e uma provocação.
- **Tocar no ícone atual** abre o treino daquele dia: o treino de academia ou a gravação da corrida.

### 2. Treinar (academia)
- **Hoje:** divisão sugerida (A → B → C), botão grande "COMEÇAR TREINO", rotinas salvas e prontas ("Iniciante · 3x por semana", combinando com o compromisso).
- **Treino em andamento:** um cartão por exercício, com nome, notas, descanso ("Descanso: 2min") e uma tabela com as colunas SÉRIE · ANTERIOR · KG · REPS · ✓, mais o botão "+ Adicionar série". No topo, o cronômetro do treino e a barra "tempo mínimo: 22 min".
  - O treino conta quando todas as séries têm ✓ e o tempo mínimo foi atingido;
  - séries com coluna "anterior";
  - tipos de série (normal, aquecimento, drop, falha);
  - aquecimento automático;
  - calculadora de anilhas;
  - cronômetro de descanso automático;
  - 1RM estimado.
- **Fim do treino:** tela de resumo em estilo de jogo, com duração, volume, recordes batidos (com animação), "+R$0,83 liberados para a [ONG]", pontos e o mascote reclamando de ter perdido dinheiro. Inclui as checagens de bom senso (treino de mais de 5 h, carga de 300 kg ou mais).
- **Histórico:** gráfico de 12 semanas, recordes por exercício e evolução de carga.

### 3. Correr
- **Antes:** escolha de tipo (corrida, caminhada, bike), mapa, botão "INICIAR".
- **Gravando:**
  - tempo, distância, ritmo e ritmo da parcial;
  - pausa automática;
  - aviso por voz a cada km;
  - botões PAUSAR, VOLTA e FINALIZAR.
- **Fim:** mapa do trajeto, parciais por km, subida acumulada, melhores marcas (1, 5 e 10 km) e valor liberado.
- **Verificação:** filtros de GPS contra saltos impossíveis, e integração com relógio, Apple Health e Google Fit.
- A corrida conta para quem incluiu corrida no compromisso. É o único tipo de treino verificado por GPS.

### 4. Ligas
Abas no topo:
- **Liga:** liga semanal com cerca de 30 pessoas, zonas de subida e queda, e níveis com nomes próprios (ex.: Ferro, Bronze, Prata, Ouro, Platina, Titânio...).
- **Duelos** (no formato de "partidas"):
  - contra o **mascote**: cumprir o compromisso da semana vence o mascote;
  - contra **amigos**: quem cumpre mais da meta;
  - contra **outros**: pareamento por nível.
  - Pontuação tipo ELO e recompensa em pontos.
- **Rankings mensais:** doou, frequência, km, % de progressão de carga (peso total só entre amigos).
- **Clubes das ONGs:** meta coletiva do mês ("a comunidade liberou R$ 2.340 de R$ 5.000"), desafios mensais e comprovantes dos repasses.

### 5. Perfil
- **Certificados** de cada mês (botão de compartilhar em stories).
- Sequência, conquistas, recordes, gráfico de 12 semanas.
- Medidas e fotos de antes e depois (fase 4).
- **Loja de pontos:** proteção de sequência e itens visuais do mascote.
- **Configurações:** compromisso fixo ou perguntar todo mês, ONG, plano, privacidade (todos, amigos, só eu), unidades e integrações.

### Fluxos principais
- **Primeira abertura:** questionário (o que treina, objetivos, nível, local, tempo, metas semanais, limitações) → time (ONG) → "Montando seu plano…" → "Seu plano" (programas recomendados e quanto cada treino libera) → planos de assinatura → "Tudo pronto, {nome}! Vamos ver se você é melhor que eu." O mascote comenta durante o fluxo. A pessoa pode usar o plano recomendado, escolher outro treino pronto ou montar o próprio.
- **Início do mês:** pergunta do compromisso (já preenchida) → trilha nova.
- **Dia de treino:** notificação do mascote → toca no ícone da trilha → treino (todas as séries com ✓ e tempo mínimo) ou corrida (GPS) → resumo → trilha atualizada.
- **Fim do mês:** troféu → certificado → compartilhar.

## Revisão de vieses (com base em `app/vieses-designfromhuman.md`, 14/11/2026)

**O que o app já usa:** efeito chamariz (planos), aversão à perda (as faltas ficam com o porquinho, sequência), compromisso e consistência (dias escolhidos para o mês todo), gradiente de meta (barra, pista, pote), prova social e pertencimento (rankings, ONGs como times), enquadramento em reais, regra do pico-fim (resumo com carimbo), reconhecimento em vez de memorização (coluna ANTERIOR), estética-usabilidade e Von Restorff (botões principais em destaque).

**Melhorias aplicadas nesta rodada:**
1. **Confirmshaming (corrigido).** O modal de finalizar antes do tempo mínimo tinha um botão que constrangia ("FINALIZAR SEM VALER", com "esse dinheiro é meu"). O porquinho continua debochando no texto, mas a opção de sair fica neutra e clara: "Finalizar mesmo assim · não conta para o pote".
2. **Gradiente de meta e quanto falta.** Mensagens do tipo "falta 1 treino pra fechar a barra" e "faltam R$ 2,31 pro pote cheio". O onboarding ganha etapas numeradas com ✓ (efeito de completude).
3. **Efeito Zeigarnik.** Treino deixado pela metade fica salvo. Na Trilha aparece "Treino B pela metade · CONTINUAR", que retoma com um toque.
4. **Efeito IKEA.** Treino montado pela pessoa ganha selo "criado por você", contagem de vezes feito e destaque em "Meus treinos".
5. **Limiar de Doherty.** Toda ação (✓, adicionar série, filtros) responde com animação em menos de 0,1 s. O descanso mostra quanto falta (percepção de espera).
6. **Paradoxo da escolha (lei de Hick).** A biblioteca de 456 exercícios abre em "Sugeridos" (do grupo escolhido e os mais usados) antes da lista completa. Nos treinos prontos, aparece primeiro o recomendado e depois "ver outros".
7. **Pé na porta.** O onboarding pede uma coisa por tela e só mostra planos no fim, depois que a pessoa já escolheu o time e os dias.
8. **Maldição do conhecimento.** Explicações curtas no primeiro uso: o que é o pote, por que existe tempo mínimo, o que é 1RM.
9. **Planos e preços** com chamariz, ancoragem real, dor de pagamento e teste grátis (ver a seção seguinte).
10. **Pote como objeto (tangibilidade e gradiente de meta).** Na barra superior, o pote do mês é desenhado como um jarro vazio que enche de moedas a cada treino, até ficar cheio. Não há número ao lado; o valor aparece ao tocar no pote.
11. **Onboarding mais leve.** Nas telas de dias, enquanto nenhum dia está escolhido, o botão aparece cinza como "PULAR", com uma explicação curta ("Pule se não vai à academia este mês"). Escolher um dia transforma o botão em "CONTINUAR". A tela final mostra quanto cada treino vai liberar.
12. **Só o que foi liberado.** O app nunca mostra em valor quanto a pessoa deixou de arrecadar (nada de "−R$ 0,59"). Mostra o que foi liberado, mesmo abaixo do máximo, e quanto ainda dá para liberar. Treinos não feitos aparecem só em cinza, sem valor.
13. **Questionário em vez de dias fixos:** uma pergunta por tela, com avanço automático (lei de Hick e pé na porta). A tela "Montando seu plano…" usa a ilusão de esforço. A recomendação personalizada mostra o porquê de cada escolha, o que gera confiança.

**Limites éticos (do documento):**
- Nada de urgência ou escassez falsa.
- Nada de número inventado no app real.
- Nada de opção paga pré-selecionada sem a pessoa ver.
- O "recusar" nunca fica escondido.
- O deboche do mascote é sobre o porquinho, nunca uma humilhação do usuário.

## Planos e preços (versão 2, 14/11/2026, a testar)

Não há plano gratuito permanente. Segundo o documento de vieses, um grátis "quase igual" ao pago derruba a conversão, e aqui o pote precisa de pagamento. No lugar dele entra um **teste de 7 dias**.

| | Básico | **Pro** (recomendado) | Solidário |
|---|---|---|---|
| Mensal | R$19,90 | **R$29,90** | R$39,90 |
| Anual (2 meses grátis) | R$199 (de R$238,80) | **R$299 (de R$358,80)** | R$399 (de R$478,80) |
| Pote do time por mês | até R$5 | **até R$10** | até R$20 |
| Registro de academia e corrida, trilha, pote, times, liga | ✓ | ✓ | ✓ |
| Treinos prontos | só iniciante | todos | todos |
| Montar o meu | até 3 treinos | ilimitado | ilimitado |
| Recordes, 1RM, calculadora de anilhas, aquecimento automático | — | ✓ | ✓ |
| Estatísticas de 12 semanas e progressão de carga | — | ✓ | ✓ |
| Duelos | — | ✓ | ✓ |
| Proteção de sequência | — | 1 por mês | 2 por mês |
| Certificado | padrão | padrão | selo "Solidário" e escudo dourado |

**Vieses usados na tela de planos (com os cuidados do documento):**
- **Efeito chamariz e viés do meio:** são 3 opções com o Pro no meio e em destaque. O Solidário serve de âncora alta, e o Básico tem limitações claras para que o Pro pareça a escolha óbvia.
- **Ancoragem crível:** no anual, aparece o preço riscado igual ao mensal × 12, que é o valor real, e "2 meses grátis". Nada de desconto inventado.
- **Dor de pagamento:** o botão diz "COMEÇAR 7 DIAS GRÁTIS", não "pagar"; os benefícios ficam ao lado do preço; e aparecem "Sem cobrança hoje" e "Cancele quando quiser".
- **Fuga do arrependimento:** o teste grátis e a frase "Te avisamos 2 dias antes de cobrar" reduzem o medo de compromisso.
- **Teste grátis sem doação:** o app não paga doação por quem está em teste. Durante o teste, os treinos contam para trilha, sequência, ligas e pontos, mas o pote fica vazio, com a indicação "a doação começa em X dias". A doação começa quando a assinatura começa.
- **Enquadramento:** "até R$10 por mês pro seu time", em reais, mais o custo por dia ("menos de R$1 por dia").
- **Opção padrão:** o Pro aparece destacado como recomendado, mas **o anual não vem pré-selecionado**; o padrão é o mensal. O documento critica o caso da Gol, em que o padrão faz o usuário pagar mais sem perceber.
- **Prova social:** "plano mais escolhido" só com dado real no app de verdade (no protótipo é fictício e está marcado como tal).
- **Onde a tela aparece:** no fim do onboarding, no Perfil ("Seu plano") e ao tocar num recurso com cadeado, mostrando qual plano libera o recurso.
- **Plano anual:** o valor é cobrado de uma vez, e o pote é dividido em 12 meses, com a mesma mecânica do mensal.
- **Cancelamento:** segue o padrão das lojas. Cancelar só desliga a renovação; o usuário mantém o acesso, e continua liberando doações, até o fim do período pago. Reembolsos são pedidos à Apple ou ao Google, que decidem.

## Modelo de receita

O pote também é receita da empresa: paga taxa da loja e imposto antes de ser doado.

| Plano Pro (R$29,90) | Valor aproximado |
|---|---|
| Taxa da loja (15%) | R$4,50 |
| Imposto (Simples, 6% a 15% conforme o enquadramento; confirmar com contador) | R$1,80 a R$4,50 |
| Pote da ONG (no máximo) | R$10 |
| **Sobra para o app, com 100% de cumprimento** | **cerca de R$11 a R$13** |

- **Regra de ouro:** o app precisa fechar a conta mesmo que todos cumpram 100%. Os treinos perdidos são lucro extra, não a base do negócio.
- Pote de cerca de 1/3 do preço: abaixo de R$8, o certificado fica fraco para postar.
- O rendimento de investir o dinheiro durante o mês é irrelevante (centavos por usuário) e não entra no plano.
- Receita extra possível: patrocínio de empresas.

## Feature: Minha Academia (inventário de equipamentos por foto)

**Objetivo:** o usuário fotografa os equipamentos da academia que frequenta, o app identifica cada um e guarda um inventário só no celular. No futuro, as recomendações de treino usam apenas o que existe na academia dele.

### Fluxo
1. Perfil ou Treinar → **Minha Academia** → **Adicionar equipamento** → foto da máquina.
2. "Esse equipamento tem uma placa ou cartilha com instruções?" → **Sim**: foto da placa / **Não**: segue.
3. O app analisa as duas imagens e mostra a **identificação sugerida**, com as 3 opções mais prováveis e um grau de confiança.
4. O usuário **confirma ou corrige** (busca na lista de equipamentos ou nome livre).
5. Salva no inventário local: nome, fotos, foto da placa, texto lido da placa, exercícios e músculos, e observações (ex.: "regulagem do banco no 4", "fica no 2º andar").
6. Pode repetir quantas vezes quiser. Consultar, editar e excluir funciona sem internet.
7. **Cadastro manual** sempre disponível (sem foto, ou quando a identificação falha).

### Como identificar com custo zero
A identificação combina dois sinais, e os dois rodam **no próprio celular**:
- **Aparência da máquina:** um modelo de visão do tipo CLIP (que compara a foto com textos) faz uma classificação **zero-shot**. Ele compara a foto com descrições de cada equipamento do catálogo ("a photo of a leg extension machine in a gym"), sem precisar treinar nada. Versões leves (MobileCLIP, SigLIP pequeno) rodam no celular.
- **Texto da placa:** OCR no aparelho lê a placa (ex.: "CADEIRA EXTENSORA · quadríceps"), e palavras-chave do catálogo reforçam a sugestão. A placa costuma ser o sinal mais confiável, porque máquinas parecidas, como extensora e flexora, confundem o modelo de imagem.
- **Pontuação final:** a imagem dá uma probabilidade para cada equipamento, a placa soma pontos aos que batem com o texto, e o app mostra os 3 primeiros. Abaixo de um limite de confiança, ele pede a correção.
- **Catálogo:** uma lista própria de cerca de 60 equipamentos de academia (nome, descrição em inglês para o modelo, palavras-chave em português, exercícios e músculos), ligada à base de exercícios do app.

### Tecnologia por fase
| Fase | Onde roda | Ferramentas gratuitas |
|---|---|---|
| **Protótipo (agora)** | navegador, sem servidor | transformers.js (modelo CLIP), Tesseract.js (OCR em português), IndexedDB para as fotos e o inventário |
| **App real, v1** | no celular | Expo: câmera, arquivos e SQLite locais. OCR com Google ML Kit Text Recognition (gratuito e no aparelho). Modelo CLIP leve com ONNX Runtime ou TFLite |
| **Servidor de reserva** (celular fraco) | servidor gratuito pequeno | API que recebe a foto, identifica e devolve só o resultado, **sem gravar nada**. Opções: Hugging Face Spaces (CPU grátis, dorme quando ocioso) ou Oracle Cloud Always Free |

### Regras de privacidade
- As fotos e o inventário nunca ficam no servidor. Se o servidor de reserva for usado, a foto é processada em memória e descartada.
- Com consentimento explícito, o app pode, no futuro, enviar **só o rótulo corrigido** (sem foto) para melhorar o catálogo.
- Fotos de academia podem pegar pessoas ao fundo: orientar a fotografar só a máquina.

### Uso futuro do inventário
- Filtro "Só o que tem na minha academia" em **Montar o meu**.
- Treinos recomendados que trocam um exercício por outro equivalente quando a máquina não existe (ex.: sem hack → leg press).
- Página de cada equipamento com os exercícios possíveis nele.

### Limites honestos
- A identificação zero-shot não acerta sempre, principalmente entre máquinas parecidas. Por isso a confirmação do usuário e a foto da placa fazem parte do fluxo.
- O modelo de imagem pesa dezenas de megabytes. Ele é baixado uma vez e depois funciona offline.

### Resultado do teste com fotos reais (16/11/2026)
- Teste com 12 fotos livres do Wikimedia Commons, **sem placa**, no protótipo.
- **Acerto: 8 de 12 no 1º palpite e 10 de 12 entre os 3 primeiros.** No começo era 0 de 12, por um defeito: a versão comprimida (int8) do modelo de imagem chutava sempre a mesma coisa. Passar para fp16 resolveu.
- **Acertou** esteira, bicicleta, elíptico, leg press, extensora e mesa flexora.
- **Errou:**
  - puxada alta (nem entre os 3 primeiros);
  - halteres (confundidos com anilhas);
  - remo (ficou em 2º, atrás de remada ou banco).
- **Melhorias gerais** (nenhuma ajustada foto a foto):
  - várias descrições por equipamento;
  - análise da imagem inteira e de um recorte central;
  - grupos de máquinas parecidas, com o bloco "Parecidos" na tela de resultado.
- **Custo:** modelo de 22,9 MB, baixado uma vez; carga de ~7 s quando já está no cache; cerca de 0,8 s por foto (+2 s se tiver placa).
- **Conclusão:** sem placa, serve como **sugestão com 3 opções e confirmação**, não como identificação automática. Antes de afirmar uma taxa de acerto, testar com 50 a 100 fotos de academias reais.
- **Conjunto de teste:** 91 fotos do Wikimedia Commons conferidas uma a uma, separadas das 12 usadas para ajustar o modelo. Ficam numa pasta temporária, nunca no app.

### Próximo passo: modelo treinado (datasets abertos)
Treinar um classificador leve (MobileNet ou EfficientNet-Lite) com fotos de academia rotuladas, exportar para TFLite ou ONNX e rodar no celular. O treino pode ser feito de graça na placa de vídeo do PC.

| Fonte | O que tem | Licença | Observação |
|---|---|---|---|
| GymBro (Roboflow, RizzLabzz) | 4.564 imagens, 23 classes, 2023 | **CC BY 4.0** (verificado em 17/11/2026) | Uso comercial permitido com crédito. A origem das imagens não é informada; se forem da internet, quem publicou pode não ter direito sobre elas (risco). |
| GymGuide-ML (GitHub) | Código e modelos TFLite (9,5 MB quantizado) treinados com o GymBro | README diz **MIT**, mas **não há arquivo LICENSE** nem aviso de copyright | O modelo é uma CNN bem simples (1 camada convolucional, 10 épocas): qualidade provavelmente baixa. Serve só como ponto de comparação. |
| Gym Equipment (Roboflow, "study") | 5.158 imagens | CC BY 4.0 (segundo a pesquisa; conferir) | Precisa de conta no Roboflow para baixar |
| Bangkit, FitForge, FitFuel (Roboflow) e Kaggle | 2.000 a 6.600 imagens | conferir cada uma | Precisam de conta para baixar |

- **Créditos obrigatórios no app (CC BY):** "GymBro Dataset, RizzLabzz, Roboflow Universe, CC BY 4.0", numa tela de créditos.
- **Para o lançamento:** preferir datasets com licença clara e somar fotos próprias (as academias parceiras e as correções confirmadas pelos usuários, só com consentimento). Assim o modelo não depende de imagens de origem duvidosa. Confirmar com um advogado antes de lançar.

### Resultado do treino próprio (rodadas 1 e 2, 17/11/2026)
Código em `C:\Users\diego\pote-ml` (relatórios em `saida/rodada1` e `saida/rodada2`). Datasets usados, todos CC BY 4.0, com créditos em `dados/creditos.json`: GymBro, Bangkit, FitFuel, xuejun-hong e xiaoshis. Todas as rodadas treinaram com recortes da máquina.

| modelo | teste interno top-1 | 91 fotos reais, rodada 1 (top-1 / top-3) | 91 fotos reais, rodada 2 (top-1 / top-3) |
|---|---|---|---|
| zero-shot atual do app (referência) | – | 56% / 77% | 56% / 77% |
| cabeça CLIP (193 KB) | 81% | 22% / 34% | 33% / 44% |
| MobileNetV3 | 93% | 13% / 24% | 23% / 35% |
| EfficientNet-Lite0 | 93% | 16% / 27% | 25% / 40% |
| melhor mistura modelo + zero-shot (α 0,25) | – | 55–56% | 56–57% / 77–80% |

- **Rodada 2:** 45 classes (antes 36) e 36 mil recortes de treino (antes 17 mil). Foram removidas 17.755 imagens duplicadas, a maioria repetida entre datasets.
- **Conclusão: mais dados do mesmo tipo não resolve.** Nas fotos dos datasets o modelo acerta 93%, mas são máquinas isoladas. Fotos reais, com a cena inteira e pessoas, ficam abaixo do zero-shot. O problema é a diferença entre os dois tipos de foto.
- **Decisão por enquanto:** manter o zero-shot no app. Se quisermos reconhecer os equipamentos novos, o mais barato é a cabeça CLIP da rodada 2 misturada ao zero-shot (α≈0,25): empata em acerto e cobre os ids novos sem baixar outro modelo. O fine-tune (EfficientNet-Lite0, 6,6 MB em fp16 ou 3,7 MB em INT8) fica guardado.
- **Próxima rodada, se houver:** mudar a estratégia em vez de somar datasets. Opções: treinar com a foto inteira ou com recortes largos, aumentar os dados com cenas de academia, criar uma classe "outros" e usar fotos reais confirmadas pelos usuários, com consentimento.
- **Rodada 3 (17/11/2026), aparelho vazio + toque + máscara:** o app pede "Fotografe o aparelho vazio, sem ninguém, inteiro no quadro". O usuário toca no aparelho (com botões Adicionar e Remover), e o SlimSAM gera a máscara no próprio celular (21 MB, baixados uma vez).
  - Apagar o fundo com a máscara **piora**: o zero-shot cai para 20–34%.
  - O que funciona é **usar a máscara para enquadrar**: pegar a maior das 3 máscaras, recortar um quadrado em volta dela com margem de 12% e manter o fundo.
  - Esse recorte vai ao zero-shot e ao EfficientNet-Lite0 da rodada 3 (6,6 MB). A mistura é 25% EfficientNet e 75% zero-shot.
  - Nas 91 fotos reais deu **64% / 79%**, contra 54% / 69% da foto inteira. É otimista, porque a mistura foi ajustada nesse mesmo conjunto.
  - O re-treino com máscaras quase não mudou nada; o ganho vem do enquadramento.
  - **Já está no protótipo.** O resultado do navegador bate com o do Python.
  - O `abrir.bat` agora sobe um servidor local (`http://127.0.0.1:8765`), porque o modelo não carrega via `file://`. Os dados salvos no protótipo antigo (`file://`) não aparecem nessa nova origem.
  - **Próximo passo:** medir com umas 50 fotos novas tiradas no fluxo real, sem ajustar nada, e medir tempos no celular.
- **Equipamentos novos para o catálogo:** já entraram no `equipamentos.js` (78 itens). A lista com nome, músculos e prompt está em `pote-ml/saida/novos_equipamentos.md`. Exemplos: rosca máquina, tríceps máquina, adutora/abdutora combinada, rotação de tronco, elevação lateral máquina, GHD, functional trainer, banco regulável, remada T, step e saco de pancada.

## Estrutura técnica e custos

O app precisa de backend para contas, verificação dos treinos, assinaturas, cálculo do pote e comprovantes. No início, serviços prontos cobrem isso sem custo.

| Item | Ferramenta | Custo aproximado |
| --- | --- | --- |
| Publicação iOS | Apple Developer Program | US$99 por ano |
| Publicação Android | Google Play | US$25, uma vez |
| Backend e banco de dados | Supabase ou Firebase | R$0 no plano gratuito |
| Assinaturas | RevenueCat | R$0 até certo faturamento |
| Taxa das lojas | Apple e Google | cerca de 15% por assinatura |
| Empresa | MEI ou CNPJ | para receber e repassar às ONGs (o MEI tem limite de faturamento baixo; avaliar com contador) |

## Concorrentes e diferencial

Nenhum app encontrado combina tudo isso. Os mais próximos usam patrocinadores para pagar as doações, enquanto aqui quem paga é o próprio usuário.

| App | Como funciona | Diferença |
| --- | --- | --- |
| [Km Solidário](https://catracalivre.com.br/quem-inova/app-transforma-kms-percorridos-nas-atividades-fisicas-em-doacoes-a-ongs/) (Brasil) | Quilômetros viram doação a ONGs, pagas por patrocínio | Gratuito, só atividades de distância |
| [Charity Miles](https://appgoblin.info/apps/505253234) (EUA) | Milhas viram doação, pagas por empresas | Gratuito, vive de anúncios |
| [Wellhub + Gerando Falcões](https://www.meioemensagem.com.br/marketing/wellhub-gerando-falcoes-exercicios-impacto-social) | Campanha: R$1 por check-in em um dia | Ação pontual, não é produto |
| [stickK](https://wikipedia.com/wiki/StickK) | O dinheiro vai para ONG ou anti-ONG quando o usuário falha | Lógica inversa, sem app de treino |
| [GymRats](https://www.tecmundo.com.br/ciencia/404192-gymrats-o-novo-fenomeno-fitness-online.htm) | Check-in com foto e ranking entre amigos | Sem dinheiro nem doação |

Diferencial: app de treino completo, compromisso semanal que vira doação, mascote irritante com personalidade e certificado para compartilhar.

## Riscos e próximos passos

**Riscos**

- Disposição para pagar: ainda não se sabe se as pessoas pagam por motivação e doação sem receber dinheiro de volta.
- Retenção: apps fitness perdem a maioria dos usuários em poucos meses.
- Verificação: precisa ser difícil de burlar sem gerar contestações.
- Percepção: o app fica com o dinheiro das faltas. A regra explícita e o mascote ajudam a transformar isso em jogo, e não em "app que lucra com o meu fracasso".
- Regras das lojas sobre doações e o texto do certificado: verificar antes de lançar.
- Tributação: o pote entra como receita e paga imposto antes de ser doado.
- Operação mensal: repasses, comprovantes, falhas de pagamento e suporte, algumas horas por mês.
- Escopo: um app de treino completo (treino, corrida, pilates) é muito trabalho; concorre com apps gratuitos que já são bons.

**Próximos passos**

- [ ] Criar uma landing page com o conceito, o mascote e os planos, e medir a lista de espera
- [ ] Lançar um MVP com check-in, compromisso semanal, mascote, pote, sequência semanal com proteção, liga semanal e clubes por ONG
- [ ] Testar com 20 a 50 pagantes por um ou dois meses
- [ ] Fechar parceria com 3 a 5 ONGs
- [ ] Confirmar com contador o enquadramento tributário e o tratamento das doações
- [ ] Verificar as regras da Apple e do Google sobre doações e o texto do certificado
- [ ] Construir as funções extras (treino com carga, corrida, pilates) só se o teste der certo
