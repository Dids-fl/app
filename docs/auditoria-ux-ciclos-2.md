# Auditoria de UX e fluxos do Pote, rodada 2 (protótipo)

Data: 14/12/2026. Alvo: `prototipo-pote-em-movimento/index.html` no commit `8f3c8dc` (depois das correções de P1, P2 e P3 da primeira auditoria), servido em `http://127.0.0.1:8766`, no painel de navegador do Claude.
Tamanhos e temas: 320×640, 375×812 e desktop; tema claro e escuro; texto em 100% e 150%.
Estado: **14 ciclos feitos; o critério de 5 ciclos seguidos sem achado não foi atingido** (ver seção H). Nenhum código-fonte foi alterado.

---

## A. Resumo executivo

- **14 ciclos**, com 11 perfis diferentes, a conta de exemplo e o cadastro de demonstração em 5 dias da semana (`?hoje=`). Foram 35 achados brutos (V01 a V35), consolidados em **34 problemas**: 1 P1, 7 P2 e 26 P3. Nenhum P0.
- **Os itens da primeira auditoria continuam corrigidos.** Nenhum deles voltou a aparecer, entre eles: semana de entrada, registro posterior, sessão parcial, Termos por atividade, data da renovação, nomes repetidos, Desfazer, contagem de 3 s e "Outra" nas limitações.
- **O que pesa agora:**
  - **Dinheiro:** depois de agendar a troca para o Básico, o app continua dizendo que a primeira cobrança será de R$ 29,90 (P1-01).
  - **Treinos que contam fácil demais:** um treino de 1 exercício, ou uma ficha com quase tudo desmarcado, conta como treino cheio (P2-06). Na natação, 10 toques em "+1 piscina" valem 500 m em 5 segundos e separam dinheiro (P2-07). O registro posterior aceita 250 km (P2-04).
  - **Semana montada que não fecha com a meta:** a semana de entrada põe treino em dia que já passou (P2-02). A "meta proporcional" sai igual à meta cheia (P2-01). O programa recomendado (Push·Pull·Legs) nunca entra na agenda (P2-05).
  - **O que o plano Básico inclui:** a promessa "só treinos de iniciante" não aparece em lugar nenhum dos treinos (P2-03).
- **Bem resolvido (verificado nesta rodada):**
  - Recarregar e voltar no cadastro e na corrida.
  - Sessão parcial em academia, corrida e bicicleta.
  - Validação do nome repetido e Desfazer ao remover.
  - Troca de ONG com explicação.
  - Pausa e retomada.
  - Exclusão com confirmação.
  - Minha semana em 320 px.
  - Nenhuma rolagem horizontal em 150% nas cinco abas.
  - Filtro "Na minha academia" no editor.

---

## B. Inventário de problemas

Convenções:
- **Status:** todos estão "Aberto".
- **Evidência:** tudo foi observado na tela, com ações no navegador, no ciclo indicado. Os itens marcados "conferido no código" também foram lidos no `index.html`.
- **Formato:** P1 e P2 trazem reprodução, atual, esperado, consequência e recomendação. Os P3 estão em tabela.

### P1: alto

#### P1-01 · Depois de agendar a troca para o Básico, o app anuncia a cobrança do plano antigo
- **Tela:** Perfil > Plano e Início (aviso do teste)
- **Reprodução:**
  1. Cadastre-se com Pro mensal.
  2. Vá em Perfil > Plano > Trocar de plano > Básico > Confirmar troca.
