# Mapa de ameaças

Atualizado em 23/12/2026. Mostra o que pode dar errado, o que já protege e o que falta. As notas são uma avaliação nossa, feita lendo o código. Não houve teste de invasão.

O repositório é público, por isso este mapa fala de riscos e proteções, sem passo a passo de ataque.

## O que vale proteger

1. Saúde, refeições, peso e trajetos.
2. O código de recuperação.
3. O dinheiro das doações e a confiança nele.
4. A conta das lojas, da Cloudflare e do GitHub.
5. O limite grátis da IA.

## Por onde os dados passam

```mermaid
flowchart LR
  P[Pessoa] --> A[App no celular]
  A --> L[(Dados no aparelho)]
  A -- pacote criptografado --> N[Servidor da nuvem]
  N --> D[(Banco D1)]
  A -- foto reduzida --> F[Servidor do prato]
  F --> IA[IA da Cloudflare]
  A -- código de barras --> O[Open Food Facts]
  A -- região do mapa --> M[OpenFreeMap]
  G[GitHub Pages] -- página do app --> A
```

Cada seta é uma fronteira: do outro lado, nada é confiável até ser conferido.

## Ameaças

Risco = chance × estrago, depois das proteções de hoje.

| # | O que pode acontecer | Já protege | Falta | Risco |
|---|---|---|---|---|
| 1 | Alguém pega o celular desbloqueado e lê treinos, saúde e o código da nuvem | Bloqueio do próprio celular | Código no cofre do sistema; bloqueio opcional por rosto ou digital | Médio |
| 2 | Texto malicioso em nome, treino ou arquivo de cópia vira código na tela | Textos passam por `esc()`; a cópia é conferida e pede confirmação; a política de conteúdo (CSP) bloqueia código de fora da lista | Conferência completa da cópia | Médio |
| 2b | Um link de treino montado para enganar põe texto malicioso, exercício falso ou um pacote enorme | Tudo é conferido de novo ao abrir, com limites de tamanho; nada entra sem a pessoa tocar em Adicionar | Avaliar limite de links por dia | Baixo |
| 2c | O link de acompanhamento cai na mão de outra pessoa | O link só lê, sem saúde nem lugar; parar de compartilhar apaga na hora | Mostrar ao aluno quantas pessoas abriram | Médio |
| 3 | Uma biblioteca de fora é adulterada | Versões fixas | Hospedar junto do app ou conferir a integridade | Médio |
| 4 | Invasão do GitHub troca a página que o app abre | Histórico do Git | Verificação em duas etapas, proteção do ramo principal e app final com a página embutida | **Alto** |
| 5 | O app nativo abre uma página que não é do Pote e ela usa a ponte com o celular | A ponte aceita só tipos conhecidos | Aceitar só o endereço oficial, na navegação e nas mensagens | **Alto** |
| 6 | O banco da nuvem vaza | Conteúdo criptografado no aparelho; o servidor não tem a chave | Alerta de acesso incomum | Baixo |
| 7 | Alguém tenta adivinhar um código de recuperação | 120 bits sorteados; mesma resposta para erro e cópia inexistente | Limite de pedidos por origem | Baixo |
| 8 | A pessoa é enganada e entrega o código | Aviso na tela para não mostrar a ninguém | Reforçar que o suporte nunca pede o código | Médio |
| 9 | Dois celulares gravam ao mesmo tempo e um apaga o outro | Número de versão; o app pergunta qual vale | Guardar a versão anterior por alguns dias | Baixo |
| 10 | Uso automático esgota a IA ou enche o banco | Teto diário geral, limite por aparelho, tamanho máximo | Conta conferida pelo servidor e limite por origem | **Alto** |
| 11 | Alguém libera recursos pagos sem pagar | Nada: o protótipo não cobra | Plano conferido com a loja, no servidor | **Alto** |
| 12 | Treinos inventados enchem o pote | Tempo mínimo, séries completas, dias combinados e teto mensal | Regras no servidor e revisão de casos fora do comum | **Alto** |
| 13 | O valor mostrado não bate com o que foi doado | Regras testadas; textos dizem quem doa e quando | Conciliação mensal, comprovante público e contrato com a ONG | **Alto** |
| 14 | O trajeto compartilhado revela a casa da pessoa | O trajeto só entra no recibo se ela ligar | Esconder começo e fim do trajeto | Médio |
| 15 | A foto do prato mostra rosto ou documento | A foto não é guardada pelo Pote | Aviso antes da primeira foto e contrato com o fornecedor | Médio |
| 16 | A IA erra e a pessoa segue como conselho de saúde | Diz que é estimativa, deixa corrigir e esconder calorias | Revisão de textos por nutricionista | Médio |
| 17 | O app incentiva treinar demais ou comer de menos | Pausa sem culpa, aviso de descanso, opção sem calorias | Teste com pessoas e revisão por profissional | Médio |
| 18 | Exclusão por engano | Segurar o botão, aviso claro e exportação ao lado | Nada urgente | Baixo |
| 19 | Servidor fora do ar | Treinos funcionam no aparelho; nada é apagado se a nuvem falhar | Aviso de queda para a equipe | Baixo |
| 20 | Menor de idade usa o app | Data de nascimento e bloqueio | Forma de conferência com parecer jurídico | Médio |

## Ordem sugerida

1. **Antes de qualquer pessoa de fora testar:** 4 e 5.
2. **Antes de ligar os servidores:** 10.
3. **Antes de cobrar:** 11, 12 e 13.
4. **Antes de abrir ao público:** 1, 2, 3, 8, 14, 15, 16, 17 e 20.

## Quando rever

- Ao ligar um servidor, conta de verdade, pagamento ou liga com pessoas.
- Ao mandar um tipo novo de dado para fora do aparelho.
- Depois de qualquer incidente. No mínimo, a cada 6 meses.
