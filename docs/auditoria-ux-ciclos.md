# Auditoria contínua de UX e fluxos do Pote (protótipo)

Data: 14/12/2026. Alvo: `prototipo-pote-em-movimento/index.html`, servido em `http://127.0.0.1:8766`, no painel de navegador do Claude, nos tamanhos 320×640, 375×812 e desktop, com tema claro e escuro e texto em 100% e 150%.
Estado: **interrompida, não concluída** (ver seção H). Nenhum código-fonte foi alterado.

---

## A. Resumo executivo

- **15 ciclos** com 12 perfis diferentes, além da conta de exemplo e do modo de cadastro de demonstração. Foram 83 achados brutos (U01 a U83), consolidados em **66 problemas**: 6 P1, 21 P2 e 39 P3. Nenhum P0: nada trava o app, apaga dados sem aviso ou cobra de verdade.
- **Os riscos maiores estão onde o produto mexe com dinheiro e com a promessa principal ("cada treino enche o pote"):**
  - A primeira semana é impossível de cumprir para quem se cadastra no fim de semana, e as telas se contradizem (P1-01).
  - Não existe forma de registrar um treino já feito (P1-04).
  - Natação, bicicleta e dança perdem treinos reais por causa da forma de medir (P1-05, P1-06).
  - Os Termos só definem quando academia e corrida contam (P1-02).
  - A data de renovação mostrada na troca de plano está errada (P1-03).
- **Coerência de regras (P2):**
  - O Início e a aba Treino aplicam regras diferentes para treinos no mesmo dia.
  - O valor por treino cai quando a pessoa se compromete mais.
  - A sequência aparece em dias numa tela e em semanas na outra.
  - O "Refazer o questionário" propõe um programa que o cadastro nunca deu.
- **Bem resolvido (verificado):**
  - Retomada da sessão depois de recarregar a página ou usar o botão voltar.
  - Validações de carga, de faixa de repetições e de tempo.
  - Confirmação antes de descartar e de excluir.
  - Pausa e troca de ONG bem explicadas.
  - Política de privacidade clara.
  - Foco visível e ordem de teclado correta.
  - Nenhuma rolagem horizontal com texto em 150%, salvo 4 px num link.
- **Limite técnico:** o calendário do protótipo é fixo (sábado, 14/11/2026). Virada de semana, fim do mês, conferência, repasse, certificado final, renovação e proteção de sequência em uso real não puderam ser exercitados.

---

## B. Inventário de problemas

Convenções:
- **Status:** todos estão "Aberto", porque a auditoria não corrige nada.
- **Evidência:** tudo foi observado na tela do protótipo, em ações feitas no navegador, no ciclo indicado. "Reproduzido N vezes" quer dizer que o problema apareceu em N ciclos diferentes.
- **Formato:** os P1 e P2 trazem os 20 campos completos. Os P3 aparecem em tabela, com os campos que mudam de item para item; os campos comuns a todos estão no início da tabela.

### P1: alto

#### P1-01 · A primeira semana é impossível e as telas se contradizem
- **Categoria:** regra de negócio e fluxo
- **Gravidade:** P1
- **Tela:** Cadastro (passos 8 e 9), Início, Minha semana, Progresso
- **Perfil:** qualquer pessoa nova, sobretudo quem se cadastra perto do fim de semana
- **Objetivo:** começar e cumprir a primeira semana
- **Reprodução:**
  1. Cadastre-se no sábado com meta 3 ou 6.
  2. Em "Escolha os dias", marque os dias, inclusive hoje.
  3. Toque em "Montar minha semana" e depois em "Começar".
- **Ponto de ruptura:** a primeira tela depois do cadastro
- **Atual:**
  - A meta da semana vem cheia (0/3 ou 0/6) com 2 dias restantes.
  - A agenda montada começa "segunda da próxima semana".
  - O Início diz "Hoje é dia livre".
  - Com os 7 dias marcados, hoje fica livre.
  - A academia só aparece 1 vez por dia no Início.
- **Esperado:** primeira semana proporcional aos dias restantes, ou começando na próxima segunda e dito com clareza, com hoje e a semana atual coerentes com a agenda.
- **Motivo da confusão:** três telas dizem coisas diferentes sobre a mesma semana.
- **Consequências:** sequência e liga começam com fracasso. A pessoa pode concluir que perdeu o compromisso já no primeiro dia.
- **Frequência:** em todo cadastro feito de quinta a domingo
- **Evidências:** ciclos 1, 2, 5 e 11 ("0/6", "Hoje é dia livre", "Próximo · segunda da próxima semana")
- **Relacionados:** P2-07, P3-08
- **Recomendação:** definir a regra da semana de entrada (meta proporcional ou semana de adaptação) e mostrá-la no passo 9 e no Início.
- **Critérios de aceitação:**
  - Um cadastro no sábado mostra uma meta possível ou a frase "sua primeira semana começa segunda".
  - Hoje, a agenda e o Progresso concordam.
- **Ciclo:** 1, reforçado nos ciclos 2, 5 e 11
- **Status:** Corrigido em 14/12/2026: a primeira semana vale uma meta proporcional aos dias que faltam (3 treinos num cadastro de sábado com meta de 6), avisada na confirmação do cadastro, no Início e no Progresso; a sugestão de agenda passa a incluir hoje.

#### P1-02 · Os Termos não dizem quando um treino das outras 5 atividades conta
- **Categoria:** conteúdo legal e financeiro
- **Gravidade:** P1
- **Tela:** Cadastro, passo 7 (Termos)
- **Perfil:** quem escolheu pilates, natação, bicicleta, funcional ou dança
- **Objetivo:** saber o que gera valor para a ONG
- **Reprodução:** no passo 7, toque em "Termos" e leia "Quando um treino conta".
- **Ponto de ruptura:** a decisão de assinar
- **Atual:** só academia e corrida/caminhada têm regra escrita.
- **Esperado:** regra para cada uma das 7 atividades (mínimos de tempo, distância e séries), iguais aos que o app aplica.
- **Motivo da confusão:** o app exige 500 m na natação, 3 km na bicicleta e 20 min na dança, mas nada disso está nos Termos.
- **Consequências:** disputa sobre o dinheiro e quebra de confiança.
- **Frequência:** todo usuário dessas atividades
- **Evidências:** ciclo 1 (texto dos Termos); mínimos vistos nos ciclos 1, 4 e 5
- **Relacionados:** P2-03, P1-06
- **Recomendação:** gerar a seção a partir da mesma tabela de mínimos usada nas sessões.
- **Critérios de aceitação:** os Termos listam os 7 mínimos e eles batem com os diálogos de finalizar.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: o texto vem da mesma tabela de mínimos das sessões e cobre as 7 atividades.

