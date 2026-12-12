# Auditoria de fluxos do Pote

Rodada de 12/12/2026. A implementação do protótipo serviu de base para a auditoria. Os arquivos desta rodada são a suíte, o ambiente de teste e este relatório.

## Resultado

- 100 cenários automatizados, com 91 aprovados e 9 falhas que correspondem a 8 quebras de fluxo.
- A matriz de navegação inclui 30 combinações de plano, tema e estado de sessão. São três planos, dois temas e cinco estados. Cada combinação percorre as cinco abas.
- A suíte testa Academia, Corrida, Caminhada, Bicicleta, Pilates, Natação, Funcional e Dança fitness. Corrida e Caminhada compartilham a meta.
- No navegador, as cinco abas foram abertas nos dois temas, com 390 px de largura no app. Os dois achados novos foram reproduzidos na interface. O console ficou sem erros e a conta de exemplo foi restaurada.

## Revalidação após as correções

Os 100 testes passaram, inclusive o caso que salva uma sessão parcial, recarrega, verifica o histórico, a meta e o pote e inicia outra modalidade. No navegador, as oito reproduções foram retestadas. O cadastro Básico fechou sete de sete metas, com corrida e caminhada exercitadas separadamente entre os cenários. Na assinatura simulada, a primeira corrida de exemplo acrescentou R$ 0,04 à ONG de início, e a sessão parcial posterior manteve o saldo em R$ 0,33.

### Séries registradas, Pote e agenda

A suíte passou a ter 105 testes, todos aprovados. Os cinco novos cenários cobrem edição de série já feita, regra do Pote no teste grátis, selo Hoje depois de Pular, nomes de cópias e restauração da ordem ao remarcar várias atividades. Os cinco também foram reproduzidos após a correção no navegador. A jornada geral passou pelas cinco abas e registrou treinos nas sete modalidades, com Corrida e Caminhada em sessões separadas.

## Como repetir

Na raiz do repositório, execute o comando abaixo com o Node já instalado. A suíte usa apenas módulos nativos do Node.

~~~powershell
node --preserve-symlinks --preserve-symlinks-main --test-reporter=tap ./prototipo-pote-em-movimento/fluxos.test.cjs
~~~

Para rodar só os testes da agenda, acrescente a opção --test-name-pattern="Agenda" antes do caminho. A execução completa retorna código 1 enquanto houver testes em vermelho. Cada teste tem um estado isolado. Os casos de recarregamento reaproveitam apenas o armazenamento e o relógio do próprio cenário.

## Quebras reproduzidas

| # | Fluxo | Passos e resultado observado | Resultado esperado |
|---|---|---|---|
| 1 | Editor de ficha → Desfazer | Remova Abdominal supra, mude as repetições de Leg press para 17 e toque em Desfazer. O abdominal volta, mas Leg press perde a edição posterior. Variante com Cancelar. Mude Leg press para 17, remova o abdominal, cancele o editor e toque no aviso Desfazer. A edição cancelada reaparece ao reabrir a ficha. | Desfazer afeta apenas a remoção dentro da edição em andamento. Cancelar encerra a possibilidade de recuperar mudanças daquele rascunho. |
| 2 | Minha semana → Desfazer troca de ficha | Na conta de exemplo, programe Pilates no domingo às 09:00. Agende uma cópia de Pedal contínuo para o mesmo domingo pelo seletor de dias da ficha. Em Minha semana, mude o alarme de Pilates para 10:15 e salve. Toque em Desfazer enquanto o aviso da troca de ficha está visível. O pedal volta à ficha anterior e o alarme de Pilates volta indevidamente às 09:00. | O alarme posterior continua às 10:15, e a ficha de bicicleta volta ao valor anterior. |
| 3 | Cadastro → Sua semana → Escolher outros dias | Selecione sábado e domingo. Na sugestão, mova Pilates para o primeiro lugar de domingo e programe o alarme para 08:50. Toque em Escolher outros dias, mantenha sábado e domingo e monte a semana novamente. O alarme desaparece e a ordem da sugestão substitui a ordem editada. | Voltar pelos mesmos dias preserva a agenda já editada. |
| 4 | Treino → Encerrar sessão parcial | Inicie Academia, registre uma série e toque em Finalizar. O app só oferece Continuar treino. As outras modalidades ficam inacessíveis enquanto a sessão estiver aberta. Descartar treino avisa que a série registrada será apagada. | A pessoa consegue encerrar a sessão e guardar o que executou, com a regra de crédito da meta e do pote aplicada separadamente. |
| 5 | Treino → Carga planejada | Digite −5 kg na primeira série de Leg press e salve. A ficha carrega com −5 kg, e só ao marcar a série aparece o erro de carga. | O editor identifica o valor inválido antes de salvar a ficha e indica o campo a corrigir. |
| 6 | Minha semana → Desmarcar e remarcar | No domingo com Corrida / caminhada, Pilates e Funcional nessa ordem, desmarque Pilates e remarque sem usar as setas. O alarme do Pilates fica guardado, mas a atividade vai para o fim. Salvar confirma a ordem diferente. | Desfazer a escolha da atividade no rascunho recupera sua posição anterior. |
| 7 | Novo treino → Nome automático | Crie e salve Meu treino 1 e Meu treino 2 em Bicicleta. Remova Meu treino 1. Ao criar e salvar outra ficha com o nome sugerido, Meus treinos passa a ter dois cartões chamados Meu treino 2. | O nome sugerido fica disponível e distingue a ficha nova das existentes. |
| 8 | Progresso → Carga no Básico → Ver planos | Abra a oferta do Pro a partir de Carga. O botão de voltar sai da oferta e leva ao Perfil. A pessoa precisa navegar de novo para Progresso e reencontrar Carga. | O botão de voltar retorna à seção Carga quando a oferta foi aberta por ela. |

Os itens 1 a 8 têm testes na suíte. O item 1 tem dois testes independentes. Os itens 2 e 7 foram descobertos pela expansão da auditoria e confirmados no navegador nesta rodada. Os outros seis casos já haviam sido reproduzidos na rodada anterior e voltaram a falhar na suíte.

## Escopo por ação e estado

| Área | Transições verificadas |
|---|---|
| Cadastro e Perfil | Idade, metas, validação do mínimo, agenda sugerida e reaberta, limitações, revisão de metas, troca de ONG, pausa e oferta de plano. |
| Início e Minha semana | Sessão prevista, iniciada, concluída ou pulada, escolha de ficha com lista vazia, ordem, alarme por horário e modalidade, virada da semana, rascunho, persistência, saída com alterações e Desfazer. |
| Editor e Explorar | Criar, cancelar, editar, validar séries e etapas, adicionar recomendação, agendar, remover e recuperar ficha, nomes automáticos e limite do Básico. |
| Sessões e Progresso | Início e finalização de todas as modalidades, revisão, condição mínima, sessão extra, etapas e retorno, gravação ativa ou pausada, navegação, recarregamento, histórico, séries anteriores e consolidação das metas. |
| Impacto | Teste grátis antes e depois da expiração, atribuição à ONG da sessão, soma do pote, teto, comprovante e certificado por ONG. |
| Minha academia | Rascunho manual, tentativa de sair, recarregamento, restauração e descarte. |

O ambiente automatizado carrega as ações e os renderizadores reais do protótipo com DOM, IndexedDB, localStorage e relógio simulados. Os testes de navegador complementam esse ambiente com a interface real. Câmera, reconhecimento de fotos reais, vibração, disparo de notificações e integrações reais de loja e repasse ficaram fora da rodada.
