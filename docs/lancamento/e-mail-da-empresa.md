# E-mail da empresa

Para ter `contato@`, `privacidade@` e `suporte@` com o nome do Pote. Tudo começa por um domínio próprio, que ainda não existe.

Preços e limites consultados em 24/12/2026. Confira de novo na hora de contratar.

## Etapa 1: receber (grátis, fora o domínio)

1. Registre um domínio, por exemplo no <https://registro.br>. Um `.com.br` custa cerca de R$ 40 por ano. Os dados do titular ficam públicos.
2. Crie uma conta grátis na [Cloudflare](https://dash.cloudflare.com/sign-up), adicione o domínio e troque os servidores DNS no Registro.br pelos que ela mostrar.
3. Na Cloudflare, abra **Email Routing** e encaminhe os endereços abaixo para a caixa de e-mail que você já usa.
4. Mande uma mensagem de outra conta para cada endereço e confira se chegou.

| Endereço | Para quê |
|---|---|
| `contato@` | Público, ONGs e imprensa |
| `suporte@` | Ajuda, exigida nas lojas |
| `privacidade@` | Pedidos sobre dados pessoais (LGPD) |

Essa etapa só recebe. Responder pela sua caixa mostra o seu e-mail pessoal.

## Etapa 2: responder como empresa (MailFlare)

O [MailFlare](https://github.com/coworkinc/mailflare) é uma caixa de e-mail completa que roda na sua conta da Cloudflare. Para enviar, há dois caminhos:

| Envio por | Custo | Limite |
|---|---|---|
| Resend | Grátis | 100 por dia e 3.000 por mês, contando também os recebidos pelo Resend |
| Cloudflare | Exige o plano pago Workers | Conferir na [página de preços](https://developers.cloudflare.com/email-service/platform/pricing/) |

O Resend é o mesmo serviço previsto para o [código de login](../../servidor-contas/README.md). Se os dois usarem a mesma conta, dividem o limite de 100 por dia. Antes de abrir o app ao público, separe as contas ou passe para um plano pago.

1. Siga o [guia de instalação na Cloudflare](https://github.com/coworkinc/mailflare/blob/main/docs/deploy-cloudflare.md) até o fim. Você cria o `CF_TOKEN` e cola só na tela da Cloudflare, nunca em conversa ou no repositório.
2. Limite o `CF_TOKEN` ao domínio do Pote e mantenha o nome do app como `mailflare`.
3. Abra `/setup` logo depois de publicar e crie o administrador.
4. Deixe o recebimento na Cloudflare e escolha o Resend para o envio.
5. Crie as três caixas, envie uma mensagem para fora e responda de volta.

Cuidados: o MailFlare não tem antivírus, as atualizações e as cópias ficam por sua conta, e a chave do Resend salva pelo app fica em texto puro no banco dele.

## Depois

Com nome da empresa, CNPJ e e-mail definidos, preencha `EMPRESA` em `js/desenhar.js` e gere de novo as páginas legais.