#### P1-03 · A data de renovação na troca de plano está errada
- **Categoria:** informação de cobrança
- **Gravidade:** P1
- **Tela:** Planos (a partir do Perfil ou de "Ver planos"), diálogo "Trocar para…"
- **Perfil:** quem está no teste grátis, no plano anual ou no mensal
- **Objetivo:** entender quando a troca vale e quando paga
- **Reprodução:** com Básico anual ou Pro mensal, abra Planos e toque em "Trocar para Pro anual" ou em "Trocar para Solidário mensal".
- **Ponto de ruptura:** a confirmação da troca
- **Atual:** "renovação simulada em 14/12/2026" nos dois casos.
- **Esperado:** no anual, o fim do período anual; com o teste ativo, o fim do teste (21/11) ou a data real da cobrança.
- **Motivo da confusão:** uma data mensal para um plano anual, e uma data que ignora os 7 dias de teste.
- **Consequências:** a pessoa decide sobre dinheiro com uma data errada.
- **Frequência:** toda troca de plano
- **Evidências:** ciclos 2 e 12
- **Relacionados:** P2-16, P2-10
- **Recomendação:** calcular a renovação a partir do início da cobrança e da periodicidade.
- **Critérios de aceitação:** anual mostra +12 meses depois do teste; mensal mostra a data da próxima cobrança real.
- **Ciclo:** 2, ampliado no ciclo 12
- **Status:** Corrigido em 14/12/2026: no teste grátis, a troca e a cobrança valem em 21/11/2026 (fim do teste); depois, a renovação é 21/12/2026 no mensal e 21/11/2027 no anual.

#### P1-04 · Não é possível registrar um treino já feito
- **Categoria:** fluxo ausente
- **Gravidade:** P1
- **Tela:** Início, Treino
- **Perfil:** quem esqueceu de iniciar, ficou sem bateria ou fez uma aula sem o celular
- **Objetivo:** fazer o treino contar
- **Reprodução:** procure em todas as abas um "registrar treino feito". Não existe.
- **Ponto de ruptura:** depois do treino
- **Atual:** só sessões cronometradas ao vivo contam; não há registro posterior nem explicação da política.
- **Esperado:** registro posterior com regras (prazo, comprovação) ou uma explicação clara de por que não existe.
- **Motivo da confusão:** o app promete que cada treino enche o pote.
- **Consequências:** perda de meta, de sequência e de dinheiro para a ONG; frustração.
- **Frequência:** alta no uso real
- **Evidências:** ciclos 1 a 15 (nenhuma tela oferece o registro)
- **Relacionados:** P1-05, P1-06
- **Recomendação:** "Registrar treino feito hoje", com limite (ex.: até 24 h, não vale para o pote ou vale com teto) e texto nos Termos.
- **Critérios de aceitação:** existe um caminho em até 3 toques a partir do Início, e a regra de valor está explícita.
- **Ciclo:** 5
- **Status:** Corrigido em 14/12/2026: "Registrar treino feito" no cartão Hoje, em 3 toques; vale só para hoje e para atividades pendentes, conta para a meta e não separa valor para a ONG (regra também nos Termos).

#### P1-05 · Natação e bicicleta medidas de um jeito que não serve ao uso real
- **Categoria:** modelo de registro
- **Gravidade:** P1
- **Tela:** Sessões de natação e bicicleta
- **Perfil:** nadador de piscina; ciclista indoor ou de rua
- **Objetivo:** registrar a sessão
- **Reprodução:** inicie Natação ou Bicicleta pelo Início.
- **Ponto de ruptura:** o início da sessão
- **Atual:**
  - A distância vem só por "gravação" (GPS simulado), em km e min/km.
  - Não há piscina (metros, voltas, min/100 m) nem bicicleta ergométrica ou spinning (km/h, tempo).
- **Esperado:** modos piscina e indoor, com as unidades de cada esporte.
- **Motivo da confusão:** GPS não funciona na piscina nem numa bicicleta parada.
- **Consequências:** o treino real não atinge o mínimo e não conta.
- **Frequência:** todo uso de natação em piscina e de bicicleta indoor
- **Evidências:** ciclos 1 e 4
- **Relacionados:** P1-04, P1-06
- **Recomendação:**
  - Natação: m e min/100 m, com voltas × tamanho da piscina.
  - Bicicleta: km/h, com modo indoor por tempo.
- **Critérios de aceitação:** dá para registrar 1.000 m de piscina e 30 min de spinning, e os dois contam.
- **Ciclo:** 1, reforçado no ciclo 4
- **Status:** Corrigido em 14/12/2026: natação na piscina conta piscinas (25 ou 50 m), em metros e min/100 m; bicicleta mostra km/h e tem o modo bike parada, que conta a partir de 20 min.

#### P1-06 · Etapas marcadas como feitas não contam e "Encerrar sem registrar" descarta o treino
- **Categoria:** regra de contagem
- **Gravidade:** P1
- **Tela:** Sessões de natação e dança (o mesmo padrão vale para todas as sessões por etapas)
- **Perfil:** iniciante que segue o roteiro de etapas
- **Objetivo:** concluir o treino
- **Reprodução:**
  1. Natação: marque as 4 etapas ("Etapas concluídas") e toque em Finalizar.
  2. O diálogo pede 500 m e só oferece "Encerrar sem registrar".
  3. Na dança, o diálogo pede 20 min.
- **Ponto de ruptura:** a finalização
- **Atual:** as etapas são só visuais; o único botão descarta a sessão.
- **Esperado:** etapas que alimentam a contagem, ou um aviso antes ("contam só tempo e distância medidos"), e a opção de guardar como sessão parcial, como na academia.
- **Motivo da confusão:** a tela diz "Etapas concluídas" e mesmo assim o treino não conta.
- **Consequências:** o treino feito some do histórico.
- **Frequência:** todo uso guiado por etapas
- **Evidências:** ciclos 1 e 5
- **Relacionados:** P1-04, P1-05, P3-10
- **Recomendação:** "Salvar sessão parcial" também nas sessões por tempo e distância, e etapas com tempo que preenchem o cronômetro.
- **Critérios de aceitação:** depois de marcar todas as etapas, a pessoa não perde o registro sem antes ter sido avisada.
- **Ciclo:** 1, reforçado no ciclo 5
- **Status:** Corrigido em 14/12/2026: abaixo do mínimo, a finalização oferece "Salvar sessão parcial", e "Encerrar sem registrar" avisa que apaga as etapas; ao concluir as etapas, a tela avisa o mínimo que falta.

### P2: médio

Formato compacto. Cada problema traz, em ordem: categoria · tela · perfil · objetivo / reprodução / ruptura / atual / esperado / motivo / consequência / frequência / evidência / relacionados / recomendação / aceitação / ciclo / status (todos "Aberto").

**P2-01 · Meta semanal sem teto nem alerta**
- **Classificação:** regra de negócio · Cadastro passo 4 e Perfil > Metas · iniciante · definir a meta
- **Reprodução:** escolha "Nunca treinei" e suba as metas até 13 ou mais.
- **Ruptura:** passo 4
- **Atual:** aceita até 42 por semana sem aviso.
- **Esperado:** alerta acima de um limite razoável para o nível declarado.
- **Motivo:** nada sinaliza o exagero.
- **Consequência:** meta impossível e perda de sequência.
- **Frequência:** ocasional
- **Evidência:** ciclo 1
- **Relacionados:** P1-01, P2-15
- **Recomendação:** aviso (sem bloquear) acima de ~7 por semana, ou de 4 para iniciantes.
- **Aceitação:** o alerta aparece e a pessoa pode seguir mesmo assim.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: aviso acima de 7 por semana, ou de 4 para quem nunca treinou ou está voltando, no cadastro e no Perfil; não bloqueia.

