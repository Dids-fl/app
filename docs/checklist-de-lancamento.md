# Checklist de lançamento

Atualizado em 23/12/2026. Marcado = conferido no código ou nos testes. O resto ainda falta.

**Bloqueia** = sem isso, não lança. Roteiros e modelos prontos em [materiais de lançamento](lancamento/README.md).

## 1. Tirar o que é de protótipo

- [ ] **Bloqueia:** três anos simulados, conta de exemplo e controles de demonstração
- [x] Avaliações de exemplo retiradas. Só entram avaliações reais e autorizadas
- [ ] **Bloqueia:** ONGs, colegas, times e ligas inventados
- [ ] **Bloqueia:** aviso "Sobre esta versão" e o texto "Versão de teste"
- [x] Dados simulados não abrem na versão publicada do app nativo

## 2. Conta e assinatura

- [ ] **Bloqueia:** contas de verdade, conforme as [regras de autenticação](regras-de-autenticacao.md)
- [ ] **Bloqueia:** cobrança pela App Store e pelo Google Play, com o recibo conferido no servidor
- [ ] **Bloqueia:** restaurar compra, cancelar e reativar testados com contas de teste das lojas
- [ ] Preço, período, renovação e fim do teste grátis visíveis antes de assinar, com os preços finais
- [x] Quem cancela continua usando o app como pessoa comum
- [x] Excluir a conta pelo próprio app

## 3. Dinheiro e ONGs

- [ ] **Bloqueia:** contrato assinado com cada ONG, com permissão de usar nome e marca
- [ ] **Bloqueia:** parecer jurídico e contábil sobre a doação feita pela empresa
- [ ] **Bloqueia:** contagem do valor no servidor e conferência no fim do mês
- [ ] Página pública com o comprovante de cada mês
- [x] O app diz que quem doa é a empresa, quanto e quando

## 4. Segurança

- [x] App nativo aceita só o endereço oficial, na navegação e nas mensagens. Falta conferir num celular
- [ ] **Bloqueia:** verificação em duas etapas em GitHub, Cloudflare, Expo, Apple e Google
- [ ] **Bloqueia:** limites de uso dos servidores ligados à conta, com endereços de teste fora da lista
- [x] Política de conteúdo (CSP) na página publicada
- [ ] **Bloqueia:** bibliotecas hospedadas junto do app
- [ ] Código de recuperação no cofre do celular
- [ ] Teste de segurança feito por alguém de fora
- [x] Nenhuma chave no repositório
- [x] Cópia da nuvem criptografada no aparelho

Detalhes em [regras de segurança](regras-de-seguranca.md) e [mapa de ameaças](mapa-de-ameacas.md).

## 5. Privacidade e jurídico

- [ ] **Bloqueia:** política de privacidade e termos revisados por advogado
- [ ] **Bloqueia:** responsável pelos dados e contato de privacidade (preencher `EMPRESA`, em `js/desenhar.js`, e rodar `node legal.mjs`)
- [ ] **Bloqueia:** relatório de impacto para saúde e localização
- [ ] **Bloqueia:** forma de conferir a idade mínima de 18 anos
- [ ] Contratos com os fornecedores que recebem dados, incluindo a IA
- [ ] Formulários de privacidade das lojas iguais às [regras de dados](regras-de-dados.md)
- [ ] Marca "Pote" pesquisada e pedida no INPI
- [x] Exportar e apagar dados pelo app
- [x] Autorização separada para dados de saúde

## 6. Servidores

- [ ] **Bloqueia:** publicar `servidor-nuvem`, `servidor-prato` e `servidor-contas` e testar do celular
- [ ] Link de treino abrindo direto no app publicado (endereço ligado ao app no iPhone e no Android)
- [ ] Aviso automático de queda, erro e gasto
- [ ] Restaurar uma cópia do banco, na prática, uma vez
- [ ] Definir quando apagar cópias sem uso
- [x] Testes automáticos dos três servidores

## 7. Qualidade

- [ ] **Bloqueia:** testar em pelo menos 1 iPhone e 2 Androids de verdade: câmera, GPS, avisos, segurar, vibração e compartilhar
- [ ] **Bloqueia:** corrida completa na rua, incluindo tela bloqueada e túnel sem sinal
- [ ] VoiceOver e TalkBack nas telas principais
- [ ] Teste com 8 a 12 adultos ([roteiro](lancamento/teste-com-pessoas.md))
- [x] Cadastro testado no Chrome e no WebKit a cada envio
- [ ] Bateria e internet lenta
- [x] Testes automáticos de fluxos e cenários
- [x] Telas principais em Chrome e WebKit, claro e escuro, em celular pequeno
- [x] Texto a partir de 16, alvos de toque de 48 e movimento reduzido

## 8. Saúde

- [ ] Conferir no INPI, com um advogado, se há marca registrada com "Cross training" na área de treino. O termo é genérico; no app ele vai sempre inteiro, sem abreviar para "Cross" e sem jargão ou visual de marcas de treino
- [ ] **Bloqueia:** treinos prontos e textos de como fazer (7.647 exercícios) e lista dos 663 marcados como perigosos revisados por profissional de educação física
- [ ] **Bloqueia:** cálculo e textos de calorias revisados por nutricionista
- [x] Aviso de que estimativas não substituem profissional

## 9. Lojas

- [ ] **Bloqueia:** contas de desenvolvedor da Apple e do Google
- [x] A página vai dentro do app, com barra, avisos e widget nativos
- [ ] **Bloqueia:** abrir a versão com a página embutida em iPhone e Android de verdade. A Apple ainda pode pedir mais telas nativas
- [ ] **Bloqueia:** confirmar o identificador `com.didsfl.pote` antes do primeiro envio. Depois ele não muda
- [ ] Endereços públicos de privacidade, termos e exclusão de conta (páginas prontas em `legal/`, com textos em rascunho)
- [ ] Confirmar que as duas lojas aceitam R$ 23, R$ 29 e R$ 39, sem centavos
- [ ] Widget conferido na tela inicial, nos dois sistemas
- [ ] iPad: abrir em tamanho de iPhone e conferir
- [ ] Ícone, telas de divulgação, descrição e classificação de idade
- [ ] Teste fechado: TestFlight e Google Play
- [ ] Conta de teste para os revisores

## 10. No dia

- [ ] Lançar aos poucos, começando com poucas pessoas
- [ ] Alguém de plantão nas primeiras 48 horas
- [ ] Caminho pronto para voltar à versão anterior
- [ ] Suporte respondendo no contato publicado

## Pode lançar?

Só quando todos os itens com **Bloqueia** estiverem marcados e uma pessoa responsável assinar:

Nome: ____________________  Data: ____/____/______
