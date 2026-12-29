# Publicar os servidores

São três: `servidor-prato` (foto da comida, rótulo e código de barras), `servidor-nuvem` (cópia criptografada) e `servidor-contas` (código de login, que também precisa de domínio e serviço de e-mail: veja o [README dele](../../servidor-contas/README.md)). **Quem entra na conta e digita a senha é você.** Nunca mande senha, código ou token pelo chat.

## 1. Conta

1. Crie uma conta grátis em <https://dash.cloudflare.com/sign-up> e confirme o e-mail.
2. Ligue a verificação em duas etapas.

## 2. Foto da comida

```powershell
cd servidor-prato
npx wrangler login
npx wrangler d1 create pote-prato
```

Copie o `database_id` que aparecer para o `wrangler.toml` e siga:

```powershell
npx wrangler d1 execute pote-prato --remote --file esquema.sql
npx wrangler deploy
```

## 3. Cópia na nuvem

```powershell
cd ../servidor-nuvem
npx wrangler d1 create pote-nuvem
```

Copie o `database_id` para o `wrangler.toml` e siga:

```powershell
npx wrangler d1 execute pote-nuvem --remote --file esquema.sql
npx wrangler deploy
```

Os dois `id` não são segredo e podem ir para o repositório.

## 4. Conferir

Abra o endereço de cada servidor com `/up` no fim. Tem que aparecer `ok`.

## 5. Ligar no app

1. Em `js/calorias.js`, coloque o endereço em `PRATO_URL`.
2. Em `js/estado.js`, coloque o endereço em `NUVEM_URL`.
3. No `index.html`, some os dois endereços em `connect-src`, na política de conteúdo. Sem isso, o navegador bloqueia, e um teste avisa.
4. Rode `node versao.mjs`, depois `node gera-pagina.mjs` em `app-expo`, e os testes.

## Limites que continuam

- Sem contas de verdade, o servidor trata todos como Básico: 1 foto por dia, de prato ou de rótulo. Para testar os outros limites, use `PLANO_DO_APP = "sim"` no `wrangler.toml`. O código do aparelho vem do app e pode ser trocado, então quem protege o gasto é o teto diário.
- O teto é de 350 fotos por dia, somando todo mundo. Dá para testar, não para lançar.
- Antes de abrir ao público, a política de privacidade precisa citar a Cloudflare.