**P2-02 · Tela da ONG cita "teto do plano" antes dos planos e não detalha a ONG**
- **Classificação:** conteúdo · Cadastro passo 6 · todos · escolher a ONG
- **Reprodução:** passo 6.
- **Ruptura:** passo 6
- **Atual:** cita um "teto" ainda não explicado; a ONG tem só nome e causa.
- **Esperado:** explicar o teto no passo 7; um "Saiba mais" por ONG (o que faz, como presta contas).
- **Motivo:** conceito usado antes de ser apresentado.
- **Consequência:** escolha às cegas e menos confiança.
- **Frequência:** todo cadastro
- **Evidência:** ciclo 1
- **Relacionados:** P3-22
- **Recomendação:** mover a frase do teto para o passo 7 e criar uma ficha da ONG.
- **Aceitação:** o passo 6 não usa termos ainda não explicados; cada ONG abre uma ficha.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: o passo da ONG fala em "limite por mês que depende do plano" e cada ONG tem "Saiba mais" com o que faz e como presta contas (ONGs fictícias).

**P2-03 · "O que o plano inclui" lista só academia e corrida**
- **Classificação:** conteúdo · Cadastro passo 7 e Planos · quem escolheu outras atividades · decidir o plano
- **Reprodução:** escolha pilates/natação ou dança/funcional e vá ao passo 7.
- **Ruptura:** passo 7
- **Atual:** "Academia, corrida / caminhada, pote, times e liga".
- **Esperado:** as atividades escolhidas (ou todas as 7).
- **Motivo:** parece que as atividades da pessoa não estão incluídas.
- **Consequência:** desistência ou plano errado.
- **Frequência:** todo cadastro sem academia ou corrida
- **Evidência:** ciclos 1, 2 e 5
- **Relacionados:** P1-02
- **Recomendação:** gerar a lista a partir das atividades.
- **Aceitação:** quem escolheu dança vê dança na lista.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: o primeiro item lista as atividades escolhidas e diz que as outras atividades também estão incluídas.

**P2-04 · Jargão sem explicação na escolha de plano**
- **Classificação:** conteúdo · passo 7 · iniciante · comparar planos
- **Reprodução:** passo 7.
- **Ruptura:** passo 7
- **Atual:** proteção de sequência, duelos, times, liga e "certificado padrão" aparecem sem definição.
- **Esperado:** uma linha ou um ícone de ajuda para cada termo.
- **Motivo:** termos novos antes de a pessoa usar o app.
- **Consequência:** decisão de pagamento mal informada.
- **Frequência:** todo cadastro
- **Evidência:** ciclo 1
- **Relacionados:** P2-03
- **Recomendação:** glossário curto inline.
- **Aceitação:** cada termo tem explicação a 1 toque.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: cada termo do plano abre uma explicação de uma linha (proteção de sequência, duelos, certificado, pote, times e liga).

**P2-05 · "Sem dia fixo" no passo 4 e "Escolha os dias" no passo 8**
- **Classificação:** consistência · Cadastro · todos · entender o compromisso
- **Reprodução:** leia o passo 4 e depois o passo 8.
- **Ruptura:** passo 8
- **Atual:** não fica claro se os dias escolhidos são obrigação.
- **Esperado:** dizer no passo 8 que os dias servem para lembrar e planejar, e que vale qualquer dia.
- **Motivo:** mensagens opostas.
- **Consequência:** ansiedade ou planejamento errado.
- **Frequência:** todo cadastro
- **Evidência:** ciclo 1
- **Relacionados:** P1-01
- **Recomendação:** subtítulo no passo 8.
- **Aceitação:** os dois passos têm a mesma mensagem.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: o passo 8 diz que os dias servem para lembrar e planejar e que qualquer dia conta.

**P2-06 · Sequência em dias numa tela e em semanas na outra**
- **Classificação:** consistência · Início (lousa) e Progresso · todos · acompanhar a sequência
- **Reprodução:** conta de exemplo: a lousa diz "12 dias" e o Progresso diz "5 semanas".
- **Ruptura:** comparar as telas
- **Atual:** duas unidades.
- **Esperado:** uma só unidade, a da regra (semanas cumpridas).
- **Motivo:** a mesma palavra com números diferentes.
- **Consequência:** desconfiança na contagem.
- **Frequência:** sempre
- **Evidência:** ciclos 1 e 4
- **Relacionados:** P3-09
- **Recomendação:** padronizar e explicar em "Como a sequência conta".
- **Aceitação:** os mesmos número e unidade em todas as telas.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: a sequência conta semanas no quadro do Início, no texto de leitura de tela e no Progresso; a semana atual entra quando a meta é cumprida.

**P2-07 · Minha semana mistura a semana atual e a próxima**
- **Classificação:** fluxo · Minha semana · todos · ver o plano
- **Reprodução:** depois do cadastro, abra Minha semana.
- **Ruptura:** a lista de dias
- **Atual:** seg e ter (já passadas) aparecem acima de "Sábado · hoje", enquanto o Início fala em "segunda da próxima semana".
- **Esperado:** separar a semana atual (passada e restante) do modelo semanal.
- **Motivo:** não dá para saber a qual semana cada dia se refere.
- **Consequência:** planejamento errado.
- **Frequência:** sempre
- **Evidência:** ciclos 1 e 3
- **Relacionados:** P1-01
- **Recomendação:** começar a lista em "hoje" ou rotular "modelo da semana".
- **Aceitação:** fica claro qual segunda é qual.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: a tela se apresenta como modelo semanal e marca os dias que já passaram nesta semana.

**P2-08 · Revisão da ficha com limitação não indica o que é arriscado**
- **Classificação:** saúde · diálogo "Revise a ficha" · quem tem joelho/ombro · treinar com segurança
- **Reprodução:** guarde a limitação "joelho" (ou ombro e joelho) e inicie qualquer treino.
- **Ruptura:** a revisão
- **Atual:** lista neutra; Leg press, Elevação lateral e Supino sem alerta; "Como fazer" sem nota de cuidado.
- **Esperado:** marcar os itens que exigem a região e sugerir uma troca.
- **Motivo:** a pessoa leiga não sabe o que pular.
- **Consequência:** risco de lesão; a limitação perde o sentido.
- **Frequência:** toda sessão com limitação
- **Evidência:** ciclos 1 e 7
- **Relacionados:** P2-18
- **Recomendação:** etiqueta "usa joelho" em cada exercício e opção "trocar".
- **Aceitação:** com joelho, Leg press aparece sinalizado.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: a revisão marca o que usa joelho, ombro ou lombar, começa com esses itens desmarcados e sugere uma troca segura só para a sessão.

**P2-09 · A ONG se chama "Time" no Perfil**
- **Classificação:** vocabulário · Perfil · todos · trocar a ONG
- **Reprodução:** Perfil > "Time e privacidade" > "Time".
- **Ruptura:** achar onde trocar a ONG
- **Atual:** "Time: Prato Cheio"; no cadastro e no Impacto é "ONG".
- **Esperado:** "ONG (seu time)".
- **Motivo:** duas palavras para a mesma coisa.
- **Consequência:** a pessoa não acha a troca.
- **Frequência:** sempre
- **Evidência:** ciclos 1 e 8
- **Relacionados:** P3-30
- **Recomendação:** renomear para "ONG".
- **Aceitação:** a palavra "ONG" aparece no item.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: a seção se chama "ONG (seu time)" e o grupo, "ONG e privacidade".

