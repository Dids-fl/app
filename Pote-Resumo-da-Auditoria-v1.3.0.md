# Pote: resumo da auditoria (matriz v1.3.0)

Avaliação de 08/12/2026 sobre o protótipo e o documento da ideia. O app não foi alterado durante a auditoria. O detalhe de cada um dos 630 critérios está em `Pote-Matriz-de-Cobertura-Preenchida-v1.3.0.jsonl`.

## Resultado por trilha

| Trilha | Atende | Em parte | Ausente | Com falha | Não verificável agora | Não se aplica | Total |
|---|---|---|---|---|---|---|---|
| geral | 33 | 153 | 4 | 4 | 25 | 34 | 253 |
| visual | 14 | 67 | 15 | 9 | 2 | 5 | 112 |
| salvaguarda | 13 | 48 | 7 | 0 | 5 | 9 | 82 |
| ux estrutura interacao | 11 | 40 | 5 | 1 | 12 | 1 | 70 |
| ciencia comportamental atividade fisica | 2 | 29 | 9 | 1 | 9 | 5 | 55 |
| metodo | 1 | 13 | 0 | 0 | 27 | 2 | 43 |
| norma | 0 | 2 | 9 | 1 | 0 | 0 | 12 |
| acessibilidade | 0 | 2 | 0 | 1 | 0 | 0 | 3 |
| **Total** | **74** | **354** | **49** | **17** | **80** | **56** | **630** |

## Como ler

- **Prioridades:** P0 corrige antes de testar com pessoas; P1 antes de lançar; P2 melhora importante; P3 quando der. A matriz não trazia escala, então esta é a que adotei.
- **Problemas (B01 a B64):** muitos critérios apontam para o mesmo problema, por isso a lista abaixo é bem menor que a matriz. Os números B58 e B61 não existem.
- **Não verificável agora:** depende de usuários, dados de uso ou app publicado.
- **Critério de cada item:** a base com as definições não veio junto. Interpretei todos os critérios pelo título. Em 332 deles, o campo `metodo_de_verificacao` indica o verbete correspondente da edição ampliada, para conferência; não reli cada verbete.
- **Não é parecer jurídico:** os itens de LGPD, menores e assinatura precisam de revisão de um advogado.

## Limites da inspeção

- Testado no navegador do PC, com tela simulada de 375 e 320 px. Não foi testado em celular, com leitor de tela nem com pessoas.
- O fluxo de foto da Minha Academia foi avaliado pelo código e pelos testes anteriores, sem nova rodada.
- O bloqueio de tela (B05) foi simulado, não feito em um aparelho.

## P0: antes de testar com pessoas

**Os 6 problemas P0 (B01, B02, B03, B04, B05 e B10) foram corrigidos no protótipo em 08/12/2026** e testados no navegador. O bloqueio de tela foi simulado; falta confirmar em um celular. A matriz e as linhas de código citadas nela mostram o estado anterior às correções.

### B01. [corrigido] Trocar de ONG transfere para a nova o dinheiro já liberado para a anterior, sem aviso

- **Correção:** Gravar a ONG em cada treino liberado e fazer a troca valer só para os próximos treinos, com confirmação.
- **Pronto quando:** Com R$ X liberados para a ONG A, trocar para B mantém X em A e só o treino seguinte soma em B.
- **Critérios ligados (5):** c1267, u0301, u0307, u0311, u0506

### B02. [corrigido] Treinos feitos no teste grátis passam a valer dinheiro quando o teste acaba, contrariando o texto da tela

- **Correção:** Gravar em cada treino se ele foi feito em teste e somar só os feitos com assinatura ativa.
- **Pronto quando:** Encerrar o teste com 10 treinos feitos deixa o pote em R$ 0,00; o treino seguinte libera o valor unitário.
- **Critérios ligados (3):** c1209, c2538, u0307

### B03. [corrigido] A troca de plano muda o pote na hora e de forma retroativa, mas a tela diz que vale no próximo ciclo

- **Correção:** Guardar o plano futuro separado do atual e aplicá-lo na virada do ciclo, mostrando a data.
- **Pronto quando:** Depois de trocar, teto e pote do mês não mudam e o Perfil mostra "Solidário a partir de DD/MM".
- **Critérios ligados (5):** c1209, m3873, u0305, u0506, f0905