- **Atual:** o diálogo confirma "R$ 19,90 por mês a partir do fim do teste grátis, em 20/11/2026". O Perfil e o Início, logo depois, dizem "A primeira cobrança, de R$ 29,90 por mês, é nesse dia". O Perfil também mostra "Troca agendada: Básico mensal em 20/11/2026".
- **Esperado:** o aviso mostra o valor que será cobrado de fato (R$ 19,90, Básico).
- **Consequência:** valor errado na tela, no momento em que a pessoa decide se mantém a assinatura.
- **Evidência:** ciclo 12. Conferido no código: as linhas 1416 e 1760 usam `precoPlano(P(), S.ciclo)`, que não considera `S.troca`.
- **Recomendação:** no teste grátis, calcular o aviso com o plano agendado, quando houver troca.
- **Aceitação:** com uma troca agendada, o Início e o Perfil mostram o preço do plano novo.

### P2: médio

#### P2-01 · A meta "proporcional" da semana de entrada sai igual à meta cheia
- **Tela:** Cadastro (passo 9), Início, Progresso
- **Reprodução:** cadastre-se na quarta com 2 de academia, 1 de corrida, 1 de pilates e 1 de natação.
- **Atual:** "esta semana vale 5 treinos, proporcional aos 5 dias que faltam. A meta cheia, de 5 por semana, começa na segunda." O arredondamento é feito para cima em cada atividade (`Math.ceil`, mínimo de 1), então várias atividades com meta 1 ou 2 viram a meta cheia.
- **Esperado:** a meta de entrada é menor que a cheia, ou o texto não fala em proporcional quando o número é o mesmo.
- **Consequência:** a frase se contradiz, e a pessoa começa com uma semana cheia em 5 dias.
- **Evidência:** ciclo 1. Conferido no código: `metaE`, linha 2396.
- **Recomendação:** arredondar sobre o total e distribuir entre as atividades, ou mudar o texto quando a meta de entrada for igual à cheia.

#### P2-02 · A semana montada no cadastro põe treino em dia que já passou
- **Tela:** Cadastro, passo 8 ("Revise sua semana")
- **Reprodução:** na quarta, escolha terça, quinta e sábado para 5 treinos.
- **Atual:** "Terça · já passou · Corrida / caminhada". Os 4 treinos restantes ficam na quinta e no sábado, e o Início diz "Faltam 5 treinos" com dois dias de treino na agenda.
- **Esperado:** na semana de entrada, os dias passados ficam fora da sugestão. A sugestão avisa quando não cabe a meta nos dias que restam.
- **Consequência:** a agenda da primeira semana não permite cumprir a meta.
- **Evidência:** ciclo 1.

#### P2-03 · O Básico promete "só treinos de iniciante", mas nada indica o nível dos treinos
- **Tela:** Planos, Treino > Explorar, Meus treinos
- **Reprodução:** cadastre-se no Básico com "Correr melhor" e "Treino há menos de 1 ano".
- **Atual:** a tabela do plano diz "Treinos prontos: só iniciante". A pessoa recebe "Rumo aos 10 km" (com Rodagem longa de 60 min). O Explorar oferece "Intervalado leve" e "Ritmo de prova" para adicionar, sem nenhum rótulo de nível ou cadeado.
- **Esperado:** cada treino pronto mostra o nível, e o que o Básico não inclui aparece como tal (ou a linha sai da tabela do plano).
- **Consequência:** a diferença entre os planos fica impossível de verificar antes de pagar.
- **Evidência:** ciclo 2.

#### P2-04 · "Registrar treino feito" aceita qualquer distância
- **Tela:** Início > Registrar treino feito
- **Reprodução:** registre uma corrida com "250".
- **Atual:** "Corrida / caminhada (registrado depois) · 250 km" entra, conta para a meta e para a sequência. Também não há teto para minutos.
- **Esperado:** limite plausível por atividade (por exemplo, até 100 km de corrida ou 6 h), com mensagem clara.
- **Consequência:** erro de digitação vira treino cheio. A sequência e a liga ficam fáceis de inflar.
- **Evidência:** ciclo 2. Conferido no código: `regFeitoOk`, linha 3129, só checa o mínimo.

