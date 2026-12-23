# Contas e assinatura de verdade

Hoje as duas são demonstração. A ordem importa: sem conta, não há como conferir quem pagou.

## O que só você pode fazer

- [ ] Abrir a empresa e definir quem assina os contratos
- [ ] Conta de desenvolvedor da Apple e do Google Play, com dados bancários e fiscais
- [ ] Decidir os preços finais, sabendo que as lojas cobram comissão
- [ ] Contratar o serviço de contas e o de e-mail

## Ordem de construção

1. **Contas:** entrar com Apple, Google ou código por e-mail, seguindo as [regras de autenticação](../regras-de-autenticacao.md).
2. **Servidor de assinatura:** uma tabela liga cada plano ao produto de cada loja.
3. **Compra no app:** o app compra; o servidor confere com a loja e só então libera.
4. **Avisos das lojas:** renovação, falha de pagamento, cancelamento e reembolso. Cada aviso tem número único, e repetidos são ignorados.
5. **Plano pelo servidor:** a foto do prato deixa de acreditar no que o app diz.
6. **Doação:** o servidor calcula a soma do mês e guarda o comprovante.

## Antes de escrever código

Definir com o teste e com o advogado: preço, dias de teste grátis, regra do saldo ao cancelar e valor mínimo por ONG.