### B04. [corrigido] O treino concluído se perde se a página recarregar antes de tocar em Continuar

- **Correção:** Registrar o treino ao finalizar, uma única vez; Continuar só navega.
- **Pronto quando:** Finalizar, recarregar no resumo e ver o treino contado uma vez só.
- **Critérios ligados (10):** c1267, c1303, c3173, c3657, m5645, v0601, v0615, v0617 e outros

### B05. [corrigido] O cronômetro do treino para quando a tela bloqueia ou o app vai para segundo plano, e a pessoa pode não atingir o tempo mínimo

- **Correção:** Calcular o tempo por data de início e pausas, não por soma de ciclos; o mesmo para descanso e corrida.
- **Pronto quando:** Bloquear a tela por 10 min soma 10 min ao voltar, com erro de até 2 s.
- **Critérios ligados (4):** c1303, m5645, v0617, u0306

### B10. [corrigido] Limitações físicas são dado de saúde e são guardadas sem consentimento específico

- **Correção:** Pedir consentimento separado e destacado só para quem marcar uma limitação, com finalidade, prazo e retirada fácil.
- **Pronto quando:** Sem aceitar, nada de saúde é gravado e o treino funciona; retirar o consentimento apaga o dado.
- **Critérios ligados (8):** c1107, m6353, m6389, m6522, m6546, m6570, m6590, f0706

## P1: antes de lançar

**Situação em 09/12/2026, no protótipo: 16 corrigidos, 5 em parte e 2 abertos.** Os testes foram feitos no navegador do PC, em telas simuladas de 375 e 320 px. Falta testar em celular e com leitor de tela.

O que falta nos itens que não fecharam:

- **B11 (privacidade):** revisão jurídica dos textos e contato do responsável pelos dados.
- **B13 (idade):** revisão jurídica e verificação além da autodeclaração.
- **B14 (dinheiro das faltas):** o texto está na tela; falta confirmar com usuários que ele é entendido.
- **B33 (lembretes):** as regras funcionam; falta a notificação real do celular.
- **B49 (livro de lançamentos):** há extrato por ONG sem duplicar treino; faltam fechamento, estorno e conciliação no servidor.
- **B37 (verificação no servidor):** aberto, depende do servidor.
- **B62 (plano de segurança):** aberto, depende de definir responsável e infraestrutura.

### B14. [em parte] A empresa lucra quando a pessoa falta, e isso só aparece como piada do porquinho

- **Correção:** Dizer em texto neutro, antes de assinar, que o valor dos treinos não feitos fica com a empresa Pote; avaliar destinar parte a um fundo das ONGs.
- **Pronto quando:** Em teste com usuários, a maioria explica corretamente para onde vai o dinheiro das faltas.
- **Critérios ligados (21):** c0667, c0751, c0997, c1237, c1447, c1908, c2460, c2744 e outros

### B17. [corrigido] Parte das falas do porquinho culpa a pessoa ("preguiça é lucro", "O porquinho agradece" ao descartar) e não dá para ajustar o tom

- **Correção:** Dirigir a piada ao porquinho e criar opção de tom (debochado, leve, neutro), com tom neutro em saúde, dinheiro e erro.
- **Pronto quando:** As falas passam por uma lista de revisão e o tom pode ser mudado no Perfil.
- **Critérios ligados (20):** c0751, c0955, c1592, c2146, c2425, c3054, c3232, c3268 e outros

### B33. [em parte] Os dias de lembrete são salvos, mas não há notificação, horário, limite nem silêncio

- **Correção:** Definir horário, máximo semanal, silêncio e pausa automática para quem ignora, pedindo permissão no momento certo.
- **Pronto quando:** A pessoa escolhe dia e hora, silencia com um toque e nunca passa do limite combinado.
- **Critérios ligados (19):** c1101, c1770, c2068, c2442, m3977, m4333, m4898, m4904 e outros

### B21. [corrigido] Falta estrutura semântica: títulos, aba atual, avisos anunciados e elementos SVG clicáveis sem papel

- **Correção:** Usar h1 e h2, aria-current, role="status" no toast e botões reais na pista e no porquinho.
- **Pronto quando:** O leitor de tela lista os títulos, diz a aba atual e anuncia os avisos.
- **Critérios ligados (17):** c3826, m7181, v0105, v0210, v0306, v0507, v0508, v0510 e outros