#### P2-05 · O programa recomendado no cadastro nunca entra na agenda
- **Tela:** Cadastro (passos 8 e 9), Treino, Início
- **Reprodução:** cadastre-se com "Ganhar força", "Treino há mais de 1 ano", 5 de academia, de segunda a sexta.
- **Atual:**
  - A confirmação diz "Treinos: Push·Pull·Legs, em Meus treinos".
  - A agenda põe "Corpo todo B" nos cinco dias.
  - Push, Pull e Legs ficam com "Nenhum dia".
  - O Início abre o Corpo todo B.
- **Esperado:** a semana sugerida alterna os treinos do programa recomendado.
- **Consequência:** a pessoa faz o mesmo treino de corpo todo cinco vezes por semana, sem perceber, enquanto o programa escolhido para ela fica parado.
- **Evidência:** ciclo 4.

#### P2-06 · Um treino mínimo conta como treino cheio
- **Tela:** Revisão da ficha, Novo treino, sessão de academia
- **Reprodução:**
  1. Com uma limitação salva, desmarque 4 dos 5 exercícios do Push na revisão da ficha. A sessão passa a "Para contar: todas as 3 séries e 4 min de treino".
  2. Ou crie um treino com 1 exercício de 3 séries ("cerca de 8 min").
- **Atual:** os dois contam para a meta, a sequência, a liga e o pote, como um treino completo.
- **Esperado:** um piso por atividade (por exemplo, número mínimo de séries ou de minutos), independente do treino montado ou da seleção. Abaixo dele, a sessão é parcial.
- **Consequência:** o incentivo principal ("cada treino enche o pote") fica fácil de contornar, inclusive sem querer.
- **Evidência:** ciclos 7 e 8.

#### P2-07 · Na natação, a contagem de piscinas não tem checagem de ritmo
- **Tela:** Sessão de natação (piscina)
- **Reprodução:** escolha "Piscina de 50 m" e toque 10 vezes em "+1 piscina".
- **Atual:** "500 m (10 piscinas de 50 m) em 0:05. Conta no compromisso e separa R$ 0,05". O ritmo aparece como "0:00 min/100 m".
- **Esperado:** um ritmo impossível (por exemplo, abaixo de 1 min por 100 m) pede confirmação ou fica como parcial. O ritmo mostra "–" enquanto não houver dado plausível.
- **Consequência:** dinheiro para a ONG e meta por toques rápidos, sem treino.
- **Evidência:** ciclo 9.

### Status dos P1 e P2

- **P1-01:** Corrigido em 14/12/2026: com troca agendada, o Início e o Perfil > Plano mostram o preço do plano novo ("R$ 19,90 por mês, do Básico mensal").
- **P2-01:** Corrigido em 14/12/2026: a meta de entrada é calculada sobre o total (total × dias que faltam ÷ 7, arredondado) e repartida entre as atividades, com pelo menos 1 por atividade. Na quarta, 2+1+1+1 vira 4. Quando não dá para ser menos, o texto diz que a semana já vale a meta cheia, sem falar em proporcional.
- **P2-02:** Corrigido em 14/12/2026: no cadastro feito no meio da semana, a sugestão evita os dias que já passaram enquanto houver espaço nos dias que faltam.
- **P2-03:** Corrigido em 14/12/2026: cada treino pronto do Explorar mostra o nível (Iniciante ou Intermediário). No Básico, os intermediários mostram "No Básico, os treinos prontos são os de iniciante" e "Ver planos", e o cadastro recomenda Corpo todo A/B e Do zero aos 5 km.
- **P2-04:** Corrigido em 14/12/2026: o registro posterior tem teto (6 h; 100 km de corrida; 300 km de bicicleta; 10.000 m de natação) e mensagem própria para texto que não é número.
- **P2-05:** Corrigido em 14/12/2026: os treinos do programa recomendado se alternam nos dias da atividade (Push, Pull, Legs, Push, Pull).
- **P2-06:** Corrigido em 14/12/2026: academia, pilates e funcional têm um piso de 15 min, além de todas as séries da ficha; os Termos dizem isso.
- **P2-07:** Corrigido em 14/12/2026: na piscina, menos de 1 min por 100 m não conta; a sessão avisa para conferir as piscinas e só oferece a sessão parcial até o ritmo ser possível.