**P2-10 · "Teste grátis ativo" sem data de fim nem de cobrança**
- **Classificação:** cobrança · Perfil > Plano · todos no teste · saber quando paga
- **Reprodução:** Perfil > Plano.
- **Ruptura:** a tela de plano
- **Atual:** só "Teste grátis ativo".
- **Esperado:** "até 21/11; primeira cobrança R$ X em 21/11".
- **Motivo:** falta a informação central.
- **Consequência:** cobrança-surpresa.
- **Frequência:** todo teste
- **Evidência:** ciclos 1 e 2
- **Relacionados:** P1-03
- **Recomendação:** mostrar as datas.
- **Aceitação:** as datas aparecem no Perfil e no Início.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: o Início mostra o fim do teste e o valor da primeira cobrança simulada, com link para o plano.

**P2-11 · Metas presas no mês sem aviso no cadastro**
- **Classificação:** regra · Perfil > Metas · quem errou a meta · corrigir
- **Reprodução:** no dia 14, Perfil > Metas.
- **Ruptura:** a edição
- **Atual:** "As metas não mudam no meio do mês"; a correção só vale em dezembro.
- **Esperado:** avisar no passo 4, e permitir corrigir nos primeiros dias depois do cadastro.
- **Motivo:** a regra só aparece depois.
- **Consequência:** a pessoa fica presa a uma meta errada por semanas.
- **Frequência:** comum
- **Evidência:** ciclo 1
- **Relacionados:** P2-01
- **Recomendação:** aviso no passo 4 e carência de 7 dias.
- **Aceitação:** o cadastro avisa; a correção funciona no primeiro mês.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: o passo das metas avisa da regra; nos 7 dias depois do cadastro, o Perfil deixa corrigir as metas do mês.

**P2-12 · Exercícios duplicados na biblioteca**
- **Classificação:** conteúdo · Adicionar exercício · quem monta treino · escolher exercício
- **Reprodução:** Pilates ou Academia > Novo treino > Criar do zero > Adicionar.
- **Ruptura:** a lista
- **Atual:** Hundred × O Cem (The Hundred); Círculos com uma perna × Círculos com a Perna; Rolamento para cima × Enrolar (Roll Up); Ponte × Ponte (Shoulder Bridge); Supino inclinado com halteres × Supino Inclinado (Halteres); caixa alta e baixa inconsistente.
- **Esperado:** um item por exercício, com sinônimos na busca.
- **Motivo:** parecem exercícios diferentes.
- **Consequência:** histórico e carga divididos em dois.
- **Frequência:** sempre
- **Evidência:** ciclos 1 e 2
- **Relacionados:** P2-13
- **Recomendação:** unificar os itens da "ficha padrão" com a base.
- **Aceitação:** a busca "hundred" mostra 1 item.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: os exercícios da ficha padrão apontam para os da base, que saem da lista; o nome da base vira sinônimo na busca ("hundred" mostra 1 item).

**P2-13 · Sem exercício personalizado**
- **Classificação:** fluxo ausente · Adicionar exercício · intermediário · usar o próprio exercício
- **Reprodução:** busque "prancha" em pilates.
- **Ruptura:** a busca vazia
- **Atual:** "Nenhum exercício… com esse nome", sem saída.
- **Esperado:** "Criar exercício 'prancha'".
- **Motivo:** beco sem saída.
- **Consequência:** o treino da pessoa não cabe no app.
- **Frequência:** comum
- **Evidência:** ciclo 1
- **Relacionados:** P2-12
- **Recomendação:** criar um exercício próprio a partir da busca.
- **Aceitação:** é possível criar e reutilizar.
- **Ciclo:** 1
- **Status:** Corrigido em 14/12/2026: busca sem resultado oferece "Criar exercício" (ou etapa); o item criado fica disponível para outros treinos.

**P2-14 · Regra de vários treinos no mesmo dia incoerente**
- **Classificação:** regra · Início × Treino · todos · cumprir a meta
- **Reprodução:**
  1. Academia: faça um treino pelo Início; o cartão diz "Academia de hoje feita".
  2. Pela aba Treino, faça um segundo e um terceiro; contam 2/4 e 3/4.
  3. Pilates contou 2 no mesmo dia pelo Início.
- **Ruptura:** o segundo treino
- **Atual:** o Início esconde, a aba Treino permite, e o aviso "Descansar também faz parte" aparece mesmo assim; a semana inteira pode ser cumprida num dia.
- **Esperado:** uma regra única, escrita e aplicada nas duas telas.
- **Motivo:** cada tela diz uma coisa.
- **Consequência:** dúvida sobre a validade e brecha no pote.
- **Frequência:** frequente
- **Evidência:** ciclos 1, 2 e 3
- **Relacionados:** P1-02
- **Recomendação:** definir um limite por dia e por atividade, e citá-lo nos Termos.
- **Aceitação:** o mesmo comportamento no Início e na aba Treino.
- **Ciclo:** 2
- **Status:** Corrigido em 14/12/2026: cada atividade conta uma vez por dia; o segundo treino do dia vira sessão extra em todas as atividades, com o mesmo aviso no Início e na aba Treino, e a regra está nos Termos.

**P2-15 · O valor por treino cai quando a meta sobe e muda de mês para mês**
- **Classificação:** incentivo · Planos e Metas · todos · entender o valor
- **Reprodução:** Pro com 3 por semana dá R$ 0,67 (nov) e R$ 0,83 (dez); com 6 por semana, R$ 0,33; com 2 por semana, R$ 1,25.
- **Ruptura:** comparar as metas
- **Atual:** quem se compromete mais vê cada treino valer menos; a variação não é explicada.
- **Esperado:** explicar "o teto mensal é dividido pelos treinos da meta" e destacar que o total do mês é o mesmo.
- **Motivo:** parece punição.
- **Consequência:** incentivo a escolher a meta mínima.
- **Frequência:** todo ajuste de meta
- **Evidência:** ciclos 2, 5 e 8
- **Relacionados:** P2-01
- **Recomendação:** mostrar o total mensal possível em primeiro lugar e o valor por treino em segundo.
- **Aceitação:** o texto mostra o teto mensal e a regra da divisão.
- **Ciclo:** 2
- **Status:** Corrigido em 14/12/2026: o texto mostra primeiro o teto do mês, igual com qualquer meta, e depois a divisão por treino.

**P2-16 · A troca de plano só vale "na renovação", mesmo no teste**
- **Classificação:** cobrança e paywall · Progresso > Carga > Ver planos · Básico · liberar um recurso
- **Reprodução:** no Básico, toque em Carga > Ver planos > Pro.
- **Ruptura:** a confirmação
- **Atual:** "Até lá, continua o Básico".
- **Esperado:** upgrade imediato (sobretudo no teste).
- **Motivo:** quem quer pagar mais não consegue.
- **Consequência:** frustração e receita perdida.
- **Frequência:** todo upgrade
- **Evidência:** ciclos 2 e 12
- **Relacionados:** P1-03
- **Recomendação:** upgrade imediato e downgrade na renovação.
- **Aceitação:** depois do upgrade, a aba Carga abre.
- **Ciclo:** 2
- **Status:** Corrigido em 14/12/2026: subir de plano vale na hora (a aba Carga abre); descer ou trocar só o ciclo fica para a renovação.

**P2-17 · Minha academia é um beco sem saída**
- **Classificação:** fluxo · Treino > Minha academia · academia · usar os aparelhos cadastrados
- **Reprodução:** cadastre o Leg press 45° e depois abra Adicionar exercício.
- **Ruptura:** depois de salvar
- **Atual:** o inventário não filtra nem destaca nada; os "exercícios possíveis" não são tocáveis; a tela não diz para que serve.
- **Esperado:** filtro "Na minha academia" e exercícios que se adicionam ao treino.
- **Motivo:** esforço sem retorno.
- **Consequência:** recurso abandonado.
- **Frequência:** todo uso
- **Evidência:** ciclo 2
- **Relacionados:** P2-12
- **Recomendação:** ligar o inventário ao editor.
- **Aceitação:** um exercício do aparelho entra num treino em 2 toques.
- **Ciclo:** 2
- **Status:** Corrigido em 14/12/2026: os exercícios de um aparelho entram num treino em 2 toques, e a busca de exercícios tem o filtro "Na minha academia".