### B11. [em parte] Não há política de privacidade, termos, exportação, exclusão de conta nem contato de privacidade

- **Correção:** Criar a área "Privacidade e dados" no Perfil com tudo isso, e o inventário de dados por trás.
- **Pronto quando:** A pessoa acha a política, exporta e exclui a conta em até 3 toques a partir do Perfil.
- **Critérios ligados (15):** c1526, m4533, m4878, m6353, m6409, m6430, m6458, m6471 e outros

### B12. [corrigido] A tela promete "Cancele quando quiser", mas não há caminho para cancelar

- **Correção:** Pôr "Cancelar assinatura" no Perfil, levando à loja, com o que acontece com acesso e pote.
- **Pronto quando:** Cancelar está visível no cartão do plano e leva à loja sem telas de retenção obrigatórias.
- **Critérios ligados (15):** c0944, c1237, c1526, c1770, c1915, c2566, c3034, m3873 e outros

### B06. [corrigido] O dinheiro aparece como "LIBERADO" e "doado" antes de haver repasse, inclusive com R$ 0,00 em teste

- **Correção:** Separar os estados: treino registrado, valor elegível, aprovado no fechamento, repassado e comprovado; certificado final só depois do repasse.
- **Pronto quando:** Cada valor mostra um estado com data; em teste ou antes do repasse não há carimbo LIBERADO nem "doados".
- **Critérios ligados (11):** c0667, c0843, c1666, c3826, m4878, v0406, v0601, v0602 e outros

### B19. [corrigido] Rosa sobre papel tem contraste de 2,97 a 3,18, abaixo de 4,5:1, justamente nos valores de dinheiro

- **Correção:** Escurecer o rosa sobre papel e subir a opacidade dos textos pendentes.
- **Pronto quando:** Todo texto normal tem 4,5:1 ou mais e texto grande tem 3:1 ou mais, medido nas telas com recibo.
- **Critérios ligados (11):** c1488, c2998, c3485, m6275, m7181, v0402, v0403, v0410 e outros

### B22. [corrigido] Muitos alvos de toque são pequenos, sobretudo no treino, usado com a mão suada e com pressa

- **Correção:** Dar 44 a 48 px de área tocável a ✓, campos, Voltar, filtros e descanso, mesmo com desenho menor.
- **Pronto quando:** Nenhum controle do treino ativo tem área tocável abaixo de 44×44 px.
- **Critérios ligados (9):** c0445, c2294, m4559, m7181, m7219, v0209, v0309, u0403 e outros

### B07. [corrigido] O divisor do mês não bate com as semanas mostradas: cumprir tudo pode não encher o pote

- **Correção:** Usar o mesmo número de treinos no divisor e no calendário, com arredondamento definido em centavos.
- **Pronto quando:** Cumprir 100% libera exatamente o teto para metas de 2 a 6 por semana em meses de 28 a 31 dias.
- **Critérios ligados (8):** c0997, c1141, c2034, c2744, v0705, v0711, u0307, f0905

### B09. [corrigido] Descartar treino e finalizar corrida não têm confirmação nem desfazer

- **Correção:** Oferecer desfazer por alguns segundos ou confirmar quando já houver dados.
- **Pronto quando:** Um toque acidental em Descartar ou Finalizar não perde séries nem quilômetros.
- **Critérios ligados (8):** c2193, m4785, m4978, v0510, v0609, u0309, u0310, u0502

### B15. [corrigido] Não há pausa por doença, lesão ou viagem; a proteção de sequência é só um número no plano

- **Correção:** Criar pausa sem justificativa detalhada e fazer a proteção funcionar, definindo o efeito no pote.
- **Pronto quando:** Pausar uma semana preserva a sequência, sem fala de culpa e com o efeito no pote explicado.
- **Critérios ligados (8):** c1915, m5025, m6409, f0405, f0606, f0701, f0704, f0804

### B49. [em parte] Falta o livro de lançamentos que liga treino, valor, fechamento, estorno e comprovante