Testes: um caso para cada item acima em `cenarios.test.cjs` (bloco "auditoria 2"). A suíte completa, com o passeio aleatório de 12 sementes × 500 passos, passou com 339 de 339.

### Status dos P3

Todos corrigidos em 14/12/2026:

- **P3-01:** as limitações aparecem em lista com "e", sem artigo misturado.
- **P3-02 e P3-03:** a revisão só fala em itens desmarcados quando algum item usa a região. Uma limitação que o app não reconhece, como "punho", ganha uma linha pedindo para a pessoa conferir os itens.
- **P3-04:** "Pilates da semana feito", "Funcional da semana feito".
- **P3-05:** com uma atividade em 6, o cadastro diz "Cada atividade vai até 6 por semana", e o foco passa para o botão de diminuir.
- **P3-06:** preço anual sempre com centavos ("R$ 399,00 por ano").
- **P3-07:** a confirmação do cadastro lista os treinos de cada programa, com os nomes que aparecem em Meus treinos.
- **P3-08:** o treino do Explorar virou "Ritmo para os 5 km"; "Ritmo de prova" fica só no programa Rumo aos 10 km.
- **P3-09:** o registro posterior explica que só vale para o treino do dia.
- **P3-10:** resolvido com o P2-04 ("Digite só o número").
- **P3-11:** o botão "Registrar treino feito" some quando não há atividade pendente.
- **P3-12, P3-13 e P3-26:** a conta de exemplo segue o dia escolhido: 6 treinos por dia antes de hoje, nada de hoje em diante, e pontos múltiplos de 50.
- **P3-14:** ombro passa a incluir barra fixa, remada alta e pegada aberta. A troca só sugere exercício do mesmo grupo muscular. Quando não há, o item fica desmarcado com a frase "Não há troca do mesmo grupo muscular que poupe…".
- **P3-15:** um parêntese só ("Remada Unilateral (Serrote, halteres)").
- **P3-16:** "1 exercício".
- **P3-17:** a pausa durante o teste avisa que os dias grátis continuam correndo.
- **P3-18:** com a pausa ligada, o registro diz que a sequência fica parada.
- **P3-19:** a meta coletiva passou a 100.000 treinos (68.400 feitos), na escala do ranking.
- **P3-20:** a exportação traz campos com nomes legíveis (plano, metas, semana, treinos registrados, dados de saúde) e mostra na tela onde o arquivo foi salvo; a cópia técnica vai junto, no fim.
- **P3-21:** a exclusão avisa que a assinatura da loja precisa ser cancelada lá.
- **P3-22:** trocar o tamanho da piscina vale só para as próximas; os metros já nadados ficam.
- **P3-23:** o pote mostra centavos ("R$ 4,00").
- **P3-24:** bike parada mostra "de tempo", não "min", ao lado do relógio.
- **P3-25:** o desafio usa a meta da semana atual, inclusive na semana de entrada.

Testes: bloco "auditoria 2: P3" em `cenarios.test.cjs` (13 casos). A suíte completa, com o passeio de 12 sementes × 500 passos, passou com 352 de 352.

### Validação depois das correções (14/12/2026)

Conferido no navegador, em tamanho de celular:

- **Cadastro:**
  - meta em 6, com o aviso e o foco no botão de diminuir;
  - cadastro completo na quarta com o Básico: confirmação, semana de entrada com 4 treinos e Início.
- **Explorar no Básico:** "Ver planos" abre a tela de planos.
- **Revisão da ficha:**
  - com joelho e punho;
  - sem troca possível (leg press);
  - com troca (afundo reverso vira elevação pélvica).