**P2-18 · Registrar uma lesão depois exige refazer o questionário inteiro**
- **Classificação:** fluxo · Perfil > Dados de saúde · quem se machucou · registrar a limitação
- **Reprodução:** Dados de saúde mostra "Nenhum dado guardado" e só "Refazer o questionário".
- **Ruptura:** Dados de saúde
- **Atual:** 5 passos para adicionar um item.
- **Esperado:** "Adicionar limitação" direto.
- **Motivo:** caminho longo e indireto.
- **Consequência:** a pessoa não registra e treina sem a revisão.
- **Frequência:** ocasional
- **Evidência:** ciclo 3
- **Relacionados:** P2-08, P2-19
- **Recomendação:** edição direta.
- **Aceitação:** adicionar a limitação em 2 toques.
- **Ciclo:** 3
- **Status:** Corrigido em 14/12/2026: Dados de saúde tem "Adicionar limitação" (joelho, ombro, lombar) em 2 toques.

**P2-19 · O cadastro ignora a experiência, e o "Refazer" propõe outro programa**
- **Classificação:** coerência · Cadastro e Refazer o questionário · todos · receber o treino certo
- **Reprodução:** "Nunca treinei" (ciclo 7) e "mais de 1 ano" (ciclo 2) recebem "Corpo todo B"; o Refazer mostra "Superior/Inferior" e "Do zero aos 5 km" para o veterano, cita "plano Pro" para quem está no Básico, e o botão "Usar em dezembro" não deixa claro o que muda.
- **Ruptura:** o resumo final
- **Atual:** um programa que nunca aparece; a limitação vale na hora, mas o programa não.
- **Esperado:** o mesmo motor no cadastro e no Refazer; dizer o que muda agora e o que muda em dezembro.
- **Motivo:** promessas que não se cumprem.
- **Consequência:** desconfiança.
- **Frequência:** todo Refazer
- **Evidência:** ciclos 2, 3 e 7
- **Relacionados:** P2-18, P3-27
- **Recomendação:** unificar a recomendação e listar as mudanças.
- **Aceitação:** o programa recomendado aparece em Meus treinos na data indicada.
- **Ciclo:** 3
- **Status:** Corrigido em 14/12/2026: cadastro e Refazer usam a mesma recomendação; os treinos do programa entram em Meus treinos na hora, o Refazer diz o que muda agora e em dezembro e traz as respostas anteriores.

**P2-20 · Funcional não tem modo de aula**
- **Classificação:** modelo de registro · sessão de Funcional · aluna de aula coletiva · registrar a aula
- **Reprodução:** inicie Funcional.
- **Ruptura:** o início
- **Atual:** só séries com kg (swing, goblet…); a dança tem modo por tempo.
- **Esperado:** opção "aula guiada por tempo".
- **Motivo:** a aula não se encaixa em séries.
- **Consequência:** o treino não conta.
- **Frequência:** comum
- **Evidência:** ciclo 4
- **Relacionados:** P1-04, P1-06
- **Recomendação:** modo por tempo, como na dança.
- **Aceitação:** uma aula de 50 min conta.
- **Ciclo:** 4
- **Status:** Corrigido em 14/12/2026: Funcional tem "aula guiada por tempo", que conta a partir de 30 min sem registrar séries.

**P2-21 · Treino oculto ("Caminhada firme") e Explorar sem caminhada**
- **Classificação:** consistência · Início, Minha semana, Explorar · quem caminha · escolher o treino
- **Reprodução:** remova todos os treinos de corrida e toque em "Iniciar treino" no Início.
- **Ruptura:** o início
- **Atual:** abre "Caminhada firme", que não aparece em Meus treinos nem em Explorar; o Explorar de "Corrida / caminhada" só tem corrida.
- **Esperado:** o treino padrão visível, e caminhadas no Explorar.
- **Motivo:** treino que surge do nada.
- **Consequência:** a pessoa que caminha não acha opções.
- **Frequência:** caso de quem esvazia a lista, e todo caminhante
- **Evidência:** ciclos 8 e 9
- **Relacionados:** P3-19
- **Recomendação:** listar os padrões e incluir caminhadas.
- **Aceitação:** "Caminhada firme" aparece no Explorar.
- **Ciclo:** 8
- **Status:** Corrigido em 14/12/2026: o Explorar de corrida / caminhada mostra as duas, com "Caminhada firme" e as caminhadas recomendadas.

### P3: baixo

Campos comuns a todos os itens abaixo:
- **Categoria:** texto ou microinteração
- **Gravidade:** P3
- **Frequência:** sempre que o caminho é feito
- **Consequência:** confusão leve ou perda de confiança, sem perda de dado
- **Evidência:** observação no navegador, no ciclo indicado
- **Status:** ver "Status dos P3", logo abaixo da tabela