- **Correção:** Criar lançamentos imutáveis e conciliáveis por ONG, com estorno e fechamento mensal.
- **Pronto quando:** A soma dos lançamentos do mês bate com o comprovante de cada ONG, e repetir um envio não duplica valor.
- **Critérios ligados (8):** c1061, m5634, v0713, u0101, u0308, u0311, f0904, f0905

### B16. [corrigido] Faltam limites contra excesso de treino: treinos extras rendem pontos sem teto e não há aviso de descanso

- **Correção:** Limitar pontos de extras por semana, elogiar o descanso e mostrar orientação ao detectar volume alto.
- **Pronto quando:** Acima do compromisso há teto de pontos e nenhuma mensagem empurra mais treino no mesmo dia.
- **Critérios ligados (7):** c0955, c1356, c2435, c2713, c3537, m5255, f0704

### B36. [corrigido] Carga e repetições aceitam valores absurdos, apesar de o documento prever checagem

- **Correção:** Avisar com opção de corrigir acima de limites plausíveis e fora do ranking até confirmar.
- **Pronto quando:** Digitar 9.999 kg abre um aviso e não entra em recorde nem ranking sem confirmação.
- **Critérios ligados (7):** c2337, c2351, m4978, v0718, u0303, u0309, f0803

### B20. [corrigido] Os modais não funcionam para leitor de tela e teclado

- **Correção:** Usar o elemento dialog ou role="dialog" com aria-modal, nome, foco inicial, foco preso, Esc e devolução do foco.
- **Pronto quando:** Com teclado e leitor de tela dá para abrir, usar e fechar todos os modais sem tocar no fundo.
- **Critérios ligados (6):** m7181, v0210, v0214, v0515, v0517, u0208

### B26. [corrigido] Tocar em "✓ Remover" adiciona o exercício de novo

- **Correção:** Alternar entre adicionar e remover, deixando a repetição para uma ação própria.
- **Pronto quando:** Dois toques no mesmo exercício deixam a lista como estava.
- **Critérios ligados (6):** c0445, c1488, m4785, m4978, u0304, u0315

### B24. [corrigido] Confete, pulsos e tremidas não respeitam a preferência por menos movimento

- **Correção:** Desligar ou simplificar as animações em prefers-reduced-motion.
- **Pronto quando:** Com a preferência ligada não há confete, pulso contínuo nem tremor, e a informação permanece.
- **Critérios ligados (5):** m4136, v0408, v0612, v0613, u0410

### B37. A verificação é autorrelato no aparelho e vale dinheiro; o servidor ainda não existe

- **Correção:** Validar no servidor, com regras antifraude, contestação e linguagem honesta sobre o que foi verificado.
- **Pronto quando:** Um pedido alterado no aparelho não libera valor, e a recusa tem motivo e recurso.
- **Critérios ligados (5):** c2253, c3522, c3564, f0103, f0803

### B62. Não há plano de segurança nem de resposta a incidente para dados de saúde, localização e pagamento

- **Correção:** Definir acesso mínimo, criptografia, cópias, registro e roteiro de incidente antes de coletar dados.
- **Pronto quando:** Existe documento curto com responsável, controles e prazos de comunicação.
- **Critérios ligados (5):** m6421, m6471, m6665, m6678, m6704

### B08. [corrigido] O ranking de valor tem ordem fixa e usa "Doou", termo que o próprio projeto decidiu evitar

- **Correção:** Ordenar pelo valor e chamar a aba de "Liberou".
- **Pronto quando:** Quem tem R$ 0,00 fica por último, e nenhuma tela diz que o usuário doou.
- **Critérios ligados (4):** c0655, c1666, c2167, c3364

### B23. [corrigido] O foco do teclado pode ficar invisível

- **Correção:** Criar :focus-visible próprio que não seja cortado pelo clip-path.
- **Pronto quando:** Percorrendo com Tab, o foco é visível em todos os controles, com contraste de 3:1.
- **Critérios ligados (3):** m7181, v0405, v0412

### B13. [em parte] Não há verificação de idade nem regra para menores, com assinatura, rankings e duelos

- **Correção:** Definir a idade mínima, pedir a faixa etária e tratar menores conforme LGPD e ECA Digital, com revisão jurídica.
- **Pronto quando:** Menor da idade definida não conclui cadastro sem o tratamento previsto.
- **Critérios ligados (2):** m5655, m6613

