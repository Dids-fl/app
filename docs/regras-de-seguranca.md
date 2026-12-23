# Regras de segurança

Atualizado em 22/12/2026. Vale para o protótipo web, o app do Expo e os dois servidores (`servidor-nuvem` e `servidor-prato`).

Cada regra diz como está hoje:

- **Feito:** está no código.
- **Falta:** precisa existir antes do lançamento. O item correspondente está no [checklist](checklist-de-lancamento.md).

Este repositório é público. Falhas de segurança encontradas não entram aqui nem em issues abertas: primeiro se corrige, depois se registra.

## 1. Segredos

| Regra | Hoje |
|---|---|
| Nenhuma chave, senha ou token no código, no app ou no histórico do Git | Feito. O `servidor-prato` usa a IA pela ligação interna da Cloudflare, sem chave de API |
| O login nas contas (Cloudflare, Expo, lojas) é feito pelo dono, no próprio computador | Feito |
| Todo segredo futuro (loja, pagamento) fica nos segredos do servidor, nunca no aplicativo | Falta: ainda não há segredo para guardar |
| Uma chave que vazou é trocada na hora. Apagar do Git não basta | Regra permanente |
| Verificação em duas etapas em GitHub, Cloudflare, Expo, Apple e Google | Falta confirmar |

## 2. Aplicativo web

| Regra | Hoje |
|---|---|
| Todo texto digitado ou vindo de fora passa por `esc()` antes de ir para a tela | Feito no código atual. Vale para cada tela nova |
| Um arquivo de cópia só é aceito depois de conferido (`copiaErro`) | Feito para os campos principais. Falta conferir todos os campos e tamanhos |
| Bibliotecas de fora têm versão fixa | Feito: MapLibre 5.24.2 e barcode-detector 3.2.6 |
| Bibliotecas de fora ficam hospedadas junto do app, ou têm a integridade conferida | Falta |
| Política de conteúdo (CSP) que lista de onde a página pode carregar coisas | Feito: está no `index.html`, e o Docker usa a mesma lista. Falta fora do Docker o bloqueio de abrir o app dentro de outro site, que o GitHub Pages não permite configurar |
| Só HTTPS. HTTP apenas em `127.0.0.1`, para testar | Feito |
| Modos de demonstração não existem na versão final | Falta retirar. No app nativo, os dados simulados só abrem em desenvolvimento |

## 3. App do Expo

| Regra | Hoje |
|---|---|
| O app só abre o endereço oficial do Pote. Outros links vão para o navegador | Falta: a lista de endereços aceitos ainda é aberta |
| As mensagens da página para o app têm tipos conhecidos, e o app ignora o resto | Feito |
| O app só atende mensagens vindas do endereço oficial | Falta |
| Câmera, localização, fotos e avisos são pedidos só na hora do uso | Feito, com o motivo escrito em cada pedido |
| Só as permissões necessárias. Localização apenas com o app em uso | Feito |

## 4. Servidores

| Regra | Hoje |
|---|---|
| Só aceitam pedidos dos endereços da lista `ORIGENS` | Feito. Isso barra outros sites, mas não substitui autenticação |
| Endereços de teste (`127.0.0.1`, `localhost`) fora da lista de produção | Falta no `servidor-prato` |
| Todo campo recebido tem formato e tamanho conferidos | Feito nos dois |
| Consultas ao banco usam parâmetros, nunca texto colado | Feito |
| Erros devolvem um código curto, sem detalhe interno | Feito |
| "Código errado" e "cópia não existe" têm a mesma resposta ao ler | Feito |
| Limite de uso por pessoa e por dia, além do teto geral | Em parte: o limite por aparelho confia no número que o app envia |
| Plano e direitos conferidos no servidor, nunca aceitos do app | Falta: depende do servidor de assinaturas |
| Registros sem fotos, códigos, provas ou conteúdo das cópias | Feito: os servidores não escrevem registros próprios |

## 5. Mudanças no código

1. Os testes `fluxos.test.cjs` e `cenarios.test.cjs`, e os dos servidores, passam antes de cada envio. O GitHub roda todos de novo a cada envio.
2. Biblioteca nova só entra com motivo, licença conferida e versão fixa.
3. Mudança em login, criptografia, pagamento ou exclusão de dados é revisada por uma segunda pessoa.
4. As dependências são conferidas uma vez por mês (`npm audit` e `npx expo-doctor`).

## 6. Se algo der errado

1. **Conter:** desligar o servidor afetado ou trocar a chave.
2. **Entender:** quais dados, de quantas pessoas, desde quando.
3. **Avisar:** se houver risco ou dano relevante, comunicar a ANPD e as pessoas afetadas. O prazo da regra atual (Resolução CD/ANPD nº 15/2024) é de 3 dias úteis; confirme com o advogado.
4. **Corrigir** e testar.
5. **Registrar** o que houve, sem dados pessoais, e o que muda para não repetir.

Contato para relatar falhas: **a definir antes do lançamento**.
