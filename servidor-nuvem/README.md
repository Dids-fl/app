# Servidor da cópia na nuvem

Guarda a cópia dos dados do Pote para a pessoa recuperar em outro celular.

- **O servidor não lê os dados.** O app cria um código de recuperação, tira dele a chave e criptografa tudo no aparelho (AES-GCM). O código e a chave nunca são enviados.
- **Sem e-mail e sem senha.** Quem tem o código recupera a cópia. Se a pessoa perder o código e o aparelho, ninguém consegue recuperar, nem a empresa.
- **Dois aparelhos:** cada gravação diz de qual versão partiu. Se outro aparelho gravou antes, o app pergunta qual cópia vale.
- **Não entram:** as fotos da Minha Academia.

## Publicar (feito por você, na sua conta da Cloudflare)

```
npx wrangler login
npx wrangler d1 create pote-nuvem
npx wrangler d1 execute pote-nuvem --remote --file esquema.sql
npx wrangler deploy
```

Depois do segundo comando, copie o `database_id` para o `wrangler.toml`. No fim, coloque o endereço que termina em `.workers.dev` na constante `NUVEM_URL` de `js/estado.js`, some-o em `connect-src` no `index.html` e rode `node versao.mjs`.

## Testar sem a Cloudflare

`node --test teste.test.mjs`. Para a prévia no navegador, `node local.mjs` abre em 127.0.0.1:8768.