## P2: melhorias importantes

### B45. Não há métricas, dicionário de dados nem plano de experimento

- **Correção:** Definir poucas métricas de comportamento, retenção, dano e dinheiro antes do piloto.
- **Pronto quando:** Cada métrica tem definição, denominador e responsável, e todo teste tem hipótese registrada.
- **Critérios ligados (56):** c1356, c2351, c2799, c3287, c3543, m4407, m4466, m4481 e outros

### B44. Nenhuma pesquisa ou teste com usuários foi feito

- **Correção:** Fazer 5 a 8 entrevistas e testes de tarefa, e depois o piloto com pagantes.
- **Pronto quando:** Há roteiro, gravações ou notas e lista de problemas com frequência e gravidade.
- **Critérios ligados (51):** c2286, c3578, c3596, c3772, m3884, m4039, m4111, m4145 e outros

### B18. Ligas, rankings e duelos não têm opção de sair nem de esconder nome e valores

- **Correção:** Tornar a participação opcional, com apelido e privacidade por item.
- **Pronto quando:** Desligar a competição remove a pessoa das listas sem perder pote, treino ou sequência.
- **Critérios ligados (24):** c0571, c1323, c1356, c1405, c2227, c2235, c2491, c2559 e outros

### B41. Há tokens de cor e fonte, mas faltam tokens de espaço, estados e documentação dos componentes

- **Correção:** Documentar os componentes usados, com tokens semânticos, estados e limpeza de classes sem uso.
- **Pronto quando:** Cada componente tem anatomia, estados e exemplo, e cores soltas no código viram tokens.
- **Critérios ligados (22):** c2879, m4854, m5389, m5409, m5420, m5437, m5603, v0114 e outros

### B29. O plano mais caro vem primeiro e ocupa a tela; o Pro selecionado fica fora da vista

- **Correção:** Ordenar do menor para o maior ou comparar lado a lado, com o selecionado visível ao abrir.
- **Pronto quando:** Ao abrir, dá para ver nome e preço dos três planos sem rolar em 375×812.
- **Critérios ligados (17):** c0869, c0924, c0944, c1049, c1282, c1579, c1990, c2173 e outros

### B35. O app guarda a meta, mas não ajuda a planejar quando, onde e o que fazer se algo atrapalhar

- **Correção:** Oferecer um plano opcional "se X, então Y" ligado aos lembretes.
- **Pronto quando:** A pessoa cria, edita e apaga um plano em menos de 1 min, sem mudar a regra do dinheiro.
- **Critérios ligados (16):** c0599, c0836, m4333, m4746, m4948, m5139, m5146, m5209 e outros

### B57. A parte social é só disputa; não há apoio entre amigos

- **Correção:** Criar meta conjunta ou incentivo entre amigos, opcional.
- **Pronto quando:** Duas pessoas conseguem se apoiar sem placar entre elas.
- **Critérios ligados (15):** c0571, c0854, c1037, c3042, c3385, m4224, m4263, m4298 e outros

### B56. O questionário sugere 3 academias e 2 corridas para todos, inclusive iniciantes, e a meta não pode ser reduzida no mês

- **Correção:** Sugerir meta menor conforme o nível e permitir reduzir por saúde, com regra clara para o pote.
- **Pronto quando:** Quem nunca treinou vê sugestão inicial de 2 a 3 no total e pode reduzir por motivo de saúde.
- **Critérios ligados (14):** c0599, c1132, c1835, c2121, c3385, c3670, m5025, m5092 e outros

### B46. O vocabulário varia: liberou, doou, repasse e pago; dias ou vagas da semana ("fica salvo para este dia")

- **Correção:** Criar um glossário curto e revisar todos os textos.
- **Pronto quando:** Cada conceito tem um só termo em todas as telas e no documento.
- **Critérios ligados (13):** c1424, c2167, c2400, m4369, m5001, m5603, v0506, u0102 e outros

### B55. Não há estados de sem conexão, sincronizando e falha de envio

- **Correção:** Definir fila local, aviso de pendência e reenvio.
- **Pronto quando:** Treino feito sem internet aparece como pendente e é confirmado depois, uma única vez.
- **Critérios ligados (13):** c3826, v0601, v0604, v0605, v0606, v0607, v0617, v0709 e outros