- **Diálogos:** pausa no teste, Excluir conta e exportação. O conteúdo do arquivo foi lido sem salvar o download.
- **Natação:** troca 25 → 50 → 25 m com piscinas marcadas e "Tirar 1".
- **Bike parada:** relógio com "de tempo".
- **Impacto > Times:** "68.400 de 100.000 treinos".
- **Desafio na semana de entrada:** "Cumprir os 7 treinos" e "0 de 7 feitos".

Corrigido nesta rodada:

- **Exportação:**
  - os exercícios de Meus treinos saíam com códigos ("leg", "pux");
  - objetivo e experiência saíam como "forca" e "nunca".
- **Revisão da ficha:**
  - dizia "ou troque por outro exercício" sem haver troca;
  - depois de uma troca, o texto agora diz "Com a troca, nenhum item…".
- **Natação:** depois de trocar o tamanho da piscina, "Tirar 1" ficava travado e não desfazia uma piscina marcada antes.

Testes:

- **Testes fracos trocados:** os do P3-04, P3-16 e P3-23 agora leem a tela.
- **Conta de exemplo:** testada nos 7 dias da semana.
- **Combinações novas:**
  - Básico no meio da semana;
  - troca de plano com a pausa ligada;
  - ritmo impossível com troca de piscina;
  - "Tirar 1" depois da troca;
  - exportação legível;
  - texto da revisão com e sem troca.
- **Resultado:** 359 de 359, com o passeio de 12 sementes × 500 passos.

Não validado aqui: celular de verdade (só emulação de 375 px) e leitor de tela.

### P3: baixo

