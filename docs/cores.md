# Cores do app

Como as cores do Pote funcionam, por que o tema claro usa tons diferentes do escuro e como recalcular. Os valores ficam em `prototipo-pote-em-movimento/estilo.css`, com cópia em `tokens.json` para o app nativo.

## O que cada cor quer dizer

| Cor | Significado |
|---|---|
| Laranja | O que dá para tocar |
| Amarelo | Progresso |
| Prata | Doação |
| Vermelho | Erro e exclusão |
| Cinza | O resto, sempre neutro, sem tom de outra cor |

Calorias e macros têm cores próprias (`--cal-*`), por decisão do dono.

## Por que os tons mudam de um tema para o outro

O tema escuro é a referência: foi nele que a paleta foi escolhida. O olho compara cada cor com o que está em volta. No fundo claro, a mesma cor parece mais escura e mais apagada. Para ser vista igual, ela precisa ser mais viva no claro. Até 31/12/2026 o app fazia o contrário com o laranja, que ficava amarronzado, e o amarelo dos textos virava oliva.

## O cálculo

O script `docs/cores-equivalentes.cjs` usa o CAM16 (Li e outros, 2017), um modelo que descreve como uma cor é vista conforme o fundo, em claridade, intensidade e matiz. Ele mede a cor sobre o cartão do tema escuro (`#1E1E1E`) e procura a cor da tela que fica mais perto dela sobre o fundo do tema claro.

| Cor | Escuro | Claro antigo | Equivalente | No app | Distância antiga | Distância nova |
|---|---|---|---|---|---|---|
| Laranja | `#FC9850` | `#D56D0B` | `#FF880D` | `#FF880D` | 33 | 17 |
| Amarelo, nas formas | `#F8D556` | `#F8CF3A` | `#FFDA07` | `#FFDA07` | 15 | 6 |
| Prata | `#E6E6E6` | `#5C5C5C` | `#EEEEEE` | degradê de `#8C8C8C` a `#525252` | 68 | sem equivalente legível |

Distância menor quer dizer mais parecido. O laranja para em 17 porque já está no limite das cores que uma tela comum mostra.

Para recalcular as três cores, ou qualquer outra:

```
node docs/cores-equivalentes.cjs
node docs/cores-equivalentes.cjs "#38BDF8"
```

## Como isso vira tela no tema claro

As cores equivalentes são claras demais para texto no branco: o laranja tem contraste 2,4 e o amarelo 1,4, e texto precisa de 4,5. Por isso a forma recebe o tom calculado, e a letra laranja usa um tom um pouco mais fechado, `#D96500`, ainda vivo. O que é laranja no escuro é laranja no claro, e nada vira cartão preto: foi decisão do dono em 01/01/2027, depois de ver no celular uma versão com links e aba em grafite e a doação num cartão grafite.

| Onde | Como fica | Token |
|---|---|---|
| Botão principal | Fundo laranja, letra grafite (contraste 7,8) | `--acao`, `--txacao` |
| Link e ícone que se toca | Laranja `#D96500` | `--foco` |
| Aba escolhida | Ícone e nome em laranja, fundo cinza-claro, como no escuro | `--foco`, `--suave` |
| Texto de progresso | Grafite | `--dado` |
| Anel, barra, bolinha e selo | Amarelo com contorno dourado | `--dado-f`, `--dado-c` |
| Linha e borda de progresso | Dourado (contraste 3,5 no branco; forma precisa de 3) | `--dado-l` |
| Certo de tarefa feita | Disco amarelo com o traço em grafite | `--ok-f`, `--ok` |
| Valor grande da doação | Prata polida, mais escura que a do tema escuro para dar leitura | `--prata` |
| Valor pequeno de doação | Prata um pouco mais escura | `--prata-p` |

No tema escuro, `--dado`, `--dado-l` e `--dado-f` são o mesmo amarelo, e o contorno e o disco são transparentes.

**Leitura do laranja em letra:** `#D96500` tem contraste 3,6 no branco, 3,2 no fundo da página e 3,0 na aba escolhida. Passa no mínimo de 3 para ícone e forma, mas fica abaixo dos 4,5 recomendados para texto comum. Foi uma troca consciente: um laranja que passasse de 4,5 ficaria amarronzado. Para compensar, link tem peso 600 e sublinhado, e a aba tem ícone e fundo. Quem liga Aumentar Contraste no celular recebe `#A25516`, que passa de 4,5.

**Barra de abas do iPhone:** é do sistema. O app avisa o iPhone qual tema usar (`Appearance.setColorScheme`, em `PoteWeb.tsx`), senão ela segue o tema do celular e fica cinza com ícones brancos dentro do app claro.

## Regras ao mexer

- Cor nova entra primeiro no tema escuro. A do claro sai do script, não do olho.
- Nunca use `--acao`, `--dado-f` ou `--dado-l` como cor de texto no tema claro: letra laranja usa `--foco`.
- Nada de cartão preto ou grafite no tema claro.
- A cor nunca é a única pista: vai com ícone, forma ou palavra.
- Quem pede mais contraste no celular recebe contornos mais escuros nos dois temas.
- O teste "Cores do tema claro" falha se um par perder a leitura ou se as cores do app saírem do cálculo.
- Ao trocar um valor, atualize também `tokens.json`, a barra de abas (`app-expo/src/app/_layout.tsx`) e os widgets (`app-expo/src/widget/`), que têm as cores escritas.

## Limites

O cálculo supõe o branco da tela em 200 cd/m² e o olho já acostumado a ela. A percepção muda com o celular, o brilho e a luz do lugar, então é uma aproximação: falta comparar os dois temas em celulares de verdade.