### B28. O gráfico de 12 semanas passa da altura com mais de 3 treinos e não tem eixo, datas nem alternativa em texto

- **Correção:** Escalar pelo maior valor ou pela meta, com rótulos, linha de meta e resumo em texto.
- **Pronto quando:** Com 6 treinos a barra cabe no cartão e cada semana pode ser lida em texto.
- **Critérios ligados (12):** m5894, v0404, v0701, v0703, v0704, v0707, v0708, v0716 e outros

### B25. Em 320 px o placar corta o rival, e as fontes em px não seguem o tamanho de texto do sistema

- **Correção:** Empilhar o placar em telas estreitas e usar unidades relativas.
- **Pronto quando:** Em 320 px e com texto a 200% nada é cortado nem exige rolagem lateral.
- **Critérios ligados (11):** c1990, m5894, v0203, v0204, v0205, v0213, v0215, v0303 e outros

### B30. "AO VIVO", "mais escolhido", "Termina em 3d 4h" e "1.000 treinos" são números fictícios em tela

- **Correção:** No app real, usar só dados reais com horário de atualização; sem dado, esconder.
- **Pronto quando:** Cada número social tem fonte e hora, e nenhum selo aparece sem dado que o sustente.
- **Critérios ligados (11):** c0544, c1791, c2510, c2566, c2763, c2894, m4224, m4640 e outros

### B47. Não há ajuda nem contato

- **Correção:** Criar ajuda curta com dinheiro, treino que não contou e assinatura, e um contato.
- **Pronto quando:** A pessoa acha resposta ou contato a partir do Perfil e do treino recusado.
- **Critérios ligados (10):** c0822, c2253, c2400, c3522, m4282, m4609, m5634, m5708 e outros

### B51. O percentual de confiança da IA não é calibrado e o modelo só foi testado em fotos públicas

- **Correção:** Trocar por faixas (provável, incerto) ou calibrar com fotos novas do fluxo real.
- **Pronto quando:** Com 50 ou mais fotos novas, a faixa mostrada corresponde ao acerto medido.
- **Critérios ligados (10):** c1872, c3364, c3578, m4355, m6067, m6091, m6146, m6180 e outros

### B31. A espera de 2,7 s em "Montando seu plano…" é artificial

- **Correção:** Mostrar o resultado quando estiver pronto, ou usar uma transição curta sem simular trabalho.
- **Pronto quando:** O tempo de espera é o do cálculo, com no máximo 1 s de transição.
- **Critérios ligados (7):** c0736, c1545, c2267, c2381, c2566, m6258, v0603

### B32. Pessoa nova começa com sequência, pontos, medalhas e histórico que não são dela

- **Correção:** Criar o estado real de primeiro dia: tudo em zero e um próximo passo claro.
- **Pronto quando:** Após o questionário, sequência, pontos, estatísticas e certificado mostram início, sem dado fictício.
- **Critérios ligados (7):** c2034, c3340, m4039, m5894, v0605, v0709, u0211

### B63. O certificado não deixa escolher o que aparece e o compartilhamento é simulado

- **Correção:** Permitir esconder valor, sequência e posição, com prévia antes de compartilhar.
- **Pronto quando:** A imagem gerada é igual à prévia e só contém o que a pessoa marcou.
- **Critérios ligados (7):** c0655, c2227, c2235, c3461, v0415, v0616, v0719

### B34. Não há fluxo de volta depois de semanas sem treinar

- **Correção:** Receber com uma tela curta de recomeço, meta menor sugerida e sem cobrança pelo passado.
- **Pronto quando:** Após 14 dias sem treino, a volta oferece um primeiro treino curto e nenhuma mensagem de culpa.
- **Critérios ligados (6):** c1533, m5078, f0303, f0404, f0405, f0406

### B39. O botão Voltar do aparelho e links diretos não funcionam: não há histórico de navegação

- **Correção:** Integrar telas e modais ao histórico e dar endereço às principais.
- **Pronto quando:** Voltar do sistema fecha o modal ou volta uma tela, sem sair do app.
- **Critérios ligados (6):** c2307, m4785, v0214, u0204, u0205, u0206

### B38. Não há histórico de treinos nem evolução por exercício

