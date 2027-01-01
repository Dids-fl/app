/* =========================================================
   Pote · variações dos exercícios (pt-BR)
   Carregado depois de equipamentos.js: a tela de cada aparelho mostra só os básicos.
   Cada variação = movimento + onde fica o peso, a postura ou o apoio. Os textos são do Pote.
   As combinações são escolhidas à mão nas listas de códigos: só entra o que se faz na prática.
   Cada variação guarda em `variacao` o nome do movimento de onde veio. O app não recomenda variação sozinho:
   ela aparece na busca e na lista, depois dos exercícios básicos.
   Falta a revisão de um profissional de educação física.
   ========================================================= */
(function () {
  "use strict";
  const B = window.POTE_EX; if (!B) return;
  const linhas = t => t.trim().split("\n").map(l => l.trim().split("|"));
  const tabela = t => Object.fromEntries(linhas(t).map(([k, ...c]) => [k, c]));
  const ALTO = "Peso acima da cabeça enquanto o corpo se mexe.", INV = "O peso pode virar e bater no braço.", CAB = "O peso passa perto da cabeça.", BAIXO = "De cabeça para baixo, com risco de queda.";
  const MOTIVO = { A: ALTO, I: INV, C: CAB, B: BAIXO, J: "Dobra o joelho até o fim com carga.", O: "Muita carga nos ombros.", R: "Movimento rápido com peso acima da cabeça.", Q: "O apoio pode escapar.", N: "A barra passa por cima do rosto." };
  /* já existem na base com outro nome */
  const FORA = new Set(`
Remada Invertida Supinada na Barra Baixa
Remada Invertida Aberta na Barra Baixa
Remada Invertida com Pausa na Barra Baixa
Remada Invertida com um Braço na Barra Baixa
Remada Invertida com um Braço no TRX
Remada Invertida Arqueiro na Barra Baixa
Remada Invertida com Joelhos Dobrados
Remada Invertida com Pés no Banco
Remada Invertida embaixo da Mesa
Remada Curvada Supinada na Polia
Remada Curvada Alternada com Dois Kettlebells
Remada Curvada com Anilha
Remada Curvada com Barra Hexagonal
Remada Curvada com Saco de Areia
Remada Curvada com Mochila
Remada Curvada com Kettlebell em uma Mão
Remada Curvada com um Halter
Remada a partir do Chão com Barra EZ
Remada Alta Aberta com Elástico
Remada Sentado na Polia com uma Mão
Remada Sentado na Polia
Remada Sentado com Elástico
Remada Ajoelhado na Polia
Remada com Um Pé Atrás com Elástico
Remada em Afundo Parado na Polia
Remada em Pé na Polia com uma Mão
Remada em Pé com Elástico
Remada em Pé com Elástico em um Braço
Remada de Bruços no Banco Inclinado com Halteres
Encolhimento com Tronco Inclinado com Halteres
Encolhimento a uma Mão com um Halter
Encolhimento Sentado com Halteres
Terra Romeno com Halteres
Terra Romeno com Kettlebell
Terra Romeno com Barra EZ
Terra Romeno com Mochila
Terra Romeno com um Halter
Terra Romeno a uma Perna com Halteres
Terra Romeno a uma Perna com um Halter
Terra Romeno com Um Pé Atrás com um Halter
Terra Romeno Lento com Halteres
Levantamento Terra com um Halter
Levantamento Terra com Kettlebell em uma Mão
Levantamento Terra com Saco de Areia
Levantamento Terra com Mochila
Levantamento Terra Sumô com um Halter
Agachamento com Halteres ao Lado
Agachamento com Halteres no Alto
Agachamento com Barra Hexagonal
Agachamento com Mochila
Agachamento com Dois Kettlebells nos Ombros
Agachamento Sumô com Halteres ao Lado
Agachamento Sumô com Kettlebells ao Lado
Agachamento com Calcanhar Elevado com Halteres ao Lado
Agachamento Cossaco com Kettlebell no Peito
Agachamento Pistol com Kettlebell no Peito
Agachamento em Pose de Cavalo com Kettlebells ao Lado
Agachamento com Salto com Barra Hexagonal
Agachamento Búlgaro com Kettlebells ao Lado
Agachamento Búlgaro com Mochila
Afundo à Frente com Halteres ao Lado
Afundo à Frente com Halter de um Lado
Afundo à Frente com Halteres no Alto
Afundo à Frente com Kettlebells ao Lado
Afundo à Frente com Barra nas Costas
Afundo à Frente com Barra nos Cotovelos
Afundo à Frente com Saco de Areia em um Ombro
Afundo Lateral com Halteres ao Lado
Afundo Lateral com Kettlebells ao Lado
Afundo Cruzado com Halteres ao Lado
Afundo Parado com Kettlebells ao Lado
Afundo Parado com Apoio no TRX
Afundo à Frente e Rosca com Halteres
Afundo à Frente e Desenvolvimento com Halteres
Passada com Dois Kettlebells no Alto
Passada com Mochila
Panturrilha em Pé com Kettlebells ao Lado
Panturrilha em Pé com Mochila
Panturrilha em Pé com Barra Hexagonal
Panturrilha em Pé com Barra nas Costas
Panturrilha a uma Perna com Halter de um Lado
Subida na Caixa com Halteres ao Lado
Subida na Caixa com Kettlebells ao Lado
Subida na Caixa com Barra nas Costas
Subida Lateral na Caixa com Halteres ao Lado
Subida Cruzada na Caixa com Halteres ao Lado
Subida na Caixa com Joelho Alto com Halteres ao Lado
Ponte de Glúteo com Pés na Bola Suíça
Ponte de Glúteo com Pés no TRX
Ponte de Glúteo com Pés no Bosu
Flexora com Ponte com Pés na Bola Suíça
Flexora com Ponte com Pés no TRX
Flexora com Ponte com Pés no Deslizante
Flexora com Ponte a uma Perna com Pés na Bola Suíça
Desenvolvimento Sentado com Halteres
Desenvolvimento Ajoelhado com Halteres
Desenvolvimento Ajoelhado com Elástico
Desenvolvimento Ajoelhado no Landmine
Desenvolvimento em Afundo Parado com Halteres
Push Press em Pé com Dois Kettlebells
Rosca Direta Ajoelhado com Barra EZ
Rosca Direta em Um Pé com Halteres
Elevação Lateral Sentado com Halteres
Elevação Frontal Sentado com Halteres
Elevação em Y em Pé com Halteres
Elevação em Y em Pé na Polia
Elevação em Y em Pé no TRX
Tríceps Francês em Pé com um Halter a Duas Mãos
Tríceps Francês em Pé com um Halter
Tríceps Francês em Pé com Kettlebell a Duas Mãos
Tríceps Francês em Pé com Barra EZ
Tríceps Francês em Pé na Polia
Tríceps Francês em Pé com Elástico
Tríceps Francês Sentado com Halteres
Tríceps Francês Sentado com Anilha
Tríceps Pulley em Pé na Polia com uma Mão
Tríceps Pulley em Pé com Elástico
Face Pull em Pé na Polia
Face Pull em Pé com Elástico
Face Pull em Pé no TRX
Face Pull Sentado na Polia
Face Pull Ajoelhado na Polia
Pulldown Estendido em Pé na Polia
Pulldown Estendido em Pé na Polia com uma Mão
Pulldown Estendido em Pé com Elástico
Pulldown Estendido Ajoelhado na Polia
Crucifixo em Pé na Polia
Crucifixo em Pé com Elástico
Supino em Pé no Landmine
Supino em Pé com Elástico
Halo em Volta da Cabeça em Pé com Kettlebell a Duas Mãos
Lenhador de Cima para Baixo em Pé na Polia
Lenhador de Baixo para Cima em Pé na Polia
Lenhador de Cima para Baixo em Pé com Elástico
Lenhador de Cima para Baixo em Pé com Medicine Ball
Lenhador de Cima para Baixo em Pé com um Halter a Duas Mãos
Pallof Press Ajoelhado na Polia
Supino no Banco Inclinado com Halteres
Supino no Banco Inclinado com um Halter
Supino no Banco Declinado com Halteres
Supino no Banco Reto com Elástico
Supino no Chão com Halteres
Supino no Chão com Dois Kettlebells
Supino no Chão com Kettlebell em uma Mão
Supino em Ponte com Halteres
Supino em Ponte com um Halter
Supino na Bola Suíça com Halteres
Supino Fechado no Banco Inclinado com Barra
Crucifixo no Banco Inclinado com Halteres
Crucifixo no Banco Declinado com Halteres
Crucifixo no Chão com Halteres
Crucifixo na Bola Suíça com Halteres
Crucifixo no Banco Reto Alternando com Halteres
Crucifixo no Banco Reto com Elástico
Tríceps Testa na Bola Suíça com Halteres
Tríceps Testa no Banco Reto com Kettlebell a Duas Mãos
Tríceps Testa no Banco Reto na Polia
Pullover na Bola Suíça com um Halter a Duas Mãos
Pullover no Banco Reto com Kettlebell a Duas Mãos
Flexão com Pés no Bosu
Flexão com Mãos na Bola Suíça
Flexão na Parede
Flexão Arqueiro nas Argolas Baixas
Flexão Pike com Pés no Banco
Barra Fixa Pronada com Cinto de Peso
Barra Fixa Pronada com Ajuda do Elástico
Barra Fixa Pronada só na Descida
Barra Fixa Pronada Parado em Cima
Barra Fixa Pronada na Toalha
Barra Fixa Pegada Neutra nas Argolas
Mergulho com Cinto de Peso
Mergulho com Ajuda do Elástico
Mergulho só na Descida
Mergulho com Pausa nas Paralelas
Prancha com Pés no Banco
Prancha com Pés nas Argolas
Prancha com Anilha nas Costas
Prancha Lateral com Pés no Banco
Abdominal Supra na Polia
Abdominal Infra no Banco
Supino em Pé com Elástico em um Braço
Abdominal Completo com Halter
Dead Bug com Miniband nos Pés
Dead Bug na Bola Suíça
L Pendurado na Barra Fixa
Bicicleta Pendurado na Barra Fixa
Front Lever com uma Perna na Barra Fixa
Front Lever com Pernas Abertas na Barra Fixa
Front Lever Completo com Ajuda do Elástico
Clean da Coxa com Dois Kettlebells
Clean do Chão com um Halter
Clean do Chão com Kettlebell em uma Mão
Clean do Chão com Saco de Areia
Clean da Coxa com Desenvolvimento e Kettlebell em uma Mão
Clean da Coxa com Agachamento e Kettlebell em uma Mão
Clean da Coxa com Agachamento e Barra
Clean do Chão com Agachamento e Barra
Clean do Chão com Jerk e Barra
Clean do Chão com Jerk e Halteres
Snatch da Coxa com um Halter
Snatch da Coxa com Dois Kettlebells
Caminhada com Dois Kettlebells no Alto
Caminhada com Halter no Peito
Caminhada com Barra Hexagonal
Caminhada com Saco de Areia em um Ombro
Salto na Caixa Saindo Sentado
Salto sobre a Barreira com os Dois Pés
Salto para o Lado em Um Pé
Copenhague Curta no Banco
Copenhague Longa no Banco
Nórdica com Ajuda com Elástico
Nórdica Reversa com Ajuda com Elástico
Pistol com Ajuda com Elástico
Pistol com Ajuda no Banco
Rolamento em Pé com Roda
Rolamento em Pé no TRX
Rolamento em Pé nas Argolas
Rolamento Ajoelhado em Diagonal com Roda
Rolamento Parado à Frente com Roda
Agachamento e Remada com Elástico
`.trim().split("\n"));

  /* código | nome | equipamento | como segurar | em inglês | nível a mais | perigo | u = um lado de cada vez */
  const PESO = tabela(`
h1|com Halter no Peito|ha|Segure um halter em pé, junto do peito.|dumbbell goblet|||
h2|com Halteres ao Lado|ha|Segure um halter em cada mão, ao lado do corpo.|double dumbbell suitcase|||
h3|com Halteres nos Ombros|ha|Apoie um halter em cada ombro, com os cotovelos à frente.|double dumbbell front rack|1||
h4|com Halter de um Lado|ha|Segure um halter em uma mão só, ao lado do corpo.|single arm dumbbell suitcase|||u
h5|com Halteres no Alto|ha|Segure um halter em cada mão, com os braços esticados para o alto.|double dumbbell overhead|2|A|
h6|com um Halter no Alto|ha|Segure um halter com o braço esticado para o alto.|single arm dumbbell overhead|2|A|u
k1|com Kettlebell no Peito|kb|Segure o kettlebell pelas laterais da alça, junto do peito.|kettlebell goblet horn grip|||
k2|com Kettlebells ao Lado|kb|Segure um kettlebell em cada mão, ao lado do corpo.|double kettlebell suitcase|||
k3|com Dois Kettlebells nos Ombros|kb|Apoie um kettlebell em cada ombro, com os punhos retos.|double kettlebell front rack|1||
k4|com Kettlebell em um Ombro|kb|Apoie o kettlebell em um ombro, com o punho reto.|single arm kettlebell front rack|1||u
k5|com Kettlebell de um Lado|kb|Segure o kettlebell em uma mão só, ao lado do corpo.|single arm kettlebell suitcase|||u
k6|com Dois Kettlebells no Alto|kb|Segure um kettlebell em cada mão, com os braços esticados para o alto.|double kettlebell overhead|2|A|
k7|com um Kettlebell no Alto|kb|Segure o kettlebell com o braço esticado para o alto.|single arm kettlebell overhead|2|A|u
k8|com Kettlebell Invertido no Ombro|kb|Segure o kettlebell na frente do ombro, com o fundo para cima.|single arm kettlebell bottoms up front rack|2|I|u
k9|com um Kettlebell no Alto e Outro no Ombro|kb|Segure um kettlebell no alto e apoie o outro no ombro.|double kettlebell overhead front rack|2|A|u
b1|com Barra nas Costas|ba|Apoie a barra na parte de cima das costas, fora do pescoço.|barbell back rack|||
b2|com Barra à Frente|ba|Apoie a barra na frente dos ombros, com os cotovelos altos.|barbell front rack|1||
b3|com Barra nos Cotovelos|ba|Encaixe a barra na dobra dos cotovelos, com uma espuma.|barbell zercher|1||
b4|com Barra no Alto|ba|Segure a barra no alto, com as mãos bem afastadas.|barbell overhead|2|A|
s1|Abraçando Saco de Areia|sb|Abrace o saco de areia na altura do peito.|sandbag bear hug|||
s2|com Saco de Areia em um Ombro|sb|Apoie o saco de areia em um ombro e segure com a mão.|sandbag shoulder|1||u
s3|com Saco de Areia nas Costas|sb|Apoie o saco de areia na parte de cima das costas.|sandbag back rack|||
s4|com Saco de Areia nos Cotovelos|sb|Encaixe o saco de areia na dobra dos cotovelos.|sandbag zercher|1||
a1|com Anilha no Peito|an|Segure a anilha com as duas mãos, junto do peito.|plate goblet|||
a2|com Anilha no Alto|an|Segure a anilha com os braços esticados para o alto.|plate overhead|1|A|
m1|com Medicine Ball no Peito|md|Segure a bola com as duas mãos, junto do peito.|medicine ball goblet|||
l1|com Landmine no Peito|lm|Segure a ponta da barra do landmine com as duas mãos, no peito.|landmine goblet|||
l2|com Landmine em um Ombro|lm|Segure a ponta da barra do landmine com uma mão, no ombro.|single arm landmine front rack|1||u
c1|com Clava à Frente|cl|Segure a clava em pé, à frente do peito.|clubbell order|||
c2|com Clava no Ombro|cl|Apoie a clava em um ombro e segure com as duas mãos.|clubbell shoulder park|||u
g1|com Macebell à Frente|mc|Segure a macebell em pé, à frente do peito.|macebell order|||
g2|com Macebell nas Costas|mc|Segure a macebell atrás das costas, com os cotovelos altos.|macebell back rack|1|C|
u1|com Saco Búlgaro nas Costas|bu|Apoie o saco búlgaro nas costas e segure as alças à frente.|bulgarian bag back rack|||
e1|com Miniband nos Joelhos|el|Ponha a miniband logo acima dos joelhos.|miniband|||
e2|com Elástico nos Ombros|el|Pise no elástico e passe a outra ponta nos ombros.|superband front rack|||
p1|na Polia|cb|Fique de frente para a polia baixa e segure a alça.|cable|||
v1|com Colete de Peso|vt|Vista o colete e ajuste até ele não balançar.|weighted vest|1||
o1|com Mochila|mo|Vista a mochila com peso e aperte bem as alças.|backpack loaded|||
t1|com Apoio no TRX|trx|Segure as alças do TRX à frente, só para equilibrar.|suspension assisted|||
x1|com Barra Hexagonal|hx|Entre na barra hexagonal e segure as alças ao lado do corpo.|trap bar|||
sm|no Smith|sm|Apoie a barra do Smith nas costas e solte as travas.|smith machine|||
`);
  /* onde o peso fica nos movimentos de quadril em pé */
  const FRENTE = tabela(`
h2|com Halteres|ha|Segure um halter em cada mão, na frente das coxas.|double dumbbell|||
h4|com um Halter|ha|Segure um halter em uma mão, na frente da coxa.|single arm dumbbell|||u
k1|com Kettlebell|kb|Segure o kettlebell com as duas mãos, na frente das coxas.|kettlebell|||
k2|com Dois Kettlebells|kb|Segure um kettlebell em cada mão, na frente das coxas.|double kettlebell|||
k5|com Kettlebell em uma Mão|kb|Segure o kettlebell em uma mão, na frente da coxa.|single arm kettlebell|||u
b1|com Barra|ba|Segure a barra na frente das coxas, com as mãos na largura dos ombros.|barbell|||
bz|com Barra EZ|ez|Segure a barra EZ na frente das coxas.|ez bar|||
s1|com Saco de Areia|sb|Segure o saco de areia pelas alças, na frente das coxas.|sandbag|||
a1|com Anilha|an|Segure a anilha com as duas mãos, na frente das coxas.|plate|||
l1|no Landmine|lm|Segure a ponta da barra do landmine, na frente do quadril.|landmine|||
x1|com Barra Hexagonal|hx|Entre na barra hexagonal e segure as alças.|trap bar|||
e1|com Elástico|el|Pise no elástico e segure as pontas.|superband|||
p1|na Polia|cb|Segure a alça da polia baixa, de frente para ela.|cable|||
c1|com Clava|cl|Segure a clava com as duas mãos, na frente das coxas.|clubbell|||
u1|com Saco Búlgaro|bu|Segure as alças do saco búlgaro, na frente das coxas.|bulgarian bag|||
o1|com Mochila|mo|Segure a mochila com peso, na frente das coxas.|backpack|||
sm|no Smith|sm|Segure a barra do Smith na frente das coxas.|smith machine|||
`);
  /* peso apoiado no quadril */
  const QUADRIL = tabela(`
h2|com Halter no Quadril|ha|Deite e apoie um halter no osso do quadril, segurando com as mãos.|dumbbell|||
k1|com Kettlebell no Quadril|kb|Deite e apoie um kettlebell no osso do quadril, segurando com as mãos.|kettlebell|||
b1|com Barra no Quadril|ba|Apoie a barra no osso do quadril, com uma espuma.|barbell|1||
a1|com Anilha no Quadril|an|Deite e apoie uma anilha no osso do quadril.|plate|||
s1|com Saco de Areia no Quadril|sb|Deite e apoie o saco de areia no quadril.|sandbag|||
e1|com Miniband nos Joelhos|el|Deite com a miniband logo acima dos joelhos.|miniband|||
e2|com Elástico no Quadril|el|Prenda o elástico dos dois lados e passe por cima do quadril.|superband|||
lm|com Landmine no Quadril|lm|Apoie a ponta da barra do landmine no quadril, com uma espuma.|landmine|1||
bs|com Pés na Bola Suíça|bs|Deite de costas com os calcanhares na bola.|stability ball|1||
trx|com Pés no TRX|trx|Deite de costas com os calcanhares nas alças do TRX.|suspension|1||
dz|com Pés no Deslizante|dz|Deite de costas com um deslizante embaixo de cada calcanhar.|slider|1||
bo|com Pés no Bosu|bo|Deite de costas com os pés no bosu.|bosu|||
ag|com Pés nas Argolas|ag|Deite de costas com os calcanhares nas argolas baixas.|ring|1||
`);
  /* implementos para braços e tronco */
  const MAO = tabela(`
h2|com Halteres|ha|Segure um halter em cada mão.|double dumbbell|||
h1|com um Halter|ha|Segure um halter em uma mão.|single arm dumbbell|||u
hh|com um Halter a Duas Mãos|ha|Segure um halter com as duas mãos.|dumbbell|||
ha|Alternando com Halteres|ha|Segure um halter em cada mão e alterne os braços.|alternating dumbbell|||
k2|com Dois Kettlebells|kb|Segure um kettlebell em cada mão.|double kettlebell|1||
k1|com Kettlebell em uma Mão|kb|Segure um kettlebell em uma mão.|single arm kettlebell|||u
kk|com Kettlebell a Duas Mãos|kb|Segure um kettlebell com as duas mãos.|kettlebell horn grip|||
ka|Alternando com Kettlebells|kb|Segure um kettlebell em cada mão e alterne os braços.|alternating double kettlebell|1||
ki|com Kettlebell Invertido|kb|Segure o kettlebell pela alça, com o fundo para cima.|single arm kettlebell bottoms up|2|I|u
b1|com Barra|ba|Segure a barra com as mãos na largura dos ombros.|barbell|||
bz|com Barra EZ|ez|Segure a barra EZ nas curvas.|ez bar|||
a1|com Anilha|an|Segure a anilha pelas laterais.|plate|||
s1|com Saco de Areia|sb|Segure o saco de areia pelas alças.|sandbag|||
m1|com Medicine Ball|md|Segure a bola com as duas mãos.|medicine ball|||
c1|com Clava|cl|Segure a clava com as duas mãos.|clubbell|1||
g1|com Macebell|mc|Segure a macebell com as mãos afastadas.|macebell|1||
u1|com Saco Búlgaro|bu|Segure as alças do saco búlgaro.|bulgarian bag|1||
p2|na Polia|cb|Segure a barra ou a corda da polia com as duas mãos.|cable|||
p1|na Polia com uma Mão|cb|Segure a alça da polia com uma mão.|single arm cable|||u
e2|com Elástico|el|Prenda o elástico e segure uma ponta em cada mão.|resistance band|||
e1|com Elástico em um Braço|el|Prenda o elástico e segure com uma mão.|single arm resistance band|||u
l1|no Landmine com uma Mão|lm|Segure a ponta da barra do landmine com uma mão.|single arm landmine|||u
l2|no Landmine|lm|Segure a ponta da barra do landmine com as duas mãos.|landmine|||
trx|no TRX|trx|Segure as alças do TRX e incline o corpo.|suspension|||
`);
  const POSTURA = tabela(`
pe|em Pé|Fique em pé, com os pés na largura do quadril.|standing|0
se|Sentado|Sente no banco com as costas retas.|seated|0
aj|Ajoelhado|Ajoelhe em um colchonete, com o quadril esticado.|tall kneeling|0
mj|Meio Ajoelhado|Ponha um joelho no chão e o outro pé à frente.|half kneeling|0
af|em Afundo Parado|Desça em afundo e fique parado nessa posição.|isometric split squat|1
up|em Um Pé|Fique em um pé só, com o outro joelho alto.|single leg standing bent knee|1
ch|Sentado no Chão|Sente no chão com as pernas esticadas.|z press seated floor|1
es|com Um Pé Atrás|Fique em pé, com um pé um passo atrás.|staggered stance|0
`);
  const APOIO = tabela(`
re|no Banco Reto|Deite no banco reto, com os pés firmes no chão.|bench|0
in|no Banco Inclinado|Deite no banco inclinado, com os pés firmes no chão.|incline bench|0
de|no Banco Declinado|Prenda os pés e deite no banco declinado.|decline bench|1
ch|no Chão|Deite de costas no chão, com os joelhos dobrados.|floor|0
bs|na Bola Suíça|Deite com as costas na bola e o quadril alto.|stability ball|1
po|em Ponte|Deite no chão e segure o quadril alto, em ponte.|glute bridge|1
va|com Pernas no Alto|Deite no chão e segure as pernas esticadas fora dele.|hollow body|2
`);

  const NIV = ["Iniciante", "Intermediário", "Avançado"];
  /* a base é montada a cada abertura, com milhares de nomes feitos das mesmas palavras: o que se repete é calculado uma vez só */
  const guarda = f => { const m = new Map(); return x => { let r = m.get(x); if (r === undefined) m.set(x, r = f(x)); return r; }; };
  const slug = guarda(s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  /* nome = movimento + o que muda: as duas partes se repetem em muitos nomes */
  const slugNome = o => o.de && o.nome.startsWith(o.de + " ") ? slug(o.de) + "-" + slug(o.nome.slice(o.de.length + 1)) : slug(o.nome);
  const idEquip = guarda(eq => slug(B.EQUIPS[eq])), colunasDe = guarda(reg => B.REGS[reg].cols.map(c => c.l));
  const secDe = guarda(sec => sec ? sec.split(",") : []), secNomes = guarda(sec => secDe(sec).map(s => B.GRUPOS[s]));
  function poe(o) {
    if (FORA.has(o.nome)) return;
    const id = B.EQUIPS[o.eq] ? slugNome(o) + "-" + idEquip(o.eq) : "";
    if (B.porId[id] || !B.GRUPOS[o.g] || !B.EQUIPS[o.eq] || !B.TIPOS[o.tipo] || !B.REGS[o.reg] || o.passos.length !== 3 || o.passos.some(p => !p)) { console.error("exercicios-variacoes.js: linha inválida", o.nome, id); return; }
    const ex = {
      id, nome: o.nome, grupo: o.g, grupoNome: B.GRUPOS[o.g], secundarios: secDe(o.sec), equip: o.eq, equipNome: B.EQUIPS[o.eq], tipo: o.tipo, tipoNome: B.TIPOS[o.tipo],
      nivel: NIV[Math.min(2, o.niv)], registro: o.reg, colunas: colunasDe(o.reg), secundariosNomes: secNomes(o.sec),
      passos: o.passos, outros: o.en.trim(), variacao: o.de
    };
    if (o.jeito) ex.jeito = o.jeito;
    if (o.per) ex.perigo = o.per;
    B.lista.push(ex); B.porId[id] = ex;
  }
  const REG = { c: "carga", r: "reps", t: "tempo", d: "dist", p: "pc" };
  const FUNC = new Set(["sb", "cl", "mc", "bu", "md"]), CASA = new Set(["trx", "vt", "ag"]);
  const tipoDe = (tp, eq, per) => tp !== "M" ? tp : FUNC.has(eq) || per === "A" ? "F" : CASA.has(eq) ? "C" : "M";
  /* um lado de cada vez: a troca aparece uma vez só, e o texto passa para o singular */
  const comLado = (faz, u) => u && !/troque/i.test(faz) ? faz + " Troque o lado na metade." : faz;
  const UM = [["os cotovelos colados", "o cotovelo colado"], ["os braços para os lados", "o braço para o lado"], ["as palmas de frente uma para a outra", "a palma virada para dentro"], ["as palmas de frente", "a palma virada para dentro"], ["com elas para", "com ela para"], ["os cotovelos ficam", "o cotovelo fica"], ["os cotovelos apontam", "o cotovelo aponta"], ["os cotovelos não abrem", "o cotovelo não abre"], ["os cotovelos não dobram", "o cotovelo não dobra"], ["os cotovelos quase não dobram", "o cotovelo quase não dobra"],
    ["os cotovelos passam", "o cotovelo passa"], ["os braços ficam quase esticados", "o braço fica quase esticado"], ["os cotovelos abertos", "o cotovelo aberto"], ["os cotovelos altos", "o cotovelo alto"], ["os cotovelos pouco dobrados", "o cotovelo pouco dobrado"], ["pouco dobrados", "pouco dobrado"], ["os braços esticados", "o braço esticado"], ["os braços pendurados", "o braço pendurado"], ["os polegares", "o polegar"], ["os cotovelos", "o cotovelo"], ["os braços", "o braço"], ["as palmas", "a palma"], ["as mãos", "a mão"]];
  const singular = guarda(x => UM.reduce((r, [a, b]) => r.replaceAll(a, b).replaceAll(a[0].toUpperCase() + a.slice(1), b[0].toUpperCase() + b.slice(1)), x));
  /* no elástico, na polia e no TRX quem anda é a mão, não o peso */
  const semPeso = (x, eq) => ["el", "cb", "trx"].includes(eq) ? x.replaceAll("o peso", "as mãos") : x;
  const texto = (x, eq, u) => u ? singular(semPeso(x, eq)) : semPeso(x, eq);

  /* movimento | grupo | secundários | tipo | nível 0-2 | registro | como fazer | cuidado | em inglês | códigos do peso | perigo do próprio movimento */
  function comPeso(txt, tab) {
    linhas(txt).forEach(([mov, g, sec, tp, nv, rg, faz, cuida, en, cods, perMov]) => cods.split(" ").forEach(k => {
      const c = tab[k]; if (!c) { console.error("exercicios-variacoes.js: peso", mov, k); return; }
      const [nome, eq, pega, enP, mais, per, um] = c, reg = rg === "c" && ["trx", "e1"].includes(k) && eq !== "ha" ? "r" : rg;
      poe({ nome: `${mov} ${nome}`, g, sec, eq, tipo: tipoDe(tp, eq, per), niv: +nv + +mais, reg: REG[reg], de: mov, en: `${enP} ${en}`,
        per: MOTIVO[per || perMov], passos: [/no Banco/.test(mov) ? pega.replace("Deite e apoie", "Apoie").replace("Deite com", "Fique com") : pega, comLado(faz, um), cuida] });
    }));
  }
  const TODOS = "h1 h2 h3 h4 h5 h6 k1 k2 k3 k4 k5 k6 k7 k8 k9 b1 b2 b3 b4 s1 s2 s3 s4 a1 a2 m1 l1 c1 g1 u1 v1 o1";
  comPeso(`
Agachamento|qu|gl,cr|M|0|c|Desça como se fosse sentar, até onde conseguir, e suba.|Os joelhos seguem a direção dos pés.|squat|h2 h4 h5 h6 k2 k3 k6 k7 k8 k9 s2 s3 s4 a1 a2 m1 c2 g1 e2 v1 o1 x1 p1
Agachamento Sumô|gl|qu,ad|M|0|c|Abra bem os pés, desça com os joelhos para fora e suba.|O tronco fica reto.|sumo squat|h2 h3 h4 k2 k3 k4 k6 k7 b2 b3 s1 s3 a1 m1 c1 g1 u1 e1 e2 v1 o1 x1
Agachamento com Calcanhar Elevado|qu|gl|M|0|c|Ponha os calcanhares em uma anilha fina, desça com o tronco reto e suba.|Os joelhos vão à frente dos pés.|cyclist squat heels elevated|h1 h2 h3 h4 h5 k2 k3 k4 k6 k7 k8 b1 b2 b3 s1 s3 a1 m1 l1 c1 g1 u1 e2 v1 o1 sm
Agachamento com Pausa Embaixo|qu|gl,cr|M|1|c|Desça, segure 3 segundos embaixo e suba.|Não relaxe a barriga na pausa.|pause squat|h1 h2 h3 h4 k2 k3 k4 k5 k6 b3 s1 s3 a1 m1 l1 u1 e2 v1 x1
Agachamento na Caixa|qu|gl,po|M|0|c|Sente devagar na caixa, sem soltar o corpo, e levante.|Escolha uma altura que não curve a lombar.|box squat|h1 h2 h3 h4 k1 k2 k3 k4 k5 b2 b3 s1 s3 a1 m1 l1 u1 e1 e2 v1 o1 sm
Agachamento Um e Meio|qu|gl|M|1|c|Desça tudo, suba até a metade, desça de novo e suba. Isso é uma.|Use menos carga que no agachamento normal.|one and a half squat|h1 h2 h3 k1 k2 k3 b2 s1 a1 l1 e2 v1 sm
Agachamento Pés Juntos|qu|gl|M|1|c|Junte os pés, desça até onde o calcanhar não sai do chão e suba.|Mantenha o tronco reto.|narrow stance squat|h1 h2 h3 k1 k2 k3 b1 b2 s1 a1 l1 v1
Agachamento com Um Pé Atrás|qu|gl|M|1|c|Ponha um pé meio passo atrás, na ponta. Desça e suba com a perna da frente.|O peso fica no pé da frente.|staggered stance squat|h1 h2 h3 h4 k1 k2 k3 k4 k5 b1 b2 s1 a1 l1 v1 sm
Agachamento Cossaco|ad|qu,gl|M|1|c|Abra bem as pernas e desça em uma, com a outra esticada. Suba e troque.|O calcanhar da perna dobrada fica no chão.|alternating cossack squat|${TODOS} e2
Cossaco sem Subir|ad|qu,gl|M|2|c|Desça em uma perna e passe para a outra sem subir o quadril.|Segure menos peso que no cossaco normal.|switch cossack squat|h1 h2 h3 k1 k2 k3 k4 k5 k7 k8 b1 b2 b3 s1 s3 a1 m1 c1 g1 v1
Cossaco Parado Embaixo|ad|qu,gl|M|1|t|Desça em uma perna, com a outra esticada, e segure. Troque.|O tronco fica alto.|isometric cossack squat hold|h1 h3 k1 k2 k3 k4 k5 k7 b1 b3 s1 a1 v1
Agachamento Pistol|qu|gl,cr|M|2|c|Estique uma perna à frente, desça na outra e suba.|Desça só até onde o calcanhar fica no chão.|pistol squat|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 k8 b3 s1 a1 m1 c1 v1|J
Agachamento Patinador|qu|gl|M|2|c|Dobre uma perna para trás e desça na outra até o joelho tocar uma almofada. Suba.|O tronco vai um pouco à frente.|skater squat|h1 h2 h3 h4 k1 k2 k3 k4 k5 s1 a1 v1
Agachamento em Pose de Cavalo|ad|qu,gl|M|1|t|Abra bem os pés, desça até as coxas ficarem quase deitadas e segure.|O tronco fica reto.|horse stance hold|h1 h2 h3 k2 k3 b1 b2 s1 a1 v1
Afundo à Frente|qu|gl,cr|M|0|c|Dê um passo à frente, desça até o joelho de trás chegar perto do chão e volte. Troque.|O joelho da frente segue a direção do pé.|alternating forward lunge|${TODOS} e2
Afundo Reverso|gl|qu,cr|M|0|c|Dê um passo para trás, desça até o joelho chegar perto do chão e volte. Troque.|O peso fica no pé da frente.|alternating reverse lunge|h1 h3 h4 h5 h6 k1 k2 k3 k4 k5 k6 k7 k8 k9 b2 b3 b4 s1 s2 s3 s4 a1 a2 m1 c1 c2 g1 g2 u1 e2 v1 o1 p1 x1
Afundo Lateral|ad|qu,gl|M|0|c|Dê um passo para o lado, dobre esse joelho e volte. Troque.|A outra perna fica esticada.|alternating lateral lunge|h1 h2 h3 h4 h5 h6 k1 k2 k3 k4 k5 k6 k7 k8 k9 b1 b2 b3 b4 s2 s3 s4 a1 a2 m1 c1 c2 g1 g2 u1 e2 v1 o1 p1
Afundo Cruzado|gl|qu,ab|M|1|c|Leve um pé para trás e para o lado, cruzando. Desça e volte. Troque.|O joelho da frente não entra para dentro.|alternating curtsy lunge|h1 h2 h3 h4 h5 h6 k1 k2 k3 k4 k5 k6 k7 k8 k9 b1 b2 b3 s1 s2 s3 s4 a1 a2 m1 l1 c1 g1 u1 e2 v1 o1 sm
Afundo Parado|qu|gl|M|0|c|Fique com um pé à frente e outro atrás. Desça e suba sem tirar os pés do lugar. Troque.|O tronco fica reto.|split squat|h1 h2 h3 h4 h5 h6 k1 k2 k3 k4 k5 k6 k7 k8 k9 b2 b3 b4 s1 s2 s3 s4 a1 a2 m1 l1 c1 g1 u1 e2 v1 o1 p1 t1
Afundo Isométrico|qu|gl,cr|M|1|t|Desça em afundo e segure com o joelho de trás perto do chão. Troque.|Continue respirando.|isometric split squat hold|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 k8 b1 b2 b3 s1 a1 a2 c1 g1 v1
Afundo com Pé da Frente Elevado|gl|qu|M|1|c|Ponha o pé da frente em um degrau baixo. Desça e suba. Troque.|O calcanhar da frente não sai do degrau.|front foot elevated split squat|h1 h3 h4 k1 k2 k3 k4 k5 k7 b1 b2 b3 s1 s3 a1 l1 v1 sm
Afundo Reverso do Degrau|gl|qu|M|1|c|Fique em cima de um degrau baixo, dê o passo para trás e volte. Troque.|O peso fica no pé do degrau.|deficit reverse lunge|h1 h3 h4 k1 k2 k3 k4 k5 k7 b1 b2 b3 s1 s3 a1 l1 v1 sm
Afundo com Joelho à Frente|qu|gl|M|2|c|Leve o joelho da frente além do pé até a coxa encostar na panturrilha. Suba. Troque.|Comece com o pé da frente em um degrau.|knee over toe split squat atg|h1 h2 h3 h4 k1 k2 k3 k4 k5 b1 b2 b3 s1 a1 v1|J
Agachamento Búlgaro|qu|gl|M|1|c|Apoie o pé de trás no banco. Desça e suba com a perna da frente. Troque.|O joelho segue a direção do pé.|bulgarian split squat|h1 h3 h4 h5 h6 k2 k3 k4 k5 k6 k7 k8 k9 b2 b3 b4 s1 s2 s3 s4 a1 a2 m1 l2 c1 g1 u1 e2 v1 o1
Búlgaro Isométrico|qu|gl|M|2|t|Apoie o pé de trás no banco, desça até a metade e segure. Troque.|Continue respirando.|isometric bulgarian split squat|h1 h2 h3 k1 k2 k3 b1 b2 s1 a1 v1
Passada|gl|qu,cr|M|1|c|Ande dando passos longos e descendo o joelho de trás perto do chão.|O tronco fica reto.|walking lunge|h1 h3 h4 h6 k1 k2 k3 k4 k5 k6 k8 k9 b2 b3 b4 s2 s3 s4 a1 a2 m1 c1 g1 u1 v1 o1
Passada de Costas|qu|gl|M|1|c|Ande para trás com passos longos, descendo o joelho perto do chão.|Confira se o caminho está livre.|walking reverse lunge backward|h1 h2 h3 k1 k2 k3 k4 k5 b1 s1 s3 a1 v1
Passada Lateral|ab|gl,qu|M|0|c|Fique com os joelhos dobrados e ande de lado com passos curtos. Volte.|Os joelhos não entram para dentro.|lateral walk|h1 h2 h3 k1 k2 k3 k4 k5 s1 a1 m1 v1
Subida na Caixa|qu|gl|M|0|c|Ponha um pé inteiro na caixa, suba e desça devagar. Troque.|Não empurre com o pé de baixo.|alternating step up box|h1 h2 h4 h5 h6 k1 k2 k3 k4 k5 k6 k7 k8 k9 b1 b2 b3 s1 s2 s3 a1 a2 m1 c1 g1 u1 v1 o1
Subida Lateral na Caixa|gl|qu,ab|M|1|c|Fique de lado, ponha um pé na caixa, suba e desça devagar. Troque.|O joelho segue a direção do pé.|lateral step up box|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 b1 b2 s1 s2 a1 m1 v1
Subida Cruzada na Caixa|gl|ab,qu|M|1|c|Fique de lado e cruze o pé de fora na frente até a caixa. Suba e desça devagar. Troque.|Vá com calma, porque o pé cruza.|crossover step up box|h1 h2 h3 h4 k1 k2 k3 k4 k5 b1 s1 a1 v1
Descida da Caixa|qu|gl|M|1|c|Fique em pé na caixa e desça um calcanhar até perto do chão. Suba. Troque.|Desça em 3 segundos.|step down box|h1 h2 h3 h4 k1 k2 k3 k4 k5 b1 s1 a1 v1 t1
Subida Russa na Caixa|qu|gl|M|1|c|Deixe um pé na caixa e suba com força, só com essa perna. Desça e repita. Troque.|O pé de cima não sai da caixa.|russian step up box|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 k8 b1 b2 b3 s1 s3 a1 m1 v1
Subida na Caixa com Joelho Alto|qu|gl,cr|M|1|c|Suba na caixa e leve o outro joelho até a altura do quadril. Desça e troque.|Pare um segundo em cima.|step up knee drive box|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 b1 b2 s1 s3 a1 m1 v1
Afundo Reverso com Joelho Alto|gl|qu,cr|M|1|c|Dê um passo para trás, desça e suba levando o joelho até a altura do quadril.|Pare um segundo em um pé.|reverse lunge knee drive|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 b1 b2 s1 a1 m1 v1 sm
Afundo à Frente e Atrás|gl|qu,cr|M|1|c|Dê um passo à frente e desça. Leve o mesmo pé para trás e desça de novo. Troque.|O pé de apoio não sai do lugar.|forward to reverse lunge|h1 h2 h3 h4 k1 k2 k3 k4 k5 b1 b2 s1 a1 m1 v1
Afundo em Três Direções|gl|qu,ad|M|1|c|Dê um passo à frente, um para o lado e um para trás, com a mesma perna. Troque.|Desça só até onde o tronco fica reto.|multi directional clock lunge|h1 h2 h3 h4 k1 k2 k3 k4 k5 s1 a1 m1 v1
Marcha no Lugar|cr|qu,gl|M|0|t|Suba um joelho até a altura do quadril, desça e troque.|O tronco não balança.|alternating march|h1 h2 h3 h4 h5 h6 k1 k2 k3 k4 k5 k6 k7 k8 k9 b2 b3 b4 s2 s3 s4 a1 a2 m1 c1 g1 u1 v1 o1
Panturrilha em Pé|pa||M|0|c|Suba na ponta dos pés, segure 1 segundo e desça devagar.|Os joelhos ficam quase retos.|calf raise|h1 h4 h5 k2 k3 k4 k5 b1 b2 s1 s3 a1 v1 o1 x1 l1
Panturrilha a uma Perna|pa||M|1|c|Fique em um pé, suba na ponta e desça devagar. Troque.|Segure em um apoio com a mão livre.|single leg calf raise|h1 h4 k1 k5 b1 s3 a1 v1 o1 e2 sm
Panturrilha no Degrau|pa||M|1|c|Apoie a ponta dos pés no degrau, desça o calcanhar e suba.|Segure em um apoio.|deficit calf raise|h1 h2 h4 k2 k5 b1 v1 o1 e2 sm
Panturrilha Agachado|pa|qu|M|1|c|Dobre os joelhos, fique nessa altura e suba os calcanhares.|O tronco fica reto.|bent knee calf raise squat hold|h1 h2 k1 k2 k3 b1 b2 s1 a1 v1 sm
Afundo Parado com Panturrilha|pa|qu,gl|M|1|c|Desça em afundo e suba o calcanhar da frente. Desça e repita. Troque.|Mantenha o equilíbrio antes de pôr carga.|split squat calf raise|h1 h2 h3 h4 k1 k2 k3 k4 k5 b1 s1 a1 v1
Cadeira na Parede|qu|gl|M|0|t|Encoste as costas na parede, desça até os joelhos dobrarem a 90 graus e segure.|Os pés ficam inteiros no chão.|wall sit|h1 h2 k1 k2 k3 s1 a1 m1 e1 v1
Agachamento na Parede com a Bola|qu|gl|M|0|c|Ponha a bola suíça entre as costas e a parede. Desça e suba com ela rolando.|Os pés ficam um passo à frente.|stability ball wall slide squat|h1 h2 k1 k2 a1 e1 v1
Agachamento com Salto|qu|gl,pa|M|1|c|Desça até a metade, salte e caia com os joelhos dobrados.|Use carga leve e pare quando o salto ficar baixo.|squat jump|h1 h2 k1 k2 s1 a1 m1 v1 x1 e2
Afundo com Salto|qu|gl,pa|M|2|c|Desça em afundo, salte e troque as pernas no ar.|Caia sem barulho.|split squat jump alternating|h1 k1 k2 s1 a1 m1 v1
`, PESO);
  comPeso(`
Terra Romeno|po|gl,lo|M|0|c|Leve o quadril para trás com as costas retas até puxar atrás da coxa. Suba.|O peso desce perto das pernas.|romanian deadlift|h2 h4 k1 k2 k5 bz s1 a1 x1 e1 c1 u1 o1
Terra Romeno a uma Perna|po|gl,cr|M|1|c|Fique em um pé e incline o tronco, com a outra perna indo para trás. Suba. Troque.|O quadril não gira.|single leg romanian deadlift|h2 h4 k1 k2 k5 bz s1 a1 x1 e1 u1 o1 sm
Terra Romeno com Um Pé Atrás|po|gl|M|0|c|Ponha um pé meio passo atrás e leve o quadril para trás. Suba. Troque.|O peso fica no pé da frente.|staggered stance romanian deadlift|h4 k1 k2 k5 b1 s1 a1 l1 x1 e1 p1 o1 sm
Terra Romeno Aberto|po|ad,gl|M|1|c|Abra bem os pés, leve o quadril para trás e suba.|As costas ficam retas.|sumo romanian deadlift|h2 h4 k1 k2 b1 s1 a1 l1 e1 p1
Terra Romeno com Pausa|po|gl,lo|M|1|c|Desça até abaixo do joelho, segure 2 segundos e suba.|A barriga fica firme na pausa.|paused romanian deadlift|h2 k1 k2 s1 l1 x1 p1 sm
Terra Romeno Lento|po|gl,lo|M|1|c|Desça em 4 segundos e suba em 1.|Use menos carga.|tempo eccentric romanian deadlift|h2 k1 k2 b1 s1 x1 p1 sm
Terra Romeno na Ponta do Step|po|pa,gl|M|1|c|Ponha a ponta dos pés em uma anilha fina, leve o quadril para trás e suba.|Vá até onde as costas ficam retas.|toes elevated romanian deadlift|h2 k1 k2 b1 a1 x1
Levantamento Terra|po|gl,co,lo|M|1|c|Ponha o peso no chão, dobre os joelhos e o quadril e levante até ficar em pé. Desça igual.|As costas ficam retas do começo ao fim.|deadlift|h4 k2 k5 bz s1 a1 u1 o1
Levantamento Terra Sumô|gl|ad,po,lo|M|1|c|Abra bem os pés e levante o peso do chão até ficar em pé. Desça igual.|Os joelhos empurram para fora.|sumo deadlift|h4 k2 s1 a1 l1 x1 u1 e1 sm
Levantamento Terra com Um Pé Atrás|po|gl,lo|M|1|c|Ponha um pé meio passo atrás e levante o peso do chão. Desça igual. Troque.|O peso fica no pé da frente.|staggered stance deadlift|h2 k1 k2 k5 b1 s1 x1
Levantamento Terra a uma Perna|po|gl,cr|M|2|c|Fique em um pé, desça até pegar o peso no chão e suba. Troque.|Solte o peso no chão a cada repetição.|single leg deadlift dead stop|h2 h4 k1 k2 b1 s1 x1
Levantamento Terra com Pausa no Joelho|po|gl,lo|M|1|c|Suba o peso até o joelho, segure 2 segundos e termine.|O peso fica encostado nas pernas.|paused deadlift|h2 k1 k2 s1 x1
Bom Dia|po|gl,lo|M|1|c|Leve o quadril para trás com as costas retas e suba.|Os joelhos ficam pouco dobrados.|good morning|k1 bz s1 a1 c1 u1 o1
Remada Alta Aberta|om|tr|M|1|c|Puxe até a linha do peito, com os cotovelos abertos, e desça.|Pare se sentir pinçar o ombro.|wide upright row|h2 k2 b1 bz s1 p1 e1 sm
Encolhimento com Pausa|tr||M|0|c|Suba os ombros em direção às orelhas, segure 2 segundos e desça.|Não gire os ombros.|paused shrug|k2 b1 bz a1 x1 e1 p1 s1 sm
Encolhimento a uma Mão|tr|cr|M|0|c|Suba um ombro em direção à orelha e desça. Troque.|O corpo não inclina.|single arm shrug|h4 k5 e1
Encolhimento com Tronco Inclinado|tr|co|M|1|c|Incline um pouco o tronco e puxe os ombros para trás e para cima.|Os braços ficam esticados.|leaning kelso shrug|h2 k2 b1 bz x1 p1 sm
Remada Curvada|co|bi,lo|M|0|c|Incline o tronco com as costas retas, puxe até a barriga e desça.|O tronco não sobe a cada puxada.|bent over row|k1 k5 h4 s1 a1 x1 c1 u1 o1
Remada Curvada Supinada|co|bi|M|1|c|Incline o tronco, puxe com as palmas para cima até a barriga e desça.|Os cotovelos passam perto do corpo.|reverse grip bent over row|h2 bz k2 e1 p1 sm
Remada Curvada Alternada|co|bi,cr|M|1|c|Incline o tronco e puxe um lado de cada vez.|O tronco não gira.|alternating bent over row|k2 e1
Remada Curvada Aberta|co|tr,om|M|1|c|Incline o tronco e puxe com os cotovelos abertos até o peito.|Use menos carga.|wide grip bent over row|h2 k2 bz p1 e1 sm
Remada Curvada em Um Pé|co|cr,gl|M|2|c|Fique em um pé com o tronco inclinado, puxe até as costelas e desça.|O quadril fica alinhado.|single leg standing bent over row|h2 h4 k2 k5 b1 l1
Remada com Um Pé Atrás|co|bi,cr|M|0|c|Ponha um pé atrás, incline o tronco, puxe até as costelas e desça.|O tronco fica parado.|staggered stance bent over row|h2 h4 k2 k5 b1 l1 e1
Remada a partir do Chão|co|bi,lo|M|1|c|Incline o tronco, puxe o peso do chão até a barriga e solte no chão a cada vez.|O tronco fica quase deitado.|pendlay row dead stop|h2 h4 k2 k5 bz s1 x1 a1
`, FRENTE);
  comPeso(`
Elevação Pélvica no Banco|gl|po|M|0|c|Apoie as costas no banco, suba o quadril até alinhar e desça.|O queixo fica perto do peito.|hip thrust|a1 s1 lm e1
Elevação Pélvica no Banco a uma Perna|gl|po,cr|M|1|c|Apoie as costas no banco e suba o quadril com uma perna só. Troque.|O quadril não gira.|single leg hip thrust|h2 k1 b1 a1 s1 e1 lm
Ponte de Glúteo|gl|po|M|0|c|Com os joelhos dobrados, suba o quadril até alinhar e desça.|Aperte os glúteos em cima.|glute bridge|h2 s1 lm bs trx dz bo ag e2
Ponte de Glúteo a uma Perna|gl|po,cr|M|1|c|Com um pé no apoio e a outra perna no ar, suba o quadril e desça. Troque.|O quadril não gira.|single leg glute bridge|h2 k1 b1 a1 s1 e1 bs trx dz bo ag
Ponte Marchando|gl|po,cr|M|1|t|Segure o quadril alto e tire um pé de cada vez.|O quadril não cai na troca.|glute bridge march|h2 k1 a1 e1 bs trx bo ag
Ponte Isométrica|gl|po|M|0|t|Suba o quadril até alinhar e segure.|Continue respirando.|glute bridge hold|h2 k1 b1 a1 s1 e1 bs trx dz
Frog Pump|gl|ad|M|0|c|Junte as solas dos pés, abra os joelhos e suba o quadril.|Faça curto e rápido.|frog pump|k1 b1 a1 s1 e1
Ponte com Pés Elevados|gl|po|M|1|c|Apoie os calcanhares em um banco, suba o quadril e desça.|A lombar não arqueia em cima.|feet elevated glute bridge|h2 k1 b1 a1 s1 e1
Ponte com Abertura de Joelhos|gl|ab|M|0|c|Suba o quadril, abra os joelhos, feche e desça.|O quadril fica alto na abertura.|glute bridge abduction|h2 k1 a1
Flexora com Ponte|po|gl|C|1|r|Suba o quadril, puxe os calcanhares para perto e estique.|O quadril não cai.|supine hamstring curl|bs trx dz ag
Flexora com Ponte a uma Perna|po|gl,cr|C|2|r|Suba o quadril com uma perna, puxe o calcanhar e estique. Troque.|Domine com as duas pernas antes.|single leg supine hamstring curl|bs trx dz ag
Flexora com Descida Lenta|po|gl|C|1|r|Suba o quadril e deixe os calcanhares irem para longe bem devagar.|Volte com o quadril no chão.|eccentric hamstring curl|bs trx dz ag
`, QUADRIL);

  /* movimento de braço ou tronco: implementos × posturas */
  function comPostura(txt) {
    linhas(txt).forEach(([mov, g, sec, tp, nv, rg, faz, cuida, en, cods, posts, perMov]) => posts.split(" ").forEach(pk => cods.split(" ").forEach(k => {
      const c = MAO[k], p = POSTURA[pk]; if (!c || !p) { console.error("exercicios-variacoes.js: postura", mov, k, pk); return; }
      if (k === "trx" && !["pe", "up", "es"].includes(pk) || mov === "Rosca Direta" && pk === "ch" && ["b1", "bz"].includes(k)) return;
      const [nome, eq, pega, enP, mais, per, um] = c;
      poe({ nome: `${mov} ${p[0]} ${nome}`, jeito: p[0], g, sec, eq, tipo: tipoDe(tp, eq, per), niv: +nv + +mais + +p[3], reg: REG[rg === "c" && ["el", "trx"].includes(eq) ? "r" : rg], de: mov,
        en: `${p[2]} ${enP} ${en}`, per: MOTIVO[per || perMov], passos: [`${p[1]} ${pega}`, comLado(texto(faz, eq, um), um), texto(cuida, eq, um)] });
    })));
  }
  comPostura(`
Desenvolvimento|om|tc,cr|M|0|c|Leve o peso da altura dos ombros até o alto e desça devagar.|Não jogue a lombar para a frente.|overhead shoulder press|h2 h1 ha k2 k1 ka ki e2|se aj mj af up ch es
Desenvolvimento|om|tc,cr|M|0|c|Leve o peso da altura dos ombros até o alto e desça devagar.|Não jogue a lombar para a frente.|overhead shoulder press|b1 s1 a1 l1 l2 c1 g1 p1|aj mj af up es
Desenvolvimento Arnold|om|tc|M|1|c|Comece com as palmas para você e gire as mãos enquanto sobe. Volte girando.|Suba sem pressa.|arnold press|h2 h1 ha k2|aj mj af up ch es
Desenvolvimento Gangorra|om|tc,cr|M|1|c|Suba um braço enquanto o outro desce, sem parar.|O tronco não balança.|seesaw press|h2 k2|pe se aj mj af ch es
Push Press|om|tc,qu|F|1|c|Dobre um pouco os joelhos e use o impulso para levar o peso ao alto.|Desça amortecendo com as pernas.|push press|h1 ha k2 k1 ka s1 a1 l1 g1 u1|pe es
Rotação Cubana|om|tr|M|1|c|Puxe os cotovelos até a altura dos ombros, gire as mãos para cima e estique os braços.|Use carga bem leve.|cuban press rotation|h2 h1 k2 b1 bz a1 e2 p2|se aj mj af up
Halo em Volta da Cabeça|om|cr|F|0|c|Passe o peso em volta da cabeça, perto dela, e troque o sentido.|O tronco fica parado.|halo|kk a1 hh m1 c1 s1|pe mj af up ch|C
Rosca Direta|bi|an|M|0|c|Dobre os cotovelos levando o peso até os ombros e desça devagar.|Os cotovelos ficam ao lado do corpo.|bicep curl|h2 h1 ha k2 b1 bz a1 p2 p1 e2 e1|aj mj af up es ch
Rosca Martelo|bi|an|M|0|c|Com as palmas de frente uma para a outra, suba até os ombros e desça devagar.|Os cotovelos ficam ao lado do corpo.|hammer curl|h2 h1 ha k2 p2 e2|se aj mj af up es ch
Rosca Inversa|an|bi|M|0|c|Com as palmas para baixo, suba até os ombros e desça devagar.|Os punhos ficam retos.|reverse curl|h2 h1 ha b1 bz p2 e2|se aj mj af up
Rosca Zottman|bi|an|M|1|c|Suba com as palmas para cima, vire as mãos no alto e desça com elas para baixo.|Desça em 3 segundos.|zottman curl|h2 h1 ha|se aj mj af up es
Elevação Lateral|om|tr|M|0|c|Suba os braços para os lados até a altura dos ombros e desça devagar.|Use carga leve e não balance.|lateral raise|h2 h1 ha a1 p1 e2 e1|se aj mj af up ch es
Elevação Frontal|om|pe|M|0|c|Suba os braços à frente até a altura dos ombros e desça devagar.|O tronco não vai para trás.|front raise|h2 h1 ha a1 b1 bz p2 p1 e2|se aj mj af up ch
Elevação em Y|om|tr|M|1|c|Suba os braços em diagonal até acima da cabeça, com os polegares para cima. Desça devagar.|Os ombros ficam longe das orelhas.|y raise|h2 h1 e2 p2 trx|pe se aj mj af up
Tríceps Francês|tc|om|M|0|c|Leve o peso atrás da cabeça dobrando os cotovelos e estique os braços.|Os cotovelos apontam para a frente.|overhead tricep extension|hh h1 h2 kk bz a1 p2 p1 e2 e1|pe se aj mj af ch es
Tríceps Pulley|tc||M|0|c|Com os cotovelos colados no corpo, empurre para baixo até esticar e volte.|Só o antebraço se mexe.|tricep pushdown|p1 e2 e1|pe se aj mj af es
Tríceps Coice|tc|om|M|0|c|Incline o tronco, prenda os cotovelos ao lado do corpo e estique os braços para trás.|O cotovelo não sai do lugar.|tricep kickback|h2 h1 k1 p1 e2|af up es mj
Remada|co|bi|M|0|c|De frente para o ponto de apoio, puxe até as costelas e volte devagar.|O tronco fica parado.|mid row|p2 p1 e2 e1|pe se aj mj af up es ch
Remada com Giro|co|cr,bi|M|1|c|De frente para o ponto de apoio, puxe girando o peito para o lado do braço. Volte.|O giro vem das costas, não da lombar.|rotational row|p1 e1|pe aj mj af es
Face Pull|om|tr,co|M|0|c|Puxe até a altura do rosto, com os cotovelos altos, e volte devagar.|Junte as escápulas no fim.|face pull|p2 e2 trx|pe se aj mj af up es
Pulldown Estendido|co|tc|M|0|c|Com os braços esticados, puxe do alto até as coxas e volte devagar.|Os cotovelos quase não dobram.|straight arm pulldown|p2 p1 e2 e1|pe aj mj af es
Puxada Alta|co|bi|M|0|c|Puxe do alto até a frente dos ombros e volte devagar.|Não jogue o tronco para trás.|lat pulldown|p1 e2 e1|aj mj ch se
Supino|pe|tc,cr|M|0|c|De costas para o ponto de apoio, empurre à frente até esticar e volte devagar.|O tronco fica parado.|standing chest press|p1 e2 e1 l2|pe aj mj af up es
Crucifixo|pe|om|M|0|c|De costas para o ponto de apoio, feche os braços à frente como um abraço e volte.|Os cotovelos ficam pouco dobrados.|chest fly|p2 p1 e2 e1|pe aj mj af es se
Crucifixo Invertido|om|tr,co|M|0|c|Abra os braços para trás até a linha dos ombros e volte devagar.|Os ombros ficam baixos.|reverse fly|h2 h1 p2 p1 e2 e1 trx|af up es mj aj
Rotação Externa|om||M|0|c|Com o cotovelo dobrado e colado no corpo, gire a mão para fora e volte.|Use carga bem leve.|external rotation|p1 e1|se aj mj af
Rotação Interna|om||M|0|c|Com o cotovelo dobrado e colado no corpo, gire a mão para dentro e volte.|Use carga bem leve.|internal rotation|p1 e1|se aj mj af
Pallof Press|cr|om|M|0|c|De lado para o ponto de apoio, estique os braços à frente, segure 2 segundos e volte.|O tronco não gira.|pallof press|p2 e2 l2|aj mj af up es ch se
Pallof Isométrico|cr|om|M|0|t|De lado para o ponto de apoio, estique os braços à frente e segure.|O tronco não gira.|isometric pallof hold|p2 e2|pe aj mj af up es
Lenhador de Cima para Baixo|cr|om|M|0|c|Leve o peso do alto de um lado até o quadril do outro. Troque o lado na metade.|O giro sai do quadril e das costas juntos.|high to low chop|p2 e2 m1 hh kk a1 c1 g1|pe aj mj af es
Lenhador de Baixo para Cima|cr|om|M|0|c|Leve o peso do quadril de um lado até o alto do outro. Troque o lado na metade.|Os braços ficam quase esticados.|low to high lift chop|p2 e2 m1 hh kk a1 c1 g1|pe aj mj af es
Rotação de Tronco|cr||M|0|c|Com os braços à frente, gire o tronco para um lado e volte. Troque o lado na metade.|O quadril fica de frente.|oblique twist rotation|p2 e2 m1 a1 l2 g1|pe aj mj af es ch
Volante|om|cr|M|0|t|Segure o peso à frente do peito e gire como um volante, para os dois lados.|Os ombros ficam baixos.|steering wheel|a1 hh m1|se aj mj af up
Segurar à Frente|om|cr|M|0|t|Segure o peso com os braços esticados à frente, na altura dos ombros.|Não incline o corpo para trás.|front hold|a1 hh kk h2 m1|pe se aj mj af up
Flexão Lateral de Tronco|cr|lo|M|0|c|Incline o tronco para o lado do peso e volte. Troque o lado na metade.|Não incline para a frente.|side bend|h1 k1 a1 p1 e1|aj mj ch se
Remada Alta|om|tr|M|1|c|Puxe até a linha do peito, com os cotovelos altos, e desça.|Pare se sentir pinçar o ombro.|upright row|h2 h1 kk a1 p2 e2 s1|aj mj af es
Encolhimento|tr||M|0|c|Suba os ombros em direção às orelhas e desça devagar.|Não gire os ombros.|shrug|h2 k2 a1 e2|aj mj af se
`);

  /* deitado: implementos × apoio */
  function comApoio(txt) {
    linhas(txt).forEach(([mov, g, sec, tp, nv, rg, faz, cuida, en, cods, aps, perMov]) => aps.split(" ").forEach(ak => cods.split(" ").forEach(k => {
      const c = MAO[k], a = APOIO[ak]; if (!c || !a) { console.error("exercicios-variacoes.js: apoio", mov, k, ak); return; }
      const [nome, eq, pega, enP, mais, per, um] = c;
      poe({ nome: `${mov} ${a[0]} ${nome}`, jeito: a[0], g, sec, eq, tipo: tipoDe(tp, eq, per), niv: +nv + +mais + +a[3], reg: REG[rg === "c" && ["el", "trx"].includes(eq) ? "r" : rg], de: mov,
        en: `${enP} ${a[2]} ${en}`, per: MOTIVO[per || perMov], passos: [`${a[1]} ${pega}`, comLado(texto(faz, eq, um), um), texto(cuida, eq, um)] });
    })));
  }
  comApoio(`
Supino|pe|tc,om|M|0|c|Desça até o lado do peito e empurre até quase esticar os braços.|Os ombros ficam apoiados.|chest bench press|h2 h1 ha k2 k1 ka ki|in de ch bs po va
Supino|pe|tc,om|M|0|c|Desça até o lado do peito e empurre até quase esticar os braços.|Os ombros ficam apoiados.|chest bench press|k2 k1 ka ki e2|re
Supino|pe|tc,om|M|0|c|Desça até perto do peito e empurre até quase esticar os braços.|Os ombros ficam apoiados.|chest press|a1 s1 e2 p2|ch bs po
Supino Pegada Neutra|pe|tc|M|0|c|Com as palmas de frente uma para a outra, desça ao lado do peito e empurre.|Os cotovelos ficam perto do corpo.|neutral grip bench press|h1 ha k2|re in ch bs
Supino Pegada Neutra|pe|tc|M|0|c|Com as palmas de frente uma para a outra, desça ao lado do peito e empurre.|Os cotovelos ficam perto do corpo.|neutral grip bench press|h2|ch bs po
Supino com Pesos Juntos|pe|tc|M|1|c|Aperte um peso contra o outro, desça até o peito e empurre.|Não pare de apertar.|crush grip squeeze press|h2 k2|in de ch bs po
Supino Gangorra|pe|tc,cr|M|1|c|Suba um braço enquanto o outro desce, sem parar.|O tronco fica parado.|seesaw bench press|h2 k2|re in de ch bs po
Supino Fechado|tc|pe|M|1|c|Com as mãos na largura dos ombros, desça até o peito e empurre.|Os cotovelos ficam perto do corpo.|close grip bench press|b1 bz k2|in ch po
Supino|pe|tc,gl|M|1|c|Desça a barra até os braços tocarem o chão e empurre.|Peça ajuda para tirar a barra.|barbell floor press|b1 bz|po
Crucifixo|pe|om|M|0|c|Abra os braços com o cotovelo pouco dobrado e feche em cima do peito.|Desça só até a linha dos ombros.|chest fly|h2 h1 ha k2|in de ch bs po
Crucifixo|pe|om|M|0|c|Abra os braços com o cotovelo pouco dobrado e feche em cima do peito.|Desça só até a linha dos ombros.|chest fly|ha k2 k1 e2|re
Tríceps Testa|tc||M|1|c|Dobre só os cotovelos até o peso chegar ao lado da cabeça e estique.|Os cotovelos não abrem.|skull crusher lying tricep extension|h2 h1 ha k2|in de bs po
Tríceps Testa|tc||M|1|c|Dobre só os cotovelos até o peso chegar perto da testa e estique.|Os cotovelos não abrem.|skull crusher lying tricep extension|b1 a1 kk e2 p2|re in ch
Pullover|co|pe,tc|M|1|c|Leve o peso para trás da cabeça com os cotovelos pouco dobrados e volte.|Vá só até onde o ombro não puxa.|pullover|hh h2 kk a1 e2|in ch bs po va
Pullover|co|pe,tc|M|1|c|Leve o peso para trás da cabeça com os cotovelos pouco dobrados e volte.|Vá só até onde o ombro não puxa.|pullover|h2 h1 kk a1 m1 b1|re
Soco para o Teto|pe|om|M|0|c|Com os braços esticados, empurre o peso um pouco mais para cima só com as escápulas.|Os cotovelos não dobram.|serratus punch protraction|h1 k2 k1 b1 e2|re ch
`);

  /* de bruços no banco inclinado, e no banco Scott ou apoiado */
  linhas(`
Remada|co|bi|Puxe até as costelas e desça devagar.|O peito não sai do banco.|row|h2 h1 ha k2 k1 b1 bz e2
Remada Aberta|co|tr,om|Puxe com os cotovelos abertos e desça devagar.|O peito não sai do banco.|wide row|h2 k2 bz
Remada Supinada|co|bi|Puxe com as palmas para cima até as costelas e desça devagar.|O peito não sai do banco.|reverse grip row|h2 bz b1
Elevação Lateral|om|tr|Suba os braços para os lados até a altura dos ombros e desça.|Use carga leve.|lateral raise|h2 h1 ha
Elevação em T|tr|om,co|Abra os braços na linha dos ombros, com os polegares para cima, e desça.|Junte as escápulas em cima.|t raise|h2 h1 ha
Tríceps Coice|tc|om|Prenda os cotovelos ao lado do corpo e estique os braços para trás.|O cotovelo não sai do lugar.|tricep kickback|h2 h1 ha
Rosca Spider|bi|an|Com os braços pendurados, suba até os ombros e desça devagar.|Os cotovelos apontam para o chão.|spider curl|h1 ha k2 b1 p2
Rosca Martelo|bi|an|Com os braços pendurados e as palmas de frente, suba e desça devagar.|Os cotovelos apontam para o chão.|spider hammer curl|h2 h1 ha
Rosca Inversa|an|bi|Com as palmas para baixo, suba e desça devagar.|Os punhos ficam retos.|spider reverse curl|h2 bz b1
Rosca Zottman|bi|an|Suba com as palmas para cima, vire as mãos e desça com elas para baixo.|Desça em 3 segundos.|spider zottman curl|h2 ha
Encolhimento|tr|co|Junte as escápulas para trás sem dobrar os braços e desça.|O peito não sai do banco.|prone shrug|h1 k2 b1
Rotação Cubana|om|tr|Puxe os cotovelos para o lado, gire as mãos para cima e volte.|Use carga bem leve.|prone cuban rotation|h2 bz
`).forEach(([mov, g, sec, faz, cuida, en, cods]) => cods.split(" ").forEach(k => {
    const [nome, eq, pega, enP, mais, per, um] = MAO[k];
    poe({ nome: `${mov} de Bruços no Banco Inclinado ${nome}`, jeito: "de Bruços no Banco Inclinado", g, sec, eq, tipo: "M", niv: +mais, reg: eq === "el" ? "reps" : "carga", de: mov, en: `${enP} incline bench prone ${en}`, per: MOTIVO[per], passos: ["Deite de peito no banco inclinado. " + pega, comLado(texto(faz, eq, um), um), texto(cuida, eq, um)] });
  }));

  /* peso corporal: movimento × montagem. Montagem: código | nome | equipamento | posição | em inglês | nível a mais | registro | perigo | outro jeito de fazer */
  function montagem(txt, tab) {
    const M = tabela(tab);
    linhas(txt).forEach(([mov, g, sec, tp, nv, rg, faz, cuida, en, cods, perMov]) => cods.split(" ").forEach(k => {
      const c = M[k]; if (!c) { console.error("exercicios-variacoes.js: montagem", mov, k); return; }
      const [nome, eq, pos, enP, mais, reg, per, outro] = c, comeco = (faz.match(/^Com [^,]+, /) || [""])[0];
      poe({ nome: `${mov} ${nome}`, g, sec, eq, tipo: tp, niv: Math.max(0, +nv + +mais), reg: REG[reg || rg], de: mov, en: `${enP} ${en}`, per: MOTIVO[per || perMov], passos: [pos, outro ? comeco + (comeco ? outro : outro[0].toUpperCase() + outro.slice(1)) : faz, outro ? "Pare quando perder o controle." : cuida] });
    }));
  }
  montagem(`
Flexão|pe|tc,cr|C|0|r|Desça com o corpo reto até o peito chegar perto e empurre.|O quadril não cai.|push up|vt an2 mb1 pt cl
Flexão Aberta|pe|tc|C|0|r|Com as mãos afastadas, desça com o corpo reto e empurre.|Não abra os cotovelos acima do ombro.|wide push up|mb pb jo pt bn ag vt el hb trx bo
Flexão Fechada|tc|pe|C|1|r|Com as mãos na largura dos ombros, desça com os cotovelos no corpo e empurre.|O corpo desce inteiro.|close grip push up|mb pb jo pt bn ag vt el hb kb trx md
Flexão Diamante|tc|pe|C|1|r|Junte os indicadores e os polegares, desça até as mãos e empurre.|Pare se o punho doer.|diamond push up|mb pb jo pt vt el trx bo
Flexão Arqueiro|pe|tc,cr|C|2|r|Com as mãos bem afastadas, desça para um lado, com o outro braço esticado. Troque.|O quadril fica de frente para o chão.|archer push up|mb pb jo bn ag vt dz trx
Flexão com Mãos Desencontradas|pe|tc,cr|C|1|r|Ponha uma mão mais à frente que a outra, desça e empurre. Troque.|Faça igual dos dois lados.|staggered hand push up|mb pb jo bn vt el md
Flexão Pike|om|tc,cr|C|1|r|Com o quadril alto, desça a cabeça entre as mãos e empurre.|O pescoço fica solto.|pike push up|pb jo bn ag vt trx bs dz
Flexão Lenta|pe|tc|C|1|r|Desça em 4 segundos e suba em 1.|O corpo fica reto na descida.|eccentric tempo push up|mb pb jo bn ag vt el hb trx
Flexão com Pausa|pe|tc|C|1|r|Desça, segure 2 segundos perto do chão e empurre.|Não apoie o corpo.|pause push up|mb pb jo bn ag vt el hb trx
Flexão com Toque no Ombro|pe|cr,om|C|1|r|Faça uma flexão e, em cima, toque a mão no ombro contrário. Troque.|O quadril não balança.|shoulder tap push up|mb pb jo bn vt el trx
Flexão com Joelho ao Cotovelo|pe|cr|C|1|r|Enquanto desce, leve um joelho até o cotovelo do mesmo lado. Troque.|O quadril fica baixo.|spiderman push up|mb bn ag vt el hb
Flexão com uma Perna no Ar|pe|cr,gl|C|1|r|Tire um pé do apoio e faça a flexão. Troque na metade.|O quadril fica de frente para o chão.|single leg push up|mb pb bn ag vt hb trx
Flexão Mergulho|pe|om,tc|C|1|r|Comece com o quadril alto, desça o peito entre as mãos e suba olhando à frente. Volte.|Faça em um movimento só.|dive bomber push up|bn vt hb pb
Flexão Pseudo Planche|om|pe,tc|C|2|r|Com as mãos na altura da cintura, leve o corpo à frente, desça e empurre.|Pare se o punho doer.|pseudo planche push up|bn pb ag vt
Flexão Escapular|pe|om|C|0|r|Com os braços esticados, afunde o peito entre os ombros e empurre o chão.|Os cotovelos não dobram.|scapular push up|mb pb jo pt bn ag vt el trx an3
Flexão com Rotação em T|pe|cr,om|C|1|r|Faça uma flexão e gire o corpo com um braço para o teto. Troque.|Os pés giram junto.|t rotation push up|mb pb jo bn vt kb
Flexão Explosiva|pe|tc|C|2|r|Desça e empurre com força até as mãos saírem do apoio.|Caia com os cotovelos dobrados.|explosive plyometric push up|mb jo vt el pt
Flexão com Descida até o Chão|pe|tc,co|C|1|r|Desça até deitar, tire as mãos do chão e empurre para subir.|O corpo sobe inteiro.|hand release push up|jo vt pb0 el
Flexão com um Braço|pe|tc,cr|C|2|r|Abra os pés, ponha uma mão nas costas e faça a flexão com a outra. Troque.|O ombro não gira.|single arm push up|mb pb jo pt bn|O
`, `
mb|com Mãos no Banco|bc|Apoie as mãos no banco e deixe o corpo reto.|hands elevated incline|-1||
mb1|com Mãos no Step|st|Apoie as mãos no step e deixe o corpo reto.|step hands elevated|-1||
pb|com Pés no Banco|bc|Apoie os pés no banco e as mãos no chão, com o corpo reto.|bench feet elevated decline|1||
pb0|com Pés no Step|st|Apoie os pés no step e as mãos no chão, com o corpo reto.|step feet elevated|1||
jo|com Joelhos no Chão|pc|Apoie os joelhos e as mãos no chão, com o corpo reto.|kneeling|-1||
pt|na Parede|pc|Apoie as mãos na parede e dê um passo para trás.|wall|-1||
bn|nas Barrinhas|fx|Segure as barrinhas no chão e deixe o corpo reto.|parallette|1||
ag|nas Argolas Baixas|ag|Segure as argolas perto do chão e deixe o corpo reto.|ring|1||
vt|com Colete de Peso|vt|Vista o colete e fique em posição de flexão.|weighted vest|1||
el|com Elástico nas Costas|el|Passe o elástico nas costas e prenda embaixo das mãos.|superband resisted|1||
hb|com Mãos nos Halteres|ha|Apoie as mãos em dois halteres firmes no chão.|dumbbell|1||
kb|com Mãos nos Kettlebells|kb|Segure a alça de dois kettlebells firmes no chão.|kettlebell|1||Q
trx|com Pés no TRX|trx|Ponha os pés nas alças do TRX e as mãos no chão.|suspension feet elevated|1||
bs|com Pés na Bola Suíça|bs|Apoie os pés na bola e as mãos no chão.|stability ball feet elevated|1||
bo|com Mãos no Bosu|bo|Apoie as mãos nas bordas do bosu virado.|bosu|1||
md|com Mãos na Medicine Ball|md|Apoie as duas mãos na bola, com o corpo reto.|medicine ball|1||Q
dz|com Deslizante|dz|Ponha um deslizante embaixo de cada mão ou pé, em posição de flexão.|slider|1||
an2|com Pés no Bosu|bo|Apoie os pés no bosu e as mãos no chão.|bosu feet elevated|1||
an3|nos Antebraços|pc|Apoie os antebraços no chão e deixe o corpo reto.|forearm|0||
cl|com Mãos na Bola Suíça|bs|Apoie as mãos nas laterais da bola, encostada na parede.|stability ball hands|1||
`);
  montagem(`
Barra Fixa Pronada|co|bi|C|1|r|Suba até o queixo passar da barra e desça devagar.|Não balance o corpo.|pull up pronated|vt el cn neg iso tb
Barra Fixa Supinada|co|bi|C|1|r|Com as palmas para você, suba até o queixo passar e desça devagar.|Desça até esticar os braços.|chin up supinated|vt el cn neg iso ag tb
Barra Fixa Pegada Neutra|co|bi|C|1|r|Com as palmas de frente uma para a outra, suba e desça devagar.|Os ombros descem antes de puxar.|neutral grip pull up|vt el cn neg iso ag
Barra Fixa Aberta|co|tr|C|2|r|Com as mãos bem afastadas, suba até o queixo passar e desça.|Puxe com os cotovelos.|wide grip pull up|vt el cn neg iso ag tb
Barra Fixa Fechada|co|bi|C|1|r|Com as mãos juntas, suba até o queixo passar e desça.|Os cotovelos vão à frente.|close grip pull up|vt el cn neg iso
Barra Fixa Arqueiro|co|bi,cr|C|2|r|Suba para um lado, com o outro braço esticado. Desça e troque.|Desça sem girar.|archer pull up|vt el neg ag
Barra Fixa Comando|co|bi,cr|C|1|r|Fique de lado para a barra, com uma mão na frente da outra. Suba e troque o lado da cabeça.|Desça devagar.|commando pull up|vt el
Barra Fixa em L|co|cr,bi|C|2|r|Com as pernas esticadas à frente, suba e desça sem baixar as pernas.|Dobre os joelhos para facilitar.|l sit pull up|vt el ag neg
Barra Fixa com Joelhos no Alto|co|cr,bi|C|1|r|Com os joelhos no peito, suba e desça sem baixar as pernas.|Não balance.|tuck pull up|vt el ag neg
Barra Fixa Lenta|co|bi|C|1|r|Suba em 3 segundos e desça em 3.|Pare antes de perder o controle.|tempo pull up|vt el ag
Barra Fixa Pegada Mista|co|bi,an|C|1|r|Com uma palma para a frente e a outra para você, suba e desça. Troque na metade.|O corpo não gira.|mixed grip pull up|vt el neg iso
Barra Fixa Escapular|co|tr|C|0|r|Com os braços esticados, desça os ombros até o corpo subir um pouco. Solte devagar.|Os cotovelos não dobram.|scapular pull up|vt el ag tb
Barra Fixa Explosiva|co|bi|C|2|r|Puxe com força até o peito chegar na barra e desça com controle.|Pare quando perder velocidade.|explosive high pull up|vt el ag
`, `
vt|com Colete de Peso|vt|Vista o colete e pendure na barra.|weighted vest|1||
cn|com Cinto de Peso|an|Prenda uma anilha no cinto e pendure na barra.|weighted belt|1|p|
el|com Ajuda do Elástico|el|Prenda o elástico na barra e apoie o pé ou o joelho nele.|superband assisted|-1||
neg|só na Descida|fx|Suba com um banco até o queixo passar da barra.|negative eccentric|0|||desça o mais devagar que puder até esticar os braços.
iso|Parado em Cima|fx|Suba com um banco até o queixo passar da barra.|isometric hold top|0|t||segure com o queixo acima da barra.
ag|nas Argolas|ag|Pendure nas argolas, com os braços esticados.|ring|1||
tb|na Toalha|dz|Passe duas toalhas firmes na barra e segure uma em cada mão.|towel|1||
`);
  montagem(`
Remada Invertida|co|bi|C|0|r|Puxe o peito até as mãos e desça com o corpo reto.|O quadril não cai.|inverted row|jo pe vt trxp agp mj
Remada Invertida Supinada|co|bi|C|0|r|Com as palmas para cima, puxe o peito até as mãos e desça.|O corpo fica reto.|reverse grip inverted row|ba jo pe vt trx ag
Remada Invertida Aberta|co|tr,om|C|1|r|Com os cotovelos abertos, puxe até a parte alta do peito e desça.|Junte as escápulas em cima.|wide inverted row|ba jo pe vt trx ag
Remada Invertida a uma Perna|co|bi,cr|C|1|r|Tire um pé do chão, puxe o peito até as mãos e desça. Troque na metade.|O quadril não gira.|single leg inverted row|ba pe vt trx ag
Remada Invertida com um Braço|co|bi,cr|C|2|r|Segure com uma mão, puxe e desça sem girar. Troque.|Abra os pés para equilibrar.|single arm inverted row|ba jo trx ag
Remada Invertida Arqueiro|co|bi,cr|C|2|r|Puxe para um lado, com o outro braço esticado. Desça e troque.|O corpo fica reto.|archer inverted row|ba jo pe trx
Remada Invertida com Pausa|co|bi|C|1|r|Puxe, segure 2 segundos em cima e desça devagar.|Os ombros ficam baixos.|paused inverted row|ba jo pe vt trx ag
Remada Invertida Lenta|co|bi|C|1|r|Puxe em 1 segundo e desça em 4.|O corpo desce inteiro.|eccentric inverted row|ba jo pe vt trx ag
Remada Invertida Parado em Cima|co|bi|C|1|t|Puxe o peito até as mãos e segure.|Continue respirando.|isometric inverted row hold|ba jo pe vt trx ag
`, `
ba|na Barra Baixa|fx|Deite embaixo da barra baixa e segure com o corpo reto.|bar|0||
jo|com Joelhos Dobrados|fx|Deite embaixo da barra baixa, com os joelhos dobrados e os pés no chão.|bent knee|-1||
pe|com Pés no Banco|bc|Segure a barra baixa e apoie os calcanhares no banco.|feet elevated|1||
vt|com Colete de Peso|vt|Vista o colete e segure a barra baixa, com o corpo reto.|weighted vest|1||
trx|no TRX|trx|Segure as alças do TRX e incline o corpo reto para trás.|suspension|0||
ag|nas Argolas|ag|Segure as argolas e incline o corpo reto para trás.|ring|0||
trxp|no TRX com Pés no Banco|trx|Segure as alças do TRX e apoie os calcanhares no banco.|suspension feet elevated|1||
agp|nas Argolas com Pés no Banco|ag|Segure as argolas e apoie os calcanhares no banco.|ring feet elevated|1||
mj|embaixo da Mesa|ca|Deite embaixo de uma mesa firme e segure na borda.|table|0||Q
`);
  montagem(`
Mergulho|tc|pe,om|C|1|r|Desça até os cotovelos dobrarem a 90 graus e empurre.|Pare se o ombro doer.|dip|vt cn el neg
Mergulho com Pausa|tc|pe,om|C|2|r|Desça, segure 2 segundos e empurre.|Não relaxe os ombros embaixo.|pause dip|pa vt cn el
Mergulho Lento|tc|pe,om|C|2|r|Desça em 4 segundos e empurre.|O corpo não balança.|tempo eccentric dip|pa vt cn el
Mergulho com Tronco à Frente|pe|tc,om|C|1|r|Incline o tronco à frente, desça e empurre.|Pare quando o ombro chegar na altura do cotovelo.|chest forward lean dip|vt cn el
Apoio com Joelhos no Alto|cr|tc,om|C|1|t|Com os braços esticados, suba os joelhos até o quadril e segure.|Os ombros ficam baixos.|tuck l sit support hold|pa bn ag vt
Apoio com uma Perna Esticada|cr|tc,om|C|1|t|Com os braços esticados, estique uma perna à frente e segure. Troque.|Os ombros ficam baixos.|single leg l sit|pa bn ag vt
Tesoura em L|cr|tc,qu|C|2|t|Com as pernas esticadas à frente, suba uma e desça a outra, sem parar.|Os ombros ficam baixos.|l sit flutter kicks|pa bn ag fxp
L com Pernas Abertas|cr|ad,tc|C|2|t|Com os braços esticados, abra as pernas esticadas à frente e segure.|Alongue bem antes.|straddle l sit|pa bn ag pc
Subida de Joelhos no Apoio|cr|tc,om|C|1|r|Com os braços esticados, suba os joelhos até o quadril e desça.|O corpo não balança.|support knee raise|pa ag vt
`, `
pa|nas Paralelas|fx|Fique no apoio das paralelas, com os braços esticados.|parallel bar|0||
bn|nas Barrinhas|fx|Sente entre as barrinhas e tire o quadril do chão, com os braços esticados.|parallette|0||
ag|nas Argolas|ag|Fique no apoio das argolas, com os braços esticados.|ring|1||O
vt|com Colete de Peso|vt|Vista o colete e fique no apoio das paralelas.|weighted vest|1||
cn|com Cinto de Peso|an|Prenda uma anilha no cinto e fique no apoio das paralelas.|weighted belt|1|p|
el|com Ajuda do Elástico|el|Prenda o elástico nas paralelas e apoie os joelhos nele.|superband assisted|-1||
neg|só na Descida|fx|Suba nas paralelas com um banco e fique com os braços esticados.|negative|0||
fxp|Pendurado|fx|Pendure na barra com os braços esticados.|hanging bar|0||
pc|no Chão|pc|Sente com as mãos ao lado do quadril e empurre o chão.|floor|0||
`);
  montagem(`
Prancha|cr|om|C|0|t|Deixe o corpo reto, da cabeça aos calcanhares, e segure.|O quadril não cai nem sobe.|forearm plank|vt mi agp dz bnc pbn an
Prancha Alta|cr|om|C|0|t|Com os braços esticados, deixe o corpo reto e segure.|As mãos ficam embaixo dos ombros.|high plank|vt mi trxp agp bsm bo bn pbn an
Prancha com uma Perna no Ar|cr|gl|C|1|t|Tire um pé do apoio e segure. Troque na metade.|O quadril não gira.|single leg plank|vt mi trxp bsf bnc pbn bo
Prancha com um Braço à Frente|cr|om|C|2|t|Estique um braço à frente e segure. Troque na metade.|O quadril não gira.|single arm plank|vt trxp bnc pbn jo
Prancha com Toque no Ombro|cr|om|C|1|r|Com os braços esticados, toque a mão no ombro contrário. Troque.|O quadril não balança.|plank shoulder tap|vt mi trxp agp pbn bn jo an
Prancha com Joelho ao Cotovelo|cr|qu|C|1|r|Leve um joelho até o cotovelo do mesmo lado e volte. Troque.|O quadril fica baixo.|plank knee to elbow|vt mi trxp agp bo bn bnc
Prancha com Joelho Cruzado|cr|qu|C|1|r|Leve um joelho até o cotovelo contrário e volte. Troque.|O quadril gira pouco.|cross body mountain climber plank|vt mi trxp agp bo bn dz bnc
Prancha Subindo e Descendo|cr|tc,om|C|1|r|Passe dos antebraços para as mãos, um braço de cada vez, e volte.|Troque o braço que começa.|plank up down|vt mi trxp pbn jo bo
Prancha com Abertura de Pernas|cr|ab|C|1|r|Abra e feche os pés sem subir o quadril.|Os ombros ficam em cima das mãos.|plank jack|vt mi trxp agp dz
Prancha com Vai e Vem|cr|om|C|1|r|Balance o corpo para a frente e para trás, com o quadril parado.|O movimento é curto.|body saw|agp bsm mi vt
Prancha com Alcance à Frente|cr|om|C|1|r|Estique um braço à frente e volte. Troque.|O quadril fica de frente para o chão.|plank reach|vt mi trxp pbn jo dz
Escalador|cr|qu,om|C|0|t|Com os braços esticados, leve um joelho ao peito e troque rápido.|Os ombros ficam em cima das mãos.|mountain climber|vt mi agp bo bn dz bnc
Joelhos ao Peito em Prancha|cr|qu|C|1|r|Puxe os dois joelhos até o peito e estique.|O quadril não cai na volta.|knee tuck|agp dz
Pike em Prancha|cr|om|C|2|r|Suba o quadril com as pernas esticadas e volte.|O movimento é lento.|pike|agp
Prancha Lateral|cr|ab|C|0|t|De lado, suba o quadril até o corpo ficar reto e segure. Troque.|O ombro fica em cima do cotovelo.|side plank|vt mi agl bo bsl pbl kbl hbl
Prancha Lateral com Subida de Quadril|cr|ab|C|1|r|De lado, desça o quadril até perto do chão e suba. Troque.|O corpo não gira.|side plank hip lift|vt mi trxl agl bo pbl hbl
Prancha Lateral com Perna no Alto|cr|ab|C|2|t|De lado, suba a perna de cima e segure. Troque.|O quadril fica alto.|side plank leg raise star|vt mi bo pbl jol
Prancha Lateral com Giro por Baixo|cr|om|C|1|r|De lado, passe o braço de cima por baixo do corpo e volte. Troque.|O quadril fica alto.|side plank reach through thread|vt mi trxl agl hbl jol
Prancha Lateral com Joelho ao Cotovelo|cr|ab|C|1|r|De lado, junte o joelho e o cotovelo de cima e estique. Troque.|O quadril fica alto.|side plank crunch|vt mi trxl agl jol
`, `
vt|com Colete de Peso|vt|Vista o colete e fique em prancha.|weighted vest|1||
an|com Anilha nas Costas|an|Fique em prancha e peça para alguém pôr a anilha no quadril.|plate loaded|1||
mi|com Miniband|el|Ponha a miniband nos tornozelos e fique em prancha.|miniband|0||
trxp|com Pés no TRX|trx|Ponha os pés nas alças do TRX e fique em prancha.|suspension|1||
agp|com Pés nas Argolas|ag|Ponha os pés nas argolas baixas e fique em prancha.|ring feet|1||
bsm|com Mãos na Bola Suíça|bs|Apoie as mãos ou os antebraços na bola, com o corpo reto.|stability ball|1||
bsf|com Pés na Bola Suíça|bs|Apoie os pés na bola e fique em prancha.|stability ball feet elevated|1||
bo|no Bosu|bo|Apoie os braços no bosu e fique em prancha.|bosu|1||
bn|nas Barrinhas|fx|Segure as barrinhas e fique em prancha.|parallette|0||
bnc|com Braços no Banco|bc|Apoie os braços no banco e deixe o corpo reto.|bench elevated|0||
pbn|com Pés no Banco|bc|Apoie os pés no banco e fique em prancha.|bench feet elevated|1||
dz|com Pés no Deslizante|dz|Ponha os pés nos deslizantes e fique em prancha.|slider|0||
jo|com Joelhos no Chão|pc|Apoie os joelhos e fique com o tronco reto.|kneeling|0||
trxl|com Pés no TRX|trx|Ponha os pés nas alças do TRX e vire de lado, apoiado no antebraço.|suspension|1||
agl|com Pés nas Argolas|ag|Ponha os pés nas argolas baixas e vire de lado.|ring|1||
bsl|com Antebraço na Bola Suíça|bs|Apoie o antebraço na bola e fique de lado.|stability ball|1||
pbl|com Pés no Banco|bc|Apoie os pés no banco e o antebraço no chão, de lado.|bench feet elevated|1||
jol|com Joelho no Chão|pc|Fique de lado, apoiado no antebraço e no joelho de baixo.|kneeling|0||
kbl|com Kettlebell|kb|Fique de lado, com um kettlebell apoiado no quadril.|kettlebell|1||
hbl|com Halter|ha|Fique de lado, apoiado no antebraço, com um halter leve na mão de cima.|dumbbell|1||
`);
  montagem(`
Abdominal Supra|cr||M|0|r|Suba os ombros tirando as costas do apoio e desça devagar.|Não puxe o pescoço.|crunch|kb md sb pl dc
Abdominal Completo|cr|qu|M|0|r|Suba o tronco até sentar e desça devagar.|Não use impulso.|sit up|ha kb an sb dc cl
Abdominal Canivete|cr|qu|M|2|r|Suba o tronco e as pernas ao mesmo tempo, tocando os pés. Desça.|Dobre os joelhos para facilitar.|v up|kb an md bsp mi
Abdominal Canivete a uma Perna|cr|qu|M|1|r|Suba o tronco e uma perna, tocando o pé. Desça e troque.|Desça devagar.|single leg v up|ha kb an md
Abdominal com Pernas Dobradas|cr|qu|M|1|r|Junte o peito e os joelhos e estique sem encostar os pés no chão.|A lombar não arqueia.|tuck up|ha kb an md bsp
Posição de Canoa|cr||M|1|t|Deixe os braços e as pernas esticados fora do chão e segure.|A lombar fica colada no chão.|hollow body hold|ha kb an md mi vt
Balanço de Canoa|cr||M|1|t|Na posição de canoa, balance para a frente e para trás.|O corpo não muda de forma.|hollow body rock|ha an md vt
Tesoura Deitado|cr|qu|M|0|t|Com as pernas esticadas fora do chão, suba uma e desça a outra.|A lombar fica no chão.|flutter kicks hollow|ha kb an md mi
Pernas Cruzadas Deitado|cr|ad|M|0|t|Com as pernas esticadas fora do chão, cruze uma por cima da outra.|A lombar fica no chão.|scissor kicks|ha kb an mi
Elevação de Pernas Deitado|cr|qu|M|1|r|Suba as pernas esticadas até apontar para o teto e desça devagar.|A lombar não sai do chão.|lying leg raise|ha kb an md bsp mi bcd
Abdominal Bicicleta|cr|qu|M|0|r|Leve um cotovelo ao joelho contrário e troque sem parar.|Não puxe o pescoço.|bicycle crunch|ha an md mi bsb
Rotação Russa|cr||M|0|r|Sente inclinado para trás e gire o tronco de um lado para o outro.|As costas ficam retas.|russian twist|ha kb sb cl mc
Rotação Russa com Pés no Ar|cr|qu|M|1|r|Tire os pés do chão e gire o tronco de um lado para o outro.|As costas ficam retas.|feet elevated russian twist|ha kb an md sb cl mc
Limpador de Para-brisa|cr||M|2|r|Com as pernas para o teto, desça para um lado, volte e troque.|Os ombros ficam no chão.|windshield wiper|ha kb an md ba bsp
Dead Bug|cr||M|0|r|Estique um braço e a perna contrária, volte e troque.|A lombar fica no chão.|dead bug|kb an md mi bsb rl pl
Dead Bug com Braços Parados|cr|om|M|0|r|Segure o peso no alto e estique uma perna de cada vez.|A lombar fica no chão.|dead bug legs only|ha kb an md ba mi
Bird Dog|cr|gl,lo|M|0|r|Estique um braço e a perna contrária, segure e troque.|O quadril não gira.|bird dog|mi bcq bo dzq haq
Abdominal Infra|cr||M|0|r|Leve os joelhos ao peito tirando o quadril do apoio e desça devagar.|Não use impulso.|reverse crunch|kb md ha bsp mi bcd dc
Abdominal com Toque nos Calcanhares|cr||M|0|r|Tire os ombros do chão e toque um calcanhar e depois o outro.|O pescoço fica solto.|heel touches|ha an mi
`, `
ha|com Halter|ha|Deite ou sente no chão com um halter leve nas mãos.|dumbbell|1|c|
kb|com Kettlebell|kb|Deite ou sente no chão com um kettlebell leve nas mãos.|kettlebell|1|c|
an|com Anilha|an|Deite ou sente no chão com uma anilha leve nas mãos.|plate|1|c|
md|com Medicine Ball|md|Deite ou sente no chão com a bola nas mãos.|medicine ball|1|c|
sb|com Saco de Areia|sb|Deite ou sente no chão com o saco de areia no peito.|sandbag|1|c|
ba|com Barra|ba|Deite no chão com a barra firme acima do peito.|barbell|1|c|N
cl|com Clava|cl|Deite ou sente no chão com a clava em pé nas mãos.|clubbell|1|c|
mc|com Macebell|mc|Deite ou sente no chão com a macebell nas mãos.|macebell|1|c|
mi|com Miniband nos Pés|el|Ponha a miniband em volta dos pés.|miniband|1||
vt|com Colete de Peso|vt|Vista o colete e deite no chão.|weighted vest|1||
bsp|com Bola Suíça entre os Pés|bs|Deite e segure a bola entre os pés.|stability ball|1||
bsb|na Bola Suíça|bs|Deite com a lombar na bola, ou segure a bola entre as mãos e os joelhos.|stability ball|1||
bcd|no Banco|bc|Deite no banco reto e segure atrás da cabeça.|bench|0||
bcq|no Banco|bc|Fique em quatro apoios em cima do banco reto.|bench|1||
dc|no Banco Declinado|bc|Prenda os pés e deite no banco declinado.|decline bench|1||
rl|no Rolo|rl|Deite com a coluna em cima do rolo.|foam roller|1||
pl|na Polia|cb|Deite de costas para a polia baixa e segure a corda.|cable|0|c|
bo|no Bosu|bo|Apoie os joelhos no bosu e as mãos no chão.|bosu|1||
dzq|com Deslizante|dz|Em quatro apoios, ponha um deslizante embaixo da mão e do pé que vão se mexer.|slider|0||
haq|com Halter|ha|Em quatro apoios, segure um halter leve na mão que vai se mexer.|dumbbell|1|c|
`);
  montagem(`
Subida de Joelhos|cr|qu|C|0|r|Suba os joelhos até o peito e desça sem balançar.|Os ombros ficam ativos.|hanging knee raise|ag vt mdp tr hap
Subida de Joelhos para o Lado|cr|qu|C|1|r|Suba os joelhos para um lado, desça e troque.|O corpo não balança.|hanging oblique knee raise|fx ag vt mdp tr
Subida de Pernas Esticadas|cr|qu|C|1|r|Suba as pernas esticadas até a altura do quadril e desça devagar.|Não jogue o corpo.|hanging leg raise|ag vt mdp tr hap
Joelhos ao Cotovelo|cr|co|C|1|r|Suba os joelhos até os cotovelos e desça devagar.|Não balance.|hanging knees to elbows|ag vt
Pés até as Mãos|cr|co|C|2|r|Suba as pernas esticadas até as mãos e desça devagar.|Não balance.|hanging toes to hands|ag vt
L Pendurado|cr|qu|C|1|t|Suba as pernas esticadas até a altura do quadril e segure.|Os ombros ficam ativos.|hanging l sit|fx ag vt mdp
Joelhos no Alto Pendurado|cr|qu|C|0|t|Suba os joelhos até o quadril e segure.|Os ombros ficam ativos.|hanging tuck l sit|fx ag vt mdp
Tesoura Pendurado|cr|qu|C|1|t|Com as pernas à frente, suba uma e desça a outra sem parar.|O corpo não balança.|hanging flutter kicks|fx ag vt
Bicicleta Pendurado|cr|qu|C|1|t|Pedale no ar com os joelhos altos.|O corpo não balança.|hanging bicycle|fx ag vt tr
Limpador de Para-brisa Pendurado|cr|co|C|2|r|Com os pés no alto, desça as pernas para um lado e troque.|Dobre os joelhos para facilitar.|hanging windshield wiper|ag vt
`, `
fx|na Barra Fixa|fx|Pendure na barra com os braços esticados.|bar|0||
ag|nas Argolas|ag|Pendure nas argolas com os braços esticados.|ring|1||
vt|com Colete de Peso|vt|Vista o colete e pendure na barra.|weighted vest|1||
mdp|com Bola entre os Pés|md|Segure uma bola leve entre os pés e pendure na barra.|medicine ball|1||
hap|com Halter entre os Pés|ha|Prenda um halter leve entre os pés e pendure na barra.|dumbbell|1|c|
tr|com Tiras de Braço|fx|Apoie os braços nas tiras presas na barra e pendure.|ab strap|0||
`);
  montagem(`
Parada de Mão|om|cr|C|2|t|Suba as pernas até alinhar o corpo e segure.|Aprenda antes a sair de lado.|handstand|bn vtw
Flexão em Parada de Mão|om|tc,cr|C|2|r|Desça a cabeça até perto do chão e empurre.|Desça sempre com controle.|handstand push up|bn vtw neg lv
Planche com Pernas Abertas|om|cr,pe|C|2|t|Leve o corpo à frente, tire os pés do chão com as pernas abertas e segure.|Domine a versão com joelhos no peito antes.|straddle planche|bn ag2 el
Planche com Joelhos no Peito|om|cr,pe|C|2|t|Leve o corpo à frente, tire os pés do chão com os joelhos no peito e segure.|Os braços ficam esticados.|tuck planche|bn ag2 el
Flexão em Planche|om|pe,tc|C|2|r|Com os pés fora do chão, dobre os cotovelos e empurre.|Domine a planche parada antes.|planche push up|bn ag2 el
Front Lever com Joelhos no Peito|co|cr|C|2|t|Suba até o corpo ficar paralelo ao chão, com os joelhos no peito, e segure.|Os braços ficam esticados.|tuck front lever|ag3 el3 vt3
Front Lever com uma Perna|co|cr|C|2|t|Fique paralelo ao chão, com uma perna esticada e a outra dobrada. Troque.|O quadril fica alto.|single leg front lever|ag3 el3 fx3
Front Lever com Pernas Abertas|co|cr|C|2|t|Fique paralelo ao chão, com as pernas esticadas e abertas, e segure.|O quadril não dobra.|straddle front lever|ag3 el3 fx3
Front Lever Completo|co|cr|C|2|t|Fique paralelo ao chão, com o corpo todo reto, e segure.|Só para quem domina as versões mais fáceis.|full front lever|ag3 el3
Subida para Front Lever|co|cr|C|2|r|Com os braços esticados, suba o corpo reto até ficar paralelo ao chão e desça.|Os cotovelos não dobram.|front lever raise|ag3 el3 fx3
Remada em Front Lever com Joelhos no Peito|co|bi,cr|C|2|r|Fique paralelo ao chão com os joelhos no peito, puxe até a barriga e estique.|O quadril não cai.|tuck front lever pull up|ag3 el3 vt3
Remada em Front Lever com Pernas Abertas|co|bi,cr|C|2|r|Fique paralelo ao chão com as pernas abertas, puxe e estique.|O quadril não cai.|straddle front lever pull up|ag3 el3 fx3
Back Lever com uma Perna|co|om,lo|C|2|t|Passe para trás e fique paralelo ao chão, com uma perna esticada. Troque.|Só para quem não tem dor no ombro.|single leg back lever|ag3 fx3|O
Back Lever com Pernas Abertas|co|om,lo|C|2|t|Passe para trás e fique paralelo ao chão, com as pernas abertas.|Só para quem não tem dor no ombro.|straddle back lever|ag3 fx3|O
`, `
bn|nas Barrinhas|fx|Segure as barrinhas no chão e leve os ombros à frente das mãos.|parallette|0||O
vtw|na Parede com Colete de Peso|vt|Vista um colete leve e apoie os pés na parede.|weighted vest wall|0||B
neg|só na Descida|pc|Fique em parada de mão na parede, com uma almofada embaixo da cabeça.|negative wall|0||B|desça a cabeça até a almofada o mais devagar que puder.
lv|com Elástico|el|Prenda um elástico no alto, passe no quadril e fique em parada de mão.|superband assisted|0||B
ag2|nas Argolas|ag|Fique no apoio das argolas, com os braços esticados.|ring|0||O
el|com Ajuda do Elástico|el|Prenda o elástico no alto e passe no quadril, com as mãos no chão.|superband assisted|0||O
ag3|nas Argolas|ag|Pendure nas argolas, com os braços esticados.|ring|0||
el3|com Ajuda do Elástico|el|Prenda o elástico na barra, passe no quadril e pendure.|superband assisted|0||
fx3|na Barra Fixa|fx|Pendure na barra, com os braços esticados.|bar|0||
vt3|com Colete de Peso|vt|Vista um colete leve e pendure na barra.|weighted vest|0||
`);

  /* levantamentos rápidos: saída × movimento × implemento × final */
  const SAIDA = tabela(`
g|da Coxa|Comece em pé, com o peso na altura das coxas.|hang|0
d|do Chão|Comece com o peso parado no chão, entre os pés.|dead|0
`);
  const RAPIDO = tabela(`
h2|com Halteres|ha|Segure um halter em cada mão.|double dumbbell||
h1|com um Halter|ha|Segure um halter em uma mão.|single arm dumbbell||u
k2|com Dois Kettlebells|kb|Segure um kettlebell em cada mão.|double kettlebell|1|
k1|com Kettlebell em uma Mão|kb|Segure um kettlebell em uma mão.|single arm kettlebell||u
b1|com Barra|ba|Segure a barra na largura dos ombros.|barbell|1|
s1|com Saco de Areia|sb|Segure o saco de areia pelas alças.|sandbag||
u1|com Saco Búlgaro|bu|Segure as alças do saco búlgaro.|bulgarian bag||
`);
  const FINAL = tabela(`
-|||Volte pelo mesmo caminho.|||
de|com Desenvolvimento|om|Estique os braços até o alto e volte.|overhead press||
pp|com Push Press|om|Leve ao alto com impulso das pernas. Volte.|push press||
pj|com Jerk|om|Dê um impulso e entre embaixo do peso. Volte.|push jerk|1|R
sj|com Split Jerk|om|Dê um impulso e receba no alto, com os pés em afundo.|split jerk|1|R
ag|com Agachamento|qu|Agache com o peso nos ombros e levante. Volte.|front rack squat||
th|com Thruster|qu,om|Agache e leve ao alto na subida. Volte.|thruster|1|
af|com Afundo à Frente|qu|Dê um passo à frente em afundo e volte.|forward lunge|1|
ar|com Afundo Reverso|qu|Dê um passo para trás em afundo e volte.|reverse lunge|1|
al|com Afundo Lateral|qu|Dê um passo para o lado em afundo e volte.|lateral lunge|1|
co|com Cossaco|ad|Desça em cossaco para um lado e volte.|cossack squat|1|
`);
  [["Clean", "ct", "gl,tr", "Estique o quadril e receba o peso nos ombros.", "clean", "h2 h1 k2 k1 s1", "- de pp pj sj ag th af ar al co", ""],
    ["Clean", "ct", "gl,tr", "Estique o quadril e receba a barra nos ombros.", "clean", "b1", "pp pj sj ag th af ar de", ""],
    ["Clean", "ct", "gl,tr", "Estique o quadril e receba o saco no peito.", "clean", "u1", "- de pp ag th ar", ""]
  ].forEach(([mov, g, sec, faz, en, cods, fins]) => ["g", "d"].forEach(sk => cods.split(" ").forEach(k => fins.split(" ").forEach(fk => {
    const s = SAIDA[sk], [nome, eq, pega, enP, mais, um] = RAPIDO[k], f = FINAL[fk];
    poe({ nome: `${mov} ${s[0]} ${f[0] ? f[0] + " e " + nome.replace(/^com /, "") : nome}`, g, sec: [...new Set([...sec.split(","), ...f[1].split(",").filter(Boolean)])].join(","), eq, tipo: "F", niv: 1 + +mais + +f[4], reg: "carga", de: mov,
      en: `${enP} ${s[2]} ${en} ${f[3]}`, per: MOTIVO[f[5]], passos: [`${s[1]} ${pega}`, `${faz} ${f[2]}`, um ? "As costas ficam retas na saída. Troque o lado na metade." : "As costas ficam retas na saída."] });
  }))));
  ["g", "d"].forEach(sk => ["h2", "h1", "k1", "k2", "s1"].forEach(k => ["-", "sq", "re", "co"].forEach(fk => {
    const s = SAIDA[sk], [nome, eq, pega, enP, , um] = RAPIDO[k];
    const F = { "-": ["", "Volte pelo mesmo caminho.", ""], sq: ["com Agachamento no Alto", "Agache com o peso no alto e levante. Volte.", "overhead squat"], re: ["com Afundo Reverso", "Dê um passo para trás em afundo. Volte.", "reverse lunge"], co: ["com Cossaco", "Desça em cossaco com o peso no alto. Volte.", "cossack squat"] }[fk];
    poe({ nome: `Snatch ${s[0]} ${F[0] ? F[0] + " e " + nome.replace(/^com /, "") : nome}`, g: "ct", sec: "om,gl" + (fk === "-" ? "" : ",qu"), eq, tipo: "F", niv: 2, reg: "carga", de: "Snatch", en: `${enP} ${s[2]} snatch ${F[2]}`, per: MOTIVO.R,
      passos: [`${s[1]} ${pega}`, `Estique o quadril e leve o peso ao alto de uma vez. ${F[1]}`, um ? "O peso sobe perto do corpo. Troque o lado na metade." : "O peso sobe perto do corpo."] });
  })));

  /* duas partes: pernas + braços */
  const PERNA = tabela(`
Agachamento|qu|gl|Agache e levante|squat|0
Agachamento Sumô|gl|qu,ad|Agache com os pés afastados e levante|sumo squat|0
Agachamento com Calcanhar Elevado|qu|gl|Agache com os calcanhares em uma anilha fina e levante|cyclist squat|1
Afundo à Frente|qu|gl|Dê um passo à frente em afundo e volte|forward lunge|1
Afundo Reverso|gl|qu|Dê um passo para trás em afundo e volte|reverse lunge|0
Afundo Lateral|ad|qu,gl|Dê um passo para o lado em afundo e volte|lateral lunge|1
Afundo Cruzado|gl|qu,ab|Leve um pé para trás cruzando, desça e volte|curtsy lunge|1
Afundo Parado|qu|gl|Desça em afundo parado e suba|split squat|0
Agachamento Búlgaro|qu|gl|Desça com o pé de trás no banco e suba|bulgarian split squat|1
Agachamento Cossaco|ad|qu,gl|Desça em uma perna, com a outra esticada, e suba|cossack squat|1
Subida na Caixa|qu|gl|Suba na caixa com um pé e desça|step up|1
Terra Romeno|po|gl,lo|Leve o quadril para trás com as costas retas e suba|romanian deadlift|0
`);
  const BRACO = tabela(`
Desenvolvimento|om|leve o peso ao alto|overhead press thruster|h2 h1 k2 k1 b1 s1 a1 l1
Rosca|bi|faça uma rosca até os ombros|bicep curl|h2 k2 bz e2
Rosca Martelo|bi|faça uma rosca com as palmas de frente|hammer curl|h2
Elevação Lateral|om|suba os braços para os lados até os ombros|lateral raise|h2
Elevação Frontal|om|suba os braços à frente até os ombros|front raise|h2 a1 kk
Giro de Tronco|cr|gire o tronco para um lado e depois para o outro|rotation twist|hh kk a1 m1 c1 s1
Remada|co|puxe o peso até as costelas|row|h2 k2 p2 e2
`);
  const JUNTO = {
    Desenvolvimento: "Agachamento com Calcanhar Elevado|Agachamento Sumô|Afundo à Frente|Afundo Reverso|Afundo Lateral|Afundo Cruzado|Afundo Parado|Agachamento Búlgaro|Agachamento Cossaco|Subida na Caixa",
    Rosca: "Agachamento|Agachamento Sumô|Afundo à Frente|Afundo Reverso|Afundo Lateral|Afundo Parado|Subida na Caixa|Terra Romeno|Afundo Cruzado",
    "Rosca Martelo": "Agachamento|Afundo Reverso|Afundo Lateral|Subida na Caixa|Terra Romeno",
    "Elevação Lateral": "Agachamento|Agachamento Sumô|Afundo Reverso|Afundo à Frente|Afundo Cruzado|Subida na Caixa",
    "Elevação Frontal": "Agachamento Sumô|Afundo Reverso|Afundo à Frente|Afundo Lateral",
    "Giro de Tronco": "Agachamento|Afundo à Frente|Afundo Reverso|Afundo Lateral|Afundo Parado|Subida na Caixa",
    Remada: "Terra Romeno|Afundo Reverso|Afundo Lateral|Afundo Parado|Agachamento"
  };
  Object.entries(JUNTO).forEach(([bn, ps]) => ps.split("|").forEach(pn => {
    const [g, sec, faz, enP, nv] = PERNA[pn], [gb, fazB, enB, cods] = BRACO[bn];
    cods.split(" ").forEach(k => {
      const [nome, eq, pega, enM, mais, per, um] = MAO[k];
      poe({ nome: `${pn} e ${bn} ${nome}`, g, sec: [...new Set([...sec.split(","), gb])].filter(x => x !== g).join(","), eq, tipo: "F", niv: +nv + +mais, reg: eq === "el" ? "reps" : "carga", de: pn, en: `${enM} ${enP} ${enB}`, per: MOTIVO[per],
        passos: [pega, `${faz}. Depois ${texto(fazB, eq, um)}.${um ? " Troque o lado na metade." : ""}`, "Escolha a carga pelo braço, que cansa primeiro."] });
    });
  }));

  /* caminhadas com peso */
  comPeso(`
Caminhada de Costas|qu|cr,gl|F|1|d|Ande para trás com passos curtos e firmes.|Confira se o caminho está livre.|backward carry walk|h1 h2 k1 k2 k3 k4 k5 b1 s1 s2 a1 v1
Caminhada em Linha|cr|pa,ab|F|1|d|Ande com um pé bem na frente do outro, em linha reta.|Olhe para a frente.|tandem line carry walk|h1 h2 h4 k1 k2 k3 k4 k5 k7 s1 a1 v1
Caminhada com Joelho Alto|cr|qu|F|1|d|Ande subindo cada joelho até a altura do quadril.|Pare um segundo em cada pé.|marching carry high knee|h1 h2 h4 k1 k2 k3 k4 k5 k7 b1 s1 s2 a1 m1 v1
Caminhada|cr|co,tr|F|0|d|Ande com passos curtos, a barriga firme e o tronco reto.|Solte o peso agachando.|carry walk|h1 h3 h5 h6 k1 k6 k9 b1 b2 b4 s2 s3 s4 a1 a2 c2 g1 u1 v1 x1
`, PESO);

  /* clava e macebell: movimento × como fazer junto */
  const CLAVAS = [
    ["Moinho", "om", "cr,an", "Passe por trás das costas em círculo e volte à frente", "mill", "C", "cl mc c1 cd"],
    ["Moinho Reverso", "om", "cr,an", "Passe pela frente e depois por trás das costas", "reverse mill", "C", "cl mc c1"],
    ["Arremesso para Trás", "tc", "om,an", "Leve por cima do ombro até as costas e puxe de volta à frente", "shield cast", "C", "cl c1 cd"],
    ["Círculo por Dentro", "om", "an", "Desça por dentro, passe ao lado da perna e suba em círculo", "inside circle", "", "cl c1 cd mc"],
    ["Círculo por Fora", "om", "an", "Desça por fora, passe ao lado da perna e suba em círculo", "outside circle", "", "cl c1 cd mc"],
    ["Giro 360", "om", "co,cr", "Faça um círculo completo por trás da cabeça e pare à frente", "360", "C", "mc m1"],
    ["Balanço 10 para 2", "om", "tr,an", "Passe por trás das costas de um lado do alto para o outro", "10 to 2", "C", "mc"],
    ["Balanço", "gl", "po,an", "Balance entre as pernas e suba até a altura do peito", "swing", "", "cl c1 cd mc"],
    ["Bandeira Lateral", "om", "an", "Estique o braço para o lado até ficar deitada e volte", "side flag press", "", "cl c1 cd"]
  ], FERRO = {
    cl: ["com Clava a Duas Mãos", "cl", "Segure a clava com as duas mãos, em pé à frente do peito.", "double arm clubbell", ""], c1: ["com Clava em uma Mão", "cl", "Segure a clava com uma mão, em pé à frente do ombro.", "single arm clubbell", "u"],
    cd: ["com Duas Clavas", "cl", "Segure uma clava em cada mão, em pé à frente dos ombros.", "double clubbell", ""], mc: ["com Macebell a Duas Mãos", "mc", "Segure a macebell em pé, com uma mão perto da outra.", "macebell", ""], m1: ["com Macebell em uma Mão", "mc", "Segure uma macebell leve com uma mão, perto da bola.", "single arm macebell", "u"]
  }, JEITO = [["", "", "", 0], ["Ajoelhado", "Ajoelhe em um colchonete. ", "tall kneeling", 0], ["em Afundo Parado", "Fique em afundo parado. ", "isometric split squat", 1], ["em Um Pé", "Fique em um pé só. ", "single leg standing bent knee", 1], ["com Agachamento", "", "squat", 1, ". Depois agache"], ["com Afundo Reverso", "", "reverse lunge", 1, ". Depois faça um afundo para trás"]];
  CLAVAS.forEach(([mov, g, sec, faz, en, per, fs]) => fs.split(" ").forEach(fk => JEITO.forEach(([jn, jp, je, mais, jf]) => {
    if (!jn && !["c1", "cd", "m1"].includes(fk) || mov === "Balanço" && /Ajoelhado|Um Pé/.test(jn) || fk === "cd" && jn === "em Um Pé") return;
    const [nome, eq, pega, enF, um] = FERRO[fk];
    poe({ nome: [mov, jn, nome].filter(Boolean).join(" "), g, sec: jf ? sec + ",qu" : sec, eq, tipo: "F", niv: 1 + mais, reg: "carga", de: mov, en: `${enF} ${en} ${je}`, per: MOTIVO[per],
      passos: [jp + pega, `${faz}${jf || ""}. ${um ? "Troque o lado." : "Repita."}`, "Use pouco peso e deixe espaço livre em volta."] });
  })));

  /* corda naval e arremessos: movimento × postura */
  const ONDA = [["Ondas Alternadas", "Suba um braço enquanto o outro desce, rápido", "alternating wave", "r"], ["Ondas Duplas", "Suba e desça os dois braços juntos", "double wave", "r"], ["Batida no Chão", "Suba a corda até o alto e bata no chão", "power slam", "r"], ["Círculos para Fora", "Faça círculos para fora com os dois braços", "outward circle", "r"], ["Círculos para Dentro", "Faça círculos para dentro com os dois braços", "inward circle", "r"], ["Ondas de um Lado para o Outro", "Leve as duas mãos juntas de um lado para o outro", "side to side slam", "r"]];
  const ONDE = [["em Afundo Parado", "Desça em afundo parado e segure a corda.", "isometric split squat"], ["Ajoelhado", "Ajoelhe em um colchonete e segure a corda.", "tall kneeling"], ["Meio Ajoelhado", "Ponha um joelho no chão e segure a corda.", "half kneeling"], ["Agachado", "Desça em meio agachamento e segure a corda.", "squat hold"], ["em Um Pé", "Fique em um pé e segure a corda.", "single leg standing"], ["com Saltos", "Segure a corda com os joelhos dobrados e salte a cada movimento.", "squat jump"]];
  ONDA.forEach(([mov, faz, en]) => ONDE.forEach(([nome, pos, enP], i) => poe({ nome: `${mov} ${nome} na Corda Naval`, g: "ct", sec: "om,cr", eq: "cn", tipo: "F", niv: i > 3 ? 2 : 1, reg: "tempo", de: "Corda Naval", en: `battle rope ${enP} ${en}`, passos: [pos, faz + ".", "O tronco fica firme e a respiração continua."] })));
  const JOGA = [["Arremesso do Peito", "pe", "tc,cr", "Empurre a bola do peito para a parede e pegue de volta.", "chest pass"], ["Arremesso Lateral", "cr", "om,gl", "Fique de lado, gire e jogue a bola na parede. Troque o lado na metade.", "side toss rotational throw"], ["Arremesso acima da Cabeça", "co", "cr,om", "Leve a bola atrás da cabeça e jogue na parede.", "overhead throw"], ["Batida de Bola no Chão", "ct", "co,cr", "Leve a bola ao alto e bata no chão à frente dos pés.", "slam", "sl"], ["Batida de Bola ao Lado", "cr", "co,om", "Leve a bola ao alto e bata no chão ao lado do pé. Troque.", "side slam rotational", "sl"]];
  const JONDE = [["Ajoelhado", "Ajoelhe em um colchonete, com a bola nas mãos.", "tall kneeling", 0], ["Meio Ajoelhado", "Ponha um joelho no chão, com a bola nas mãos.", "half kneeling", 0], ["em Afundo Parado", "Fique em afundo parado, com a bola nas mãos.", "split stance", 1], ["em Um Pé", "Fique em um pé só, com a bola nas mãos.", "single leg", 2], ["com Passo", "Fique em pé com a bola e dê um passo antes de soltar.", "step", 1], ["com Salto", "Fique em pé com a bola e salte ao soltar.", "jump", 1], ["com Agachamento", "Fique em pé com a bola e agache antes de soltar.", "squat", 1]];
  JOGA.forEach(([mov, g, sec, faz, en, eq = "md"]) => JONDE.forEach(([nome, pos, enP, nv]) => poe({ nome: `${mov} ${nome}`, g, sec, eq, tipo: "F", niv: nv, reg: "reps", de: mov, en: `${eq === "sl" ? "slam ball" : "medicine ball"} ${enP} ${en}`, passos: [pos, faz, "Comece com uma bola leve."] })));

  /* saltos */
  montagem(`
Salto para a Frente|qu|gl,pa|F|1|r|Balance os braços, salte para a frente e segure a queda.|Caia com os joelhos dobrados.|broad jump|vt um ha md se
Salto para o Lado|ab|qu,gl|F|1|r|Salte para o lado, segure a queda e volte.|O joelho não entra para dentro.|lateral jump|vt um bx ha md se
Salto na Caixa|qu|gl,pa|F|1|r|Salte para cima da caixa, estique o corpo e desça andando.|Escolha uma altura que você domina.|box jump|sen joe vt lat gir md
Salto sobre a Barreira|qu|pa,gl|F|1|r|Salte por cima da barreira baixa e caia sem barulho.|Use uma barreira que caia fácil.|hurdle jump|dois lat um se
Salto com Joelhos no Peito|qu|cr,pa|F|1|r|Salte alto, leve os joelhos ao peito e caia macio.|Pare quando o salto ficar baixo.|tuck jump|vt um se
Salto do Patinador|ab|gl,qu|F|1|r|Salte de lado de um pé para o outro.|O joelho aponta para a frente.|skater jump|vt md ha trx mi
`, `
dois|com os Dois Pés|pc|Fique em pé com os pés na largura do quadril.|double leg|0||
vt|com Colete de Peso|vt|Vista um colete leve e fique em pé.|weighted vest|1||
um|em Um Pé|pc|Fique em um pé só, com o joelho pouco dobrado.|single leg|1||
ha|com Halteres Leves|ha|Segure um halter leve em cada mão.|dumbbell|1||
md|com Medicine Ball|md|Segure uma bola leve junto do peito.|medicine ball|1||
se|em Sequência|pc|Fique em pé e prepare-se para saltar várias vezes seguidas.|continuous|1||
bx|por cima do Step|st|Fique ao lado do step.|step lateral|0||
sen|Saindo Sentado|cx|Sente em um banco baixo, de frente para a caixa.|seated|1||
joe|Saindo de Joelhos|cx|Ajoelhe em um colchonete, de frente para a caixa.|kneeling|1||J
lat|de Lado|cx|Fique de lado para o obstáculo.|lateral|1||
gir|com Giro|cx|Fique de lado para a caixa e gire no ar.|rotational 90|1||
trx|com Apoio no TRX|trx|Segure as alças do TRX à frente.|suspension|0||
mi|com Miniband|el|Ponha a miniband logo acima dos joelhos.|miniband|0||
`);

  /* tríceps, bíceps, panturrilha e outros isolados: tempo e pausa */
  montagem(`
Copenhague Curta|ad|cr|C|1|t|De lado, apoie o joelho de cima, suba o quadril e segure. Troque.|O corpo fica reto.|bent knee copenhagen plank|bc trx ag bs
Copenhague Longa|ad|cr|C|2|t|De lado, apoie o pé de cima, suba o quadril e segure. Troque.|Domine a versão curta antes.|copenhagen plank|bc trx ag
Copenhague com Perna de Baixo Subindo|ad|cr|C|2|r|De lado, apoie a perna de cima e suba a de baixo até encostar. Troque.|O quadril fica alto.|copenhagen plank leg lift|bc trx ag
Nórdica com Ajuda|po|gl|C|1|r|Desça o corpo reto o mais devagar que puder e volte com ajuda.|O quadril não dobra.|assisted nordic hamstring curl|el bt bsn
Nórdica Reversa com Ajuda|qu|cr|C|1|r|Ajoelhado, incline o corpo reto para trás e volte.|Vá só até onde o joelho não dói.|assisted reverse nordic|el trx bt
Agachamento Sissy com Ajuda|qu|cr|C|1|r|Leve os joelhos à frente e o tronco para trás em linha reta. Volte.|Desça pouco no começo.|assisted sissy squat|el trx bt
Pistol com Ajuda|qu|gl|C|1|r|Desça em uma perna, com a outra à frente, e suba com pouca ajuda dos braços. Troque.|Use os braços só no fim.|assisted pistol squat|el ag bt bc
`, `
bc|no Banco|bc|Use um banco firme na altura do joelho como apoio.|bench|0||
trx|no TRX|trx|Use as alças do TRX, na altura do joelho ou da mão, como apoio.|suspension|0||
ag|nas Argolas|ag|Use as argolas, na altura do joelho ou da mão, como apoio.|ring|0||
bs|na Bola Suíça|bs|Use a bola suíça como apoio, encostada na parede.|stability ball|0||
bsn|na Bola Suíça|bs|Ajoelhe com os pés presos e ponha a bola à frente, embaixo das mãos.|stability ball|0||
el|com Elástico|el|Prenda um elástico forte no alto e segure ou passe no peito.|superband|0||
bt|com Bastão|bt|Apoie um bastão no chão à frente, para dividir a carga.|stick|0||
`);
  /* roda, deslizante, barra e bola: rolamentos */
  montagem(`
Rolamento Ajoelhado|cr|om,co|C|1|r|Leve os braços à frente com o corpo reto e volte.|A lombar não afunda.|kneeling rollout|ha kb dz bsr
Rolamento em Pé|cr|om,co|C|2|r|De pé, leve os braços à frente até o corpo ficar reto e volte.|Só para quem domina o ajoelhado.|standing rollout|ro ba trx ag dz
Rolamento Ajoelhado em Diagonal|cr|om,co|C|2|r|Leve os braços à frente e para um lado, volte e troque.|A lombar não afunda.|oblique kneeling rollout|ro ba trx ag dz bsr
Rolamento até a Metade|cr|om|C|0|r|Leve os braços à frente só até a metade e volte.|Aumente a distância aos poucos.|half range rollout|ro ba trx ag dz
Rolamento Parado à Frente|cr|om|C|2|t|Leve os braços à frente, segure e volte.|Continue respirando.|rollout hold|ro ba trx ag bsr
Rolamento com um Braço|cr|om,co|C|2|r|Leve um braço à frente, com o outro apoiado, e volte. Troque.|O quadril não gira.|single arm rollout|dz trx ag
`, `
ro|com Roda|ro|Segure a roda com as duas mãos, embaixo dos ombros.|ab wheel|0||
ba|com Barra|ba|Segure uma barra com anilhas redondas no chão.|barbell|0||
ha|com Halteres|ha|Segure dois halteres redondos no chão.|dumbbell|0||
kb|com Kettlebell|kb|Deite o kettlebell no chão e segure a alça.|kettlebell|0||
trx|no TRX|trx|Segure as alças do TRX com os braços esticados e incline o corpo.|suspension|0||
ag|nas Argolas|ag|Segure as argolas com os braços esticados e incline o corpo.|ring|0||
dz|com Deslizante|dz|Ponha um deslizante embaixo de cada mão.|slider|0||
bsr|na Bola Suíça|bs|Apoie os antebraços na bola.|stability ball|0||
`);

  /* kettlebell de fundo para cima nas duas mãos, implementos do mesmo lado ou do lado contrário, pneu */
  const INVERT = tabela(`
ki2|com Dois Kettlebells Invertidos|kb|Segure um kettlebell em cada mão, com o fundo para cima.|double kettlebell bottoms up|2|I|
kia|Alternando com Kettlebells Invertidos|kb|Segure dois kettlebells com o fundo para cima e alterne os braços.|alternating double kettlebell bottoms up|2|I|
kih|com Kettlebell Invertido a Duas Mãos|kb|Segure um kettlebell com as duas mãos, de fundo para cima.|kettlebell bottoms up horn grip|1|I|
kio|com Kettlebell Invertido no Alto|kb|Segure o kettlebell no alto, com o fundo para cima.|single arm kettlebell bottoms up overhead|2|I|u
kid|com Dois Kettlebells Invertidos no Alto|kb|Segure dois kettlebells no alto, com o fundo para cima.|double kettlebell bottoms up overhead|2|I|
`);
  const LADO = tabela(`
hm|com Halter do Lado da Perna que Trabalha|ha|Segure um halter do mesmo lado da perna que trabalha.|single arm dumbbell suitcase ipsilateral|||
hc|com Halter do Lado Contrário|ha|Segure um halter do lado contrário ao da perna que trabalha.|single arm dumbbell suitcase contralateral|||
km|com Kettlebell no Ombro da Perna que Trabalha|kb|Apoie o kettlebell no ombro do mesmo lado da perna que trabalha.|single arm kettlebell front rack ipsilateral|1||
kc|com Kettlebell no Ombro Contrário|kb|Apoie o kettlebell no ombro contrário ao da perna que trabalha.|single arm kettlebell front rack contralateral|1||
ks|com Kettlebell do Lado Contrário|kb|Segure um kettlebell do lado contrário ao da perna que trabalha.|single arm kettlebell suitcase contralateral|||
hr|com Halter no Ombro Contrário|ha|Apoie um halter no ombro contrário ao da perna que trabalha.|single arm dumbbell front rack contralateral|1||
kac|com Kettlebell no Alto do Lado Contrário|kb|Segure o kettlebell no alto, do lado contrário ao da perna que trabalha.|single arm kettlebell overhead contralateral|2|A|
hac|com Halter no Alto do Lado Contrário|ha|Segure um halter no alto, do lado contrário ao da perna que trabalha.|single arm dumbbell overhead contralateral|2|A|
lc|com Landmine no Ombro Contrário|lm|Apoie a ponta da barra no ombro contrário ao da perna que trabalha.|single arm landmine front rack contralateral|1||
sc|com Saco de Areia no Ombro Contrário|sb|Apoie o saco de areia no ombro contrário ao da perna que trabalha.|sandbag shoulder contralateral|1||
cc|com Clava do Lado Contrário|cl|Segure a clava em pé, do lado contrário ao da perna que trabalha.|single arm clubbell order contralateral|1||
mc|com Macebell do Lado Contrário|mc|Segure a macebell em pé, do lado contrário ao da perna que trabalha.|single arm macebell order contralateral|1||
pc|na Polia com a Mão Contrária|cb|Segure a alça com a mão contrária à perna que trabalha.|single arm cable contralateral|||
tc|no TRX com a Mão Contrária|trx|Segure uma alça com a mão contrária à perna que trabalha.|single arm suspension contralateral|||
`);
  const PNEU = tabela(`pn|no Pneu|pn|Deite o pneu no chão e confira se ele está firme.|tire|||
po|o Pneu|pn|Deite o pneu no chão, com a corda bem presa.|tire|||`);
  comPeso(`
Afundo Reverso no Deslizante|gl|qu,cr|M|1|c|Com um pé no deslizante, deslize esse pé para trás, desça e volte. Troque.|O peso fica no pé parado.|slider reverse lunge|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 b1 b2 s1 a1 m1 c1 g1 v1 t1
Afundo Lateral no Deslizante|ad|qu,gl|M|1|c|Com um pé no deslizante, deslize esse pé para o lado, desça e volte. Troque.|A perna que desliza fica esticada.|slider lateral lunge|h1 h2 h3 h4 k1 k2 k3 k4 k5 k7 b1 b2 s1 a1 m1 c1 g1 v1 t1
Afundo Cruzado no Deslizante|gl|qu,ab|M|1|c|Com um pé no deslizante, deslize para trás cruzando, desça e volte. Troque.|O joelho da frente não entra para dentro.|slider curtsy lunge|h1 h2 h3 h4 k1 k2 k3 k4 k5 b1 b2 s1 a1 m1 c1 g1 v1 t1
Panturrilha com Joelhos Dobrados no Degrau|pa||M|1|c|Apoie a ponta dos pés no degrau, dobre um pouco os joelhos e suba os calcanhares.|Segure em um apoio.|bent knee deficit calf raise|h1 h4 k1 k5 b1 v1 sm
Panturrilha em Pé|pa||M|0|c|Suba na ponta dos pés, segure 1 segundo e desça devagar.|Os joelhos ficam quase retos.|calf raise|c1 g1 u1 a2 e2
Panturrilha a uma Perna no Degrau|pa||M|1|c|Apoie a ponta de um pé no degrau, desça o calcanhar e suba. Troque.|Segure em um apoio com a mão livre.|single leg deficit calf raise foot elevated|h4 k5 v1 o1 e2 sm
Agachamento na Ponta dos Pés|qu|pa,gl|M|2|c|Suba os calcanhares, desça assim até onde conseguir e suba.|Faça perto de um apoio.|toe balance squat|h1 h2 k1 k2 a1 m1 v1 t1
Afundo Parado com os Dois Pés Elevados|gl|qu|M|2|c|Ponha cada pé em um degrau firme, desça entre eles e suba. Troque.|Teste os degraus antes de pôr carga.|deficit split squat both feet elevated|h2 h1 k1 k2 v1
Agachamento Kang|gl|po,qu|M|2|c|Leve o quadril para trás, desça para o agachamento, volte ao tronco inclinado e suba.|Use carga leve.|kang squat good morning|b1 s1 s3 a1 k1 h1 e2 v1
Agachamento com Rotação do Tronco|qu|cr,gl|M|1|c|Agache e, ao subir, gire o tronco e o pé de trás para um lado. Troque.|Deixe o pé girar junto.|squat to rotation|h1 k1 a1 m1 l1 s1 c1 g1
Agachamento com Joelho Alto|qu|gl,cr|M|1|c|Agache e, ao subir, leve um joelho até a altura do quadril. Troque.|Pare um segundo em um pé.|squat to knee drive|h1 h2 k1 k2 a1 m1 s1 v1 e1
Agachamento com Chute à Frente|qu|gl,cr|M|1|c|Agache e, ao subir, chute à frente com controle. Troque.|Chute só até onde o quadril deixa.|squat to front kick|h1 k1 a1 m1 v1 e1
Agachamento com Passo Lateral|qu|gl,ab|M|0|c|Agache, dê um passo para o lado e agache de novo. Volte.|Fique com os joelhos dobrados no passo.|squat lateral step|h1 h2 k1 k2 a1 m1 s1 v1
Agachamento e Panturrilha|qu|pa,gl|M|0|c|Agache, suba e termine na ponta dos pés.|Pare um segundo no alto.|squat to calf raise|h1 h2 h3 k1 k2 b1 a1 m1 s1 v1 e2 sm
Agachamento Búlgaro Isométrico|qu|gl|M|1|t|Com o pé de trás no banco, desça e segure. Troque.|Continue respirando.|bulgarian split squat isometric hold rear foot elevated|h1 h2 h4 k1 k2 k5 b1 a1 v1 sm
Agachamento Búlgaro Um e Meio|qu|gl|M|2|c|Desça tudo, suba até a metade, desça de novo e suba. Troque.|Use menos carga que no normal.|one and a half bulgarian split squat|h1 h2 k1 k2 b1 a1 v1 sm
Cadeira na Parede a uma Perna|qu|gl|M|2|t|Encoste as costas na parede, dobre os joelhos e tire um pé do chão. Troque.|O quadril não cai para o lado.|single leg wall sit|h1 k1 a1 m1 v1
Descida da Caixa Lenta de Lado|qu|gl,ab|M|1|c|Fique de lado na caixa e desça um calcanhar em 3 segundos. Suba. Troque.|O joelho segue a direção do pé.|lateral step down eccentric box|h1 h4 k1 k5 a1 v1 t1
`, PESO);
  comPeso(`
Agachamento|qu|gl,cr|M|0|c|Desça como se fosse sentar, até onde conseguir, e suba.|Pare quando perder o equilíbrio do peso.|squat|kih kio kid
Agachamento com Calcanhar Elevado|qu|gl|M|0|c|Ponha os calcanhares em uma anilha fina, desça com o tronco reto e suba.|Os joelhos vão à frente dos pés.|cyclist squat heels elevated|kih kio kid
Agachamento Cossaco|ad|qu,gl|M|1|c|Abra bem as pernas e desça em uma, com a outra esticada. Suba e troque.|O calcanhar da perna dobrada fica no chão.|alternating cossack squat|kih kio kid
Agachamento Pistol|qu|gl,cr|M|2|c|Estique uma perna à frente, desça na outra e suba.|Desça só até onde o calcanhar fica no chão.|pistol squat|kih kid
Afundo à Frente|qu|gl,cr|M|0|c|Dê um passo à frente, desça até o joelho de trás chegar perto do chão e volte. Troque.|O joelho da frente segue a direção do pé.|forward lunge|kih kio kid
Afundo Reverso|gl|qu,cr|M|0|c|Dê um passo para trás, desça até o joelho chegar perto do chão e volte. Troque.|O peso fica no pé da frente.|reverse lunge|kih kio kid
Afundo Lateral|ad|qu,gl|M|0|c|Dê um passo para o lado, dobre esse joelho e volte. Troque.|A outra perna fica esticada.|lateral lunge|kih kio kid
Afundo Cruzado|gl|qu,ab|M|1|c|Leve um pé para trás e para o lado, cruzando. Desça e volte. Troque.|O joelho da frente não entra para dentro.|curtsy lunge|kih kio kid
Afundo Parado|qu|gl|M|0|c|Fique com um pé à frente e outro atrás. Desça e suba sem tirar os pés do lugar. Troque.|O tronco fica reto.|split squat|kih kio kid
Agachamento Búlgaro|qu|gl|M|1|c|Apoie o pé de trás no banco. Desça e suba com a perna da frente. Troque.|O joelho segue a direção do pé.|bulgarian split squat rear foot elevated|kih kio kid
Passada|gl|qu,cr|M|1|c|Ande dando passos longos e descendo o joelho de trás perto do chão.|O tronco fica reto.|walking lunge|kih kio kid
Subida na Caixa|qu|gl|M|0|c|Ponha um pé inteiro na caixa, suba e desça devagar. Troque.|Não empurre com o pé de baixo.|step up box|kih kio kid
Marcha no Lugar|cr|qu,gl|M|0|t|Suba um joelho até a altura do quadril, desça e troque.|O tronco não balança.|march|kih kio kid
Caminhada|cr|om,an|F|1|d|Ande com passos curtos e o tronco parado.|Olhe para a frente.|carry walk|kih kio kid
Desenvolvimento em Pé|om|tc,cr|M|1|c|Leve o peso da altura dos ombros até o alto e desça devagar.|Os punhos ficam retos.|standing overhead press|ki2 kia
Desenvolvimento Sentado|om|tc|M|1|c|Sente com as costas retas, leve o peso ao alto e desça devagar.|Os punhos ficam retos.|seated overhead press|ki2 kia
Desenvolvimento Ajoelhado|om|tc,cr|M|1|c|Ajoelhe com o quadril esticado, leve o peso ao alto e desça devagar.|Os punhos ficam retos.|tall kneeling overhead press|ki2 kia
Desenvolvimento Sentado no Chão|om|tc,cr|M|2|c|Sente com as pernas esticadas, leve o peso ao alto e desça devagar.|O tronco não vai para trás.|z press|ki2 kia
Push Press|om|tc,qu|F|2|c|Dobre um pouco os joelhos e use o impulso para levar o peso ao alto.|Desça com calma, sem soltar.|push press|ki2 kia
Thruster|qu|om,gl|F|2|c|Agache e use a subida para levar o peso ao alto.|Use carga leve.|thruster|ki2 kia
Thruster com Calcanhar Elevado|qu|om,gl|F|2|c|Com os calcanhares em uma anilha fina, agache e use a subida para levar o peso ao alto.|Use carga leve.|cyclist thruster heels elevated|ki2 kia
Supino no Chão|pe|tc,om|M|1|c|Deite no chão com os joelhos dobrados. Empurre até esticar os braços e desça devagar.|Os punhos ficam retos.|floor press|ki2 kia
Supino no Banco Reto|pe|tc,om|M|2|c|Deite no banco, empurre até esticar os braços e desça devagar.|Os punhos ficam retos.|bench press|ki2 kia
Rosca Direta em Pé|bi|an|M|1|c|Suba o peso até os ombros e desça devagar.|Os cotovelos ficam ao lado do corpo.|standing bicep curl|kih
`, INVERT);
  comPeso(`
Afundo Reverso|gl|qu,cr|M|0|c|Dê um passo para trás com a mesma perna, desça e volte. Troque na metade.|O quadril fica de frente.|reverse lunge|hm hc km kc ks hr kac hac lc sc cc mc pc tc
Afundo à Frente|qu|gl,cr|M|0|c|Dê um passo à frente com a mesma perna, desça e volte. Troque na metade.|O tronco não inclina para o lado.|forward lunge|hm hc km kc ks hr kac hac lc sc cc mc
Afundo Lateral|ad|qu,gl|M|0|c|Dê um passo para o lado com a mesma perna, desça e volte. Troque na metade.|A outra perna fica esticada.|lateral lunge|hm hc km kc ks hr kac hac lc sc cc mc pc
Afundo Cruzado|gl|qu,ab|M|1|c|Leve a mesma perna para trás cruzando, desça e volte. Troque na metade.|O joelho da frente não entra para dentro.|curtsy lunge|hm hc km kc ks hr lc sc cc mc tc
Afundo Parado|qu|gl|M|0|c|Fique com um pé à frente e outro atrás. Desça e suba. Troque na metade.|O tronco não inclina para o lado.|split squat|hm hc km kc ks hr kac hac lc sc cc mc pc tc
Agachamento Búlgaro|qu|gl|M|1|c|Apoie o pé de trás no banco. Desça e suba com a perna da frente. Troque na metade.|O tronco não inclina para o lado.|bulgarian split squat rear foot elevated|hm hc km kc ks hr kac hac lc sc pc tc
Subida na Caixa|qu|gl|M|0|c|Ponha um pé inteiro na caixa, suba e desça devagar. Troque na metade.|Não empurre com o pé de baixo.|step up box|hm hc km kc ks hr kac hac sc cc mc pc tc
Agachamento Pistol|qu|gl,cr|M|2|c|Estique uma perna à frente, desça na outra e suba. Troque na metade.|Desça só até onde o calcanhar fica no chão.|pistol squat|hc kc ks tc|J
Agachamento Patinador|qu|gl|M|2|c|Dobre uma perna para trás, desça na outra e suba. Troque na metade.|Ponha uma almofada embaixo do joelho.|skater squat|hc kc ks tc|J
Terra Romeno a uma Perna|po|gl,lo|M|1|c|Fique em um pé e incline o tronco, com a outra perna indo para trás. Suba. Troque na metade.|O quadril não gira.|single leg romanian deadlift|hm hc ks pc
Afundo Reverso com Joelho Alto|gl|qu,cr|M|1|c|Dê um passo para trás, desça e suba levando o joelho ao alto. Troque na metade.|Pare um segundo em um pé.|reverse lunge knee drive|hm hc km kc ks hr kac lc sc pc
Afundo Reverso no Deslizante|gl|qu,cr|M|1|c|Com um pé no deslizante, deslize esse pé para trás e volte. Troque na metade.|O peso fica no pé parado.|slider reverse lunge|hm hc km kc ks hr kac cc mc
Afundo Lateral no Deslizante|ad|qu,gl|M|1|c|Com um pé no deslizante, deslize esse pé para o lado e volte. Troque na metade.|A perna que desliza fica esticada.|slider lateral lunge|hm hc km kc ks hr kac cc mc
Afundo Cruzado no Deslizante|gl|qu,ab|M|1|c|Com um pé no deslizante, deslize para trás cruzando e volte. Troque na metade.|O joelho da frente não entra para dentro.|slider curtsy lunge|hm hc km kc ks hr cc mc
`, LADO);
  comPeso(`
Subida|qu|gl|F|0|r|Ponha um pé inteiro na borda, suba e desça devagar. Troque.|Pise na borracha, não no buraco.|step up|pn
Subida Lateral|gl|qu,ab|F|1|r|Fique de lado, ponha um pé na borda, suba e desça. Troque.|Pise na borracha, não no buraco.|lateral step up|pn
Subida com Joelho Alto|qu|gl,cr|F|1|r|Suba na borda e leve o outro joelho até a altura do quadril. Desça e troque.|Pise na borracha, não no buraco.|step up knee drive|pn
Subida com Salto|qu|gl,pa|F|1|r|Com um pé na borda, salte e troque os pés no ar.|Caia sem barulho.|step up jump alternating|pn
Entrar e Sair com Salto|qu|pa,gl|F|1|r|Salte para dentro do pneu e depois para fora, com os pés abertos.|Confira se o espaço está livre.|in and out squat jump|pn
Salto Lateral por Cima|qu|gl,pa|F|2|r|Apoie as mãos na borda e salte com os pés para o outro lado.|Comece devagar.|lateral jump through|pn
Flexão com Mãos|pe|tc,om|F|0|r|Apoie as mãos na borda, desça o peito e empurre.|O corpo fica reto.|hands elevated push up|pn
Flexão com Pés|pe|om,tc|F|1|r|Apoie os pés na borda e as mãos no chão. Desça e empurre.|A lombar não afunda.|feet elevated decline push up|pn
Mergulho com as Mãos|tc|pe,om|F|0|r|Sente na borda, apoie as mãos, desça o quadril à frente e suba.|Desça só até onde o ombro deixa.|bench dip|pn
Escalador com Mãos|cr|om,qu|F|0|t|Apoie as mãos na borda e leve um joelho de cada vez ao peito.|O quadril fica baixo.|mountain climber|pn
Prancha com Mãos|cr|om|F|0|t|Apoie as mãos na borda, deixe o corpo reto e segure.|Continue respirando.|plank|pn
Burpee com Salto|qu|pe,om|F|2|r|Faça um burpee e, ao subir, salte para cima da borda. Desça andando.|Pise na borracha, não no buraco.|burpee jump over|pn
Agachamento Búlgaro com Pé|qu|gl|F|1|r|Apoie o pé de trás na borda. Desça e suba com a perna da frente. Troque.|O joelho segue a direção do pé.|bulgarian split squat|pn
Ponte de Glúteo com Pés|gl|po|F|0|r|Deite de costas com os calcanhares na borda, suba o quadril e desça.|Empurre com os calcanhares.|feet elevated glute bridge|pn
Puxar Sentado com Corda|co|bi,po|F|1|d|Amarre a corda, sente para trás e puxe com uma mão depois da outra.|As costas ficam retas.|rope pull row|po
Arrastar de Costas|qu|gl,co|F|1|d|Prenda uma alça, incline o corpo para trás e ande de costas.|Confira se o caminho está livre.|backward drag|po
Arrastar para a Frente|gl|qu,po|F|1|d|Prenda o pneu em um cinto e ande para a frente com passos curtos.|O corpo inclina inteiro.|forward drag|po
`, PNEU);
  /* exercicios-modalidades.js usa as mesmas ferramentas */
  B.ferramentas = { linhas, poe, montagem, REG };
})();