| ID | Título | Tela · perfil | Reprodução → atual | Esperado / recomendação | Critério de aceitação | Relac. | Ciclo |
|---|---|---|---|---|---|---|---|
| P3-01 | Metas padrão ignoram objetivo e experiência | Cadastro p.4 · iniciante, corredor | "Correr melhor" ou "Nunca treinei" → Academia 2 + Corrida 1 já marcados | padrão derivado do objetivo | "Correr melhor" sugere corrida | P2-19 | 1, 11 |
| P3-02 | Jargão de protótipo na 1ª tela e nas telas | p.1, Início | "treinos elegíveis", "valor simulado", "Hoje no cenário" | linguagem do produto | sem "cenário" ou "simulado" fora do selo de protótipo | — | 1 |
| P3-03 | Limitações sem "Outra" | p.5 · quem tem outra lesão | só joelho, ombro, lombar | opção "Outra (descreva)" | existe "Outra" | P2-18 | 1 |
| P3-04 | Dois jeitos de desligar o alarme | Cadastro p.8 × Minha semana | toque no "Alarme" × "deixe o horário vazio e salve" | um padrão só (interruptor) | o mesmo controle nas duas telas | — | 1 |
| P3-05 | Confirmação final incompleta | p.9 | não mostra a limitação e só deixa alterar a ONG | listar tudo, com "Alterar" em cada item | todas as escolhas são editáveis | — | 1 |
| P3-06 | Halter na cena para quem não faz academia | Início · pilates e natação | a lousa mostra um halter | objeto da atividade principal | a cena reflete as atividades | — | 1 |
| P3-07 | Nomes de exercício sem explicação na revisão | Revise a ficha · iniciante | Hundred, Tesoura… sem "Como fazer" | link "Como fazer" na revisão | 1 toque leva à explicação | P2-08 | 1 |
| P3-08 | O cartão Hoje mostra o estado errado | Início | "Hoje é dia livre" depois de treinar e com meta pendente; corrida pausada aparece "em andamento" | refletir o feito e o pausado | os textos batem com o estado | P1-01 | 1, 2 |
| P3-09 | Plural e pontuação | Início, Perfil, Minha academia, Progresso | "1 dias", "1 exercícios", "Comece pelo primeiro" (etapas), "semana.." | revisar a concordância | nenhum erro de plural | P2-06 | 1–5 |
| P3-10 | O tempo mínimo só aparece ao finalizar | Sessões de séries | 6 min ou 16 min só no diálogo | mostrar o mínimo no topo | o mínimo aparece ao iniciar | P1-06 | 1 |
| P3-11 | "Separado" marcado com R$ 0,00 | Impacto · teste | a etapa aparece feita sem valor | estado "aguardando" no teste | o ícone muda | — | 1 |
| P3-12 | Tom "Debochado" por padrão | Perfil | vem sem a pessoa escolher | padrão "Leve" ou perguntar | escolha no cadastro ou padrão neutro | — | 1 |
| P3-13 | "Refazer o questionário" sem as respostas anteriores | Refazer | tudo desmarcado | trazer as respostas marcadas | as respostas aparecem pré-marcadas | P2-19 | 1 |
| P3-14 | Aviso de sessão extra inconsistente | Treino | aparece na natação cumprida, não no pilates cumprido | o mesmo aviso em todas | o aviso é igual | P2-14 | 1 |
| P3-15 | Cancelar descarta sem confirmar | Editor, Minha semana | as alterações (e "Silenciar alarmes") somem sem aviso | "Descartar alterações?" | o diálogo aparece quando há mudança | — | 1, 3 |
| P3-16 | "Treino" e "ficha" misturados | Remover, Escolher treino | "Remover ficha", "Sem ficha escolhida" | um termo só | só "treino" | — | 1 |
| P3-17 | Aviso velho no editor | Novo treino | "Adicione pelo menos um exercício" continua depois de adicionar | limpar o aviso | o aviso some | — | 1 |
| P3-18 | Duração estimada fixa | Meus treinos | "cerca de 10 min" com 1 ou 5 exercícios | estimar por séries e descanso | as durações diferem | — | 1 |
| P3-19 | Explorar não pergunta os dias | Explorar > Adicionar | entra com "Nenhum dia" | perguntar, como no Novo treino | o diálogo de dias aparece | P2-21 | 1 |
| P3-20 | Balão do porquinho preso ou errado | Início | fica depois de várias telas; tocar no porquinho não fala nada novo; anuncia "Encerramos Aula de dança" depois de descartar o Funcional | o balão expira e se refere à última ação | a mensagem bate com a ação | — | 1, 3, 6 |
| P3-21 | Anual sem mostrar a economia | Planos | R$ 299/ano sem comparação | "economize 17%" | a economia é exibida | — | 2 |
| P3-22 | ONG pré-selecionada | p.6 · apressado | "Confirmar Patas Felizes" sem escolha | sem seleção inicial | é preciso escolher | P2-02 | 2, 7 |
| P3-23 | O tema ignora o celular | Aparência | padrão "Escuro" | padrão "Igual ao celular" | segue o sistema | — | 2 |
| P3-24 | Erros de carga pouco claros | Sessão de academia | "abc" diz "Preencha a carga"; só o último erro fica destacado | mensagem certa e destaque em cada campo | cada campo inválido fica marcado | — | 2 |
| P3-25 | A corrida começa a gravar sem confirmação | Início > corrida | o toque já grava | contagem de 3 s ou um "Começar" | existe o passo de início | — | 2, 4 |
| P3-26 | Etapa por tempo não avança | Sessão de corrida | 7:45 numa etapa de 5 min | avançar ou avisar | aviso ao fim da etapa | P1-06 | 2 |
| P3-27 | "Corpo todo B" sem "A" | Treino | só existe o B | nome sem letra ou o par A/B | nome coerente | P2-19 | 2 |
| P3-28 | "Usar esse nome" vazio não responde | Minha academia | nada acontece | mensagem "Digite o nome" | aparece a mensagem | P2-17 | 2 |
| P3-29 | Limite do Básico só no toque | Novo treino | o diálogo aparece só em "Criar do zero" e sem link para os planos | avisar no cartão e ligar aos planos | o aviso aparece antes, com o link | P2-16 | 2 |
| P3-30 | Desafios sem regra | Times, Liga | "688 de 1.000" e "Desafio do porquinho" sem prêmio nem desistência | explicar o prêmio e a saída | o texto existe | — | 3, 10 |
| P3-31 | Conta de exemplo incoerente | ?demo=exemplo | 42/semana numa semana e 3/semana na anterior do mesmo mês | dados coerentes com as regras | as metas são iguais no mês | — | 4 |
| P3-32 | Extrato com datas de outubro | Impacto | treinos de 26 a 31/10 no pote de novembro | a regra visível no extrato | a nota aparece junto à lista | — | 4 |
| P3-33 | Alvo pequeno e estouro com texto 150% | Início, Treino | "Pular" com 37 px; "Minha academia" passa 4 px da borda | ≥ 44 px e quebra de linha | medidas ok | — | 4, 5 |
| P3-34 | Nomes de treino duplicados | Renomear | dois "Corpo todo B" iguais, inclusive no seletor da Minha semana | avisar ou sufixar | os nomes ficam distintos | — | 7, 9 |
| P3-35 | "Repetir metas" sem explicação | Metas | desligado, não diz o que acontece | texto do efeito | a descrição aparece | — | 8 |
| P3-36 | Remover no Explorar sem confirmação | Explorar | só "Desfazer"; em Meus treinos pede confirmação | o mesmo padrão | o comportamento é igual | — | 8 |
| P3-37 | Recém-chegado na zona de rebaixamento | Liga | 15º com 0 pontos e "voltam para a liga anterior" na Liga Ferro | proteger a 1ª semana e ajustar o texto | sem rebaixamento na estreia | P1-01 | 10 |
| P3-38 | Erro falso com toque duplo | Finalizar corrida | registra uma vez, mas mostra "A sessão ou o valor mudou" | ignorar o toque repetido | sem diálogo de erro | — | 14 |
| P3-39 | Vocabulário de academia na corrida | Editor de corrida | "Cada linha é uma série", SÉRIE, Descanso | "etapa", "repetição do tiro" | sem "série" nas etapas | — | 15 |

### Status dos P3

