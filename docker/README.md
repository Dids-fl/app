# Docker do Pote

O Docker sobe o protótipo e os dois servidores com um comando, igual em qualquer computador.

```powershell
docker compose up --build
```

Abra <http://127.0.0.1:8766>. Para parar, `docker compose down`. As cópias da nuvem local ficam guardadas; para apagar também elas, `docker compose down -v`.

| Serviço | Porta | O que faz |
|---|---|---|
| `web` | 8766 | O protótipo, com política de conteúdo (CSP) e outros cabeçalhos de segurança |
| `prato` | 8767 | Consulta do código de barras |
| `nuvem` | 8768 | Cópia criptografada, guardada num arquivo SQLite |

## O que fica fora

- **Foto do prato com IA:** depende da Cloudflare. No Docker, o app mostra o resultado de exemplo.
- **App do celular (Expo):** é compilado para iPhone e Android, não roda em contêiner. Continua com `npx expo start`.
- **Produção:** hoje a página vai pelo GitHub Pages e os servidores foram feitos para os Workers da Cloudflare. O Docker serve para desenvolver, testar e, se um dia for preciso, hospedar em outro lugar. Nesse caso faltam HTTPS, backup do banco e limite de pedidos.

## Como está protegido

Os contêineres rodam sem administrador, com o disco só para leitura (menos a pasta das cópias) e só atendem a este computador. O `.dockerignore` deixa passar apenas as pastas usadas.

## Teste automático

A cada envio, o GitHub monta as três imagens, sobe tudo e roda [`fumaca.sh`](fumaca.sh).
