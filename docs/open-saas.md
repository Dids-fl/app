# O que aproveitamos do Open SaaS

O [Open SaaS](https://github.com/wasp-lang/open-saas) é um modelo de site por assinatura, com licença MIT, feito com Wasp, React, Prisma e PostgreSQL. Lido em 22/12/2026. Usamos **ideias**, sem copiar código.

Não vale trocar a base: ele vende por página web (Stripe e parecidos), e o Pote vai vender pela App Store e pelo Google Play. A troca também refaria tudo o que já funciona.

## Já entrou

| Ideia | No Pote |
|---|---|
| Testes a cada envio | `.github/workflows/testes.yml`: protótipo, servidores, app do Expo e Docker |
| Endereço que diz se o servidor está de pé (`/up`) | Nos dois servidores e na página do Docker |
| Regras escritas para quem mexe no código | [`AGENTS.md`](../AGENTS.md) |
| Título, texto e imagem ao compartilhar o link | No `index.html` |

## Entra junto com as assinaturas

| Ideia | Como fica no Pote |
|---|---|
| Uma tabela só com os planos e os produtos de cada loja | O app mostra; o servidor decide |
| Aviso da loja com assinatura conferida | App Store Server Notifications e Google Play RTDN |
| Guardar o número de cada aviso e ignorar repetidos | Chave única no banco, gravada junto com a mudança do plano |
| Situação da assinatura no servidor | Teste, ativa, pagamento pendente, cancelada até a data e encerrada |
| Mensagens de teste que não saem do computador | O envio real só liga em produção |

## Entra depois do lançamento

- Resumo diário do servidor: novas contas, cancelamentos e doação prevista, sem dados de saúde.
- Painel da equipe, com conta separada e registro do que cada pessoa fez.
- Página pública do app, separada do protótipo.

## Fica de fora

- Medição de visitas com cookies: contraria as [regras de dados](regras-de-dados.md).
- Loja por página web e venda de créditos.