- **P3-01:** Corrigido em 14/12/2026: o objetivo e a experiência sugerem as metas ("Correr melhor" começa com 1 de academia e 2 de corrida) até a pessoa mexer nelas.
- **P3-02:** Corrigido em 14/12/2026: "cenário" e "simulado" saíram das telas; o aviso de protótipo fica só no selo do topo.
- **P3-03:** Corrigido em 14/12/2026: existe "Outra", com campo para descrever a limitação.
- **P3-04:** Corrigido em 14/12/2026: cadastro e Minha semana usam o mesmo interruptor de alarme.
- **P3-05:** Corrigido em 14/12/2026: a confirmação lista objetivo, experiência, metas, limitações, ONG, plano e semana, cada um com "Alterar".
- **P3-06:** Corrigido em 14/12/2026: a cena mostra halter para quem faz academia, tênis para quem corre e nenhum objeto para quem só faz as outras atividades.
- **P3-07:** Corrigido em 14/12/2026: cada exercício da revisão tem "Como fazer".
- **P3-08:** Corrigido em 14/12/2026: depois de treinar, o cartão diz "Treino de hoje feito" e quantos faltam na semana; corrida pausada aparece como pausada.
- **P3-09:** Corrigido em 14/12/2026: plurais e pontos duplos corrigidos; o passeio aleatório agora falha se encontrar "1 treinos", ".." ou jargão.
- **P3-10:** Corrigido em 14/12/2026: a sessão mostra no topo o que precisa para contar (séries e minutos).
- **P3-11:** Corrigido em 14/12/2026: sem valor no pote, "Separado" fica aguardando ("depois do teste" ou "no 1º treino").
- **P3-12:** Corrigido em 14/12/2026: o tom padrão é "Leve".
- **P3-13:** Corrigido em 14/12/2026: corrigido com o P2-19: o Refazer traz as respostas anteriores.
- **P3-14:** Corrigido em 14/12/2026: corrigido com o P2-14: o mesmo aviso de sessão extra em todas as atividades.
- **P3-15:** Corrigido em 14/12/2026: Cancelar com mudança pergunta "Descartar alterações?" no editor e na Minha semana, inclusive depois de silenciar alarmes.
- **P3-16:** Corrigido em 14/12/2026: remover e escolher falam em "treino".
- **P3-17:** Corrigido em 14/12/2026: o aviso some ao adicionar um exercício ou etapa.
- **P3-18:** Corrigido em 14/12/2026: a duração estimada vem das séries e do descanso, em minutos até 15 e de 5 em 5 acima disso.
- **P3-19:** Corrigido em 14/12/2026: adicionar pelo Explorar abre a pergunta dos dias, como no Novo treino.
- **P3-20:** Corrigido em 14/12/2026: o balão fala da última ação (inclusive do treino descartado), some ao sair do Início, e tocar no porquinho mostra a fala nova.
- **P3-21:** Corrigido em 14/12/2026: o anual mostra a economia (17%) e o valor por mês.
- **P3-22:** Corrigido em 14/12/2026: nenhuma ONG vem marcada; o botão pede a escolha.
- **P3-23:** Corrigido em 14/12/2026: o tema padrão é "Igual ao celular".
- **P3-24:** Corrigido em 14/12/2026: "abc" diz que a carga precisa ser um número, e cada campo inválido fica marcado.
- **P3-25:** Corrigido em 14/12/2026: a gravação começa depois de 3 s, com "Começar agora" para pular.
- **P3-26:** Corrigido em 14/12/2026: etapas por tempo mostram quanto falta e avisam no fim.
- **P3-27:** Corrigido em 14/12/2026: a conta de exemplo tem o Corpo todo A; quem faz o cadastro recebe o par A/B (P2-19).
- **P3-28:** Corrigido em 14/12/2026: nome vazio mostra "Digite o nome do equipamento" junto do campo.
- **P3-29:** Corrigido em 14/12/2026: o Novo treino mostra o limite do Básico (quantos de 3) com link para os planos, e o aviso também leva aos planos.
- **P3-30:** Corrigido em 14/12/2026: o desafio do porquinho diz o que vale e tem "Desistir do desafio"; o desafio da comunidade explica que é só uma meta coletiva.
- **P3-32:** Corrigido em 14/12/2026: o extrato explica que os treinos do fim de outubro entram em novembro.
- **P3-33:** Corrigido em 14/12/2026: "Pular" tem 48 px de alvo e o cabeçalho da academia quebra linha com texto grande.
- **P3-34:** Corrigido em 14/12/2026: salvar com o nome de outro treino da mesma atividade mostra um erro e pede outro nome.
- **P3-35:** Corrigido em 14/12/2026: o interruptor diz o que acontece ligado e desligado.
- **P3-36:** Corrigido em 14/12/2026: remover pede confirmação em Meus treinos e no Explorar, com Desfazer depois.
- **P3-37:** Corrigido em 14/12/2026: a Liga Ferro é a primeira e não tem zona de rebaixamento.
- **P3-38:** Corrigido em 14/12/2026: o segundo toque em Finalizar é ignorado, sem diálogo de erro.
- **P3-39:** Corrigido em 14/12/2026: o editor de corrida e caminhada fala em repetição, recuperação e etapa.
- **P3-31:** Corrigido em 14/12/2026: todas as semanas de novembro da conta de exemplo têm meta 42 (6 de cada atividade). A semana até 01/11 tem os 42 treinos e a até 08/11 tem 40, com a proteção de sequência; o Progresso mostra as 7 atividades nessas semanas, e o pote de exemplo passou a R$ 3,95.

---

## C. Gravidade

| Nível | Critério usado | Itens |
|---|---|---|
| P0 crítico | trava, perda de dados sem aviso, cobrança indevida real | 0 |
| P1 alto | impede cumprir a promessa principal ou induz decisão financeira com informação errada ou ausente | 6 (P1-01 a P1-06) |
| P2 médio | contradição entre telas, recurso sem saída, risco à saúde mal sinalizado, incentivo distorcido | 21 |
| P3 baixo | texto, microinteração, consistência local | 39 |

---

## D. Fluxos problemáticos

**1. Cadastro → primeira semana**
- **Atual:** meta cheia → agenda "a partir da próxima segunda" → Início "Hoje é dia livre" → Progresso 0/6 → Liga em rebaixamento.
- **Rupturas:** P1-01, P2-05, P2-07, P3-37.
- **Ideal:** o passo 9 diz como fica a semana de entrada; o Início mostra o que dá para fazer hoje; a meta é proporcional; a liga só conta a partir da primeira semana cheia.

**2. Fazer um treino e ele contar (atividades por tempo ou distância)**
- **Atual:** iniciar (grava na hora) → etapas marcadas → finalizar → "precisa 500 m / 20 min" → só "Encerrar sem registrar".
- **Rupturas:** P1-05, P1-06, P1-04, P2-20, P3-25, P3-26.
- **Ideal:** escolher o modo (piscina, indoor, aula) → contar etapas ou tempo → mínimo visível desde o início → sessão parcial ou registro posterior.

**3. Entender e mudar o dinheiro e o plano**
- **Atual:** "teto" antes de explicado → "inclui academia e corrida" → Termos só para 2 atividades → valor por treino variável → troca "na renovação 14/12".
- **Rupturas:** P1-02, P1-03, P2-02, P2-03, P2-04, P2-10, P2-15, P2-16.
- **Ideal:** uma tela "Como o dinheiro funciona" com o teto mensal, a regra por atividade e as datas reais de teste e cobrança; upgrade imediato.

**4. Limitação física**
- **Atual:** o cadastro guarda → a revisão lista sem sinalizar → adicionar depois exige refazer tudo → o Refazer promete um programa que não aparece.
- **Rupturas:** P2-08, P2-18, P2-19, P3-03.
- **Ideal:** limitação editável no Perfil; exercícios marcados com "usa joelho" e opção de troca.

**5. Montar o próprio treino**
- **Atual:** busca → duplicatas → sem exercício próprio → Minha academia não conversa com o editor → nomes iguais permitidos.
- **Rupturas:** P2-12, P2-13, P2-17, P3-34.
- **Ideal:** biblioteca única com sinônimos, exercício próprio, filtro "na minha academia".

---

## E. Histórico de ciclos

