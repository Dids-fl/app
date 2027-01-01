# Regras de design da Apple (HIG) para o Pote

Resumo próprio, feito em 31/12/2026 com a leitura do guia oficial em inglês (173 páginas baixadas; mudança mais recente em 28/10/2026). O texto da Apple não é copiado aqui: em dúvida, vale a página oficial de cada linha. As outras plataformas da Apple ficaram de fora.

As regras do dono do app vêm primeiro. Quando uma delas é diferente do guia, a tabela "Diferenças" avisa.

## O que mudou no guia em 2026

| Data | Página | Resumo |
|---|---|---|
| 08/06 | [Princípios de design](https://developer.apple.com/design/human-interface-guidelines/design-principles) | Voltaram: propósito, autonomia, responsabilidade, familiaridade, flexibilidade, simplicidade e capricho, entre outros |
| 24/03 | [Folhas](https://developer.apple.com/design/human-interface-guidelines/sheets) | Nova posição dos botões: cancelar no começo do topo, concluir no fim |
| 09/09 | [Marca](https://developer.apple.com/design/human-interface-guidelines/branding) | A cor da marca aparece pouco: ação principal, estado e aba escolhida |
| 09/09 | [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) | Revisão geral |
| 09/09 | [iPhone Duo](https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo) | Página nova, sobre o iPhone de duas telas |
| 28/10 | [Ícone do app](https://developer.apple.com/design/human-interface-guidelines/app-icons) | Formatos: imagem simples ou em camadas (Icon Composer) |

## Regras que valem para o Pote

**Cor** ([Color](https://developer.apple.com/design/human-interface-guidelines/color), [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode))
- Uma cor, um significado. Texto que não se toca não usa a cor dos botões, nem uma parecida.
- A cor nunca é a única pista: vai com ícone, forma ou palavra. Pares difíceis para daltônicos: vermelho e verde, azul e laranja.
- Toda cor tem versão clara, escura e de contraste aumentado.
- Só a ação principal tem fundo colorido; os outros botões da tela ficam neutros.
- Contraste: 4,5 no mínimo; nas cores próprias, tentar 7, principalmente em texto pequeno.
- No escuro, o que está mais alto fica mais claro.
- Testar no sol e no escuro, em mais de um aparelho.

**Texto e toque** ([Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography))
- Texto comum de 17 pt e nunca menor que 11 pt. Deve aguentar aumento de 200%.
- Área de toque de 44 por 44 pt.
- Todo gesto tem um botão que faz o mesmo.
- Evitar avisos importantes que somem sozinhos.
- Com movimento reduzido, trocar deslocamento por aparecer e sumir.

**Botões, abas e folhas** ([Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars), [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets))
- Botão próprio precisa de estado apertado.
- A escolha preferida se destaca pelo estilo, não pelo tamanho.
- Ação que apaga nunca é o botão principal.
- Abas servem para navegar, têm nome curto e não somem nem ficam desligadas.
- Uma folha por vez, que também fecha arrastando.
- Vidro (Liquid Glass) só em controles e navegação, nunca no conteúdo.

**Treino e saúde** ([Workouts](https://developer.apple.com/design/human-interface-guidelines/workouts), [Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings))
- Durante o treino, nada que distraia; letras grandes, contraste alto e controles fáceis de achar.
- O treino em andamento tem visual próprio, e no fim aparece um resumo.
- Sessão de poucos segundos é descartada ou o app pergunta.
- Os anéis de Atividade da Apple só mostram Movimento, Exercício e Em pé. Nossos anéis de semana e de macros não podem imitar aquele desenho nem aquelas cores.

**Entrada e conta** ([Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding), [Managing accounts](https://developer.apple.com/design/human-interface-guidelines/managing-accounts), [Launching](https://developer.apple.com/design/human-interface-guidelines/launching))
- Apresentação curta, que ensina fazendo.
- Pedir a conta o mais tarde possível e explicar o motivo.
- Excluir a conta dentro do app, avisar quando termina e que a assinatura continua até ser cancelada.
- Ao reabrir, voltar para onde a pessoa estava. A tela de carregamento não leva texto nem marca.

**Movimento e vibração** ([Motion](https://developer.apple.com/design/human-interface-guidelines/motion), [Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics))
- Movimento só com motivo, curto, e que não obrigue a esperar.
- Vibração curta, sempre com o mesmo sentido e junto de um sinal visual.

## Diferenças entre o app e o guia

| Ponto | App hoje | Guia | Situação |
|---|---|---|---|
| Aviso e dinheiro no escuro | Cores separadas desde 31/12/2026: aviso na cor do texto, doação em prata | Uma cor, um significado | Feito |
| Contraste aumentado do iPhone | Cores próprias nos dois temas desde 31/12/2026 | Oferecer uma versão com mais contraste | Feito; falta olhar em um iPhone |
| Escolha de tema no Perfil | Igual ao celular, claro ou escuro | Evitar escolha dentro do app | Decisão do dono |
| Texto comum | 16 px | 17 pt | Decisão do dono: três tamanhos (16, 21 e 34) |
| Ícone | Uma imagem | Em camadas dá mais controle | Opcional, precisa de um Mac |

Esta comparação foi feita no código. Falta olhar o app instalado em um iPhone.
