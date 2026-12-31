# Regras de dados

Atualizado em 31/12/2026. Este documento descreve o que o código faz e o que ainda precisa ser decidido. Não substitui a política de privacidade nem o parecer de um advogado de proteção de dados (LGPD).

## Princípios

1. **Fica no aparelho.** Só sai o que a pessoa mandou ou o que um recurso precisa para funcionar.
2. **O mínimo.** Dado sem uso não é pedido.
3. **Sem venda e sem anúncio.** O Pote não vende dados nem os usa para publicidade.
4. **A pessoa manda.** Ver, exportar e apagar ficam a poucos toques.

## O que o Pote guarda

| Dado | Para quê | Onde fica | Quando some |
|---|---|---|---|
| Nome e sobrenome, objetivo, experiência, se grava os treinos e se treina com personal ou é personal | Personalizar o app | Aparelho | Ao excluir a conta |
| Treinos, metas, semana e notificações | Funcionamento do app | Aparelho | Ao excluir a conta |
| Trajeto de corrida, caminhada e bicicleta | Distância, ritmo e mapa | Aparelho | Com o treino ou a conta |
| **Data de nascimento, altura, peso, peso desejado e sexo** | Confirmar os 18 anos e calcular a meta de calorias e de macros. O peso desejado é opcional | Aparelho | Com a conta. Altura, peso e sexo da meta mudam em Calorias |
| **Limitações físicas** (dado sensível) | Revisar o treino antes de começar | Aparelho, só com autorização | Em "Apagar dados de saúde" ou com a conta |
| Refeições, peso (com a data de cada anotação), altura e meta de calorias | Contar calorias e mostrar a mudança do peso | Aparelho | Ao excluir a conta |
| Fotos da Minha Academia | Reconhecer aparelhos | Aparelho. O reconhecimento também roda nele | Ao excluir o aparelho cadastrado ou a conta |
| Plano e ONG escolhida | Regras do pote | Aparelho | Ao excluir a conta |
| Cópia na nuvem (opcional) | Recuperar em outro celular | Servidor, criptografada antes de sair | Ao desligar a nuvem ou excluir a conta |
| Resumo para o personal (opcional) | O personal ver treinos feitos e cargas | Servidor, criptografado antes de sair | Ao parar de compartilhar ou excluir a conta. Sem uso, deixa de abrir em 90 dias |
| Lista de alunos de quem é personal (nome e código do link) | Abrir o resumo de cada um | Aparelho do personal, fora da cópia e da exportação dos códigos. O resumo não fica guardado | Ao parar de acompanhar ou excluir a conta |

Peso, refeições e trajetos também revelam hábitos e saúde. Eles recebem o mesmo cuidado das limitações físicas.

## O que sai do aparelho

| Para onde | O que vai | Quando |
|---|---|---|
| Servidor da nuvem | Pacote criptografado, número da cópia e prova. **As fotos da Minha Academia não entram** | Só se a pessoa ligar a nuvem |
| Servidor da nuvem, para o personal | Resumo criptografado: primeiro nome, treinos dos últimos 90 dias (dia, duração, distância, séries) e cargas. **Não vão** peso, saúde, calorias, trajeto, plano nem pote | Só depois de a pessoa autorizar, até ela parar |
| Treino por link | O treino vai dentro do endereço, depois do `#`, que não é enviado a servidor. Quem recebe o link lê | Só quando a pessoa envia |
| Servidor do prato (Cloudflare Workers AI) | Foto reduzida, plano e um número sorteado do aparelho. A foto não é guardada pelo Pote | Só ao fotografar prato ou rótulo |
| Open Food Facts | Só o código de barras | Só ao buscar um código |
| OpenFreeMap (mapas) | Endereço de internet e a região do mapa mostrada. O trajeto não é enviado: o encaixe nas ruas é feito no aparelho | Ao abrir um treino com mapa |
| jsDelivr, Google Fonts e Hugging Face | Endereço de internet | Ao carregar mapa, leitor de código, fontes e o reconhecimento de aparelhos |
| Reconhecimento de voz do sistema | O áudio pode ser processado pela Apple, pelo Google ou pelo navegador | Só ao descrever por voz |
| Compartilhar recibo ou exportar dados | O arquivo que a pessoa escolheu | Só quando ela toca no botão |

Hoje os dois servidores ainda não estão publicados, então a nuvem e a foto real do prato estão desligadas.

## Regras por tipo de dado

**Saúde.** Pede autorização própria, separada dos termos. Não vai para ligas, times ou recibos. Apagar é tão fácil quanto autorizar.

**Localização.** Só com o app aberto e durante a atividade. O recibo compartilhado mostra o desenho do trajeto apenas se a pessoa ligar essa opção. Falta esconder o começo e o fim do trajeto, que costumam ser a casa da pessoa.

**Fotos.** O servidor do prato não grava a imagem. O contrato com o fornecedor de IA precisa confirmar que ela não é usada para treinar modelos.

**Dinheiro.** O Pote nunca vê número de cartão: a loja cobra. O valor doado sai da contagem de treinos, sem expor o treino de ninguém para a ONG.

**Ligas e times.** Hoje os colegas são de exemplo. Com gente de verdade, participar será uma escolha, com o nome que a pessoa quiser.

## Prazos

| Dado | Prazo |
|---|---|
| Contagem de fotos por aparelho | 2 dias (já é assim) |
| Cópia na nuvem de quem sumiu | **Decidir.** Sugestão: avisar e apagar após 24 meses sem uso |
| Registros técnicos do servidor | **Decidir.** Sugestão: 30 dias, sem conteúdo |
| Registros de pagamento e doação | O prazo que a lei fiscal pedir. Confirmar com o contador |

## Direitos da pessoa

| Direito | Onde |
|---|---|
| Ver e levar os dados | Perfil, Privacidade e dados, **Exportar meus dados** |
| Corrigir | No próprio item (nome, metas, refeições) |
| Retirar a autorização de saúde | Perfil, Mais ajustes, Dados de saúde |
| Apagar tudo | Fim do Perfil, **Excluir conta e dados** |
| Falar com alguém | Contato de privacidade: **a definir antes do lançamento** |

## Dados de teste

Contas de exemplo, três anos simulados, colegas, valores, ONGs e avaliações de usuários são inventados. Nada disso vai para o app final. Dados de pessoas reais nunca entram em testes, exemplos ou no repositório.