| ID | Título | Tela | Atual | Esperado | Ciclo |
|---|---|---|---|---|---|
| P3-01 | Limitações com artigo misturado | Cadastro 9 | "Limitações: o joelho, punho" | "joelho e punho" | 1 |
| P3-02 | Revisão promete itens desmarcados que não existem | Revisão da ficha (pilates, joelho) | "Os itens que usam o joelho começam desmarcados", e todos vêm marcados | frase só quando algum item usa a região | 1 |
| P3-03 | Limitação livre parece considerada | Revisão da ficha | "punho" aparece no título, mas nada é marcado nem explicado | dizer que o app não reconhece "punho" e só lembra dela | 1 |
| P3-04 | Concordância | Início | "Pilates da semana feita", "Funcional da semana feita" | "feito" para pilates e funcional | 1 |
| P3-05 | Teto de 6 por atividade sem explicação | Cadastro 4 | o "+" desabilita em 6 e o foco some | dizer "Máximo de 6 por semana" e manter o foco | 2 |
| P3-06 | Preço anual em dois formatos | Planos, Início | "R$ 399 por ano" e "R$ 199,00 por ano" | um formato só | 2 |
| P3-07 | Programa com nome que não aparece | Cadastro 9 → Treino | "Treinos: Rumo aos 10 km", e nenhum cartão tem esse nome | nomear os treinos ou mostrar o programa em Meus treinos | 2 |
| P3-08 | Dois "Ritmo de prova" diferentes | Treino > Explorar | um de 30 min para adicionar e outro de 35 min já em Meus treinos | nomes distintos ou um só | 2 |
| P3-09 | Registro posterior só de hoje | Registrar treino feito | "Feito hoje, 15/11", sem escolher ontem | permitir pelo menos ontem, ou explicar o limite | 2 |
| P3-10 | Mensagem de mínimo para texto inválido | Registrar treino feito | "abc" mostra "Informe pelo menos 1 km" | "Use só números, como 5,2" | 2 |
| P3-11 | Botão visível sem nada para registrar | Início | "Registrar treino feito" só depois do toque diz que não há pendência | esconder ou desabilitar com o motivo | 2 |
| P3-12 | Conta de exemplo com semana impossível | Início, Liga (exemplo) | sábado com 1 de 42; sequência de 5 semanas e desafio "42 até domingo" | dados da semana atual compatíveis com o dia | 3 |
| P3-13 | Pontos da liga não fecham | Liga (exemplo) | "185 pontos… cada treino vale 50" com 1 treino | pontos de exemplo múltiplos de 50, ou regra que explique o resto | 3 |
| P3-14 | Trocas de exercício que ainda usam a região | Revisão da ficha (ombro) | elevação lateral vira remada aberta; crucifixo invertido vira barra fixa; supino vira tríceps pulley | trocar por exercício do mesmo grupo que não carregue a região | 4, 7 |
| P3-15 | Nome do catálogo com parênteses duplos | Revisão, Meus treinos | "Tríceps Pulley (Barra) (Polia/cabo)", "Remada Unilateral (Serrote) (Halteres)" | um parêntese só | 4 |
| P3-16 | Plural | Minha academia > buscar | "Peito, Ombros · 1 exercícios" | "1 exercício" | 4 |
| P3-17 | Pausa no teste não fala do teste | Perfil > Pausa | o diálogo não diz que os dias grátis continuam correndo | uma linha sobre o teste | 5 |
| P3-18 | Registro durante a pausa promete sequência | Registrar treino feito | "Conta para a meta e para a sequência", com a pausa ligada | mencionar a pausa e o que acontece com a sequência | 5 |
| P3-19 | Números da comunidade não conversam | Impacto > Times | "685 de 1.000 treinos" ao lado de 2.900 pessoas e R$ 9 mil no mês | meta coletiva coerente com o ranking | 6 |
| P3-20 | Exportação ilegível | Perfil > Exportar | JSON com chaves internas ("paleta2", "ob", "nota", "tela") e nenhum aviso de que o arquivo saiu | campos com nomes legíveis e confirmação na tela | 6 |
| P3-21 | Excluir conta não fala da assinatura | Perfil > Excluir conta | não diz que a assinatura da loja precisa ser cancelada à parte | uma linha com o caminho de cancelamento | 6 |
| P3-22 | Tamanho da piscina muda o passado | Sessão de natação | trocar 25 m → 50 m dobra a distância já contada | perguntar ou valer só para as próximas | 9 |
| P3-23 | Pote sem centavos | Início | "R$ 4" ao lado de "R$ 3,95" | "R$ 4,00" | 9 |
| P3-24 | Segundos com unidade de minuto | Bike parada | "0:03 min" | "0:03" ou "3 s" | 9 |
| P3-25 | Desafio com meta cheia na semana de entrada | Liga > Desafio | "Cumprir os 3 treinos" e, aceito, "0 de 2 feitos" | usar a meta de entrada no texto | 13 |
| P3-26 | Conta de exemplo ignora o dia escolhido | `?demo=exemplo&hoje=0` | segunda 09/11 mostra academia 1/6 e um treino de 10/11 no extrato | treinos do exemplo filtrados pelo dia | 14 |

---

## C. Gravidade

| Nível | Critério | Itens |
|---|---|---|
| P0 crítico | trava, perda de dados sem aviso, cobrança indevida real | 0 |
| P1 alto | decisão financeira com informação errada, ou promessa principal quebrada | 1 |
| P2 médio | contradição entre telas, incentivo distorcido, agenda ou plano que não entrega o que diz | 7 |
| P3 baixo | texto, microinteração, dado de exemplo, consistência local | 26 |

V19 e V27 viraram um item só (P3-14), e V26 e V28 viraram o P2-06: são 34 problemas a partir de 35 achados brutos.

---

## D. Fluxos problemáticos

**1. Do cadastro à primeira semana**
- **Atual:** metas → dias → sugestão com dia passado → meta "proporcional" igual à cheia → programa recomendado fora da agenda.
- **Rupturas:** P2-01, P2-02, P2-05, P3-07, P3-25.
- **Ideal:** a sugestão usa só os dias que restam, alterna os treinos do programa e mostra uma meta de entrada que caiba.

