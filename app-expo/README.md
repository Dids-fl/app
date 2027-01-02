# App do Expo do Pote

Casca nativa do protótipo para abrir no Expo Go. A barra de baixo é a barra de abas do sistema (Expo Router NativeTabs), com Início, Treino, Amigos, Calorias e Perfil, e cada aba mostra a página do protótipo numa WebView.

Expo SDK 58.

## Como rodar num PC novo

Precisa do Node.js. No celular, instale o Expo Go e entre na mesma conta do Expo que vai usar no PC.

```powershell
cd app-expo
npm install
npx expo login
npx expo start
```

Escaneie o QR code que aparece no terminal: no Android, pelo Expo Go; no iPhone, pela câmera. O celular precisa estar no mesmo Wi-Fi do PC. Se não conectar, libere a porta 8081 no Firewall do Windows ou use `npx expo start --tunnel`.

Dica: o `node_modules` tem dezenas de milhares de arquivos. Se o repositório estiver numa pasta do OneDrive, a sincronização pode ficar lenta; nesse caso, copie a pasta `app-expo` para fora do OneDrive antes do `npm install`.

## Versão nativa

```powershell
$env:EXPO_PUBLIC_POTE_NATIVO = 'sim'
npx expo start
```

Com essa chave, as telas são desenhadas com peças do celular, e não numa WebView. Sem ela, vale a página de antes.

- `gera-nucleo.mjs` transforma o protótipo em `src/nucleo/`: `regras.js` (a lógica e as telas), `estilo.js`, `escondida.js` e `ia.js`. Rode depois de mudar qualquer `.js` ou `.css` do protótipo; `--confere` só avisa se faltou.
- `src/motor/` lê as telas e o estilo, calcula o lugar de cada peça (`caixas.js`), as animações (`anima.js`) e entrega a lista para `Tela.tsx`, que a desenha. Não há regra do app aqui.
- O motor só refaz o que mudou: `estilo.js` marca os elementos afetados por cada mudança, `caixas.js` reaproveita as caixas dos outros e `cena.js` manda um desenho que se mexe direto para a peça dele, sem passar pela tela inteira. Uma regra de estilo com um estado novo (`:algo`) pode precisar entrar em `aoSujar`; o teste "refazer só o que mudou" acusa quando falta.
- `src/motor/navegador.js` faz as vezes do que o navegador oferecia: arquivos, fotos, câmera, mapa, criptografia.
- `src/components/PoteNativo.tsx` liga um Pote só às cinco abas e recebe os recados, os mesmos da lista mais abaixo. Com a primeira aba aberta e a pessoa parada, as outras são montadas uma a uma fora da vista (`prepara`, em `src/motor/vivo.js`). `cofre.ts` guarda os dados em arquivos do app.
- `Ponte.tsx` é um navegador sem tela, que só nasce quando é preciso: criptografia das cópias, GPS, imagem do recibo, ruas do trajeto e reconhecimento de aparelhos. `Mapa.tsx` mostra o mapa do trajeto. São as duas únicas WebViews que restam.
- `mudanca.ts` copia, na primeira abertura, os dados guardados pela versão da página. Não apaga nada de lá.
- Uma tag ou regra de estilo nova no protótipo pode pedir suporte em `src/motor`: confira a tela também na versão nativa (`npx expo start --web` com a chave ligada serve para ver no computador).

Testes: `node --test testes/motor.test.mjs`.

## De onde vem a página

Por padrão, o app abre a versão publicada no GitHub Pages:
`https://dids-fl.github.io/app/prototipo-pote-em-movimento/index.html`. O GitHub Pages é HTTPS, que a câmera exige. Mudanças na página só aparecem no app depois de enviadas ao GitHub.

Para testar a cópia local, sirva o protótipo na rede e aponte o app para ela. Por `http`, a câmera não funciona.

```powershell
cd prototipo-pote-em-movimento
py -m http.server 8766 --bind 0.0.0.0
```

```powershell
cd app-expo
$env:EXPO_PUBLIC_POTE_URL = 'http://IP-DO-PC:8766/index.html'
npx expo start
```