- **Correção:** Criar histórico com edição e evolução simples da própria pessoa.
- **Pronto quando:** A pessoa encontra um treino antigo e vê a evolução de um exercício em até 3 toques.
- **Critérios ligados (5):** c2425, c2525, m5092, v0717, f0302

### B42. Só existe tema escuro e não há suporte a contraste aumentado ou cores forçadas

- **Correção:** Testar cores forçadas e contraste aumentado; decidir sobre tema claro para uso sob sol.
- **Pronto quando:** Em cores forçadas todos os controles e estados continuam distinguíveis.
- **Critérios ligados (5):** v0111, v0403, v0407, v0408, u0408

### B50. Só há academia e corrida, com três limitações; pessoas com deficiência ficam sem modalidade adequada

- **Correção:** Incluir modalidades adaptadas, como cadeira de rodas e mobilidade, com registro próprio.
- **Pronto quando:** Uma pessoa que não corre nem anda consegue criar meta, registrar e liberar valor.
- **Critérios ligados (5):** c0836, c3232, m7191, m7219, f0705

### B27. As barras de parciais da corrida quase não variam, porque o cálculo do mínimo sempre usa 1

- **Correção:** Corrigir o cálculo e mostrar o ritmo em escala legível com legenda.
- **Pronto quando:** Parciais de 330 s e 350 s têm barras visivelmente diferentes e a legenda diz se maior é mais rápido.
- **Critérios ligados (4):** v0703, v0707, u0411, f0203

### B53. A escolha da ONG mostra só nome e causa

- **Correção:** Incluir o que a ONG faz, CNPJ, como usa o dinheiro e link dos comprovantes.
- **Pronto quando:** Cada ONG tem uma página com esses dados antes da escolha.
- **Critérios ligados (4):** c2146, m4878, v0109, f0903

### B48. A disputa entre ONGs pelo total favorece times com mais membros

- **Correção:** Emparelhar por tamanho ou usar média por membro ativo, com a regra visível.
- **Pronto quando:** A regra aparece na tela, e um time menor consegue vencer numa simulação.
- **Critérios ligados (3):** c1061, c1996, f0604

### B52. Fontes e bibliotecas de IA vêm de servidores de terceiros

- **Correção:** Empacotar fontes e bibliotecas no app.
- **Pronto quando:** Sem internet, as fontes carregam, e o uso normal não chama terceiros.
- **Critérios ligados (3):** m6665, v0311, v0312

### B40. Não há tratamento de áreas seguras (entalhe e barra de gestos)

- **Correção:** Usar env(safe-area-inset-*) na web e as áreas seguras nativas no app.
- **Pronto quando:** Em aparelhos com entalhe, nada fica sob a câmera ou a barra de gestos.
- **Critérios ligados (2):** v0206, v0215

### B64. Há textos de 9,5 a 11 px no certificado e em rótulos

- **Correção:** Usar no mínimo 12 px em informação útil.
- **Pronto quando:** Nenhum texto informativo fica abaixo de 12 px a 375 px de largura.
- **Critérios ligados (2):** v0302, u0405

## P3: quando der

### B43. Logo, ícone do app, mascote final e registro do nome ainda não existem

- **Correção:** Contratar ilustração final, testar o ícone em tamanho pequeno e pesquisar a marca no INPI.
- **Pronto quando:** Ícone reconhecível a 48 px, marca pesquisada e guia de uso curto.
- **Critérios ligados (7):** c1338, m5591, m5596, v0102, v0103, v0110, v0114

### B54. O valor em reais não é ligado a um efeito concreto

- **Correção:** Mostrar equivalência só com dado fornecido pela ONG e data.
- **Pronto quando:** A equivalência tem fonte e não promete resultado individual.
- **Critérios ligados (5):** c0843, c1227, c1254, c2497, c3275

### B60. Alguns botões só mostram "No app real…"

- **Correção:** Completar ou esconder esses botões antes de testar com usuários.
- **Pronto quando:** Nenhum botão visível no teste termina em aviso de protótipo.
- **Critérios ligados (3):** c3422, m4640, v0616

### B59. Vibração não pode ser desligada

- **Correção:** Criar opção para vibração e som.
- **Pronto quando:** Desligar no Perfil silencia todos os retornos táteis.
- **Critérios ligados (1):** v0614
