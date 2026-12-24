# Regras de autenticação

Atualizado em 23/12/2026.

## Como é hoje

**Ainda não existe conta online.** O código por e-mail já está pronto e testado em [servidor-contas](../servidor-contas/README.md), com o que falta listado lá. Ele só liga depois de publicado. A tela "Crie sua conta" é uma demonstração: os botões de e-mail, telefone, Google e Apple não enviam nada e o app avisa isso. A conta vive só no aparelho.

O que já funciona de verdade é o **código de recuperação** da cópia na nuvem:

1. O app sorteia no aparelho um código de 24 caracteres (120 bits), no formato `POTE-XXXX-…`.
2. Do código saem três valores (HKDF com SHA-256): o número da cópia, a prova de que a pessoa tem o código e a chave que fecha os dados.
3. O servidor recebe só o número e a prova, e guarda um resumo da prova. O código e a chave nunca saem do aparelho.
4. Quem tem o código abre a cópia. Quem perde o código e o aparelho perde os dados. Nem o Pote consegue recuperar.

### Regras do código

- O código é sorteado, nunca escolhido pela pessoa.
- O app mostra o código com o pedido de guardar fora do celular e não mostrar a ninguém.
- O código nunca vai para registros, links, mensagens de erro ou para o suporte. O suporte nunca pede o código.
- Desligar a nuvem apaga a cópia, e o código deixa de valer.
- Hoje o código fica guardado no armazenamento do navegador, para a cópia ser automática. No app final, ele vai para o cofre do celular (Keychain e Keystore).
- O código é diferente da conta. Entrar na conta não abre a cópia, e isso precisa estar claro na tela.

## Quando pedir a conta

- **No fim, e com saída.** Primeiro a pessoa monta o plano e vê aonde chega; depois a tela "Crie sua conta" oferece a conta, com "Agora não". Pedir antes faz a pessoa dar dados sem ter recebido nada.
- **"Entrar"** fica no alto da primeira tela, para quem já tem conta, e em Perfil, Conta.
- Nada é guardado antes de a pessoa dizer que tem 18 anos ou mais.

## Como deve ser com contas de verdade

### Formas de entrar

| Forma | Regra |
|---|---|
| Apple e Google | Preferidas. Se houver login de terceiros no iPhone, seguir a regra de login da App Store. O servidor confere a assinatura, o destinatário e a validade de cada resposta |
| E-mail | Código de 6 números de uso único, válido por 10 minutos. Sem senha para criar ou esquecer |
| Telefone | Só se houver motivo: SMS custa e é mais fácil de desviar. Recomendação: deixar fora do lançamento |

### Tentativas

- No máximo 5 erros por código. Depois, é preciso pedir outro.
- Limite de envios por endereço e por origem, com espera crescente.
- A resposta é igual exista ou não a conta ("Se este e-mail tiver conta, enviamos um código").

### Sessões

- Acesso curto (15 minutos) e renovação longa (30 dias), trocada a cada uso. Uma renovação usada duas vezes encerra todas as sessões.
- No celular, a sessão fica no cofre do sistema. Na web, em cookie `HttpOnly`, `Secure` e `SameSite`.
- O Perfil mostra os aparelhos conectados e permite sair de todos.
- Trocar o e-mail pede uma nova confirmação e avisa o endereço antigo.

### Ações que pedem confirmar a identidade de novo

- Excluir a conta.
- Trocar o e-mail ou a forma de entrar.
- Exportar todos os dados.

### O que cada pessoa pode ver

- O servidor confere, em cada pedido, se o dado é daquela pessoa. O app esconder um botão não é proteção.
- Ligas e times mostram só o nome escolhido e os números do jogo.
- O plano vem do servidor de assinaturas, que confere o recibo com a loja.
- Quem administra o Pote usa conta separada, com verificação em duas etapas e registro do que fez.

### Idade

O Pote é para maiores de 18 anos. Hoje a pessoa informa a data de nascimento, e quem tem menos não segue nem tem dados guardados. Antes do lançamento, a forma de conferir a idade precisa de parecer jurídico.

## Excluir a conta

- O botão é a última opção do Perfil, sem falar com o suporte.
- É preciso **segurar o botão**. ali mesmo no Perfil, por 1,8 segundo. O toque curto não exclui nada. Quem usa teclado ou leitor de tela confirma numa janela, com botão comum.
- O app apaga primeiro a cópia da nuvem. Se a internet falhar, **nada** é excluído e a pessoa é avisada.
- O app lembra que excluir a conta não cancela a assinatura da loja.