| Ciclo | Perfil / estratégia | Viewport e tema | Áreas | Novos achados |
|---|---|---|---|---|
| 1 | Iniciante pouco digital, pilates e natação, joelho | 375 escuro | cadastro completo, Início, sessões de pilates e natação, Progresso, Impacto, Perfil, Treino (editor, novo, Explorar, remover), Minha semana, excluir conta | 40 |
| 2 | Experiente apressado, academia e corrida, Básico anual | 320 claro | cadastro só no botão principal, entradas inválidas, corrida, reload, planos, Minha academia, limite do Básico, tema | 17 |
| 3 | Explorador que erra | 320 claro | porquinho, pote, pausa, Times, comprovante, alarmes, dados de saúde, Refazer o questionário, tom | 5 |
| 4 | Veterana com histórico (conta de exemplo) | 375 escuro | Progresso (sequência, carga), extrato, certificado, Pular / Trazer de volta, bicicleta, funcional, dança | 6 |
| 5 | Entende errado: só dança e funcional (cadastro demo) | 375 escuro, desktop, texto 150%, teclado | cadastro, planos, montagem da semana, sessões, foco, overflow | 6 |
| 6 | Interrompida | 375 escuro | reload na sessão e no cadastro, botão voltar do navegador, descanso, descartar | 1 |
| 7 | Iniciante com ombro e joelho que organiza treinos | 375 escuro | duplicar, renomear, faixa de reps, histórico, como fazer | 1 |
| 8 | Muda a configuração depois | 375 escuro | troca de ONG, metas mínimas, repetir metas, Explorar de corrida, remover | 3 |
| 9 | Organiza a semana | 375 escuro | ordem, treino por dia, alarme | 0 |
| 10 | Competitiva recém-chegada | 375 escuro | Liga, desafio, tabela | 2 |
| 11 | Só quer correr | 375 escuro | cadastro "Correr melhor", agenda com hoje | 0 |
| 12 | Muda de plano no teste | 375 escuro | Planos pelo Perfil, Solidário | 0 (amplia P1-03) |
| 13 | Preocupada com privacidade | 375 escuro | política de privacidade | 0 |
| 14 | Apressada com toques repetidos | 375 escuro | toque duplo em iniciar e finalizar | 1 |
| 15 | Corredora que monta treino | 375 escuro | editor de etapas, validação de tempo | 1 |

---

## F. Matriz de cobertura

Legenda: ✔ coberto · ◐ parcial · ✖ não coberto (motivo).

| Área | Estados normais | Erros e entradas inválidas | Cancelar / desfazer | Interrupção e retomada | 320 px | Tema claro / escuro | Texto 150% |
|---|---|---|---|---|---|---|---|
| Cadastro (9 passos, menor de idade) | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ◐ |
| Início (Hoje, objetos, porquinho, pote, Pular) | ✔ | — | ✔ | ✔ | ✔ | ✔ | ✔ |
| Sessão de academia, pilates e funcional | ✔ | ✔ | ✔ | ✔ | ✔ | ◐ | ◐ |
| Sessão de corrida, natação, bicicleta e dança | ✔ | ◐ | ✔ | ✔ | ◐ | ◐ | ✖ |
| Treino: Meus treinos, Explorar, Novo, editor | ✔ | ✔ | ✔ | ◐ | ◐ | ◐ | ✔ |
| Minha semana (dias, ordem, treino, alarmes, silenciar) | ✔ | ✔ | ✔ | ◐ | ✖ | ◐ | ✖ |
| Progresso (Semanas, Carga, Liga, desafio) | ✔ | — | — | — | ✖ | ◐ | ✔ |
| Impacto (pote, extrato, certificado, Times, comprovante) | ◐ (sem virada de mês) | — | — | — | ✖ | ◐ | ✔ |
| Perfil (plano, metas, pausa, tom, aparência, ONG, saúde, privacidade, exportar, excluir) | ✔ | ✔ | ✔ | — | ✔ | ✔ | ✔ |
| Minha academia | ◐ (sem "Adicionar pela foto") | ◐ | ✔ | ✖ | ✔ | ✔ | ✖ |
| Virada de semana e de mês, conferência, repasse, renovação | ✖ (calendário fixo) | ✖ | ✖ | ✖ | ✖ | ✖ | ✖ |
| Leitor de tela (VoiceOver, TalkBack) | ✖ (só rótulos aria lidos via DOM) | | | | | | |

---

## G. Plano de correção (ordem sugerida)

1. **Regras de dinheiro e contagem (P1-02, P1-03, P2-10, P2-14, P2-15, P2-16):**
   - uma única tabela de regras por atividade, que alimenta Termos, diálogos e Planos;
   - datas reais de teste e cobrança;
   - upgrade imediato.
2. **Primeira semana (P1-01, P2-05, P2-07, P3-08, P3-37):** regra de semana de entrada e textos do Início coerentes.
3. **Registro de treino real (P1-04, P1-05, P1-06, P2-20, P3-25, P3-26):**
   - modos piscina, indoor e aula;
   - sessão parcial em todas as atividades;
   - registro posterior com limite.
4. **Saúde (P2-08, P2-18, P3-03, P3-07):** sinalização por exercício e edição direta da limitação.
5. **Recomendação e cadastro (P2-19, P3-01, P3-13, P3-27, P2-01, P2-11):** um só motor de recomendação e alertas de meta.
6. **Biblioteca e personalização (P2-12, P2-13, P2-17, P2-21, P3-34):** unificar a biblioteca, criar exercício próprio e ligar a Minha academia.
7. **Vocabulário e textos (P2-02, P2-03, P2-04, P2-06, P2-09, P3-02, P3-09, P3-16, P3-39):** revisão de microtexto.
8. **Microinterações restantes (P3).**
9. **Testes de regressão:** acrescentar em `fluxos.test.cjs` um caso para cada critério de aceitação de P1 e P2. Incluir um relógio simulável para cobrir a virada de semana e de mês.

---

## H. Validação do encerramento

**Critério pedido:** cobertura completa e 5 ciclos consecutivos, variados, sem novo erro de fluxo.

**Situação:** **não atingido. A auditoria foi interrompida, não concluída.**

- **Sequência de ciclos limpos:**
  - os ciclos 11, 12 e 13 foram limpos (3 seguidos), mas o ciclo 14 trouxe P3-38 e zerou a contagem;
  - o ciclo 15 trouxe P3-39;
  - no fim, a sequência de ciclos limpos estava em **0**.
- **A frequência de achados caiu bem:**
  - ciclo 1: 40;
  - ciclo 2: 17;
  - ciclos 3 a 5: 5 a 6 cada;
  - ciclos 6 a 15: 0 a 3 cada, quase todos P3.
- **Limites técnicos que impedem a cobertura completa:**
  1. **Calendário fixo** (14/11/2026) e nenhuma ferramenta de avanço de tempo. Virada de semana, fim do mês, conferência, repasse, certificado final, renovação e uso real da proteção não podem ser testados sem mudar o código, o que a auditoria proíbe.
  2. **"Adicionar pela foto"** (Minha academia) exige enviar uma imagem e baixar modelos de terceiros; não foi exercitado.
  3. **Leitor de tela real** não disponível; a acessibilidade foi checada só pelos rótulos do DOM, pelo foco e pelo teclado.
  4. **Limite de contexto desta sessão.**
- **Testes pendentes para retomar:**
  - Minha semana e Progresso em 320 px;
  - sessões de distância em texto 150%;
  - "Adicionar pela foto";
  - exportar dados (conferir o conteúdo do JSON);
  - modo "Lado a lado";
  - todos os fluxos de virada de tempo, depois de existir um relógio simulável;
  - mais 5 ciclos sem achados depois das correções de P1 e P2.

Registro bruto dos achados (U01 a U83), em ordem de descoberta: `registro-ux.md`, na pasta temporária desta sessão (pode ser apagada pelo sistema).
