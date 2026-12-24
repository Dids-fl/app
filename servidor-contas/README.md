# Servidor de contas

Entrar no Pote com um código de 6 números enviado por e-mail, sem senha. Segue as [regras de autenticação](../docs/regras-de-autenticacao.md).

**Ainda não está publicado.** Enquanto `CONTAS_URL` estiver vazio em `js/estado.js`, o app não pede e-mail.

## O que guarda

O e-mail, a data da conta e um resumo de cada sessão. Treinos, refeições e saúde não passam por aqui. O código e a sessão ficam só como resumo, e a contagem de envios não tem e-mail nem IP.

## Proteções

- Código de uso único, 10 minutos, 5 tentativas. A tentativa conta antes de conferir.
- 30 segundos entre envios, 6 por e-mail, 30 por origem e 300 no total por dia.
- A resposta é a mesma exista ou não a conta.
- Sessão de 30 dias, que pode ser encerrada. Excluir a conta encerra todas.

## Testar no computador

```powershell
node servidor-contas/local.mjs
```

Abra o protótipo na porta 8766 com `?contas=local`. O código aparece no terminal, e nenhum e-mail é enviado.

## Publicar

Precisa de um domínio e de uma conta no [Resend](https://resend.com), com o domínio confirmado. Rode estes comandos você mesmo e cole as chaves só no terminal:

```powershell
npx wrangler d1 create pote-contas
npx wrangler d1 execute pote-contas --remote --file esquema.sql
npx wrangler secret put SEGREDO
npx wrangler secret put RESEND_API_KEY
npx wrangler deploy
```

`SEGREDO` é um texto aleatório de 32 letras ou mais. Depois, coloque o endereço em `CONTAS_URL` e em `connect-src`, no `index.html`.

## Falta

- Entrar com Apple e Google.
- Guardar a sessão no cofre do celular. Hoje ela fica no armazenamento da página, como o código da cópia.
- Troca periódica da sessão e lista de aparelhos conectados.
- Ligar a conta à assinatura e à foto do prato.