**No app das lojas**, a página vem dentro do app, em `src/pagina/pagina.ts`: abre sem internet e só muda com uma versão nova. Depois de mudar o protótipo, rode `node gera-pagina.mjs`; um teste avisa se faltar. Para experimentar no Expo Go:

```powershell
$env:EXPO_PUBLIC_POTE_EMBUTIDA = 'sim'
npx expo start
```

O app só abre o endereço do Pote e só aceita mensagens dele. Outros links vão para o navegador.

## Widget

Fica em `src/widget`, um arquivo para o iPhone e outro para o Android. A página manda `widget` com os próximos 7 dias.

**O Expo Go não mostra widgets.** É preciso gerar uma versão própria do app, com a sua conta do Expo:

```powershell
npx eas-cli@latest build --profile development --platform android
```

No iPhone também é preciso ter a conta paga de desenvolvedor da Apple. O identificador `com.didsfl.pote`, em `app.json`, pode mudar até o primeiro envio às lojas.

## App Saúde e Health Connect

`src/components/saude.ts` lê treinos, distância, passos, calorias gastas e peso: do app Saúde no iPhone (`@kingstinct/react-native-healthkit`) e do Health Connect no Android (`react-native-health-connect`, na versão 5, porque a 6 pede um React Native mais novo que o deste Expo). Só lê, não grava.

**O Expo Go não tem esses módulos.** É a mesma versão própria do app que os widgets pedem. As permissões e os textos estão no `app.json`; no Android, o mínimo passou a ser o 8 (minSdk 26).

## Dados simulados (3 anos)

No Expo Go, o app abre com 3 anos de dados fictícios, os mesmos de `index.html?demo=anos` no navegador. Eles ficam separados da conta de verdade. Em Perfil, no topo, **Sair** abre a conta de verdade até recarregar o app, e **Recomeçar** desfaz o que foi mudado na simulação. Para já abrir na conta de verdade:

```powershell
$env:EXPO_PUBLIC_POTE_DEMO = 'nao'
npx expo start
```

**No app final eles não aparecem:** o modo depende de `__DEV__`, que é falso em qualquer versão gerada para as lojas, e a página recusa o modo num celular sem essa marca. Na versão final da página, apague também `dados-simulados.js`.

## Como o app conversa com a página

O contrato está no `index.html` do protótipo e no `src/components/PoteWeb.tsx`:

- antes de carregar, o app define `window.poteNativo = { abas, aba, ativa, galeria, lembretes, descanso, compartilha, convida, widget, tatil, sistema, loja, dev }`;
- quando uma aba aparece ou sai de cena, o app chama `window.poteAba(aba, ativa)`;
- no Android, o botão Voltar chama `window.poteVoltar()`: a página fecha a folha aberta, volta uma tela ou vai para o Início;
- a página manda mensagens:
  - `barra`: mostra ou esconde a barra de abas, que some no questionário e durante o treino;
  - `aba`: troca a aba nativa, por exemplo ao começar um treino pelo Início;
  - `galeria`: o app abre as fotos e devolve a escolhida em `window.poteGaleriaFoto`;
  - `lembretes`: a lista dos próximos avisos de treino, que o app agenda como notificações locais. O app responde em `window.poteLembretes` com `ok`, `negado`, `vazio` ou `erro`;
  - `tatil`: vibrar, só no iPhone, onde a página não pode. Vai a duração do pulso em `ms`, e o app (`expo-haptics`) escolhe a força: suave, leve, média ou forte;
  - `compartilhar`: o recibo do treino, em PNG. O app abre a folha de compartilhar do celular (`expo-sharing`) e responde em `window.poteCompartilhou` se deu certo;
  - `descanso`: a hora (`em`) do aviso de fim do descanso e o texto dele; `em: 0` cancela. Só avisa quem já aceitou os lembretes, e só com o app fora da tela;
  - `ajustes`: abre os ajustes do celular, para ligar as notificações;
  - `sair`: fecha o app no Android, quando o Voltar é tocado no Início.

## Lembretes de treino

São notificações locais (`expo-notifications`), sem servidor e sem conta. A página calcula os avisos dos próximos 28 dias, no máximo 60, e o app agenda. A lista é renovada sempre que o app abre. Quem passar 28 dias sem abrir o app deixa de receber. Na conta de exemplo os lembretes não tocam.