**2. O que conta como treino**
- **Atual:** o mínimo depende do treino montado ou da seleção; natação conta por toques; registro posterior sem teto.
- **Rupturas:** P2-04, P2-06, P2-07, P3-22.
- **Ideal:** piso por atividade, ritmo plausível e limites no registro manual, sempre com sessão parcial abaixo do piso.

**3. Plano e cobrança**
- **Atual:** troca agendada sem refletir no aviso de cobrança; Básico com promessa de conteúdo que não aparece.
- **Rupturas:** P1-01, P2-03, P3-06, P3-21.
- **Ideal:** todo aviso de cobrança calculado a partir do plano que vai valer; nível visível em cada treino pronto.

**4. Limitação física**
- **Atual:** revisão com texto genérico, limitação livre sem efeito e trocas que usam a mesma região.
- **Rupturas:** P3-02, P3-03, P3-14.
- **Ideal:** frase só quando houver item marcado, aviso claro para limitação não reconhecida e trocas revisadas por região.

---

## E. Histórico de ciclos

| Ciclo | Perfil / estratégia | Viewport e tema | Áreas | Novos achados |
|---|---|---|---|---|
| 1 | Iniciante, perder gordura, pilates e natação, joelho e punho, cadastro na quarta | 375 escuro | cadastro completo com "Outra", voltar, ONG, plano, semana, revisão da ficha, sessão de pilates | 6 |
| 2 | Corredora experiente, 6 corridas, Básico anual, cadastro no domingo | 320 claro | metas, planos, Explorar, corrida com pausa e recarga, sessão parcial, registro posterior com entradas inválidas | 9 |
| 3 | Veterana (conta de exemplo), sábado | 375 escuro, texto 150% | Início, Semanas, Carga, Liga, Impacto, Perfil, rolagem horizontal | 2 |
| 4 | Força, experiente, ombro, cadastro na segunda | desktop claro | cadastro, revisão da ficha, Meus treinos, Minha academia, editor | 3 |
| 5 | Pausa no primeiro dia do teste | desktop claro | pausa, registro durante a pausa, retomar | 2 |
| 6 | Preocupada com a ONG e os dados | desktop claro | Times, troca de ONG, exportar, excluir conta (sem confirmar) | 3 |
| 7 | Lê os Termos e treina pela metade | desktop claro | Termos, sessão de academia incompleta, revisão com tudo desmarcado | 2 |
| 8 | Monta o próprio treino | desktop claro | Novo treino do zero, dias, renomear com nome repetido, remover e Desfazer | 1 |
| 9 | Nadadora e ciclista (exemplo, quinta) | 375 escuro | natação na piscina, bicicleta na rua e parada, encerrar sem registrar | 4 |
| 10 | Organiza a semana em tela pequena (exemplo) | 320 claro | Minha semana | 0 |
| 11 | Interrompida no cadastro (sexta) | 375 escuro | recarregar antes do consentimento, botão voltar do navegador | 0 |
| 12 | Muda de plano no teste | 375 escuro | Perfil > Plano, troca agendada | 1 |
| 13 | Competitiva na semana de entrada | 375 escuro | Liga, aceitar e desistir do desafio | 1 |
| 14 | Pula a atividade do dia (exemplo, terça e segunda) | 375 escuro | Pular, Trazer de volta, `?hoje` na conta de exemplo | 1 |

---

## F. Matriz de cobertura

Legenda: ✔ coberto · ◐ parcial · ✖ não coberto (motivo).

