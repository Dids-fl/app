# Servidor da foto do prato

Pequeno servidor na Cloudflare (Worker) que recebe a foto do prato, pede ao modelo **Gemma 4**
(`@cf/google/gemma-4-26b-a4b-it`, licença Apache 2.0) a lista de alimentos com gramas, calorias e macros (carboidrato, proteína e gordura)
e devolve só essa lista. A foto não é guardada.

- **Custo:** plano grátis da Cloudflare (10.000 neurons por dia no Workers AI, 100.000 pedidos por dia no Workers).
- **Limite por aparelho e por dia:** Básico 1 foto; Pro e Solidário 3 fotos. Foto do prato e foto de rótulo gastam o mesmo limite, porque usam o mesmo modelo. O dia vira à meia-noite de Brasília.
- **Teto geral:** 350 fotos por dia somando todos os aparelhos (`TOTAL_DIA` em `wrangler.toml`).
- **Sem chave de API:** o Worker usa o Workers AI pela ligação interna da Cloudflare.
- **Plano:** o que o app informa não é confiável, então todos têm o limite do Básico. Para testar os outros limites, use `PLANO_DO_APP = "sim"`. Com contas de verdade, o plano deve vir do servidor de assinaturas.
- **Envios juntos:** a vaga é reservada no banco antes de chamar a IA, então dois envios ao mesmo tempo não passam do limite. O código do aparelho vem do app e pode ser trocado: quem protege o gasto é o teto geral.

## Publicar (feito por você, na sua conta)

1. Crie uma conta grátis em cloudflare.com.
2. Nesta pasta, entre na conta (abre o navegador; quem digita a senha é você):
   ```
   npx wrangler login
   ```
3. Crie o banco que guarda a contagem de fotos, copie o `database_id` que aparecer para o `wrangler.toml` e crie a tabela:
   ```
   npx wrangler d1 create pote-prato
   npx wrangler d1 execute pote-prato --remote --file esquema.sql
   ```
4. Publique:
   ```
   npx wrangler deploy
   ```
5. Copie o endereço que terminar em `.workers.dev` para a constante `PRATO_URL` em `js/calorias.js`, some-o em `connect-src` no `index.html` e rode `node versao.mjs`.
   Enquanto ela estiver vazia, o app mostra um resultado de exemplo.

## Testar sem a Cloudflare

```
node --test teste.test.mjs
```

O modelo e a contagem são simulados; os testes conferem o limite por plano, o teto do dia e a leitura da resposta.

## Consultar código de barras

A rota POST /rotulo recebe a foto da tabela nutricional de uma embalagem e devolve os valores da coluna da porção (porção, medida, kcal, carboidratos, proteínas e gorduras). Ela gasta o mesmo limite diário da foto do prato, conforme o plano enviado, e entra no teto diário de todos os aparelhos. A foto também não é guardada. O app sempre mostra os valores para a pessoa conferir antes de salvar.

A rota GET de alimentos consulta o código exato no Open Food Facts. Ela envia só o código, identifica o Pote e não usa o limite de fotos. O app credita o Open Food Facts nos resultados. A base é licenciada em [ODbL](https://support.openfoodfacts.org/help/en-gb/12-api-data-reuse/94-are-there-conditions-to-use-the-api).

Para usar na prévia local, mantenha o protótipo na porta 8766 e rode node servidor-prato/local.mjs na raiz do repositório. O servidor de consulta abre em 127.0.0.1:8767. Na versão publicada, a rota usa o mesmo endereço do Worker configurado em PRATO_URL.

## Termos

- Gemma 4: Apache 2.0, uso comercial permitido. Seguir a política de usos proibidos do Gemma
  (não apresentar como orientação médica).
- Cloudflare: avisar que é IA, ter regras de uso nos termos do app e base legal para a foto (LGPD).
  A Cloudflare diz que não usa o conteúdo do Workers AI para treinar modelos.
