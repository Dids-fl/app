# Servidor da cópia na nuvem

Guarda a cópia dos dados do Pote para a pessoa recuperar em outro celular.

- **O servidor não lê os dados.** O app cria um código de recuperação, tira dele a chave e criptografa tudo no aparelho (AES-GCM). O código e a chave nunca são enviados.
- **Sem e-mail e sem senha.** Quem tem o código recupera a cópia. Se a pessoa perder o código e o aparelho, ninguém consegue recuperar, nem a empresa.
- **Dois aparelhos:** cada gravação diz de qual versão partiu. Se outro aparelho gravou antes, o app pergunta qual cópia vale.
- **Não entram:** as fotos da Minha Academia.

## Acompanhamento do personal

As rotas `/acompanha/guardar`, `/acompanha/ler` e `/acompanha/apagar` guardam o resumo que o aluno autorizou o personal a ver.

- **Também criptografado no aparelho.** A chave vai no link que o aluno envia, depois do `#`, e não chega ao servidor.
- **O personal só lê.** Trocar e apagar pedem outra prova, que nunca sai do aparelho do aluno.
- **Prazo:** sem atualização por 90 dias, o resumo deixa de ser entregue e sai do banco quando outro é criado.

Quem já tinha o banco publicado roda o `esquema.sql` de novo: ele só cria o que falta.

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