| Área | Estados normais | Entradas inválidas | Cancelar / desfazer | Interrupção | 320 px | Claro / escuro | Texto 150% |
|---|---|---|---|---|---|---|---|
| Cadastro | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✖ |
| Início | ✔ | — | ✔ | ◐ | ◐ | ✔ | ✔ |
| Sessão de academia e pilates | ✔ | ◐ | ✔ | ✖ | ✖ | ✔ | ✖ |
| Corrida, natação e bicicleta | ✔ | ◐ | ✔ | ✔ | ✔ | ◐ | ✖ |
| Dança e funcional | ✖ (não exercitadas nesta rodada) | | | | | | |
| Treino (Meus treinos, Explorar, Novo, editor) | ✔ | ✔ | ✔ | ✖ | ◐ | ✔ | ✔ |
| Minha academia | ◐ (sem foto) | ✖ | ✖ | ✖ | ✖ | ✔ | ✖ |
| Minha semana | ✔ | — | ◐ | ✖ | ✔ | ✔ | ✖ |
| Progresso (Semanas, Carga, Liga, desafio) | ✔ | — | ✔ | — | ✖ | ✔ | ✔ |
| Impacto (pote, extrato, Times) | ✔ | — | — | — | ✖ | ✔ | ✔ |
| Perfil (plano, pausa, ONG, exportar, excluir, Termos) | ✔ | — | ✔ | — | ✖ | ✔ | ✔ |
| Virada de semana e de mês, renovação | ✖ (`?hoje` escolhe só o dia da semana de 09/11 a 15/11) | | | | | | |
| Leitor de tela real | ✖ (só rótulos e foco lidos no DOM) | | | | | | |

---

## G. Plano de correção (ordem sugerida)

1. **Cobrança (P1-01):** aviso de cobrança calculado com a troca agendada; teste de regressão.
2. **O que conta (P2-04, P2-06, P2-07, P3-22):** piso por atividade, ritmo plausível na natação, teto no registro posterior.
3. **Primeira semana e agenda (P2-01, P2-02, P2-05, P3-07, P3-25):** sugestão só com dias que restam, alternância do programa, meta de entrada coerente com o texto.
4. **Plano Básico (P2-03, P3-06):** nível em cada treino pronto e o que o Básico deixa de fora.
5. **Limitação física (P3-02, P3-03, P3-14, P3-15):** textos da revisão e tabela de trocas por região.
6. **Conta de exemplo (P3-12, P3-13, P3-19, P3-26):** dados coerentes com o dia escolhido.
7. **Microtexto restante (P3).**
8. **Testes:** um caso em `cenarios.test.cjs` para cada critério de P1 e P2. O passeio aleatório pode também checar que nenhuma sessão conta com ritmo impossível.

---

## H. Validação do encerramento

**Critério:** 5 ciclos seguidos, variados, sem novo achado.

**Situação: não atingido.**
- Os ciclos 10 e 11 foram limpos. Os ciclos 12, 13 e 14 trouxeram um achado cada, e no fim a sequência de ciclos limpos estava em **0**.
- A frequência caiu:
  - ciclo 1: 6;
  - ciclo 2: 9;
  - ciclos 3 a 9: 1 a 4 cada;
  - ciclos 10 a 14: 0 ou 1 cada.
  - Dos três últimos achados, dois são P3 e um é P1 (a cobrança).
- **Limites desta rodada:**
  1. **Calendário:** `?hoje` só escolhe o dia da semana de 09/11 a 15/11. Virada de semana, fechamento do mês, repasse, renovação e uso real da proteção de sequência continuam sem teste.
  2. **"Adicionar pela foto"** não foi exercitado (exige enviar imagem).
  3. **Leitor de tela real** não disponível; a acessibilidade foi vista pelos rótulos e pelo foco no DOM.
  4. **Dança e funcional** não tiveram sessão nesta rodada.
- **Para retomar:** corrigir P1 e P2, rodar a suíte e fazer mais 5 ciclos com foco em dança, funcional, sessões em 320 px e texto 150%.

Registro bruto dos achados (V01 a V35), em ordem de descoberta: `C:\Users\diego\AppData\Local\Temp\claude\s\345607383227\scratchpad\registro-ux-2.md` (pasta temporária, pode ser apagada pelo sistema).
