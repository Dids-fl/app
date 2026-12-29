/* =========================================================
   Pote · como fazer cada exercício (pt-BR)
   Carregado depois de exercicios.js. Textos escritos para o Pote, sem copiar de outra biblioteca.
   Cada linha: id[,id]|como se posicionar|como fazer|o cuidado principal
   Os treinos padrão (FICHAS, em js/base.js) têm os próprios passos. Falta a revisão de um profissional de educação física.
   ========================================================= */
(function () {
  "use strict";
  const RAW = `
supreto|Deite no banco com os olhos embaixo da barra e os pés firmes no chão.|Desça a barra até o meio do peito, com os cotovelos meio fechados, e empurre até esticar os braços.|Use as travas e peça ajuda a alguém quando a carga for alta.
supretoha|Deite no banco com um halter em cada mão, na linha do peito.|Empurre os dois para cima até quase esticar os braços e desça com controle.|Mantenha os punhos retos e não bata um halter no outro.
supino-reto-smith|Ajuste o banco para a barra descer no meio do peito.|Gire a barra para soltar, desça até perto do peito e empurre.|Deixe as travas de segurança na altura do peito.
supino-inclinado-barra|Incline o banco entre 30 e 45 graus e segure a barra um pouco além dos ombros.|Desça até a parte alta do peito e empurre para cima.|Mantenha as costas e o quadril apoiados no banco.
supinc|Incline o banco entre 30 e 45 graus, com os pés firmes no chão.|Desça os halteres até a linha do peito e empurre para cima.|Não bata um halter no outro e não tire o quadril do banco.
supino-inclinado-smith|Incline o banco entre 30 e 45 graus, com a barra sobre a parte alta do peito.|Solte a barra, desça até perto do peito e empurre.|Se o ombro incomodar, baixe um pouco a inclinação do banco.
supino-declinado-barra|Prenda as pernas no banco declinado e segure a barra um pouco além dos ombros.|Desça até a parte de baixo do peito e empurre para cima.|Peça ajuda para tirar e guardar a barra.
supino-declinado-halteres|Prenda as pernas no banco declinado, com um halter em cada mão.|Desça os halteres ao lado da parte de baixo do peito e empurre.|Peça ajuda para pegar e soltar os halteres.
supino-declinado-smith|Prenda as pernas no banco declinado, com a barra sobre a parte de baixo do peito.|Solte a barra, desça com controle e empurre.|Confira as travas de segurança antes de começar.
supmaq|Ajuste o assento para as alças ficarem na linha do meio do peito.|Empurre até quase esticar os braços e volte devagar.|Mantenha as costas no encosto e os ombros longe das orelhas.
supino-inclinado-maquina-maquina|Ajuste o assento para as alças ficarem na parte alta do peito.|Empurre para a frente e para cima e volte devagar.|Não tire as costas do encosto para ganhar força.
supino-declinado-maquina-maquina|Ajuste o assento para as alças ficarem na parte de baixo do peito.|Empurre para a frente e para baixo e volte devagar.|Pare a volta antes de os pesos encostarem.
supino-articulado-maquina|Sente com as alças na linha do peito e os pés no chão.|Empurre os dois braços juntos e volte devagar.|Coloque a mesma carga dos dois lados.
supino-com-elastico-elastico-miniband|Passe o elástico pelas costas, na altura do peito, e segure uma ponta em cada mão.|Empurre para a frente até esticar os braços e volte devagar.|Confira se o elástico está inteiro e não vai escapar.
supino-no-chao-floor-press-barra|Deite no chão com os joelhos dobrados e a barra sobre o peito.|Desça até os braços encostarem no chão, pare um instante e empurre.|Encoste os cotovelos com leveza, sem bater.
supino-no-chao-floor-press-halteres|Deite no chão com os joelhos dobrados e um halter em cada mão.|Desça até os braços encostarem no chão, pare um instante e empurre.|Encoste os cotovelos com leveza, sem bater.
supino-no-chao-floor-press-kettlebell|Deite no chão com o kettlebell apoiado no antebraço e o punho reto.|Desça até o braço encostar no chão, pare um instante e empurre.|Role para o lado para pegar e soltar o peso.
supino-pegada-neutra-halteres|Deite no banco com as palmas das mãos viradas uma para a outra.|Desça os halteres ao lado do peito, com os cotovelos perto do corpo, e empurre.|Mantenha os punhos retos.
supino-unilateral-halteres|Deite no banco com um halter em uma das mãos e os pés afastados.|Desça e empurre com um braço só; depois troque.|Aperte a barriga para o tronco não girar.
supino-svend-anilha|Em pé, aperte uma anilha entre as palmas das mãos, na frente do peito.|Estique os braços para a frente sem parar de apertar e volte.|Comece leve: o esforço vem de apertar a anilha.
supino-landmine-landmine|Em pé, segure a ponta da barra na frente do peito.|Empurre para a frente e para cima e volte devagar.|Mantenha a barriga firme e não arqueie as costas.
supino-na-polia-em-pe-polia-cabo|Fique de costas para as polias, com um pé à frente e as alças na altura do peito.|Empurre as duas alças para a frente e volte devagar.|Não deixe os cabos puxarem os ombros para trás.
crucifixo-reto-halteres|Deite no banco com os halteres acima do peito e os cotovelos um pouco dobrados.|Abra os braços até sentir o peito alongar e feche como em um abraço.|Mantenha os cotovelos na mesma dobra o tempo todo.
crucifixo-inclinado-halteres|Incline o banco a uns 30 graus, com os halteres acima do peito.|Abra os braços com os cotovelos um pouco dobrados e feche.|Desça só até a linha dos ombros.
crucifixo-declinado-halteres|Prenda as pernas no banco declinado, com os halteres acima do peito.|Abra os braços com os cotovelos um pouco dobrados e feche.|Use menos carga do que no supino.
cruci|Ajuste o assento para os braços ficarem na altura do peito.|Junte os braços na frente do corpo e volte devagar.|Pare a volta quando o peito alongar, sem forçar o ombro.
cross|Polias no alto, um pé à frente e o tronco um pouco inclinado.|Puxe as alças para baixo e para a frente até as mãos se encontrarem.|Mexa só os ombros: os cotovelos ficam um pouco dobrados.
crossover-polia-media-polia-cabo|Polias na altura do peito, um pé à frente.|Junte as mãos na frente do peito e volte devagar.|Não deixe os braços passarem muito da linha do corpo na volta.
crossover-polia-baixa-polia-cabo|Polias embaixo, um pé à frente e as palmas viradas para cima.|Leve as mãos para cima até a altura do rosto e volte devagar.|Suba com o peito, sem jogar o tronco para trás.
crossover-unilateral-polia-cabo|Fique de lado para a polia, com a alça na altura do peito.|Leve a mão até passar um pouco do meio do peito e volte.|Mantenha o tronco parado, sem girar.
crucifixo-na-polia-banco-reto-polia-cabo|Deite no banco entre as polias baixas, com uma alça em cada mão.|Feche os braços acima do peito e abra devagar.|Mantenha os cotovelos na mesma dobra.
crucifixo-inclinado-na-polia-polia-cabo|Incline o banco entre as polias baixas, com uma alça em cada mão.|Feche os braços acima da parte alta do peito e abra devagar.|Não deixe os cabos puxarem os braços para baixo da linha do banco.
crucifixo-com-elastico-elastico-miniband|Prenda o elástico atrás de você, na altura do peito.|Junte as mãos na frente do corpo com os braços quase esticados e volte.|Confira se o elástico está bem preso.
pullover-halteres|Deite no banco e segure um halter com as duas mãos acima do peito.|Leve o peso para trás da cabeça, com os cotovelos um pouco dobrados, e volte.|Vá só até onde as costas continuarem no banco.
pullover-barra-ez|Deite no banco e segure a barra acima do peito, com as mãos perto uma da outra.|Leve a barra para trás da cabeça e volte pelo mesmo caminho.|Vá só até onde o ombro ficar confortável.
flexao|Apoie as mãos um pouco além dos ombros e deixe o corpo reto.|Desça o peito até perto do chão e empurre.|Não deixe o quadril cair. Para facilitar, apoie os joelhos.
flexao-inclinada-maos-no-banco-banco|Apoie as mãos em um banco firme e deixe o corpo reto.|Desça o peito até perto do banco e empurre.|Quanto mais alto o apoio, mais fácil fica.
flexao-declinada-pes-no-banco-banco|Apoie os pés no banco e as mãos no chão, com o corpo reto.|Desça o peito até perto do chão e empurre.|Aperte a barriga para as costas não afundarem.
flexao-de-joelhos-peso-corporal|Apoie os joelhos e as mãos no chão, com o corpo reto dos joelhos à cabeça.|Desça o peito até perto do chão e empurre.|Não deixe o quadril ficar para trás.
flexao-diamante-peso-corporal|Junte as mãos embaixo do peito, com os polegares e os indicadores quase se tocando.|Desça com os cotovelos perto do corpo e empurre.|Se o punho doer, afaste um pouco as mãos.
flexao-aberta-peso-corporal|Apoie as mãos bem além dos ombros, com o corpo reto.|Desça o peito até perto do chão e empurre.|Se o ombro incomodar, aproxime as mãos.
flexao-arqueiro-peso-corporal|Apoie as mãos bem afastadas, com o corpo reto.|Desça para um lado, dobrando só esse braço, suba e troque.|O outro braço fica esticado e só ajuda.
flexao-explosiva-com-palma-peso-corporal|Comece na posição de flexão, com o corpo reto.|Desça e empurre com força para tirar as mãos do chão e bater palma.|Caia com os cotovelos dobrados para amortecer.
flexao-no-trx-trx-suspensao|Segure as alças de costas para o ponto de fixação e incline o corpo reto à frente.|Desça o peito entre as mãos e empurre.|Quanto mais em pé, mais fácil.
flexao-na-bola-suica-bola-suica|Apoie as mãos nos lados da bola, com o corpo reto.|Desça o peito até perto da bola e empurre.|Encoste a bola na parede se ela escapar.
flexao-no-bosu-bosu|Segure as bordas do bosu virado para baixo, com o corpo reto.|Desça o peito até perto da base e empurre.|Vá devagar para a base não balançar.
flexao-com-medicine-ball-medicine-ball|Apoie uma das mãos na bola e a outra no chão, com o corpo reto.|Desça, empurre e troque a bola de mão.|Mantenha o quadril alinhado, sem girar.
mergulho-nas-paralelas-peito-barra-fixa-paralelas|Segure nas barras com os braços esticados e incline o tronco à frente.|Desça com os cotovelos um pouco abertos e empurre para subir.|Desça só até onde o ombro ficar confortável.
mergass|Escolha a ajuda, apoie os joelhos na plataforma e segure nas barras.|Desça até os cotovelos dobrarem bem e empurre para subir.|Mais peso na máquina deixa mais fácil.
barrafixa|Segure a barra com as palmas para a frente, um pouco além dos ombros.|Puxe até o queixo passar da barra e desça devagar.|Não balance o corpo. Se ainda não sobe, use elástico.
barra-fixa-supinada-chin-up-barra-fixa-paralelas|Segure a barra com as palmas viradas para você, na largura dos ombros.|Puxe até o queixo passar da barra e desça devagar.|Desça até quase esticar os braços, sem soltar o corpo.
barra-fixa-pegada-neutra-barra-fixa-paralelas|Segure nas barras com as palmas viradas uma para a outra.|Puxe até o queixo passar das mãos e desça devagar.|Mantenha os ombros longe das orelhas.
barra-fixa-aberta-barra-fixa-paralelas|Segure a barra com as mãos bem além dos ombros.|Puxe o peito na direção da barra e desça devagar.|Se o ombro incomodar, aproxime as mãos.
gravitonbf|Escolha a ajuda, apoie os joelhos na plataforma e segure a barra.|Puxe até o queixo passar da barra e desça devagar.|Mais peso na máquina deixa mais fácil.
barra-fixa-com-elastico-elastico-miniband|Prenda o elástico na barra e apoie o pé ou o joelho nele.|Puxe até o queixo passar da barra e desça devagar.|Segure o elástico ao sair, para ele não voltar no rosto.
barra-fixa-negativa-barra-fixa-paralelas|Suba em um banco e comece com o queixo acima da barra.|Tire os pés do banco e desça o mais devagar que conseguir.|Volte pelo banco, sem pular.
muscle-up-barra-fixa-paralelas|Segure a barra com as palmas para a frente e o corpo firme.|Puxe com força até o peito, passe os cotovelos por cima e empurre até esticar.|Só tente com barra fixa e mergulho bem dominados.
kipping-pull-up-barra-fixa-paralelas|Segure a barra e balance o corpo entre arco e canoinha.|Use o impulso do quadril para levar o queixo acima da barra.|Só faça se já consegue algumas barras sem balanço.
remada-australiana-invertida-barra-fixa-paralelas|Segure uma barra baixa e estique o corpo por baixo dela.|Puxe o peito até a barra e desça devagar.|Quanto mais em pé, mais fácil.
remada-no-trx-trx-suspensao|Segure as alças de frente para o ponto de fixação e incline o corpo para trás.|Puxe o peito até as mãos e volte devagar.|Mantenha o corpo reto, sem dobrar o quadril.
puxada|Prenda as coxas no apoio e segure a barra um pouco além dos ombros.|Puxe até a parte alta do peito e volte devagar.|Não jogue o tronco para trás para ajudar.
puxada-alta-pegada-supinada-polia-cabo|Prenda as coxas e segure a barra com as palmas viradas para você.|Puxe até a parte alta do peito, com os cotovelos para baixo, e volte.|Mantenha os punhos retos.
puxada-com-triangulo-polia-cabo|Prenda as coxas e segure o triângulo com as duas mãos.|Puxe até a parte alta do peito e volte devagar.|Leve os cotovelos para baixo, perto do corpo.
puxada-aberta-pela-nuca-polia-cabo|Prenda as coxas e segure a barra com as mãos bem abertas.|Puxe por trás da cabeça até a altura das orelhas e volte devagar.|Exige muito do ombro. Se incomodar, puxe pela frente.
puxada-unilateral-na-polia-polia-cabo|Sente ou ajoelhe embaixo da polia, com a alça em uma das mãos.|Puxe o cotovelo até o lado do corpo e volte devagar.|Não incline o tronco para o lado.
pulldownmq|Ajuste o apoio das coxas e segure as alças.|Puxe até as mãos chegarem perto dos ombros e volte devagar.|Mantenha o peito aberto e as costas firmes.
puxada-articulada-maquina|Prenda as coxas e segure uma alça em cada mão.|Puxe os cotovelos para baixo e volte devagar.|Coloque a mesma carga dos dois lados.
pulldown-bracos-estendidos-polia-cabo|Em pé, segure a barra da polia alta com os braços quase esticados.|Leve a barra até as coxas e volte devagar.|Mexa só os ombros: os cotovelos não dobram.
pullover-na-polia-com-corda-polia-cabo|Em pé, de frente para a polia alta, segure a corda e incline o tronco.|Leve as mãos até as coxas em arco e volte devagar.|Mantenha as costas retas.
pullover-na-maquina-maquina|Ajuste o assento para o ombro ficar na linha do eixo da máquina.|Leve a barra para baixo até a barriga e volte devagar.|Suba só até onde o ombro ficar confortável.
pulldown-com-elastico-elastico-miniband|Prenda o elástico no alto e segure uma ponta em cada mão.|Puxe os cotovelos para baixo até o lado do corpo e volte.|Confira se o elástico está bem preso.
remcurv|Incline o tronco com as costas retas e a barra abaixo dos joelhos.|Puxe a barra até a barriga e desça devagar.|Não suba o tronco para ajudar.
remada-curvada-supinada-barra|Incline o tronco com as costas retas e as palmas viradas para a frente.|Puxe a barra até a barriga, com os cotovelos perto do corpo, e desça.|Mantenha os punhos retos.
remada-pendlay-barra|Com a barra no chão, deixe o tronco quase paralelo ao chão.|Puxe com força até a parte de baixo do peito e volte a barra ao chão.|Cada repetição começa com a barra parada.
remada-curvada-halteres|Incline o tronco com as costas retas e um halter em cada mão.|Puxe os cotovelos para trás até a cintura e desça devagar.|Não arredonde as costas.
remada-curvada-smith|Incline o tronco com as costas retas, de frente para a barra.|Puxe a barra até a barriga e desça devagar.|Ajuste a distância dos pés para a barra subir reta.
remuni|Apoie um joelho e uma das mãos no banco, com as costas retas.|Puxe o halter até a cintura e desça devagar.|Não gire o tronco para subir o peso.
remada-unilateral-kettlebell|Incline o tronco com as costas retas e o kettlebell em uma das mãos.|Puxe até a cintura, com o cotovelo para trás, e desça devagar.|Apoie a outra mão na coxa ou em um banco.
rembaixa|Sente com os pés no apoio, os joelhos um pouco dobrados e as costas retas.|Puxe o triângulo até a barriga e volte devagar.|Não balance o tronco.
remada-baixa-pegada-aberta-polia-cabo|Sente com os pés no apoio e segure a barra além dos ombros.|Puxe até a parte de baixo do peito, com os cotovelos abertos, e volte.|Mantenha os ombros longe das orelhas.
remada-unilateral-na-polia-polia-cabo|Fique de frente para a polia, com a alça em uma das mãos.|Puxe o cotovelo para trás até a cintura e volte devagar.|Mantenha o quadril e o tronco parados.
remada-cavalinho-t-bar-landmine|Fique com a barra entre as pernas e incline o tronco com as costas retas.|Puxe até o peito e desça devagar.|Não suba o tronco para ajudar.
remada-cavalinho-maquina-maquina|Apoie o peito, se a máquina tiver apoio, e segure as alças.|Puxe os cotovelos para trás e volte devagar.|Mantenha as costas retas o tempo todo.
remmaq|Ajuste o assento e apoie o peito no encosto.|Puxe os cotovelos para trás e volte devagar.|Não tire o peito do apoio.
remada-articulada-maquina|Apoie o peito e segure uma alça em cada mão.|Puxe os cotovelos para trás e volte devagar.|Coloque a mesma carga dos dois lados.
remada-baixa-maquina-maquina|Sente com os pés no apoio e as costas retas.|Puxe as alças até a barriga e volte devagar.|Não balance o tronco.
remada-no-banco-inclinado-seal-row-halteres|Deite de barriga para baixo no banco, com um halter em cada mão.|Puxe os cotovelos para trás e desça devagar.|Mantenha o peito no banco o tempo todo.
remada-meadows-landmine|Fique de lado para a ponta da barra, com o tronco inclinado e um pé atrás.|Puxe a ponta da barra até o lado do quadril e desça devagar.|Apoie o outro braço na coxa e mantenha as costas retas.
remada-com-elastico-elastico-miniband|Prenda o elástico na frente, ou nos pés, e segure as pontas.|Puxe os cotovelos para trás e volte devagar.|Confira se o elástico não vai escapar.
remreneg|Fique em prancha alta, com as mãos nos halteres e os pés afastados.|Puxe um halter até a cintura, desça e troque o lado.|Não gire o quadril. Use halteres que não rolem.
rack-pull-barra|Apoie a barra nos suportes, na altura dos joelhos, e fique com as costas retas.|Estenda o quadril até ficar em pé e volte devagar.|Mantenha a barra perto do corpo.
desenv|Sente com os halteres na altura das orelhas.|Empurre para cima até quase esticar os braços e desça devagar.|Não arqueie as costas para subir.
desenvolvimento-militar-barra|Em pé, segure a barra na altura dos ombros.|Empurre para cima, passando perto do rosto, e desça devagar.|Aperte a barriga e o bumbum para proteger as costas.
desenvolvimento-sentado-barra|Sente com as costas apoiadas e a barra na altura dos ombros.|Empurre até esticar os braços e desça devagar.|Peça ajuda para tirar e guardar a barra.
desenvolvimento-smith|Ajuste o banco para a barra passar perto do rosto.|Solte a barra, desça até a altura do queixo e empurre.|Confira as travas de segurança.
desenvmq|Ajuste o assento para as alças ficarem na altura dos ombros.|Empurre para cima e desça devagar.|Mantenha as costas no encosto.
desenvolvimento-arnold-halteres|Sente com os halteres na frente do rosto e as palmas viradas para você.|Suba girando as mãos até as palmas ficarem para a frente e volte.|Vá devagar no giro.
desenvolvimento-unilateral-kettlebell|Em pé, apoie o kettlebell no antebraço, na altura do ombro.|Empurre para cima e desça devagar; depois troque.|Mantenha o punho reto e não incline o tronco.
desenvolvimento-landmine-landmine|Em pé ou ajoelhado, segure a ponta da barra na altura do ombro.|Empurre para cima e para a frente e volte devagar.|Boa opção para quem sente o ombro ao empurrar reto para cima.
desenvolvimento-com-elastico-elastico-miniband|Pise no elástico e segure as pontas na altura dos ombros.|Empurre para cima e desça devagar.|Pise bem no meio para o elástico não escapar.
push-press-barra|Em pé, segure a barra na altura dos ombros.|Dobre um pouco os joelhos, suba com força e empurre a barra para cima.|O impulso vem das pernas, não das costas.
push-jerk-barra|Em pé, segure a barra na altura dos ombros.|Dê o impulso com as pernas e entre embaixo da barra com os joelhos dobrados.|Aprenda com pouca carga e com orientação.
elevlat|Em pé, com um halter em cada mão ao lado do corpo.|Suba os braços para os lados até a altura dos ombros e desça devagar.|Não balance o corpo.
elevacao-lateral-na-polia-polia-cabo|Fique de lado para a polia baixa, com a alça na mão de fora.|Suba o braço para o lado até a altura do ombro e desça devagar.|Mantenha o tronco parado.
elevacao-lateral-maquina-maquina|Ajuste o assento para o ombro ficar na linha do eixo da máquina.|Suba os braços até a altura dos ombros e desça devagar.|Empurre com os braços, não com as mãos.
elevacao-lateral-com-elastico-elastico-miniband|Pise no elástico e segure uma ponta em cada mão.|Suba os braços para os lados até a altura dos ombros e desça.|Afaste os pés para deixar mais difícil.
elevacao-lateral-inclinado-halteres|Deite de lado no banco inclinado, com um halter na mão de cima.|Suba o braço até a altura do ombro e desça devagar.|Use uma carga leve.
elevfront|Em pé, segure a anilha pelos lados, na frente das coxas.|Suba até a altura dos ombros e desça devagar.|Não jogue o tronco para trás.
elevacao-frontal-halteres|Em pé, com um halter em cada mão na frente das coxas.|Suba até a altura dos ombros, os dois ou um de cada vez, e desça.|Não jogue o tronco para trás.
elevacao-frontal-barra|Em pé, segure a barra na frente das coxas, na largura dos ombros.|Suba com os braços quase esticados até a altura dos ombros e desça.|Não balance o corpo.
elevacao-frontal-na-polia-polia-cabo|Fique de costas para a polia baixa, com o cabo entre as pernas.|Suba os braços até a altura dos ombros e desça devagar.|Mantenha a barriga firme.
cruinv|Sente de frente para o encosto, com as alças na altura dos ombros.|Abra os braços para trás e volte devagar.|Mantenha o peito apoiado.
crucifixo-invertido-halteres|Incline o tronco com as costas retas e os halteres embaixo do peito.|Abra os braços para os lados até a altura dos ombros e desça.|Use carga leve e não balance.
crucifixo-invertido-na-polia-polia-cabo|Polias na altura do rosto: segure cada cabo com a mão contrária.|Abra os braços para os lados e volte devagar.|Mantenha os cotovelos na mesma dobra.
face-pull-polia-cabo|Prenda a corda na polia, na altura do rosto.|Puxe na direção da testa, abrindo os cotovelos, e volte devagar.|Use carga leve e não jogue o tronco para trás.
remada-alta-barra|Em pé, segure a barra na frente das coxas, na largura dos ombros.|Suba perto do corpo, com os cotovelos à frente das mãos, e desça.|Pare na altura do peito para poupar os ombros.
remada-alta-barra-ez|Em pé, segure a barra EZ na frente das coxas.|Suba perto do corpo, liderando com os cotovelos, e desça.|Pare na altura do peito para poupar os ombros.
remada-alta-halteres|Em pé, com os halteres na frente das coxas.|Suba perto do corpo, liderando com os cotovelos, e desça.|Pare na altura do peito para poupar os ombros.
remada-alta-na-polia-polia-cabo|Fique de frente para a polia baixa e segure a barra ou a corda.|Suba perto do corpo, liderando com os cotovelos, e desça.|Pare na altura do peito para poupar os ombros.
rotacao-externa-na-polia-polia-cabo|Fique de lado para a polia, com o cotovelo dobrado e colado ao corpo.|Gire o antebraço para fora e volte devagar.|Use carga bem leve.
rotacao-externa-halteres|Deite de lado, com o cotovelo de cima dobrado e apoiado no corpo.|Gire o antebraço para cima e desça devagar.|Use carga bem leve.
rotacao-externa-com-elastico-elastico-miniband|Prenda o elástico ao lado e cole o cotovelo dobrado no corpo.|Gire o antebraço para fora e volte devagar.|O cotovelo não sai do lugar.
abertura-com-elastico-pull-apart-elastico-miniband|Segure o elástico na frente do peito, com os braços esticados.|Abra os braços até o elástico chegar perto do peito e volte.|Mantenha os ombros longe das orelhas.
y-t-w-no-banco-inclinado-halteres|Deite de barriga para baixo no banco inclinado, com halteres leves.|Suba os braços formando um Y, depois um T e depois um W.|Comece sem peso: o movimento é pequeno e lento.
elevacao-em-y-no-trx-trx-suspensao|Segure as alças de frente para o ponto de fixação e incline o corpo para trás.|Suba os braços esticados formando um Y e volte devagar.|Mantenha o corpo reto.
flexao-pike-peso-corporal|Apoie mãos e pés no chão, com o quadril bem alto.|Dobre os cotovelos e leve a cabeça até perto do chão; empurre de volta.|Quanto mais perto os pés das mãos, mais difícil.
flexao-em-parada-de-mao-peso-corporal|Faça a parada de mão com os pés na parede.|Desça a cabeça até perto do chão e empurre.|Use uma almofada e só faça se já segura a parada com firmeza.
parada-de-mao-na-parede-peso-corporal|Apoie as mãos no chão, perto da parede, e suba as pernas.|Estique os braços, aperte a barriga e segure.|Desça uma perna de cada vez antes de cansar demais.
wall-walk-peso-corporal|Deite de barriga para baixo, com os pés encostados na parede.|Suba os pés pela parede enquanto as mãos andam para trás e volte.|Vá só até onde controlar a descida.
encolhe|Em pé, com um halter em cada mão ao lado do corpo.|Suba os ombros na direção das orelhas e desça devagar.|Não gire os ombros.
encolhimento-barra|Em pé, segure a barra na frente das coxas.|Suba os ombros na direção das orelhas e desça devagar.|Os braços ficam esticados.
encolhimento-smith|Em pé, segure a barra na altura das coxas.|Suba os ombros na direção das orelhas e desça devagar.|Não dobre os cotovelos para ajudar.
encolhimento-barra-hexagonal|Fique dentro da barra e levante com as costas retas.|Suba os ombros na direção das orelhas e desça devagar.|Tire e devolva a barra ao chão usando as pernas.
encolhimento-na-maquina-maquina|Segure as alças com os braços esticados.|Suba os ombros na direção das orelhas e desça devagar.|Pare um instante em cima.
encolhimento-na-polia-polia-cabo|Fique de frente para a polia baixa e segure a barra.|Suba os ombros na direção das orelhas e desça devagar.|Mantenha os braços esticados.
roscadir|Em pé, segure a barra com as palmas para a frente.|Dobre os cotovelos até a barra chegar ao peito e desça devagar.|Os cotovelos ficam ao lado do corpo. Não balance.
rosca-direta-barra-ez|Em pé, segure a barra EZ nas partes inclinadas.|Dobre os cotovelos até perto do peito e desça devagar.|Não balance o corpo.
rosca-direta-kettlebell|Em pé, segure o kettlebell pela alça, com as duas mãos.|Dobre os cotovelos até perto do peito e desça devagar.|Mantenha os punhos retos.
rosca-alternada-halteres|Em pé, com um halter em cada mão ao lado do corpo.|Suba um de cada vez, virando a palma para cima, e desça devagar.|O cotovelo fica parado ao lado do corpo.
roscamar|Em pé, com as palmas viradas para o corpo.|Dobre os cotovelos sem girar as mãos e desça devagar.|Não balance o corpo.
rosca-martelo-na-polia-corda-polia-cabo|Prenda a corda na polia baixa e segure com as palmas viradas uma para a outra.|Dobre os cotovelos até o peito e desça devagar.|Os cotovelos ficam ao lado do corpo.
scott|Ajuste o assento para os braços apoiarem por inteiro.|Dobre os cotovelos e desça devagar.|Não solte o peso no fim da descida.
rosca-scott-barra-ez|Apoie os braços no banco Scott e segure a barra EZ.|Suba até o antebraço ficar quase em pé e desça devagar.|Não estique o cotovelo de uma vez.
rosca-scott-unilateral-halteres|Apoie um braço no banco Scott, com o halter na mão.|Dobre o cotovelo e desça devagar; depois troque.|Pare antes de esticar o cotovelo por completo.
rosca-concentrada-halteres|Sente e apoie o cotovelo na parte de dentro da coxa.|Dobre o cotovelo até perto do ombro e desça devagar.|Não use o tronco para ajudar.
rosca-inclinada-halteres|Sente no banco inclinado, com os braços soltos ao lado.|Dobre os cotovelos e desça devagar.|Mantenha os cotovelos para trás e use menos carga.
rosca-na-polia-baixa-polia-cabo|De frente para a polia baixa, segure a barra com as palmas para cima.|Dobre os cotovelos até o peito e desça devagar.|Dê um passo para trás para o cabo ficar esticado.
rosca-unilateral-na-polia-polia-cabo|De frente para a polia baixa, segure a alça com uma das mãos.|Dobre o cotovelo e desça devagar; depois troque.|O ombro fica parado.
rosca-bayesian-polia-por-tras-polia-cabo|Fique de costas para a polia baixa, com o braço um pouco para trás.|Dobre o cotovelo sem levar o ombro à frente e desça devagar.|Use menos carga do que na rosca comum.
rosca-duplo-biceps-na-polia-alta-polia-cabo|Fique entre as polias altas, com os braços abertos na altura dos ombros.|Dobre os cotovelos trazendo as mãos para perto da cabeça e volte.|Os cotovelos ficam altos e parados.
rosca-spider-barra-ez|Apoie o peito no banco inclinado, com os braços soltos à frente.|Dobre os cotovelos e desça devagar.|Os braços ficam em pé, sem ir para trás.
rosca-21-barra|Em pé, segure a barra com as palmas para a frente.|Faça 7 vezes da metade para baixo, 7 da metade para cima e 7 completas.|Use menos carga do que na rosca comum.
rosca-arrastada-drag-curl-barra|Em pé, segure a barra encostada nas coxas.|Suba a barra perto do corpo, levando os cotovelos para trás, e desça.|A barra não se afasta do corpo.
rosca-zottman-halteres|Em pé, com as palmas para a frente.|Suba, gire as palmas para baixo e desça devagar.|Escolha a carga pela descida, que é a parte mais difícil.
rosca-maquina-maquina|Ajuste o assento e apoie os braços.|Dobre os cotovelos e desça devagar.|Pare a volta antes de os pesos encostarem.
rosca-com-elastico-elastico-miniband|Pise no elástico e segure as pontas com as palmas para a frente.|Dobre os cotovelos e desça devagar.|Os cotovelos ficam ao lado do corpo.
rosca-no-trx-trx-suspensao|Segure as alças com as palmas para cima e incline o corpo para trás.|Dobre os cotovelos levando as mãos à testa e volte.|Mantenha os cotovelos altos e o corpo reto.
pulley|Em pé, segure a barra da polia alta com os cotovelos ao lado do corpo.|Empurre para baixo até esticar os braços e volte devagar.|Só o antebraço se mexe.
triceps-corda-polia-cabo|Em pé, segure a corda com os cotovelos ao lado do corpo.|Empurre para baixo, abra a corda no fim e volte devagar.|Não incline o corpo sobre a corda.
triceps-pulley-inverso-polia-cabo|Segure a barra da polia alta com as palmas para cima.|Empurre para baixo até esticar os braços e volte devagar.|Use menos carga e mantenha os punhos retos.
triceps-unilateral-na-polia-polia-cabo|Segure a alça da polia alta com uma das mãos.|Empurre para baixo até esticar o braço e volte devagar.|O cotovelo fica colado ao corpo.
triceps-frances-na-polia-corda-polia-cabo|Fique de costas para a polia, com a corda atrás da cabeça.|Estique os cotovelos para a frente e para cima e volte devagar.|Os cotovelos apontam para a frente e não abrem.
triceps-coice-na-polia-polia-cabo|Incline o tronco de frente para a polia baixa, com o braço ao lado do corpo.|Estique o cotovelo para trás e volte devagar.|O braço fica parado: só o antebraço se mexe.
testa|Deite no banco com a barra acima do peito e as mãos na largura dos ombros.|Dobre os cotovelos até a barra chegar perto da testa e estique.|Vá devagar e não deixe os cotovelos abrirem.
triceps-testa-barra-ez|Deite no banco com a barra EZ acima do peito.|Dobre os cotovelos até a barra chegar perto da testa e estique.|Vá devagar e não deixe os cotovelos abrirem.
triceps-testa-halteres|Deite no banco com os halteres acima do peito e as palmas viradas uma para a outra.|Dobre os cotovelos até os halteres ficarem ao lado da cabeça e estique.|Os braços ficam parados.
frances|Segure um halter com as duas mãos atrás da cabeça.|Estique os cotovelos para cima e desça devagar.|Os cotovelos apontam para cima e não abrem muito.
triceps-frances-barra-ez|Sentado ou em pé, segure a barra EZ atrás da cabeça.|Estique os cotovelos para cima e desça devagar.|Não arqueie as costas.
triceps-coice-halteres|Incline o tronco, com o braço colado ao corpo e o cotovelo dobrado.|Estique o cotovelo para trás e volte devagar.|Use carga leve e não balance o braço.
tricmaq|Ajuste o assento e apoie os braços.|Estique os cotovelos e volte devagar.|Pare a volta antes de os pesos encostarem.
mergulho-na-maquina-maquina|Sente com as costas apoiadas e segure as alças ao lado do corpo.|Empurre para baixo até esticar os braços e volte devagar.|Mantenha os ombros longe das orelhas.
mergulho-no-banco-banco|Apoie as mãos na beira de um banco firme, com o quadril à frente dele.|Desça dobrando os cotovelos e empurre para subir.|Desça só até onde o ombro ficar confortável.
mergulho-nas-paralelas-triceps-barra-fixa-paralelas|Segure nas barras com os braços esticados e o tronco reto.|Desça com os cotovelos perto do corpo e empurre.|Desça só até onde o ombro ficar confortável.
triceps-no-trx-trx-suspensao|Segure as alças à frente da testa e incline o corpo reto.|Dobre os cotovelos levando a cabeça entre as mãos e estique.|Quanto mais em pé, mais fácil.
triceps-com-elastico-elastico-miniband|Prenda o elástico no alto e segure as pontas.|Estique os cotovelos para baixo e volte devagar.|Os cotovelos ficam ao lado do corpo.
supino-pegada-fechada-barra|Deite no banco e segure a barra na largura dos ombros.|Desça até a parte de baixo do peito, com os cotovelos perto do corpo, e empurre.|Não junte demais as mãos, para poupar os punhos.
supino-pegada-fechada-smith|Deite no banco e segure a barra na largura dos ombros.|Solte a barra, desça com os cotovelos perto do corpo e empurre.|Confira as travas de segurança.
jm-press-barra|Deite no banco e segure a barra na largura dos ombros, acima do peito.|Dobre os cotovelos levando a barra na direção do pescoço e empurre.|Comece bem leve e use travas: a barra passa perto do pescoço.
rosca-inversa-barra-ez|Em pé, segure a barra EZ com as palmas para baixo.|Dobre os cotovelos e desça devagar.|Mantenha os punhos retos.
rosca-punho-barra|Sente com os antebraços nas coxas e as palmas para cima.|Dobre os punhos para cima e desça devagar.|Só as mãos se mexem.
rosca-punho-inversa-barra|Sente com os antebraços nas coxas e as palmas para baixo.|Suba o dorso das mãos e desça devagar.|Use bem menos carga do que na rosca punho.
rosca-punho-halteres|Sente com o antebraço na coxa e a palma para cima.|Dobre o punho para cima e desça devagar.|Só a mão se mexe.
rosca-punho-na-polia-polia-cabo|De frente para a polia baixa, apoie os antebraços com as palmas para cima.|Dobre os punhos para cima e desça devagar.|Vá sem pressa e sem tranco.
rolo-de-punho-wrist-roller-anilha|Em pé, segure o rolo com os braços à frente do corpo.|Gire as mãos para enrolar a corda até o peso subir e desenrole devagar.|Baixe os braços se os ombros cansarem antes.
pegada-de-anilhas-pinca-anilha|Em pé, segure uma ou duas anilhas só com as pontas dos dedos.|Aperte e segure ao lado do corpo pelo tempo combinado.|Mantenha os pés longe de onde a anilha pode cair.
suspensao-na-barra-dead-hang-barra-fixa-paralelas|Segure a barra com as palmas para a frente e tire os pés do chão.|Fique pendurado, respirando, pelo tempo combinado.|Desça antes de a mão escorregar.
agacha|Apoie a barra na parte alta das costas, com os pés na largura dos ombros.|Leve o quadril para trás e desça; suba empurrando o chão.|Mantenha os calcanhares no chão e use as travas do suporte.
agachamento-frontal-barra|Apoie a barra na frente dos ombros, com os cotovelos altos.|Desça com o tronco reto e suba empurrando o chão.|Se os cotovelos caírem, a carga está alta.
agachamento-smith|Apoie a barra na parte alta das costas, com os pés um pouco à frente.|Solte a barra, desça com controle e suba.|Confira as travas de segurança.
hack|Apoie as costas e os ombros, com os pés no meio da plataforma.|Solte a trava, desça com controle e empurre.|Não trave os joelhos em cima.
agachamento-pendulo-maquina|Apoie as costas e os ombros, com os pés no meio da plataforma.|Solte a trava, desça com controle e empurre.|Desça até onde o quadril continuar apoiado.
gobletkb|Segure o kettlebell junto ao peito, com os cotovelos para baixo.|Agache com o peito aberto e suba empurrando o chão.|Mantenha os calcanhares no chão.
agachamento-goblet-halteres|Segure um halter em pé junto ao peito, com as duas mãos.|Agache com o peito aberto e suba empurrando o chão.|Mantenha os calcanhares no chão.
agachamento-bulgaro-halteres|Apoie o peito de um pé no banco atrás e segure os halteres ao lado.|Desça até a coxa da frente ficar quase paralela ao chão e suba.|A força vem da perna da frente.
agachamento-bulgaro-smith|Apoie a barra nas costas e o peito de um pé no banco atrás.|Solte a barra, desça reto e suba.|Ajuste a distância do pé da frente antes de pôr carga.
agachamento-bulgaro-peso-corporal|Apoie o peito de um pé no banco atrás.|Desça dobrando a perna da frente e suba.|Segure em um apoio se perder o equilíbrio.
agachamento-sumo-halteres|Afaste bem os pés, com as pontas para fora, e segure o halter no meio.|Desça com o tronco reto e suba apertando os glúteos.|Os joelhos seguem a direção dos pés.
agachamento-sumo-kettlebell|Afaste bem os pés, com as pontas para fora, e segure o kettlebell no meio.|Desça com o tronco reto e suba apertando os glúteos.|Os joelhos seguem a direção dos pés.
agachapc|Em pé, com os pés na largura dos ombros.|Leve o quadril para trás, desça e suba empurrando o chão.|Mantenha os calcanhares no chão.
agachamento-com-salto-peso-corporal|Em pé, com os pés na largura dos ombros.|Agache e salte para cima com força.|Caia com os joelhos dobrados, sem barulho.
agachamento-pistol-peso-corporal|Fique em um pé só, com a outra perna esticada à frente.|Desça o máximo que controlar e suba.|Para treinar, sente em um banco ou segure em um apoio.
agachamento-sissy-peso-corporal|Em pé, segure em um apoio e suba nas pontas dos pés.|Leve os joelhos à frente e o corpo para trás em linha reta; volte.|Exige muito do joelho. Pare se doer.
agachamento-landmine-landmine|Segure a ponta da barra junto ao peito, com os pés na largura dos ombros.|Agache com o peito aberto e suba.|Mantenha os calcanhares no chão.
agachamento-zercher-barra|Segure a barra na dobra dos cotovelos, junto ao corpo.|Agache com o tronco reto e suba.|Use uma proteção na barra para não machucar o braço.
agachamento-overhead-barra|Segure a barra acima da cabeça, com as mãos bem abertas.|Agache mantendo a barra sobre o meio dos pés e suba.|Comece com um bastão: exige muita mobilidade.
agachamento-na-parede-cadeirinha-peso-corporal|Encoste as costas na parede e dobre os joelhos a 90 graus.|Fique parado, respirando, pelo tempo combinado.|Não apoie as mãos nas coxas.
agachamento-com-elastico-elastico-miniband|Pise no elástico e segure as pontas na altura dos ombros.|Agache e suba empurrando o chão.|Pise bem no meio para o elástico não escapar.
agachamento-no-trx-trx-suspensao|Segure as alças de frente para o ponto de fixação.|Agache usando as mãos só para equilibrar e suba.|Mantenha os calcanhares no chão.
agachamento-no-bosu-bosu|Suba no bosu com cuidado e ache o equilíbrio.|Agache devagar e suba.|Fique perto de um apoio e não use carga no começo.
legpress|Apoie as costas e o quadril, com os pés na largura dos ombros.|Desça devagar e empurre com o pé inteiro.|Pare antes de o quadril sair do encosto e não trave os joelhos.
legh|Ajuste o banco para começar com os joelhos a uns 90 graus.|Empurre a plataforma e volte devagar.|Não trave os joelhos no fim.
leg-press-unilateral-maquina|Apoie um pé no meio da plataforma e o outro no chão.|Desça devagar e empurre; depois troque.|Mantenha o quadril reto no encosto.
leg-press-vertical-maquina|Deite embaixo da plataforma, com os pés na largura do quadril.|Solte a trava, desça devagar e empurre.|Não deixe o quadril subir do apoio.
extensora|Ajuste o encosto para o joelho ficar na linha do eixo e o rolo no tornozelo.|Estique os joelhos e desça devagar.|Não solte o peso na descida.
cadeira-extensora-unilateral-maquina|Ajuste o encosto e coloque só uma perna embaixo do rolo.|Estique o joelho e desça devagar; depois troque.|Mantenha o quadril no assento.
afundo-halteres|Em pé, com um halter em cada mão, dê um passo à frente.|Desça até os dois joelhos dobrarem e volte.|O joelho segue a direção do pé.
afundo-barra|Apoie a barra na parte alta das costas e dê um passo à frente.|Desça até os dois joelhos dobrarem e volte.|Comece leve até ter equilíbrio.
afundo-smith|Apoie a barra nas costas, com um pé à frente e outro atrás.|Solte a barra, desça reto e suba.|Confira as travas de segurança.
afundo-peso-corporal|Em pé, dê um passo à frente.|Desça até os dois joelhos dobrarem, volte e troque a perna.|Segure em um apoio se perder o equilíbrio.
passada-avanco-caminhando-halteres|Em pé, com um halter em cada mão e espaço livre à frente.|Dê um passo, desça até os joelhos dobrarem e siga com a outra perna.|Mantenha o tronco reto.
passadapc|Em pé, com espaço livre à frente.|Dê um passo, desça até os joelhos dobrarem e siga com a outra perna.|Passos curtos demais forçam mais o joelho.
afundo-reverso-halteres|Em pé, com um halter em cada mão.|Dê um passo para trás, desça e volte empurrando com a perna da frente.|O tronco pode inclinar um pouco, com as costas retas.
afundo-lateral-halteres|Em pé, com os pés juntos e os halteres à frente.|Dê um passo largo para o lado, dobre esse joelho e volte.|A outra perna fica esticada, com o pé no chão.
subida-no-banco-step-up-halteres|De frente para um banco firme, com um halter em cada mão.|Apoie o pé inteiro, suba e desça devagar.|Não dê impulso com a perna de baixo.
subida-na-caixa-caixa-pliometrica|De frente para uma caixa firme.|Apoie o pé inteiro, suba e desça devagar.|Escolha uma altura em que o joelho não passe do quadril.
extensao-de-joelho-com-elastico-elastico-miniband|Sente e prenda o elástico no tornozelo e no pé da cadeira.|Estique o joelho e volte devagar.|Confira se a cadeira está firme.
avanco-com-salto-peso-corporal|Fique em posição de afundo, com uma perna à frente.|Desça, salte e troque as pernas no ar.|Caia macio, com os joelhos dobrados.
flexora|Deite de barriga para baixo, com o rolo perto do calcanhar.|Dobre os joelhos levando o rolo ao bumbum e desça devagar.|Não tire o quadril do banco.
cadflex|Ajuste o encosto para o joelho ficar na linha do eixo.|Dobre os joelhos puxando o rolo para baixo e volte devagar.|Mantenha as costas no encosto.
flexora-em-pe-unilateral-maquina|Em pé, apoie a coxa e coloque o rolo perto do calcanhar.|Dobre o joelho e desça devagar; depois troque.|Não arqueie as costas.
stiff|Em pé, com a barra na frente das coxas e os joelhos quase esticados.|Leve o quadril para trás, desça a barra perto das pernas e suba.|Costas retas. Pare quando a parte de trás da coxa alongar.
stiff-halteres|Em pé, com os halteres na frente das coxas e os joelhos quase esticados.|Leve o quadril para trás, desça e suba apertando os glúteos.|Mantenha as costas retas.
stiff-kettlebell|Em pé, com o kettlebell na frente das coxas e os joelhos quase esticados.|Leve o quadril para trás, desça e suba apertando os glúteos.|Mantenha as costas retas.
stiff-unilateral-halteres|Fique em um pé só, com o joelho um pouco dobrado e o halter na mão.|Incline o tronco enquanto a outra perna vai para trás e volte.|O quadril fica reto, sem abrir para o lado.
levantamento-terra-romeno-barra|Em pé, com a barra na frente das coxas e os joelhos um pouco dobrados.|Leve o quadril para trás até a barra passar dos joelhos e suba.|A barra desce encostada nas pernas, com as costas retas.
terra|Barra sobre o meio dos pés, mãos fora das pernas e costas retas.|Empurre o chão e estenda joelhos e quadril até ficar em pé.|A barra sobe perto do corpo. Não arredonde as costas.
levantamento-terra-barra-hexagonal|Fique no centro da barra e segure as alças, com as costas retas.|Empurre o chão até ficar em pé e desça com controle.|Não puxe com os braços.
levantamento-terra-kettlebell|Kettlebell entre os pés, quadril para trás e costas retas.|Empurre o chão até ficar em pé e desça com controle.|Bom para aprender o movimento com pouca carga.
levantamento-terra-sumo-barra|Pés bem afastados, com as pontas para fora, e mãos entre as pernas.|Empurre o chão até ficar em pé e desça com controle.|Os joelhos seguem a direção dos pés.
bom-dia-good-morning-barra|Apoie a barra na parte alta das costas, com os joelhos um pouco dobrados.|Leve o quadril para trás, inclinando o tronco, e volte.|Comece bem leve e mantenha as costas retas.
flexao-nordica-peso-corporal|Ajoelhe em algo macio e prenda os calcanhares.|Desça o corpo reto o mais devagar que conseguir e volte com a ajuda das mãos.|É bem difícil: comece com poucas repetições.
flexora-com-bola-suica-bola-suica|Deite de costas, com os calcanhares na bola e o quadril alto.|Puxe a bola com os pés dobrando os joelhos e volte devagar.|O quadril não desce.
flexora-no-trx-trx-suspensao|Deite de costas, com os calcanhares nas alças e o quadril alto.|Dobre os joelhos puxando os pés e volte devagar.|O quadril não desce.
flexora-com-elastico-elastico-miniband|Deite de barriga para baixo, com o elástico preso no tornozelo e à frente.|Dobre o joelho e volte devagar.|Mantenha o quadril no chão.
hipthrust|Apoie as costas no banco e a barra no quadril, com uma proteção.|Suba o quadril até alinhar com os joelhos e desça devagar.|Queixo para baixo e costas sem arquear.
elevacao-pelvica-smith|Apoie as costas no banco e a barra no quadril, com uma proteção.|Solte a barra, suba o quadril até alinhar e desça devagar.|Confira as travas de segurança.
elevacao-pelvica-halteres|Apoie as costas no banco e segure o halter no quadril.|Suba o quadril até alinhar com os joelhos e desça devagar.|Empurre com os calcanhares.
hipmaq|Ajuste o cinto ou o apoio no quadril e os pés na plataforma.|Suba o quadril até alinhar com os joelhos e desça devagar.|Pare um instante em cima, apertando os glúteos.
elevacao-pelvica-unilateral-peso-corporal|Deite de costas, com um pé no chão e a outra perna no ar.|Suba o quadril e desça devagar; depois troque.|O quadril fica reto, sem cair para um lado.
ponte-de-gluteo-peso-corporal|Deite de costas, com os joelhos dobrados e os pés no chão.|Suba o quadril até alinhar com os joelhos e desça devagar.|Aperte os glúteos em cima, sem arquear as costas.
ponte-de-gluteo-anilha|Deite de costas, com os joelhos dobrados e a anilha no quadril.|Suba o quadril até alinhar com os joelhos e desça devagar.|Segure a anilha com as mãos.
ponte-de-gluteo-com-miniband-elastico-miniband|Deite de costas, com a miniband acima dos joelhos.|Suba o quadril empurrando os joelhos para fora e desça.|Não deixe os joelhos fecharem.
gluteomaq|Apoie o tronco e coloque um pé na plataforma.|Empurre para trás até quase esticar a perna e volte devagar.|Não arqueie as costas.
coice-na-polia-polia-cabo|Prenda a tornozeleira na polia baixa e segure no aparelho.|Leve a perna para trás apertando o glúteo e volte devagar.|O tronco fica parado.
coice-em-quatro-apoios-peso-corporal|Apoie as mãos e os joelhos no chão.|Empurre um pé para o teto com o joelho dobrado e desça.|Não arqueie as costas.
coice-com-miniband-elastico-miniband|Apoie as mãos e os joelhos no chão, com a miniband acima dos joelhos.|Leve uma perna para trás e para cima e desça devagar.|O quadril fica reto.
pull-through-na-polia-polia-cabo|De costas para a polia baixa, segure a corda entre as pernas.|Leve o quadril para trás e volte à frente apertando os glúteos.|Os braços só seguram: a força é do quadril.
frog-pump-peso-corporal|Deite de costas, junte as solas dos pés e abra os joelhos.|Suba o quadril apertando os glúteos e desça.|Deixe os pés perto do corpo.
hiperextensao-para-gluteo-banco-romano-maquina|Ajuste o apoio logo abaixo do quadril e vire os pés um pouco para fora.|Desça o tronco e suba apertando os glúteos.|Pare quando o corpo ficar reto.
skater-salto-lateral-peso-corporal|Em pé, com o peso em uma perna.|Salte para o lado e caia na outra perna, com o joelho dobrado.|Firme a queda antes do próximo salto.
adutora|Sente com as pernas abertas e os apoios na parte de dentro.|Feche as pernas e volte devagar.|Abra só até onde ficar confortável.
aducao-na-polia-polia-cabo|Fique de lado para a polia baixa, com a tornozeleira na perna de dentro.|Leve a perna para dentro, passando da outra, e volte.|Segure no aparelho e não incline o tronco.
aducao-com-elastico-elastico-miniband|Prenda o elástico ao lado e no tornozelo mais perto dele.|Leve a perna para dentro e volte devagar.|Segure em um apoio.
prancha-de-copenhague-banco|De lado, apoie a perna de cima no banco e o antebraço no chão.|Suba o quadril até o corpo ficar reto e segure.|Para facilitar, apoie o joelho no banco.
abdutora|Sente com as pernas fechadas e os apoios do lado de fora.|Abra as pernas e volte devagar.|Mantenha as costas no encosto.
abducao-de-quadril-na-polia-polia-cabo|Fique de lado para a polia baixa, com a tornozeleira na perna de fora.|Leve a perna para o lado e volte devagar.|Não incline o tronco para ajudar.
caminhada-lateral-com-miniband-elastico-miniband|Coloque a miniband acima dos joelhos e dobre um pouco as pernas.|Ande de lado com passos curtos e volte.|Não deixe os joelhos fecharem.
concha-clamshell-com-miniband-elastico-miniband|Deite de lado, com os joelhos dobrados e a miniband acima deles.|Abra o joelho de cima sem separar os pés e volte.|O quadril não vira para trás.
abducao-em-pe-com-elastico-elastico-miniband|Em pé, com o elástico nos tornozelos e uma mão em um apoio.|Leve uma perna para o lado e volte devagar.|O tronco fica reto.
fire-hydrant-peso-corporal|Apoie as mãos e os joelhos no chão.|Abra um joelho para o lado, sem esticar a perna, e volte.|O quadril e as costas ficam parados.
pantu|Apoie a ponta dos pés na plataforma e os ombros no apoio.|Suba nas pontas dos pés e desça até alongar.|Vá devagar embaixo, sem quicar.
pantsent|Sente com a ponta dos pés na plataforma e o apoio nas coxas.|Suba os calcanhares e desça até alongar.|Pare um instante em cima.
panturrilha-no-leg-press-maquina|Apoie só a ponta dos pés na parte de baixo da plataforma.|Empurre com a ponta dos pés e volte até alongar.|Mantenha a trava ao alcance e não trave os joelhos.
panturrilha-burrico-maquina|Incline o tronco no apoio, com a ponta dos pés na plataforma.|Suba nas pontas dos pés e desça até alongar.|Mantenha as costas retas.
panturrilha-smith|Apoie a barra nas costas e a ponta dos pés em um degrau.|Suba nas pontas dos pés e desça até alongar.|Confira se o degrau está firme.
panturrilha-barra|Em pé, com a barra na parte alta das costas.|Suba nas pontas dos pés e desça devagar.|Vá sem impulso para não perder o equilíbrio.
panturrilha-unilateral-halteres|Fique em um pé só, com o halter na mão e a outra mão em um apoio.|Suba na ponta do pé e desça devagar.|Faça a mesma quantidade dos dois lados.
panturrilha-no-degrau-peso-corporal|Apoie a ponta dos pés em um degrau e segure no corrimão.|Suba nas pontas dos pés e desça o calcanhar abaixo do degrau.|Vá devagar embaixo.
saltitos-pogo-jumps-peso-corporal|Em pé, com os pés juntos e o corpo firme.|Dê saltos curtos e rápidos usando só os tornozelos.|Caia na ponta dos pés, sem dobrar muito os joelhos.
tibial-na-parede-peso-corporal|Encoste as costas na parede, com os pés um pouco à frente.|Suba a ponta dos pés e desça devagar.|Quanto mais longe os pés da parede, mais difícil.
prancha|Apoie os antebraços no chão, com os cotovelos abaixo dos ombros.|Deixe o corpo reto e segure, respirando.|Pare quando o quadril começar a cair.
prancha-lateral-peso-corporal|Deite de lado e apoie o antebraço, com o cotovelo abaixo do ombro.|Suba o quadril até o corpo ficar reto e segure.|Para facilitar, apoie os joelhos.
prancha-alta-bracos-estendidos-peso-corporal|Apoie as mãos abaixo dos ombros, com os braços esticados.|Deixe o corpo reto e segure, respirando.|Não deixe o quadril cair nem subir.
prancha-com-toque-no-ombro-peso-corporal|Fique em prancha alta, com os pés um pouco afastados.|Toque um ombro com a mão contrária e troque.|O quadril não gira.
prancha-com-rotacao-t-peso-corporal|Fique em prancha alta.|Gire o corpo e leve um braço para o teto, formando um T; volte e troque.|Gire o quadril junto com o ombro.
prancha-com-peso-anilha|Fique em prancha e peça para alguém pôr a anilha nas suas costas.|Deixe o corpo reto e segure, respirando.|A anilha fica no alto das costas, nunca na lombar.
prancha-na-bola-suica-bola-suica|Apoie os antebraços na bola, com o corpo reto.|Segure sem deixar a bola rolar.|Afaste os pés para ter mais equilíbrio.
prancha-no-bosu-bosu|Apoie os antebraços no bosu, com o corpo reto.|Segure, respirando.|Afaste os pés para ter mais equilíbrio.
prancha-no-trx-trx-suspensao|Coloque os pés nas alças e apoie os antebraços no chão.|Suba o quadril até o corpo ficar reto e segure.|Não deixe as costas afundarem.
canoinha-hollow-hold-peso-corporal|Deite de costas, com os braços para trás da cabeça.|Tire os ombros e as pernas do chão e segure.|A lombar fica colada no chão. Suba as pernas para facilitar.
l-sit-barra-fixa-paralelas|Segure nas barras com os braços esticados.|Suba as pernas esticadas até ficarem à frente do corpo e segure.|Para facilitar, dobre os joelhos.
supra|Deite com os joelhos dobrados e os pés no chão.|Suba os ombros do chão e desça devagar.|Não puxe o pescoço com as mãos.
abdominal-supra-com-anilha-anilha|Deite com os joelhos dobrados e a anilha no peito.|Suba os ombros do chão e desça devagar.|Não use impulso.
abdominal-infra-peso-corporal|Deite de costas, com as pernas para cima.|Tire o quadril do chão levando os joelhos ao peito e desça.|Vá devagar, sem balançar as pernas.
abdominal-infra-no-banco-banco|Deite no banco e segure atrás da cabeça.|Leve os joelhos ao peito, tirando o quadril do banco, e desça.|Não deixe a lombar arquear na descida.
abdominal-remador-peso-corporal|Deite de costas, com os braços e as pernas esticados.|Sente trazendo os joelhos ao peito e os braços à frente; volte.|Desça com controle, sem bater as costas.
abdominal-bicicleta-peso-corporal|Deite de costas, com as mãos ao lado da cabeça e as pernas no ar.|Leve um cotovelo na direção do joelho contrário e troque.|Gire o tronco e não puxe o pescoço.
abdominal-obliquo-peso-corporal|Deite com os joelhos dobrados e uma das mãos ao lado da cabeça.|Suba levando o ombro na direção do joelho contrário e desça.|Não puxe o pescoço.
abdominal-canivete-v-up-peso-corporal|Deite de costas, com os braços e as pernas esticados.|Suba tronco e pernas ao mesmo tempo até tocar os pés e desça.|Para facilitar, dobre os joelhos.
abdominal-tesoura-peso-corporal|Deite de costas, com as pernas um pouco acima do chão.|Suba uma perna enquanto a outra desce e troque.|A lombar fica no chão. Suba mais as pernas para facilitar.
abdominal-declinado-banco|Prenda os pés no banco declinado.|Suba o tronco e desça devagar.|Desça com controle e não puxe o pescoço.
abdmaq|Ajuste o assento e segure as alças.|Dobre o tronco à frente com a força da barriga e volte devagar.|Não puxe com os braços.
polia|Ajoelhe de frente para a polia alta, com a corda ao lado da cabeça.|Enrole o tronco levando os cotovelos às coxas e volte.|O quadril fica parado.
abdominal-na-bola-suica-bola-suica|Apoie as costas na bola, com os pés firmes no chão.|Suba os ombros e desça até alongar.|Não puxe o pescoço.
abdominal-sit-up-peso-corporal|Deite com os joelhos dobrados e os pés no chão.|Suba até sentar e desça devagar.|Desça uma parte das costas por vez.
sit-up-com-medicine-ball-medicine-ball|Deite com os joelhos dobrados e a bola no peito.|Suba até sentar, levando a bola à frente, e desça.|Não use a bola para dar impulso.
elevpernas|Deite de costas, com as mãos ao lado do corpo.|Suba as pernas até ficarem em pé e desça devagar.|Pare de descer se a lombar sair do chão.
elevacao-de-pernas-na-barra-barra-fixa-paralelas|Fique pendurado na barra, com o corpo firme.|Suba as pernas esticadas até a altura do quadril e desça.|Não balance.
elevacao-de-joelhos-na-barra-barra-fixa-paralelas|Fique pendurado na barra, com o corpo firme.|Suba os joelhos na direção do peito e desça devagar.|Não balance.
elevacao-de-pernas-na-cadeira-do-capitao-maquina|Apoie os antebraços e as costas no aparelho.|Suba os joelhos ou as pernas esticadas e desça devagar.|Mantenha as costas no encosto.
toes-to-bar-barra-fixa-paralelas|Fique pendurado na barra, com as mãos um pouco além dos ombros.|Suba os pés até tocar a barra e desça com controle.|Comece levando os joelhos ao peito.
roda-abdominal-roda-abdominal|Ajoelhe em algo macio e segure a roda abaixo dos ombros.|Role para a frente com o corpo firme e volte.|Vá só até onde a lombar não afundar.
roda-abdominal-em-pe-roda-abdominal|Em pé, incline o corpo e apoie a roda à frente dos pés.|Role para a frente com o corpo reto e volte.|Muito difícil: domine antes a versão de joelhos.
rotacao-russa-peso-corporal|Sente com os joelhos dobrados e incline o tronco para trás.|Gire o tronco para um lado e para o outro.|Mantenha as costas retas.
rotrussamb|Sente com os joelhos dobrados, o tronco inclinado e a bola nas mãos.|Gire o tronco levando a bola de um lado para o outro.|Gire o tronco, não só os braços.
rotacao-russa-anilha|Sente com os joelhos dobrados, o tronco inclinado e a anilha nas mãos.|Gire o tronco levando a anilha de um lado para o outro.|Gire o tronco, não só os braços.
pallof-press-polia-cabo|Fique de lado para a polia, com a alça junto ao peito.|Estique os braços à frente, segure um instante e volte.|Não deixe o cabo girar o seu tronco.
pallof-press-com-elastico-elastico-miniband|Prenda o elástico ao lado, na altura do peito, e segure com as duas mãos.|Estique os braços à frente, segure um instante e volte.|Não deixe o elástico girar o seu tronco.
lenhador-na-polia-polia-cabo|Fique de lado para a polia alta e segure a alça com as duas mãos.|Puxe em diagonal até o lado de fora do joelho e volte devagar.|Gire o quadril junto com o tronco.
lenhador-com-medicine-ball-medicine-ball|Em pé, segure a bola acima de um dos ombros.|Leve em diagonal até o lado do joelho contrário e volte.|Dobre os joelhos e mantenha as costas retas.
rotacao-landmine-arco-iris-landmine|Em pé, segure a ponta da barra à frente, com os braços quase esticados.|Leve a barra de um lado para o outro em arco.|Gire com controle, sem soltar a barriga.
escalador|Fique em prancha alta.|Leve um joelho na direção do peito e troque as pernas em ritmo rápido.|O quadril não sobe.
pike-no-trx-trx-suspensao|Coloque os pés nas alças e fique em prancha alta.|Suba o quadril com as pernas esticadas e volte.|Volte devagar para as costas não afundarem.
joelho-ao-peito-no-trx-trx-suspensao|Coloque os pés nas alças e fique em prancha alta.|Leve os joelhos ao peito e volte devagar.|O quadril não cai na volta.
mexer-a-panela-na-bola-suica-bola-suica|Fique em prancha, com os antebraços na bola.|Faça círculos pequenos com os antebraços, para os dois lados.|O quadril fica parado.
flexao-lateral-de-tronco-halteres|Em pé, com um halter em uma das mãos.|Incline o tronco para o lado do peso e volte.|Não incline para a frente.
dragon-flag-banco|Deite no banco e segure firme atrás da cabeça.|Suba o corpo reto, apoiado nos ombros, e desça devagar.|Muito difícil: comece com os joelhos dobrados.
equilibrio-unipodal-no-bosu-bosu|Suba no bosu com um pé só, perto de um apoio.|Segure o equilíbrio, com o joelho um pouco dobrado.|Desça antes de cansar e troque o pé.
hiperlomb|Ajuste o apoio logo abaixo do quadril e prenda os pés.|Desça o tronco com as costas retas e suba.|Pare quando o corpo ficar reto, sem jogar para trás.
extensao-lombar-maquina-maquina|Sente com as costas no apoio e os pés firmes.|Empurre o apoio para trás com as costas e volte devagar.|Comece leve e vá sem tranco.
hiperextensao-reversa-maquina|Deite de barriga para baixo no aparelho, com as pernas para fora.|Suba as pernas até alinhar com o corpo e desça devagar.|Não balance.
hiperextensao-na-bola-suica-bola-suica|Apoie a barriga na bola e os pés no chão ou na parede.|Suba o tronco até o corpo ficar reto e desça.|Não jogue a cabeça para trás.
super-homem-superman-peso-corporal|Deite de barriga para baixo, com os braços à frente.|Suba braços e pernas ao mesmo tempo, segure e desça.|Olhe para o chão, sem forçar o pescoço.
burpee|Em pé, com os pés na largura dos ombros.|Apoie as mãos, jogue os pés para trás, encoste o peito, volte e salte.|Para facilitar, tire o salto e leve um pé de cada vez.
burpee-com-salto-na-caixa-caixa-pliometrica|Fique de frente para uma caixa firme.|Faça o burpee e, no fim, salte para cima da caixa.|Desça da caixa um pé de cada vez.
burpee-sobre-a-barra-barra|Fique ao lado da barra no chão.|Faça o burpee e salte por cima da barra para o outro lado.|Olhe para a barra antes de saltar.
sprawl-peso-corporal|Em pé, com os pés na largura dos ombros.|Apoie as mãos, jogue os pés para trás e volte a ficar em pé.|É o burpee sem encostar o peito e sem salto.
thruster-barra|Segure a barra na frente dos ombros.|Agache e, ao subir, use o impulso para empurrar a barra acima da cabeça.|Mantenha os calcanhares no chão.
thrusterha|Segure os halteres na altura dos ombros.|Agache e, ao subir, use o impulso para empurrar os halteres para cima.|Mantenha os calcanhares no chão.
thruster-kettlebell|Segure os kettlebells na altura dos ombros.|Agache e, ao subir, use o impulso para empurrar os pesos para cima.|Mantenha os punhos retos.
thruster-landmine-landmine|Segure a ponta da barra junto ao peito.|Agache e, ao subir, empurre a barra para a frente e para cima.|O impulso vem das pernas.
wallball|De frente para a parede, segure a bola na altura do peito.|Agache, suba e jogue a bola no alvo; receba já descendo.|Fique a um braço de distância da parede.
kbswing|Pés além dos ombros, com o kettlebell no chão à frente.|Leve o quadril para trás, balance o peso entre as pernas e estenda com força.|A força vem do quadril. O peso para na altura do peito.
kettlebell-swing-americano-kettlebell|Pés além dos ombros, com o kettlebell no chão à frente.|Faça o swing até o peso ficar acima da cabeça.|Se o ombro incomodar, pare na altura do peito.
kettlebell-swing-unilateral-kettlebell|Pés além dos ombros, com o kettlebell em uma das mãos.|Leve o quadril para trás e estenda com força até a altura do peito.|Não deixe o peso girar o tronco.
swing-halteres|Segure um halter com as duas mãos, com os pés além dos ombros.|Leve o quadril para trás e estenda com força até a altura do peito.|Segure firme para o halter não escapar.
power-clean-barra|Barra sobre o meio dos pés, costas retas e braços esticados.|Suba com força, puxe a barra perto do corpo e receba nos ombros.|Aprenda com um professor antes de pôr carga.
hang-clean-barra|Em pé, com a barra na altura das coxas.|Leve o quadril para trás, estenda com força e receba a barra nos ombros.|Mantenha a barra perto do corpo.
clean-halteres|Em pé, com os halteres ao lado das pernas e o quadril para trás.|Estenda o quadril com força e receba os halteres nos ombros.|O impulso vem das pernas, não dos braços.
cleankb|Kettlebell entre os pés e quadril para trás.|Estenda o quadril e leve o peso ao ombro, girando a mão em volta dele.|Suba perto do corpo para não bater no antebraço.
clean-and-jerk-barra|Barra sobre o meio dos pés, com as costas retas.|Leve a barra aos ombros e, com o impulso das pernas, acima da cabeça.|Aprenda com um professor antes de pôr carga.
snatch-arranco-barra|Barra no chão, mãos bem abertas e costas retas.|Suba com força e leve a barra direto acima da cabeça, agachando embaixo.|Aprenda com um professor, com um bastão ou barra leve.
hang-power-snatch-barra|Em pé, com a barra na altura das coxas e as mãos bem abertas.|Estenda o quadril com força e leve a barra direto acima da cabeça.|Mantenha a barra perto do corpo.
snatch-halteres|Halter no chão entre os pés, com as costas retas.|Suba com força e leve o halter direto acima da cabeça.|Desça com controle e troque o braço.
snatch-kettlebell|Kettlebell entre os pés e quadril para trás.|Balance, estenda o quadril e leve o peso acima da cabeça.|Domine o swing e o clean antes.
sumo-deadlift-high-pull-kettlebell|Pés afastados, com o kettlebell no chão entre eles.|Fique em pé com força e puxe o peso até a altura do peito.|Pare no peito para poupar os ombros.
levantamento-turco-turkish-get-up-kettlebell|Deite de costas, com o kettlebell acima do peito e o braço esticado.|Apoie o cotovelo, a mão e o joelho até ficar em pé; volte pelo mesmo caminho.|Treine sem peso primeiro e olhe para a mão de cima.
man-maker-halteres|Fique em prancha alta, com as mãos nos halteres.|Faça uma flexão, uma remada de cada lado, fique em pé e empurre para cima.|Use uma carga leve e vá sem pressa.
devil-press-halteres|Em pé, com os halteres no chão à frente.|Faça um burpee sobre eles e leve os dois do chão até acima da cabeça.|Use o quadril e mantenha as costas retas.
kettlebell-windmill-kettlebell|Em pé, com o kettlebell acima da cabeça e os pés virados para o lado.|Leve o quadril para o lado e desça a outra mão pela perna; volte.|Olhe para o peso e comece bem leve.
kettlebell-halo-kettlebell|Em pé, segure o kettlebell de cabeça para baixo, junto ao peito.|Dê a volta em torno da cabeça, para os dois lados.|Passe devagar e perto da cabeça, sem arquear as costas.
boxjump|Fique a um passo de uma caixa firme.|Agache um pouco, salte e caia com os dois pés inteiros na caixa.|Desça um pé de cada vez.
box-jump-over-caixa-pliometrica|Fique a um passo de uma caixa firme.|Salte em cima, passe para o outro lado e vire.|Desça com cuidado e olhe onde pisa.
salto-grupado-tuck-jump-peso-corporal|Em pé, com os pés na largura do quadril.|Salte e leve os joelhos na direção do peito.|Caia macio, com os joelhos dobrados.
salto-em-distancia-peso-corporal|Em pé, com espaço livre à frente.|Leve os braços para trás, agache um pouco e salte para a frente.|Caia com os joelhos dobrados e firme a queda.
farmer|Levante um halter em cada mão, com as costas retas.|Caminhe com passos curtos e o peito aberto.|Não deixe os ombros caírem.
caminhada-do-fazendeiro-farmer-walk-kettlebell|Levante um kettlebell em cada mão, com as costas retas.|Caminhe com passos curtos e o peito aberto.|Não deixe os ombros caírem.
caminhada-do-fazendeiro-farmer-walk-barra-hexagonal|Fique dentro da barra e levante com as costas retas.|Caminhe com passos curtos e o peito aberto.|Solte a barra dobrando os joelhos.
sledpush|Segure as hastes do trenó, com o corpo inclinado à frente.|Empurre com passos curtos e fortes.|Mantenha as costas retas e a barriga firme.
puxar-treno-sled-pull-treno|Fique de frente para o trenó e segure a corda.|Puxe a corda mão após mão até o trenó chegar.|Deixe os joelhos dobrados e o peso para trás.
arrastar-treno-de-costas-treno|De frente para o trenó, segure as alças com os braços esticados.|Ande para trás com passos curtos.|Olhe o caminho antes de começar.
cordanaval|Segure uma ponta da corda em cada mão, com os joelhos dobrados.|Suba um braço enquanto o outro desce, fazendo ondas.|As costas ficam retas.
corda-naval-ondas-duplas-corda-naval|Segure uma ponta da corda em cada mão, com os joelhos dobrados.|Suba e desça os dois braços juntos, fazendo ondas.|Use as pernas junto com os braços.
corda-naval-slam-corda-naval|Segure uma ponta da corda em cada mão, com os joelhos dobrados.|Suba os dois braços e bata a corda com força no chão.|Dobre os joelhos na descida.
slamball|Em pé, com a bola nas mãos e os pés na largura dos ombros.|Suba a bola acima da cabeça e jogue com força no chão.|Use uma bola que não quica e pegue com as costas retas.
slam-ball-rotacional-slam-ball|Em pé, segure a bola na frente do corpo.|Suba a bola, gire o tronco e jogue no chão ao lado.|Gire o pé junto para poupar o joelho.
arremesso-de-medicine-ball-no-peito-medicine-ball|De frente para a parede, segure a bola no peito.|Empurre a bola com força e pegue na volta.|Escolha uma parede firme e uma bola leve.
arremesso-lateral-de-medicine-ball-medicine-ball|Fique de lado para a parede, com a bola na altura do quadril.|Gire o corpo e jogue a bola na parede; pegue na volta.|A força começa no quadril.
polichinelo-peso-corporal|Em pé, com os pés juntos e os braços ao lado.|Salte abrindo as pernas e subindo os braços; salte de novo para fechar.|Caia macio. Sem salto, abra um pé de cada vez.
skipping-joelho-alto-peso-corporal|Em pé, com o corpo reto.|Corra no lugar levando os joelhos até a altura do quadril.|Pise com a ponta dos pés e use os braços.
bearcrawl|Apoie mãos e pés no chão, com os joelhos um pouco acima dele.|Ande levando a mão e o pé contrários ao mesmo tempo.|As costas ficam retas e o quadril baixo.
corrida-resistida-com-elastico-elastico-miniband|Coloque o elástico na cintura, preso ou seguro por alguém atrás.|Corra para a frente com passos curtos e volte devagar.|Confira a fixação antes de cada tiro.
vai-e-volta-shuttle-run-peso-corporal|Marque dois pontos no chão, com espaço livre.|Corra até um, encoste a mão no chão e volte até o outro.|Freie com passos curtos e os joelhos dobrados.
pularcorda|Segure as pontas da corda na altura do quadril.|Gire com os punhos e salte baixo, com os pés juntos.|Caia na ponta dos pés.
pular-corda-double-under-corda-de-pular|Segure as pontas da corda na altura do quadril.|Salte um pouco mais alto e passe a corda duas vezes por baixo.|Gire com os punhos, não com os braços.
corresteira|Comece andando e aumente a velocidade aos poucos.|Corra no meio da esteira, com passos leves.|Prenda a chave de segurança na roupa.
caminhada-na-esteira-esteira|Comece devagar e aumente até um passo firme.|Ande no meio da esteira, com os braços soltos.|Evite se apoiar nas barras.
caminhada-inclinada-na-esteira-esteira|Comece no plano e suba a inclinação aos poucos.|Ande com passos firmes e o corpo um pouco à frente.|Se precisar se segurar, baixe a inclinação.
tiros-na-esteira-hiit-esteira|Aqueça por uns 5 minutos.|Alterne um trecho rápido com um trecho leve.|Espere a esteira baixar a velocidade antes de parar.
bikeerg|Ajuste o banco para o joelho ficar um pouco dobrado embaixo.|Pedale em ritmo constante.|Mantenha os ombros soltos.
bicicleta-horizontal-bicicleta|Ajuste o banco para o joelho não esticar por completo.|Pedale em ritmo constante, com as costas no encosto.|Boa opção para quem sente a lombar.
bike-indoor-spinning-bicicleta|Ajuste o banco na altura do quadril e prenda os pés.|Pedale seguindo o ritmo e aumente a carga aos poucos.|Use sempre um pouco de carga e não solte os pés com a roda girando.
hiit-na-bicicleta-bicicleta|Aqueça por uns 5 minutos.|Alterne um trecho forte com um trecho leve.|Termine com alguns minutos leves.
eliptico-transport-eliptico|Apoie os pés inteiros e segure nas alças.|Mova pernas e braços em ritmo constante.|Mantenha o tronco reto.
eliptico-intervalado-eliptico|Aqueça por uns 5 minutos.|Alterne um trecho forte com um trecho leve.|Aumente a carga, não só a velocidade.
remoerg|Prenda os pés e segure o puxador com os braços esticados.|Empurre com as pernas, incline o tronco e puxe até a barriga; volte ao contrário.|A maior parte da força vem das pernas.
remo-intervalado-remo-ergometro|Aqueça por uns 5 minutos.|Alterne um trecho forte com um trecho leve.|Mantenha as costas retas mesmo com cansaço.
escada-simulador-escada|Suba com cuidado e comece devagar.|Pise com o pé inteiro e mantenha o tronco reto.|Use o corrimão só para equilibrar.
escada-intervalada-escada|Aqueça por uns 5 minutos.|Alterne um trecho rápido com um trecho leve.|Não pule degraus quando estiver cansado.
airbike|Ajuste o banco para o joelho ficar um pouco dobrado embaixo.|Pedale enquanto empurra e puxa as alças.|Quanto mais rápido, mais pesada ela fica.
air-bike-sprints-air-bike|Aqueça por uns 5 minutos.|Acelere ao máximo por poucos segundos e descanse pedalando leve.|Descanse bem entre um tiro e outro.
alongamento-de-peitoral-na-parede-peso-corporal|Apoie o antebraço na parede, com o cotovelo na altura do ombro.|Gire o corpo para o outro lado até o peito alongar e segure.|Respire e não force.
alongamento-de-ombro-braco-cruzado-peso-corporal|Em pé ou sentado, cruze um braço na frente do peito.|Puxe com a outra mão e segure.|Mantenha o ombro baixo.
alongamento-de-triceps-peso-corporal|Leve uma das mãos às costas, por trás da cabeça.|Empurre o cotovelo com a outra mão e segure.|Não curve o pescoço para a frente.
alongamento-de-dorsal-peso-corporal|Segure em um apoio firme com os braços esticados.|Leve o quadril para trás até as laterais das costas alongarem e segure.|Mantenha os joelhos um pouco dobrados.
alongamento-de-antebraco-peso-corporal|Estique um braço à frente.|Puxe os dedos para trás com a outra mão e segure; depois para baixo.|Vá com leveza.
alongamento-lateral-de-pescoco-peso-corporal|Sente com as costas retas e os ombros soltos.|Incline a cabeça para um lado e segure; depois troque.|A mão só apoia, sem puxar.
postura-da-crianca-peso-corporal|Ajoelhe e sente sobre os calcanhares.|Leve o tronco à frente, com os braços esticados, e respire.|Abra os joelhos se a barriga incomodar.
gato-camelo-peso-corporal|Apoie as mãos e os joelhos no chão.|Arredonde as costas para cima e depois deixe afundar, devagar.|Acompanhe com a respiração.
cachorro-olhando-para-baixo-peso-corporal|Apoie mãos e pés no chão, com o quadril bem alto.|Empurre o chão e leve os calcanhares para baixo; respire.|Dobre os joelhos se as costas arredondarem.
cobra-extensao-de-coluna-peso-corporal|Deite de barriga para baixo, com as mãos ao lado do peito.|Suba o peito com o quadril no chão e segure.|Suba só até onde ficar confortável.
alongamento-de-quadriceps-em-pe-peso-corporal|Em pé, segure em um apoio e pegue um dos pés atrás.|Leve o calcanhar ao bumbum e segure.|Mantenha os joelhos juntos.
alongamento-de-posterior-sentado-peso-corporal|Sente com uma perna esticada e a outra dobrada.|Incline o tronco à frente, com as costas retas, e segure.|Não precisa tocar o pé.
alongamento-de-posterior-com-elastico-elastico-miniband|Deite de costas, com o elástico na sola de um pé.|Suba a perna esticada até alongar e segure.|Mantenha a outra perna no chão.
alongamento-do-flexor-de-quadril-peso-corporal|Ajoelhe com um pé à frente.|Leve o quadril para a frente, com o tronco reto, e segure.|Aperte o glúteo da perna de trás.
alongamento-do-piriforme-figura-4-peso-corporal|Deite de costas e cruze um tornozelo sobre o outro joelho.|Puxe a perna de baixo na direção do peito e segure.|Mantenha a cabeça no chão.
borboleta-adutores-peso-corporal|Sente e junte as solas dos pés.|Deixe os joelhos caírem para os lados e segure.|Não empurre os joelhos com força.
sapo-frog-stretch-peso-corporal|Apoie as mãos e os joelhos no chão e afaste bem os joelhos.|Leve o quadril para trás até alongar e segure.|Use algo macio embaixo dos joelhos.
pombo-pigeon-peso-corporal|Dobre uma perna à frente no chão e estique a outra atrás.|Desça o quadril, incline o tronco e segure.|Se o joelho incomodar, faça a figura 4 deitado.
alongamento-de-panturrilha-na-parede-peso-corporal|Apoie as mãos na parede, com uma perna atrás.|Empurre o calcanhar de trás no chão e segure.|O pé de trás aponta para a frente.
joelhos-ao-peito-lombar-peso-corporal|Deite de costas.|Abrace os joelhos junto ao peito e segure, respirando.|Mantenha a cabeça no chão.
torcao-de-coluna-deitado-peso-corporal|Deite de costas, com os braços abertos.|Leve os joelhos dobrados para um lado e segure; depois troque.|Os ombros ficam no chão.
rotacao-toracica-livro-aberto-peso-corporal|Deite de lado, com os joelhos dobrados e os braços à frente.|Abra o braço de cima para trás, acompanhando com o olhar, e volte.|Os joelhos ficam juntos no chão.
mobilidade-de-quadril-90-90-peso-corporal|Sente com uma perna dobrada à frente e a outra ao lado, a 90 graus.|Gire os joelhos para o outro lado e volte.|Apoie as mãos atrás se precisar.
agachamento-profundo-sustentado-peso-corporal|Fique com os pés um pouco além dos ombros.|Desça o máximo que conseguir e fique, respirando.|Segure em um apoio ou ponha algo sob os calcanhares.
mobilidade-de-tornozelo-na-parede-peso-corporal|De frente para a parede, com um pé a um palmo dela.|Leve o joelho à parede sem tirar o calcanhar do chão e volte.|Afaste o pé aos poucos.
deslocamento-de-ombro-com-elastico-elastico-miniband|Segure o elástico à frente, com as mãos bem abertas.|Passe os braços esticados por cima da cabeça até as costas e volte.|Abra mais as mãos se o ombro travar.
circulos-de-braco-peso-corporal|Em pé, com os braços abertos para os lados.|Faça círculos pequenos e aumente aos poucos; troque o sentido.|Mantenha os ombros baixos.
world-s-greatest-stretch-peso-corporal|Dê um passo largo à frente e apoie as duas mãos no chão.|Leve o cotovelo na direção do pé, depois abra o braço para o teto; troque.|Vá devagar e respire em cada posição.
spiderman-com-rotacao-peso-corporal|Fique em prancha alta.|Leve um pé ao lado da mão, gire o tronco e suba o braço; troque.|A perna de trás fica firme.
lagarta-inchworm-peso-corporal|Em pé, incline o corpo e apoie as mãos no chão.|Ande com as mãos até a prancha e depois com os pés até as mãos.|Dobre os joelhos se precisar.
o-cem-the-hundred-peso-corporal|Deite, suba a cabeça e os ombros e deixe as pernas no ar.|Balance os braços curtinho: inspire em 5 batidas e solte em 5.|Dobre os joelhos ou apoie a cabeça para facilitar.
enrolar-roll-up-peso-corporal|Deite com as pernas esticadas e os braços acima da cabeça.|Enrole a coluna, uma vértebra por vez, até sentar e volte.|Sem impulso. Dobre os joelhos para facilitar.
alongamento-de-uma-perna-single-leg-stretch-peso-corporal|Deite, suba a cabeça e os ombros e abrace um joelho.|Estique a outra perna no ar e troque.|A lombar fica no chão.
alongamento-de-duas-pernas-double-leg-stretch-peso-corporal|Deite, suba a cabeça e os ombros e abrace os joelhos.|Estique braços e pernas ao mesmo tempo e volte abraçando.|Mantenha as pernas mais altas se a lombar sair do chão.
criss-cross-peso-corporal|Deite com as mãos atrás da cabeça e os joelhos no ar.|Gire o tronco levando o ombro ao joelho contrário e troque.|Vá devagar e não puxe o pescoço.
spine-stretch-forward-peso-corporal|Sente com as pernas esticadas e afastadas.|Solte o ar e enrole a coluna à frente, com os braços esticados; volte.|Dobre um pouco os joelhos se puxar atrás.
serrote-saw-peso-corporal|Sente com as pernas afastadas e os braços abertos.|Gire o tronco e leve a mão ao lado do pé contrário; volte.|O quadril não sai do chão.
cisne-swan-peso-corporal|Deite de barriga para baixo, com as mãos ao lado dos ombros.|Suba o peito alongando a coluna e desça devagar.|Aperte a barriga e não jogue a cabeça para trás.
nado-swimming-peso-corporal|Deite de barriga para baixo, com os braços à frente.|Suba braços e pernas e bata alternando, como se nadasse.|Olhe para o chão e respire no ritmo.
teaser-peso-corporal|Deite de costas, com os braços acima da cabeça.|Suba tronco e pernas até formar um V e desça devagar.|Dobre os joelhos para facilitar.
rolamento-rolling-like-a-ball-peso-corporal|Sente abraçando as pernas, com os pés fora do chão.|Role para trás até os ombros e volte ao equilíbrio.|Não role sobre o pescoço.
circulos-com-a-perna-single-leg-circles-peso-corporal|Deite e estique uma perna para o teto.|Desenhe círculos pequenos, troque o sentido e depois a perna.|O quadril fica parado.
chute-lateral-side-kick-peso-corporal|Deite de lado, com o corpo reto e as pernas um pouco à frente.|Leve a perna de cima à frente e atrás, na altura do quadril.|O tronco não balança.
abducao-lateral-deitado-peso-corporal|Deite de lado, com o corpo reto.|Suba a perna de cima e desça devagar.|A ponta do pé olha para a frente.
aducao-de-quadril-deitado-peso-corporal|Deite de lado e cruze a perna de cima à frente.|Suba a perna de baixo esticada e desça devagar.|O movimento é pequeno.
ponte-shoulder-bridge-peso-corporal|Deite com os joelhos dobrados e os pés no chão.|Suba o quadril uma vértebra por vez e desça do mesmo jeito.|Não arqueie as costas em cima.
leg-pull-front-peso-corporal|Fique em prancha alta.|Suba uma perna esticada, desça e troque.|O quadril fica parado.
saca-rolhas-corkscrew-peso-corporal|Deite de costas, com as pernas juntas para o teto.|Desenhe um círculo com as duas pernas e troque o sentido.|Faça círculos pequenos se a lombar sair do chão.
open-leg-rocker-peso-corporal|Sente em equilíbrio, segurando os tornozelos com as pernas abertas.|Role para trás até os ombros e volte ao equilíbrio.|Não role sobre o pescoço.
foca-seal-peso-corporal|Sente e segure os pés por dentro das pernas.|Bata os pés, role para trás até os ombros e volte.|Não role sobre o pescoço.
sereia-mermaid-peso-corporal|Sente com as pernas dobradas para um lado.|Suba um braço e incline o tronco para o lado; volte e troque.|Os dois lados do quadril ficam pesados no chão.
toque-dos-pes-toe-taps-peso-corporal|Deite de costas, com os joelhos no ar a 90 graus.|Desça um pé até tocar o chão, volte e troque.|A lombar não sai do chão.
inseto-morto-dead-bug-peso-corporal|Deite de costas, com os braços para o teto e os joelhos a 90 graus.|Estique um braço e a perna contrária, volte e troque.|A lombar não sai do chão.
perdigueiro-bird-dog-peso-corporal|Apoie as mãos e os joelhos no chão.|Estique um braço e a perna contrária, segure e troque.|O quadril fica reto, sem girar.
ponte-na-bola-suica-bola-suica|Deite de costas, com os pés ou as panturrilhas na bola.|Suba o quadril até o corpo ficar reto e desça devagar.|Apoie os braços no chão para equilibrar.
skierg-skierg|Em pé, segure as alças no alto, com os pés na largura do quadril.|Puxe para baixo dobrando o tronco e os joelhos e volte esticando o corpo.|A força começa na barriga, não só nos braços.
skierg-intervalado-skierg|Aqueça por uns 5 minutos no SkiErg.|Alterne um trecho forte com um trecho leve.|Mantenha a puxada longa mesmo com cansaço.
corrida-ao-ar-livre-peso-corporal|Comece andando ou trotando por uns 5 minutos.|Corra em um ritmo em que ainda dá para falar frases curtas.|Aumente a distância aos poucos, de uma semana para a outra.
caminhada-ao-ar-livre-peso-corporal|Fique com o corpo reto e os ombros soltos.|Ande em passo firme, balançando os braços.|Use tênis confortável e leve água.
subir-escadas-peso-corporal|Escolha uma escada firme e iluminada, com corrimão.|Suba pisando com o pé inteiro e desça com calma.|Na descida, segure no corrimão.
burpee-com-salto-em-distancia-peso-corporal|Em pé, com espaço livre à frente.|Encoste o peito no chão, volte aos pés e salte para a frente com os dois pés.|Salte só o que consegue firmar na queda.
avanco-com-saco-de-areia-saco-de-areia|Apoie o saco sobre os ombros, atrás do pescoço, e segure firme.|Dê um passo, encoste de leve o joelho de trás no chão e siga com a outra perna.|Mantenha o tronco reto e o saco sem escorregar.
agachamento-com-saco-de-areia-saco-de-areia|Abrace o saco junto ao peito, com os pés na largura dos ombros.|Agache com o peito aberto e suba empurrando o chão.|Pegue o saco do chão com as costas retas.
saco-de-areia-ao-ombro-saco-de-areia|Fique com o saco entre os pés, o quadril para trás e as costas retas.|Puxe até o colo e, com o impulso do quadril, leve a um ombro; troque de lado.|Não puxe com as costas curvadas.
clean-com-saco-de-areia-saco-de-areia|Segure as alças do saco no chão, com as costas retas.|Estenda o quadril com força e receba o saco na frente do peito.|Mantenha o saco perto do corpo.
caminhada-com-saco-de-areia-saco-de-areia|Abrace o saco junto ao peito, com as costas retas.|Caminhe com passos curtos, sem prender a respiração.|Não incline o tronco para trás.
remada-com-saco-de-areia-saco-de-areia|Incline o tronco com as costas retas e segure as alças do saco.|Puxe até a barriga e desça devagar.|O tronco não sobe para ajudar.
arrastar-treno-de-frente-treno|Prenda o cinto ou as alças e fique de costas para o trenó.|Ande para a frente com o corpo um pouco inclinado.|Comece leve até achar o ritmo do passo.
wall-ball-sentado-na-caixa-medicine-ball|Fique de frente para a parede, com uma caixa atrás e a bola no peito.|Sente de leve na caixa, suba e jogue a bola no alvo.|Boa opção para aprender a altura do agachamento.
agachamento-com-kettlebell-no-rack-kettlebell|Segure dois kettlebells na frente dos ombros, com os punhos retos.|Agache com o peito aberto e suba empurrando o chão.|Se o tronco cair à frente, use menos carga.
clean-and-press-kettlebell|Kettlebell entre os pés e o quadril para trás.|Leve o peso ao ombro e, em seguida, empurre acima da cabeça.|Firme o peso no ombro antes de empurrar.
kettlebell-figura-8-kettlebell|Pés bem afastados, joelhos dobrados e costas retas.|Passe o kettlebell entre as pernas de uma mão para a outra, desenhando um 8.|Use pouca carga e não arredonde as costas.
caminhada-com-peso-de-um-lado-kettlebell|Levante um kettlebell com uma das mãos, com as costas retas.|Caminhe sem deixar o corpo inclinar; volte com a outra mão.|O tronco fica reto como se o peso não existisse.
caminhada-com-peso-no-alto-kettlebell|Leve o peso acima da cabeça, com o braço esticado.|Caminhe com passos curtos e a barriga firme.|Baixe o peso antes de perder a firmeza do braço.
caminhada-com-peso-no-rack-kettlebell|Segure dois kettlebells na frente dos ombros.|Caminhe com passos curtos e o tronco reto.|Não apoie os cotovelos na barriga.
afundo-com-peso-no-alto-halteres|Segure um halter acima da cabeça, com o braço esticado.|Dê um passo à frente, desça até os joelhos dobrarem e volte.|Troque o braço na metade das repetições.
subida-na-caixa-com-joelho-alto-caixa-pliometrica|Fique de frente para uma caixa firme.|Suba com uma perna e leve o outro joelho até a altura do quadril.|Desça devagar com a mesma perna.
salto-em-profundidade-caixa-pliometrica|Fique em cima de uma caixa baixa.|Dê um passo para fora, toque o chão e salte para cima na hora.|Comece com altura baixa e poucas repetições.
salto-lateral-sobre-a-caixa-caixa-pliometrica|Fique ao lado de uma caixa baixa e firme.|Salte de lado para cima dela e desça do outro lado.|Pise com o pé inteiro na caixa.
escada-de-agilidade-peso-corporal|Marque quadrados no chão ou use a escada de agilidade.|Passe com os dois pés em cada espaço, em passos rápidos.|Primeiro acerte os pés; depois acelere.
deslocamento-lateral-peso-corporal|Dobre um pouco os joelhos, com os pés afastados.|Ande rápido de lado, sem cruzar os pés, e volte.|Fique baixo e com o peito aberto.
agachamento-com-salto-e-giro-peso-corporal|Em pé, com espaço livre em volta.|Agache, salte girando meia volta e caia agachado.|Alterne o lado do giro e firme a queda.
prancha-com-salto-de-pes-peso-corporal|Fique em prancha alta, com os pés juntos.|Salte abrindo e fechando os pés, com o quadril parado.|Sem impacto: leve um pé de cada vez para o lado.
caminhada-do-caranguejo-peso-corporal|Sente, apoie as mãos atrás e levante o quadril do chão.|Ande levando a mão e o pé contrários ao mesmo tempo.|Se o punho incomodar, vire os dedos para os lados.
prancha-do-urso-peso-corporal|Apoie as mãos e os joelhos no chão, com as costas retas.|Tire os joelhos um pouco do chão e segure, respirando.|Os joelhos ficam baixos, perto do chão.
chute-por-baixo-peso-corporal|Comece na prancha do urso, com os joelhos fora do chão.|Gire o corpo e estique uma perna por baixo, para o lado; volte e troque.|Vá devagar até pegar o movimento.
corda-naval-circulos-corda-naval|Segure uma ponta da corda em cada mão, com os joelhos dobrados.|Faça círculos para fora com os dois braços e depois para dentro.|O tronco fica firme e os ombros baixos.
corda-naval-com-agachamento-corda-naval|Segure as pontas da corda e afaste os pés na largura dos ombros.|Faça ondas enquanto agacha e sobe devagar.|Não pare as ondas para descansar as pernas.
arremesso-de-bola-para-tras-medicine-ball|Fique de costas para um espaço livre, com a bola entre as pernas.|Estenda o quadril com força e jogue a bola para trás, por cima da cabeça.|Confira se não há ninguém atrás.
passe-de-bola-acima-da-cabeca-medicine-ball|De frente para uma parede firme, segure a bola acima da cabeça.|Jogue a bola na parede dando um passo e pegue na volta.|Use uma bola leve e a barriga firme.
puxada-de-arranco-snatch-high-pull-barra|Em pé, com a barra na altura das coxas e as mãos bem abertas.|Estenda o quadril com força e puxe a barra até o peito.|Treino técnico: aprenda com um professor.
split-jerk-barra|Segure a barra na altura dos ombros, em pé.|Dê o impulso, abra as pernas uma à frente e outra atrás e receba a barra no alto.|Aprenda com um professor antes de pôr carga.
power-snatch-barra|Barra no chão, mãos bem abertas e costas retas.|Suba com força e receba a barra no alto com os joelhos pouco dobrados.|Aprenda com um professor, com barra leve.
squat-clean-barra|Barra sobre o meio dos pés e costas retas.|Suba com força e receba a barra nos ombros já agachado; depois levante.|Aprenda com um professor antes de pôr carga.
cluster-barra|Barra no chão, com as costas retas.|Leve a barra aos ombros agachando e suba direto empurrando acima da cabeça.|Domine o clean e o thruster antes.
subir-na-corda-corda|Segure a corda no alto e prenda-a entre os pés.|Suba os joelhos, trave a corda com os pés e estique as pernas.|Desça mão após mão, sem escorregar.
caminhada-em-parada-de-mao-peso-corporal|Faça a parada de mão em um espaço livre e macio.|Ande com as mãos em passos curtos, com o corpo firme.|Só tente se já segura a parada longe da parede.
chest-to-bar-barra-fixa-paralelas|Segure a barra um pouco além dos ombros.|Puxe até o peito encostar na barra e desça com controle.|Domine a barra fixa comum antes.
ghd-sit-up-maquina|Prenda os pés no aparelho, com o quadril fora do apoio.|Desça o tronco para trás e suba esticando os joelhos.|Exige muito da barriga: comece com pouca descida.
levantamento-terra-com-barra-e-remada-barra|Barra sobre o meio dos pés, com as costas retas.|Fique em pé, desça até os joelhos e puxe a barra até a barriga.|Escolha a carga pela remada.
virar-pneu-pneu|Agache junto ao pneu, com as mãos por baixo e o peito encostado nele.|Empurre com as pernas até o pneu ficar em pé e termine empurrando.|Não puxe com os braços dobrados.
marreta-no-pneu-pneu|Fique de frente para o pneu, com um pé à frente.|Suba a marreta e bata no pneu; troque o lado.|Olhe para o ponto da batida e deixe espaço em volta.
remada-nas-argolas-argolas|Segure as argolas e incline o corpo reto para trás.|Puxe o peito até as mãos e volte devagar.|Quanto mais em pé, mais fácil.
flexao-nas-argolas-argolas|Apoie as mãos nas argolas baixas, com o corpo reto.|Desça o peito entre as mãos e empurre.|As argolas balançam: comece com o corpo mais em pé.
apoio-nas-argolas-argolas|Suba nas argolas com os braços esticados ao lado do corpo.|Segure firme, com as mãos viradas um pouco para fora.|Mantenha os ombros longe das orelhas.
mergulho-nas-argolas-argolas|Comece no apoio, com os braços esticados.|Desça com as argolas perto do corpo e empurre.|Domine antes o mergulho nas paralelas.
muscle-up-nas-argolas-argolas|Segure as argolas com o punho por cima.|Puxe até o peito, passe os cotovelos para trás e empurre até esticar.|Só tente com barra fixa e mergulho bem dominados.
crucifixo-nas-argolas-argolas|Apoie as mãos nas argolas baixas, com o corpo reto.|Abra os braços com os cotovelos um pouco dobrados e feche.|Comece de joelhos ou com o corpo mais em pé.
barra-fixa-nas-argolas-argolas|Segure as argolas com os braços esticados.|Puxe até o queixo passar das mãos, girando os punhos à vontade, e desça.|Desça devagar para não balançar.
barra-escapular-barra-fixa-paralelas|Fique pendurado na barra, com os braços esticados.|Sem dobrar os cotovelos, puxe os ombros para baixo e solte devagar.|O movimento é pequeno.
barra-fixa-parada-no-alto-barra-fixa-paralelas|Suba em um banco e comece com o queixo acima da barra.|Tire os pés e segure nessa posição.|Volte pelo banco antes de soltar.
barra-fixa-em-l-barra-fixa-paralelas|Pendure-se e suba as pernas esticadas à frente.|Puxe até o queixo passar da barra sem baixar as pernas.|Para facilitar, dobre os joelhos.
barra-fixa-arqueiro-barra-fixa-paralelas|Segure a barra com as mãos bem afastadas.|Puxe para um lado enquanto o outro braço estica; troque.|Faça com controle, sem balanço.
barra-fixa-com-um-braco-assistida-barra-fixa-paralelas|Segure a barra com uma mão e um elástico ou toalha com a outra.|Puxe com a mão da barra, usando a outra só para ajudar.|É muito exigente para o cotovelo: vá aos poucos.
barra-fixa-comando-barra-fixa-paralelas|Fique de lado para a barra, com uma mão na frente da outra.|Puxe levando a cabeça para um lado da barra e depois para o outro.|Troque a mão da frente a cada série.
remada-australiana-com-pes-elevados-barra-fixa-paralelas|Segure uma barra baixa e apoie os calcanhares em um banco.|Puxe o peito até a barra e desça devagar.|O corpo fica reto, sem o quadril cair.
remada-na-mesa-peso-corporal|Deite embaixo de uma mesa bem firme e segure na borda.|Puxe o peito até a mesa e desça devagar.|Confira antes se a mesa aguenta e não vira.
remada-com-toalha-na-porta-peso-corporal|Prenda uma toalha em uma porta fechada e firme e segure as pontas.|Incline o corpo para trás e puxe o peito até as mãos.|Puxe pelo lado em que a porta fecha.
front-lever-grupado-barra-fixa-paralelas|Pendure-se com os braços esticados.|Suba com os joelhos no peito até as costas ficarem paralelas ao chão e segure.|Os braços não dobram.
front-lever-barra-fixa-paralelas|Comece pendurado, com os braços esticados.|Suba o corpo reto até ficar deitado no ar, de barriga para cima, e segure.|Avance das versões com joelhos dobrados até a completa.
back-lever-argolas|Pendure-se e passe as pernas para trás, por entre os braços.|Desça o corpo reto até ficar de barriga para baixo e segure.|Exige muito do ombro e do cotovelo: vá aos poucos.
skin-the-cat-argolas|Pendure-se nas argolas, com os braços esticados.|Passe as pernas por entre os braços até alongar os ombros e volte.|Vá só até onde o ombro ficar confortável.
prancha-inclinada-a-frente-peso-corporal|Fique em prancha alta, com os braços esticados.|Leve os ombros à frente das mãos e segure.|Empurre o chão e não deixe as costas afundarem.
planche-grupada-peso-corporal|Agache e apoie as mãos no chão, ao lado dos joelhos.|Leve o peso à frente até tirar os pés do chão, com os joelhos no peito.|Aqueça bem os punhos antes.
flexao-pseudo-planche-peso-corporal|Apoie as mãos na linha da cintura, com os dedos para fora.|Desça o peito com os ombros à frente das mãos e empurre.|Se o punho doer, use apoios de mão.
posicao-do-corvo-peso-corporal|Agache, apoie as mãos no chão e os joelhos nos braços.|Incline à frente até tirar os pés do chão e segure.|Ponha uma almofada à frente do rosto.
bandeira-humana-barra-fixa-paralelas|Segure um poste ou espaldar, com uma mão embaixo e outra em cima.|Empurre com a de baixo, puxe com a de cima e deixe o corpo reto de lado.|Comece com os joelhos dobrados.
flexao-na-parede-peso-corporal|Apoie as mãos na parede, na altura do peito, e afaste os pés.|Leve o peito até perto da parede e empurre.|É o primeiro passo antes da flexão no banco.
flexao-negativa-peso-corporal|Comece na flexão, com os braços esticados.|Desça em 4 segundos até o chão e suba apoiando os joelhos.|O corpo desce reto, tudo ao mesmo tempo.
flexao-com-batida-no-ombro-peso-corporal|Fique em posição de flexão, com os pés afastados.|Faça uma flexão e, em cima, toque um ombro; troque a cada vez.|O quadril não gira.
flexao-hindu-peso-corporal|Comece com o quadril alto e as mãos no chão.|Desça o peito rente ao chão, suba olhando à frente e volte o quadril.|Faça como uma onda, sem pressa.
flexao-com-um-braco-peso-corporal|Afaste bem os pés e apoie uma mão embaixo do peito.|Desça com o tronco firme e empurre.|Treine antes com a mão em um banco.
flexao-com-maos-elevadas-banco|Apoie as mãos em dois apoios firmes da mesma altura.|Desça o peito abaixo da linha das mãos e empurre.|Desça só até onde o ombro ficar confortável.
flexao-esfinge-peso-corporal|Fique em prancha alta, com as mãos um pouco à frente dos ombros.|Dobre os cotovelos até os antebraços tocarem o chão e estique.|Para facilitar, apoie os joelhos.
flexao-pike-com-pes-elevados-banco|Apoie os pés em um banco e as mãos no chão, com o quadril alto.|Leve a cabeça até perto do chão e empurre.|Ponha uma almofada embaixo da cabeça.
agachamento-no-banco-banco|Fique de costas para um banco firme, com os pés na largura dos ombros.|Sente de leve e levante sem usar as mãos.|Quanto mais baixo o banco, mais difícil.
agachamento-camarao-peso-corporal|Fique em um pé só e segure o outro pé atrás.|Desça até o joelho de trás chegar perto do chão e suba.|Segure em um apoio até ter equilíbrio.
agachamento-cossaco-peso-corporal|Fique com os pés bem afastados.|Desça para um lado, com a outra perna esticada, e troque.|O calcanhar da perna dobrada fica no chão.
pistol-no-banco-banco|Fique em um pé só, de costas para um banco firme.|Sente com controle e levante com a mesma perna.|Use um banco mais alto no começo.
agachamento-isometrico-a-uma-perna-peso-corporal|Encoste as costas na parede e dobre os joelhos a 90 graus.|Estique uma perna à frente e segure; depois troque.|Mantenha o quadril reto.
afundo-reverso-sem-carga-peso-corporal|Em pé, com as mãos na cintura.|Dê um passo para trás, desça e volte empurrando com a perna da frente.|O joelho da frente segue a direção do pé.
subida-no-banco-sem-carga-banco|Fique de frente para um banco firme.|Apoie o pé inteiro, suba e desça devagar.|Não dê impulso com a perna de baixo.
panturrilha-a-uma-perna-no-chao-peso-corporal|Fique em um pé só, com a mão na parede.|Suba na ponta do pé, pare um instante e desça.|Faça a mesma quantidade dos dois lados.
ponte-com-pes-elevados-banco|Deite de costas e apoie os calcanhares em um banco.|Suba o quadril até o corpo ficar reto e desça devagar.|Aperte os glúteos em cima.
caminhada-em-ponte-peso-corporal|Deite de costas, com os joelhos dobrados e o quadril alto.|Ande com os calcanhares para longe e volte, sem baixar o quadril.|Passos pequenos deixam mais fácil.
prancha-reversa-peso-corporal|Sente com as pernas esticadas e as mãos no chão, atrás do corpo.|Suba o quadril até o corpo ficar reto e segure.|Mantenha o peito aberto e o pescoço solto.
prancha-lateral-com-elevacao-de-quadril-peso-corporal|Fique em prancha lateral, com o antebraço no chão.|Baixe o quadril até perto do chão e suba.|O corpo não gira para a frente.
prancha-sobe-e-desce-peso-corporal|Fique em prancha, apoiado nos antebraços.|Suba para as mãos, um braço por vez, e desça do mesmo jeito.|Troque o braço que começa.
prancha-body-saw-trx-suspensao|Coloque os pés nas alças e apoie os antebraços no chão.|Leve o corpo para trás e para a frente, sempre reto.|O movimento é curto.
ponte-de-ginastica-peso-corporal|Deite de costas, com os pés e as mãos no chão, ao lado da cabeça.|Empurre até o corpo formar um arco e segure.|Aqueça ombros e costas antes.
limpador-de-para-brisa-barra-fixa-paralelas|Pendure-se na barra e suba as pernas até perto dela.|Leve as pernas de um lado para o outro.|Treine antes deitado no chão.
limpador-de-para-brisa-no-chao-peso-corporal|Deite com os braços abertos e as pernas para cima.|Leve as pernas para um lado, volte e troque.|Os ombros ficam no chão. Dobre os joelhos para facilitar.
abdominal-sapo-peso-corporal|Deite de costas, com as solas dos pés juntas e os joelhos abertos.|Suba os ombros levando as mãos aos pés e desça.|O pescoço fica solto.
toque-nos-calcanhares-peso-corporal|Deite com os joelhos dobrados e os ombros fora do chão.|Toque um calcanhar e depois o outro, inclinando o tronco para o lado.|Olhe para o teto para poupar o pescoço.
canoinha-com-balanco-peso-corporal|Fique na canoinha, com a lombar no chão.|Balance para a frente e para trás sem mudar a forma do corpo.|Se a lombar soltar do chão, dobre os joelhos.
super-homem-alternado-peso-corporal|Deite de barriga para baixo, com os braços à frente.|Suba um braço e a perna contrária, desça e troque.|A testa fica perto do chão.
remada-kroc-halteres|Apoie uma mão no banco e segure um halter pesado com a outra.|Puxe com força até a cintura e desça esticando o braço.|Feita para cargas altas: domine antes a remada comum.
remada-gorila-kettlebell|Fique com dois kettlebells no chão, os pés afastados e o tronco inclinado.|Puxe um enquanto apoia o outro no chão e troque.|As costas ficam retas e o quadril parado.
remada-alta-para-posterior-de-ombro-polia-cabo|Sente na polia baixa e segure a barra aberta, na altura do peito.|Puxe até o alto do peito, com os cotovelos na linha dos ombros.|Use menos carga do que na remada baixa.
remada-helms-halteres|Incline o tronco e apoie a testa ou o peito no encosto de um banco.|Puxe os halteres até a cintura e desça devagar.|O apoio serve para o tronco não balançar.
puxada-com-pegada-neutra-polia-cabo|Prenda as coxas e segure a barra de pegada neutra na largura dos ombros.|Puxe até o alto do peito e volte devagar.|Pense em levar os cotovelos ao bolso.
puxada-ajoelhado-com-dois-cabos-polia-cabo|Ajoelhe entre as polias altas, com uma alça em cada mão.|Puxe os cotovelos até o lado do corpo e volte devagar.|Mantenha a barriga firme para não arquear.
levantamento-terra-com-deficit-barra|Suba em um apoio baixo e firme, com a barra sobre o meio dos pés.|Empurre o chão até ficar em pé e desça com controle.|Só faça se as costas ficam retas lá embaixo.
levantamento-terra-no-smith-smith|Ajuste a barra baixa e fique com os pés embaixo dela.|Estenda joelhos e quadril até ficar em pé e desça.|A barra sobe reta: ajuste os pés antes.
terra-romeno-no-smith-smith|Segure a barra na altura das coxas, com os joelhos um pouco dobrados.|Leve o quadril para trás até alongar atrás das coxas e suba.|Costas retas o tempo todo.
terra-romeno-na-polia-polia-cabo|De frente para a polia baixa, segure a barra com os joelhos um pouco dobrados.|Leve o quadril para trás e volte apertando os glúteos.|Dê um passo para trás para o cabo ficar esticado.
terra-romeno-com-pe-atras-halteres|Deixe um pé um pouco atrás, apoiado só na ponta.|Leve o quadril para trás com o peso na perna da frente e suba.|Mais estável do que em um pé só.
terra-com-halteres-halteres|Halteres ao lado dos pés, quadril para trás e costas retas.|Empurre o chão até ficar em pé e desça com controle.|Mantenha os halteres perto das pernas.
bom-dia-sentado-barra|Sente em um banco, com a barra na parte alta das costas.|Incline o tronco à frente com as costas retas e volte.|Comece só com a barra.
agachamento-com-barra-de-seguranca-barra|Apoie a barra acolchoada nos ombros e segure as alças.|Agache com o peito aberto e suba.|A barra puxa para a frente: aperte as costas.
agachamento-com-pausa-barra|Apoie a barra nas costas, com os pés na largura dos ombros.|Desça, pare 2 segundos embaixo e suba.|Use menos carga do que no agachamento comum.
agachamento-caixa-com-barra-barra|Fique de costas para uma caixa firme, com a barra nas costas.|Sente com controle, sem relaxar, e suba.|Não solte o peso em cima da caixa.
agachamento-belt-maquina|Prenda o cinto no quadril e solte a trava.|Agache com o tronco reto e suba.|Boa opção para poupar as costas.
agachamento-com-calcanhar-elevado-halteres|Apoie os calcanhares em uma anilha e segure os halteres.|Agache com o tronco reto e suba.|O apoio precisa ser firme e não escorregar.
agachamento-hack-reverso-maquina|Fique de frente para o encosto do hack, com os ombros no apoio.|Solte a trava, leve o quadril para trás e suba.|As costas ficam retas.
leg-press-com-pes-altos-maquina|Apoie os pés na parte de cima da plataforma.|Desça devagar e empurre com os calcanhares.|O quadril não sai do encosto.
leg-press-com-pes-afastados-maquina|Apoie os pés bem afastados, com as pontas para fora.|Desça com os joelhos na direção dos pés e empurre.|Não deixe os joelhos fecharem.
afundo-na-polia-polia-cabo|De frente para a polia baixa, segure a alça com uma ou duas mãos.|Dê um passo para trás, desça e volte.|O cabo ajuda no equilíbrio: não puxe com o braço.
afundo-cruzado-halteres|Em pé, com um halter em cada mão.|Leve uma perna para trás e para o lado contrário, desça e volte.|O joelho da frente não cai para dentro.
afundo-com-pe-elevado-a-frente-halteres|Apoie o pé da frente em uma anilha ou step baixo.|Desça até a coxa encostar na panturrilha e suba.|Desça devagar e só até onde o joelho aceitar.
descida-do-degrau-banco|Fique em pé em um degrau, com uma perna para fora.|Desça devagar até o calcanhar tocar o chão e suba.|O joelho segue a direção do pé.
cadeira-extensora-com-pausa-maquina|Ajuste o encosto e o rolo no tornozelo.|Estique os joelhos, segure 2 segundos e desça devagar.|Use menos carga do que na extensora comum.
extensao-de-joelho-na-polia-polia-cabo|De costas para a polia baixa, prenda a tornozeleira.|Estique o joelho à frente e volte devagar.|Segure em um apoio e deixe a coxa parada.
flexao-de-joelho-na-polia-polia-cabo|De frente para a polia baixa, prenda a tornozeleira.|Dobre o joelho levando o calcanhar ao bumbum e desça.|A coxa fica parada.
flexora-com-halter-halteres|Deite de barriga para baixo no banco, com o halter preso entre os pés.|Dobre os joelhos e desça devagar.|Peça ajuda para colocar o halter.
nordica-reversa-peso-corporal|Ajoelhe em algo macio, com o corpo reto.|Incline o corpo para trás, sem dobrar o quadril, e volte.|Vá pouco no começo: exige muito da coxa.
hip-thrust-a-uma-perna-banco|Apoie as costas no banco, com um pé no chão e o outro no ar.|Suba o quadril até alinhar e desça devagar.|O quadril não cai para um lado.
hip-thrust-com-pe-a-frente-barra|Fique na posição do hip thrust e avance um dos pés.|Suba com a força do pé que ficou perto e desça.|O pé da frente só equilibra.
extensao-de-quadril-na-polia-em-pe-polia-cabo|De frente para a polia baixa, prenda a tornozeleira e segure no aparelho.|Leve a perna reta para trás e volte devagar.|O movimento é curto e sem arquear.
abducao-no-banco-inclinado-halteres|Deite de lado no banco, com o halter apoiado na coxa de cima.|Suba a perna e desça devagar.|Use pouca carga.
abducao-sentado-com-miniband-elastico-miniband|Sente na beira do banco, com a miniband acima dos joelhos.|Abra os joelhos e volte devagar.|Incline o tronco à frente para variar.
monster-walk-elastico-miniband|Coloque a miniband nos tornozelos ou acima dos joelhos.|Ande em diagonal para a frente, com as pernas meio dobradas, e volte.|Mantenha o elástico sempre esticado.
aducao-com-bola-bola-suica|Deite ou sente com uma bola entre os joelhos.|Aperte a bola e segure, respirando.|Aumente a força aos poucos.
panturrilha-hack-maquina|Fique no hack com a ponta dos pés na beira da plataforma.|Suba nas pontas dos pés e desça até alongar.|Os joelhos ficam quase esticados.
panturrilha-sentado-com-halteres-halteres|Sente com a ponta dos pés em um degrau e os halteres nas coxas.|Suba os calcanhares e desça até alongar.|Segure os halteres com as mãos.
tibial-com-elastico-elastico-miniband|Sente com as pernas esticadas e o elástico preso à frente e no peito do pé.|Puxe a ponta do pé na sua direção e volte.|A perna fica parada.
tibial-na-maquina-maquina|Sente e coloque a ponta dos pés embaixo do apoio.|Puxe as pontas dos pés para cima e desça devagar.|Comece com pouca carga.
desenvolvimento-z-barra|Sente no chão com as pernas esticadas e a barra nos ombros.|Empurre acima da cabeça e desça com controle.|Sem encosto: use menos carga.
desenvolvimento-atras-da-nuca-barra|Sente com a barra apoiada na parte alta das costas.|Empurre para cima e desça até a altura das orelhas.|Exige muito do ombro. Na dúvida, faça pela frente.
desenvolvimento-na-polia-polia-cabo|Fique entre as polias baixas, com uma alça em cada mão nos ombros.|Empurre para cima e desça devagar.|A barriga fica firme para não arquear.
elevacao-lateral-sentado-halteres|Sente com um halter em cada mão ao lado do corpo.|Suba os braços até a altura dos ombros e desça devagar.|Sentado fica mais difícil roubar com o corpo.
elevacao-lateral-apoiado-halteres|Segure em um apoio firme e incline o corpo para o lado.|Suba o halter até a altura do ombro e desça devagar.|O corpo não balança.
elevacao-lateral-lu-anilha|Em pé, segure uma anilha leve em cada mão.|Suba os braços pelos lados até acima da cabeça e desça.|Comece com anilhas bem leves.
crucifixo-invertido-com-elastico-elastico-miniband|Segure o elástico à frente, com os braços na altura dos ombros.|Abra os braços até a linha do corpo e volte devagar.|Os cotovelos ficam na mesma dobra.
rotacao-interna-na-polia-polia-cabo|Fique de lado para a polia, com o cotovelo dobrado e colado ao corpo.|Gire o antebraço para dentro e volte devagar.|Use carga bem leve.
rotacao-interna-com-elastico-elastico-miniband|Prenda o elástico ao lado e cole o cotovelo dobrado no corpo.|Puxe a mão para a frente da barriga e volte devagar.|O cotovelo não sai do lugar.
rotacao-externa-a-90-graus-polia-cabo|De frente para a polia, com o cotovelo na altura do ombro.|Gire a mão para cima e para trás e volte devagar.|Comece com a menor carga.
rotacao-cubana-halteres|Em pé, com halteres leves na frente das coxas.|Puxe os cotovelos até a altura dos ombros, gire as mãos para cima e volte.|Vá devagar e com pouco peso.
serratil-na-polia-polia-cabo|De costas para a polia, com a alça na altura do peito e o braço esticado.|Empurre só o ombro à frente e volte.|O cotovelo não dobra.
supino-com-pausa-barra|Deite no banco, com os pés firmes e a barra acima do peito.|Desça, pare 1 segundo no peito e empurre.|Não relaxe durante a pausa.
supino-com-apoio-alto-barra|Deite no banco com um apoio firme sobre o peito.|Desça a barra até o apoio e empurre.|Peça ajuda para segurar o apoio.
supino-com-halteres-juntos-halteres|Deite no banco e aperte um halter contra o outro, acima do peito.|Desça até o peito sem parar de apertar e empurre.|Use halteres de lados retos.
supino-unilateral-na-maquina-maquina|Sente com a alça na linha do peito e uma mão só.|Empurre e volte devagar; depois troque.|O tronco não gira.
crucifixo-no-chao-halteres|Deite no chão com os halteres acima do peito.|Abra os braços até encostarem no chão e feche.|O chão limita a descida e poupa o ombro.
rosca-com-cabo-deitado-polia-cabo|Deite no chão de frente para a polia baixa e segure a barra.|Dobre os cotovelos e volte devagar.|Os braços ficam no chão.
rosca-martelo-cruzada-halteres|Em pé, com um halter em cada mão ao lado do corpo.|Suba um halter na direção do ombro contrário e desça; troque.|O cotovelo fica perto do corpo.
rosca-com-apoio-na-parede-barra-ez|Encoste as costas e o quadril na parede, com a barra nas mãos.|Dobre os cotovelos e desça devagar.|As costas não saem da parede.
rosca-garcom-halteres|Segure um halter em pé pela parte de cima, com as duas palmas.|Dobre os cotovelos e desça devagar.|O halter fica sempre em pé.
rosca-scott-com-halteres-martelo-halteres|Apoie o braço no banco Scott, com a palma virada para dentro.|Dobre o cotovelo e desça devagar.|Pare antes de esticar por completo.
triceps-tate-halteres|Deite no banco com os halteres acima do peito e os cotovelos para fora.|Desça os halteres até o meio do peito e estique.|Comece leve.
triceps-frances-unilateral-halteres|Segure um halter atrás da cabeça com uma das mãos.|Estique o cotovelo para cima e desça devagar.|Apoie o braço com a outra mão se precisar.
triceps-testa-na-polia-polia-cabo|Deite no banco com a cabeça perto da polia baixa e segure a corda.|Estique os cotovelos e volte devagar.|Os braços ficam parados.
triceps-cruzado-na-polia-polia-cabo|Fique entre as polias altas e segure o cabo contrário com cada mão.|Estique os braços para baixo e para fora e volte.|Os cotovelos ficam ao lado do corpo.
triceps-kaz-smith|Fique de frente para a barra do Smith, com o corpo inclinado e as mãos nela.|Dobre os cotovelos levando a barra ao peito e empurre.|Comece com a barra vazia.
rosca-inversa-na-polia-polia-cabo|De frente para a polia baixa, segure a barra com as palmas para baixo.|Dobre os cotovelos e desça devagar.|Os punhos ficam retos.
hand-grip-peso-corporal|Segure o aparelho com o braço ao lado do corpo.|Aperte até fechar e solte devagar.|Escolha uma mola que deixe fazer 10 vezes.
pronacao-e-supinacao-halteres|Sente com o antebraço na coxa e segure o halter por uma ponta.|Gire a mão para um lado e para o outro, devagar.|Use um halter bem leve.
desvio-lateral-do-punho-halteres|Em pé, segure um halter por uma ponta, com o braço ao lado do corpo.|Suba a outra ponta usando só o punho e desça.|O movimento é pequeno.
encolhimento-inclinado-halteres|Deite de barriga para baixo no banco inclinado, com um halter em cada mão.|Junte as escápulas para trás e solte devagar.|Os braços ficam esticados.
abdominal-na-polia-em-pe-polia-cabo|De costas para a polia alta, segure a corda ao lado da cabeça.|Enrole o tronco para baixo e volte devagar.|O quadril fica parado.
lenhador-invertido-na-polia-polia-cabo|Fique de lado para a polia baixa e segure a alça com as duas mãos.|Puxe em diagonal até acima do ombro contrário e volte.|Gire o quadril junto com o tronco.
abdominal-obliquo-no-banco-romano-maquina|Fique de lado no banco romano, com o quadril no apoio.|Desça o tronco para o lado e suba.|Não gire para a frente.
rotacao-de-tronco-na-maquina-maquina|Ajuste a máquina e prenda as pernas.|Gire o tronco para um lado e volte devagar.|Use pouca carga e vá sem tranco.
hiperextensao-reversa-no-banco-banco|Deite de barriga para baixo no banco, com as pernas para fora.|Suba as pernas até alinhar com o corpo e desça.|Segure firme no banco.
rolamento-para-tras-roll-over-peso-corporal|Deite com os braços ao lado do corpo e as pernas para cima.|Leve as pernas por cima da cabeça e volte uma vértebra por vez.|O peso fica nos ombros, nunca no pescoço.
canivete-jackknife-peso-corporal|Deite com os braços ao lado do corpo e as pernas para cima.|Leve as pernas para trás, suba-as para o teto e desça devagar.|Não faça se tiver dor no pescoço.
tesoura-no-ar-scissors-peso-corporal|Deite, suba a cabeça e os ombros e deixe as pernas para o teto.|Puxe uma perna com as mãos enquanto a outra desce e troque.|As pernas ficam esticadas e o tronco parado.
descida-de-pernas-lower-lift-peso-corporal|Deite, suba a cabeça e os ombros, com as pernas para o teto.|Desça as duas pernas juntas e suba.|Desça só até a lombar continuar no chão.
chute-de-uma-perna-single-leg-kick-peso-corporal|Deite de barriga para baixo, apoiado nos antebraços.|Chute um calcanhar duas vezes na direção do bumbum e troque.|A barriga fica longe do chão.
chute-de-duas-pernas-double-leg-kick-peso-corporal|Deite de barriga para baixo, com as mãos nas costas.|Chute os dois calcanhares e depois estique braços e pernas subindo o peito.|Não force o pescoço para trás.
puxada-de-pescoco-neck-pull-peso-corporal|Deite com as pernas esticadas e as mãos atrás da cabeça.|Enrole até sentar, estique as costas e volte devagar.|As mãos não puxam a cabeça.
torcao-sentado-spine-twist-peso-corporal|Sente com as pernas juntas e os braços abertos.|Gire o tronco soltando o ar, volte e troque.|O quadril fica parado.
torcao-de-quadril-hip-twist-peso-corporal|Sente apoiado nas mãos atrás, com as pernas no ar.|Desenhe um círculo com as duas pernas e troque o sentido.|O peito fica aberto e parado.
leg-pull-de-costas-peso-corporal|Sente com as pernas esticadas, mãos atrás, e suba o quadril.|Suba uma perna esticada, desça e troque.|O quadril não cai.
chute-ajoelhado-side-kick-kneeling-peso-corporal|Ajoelhe, apoie uma mão no chão e estique a outra perna para o lado.|Leve a perna à frente e atrás, na altura do quadril.|O tronco não balança.
bumerangue-boomerang-peso-corporal|Sente com as pernas esticadas e cruzadas.|Role para trás, troque o cruzamento e volte ao V.|Precisa dominar antes o teaser.
flexao-de-pilates-push-up-peso-corporal|Em pé, enrole a coluna até as mãos no chão.|Ande até a prancha, faça a flexão e volte andando.|Os cotovelos ficam perto do corpo.
elevacao-lateral-de-pernas-juntas-peso-corporal|Deite de lado, com o corpo reto e o braço embaixo da cabeça.|Suba as duas pernas juntas e desça devagar.|A cintura não afunda no chão.
circulos-de-lado-peso-corporal|Deite de lado, com a perna de cima na altura do quadril.|Desenhe círculos pequenos para a frente e para trás.|Só a perna se mexe.
bicicleta-de-lado-peso-corporal|Deite de lado, com a perna de cima na altura do quadril.|Pedale no ar com a perna de cima e troque o sentido.|O tronco fica parado.
concha-no-solo-clam-peso-corporal|Deite de lado, com os joelhos dobrados e os pés juntos.|Abra o joelho de cima como uma concha e feche.|O quadril não rola para trás.
dardo-dart-peso-corporal|Deite de barriga para baixo, com os braços ao lado do corpo.|Suba o peito levando as mãos na direção dos pés e desça.|O olhar fica no chão.
inclinacao-de-pelve-pelvic-tilt-peso-corporal|Deite com os joelhos dobrados e os pés no chão.|Leve a lombar ao chão, depois solte, bem devagar.|É pequeno: a respiração guia o movimento.
descolamento-de-cabeca-chest-lift-peso-corporal|Deite com os joelhos dobrados e as mãos atrás da cabeça.|Solte o ar e suba a cabeça e os ombros; desça devagar.|O queixo não cola no peito.
chest-lift-com-rotacao-peso-corporal|Suba a cabeça e os ombros, com as mãos atrás da cabeça.|Gire o tronco para um lado, volte ao meio e troque.|O quadril fica parado.
ponte-com-marcha-peso-corporal|Deite e suba o quadril, com os pés no chão.|Tire um pé do chão, volte e troque, sem baixar o quadril.|O quadril não balança.
abertura-de-joelho-deitado-peso-corporal|Deite com os joelhos dobrados e os pés no chão.|Abra um joelho para o lado sem mexer o quadril, volte e troque.|Vá devagar e respire.
rolamento-de-parede-roll-down-peso-corporal|Em pé, com as costas na parede e os pés um pouco à frente.|Enrole a coluna para baixo, uma vértebra por vez, e volte.|Deixe a cabeça e os braços pesados.
estrela-star-peso-corporal|Fique em prancha lateral, com o braço esticado.|Suba a perna e o braço de cima e desça devagar.|Domine antes a prancha lateral.
side-bend-peso-corporal|Sente de lado, com uma mão no chão e as pernas dobradas.|Suba o quadril em arco, com o braço por cima da cabeça, e desça.|O ombro de apoio fica longe da orelha.
aperto-do-anel-entre-os-joelhos-anel-magic-circle|Deite com os joelhos dobrados e o anel entre eles.|Aperte o anel soltando o ar e volte devagar.|O quadril fica parado.
ponte-com-anel-anel-magic-circle|Deite com os joelhos dobrados e o anel entre as coxas.|Suba o quadril apertando o anel e desça devagar.|A pressão no anel não muda.
aperto-do-anel-com-os-bracos-anel-magic-circle|Sente ou fique em pé, com o anel entre as mãos, à frente do peito.|Aperte com os braços quase esticados e solte devagar.|Os ombros ficam baixos.
chest-lift-com-anel-anel-magic-circle|Deite com o anel entre os joelhos e as mãos atrás da cabeça.|Suba a cabeça e os ombros apertando o anel e desça.|Solte o ar na subida.
perna-de-lado-com-anel-anel-magic-circle|Deite de lado, com o anel entre os tornozelos.|Aperte o anel para baixo e volte devagar.|O corpo fica alinhado.
cem-na-bola-bola-suica|Deite com as panturrilhas na bola e suba a cabeça e os ombros.|Balance os braços curtinho: inspire em 5 batidas e solte em 5.|A bola fica parada.
passar-a-bola-bola-suica|Deite com a bola nas mãos, atrás da cabeça.|Suba braços e pernas, passe a bola para os pés e desça.|A lombar não sai do chão.
rolar-a-bola-a-frente-bola-suica|Ajoelhe com os antebraços na bola.|Role a bola para longe com o corpo firme e volte.|Pare antes de a lombar afundar.
alongamento-sobre-a-bola-bola-suica|Sente na bola e ande à frente até apoiar as costas nela.|Abra os braços e deixe o corpo relaxar.|Mantenha os pés firmes no chão.
equilibrio-no-rolo-rolo-foam-roller|Deite ao comprido no rolo, com os pés no chão.|Tire um pé do chão, volte e troque.|As mãos no chão ajudam no equilíbrio.
ponte-no-rolo-rolo-foam-roller|Deite no chão com os pés em cima do rolo.|Suba o quadril sem deixar o rolo andar e desça.|Empurre o rolo para baixo por igual.
cisne-no-rolo-rolo-foam-roller|Deite de barriga para baixo, com os antebraços no rolo.|Puxe o rolo na sua direção subindo o peito e volte.|Suba com as costas, sem forçar o pescoço.
remada-sentada-com-elastico-rowing-elastico-miniband|Sente com as pernas esticadas e o elástico na sola dos pés.|Puxe os cotovelos para trás, com as costas retas, e volte.|Dobre os joelhos se as costas arredondarem.
abertura-de-perna-com-elastico-elastico-miniband|Deite de costas, com o elástico em um pé e a perna para o teto.|Leve a perna para o lado, volte e troque.|O outro lado do quadril não sai do chão.
footwork-no-reformer-reformer|Deite no carrinho, com os pés na barra e as costas em posição natural.|Empurre até esticar as pernas e volte devagar.|O carrinho volta sem bater.
panturrilha-no-reformer-reformer|Deite no carrinho, com a ponta dos pés na barra e as pernas esticadas.|Baixe e suba os calcanhares.|O carrinho quase não anda.
hundred-no-reformer-reformer|Deite com as alças nas mãos e suba a cabeça e as pernas.|Balance os braços curtinho: 5 batidas inspirando e 5 soltando.|Dobre os joelhos para facilitar.
pes-nas-alcas-circulos-reformer|Deite com os pés nas alças e as pernas para cima.|Desenhe círculos com as pernas e troque o sentido.|O quadril fica pesado no carrinho.
pes-nas-alcas-sapo-reformer|Deite com os pés nas alças, calcanhares juntos e joelhos abertos.|Estique as pernas em diagonal e volte.|A lombar não descola.
long-stretch-no-reformer-reformer|Fique em prancha, com as mãos na barra e os pés no apoio.|Empurre o carrinho para trás com o corpo reto e volte.|O quadril não sobe nem cai.
elefante-no-reformer-reformer|Em pé no carrinho, com as mãos na barra e o quadril alto.|Leve o carrinho para trás com as pernas e puxe com a barriga.|Os ombros ficam parados.
alongamento-de-joelhos-no-reformer-reformer|Ajoelhe no carrinho, com as mãos na barra e as costas arredondadas.|Empurre o carrinho com as pernas e traga de volta com a barriga.|O tronco não se mexe.
afundo-no-reformer-reformer|Fique com um pé no chão ou na barra e o joelho de trás no carrinho.|Empurre o carrinho para trás e volte com controle.|Segure na barra para equilibrar.
remada-no-reformer-reformer|Sente no carrinho, com as alças nas mãos e as costas retas.|Puxe os cotovelos para trás e volte devagar.|Os ombros ficam baixos.
puxar-as-alcas-no-reformer-reformer|Deite de barriga para baixo na caixa e segure as cordas.|Leve os braços esticados até o quadril subindo o peito e volte.|O pescoço segue a linha das costas.
ponte-no-reformer-reformer|Deite no carrinho, com os pés na barra.|Suba o quadril uma vértebra por vez e desça.|O carrinho fica parado.
sereia-no-reformer-reformer|Sente de lado no carrinho, com uma mão na barra.|Empurre a barra inclinando o tronco e volte.|O quadril fica no carrinho.
splits-no-reformer-reformer|Em pé, com um pé na plataforma e o outro no carrinho.|Abra as pernas empurrando o carrinho e feche devagar.|Suba e desça com alguém por perto.
roll-down-no-cadillac-cadillac|Sente de frente para a barra com molas e segure nela.|Enrole a coluna para trás até deitar e volte.|As molas ajudam: não puxe com os braços.
pernas-nas-molas-no-cadillac-cadillac|Deite com os pés nas alças de mola.|Desça as pernas juntas e volte devagar.|Controle a volta da mola.
ponte-pendurada-no-cadillac-cadillac|Apoie os tornozelos na faixa e segure nas barras de cima.|Suba o quadril até o corpo ficar reto e desça.|Faça só com um professor ao lado.
empurrar-a-barra-no-cadillac-cadillac|Sente de frente para a barra móvel, com as mãos nela.|Empurre a barra inclinando à frente e volte crescendo a coluna.|Prenda a trava de segurança da barra.
bracos-nas-molas-no-cadillac-cadillac|Em pé, de costas para o aparelho, com as alças nas mãos.|Empurre os braços à frente e volte devagar.|O corpo não balança.
pressao-de-pes-na-cadeira-cadeira-wunda-chair|Sente na cadeira, com os pés no pedal e as costas retas.|Empurre o pedal para baixo e volte devagar.|O tronco fica parado.
subida-na-cadeira-cadeira-wunda-chair|Fique com um pé em cima da cadeira e o outro no pedal.|Suba até esticar a perna de cima e desça devagar.|Segure nas barras até ter equilíbrio.
pike-na-cadeira-cadeira-wunda-chair|Apoie as mãos na cadeira e os pés no pedal.|Suba o quadril com a força da barriga e desça devagar.|Os ombros ficam em cima das mãos.
cisne-na-cadeira-cadeira-wunda-chair|Deite de barriga para baixo na cadeira, com as mãos no pedal.|Suba o peito deixando o pedal subir e desça.|As pernas ficam firmes.
liberacao-de-quadriceps-com-rolo-rolo-foam-roller|Deite de barriga para baixo, com o rolo embaixo das coxas.|Role devagar do quadril até acima do joelho.|Pare uns segundos nos pontos mais sensíveis.
liberacao-de-panturrilha-com-rolo-rolo-foam-roller|Sente com o rolo embaixo da panturrilha.|Role devagar do tornozelo até abaixo do joelho.|Não role atrás do joelho.
liberacao-de-posterior-com-rolo-rolo-foam-roller|Sente com o rolo embaixo das coxas e as mãos no chão.|Role devagar do bumbum até acima do joelho.|Respire e não prenda o corpo.
liberacao-de-gluteo-com-rolo-rolo-foam-roller|Sente no rolo, com um tornozelo sobre o outro joelho.|Role devagar sobre um lado do bumbum e troque.|Evite rolar em cima de osso.
liberacao-das-costas-com-rolo-rolo-foam-roller|Deite com o rolo no alto das costas e as mãos atrás da cabeça.|Role devagar entre os ombros e o meio das costas.|Não role a lombar nem o pescoço.
liberacao-de-dorsal-com-rolo-rolo-foam-roller|Deite de lado, com o rolo embaixo da axila.|Role devagar até o meio das costelas.|Use pouco peso no começo.
extensao-toracica-no-rolo-rolo-foam-roller|Deite com o rolo no meio das costas e apoie a cabeça nas mãos.|Abra o peito por cima do rolo e volte.|O quadril fica no chão.
passar-a-linha-na-agulha-peso-corporal|Apoie as mãos e os joelhos no chão.|Passe um braço por baixo do outro, girando o tronco, e volte.|O quadril fica em cima dos joelhos.
anjo-na-parede-peso-corporal|Encoste as costas e os braços na parede, com os cotovelos dobrados.|Deslize os braços para cima e para baixo.|A lombar fica perto da parede.
alongamento-dormindo-de-lado-peso-corporal|Deite de lado, com o braço de baixo dobrado à frente.|Empurre a mão para baixo com a outra mão e segure.|Vá com leveza.
mobilidade-de-punhos-no-chao-peso-corporal|Apoie as mãos e os joelhos no chão, com os dedos à frente.|Leve o corpo para a frente e para trás e depois vire os dedos.|Alivie o peso se incomodar.
circulos-de-quadril-peso-corporal|Em pé, segure em um apoio.|Desenhe círculos grandes com o joelho, para fora e para dentro.|O corpo fica reto.
balanco-de-perna-a-frente-peso-corporal|Em pé, segure em um apoio firme.|Balance uma perna para a frente e para trás, soltinha.|Aumente a altura aos poucos.
balanco-de-perna-de-lado-peso-corporal|De frente para um apoio firme, segure com as duas mãos.|Balance uma perna para os lados, na frente do corpo.|O tronco não gira.
alongamento-do-sofa-peso-corporal|Ajoelhe com o peito do pé de trás apoiado na parede ou no sofá.|Suba o tronco e leve o quadril à frente; segure.|Ponha algo macio embaixo do joelho.
balanco-de-adutores-ajoelhado-peso-corporal|Fique em quatro apoios, com uma perna esticada para o lado.|Leve o quadril para trás e volte.|O pé da perna esticada fica no chão.
agachamento-com-rotacao-do-tronco-peso-corporal|Desça no agachamento profundo, com as mãos no chão.|Suba um braço para o teto, olhando para a mão, e troque.|Os calcanhares ficam no chão.
corredor-com-alongamento-de-posterior-peso-corporal|Fique em posição de afundo, com as mãos no chão.|Estique o joelho da frente e volte a dobrar.|As costas ficam compridas.
alongamento-em-pe-para-os-lados-peso-corporal|Em pé, com os pés afastados e um braço para o alto.|Incline o tronco para o lado e segure; depois troque.|Não incline para a frente.
alongamento-de-biceps-na-parede-peso-corporal|Apoie a palma na parede, com o braço esticado para trás.|Gire o corpo para longe da mão e segure.|O ombro fica baixo.
alongamento-de-soleo-peso-corporal|Apoie as mãos na parede, com um pé atrás.|Dobre os dois joelhos com o calcanhar de trás no chão e segure.|A sensação é mais embaixo, perto do tornozelo.
bebe-feliz-peso-corporal|Deite de costas e segure a parte de fora dos pés.|Puxe os joelhos na direção das axilas e segure.|As costas ficam no chão.
alongamento-de-pernas-afastadas-peso-corporal|Sente com as pernas esticadas e afastadas.|Ande com as mãos à frente, com as costas retas, e segure.|Não quique para ir mais longe.
pendurado-para-alongar-barra-fixa-paralelas|Segure a barra com as mãos na largura dos ombros.|Deixe o corpo solto e respire.|Apoie as pontas dos pés se for pesado demais.
respiracao-diafragmatica-peso-corporal|Deite com os joelhos dobrados e uma mão na barriga.|Puxe o ar pelo nariz enchendo a barriga e solte devagar.|Os ombros não sobem.
alongamento-de-pescoco-a-frente-peso-corporal|Sente com as costas retas e as mãos atrás da cabeça.|Leve o queixo ao peito e segure.|As mãos só pesam, sem puxar.
retracao-de-queixo-peso-corporal|Sente ou fique em pé, com o olhar à frente.|Leve o queixo para trás, como se fizesse papada, e volte.|A cabeça não sobe nem desce.
cachorro-para-baixo-com-pedalada-peso-corporal|Fique com o quadril alto e as mãos e os pés no chão.|Dobre um joelho e estique o outro, como se pedalasse.|As mãos empurram o chão.
escorpiao-deitado-peso-corporal|Deite de barriga para baixo, com os braços abertos.|Leve um pé na direção da mão contrária e volte.|Vá devagar e sem impulso.
supino-guilhotina-smith|Deite no banco do Smith com a barra na linha do alto do peito.|Desça com os cotovelos abertos e empurre.|Só no Smith, com travas e pouca carga.
desenvolvimento-bradford-barra|Em pé, segure a barra na frente dos ombros.|Passe a barra por cima da cabeça, para trás e para a frente, sem esticar tudo.|Use só a barra ou carga bem leve.
supino-reto-pegada-aberta-barra|Deite no banco e segure a barra bem além dos ombros.|Desça até o meio do peito e empurre.|Use menos carga e as travas do suporte.
supino-reto-pegada-supinada-barra|Deite no banco e segure a barra com as palmas viradas para o rosto.|Desça até a parte de baixo do peito e empurre.|Feche bem os polegares em volta da barra.
supino-com-barra-suica-barra|Deite no banco e segure as alças neutras da barra suíça.|Desça até o meio do peito e empurre.|Boa opção para quem sente o ombro no supino comum.
supino-com-arco-barra|Deite no banco, junte as escápulas e apoie firme os pés.|Desça a barra até o peito mantendo o arco nas costas e empurre.|O quadril continua no banco.
supino-com-elastico-na-barra-barra|Prenda os elásticos no chão e nas pontas da barra.|Desça com controle e empurre com velocidade.|Peça ajuda: o elástico puxa a barra para baixo.
supino-inclinado-pegada-neutra-halteres|Incline o banco a uns 30 graus, com as palmas viradas uma para a outra.|Desça os halteres ao lado do peito e empurre.|Os cotovelos ficam perto do corpo.
supino-inclinado-unilateral-halteres|Incline o banco e segure um halter com uma das mãos.|Empurre e desça devagar; depois troque.|O tronco não gira no banco.
supino-inclinado-pegada-fechada-barra|Incline o banco e segure a barra na largura dos ombros.|Desça até o alto do peito com os cotovelos fechados e empurre.|Use as travas do suporte.
supino-alternado-halteres|Deite no banco com os dois halteres no alto.|Desça e suba um braço enquanto o outro espera esticado; troque.|Aperte a barriga para não balançar.
supino-na-bola-suica-bola-suica|Apoie as costas na bola, com o quadril alto e um halter em cada mão.|Desça os halteres até o peito e empurre.|Comece leve até a bola ficar parada.
supino-na-ponte-halteres|Deite no chão, suba o quadril e segure os halteres no alto.|Desça até os braços tocarem o chão e empurre.|O quadril fica alto durante toda a série.
supino-no-chao-unilateral-kettlebell|Deite no chão com o kettlebell em uma das mãos e o outro braço aberto.|Empurre para cima e desça até o braço tocar o chão.|O punho fica reto.
supino-com-meia-descida-barra|Ajuste as travas para a barra parar no meio do caminho.|Empurre a barra a partir das travas e volte até elas.|Pare a barra nas travas sem bater.
supino-reto-na-polia-polia-cabo|Ponha o banco entre as polias baixas e segure uma alça em cada mão.|Empurre até juntar as mãos no alto e desça devagar.|Os punhos ficam retos.
supino-inclinado-na-polia-polia-cabo|Ponha o banco inclinado entre as polias baixas.|Empurre as alças para cima e para dentro e desça.|As costas não saem do banco.
supino-inclinado-com-elastico-elastico-miniband|Prenda o elástico atrás de você, embaixo, e fique em pé.|Empurre as pontas para a frente e para cima e volte.|Um pé à frente ajuda no equilíbrio.
supino-unilateral-com-elastico-elastico-miniband|Prenda o elástico atrás de você e segure a ponta com uma mão.|Empurre para a frente sem girar o tronco e volte.|Confira o ponto onde o elástico está preso.
crucifixo-unilateral-halteres|Deite no banco com um halter em uma das mãos, acima do peito.|Abra o braço com o cotovelo um pouco dobrado e feche.|Segure o banco com a outra mão.
crucifixo-na-bola-suica-bola-suica|Apoie as costas na bola, com um halter em cada mão no alto.|Abra os braços e feche como em um abraço.|Mantenha o quadril alto.
crossover-ajoelhado-polia-cabo|Ajoelhe entre as polias altas, com uma alça em cada mão.|Junte as mãos na frente do quadril e volte.|O tronco não se inclina para ajudar.
crossover-com-maos-cruzadas-polia-cabo|Fique entre as polias, com um pé à frente.|Junte as mãos e passe uma por cima da outra; alterne.|Use menos carga do que no crossover comum.
pullover-na-bola-suica-bola-suica|Apoie o alto das costas na bola e segure um halter acima do peito.|Leve o halter para trás da cabeça e volte.|O quadril fica alto.
pullover-com-elastico-elastico-miniband|Deite no chão com o elástico preso atrás da cabeça.|Puxe os braços quase esticados até as coxas e volte.|A lombar fica no chão.
pullover-com-kettlebell-kettlebell|Deite no chão e segure o kettlebell acima do peito.|Leve o peso até perto do chão, atrás da cabeça, e volte.|Vá devagar: o peso passa por cima do rosto.
supino-vertical-na-maquina-maquina|Sente com as alças em pé, na linha do peito.|Empurre à frente e volte devagar.|Os ombros ficam no encosto.
flexao-com-peso-nas-costas-anilha|Fique em flexão e peça para alguém pôr a anilha no alto das costas.|Desça o peito até perto do chão e empurre.|O quadril não pode cair.
flexao-com-elastico-elastico-miniband|Passe o elástico pelas costas e prenda as pontas embaixo das mãos.|Desça o peito e empurre contra o elástico.|Prenda bem as pontas com a palma.
remada-curvada-na-polia-polia-cabo|Incline o tronco de frente para a polia baixa, com a barra nas mãos.|Puxe até a barriga e volte devagar.|As costas ficam retas.
remada-curvada-pegada-aberta-barra|Incline o tronco e segure a barra bem além dos ombros.|Puxe até o meio do peito e desça devagar.|Use menos carga do que na pegada comum.
remada-yates-barra|Incline só um pouco o tronco, com as palmas para a frente.|Puxe a barra até a barriga e desça devagar.|O tronco não balança.
remada-curvada-com-barra-ez-barra-ez|Incline o tronco e segure a barra EZ nas partes inclinadas.|Puxe até a barriga e desça devagar.|Os cotovelos passam perto do corpo.
remada-com-barra-hexagonal-barra-hexagonal|Fique dentro da barra, com o tronco inclinado e as costas retas.|Puxe as alças até o quadril e desça.|A pegada neutra poupa os punhos.
remada-unilateral-no-landmine-landmine|Fique ao lado da barra, com o tronco inclinado e um joelho dobrado.|Puxe a ponta até a cintura e desça devagar.|Segure bem no fim da barra.
remada-unilateral-no-smith-smith|Fique de lado para a barra, com o tronco inclinado, e segure no meio dela.|Puxe até a cintura e desça.|Apoie a outra mão na coluna do aparelho.
remada-seal-com-barra-barra|Deite de barriga para baixo em um banco alto, com a barra embaixo.|Puxe até a barra tocar o banco e desça.|O peito não sai do banco.
remada-alternada-halteres|Incline o tronco com as costas retas e um halter em cada mão.|Puxe um halter enquanto o outro espera e troque.|O tronco fica parado.
remada-em-pe-na-polia-alta-polia-cabo|Em pé, segure a alça da polia na altura do rosto e dê um passo atrás.|Puxe até o peito, com os cotovelos para trás, e volte.|Os joelhos ficam um pouco dobrados.
remada-baixa-unilateral-sentado-polia-cabo|Sente na polia baixa com a alça em uma das mãos.|Puxe até a cintura e volte deixando o ombro ir à frente.|O tronco não gira.
remada-baixa-com-corda-polia-cabo|Sente na polia baixa e segure a corda.|Puxe até a barriga abrindo a corda no fim e volte.|As costas ficam retas.
remada-ajoelhado-na-polia-polia-cabo|Fique com um joelho no chão, de frente para a polia.|Puxe a alça até as costelas e volte devagar.|Aperte o glúteo da perna de trás.
remada-sentado-com-elastico-elastico-miniband|Sente em uma cadeira firme, com o elástico preso à frente.|Puxe os cotovelos para trás e volte devagar.|O peito fica aberto.
remada-unilateral-com-elastico-elastico-miniband|Prenda o elástico à frente, na altura do peito, e segure com uma mão.|Puxe até a cintura e volte.|O quadril fica parado.
remada-com-pausa-halteres|Incline o tronco com um halter em cada mão.|Puxe, segure 2 segundos em cima e desça.|Use menos carga do que na remada comum.
puxada-com-barra-reta-fechada-polia-cabo|Prenda as coxas e segure a barra com as mãos juntas, palmas para a frente.|Puxe até o alto do peito e volte.|Os cotovelos descem à frente do corpo.
puxada-com-barra-romana-polia-cabo|Prenda as coxas e segure a barra de alças neutras abertas.|Puxe até o alto do peito e volte devagar.|Pare antes de os ombros subirem demais.
puxada-com-corda-polia-cabo|Sente ou ajoelhe embaixo da polia alta e segure a corda.|Puxe até o peito abrindo a corda e volte.|O punho fica firme.
puxada-unilateral-supinada-polia-cabo|Sente embaixo da polia com a palma virada para você.|Puxe o cotovelo até o lado do corpo e volte.|O tronco não inclina.
pulldown-unilateral-braco-estendido-polia-cabo|Em pé, segure a alça da polia alta com uma mão e o braço quase esticado.|Leve a mão até a coxa e volte devagar.|O cotovelo não dobra.
pulldown-estendido-com-elastico-elastico-miniband|Prenda o elástico no alto e segure com os braços esticados.|Leve as mãos até as coxas e volte.|Mexa só os ombros.
levantamento-terra-snatch-grip-barra|Segure a barra com as mãos bem abertas, com as costas retas.|Empurre o chão até ficar em pé e desça.|Use bem menos carga do que no terra comum.
levantamento-terra-com-pausa-barra|Barra sobre o meio dos pés e costas retas.|Tire a barra do chão, pare 2 segundos abaixo do joelho e suba.|Se as costas curvarem na pausa, baixe a carga.
levantamento-terra-sumo-com-halteres-halteres|Pés bem afastados, com os halteres no chão entre eles.|Empurre o chão até ficar em pé e desça.|Os joelhos seguem a direção dos pés.
levantamento-terra-sumo-com-kettlebell-kettlebell|Pés bem afastados, com o kettlebell entre eles.|Segure com as duas mãos, fique em pé e desça.|As costas ficam retas.
levantamento-terra-unilateral-kettlebell|Fique em um pé só, com o kettlebell na mão contrária.|Leve o quadril para trás até o peso chegar perto do chão e suba.|Toque o outro pé no chão se balançar.
levantamento-terra-mala-kettlebell|Ponha o kettlebell ao lado de um pé e segure com uma mão.|Fique em pé sem inclinar para o lado e desça.|Os ombros ficam na mesma altura.
levantamento-terra-com-elastico-elastico-miniband|Pise no elástico e segure as pontas com os braços esticados.|Leve o quadril para trás e volte a ficar em pé.|Pise bem no meio do elástico.
levantamento-terra-com-medicine-ball-medicine-ball|Bola entre os pés, quadril para trás e costas retas.|Pegue a bola, fique em pé e desça.|É ótimo para aprender o movimento.
levantamento-terra-landmine-landmine|Fique de frente para a ponta da barra, com ela entre os pés.|Segure com as duas mãos, fique em pé e desça.|O peso fica perto do corpo.
terra-romeno-landmine-a-uma-perna-landmine|Fique em um pé só, com a ponta da barra na mão contrária.|Leve o quadril para trás e volte.|A barra ajuda no equilíbrio.
rack-pull-no-smith-smith|Ajuste a barra na altura dos joelhos e segure com as costas retas.|Estenda o quadril até ficar em pé e volte.|Não jogue o tronco para trás no fim.
bom-dia-com-elastico-elastico-miniband|Pise no elástico e passe a outra ponta atrás do pescoço, sobre os ombros.|Leve o quadril para trás e volte.|As costas ficam retas.
bom-dia-no-smith-smith|Apoie a barra na parte alta das costas, com os joelhos um pouco dobrados.|Leve o quadril para trás e volte.|Deixe as travas acima do ponto mais baixo.
bom-dia-com-halter-halteres|Abrace um halter junto ao peito, com os joelhos um pouco dobrados.|Incline o tronco levando o quadril para trás e volte.|O halter não se afasta do peito.
hiperextensao-com-peso-anilha|Prenda os pés no banco romano e abrace a anilha no peito.|Desça o tronco com as costas retas e suba.|Pare quando o corpo ficar reto.
hiperextensao-a-uma-perna-maquina|Fique no banco romano com só um pé preso.|Desça o tronco e suba com a força dessa perna.|O quadril não gira.
desenvolvimento-sentado-pegada-neutra-halteres|Sente com os halteres nos ombros e as palmas viradas uma para a outra.|Empurre para cima e desça devagar.|As costas ficam no encosto.
desenvolvimento-alternado-halteres|Em pé, com os halteres na altura dos ombros.|Empurre um braço, desça e empurre o outro.|O corpo não inclina para o lado.
desenvolvimento-ajoelhado-halteres|Fique com um joelho no chão e um halter no ombro.|Empurre para cima e desça devagar.|Aperte o glúteo da perna de trás.
desenvolvimento-com-duplo-kettlebell-kettlebell|Segure dois kettlebells na frente dos ombros.|Empurre os dois para cima e desça com controle.|Os punhos ficam retos.
desenvolvimento-kettlebell-invertido-kettlebell|Segure o kettlebell de cabeça para baixo, na altura do ombro.|Empurre para cima sem deixar o peso tombar e desça.|Use um peso bem leve e olhe para ele.
desenvolvimento-unilateral-com-halter-halteres|Em pé, segure um halter na altura do ombro.|Empurre para cima e desça devagar; depois troque.|A barriga fica firme.
desenvolvimento-com-barra-hexagonal-barra-hexagonal|Sente ou fique em pé dentro da barra, com as alças nos ombros.|Empurre para cima e desça com controle.|A barra balança: comece vazia.
desenvolvimento-smith-sentado-pela-frente-smith|Ponha o banco reto embaixo da barra, que desce rente ao rosto.|Empurre até quase esticar os braços e desça até o queixo.|Os pés ficam firmes no chão.
desenvolvimento-landmine-ajoelhado-landmine|Ajoelhe com uma perna à frente e a ponta da barra no ombro.|Empurre para a frente e para cima e volte.|O tronco fica reto.
desenvolvimento-landmine-com-duas-maos-landmine|Em pé, segure a ponta da barra com as duas mãos no peito.|Empurre para cima até esticar os braços e volte.|Incline o corpo de leve para a barra.
desenvolvimento-scott-halteres|Em pé, com os cotovelos à frente e os halteres perto do rosto.|Abra os cotovelos enquanto empurra para cima e volte.|Use carga leve.
elevacao-lateral-unilateral-halteres|Em pé, segure um halter em uma das mãos.|Suba o braço até a altura do ombro e desça.|A outra mão pode ficar na cintura.
elevacao-lateral-com-kettlebell-kettlebell|Em pé, com um kettlebell leve em cada mão.|Suba os braços pelos lados até os ombros e desça.|O punho não dobra.
elevacao-lateral-com-anilha-anilha|Em pé, segure uma anilha pequena em cada mão.|Suba os braços até a altura dos ombros e desça.|Segure firme pela borda.
elevacao-lateral-com-pausa-halteres|Em pé, com um halter leve em cada mão.|Suba até os ombros, segure 2 segundos e desça.|Os ombros não sobem para as orelhas.
elevacao-lateral-21-halteres|Em pé, com um halter leve em cada mão.|Faça 7 subidas pela metade de baixo, 7 pela de cima e 7 completas.|Escolha metade da carga de sempre.
elevacao-lateral-por-tras-na-polia-polia-cabo|De lado para a polia baixa, com o cabo passando por trás do corpo.|Suba o braço até o ombro e desça devagar.|O tronco fica parado.
elevacao-lateral-cruzada-na-polia-polia-cabo|Fique entre as polias baixas e segure o cabo contrário com cada mão.|Suba os dois braços até os ombros e desça.|Comece com a menor carga.
elevacao-frontal-alternada-halteres|Em pé, com um halter em cada mão na frente das coxas.|Suba um braço até o ombro, desça e suba o outro.|O corpo não balança.
elevacao-frontal-inclinado-halteres|Deite de costas no banco inclinado, com os halteres ao lado.|Suba os braços à frente até a altura dos ombros e desça.|Use pouca carga.
elevacao-frontal-com-elastico-elastico-miniband|Pise no elástico e segure as pontas na frente das coxas.|Suba os braços à frente até os ombros e desça.|A barriga fica firme.
elevacao-frontal-com-barra-ez-barra-ez|Em pé, segure a barra EZ na frente das coxas.|Suba até a altura dos ombros e desça devagar.|Não jogue o corpo para trás.
elevacao-frontal-com-kettlebell-kettlebell|Em pé, segure o kettlebell com as duas mãos.|Suba até a altura dos ombros e desça.|Os braços ficam quase esticados.
volante-com-anilha-anilha|Segure a anilha à frente, na altura dos ombros, como um volante.|Gire para um lado e para o outro.|Os ombros ficam baixos.
crucifixo-invertido-apoiado-halteres|Deite de barriga para baixo no banco inclinado, com um halter em cada mão.|Abra os braços até a altura dos ombros e desça.|O peito fica no banco.
crucifixo-invertido-unilateral-na-polia-polia-cabo|De lado para a polia, segure o cabo com a mão mais longe dela.|Abra o braço para o lado e volte devagar.|O tronco não gira.
crucifixo-invertido-deitado-de-lado-halteres|Deite de lado, com um halter leve na mão de cima.|Suba o braço até apontar para o teto e desça.|O cotovelo fica quase esticado.
face-pull-com-elastico-elastico-miniband|Prenda o elástico na altura do rosto e segure as pontas.|Puxe na direção da testa abrindo os cotovelos e volte.|Os ombros ficam longe das orelhas.
face-pull-ajoelhado-polia-cabo|Ajoelhe de frente para a polia alta e segure a corda.|Puxe na direção do rosto e volte devagar.|O tronco fica reto.
remada-alta-com-kettlebell-kettlebell|Em pé, segure o kettlebell com as duas mãos.|Suba perto do corpo até o peito e desça.|Os cotovelos não passam dos ombros.
remada-alta-com-elastico-elastico-miniband|Pise no elástico e segure as pontas na frente das coxas.|Puxe até o peito, com os cotovelos à frente das mãos.|Pare no peito para poupar os ombros.
remada-alta-no-smith-smith|Em pé, segure a barra na frente das coxas.|Suba até o peito e desça devagar.|As mãos ficam na largura dos ombros.
elevacao-em-y-com-halteres-halteres|Em pé, com halteres bem leves e os polegares para cima.|Suba os braços em diagonal, formando um Y, e desça.|Comece com 1 ou 2 kg.
elevacao-em-y-na-polia-polia-cabo|De frente para as polias baixas, segure os cabos cruzados.|Suba os braços formando um Y e desça.|O movimento é lento.
encolhimento-por-tras-barra|Em pé, segure a barra atrás das coxas.|Suba os ombros e desça devagar.|O pescoço fica solto.
encolhimento-com-kettlebell-kettlebell|Em pé, com um kettlebell em cada mão.|Suba os ombros na direção das orelhas e desça.|Os braços ficam esticados.
encolhimento-com-elastico-elastico-miniband|Pise no elástico e segure as pontas ao lado do corpo.|Suba os ombros e desça devagar.|Encurte o elástico para dificultar.
encolhimento-unilateral-halteres|Em pé, segure um halter em uma das mãos.|Suba só esse ombro e desça; depois troque.|O corpo não inclina.
encolhimento-acima-da-cabeca-barra|Segure a barra acima da cabeça, com os braços esticados.|Empurre os ombros para cima e solte de leve.|O movimento é bem pequeno.
rosca-direta-com-halteres-halteres|Em pé, com um halter em cada mão e as palmas para a frente.|Suba os dois juntos até o peito e desça devagar.|Os cotovelos não vão à frente.
rosca-direta-pegada-aberta-barra|Em pé, segure a barra um pouco além dos ombros.|Dobre os cotovelos até o peito e desça.|Os cotovelos ficam junto às costelas.
rosca-direta-pegada-fechada-barra|Em pé, segure a barra com as mãos na largura do quadril.|Dobre os cotovelos até o peito e desça.|Os punhos ficam retos.
rosca-direta-no-smith-smith|Em pé, segure a barra do Smith com as palmas para a frente.|Suba dobrando os cotovelos e desça devagar.|Dê meio passo para trás para a barra subir livre.
rosca-com-anilha-anilha|Em pé, segure a anilha pelos lados com as duas mãos.|Dobre os cotovelos até o peito e desça.|Aperte bem a anilha.
rosca-com-pausa-halteres|Em pé, com um halter em cada mão.|Suba, pare 2 segundos na metade da descida e termine.|Use menos carga do que na rosca comum.
rosca-negativa-barra|Em pé, suba a barra com um pequeno impulso.|Desça em 4 segundos, controlando o peso.|Poucas repetições já cansam bastante.
rosca-sentado-halteres|Sente com as costas retas e um halter em cada mão.|Dobre os cotovelos e desça devagar.|O encosto impede de balançar.
rosca-martelo-com-barra-neutra-barra|Em pé, segure a barra de alças neutras.|Dobre os cotovelos até o peito e desça.|Boa opção para quem sente os punhos.
rosca-martelo-inclinada-halteres|Sente no banco inclinado, com as palmas viradas para o corpo.|Dobre os cotovelos e desça devagar.|Os braços ficam para trás do tronco.
rosca-martelo-com-kettlebell-kettlebell|Em pé, segure o kettlebell pelos lados da alça.|Dobre os cotovelos até o peito e desça.|O corpo não balança.
rosca-martelo-com-elastico-elastico-miniband|Pise no elástico e segure as pontas com as palmas para dentro.|Dobre os cotovelos e desça devagar.|Os cotovelos ficam parados.
rosca-scott-com-barra-barra|Apoie os braços no banco Scott e segure a barra reta.|Suba até o antebraço ficar quase em pé e desça.|Não estique o cotovelo de uma vez.
rosca-scott-na-polia-polia-cabo|Ponha o banco Scott de frente para a polia baixa.|Dobre os cotovelos e desça devagar.|Os braços não saem do apoio.
rosca-spider-com-halteres-halteres|Deite de barriga para baixo no banco inclinado, com os braços soltos.|Dobre os cotovelos e desça devagar.|Os braços ficam na vertical.
rosca-concentrada-na-polia-polia-cabo|Sente de frente para a polia baixa, com o cotovelo na coxa.|Dobre o cotovelo e desça devagar.|O ombro não ajuda.
rosca-com-corda-na-polia-alta-ajoelhado-polia-cabo|Ajoelhe de frente para a polia alta e segure a barra.|Dobre os cotovelos trazendo a barra à testa e volte.|Os cotovelos ficam altos.
rosca-com-toalha-peso-corporal|Passe uma toalha por baixo do pé e segure as pontas.|Puxe para cima enquanto o pé faz força para baixo.|Controle a força com o pé.
rosca-isometrica-na-parede-halteres|Encoste as costas na parede, com os cotovelos dobrados a 90 graus.|Segure os halteres nessa posição, respirando.|Os cotovelos ficam na linha do corpo.
triceps-pulley-barra-v-polia-cabo|Em pé, segure a barra em V da polia alta.|Empurre para baixo até esticar os braços e volte.|Os cotovelos ficam ao lado do corpo.
triceps-corda-unilateral-polia-cabo|Em pé, segure uma ponta da corda com a palma para dentro.|Empurre até esticar o braço e volte devagar.|O ombro fica parado.
triceps-frances-sentado-com-dois-halteres-halteres|Sente com um halter em cada mão, atrás da cabeça.|Estique os cotovelos para cima e desça devagar.|Os cotovelos apontam para a frente.
triceps-frances-na-polia-baixa-polia-cabo|De costas para a polia baixa, segure a corda atrás da cabeça.|Estique os braços para cima e volte.|A barriga fica firme.
triceps-frances-com-elastico-elastico-miniband|Pise no elástico e segure a outra ponta atrás da cabeça.|Estique os cotovelos para cima e desça.|Confira se o elástico está bem preso no pé.
triceps-frances-com-kettlebell-kettlebell|Segure o kettlebell pelos lados da alça, atrás da cabeça.|Estique os cotovelos para cima e desça devagar.|Não arqueie as costas.
triceps-testa-inclinado-barra-ez|Deite no banco inclinado, com a barra EZ no alto.|Dobre os cotovelos levando a barra atrás da cabeça e estique.|Os cotovelos não abrem.
triceps-testa-declinado-barra-ez|Prenda as pernas no banco declinado, com a barra EZ no alto.|Dobre os cotovelos até perto da testa e estique.|Peça ajuda para pegar a barra.
triceps-testa-no-chao-halteres|Deite no chão com os halteres acima do peito.|Dobre os cotovelos até os halteres tocarem o chão e estique.|O chão marca o fim da descida.
triceps-testa-com-kettlebell-kettlebell|Deite e segure o kettlebell pelos lados da alça, no alto.|Dobre os cotovelos levando o peso atrás da cabeça e estique.|Vá devagar sobre o rosto.
triceps-coice-com-os-dois-bracos-halteres|Incline o tronco, com os cotovelos dobrados junto ao corpo.|Estique os dois braços para trás e volte.|Os cotovelos ficam altos.
triceps-coice-com-elastico-elastico-miniband|Pise no elástico, incline o tronco e dobre os cotovelos.|Estique os braços para trás e volte.|O braço fica junto ao corpo.
triceps-coice-com-kettlebell-kettlebell|Apoie uma mão no banco e segure um kettlebell leve.|Estique o cotovelo para trás e volte.|O peso não balança.
supino-fechado-com-halteres-halteres|Deite no banco com os halteres juntos e as palmas para dentro.|Desça com os cotovelos rentes ao corpo e empurre.|Os punhos ficam retos.
supino-fechado-com-elastico-elastico-miniband|Deite com o elástico passando pelas costas, uma ponta em cada mão.|Empurre com as mãos juntas e volte.|Os cotovelos ficam fechados.
mergulho-entre-bancos-com-peso-anilha|Mãos em um banco, pés em outro e a anilha nas coxas.|Desça dobrando os cotovelos e suba.|Peça ajuda para pôr e tirar a anilha.
mergulho-com-peso-barra-fixa-paralelas|Prenda o cinto com a anilha e segure nas barras.|Desça com controle e empurre.|Domine antes 10 mergulhos sem peso.
barra-fixa-com-peso-barra-fixa-paralelas|Prenda o cinto com a anilha e segure a barra.|Puxe até o queixo passar e desça devagar.|Domine antes 8 barras sem peso.
rosca-punho-por-tras-barra|Em pé, segure a barra atrás do corpo.|Dobre os punhos para cima e desça.|Só as mãos se mexem.
rosca-punho-com-elastico-elastico-miniband|Sente, pise no elástico e apoie o antebraço na coxa.|Dobre o punho para cima e desça devagar.|O antebraço não levanta.
rosca-punho-inversa-com-halteres-halteres|Sente com o antebraço na coxa e a palma para baixo.|Suba o dorso da mão e desça devagar.|Use um halter bem leve.
rosca-punho-inversa-na-polia-polia-cabo|De frente para a polia baixa, apoie os antebraços com as palmas para baixo.|Suba o dorso das mãos e desça.|O movimento é curto.
rosca-inversa-com-halteres-halteres|Em pé, com um halter em cada mão e as palmas para baixo.|Dobre os cotovelos e desça devagar.|Os punhos não dobram.
rosca-inversa-com-elastico-elastico-miniband|Pise no elástico e segure as pontas com as palmas para baixo.|Dobre os cotovelos e desça.|Os punhos ficam retos.
extensao-dos-dedos-com-elastico-elastico-miniband|Ponha um elástico em volta dos cinco dedos.|Abra a mão contra o elástico e feche devagar.|Equilibra a força de quem treina muita pegada.
suspensao-com-toalha-barra-fixa-paralelas|Passe uma toalha na barra e segure uma ponta em cada mão.|Tire os pés do chão e segure.|Confira se a toalha é forte.
segurar-barra-pesada-barra|Tire a barra do suporte na altura das coxas.|Segure com os braços esticados pelo tempo combinado.|Devolva ao suporte antes de a mão abrir.
agachamento-livre-barra-baixa-barra|Apoie a barra um pouco abaixo dos ombros, atrás.|Leve o quadril para trás, desça e suba.|O tronco inclina mais do que no agachamento comum.
agachamento-1-e-meio-barra|Barra nas costas, pés na largura dos ombros.|Desça tudo, suba metade, desça de novo e suba completo.|Isso conta como uma repetição.
agachamento-lento-barra|Barra nas costas, com as travas do suporte ajustadas.|Desça em 4 segundos e suba normal.|Reduza bem a carga.
agachamento-frontal-com-halteres-halteres|Apoie os halteres na frente dos ombros.|Agache com o peito aberto e suba.|Os cotovelos ficam altos.
agachamento-frontal-no-smith-smith|Apoie a barra na frente dos ombros, com os braços cruzados.|Solte a barra, agache e suba.|Confira as travas antes.
agachamento-sumo-com-barra-barra|Barra nas costas e pés bem afastados, com as pontas para fora.|Desça com o tronco reto e suba.|Os joelhos seguem os pés.
agachamento-sumo-no-smith-smith|Barra nas costas e pés bem afastados.|Solte a barra, desça e suba apertando os glúteos.|Não deixe os joelhos caírem para dentro.
agachamento-sumo-na-polia-polia-cabo|De frente para a polia baixa, segure a alça entre as pernas afastadas.|Agache e suba apertando os glúteos.|O tronco fica reto.
agachamento-sumo-no-step-kettlebell|Fique com um pé em cada step, com o kettlebell entre eles.|Desça até o peso passar da linha dos pés e suba.|Os apoios precisam ser iguais e firmes.
agachamento-com-halteres-ao-lado-halteres|Em pé, com um halter em cada mão ao lado do corpo.|Agache com as costas retas e suba.|Os calcanhares ficam no chão.
agachamento-com-barra-hexagonal-barra-hexagonal|Fique no centro da barra e segure as alças.|Desça dobrando mais os joelhos e suba com o tronco reto.|Os braços só seguram.
agachamento-goblet-com-pausa-kettlebell|Segure o kettlebell junto ao peito.|Agache, pare 3 segundos embaixo e suba.|Use os cotovelos para abrir os joelhos.
agachamento-com-miniband-elastico-miniband|Coloque a miniband acima dos joelhos.|Agache empurrando os joelhos para fora e suba.|O elástico fica sempre esticado.
agachamento-na-bola-bola-suica|Ponha a bola entre as costas e a parede.|Agache rolando a bola e suba.|Os pés ficam um pouco à frente.
agachamento-a-uma-perna-no-smith-smith|Barra nas costas e uma perna à frente, no ar.|Desça com a outra perna e suba.|Comece só com a barra.
agachamento-bulgaro-com-barra-barra|Barra nas costas e o peito de um pé no banco atrás.|Desça reto e suba com a força da perna da frente.|Tenha espaço livre para largar o pé atrás.
agachamento-bulgaro-com-kettlebell-kettlebell|Segure o kettlebell no peito e apoie um pé no banco atrás.|Desça e suba com a perna da frente.|O tronco fica firme.
agachamento-bulgaro-no-trx-trx-suspensao|Coloque um pé na alça, atrás de você.|Desça dobrando a perna da frente e suba.|Fique perto de um apoio.
agachamento-bulgaro-para-gluteo-halteres|Pé de trás no banco e o da frente mais longe.|Desça inclinando um pouco o tronco e suba.|Empurre com o calcanhar da frente.
agachamento-cossaco-com-peso-kettlebell|Pés bem afastados e o kettlebell no peito.|Desça para um lado, com a outra perna esticada, e troque.|Use um peso leve no começo.
agachamento-jefferson-barra|Fique com uma perna de cada lado da barra, no chão.|Segure à frente e atrás do corpo, fique em pé e desça.|Troque o lado das mãos a cada série.
agachamento-hack-com-barra-barra|Barra no chão, atrás das pernas, com os braços esticados.|Fique em pé empurrando o chão e desça.|A barra sobe perto das pernas.
agachamento-em-v-na-maquina-maquina|Apoie os ombros e as costas na máquina, com os pés à frente.|Solte a trava, desça e empurre.|Os joelhos não travam em cima.
leg-press-com-pes-juntos-maquina|Apoie os pés próximos, no meio da plataforma.|Desça devagar e empurre.|Os joelhos seguem a linha dos pés.
leg-press-com-pes-baixos-maquina|Apoie os pés na parte de baixo da plataforma.|Desça só até onde o calcanhar não subir e empurre.|Se o joelho incomodar, suba os pés.
afundo-com-kettlebell-kettlebell|Segure o kettlebell no peito, em pé.|Dê um passo à frente, desça e volte.|O tronco fica reto.
afundo-reverso-com-barra-barra|Barra na parte alta das costas.|Dê um passo para trás, desça e volte.|Dê passos firmes, sem pressa.
afundo-reverso-no-smith-smith|Barra nas costas e os pés juntos embaixo dela.|Leve um pé para trás, desça e volte.|Mantenha a barra alinhada ao pé da frente.
afundo-reverso-com-deficit-halteres|Suba em um step baixo, com um halter em cada mão.|Dê um passo para trás até o chão, desça e volte.|O step precisa estar firme.
afundo-parado-com-kettlebell-kettlebell|Um pé à frente e outro atrás, com o peso no peito.|Desça e suba sem tirar os pés do lugar.|O joelho de trás desce reto.
afundo-parado-com-barra-barra|Barra nas costas, um pé à frente e outro atrás.|Desça reto e suba.|Afaste os pés para os lados, como em um trilho.
afundo-lateral-com-kettlebell-kettlebell|Em pé, segure o kettlebell no peito.|Dê um passo largo para o lado, desça e volte.|A outra perna fica esticada.
afundo-lateral-no-deslizante-peso-corporal|Ponha um pé em um pano ou deslizante.|Deslize esse pé para o lado enquanto dobra a outra perna; volte.|Use um piso liso e um apoio por perto.
afundo-com-rotacao-medicine-ball|Em pé, com a bola à frente do peito.|Dê um passo, desça e gire o tronco para o lado da perna da frente.|O joelho não gira junto.
passada-com-barra-barra|Barra nas costas e espaço livre à frente.|Dê passos longos, descendo a cada um.|Pare antes de perder o equilíbrio.
passada-com-kettlebell-no-alto-kettlebell|Segure um kettlebell acima da cabeça, com o braço esticado.|Caminhe em afundo e troque de braço na volta.|Olhe para a frente.
passada-para-tras-peso-corporal|Em pé, com espaço livre atrás.|Ande para trás em afundo, um passo por vez.|Olhe o caminho antes.
subida-no-banco-com-barra-barra|Barra nas costas, de frente para um banco firme e baixo.|Apoie o pé inteiro, suba e desça devagar.|Comece com a barra vazia.
subida-no-banco-com-kettlebell-kettlebell|Segure o kettlebell no peito, de frente para o banco.|Suba com uma perna e desça devagar.|O pé fica inteiro no banco.
subida-lateral-no-banco-halteres|Fique de lado para o banco, com um halter em cada mão.|Suba com a perna de perto e desça devagar.|O joelho não cai para dentro.
subida-cruzada-no-banco-halteres|Fique de lado para um banco baixo.|Suba cruzando a perna de fora à frente e desça.|Vá sem pressa para não torcer o joelho.
extensora-com-elastico-em-pe-elastico-miniband|Prenda o elástico atrás do joelho e à frente do corpo.|Estique o joelho contra o elástico e volte.|O calcanhar fica no chão.
cadeira-extensora-isometrica-maquina|Ajuste o rolo no tornozelo e estique os joelhos.|Segure com as pernas quase esticadas, respirando.|Desça devagar no fim.
cadeira-extensora-21-maquina|Ajuste a cadeira para o joelho ficar na linha do eixo.|Faça 7 pela metade de baixo, 7 pela de cima e 7 completas.|Use metade da carga de sempre.
cadeira-extensora-com-pes-para-fora-maquina|Vire um pouco as pontas dos pés para fora.|Estique os joelhos e desça devagar.|O giro vem do quadril.
mesa-flexora-unilateral-maquina|Deite na mesa flexora com o rolo em uma só perna.|Dobre o joelho e desça devagar; depois troque.|O quadril não sobe.
cadeira-flexora-unilateral-maquina|Sente na cadeira flexora e use uma perna por vez.|Dobre o joelho e volte devagar.|Faça a mesma carga dos dois lados.
mesa-flexora-com-pausa-maquina|Deite na mesa flexora, com o rolo perto do calcanhar.|Dobre os joelhos, segure 2 segundos e desça.|Desça em 3 segundos.
flexora-no-deslizante-peso-corporal|Deite com os calcanhares em um pano, sobre piso liso, e o quadril alto.|Deslize os pés para longe e volte.|O quadril não toca o chão.
flexora-a-uma-perna-na-bola-bola-suica|Deite com um calcanhar na bola e o quadril alto.|Puxe a bola dobrando o joelho e volte.|Os braços no chão ajudam.
nordica-assistida-com-elastico-elastico-miniband|Prenda o elástico atrás de você, passando pelo peito, e ajoelhe.|Desça reto com a ajuda do elástico e volte.|Mãos prontas à frente do corpo.
glute-ham-raise-maquina|Prenda os pés no GHD, com os joelhos no apoio.|Desça o corpo reto e suba dobrando os joelhos.|Use as mãos para ajudar no começo.
elevacao-pelvica-com-elastico-elastico-miniband|Deite com o elástico sobre o quadril, preso dos dois lados.|Suba o quadril contra o elástico e desça.|Aperte os glúteos em cima.
elevacao-pelvica-com-kettlebell-kettlebell|Apoie as costas no banco e o kettlebell no quadril.|Suba o quadril e desça devagar.|Segure o peso com as mãos.
elevacao-pelvica-com-pausa-barra|Costas no banco e barra no quadril, com proteção.|Suba, segure 3 segundos e desça.|As costelas ficam baixas.
elevacao-pelvica-aberta-halteres|Costas no banco, pés afastados e pontas para fora.|Suba o quadril abrindo os joelhos e desça.|O halter fica firme no quadril.
elevacao-pelvica-na-extensora-maquina|Use o rolo da cadeira extensora sobre o quadril, com as costas em um banco.|Suba o quadril e desça devagar.|Peça a um professor para ajustar o aparelho.
ponte-com-barra-no-chao-barra|Deite no chão com a barra no quadril, com proteção.|Suba o quadril e desça devagar.|Os pés ficam perto do corpo.
ponte-com-kettlebell-kettlebell|Deite no chão com o kettlebell no quadril.|Suba apertando os glúteos e desça.|O queixo fica recolhido.
ponte-com-abducao-elastico-miniband|Deite com a miniband acima dos joelhos e o quadril alto.|Abra e feche os joelhos sem baixar o quadril.|Os pés não saem do lugar.
ponte-com-calcanhares-longe-peso-corporal|Deite com os pés mais longe do corpo, apoiados nos calcanhares.|Suba o quadril e desça devagar.|Trabalha mais atrás da coxa.
frog-pump-com-peso-halteres|Deite, junte as solas dos pés e apoie o halter no quadril.|Suba apertando os glúteos e desça.|O movimento é curto.
coice-no-smith-smith|Fique em quatro apoios embaixo da barra, com um pé nela.|Empurre a barra para cima e desça devagar.|Confira as travas.
coice-na-polia-com-joelho-dobrado-polia-cabo|Prenda a tornozeleira e fique em quatro apoios, de frente para a polia baixa.|Empurre o pé para trás e volte.|O quadril não gira.
coice-em-pe-com-elastico-elastico-miniband|Coloque o elástico nos tornozelos e segure em um apoio.|Leve uma perna para trás e volte devagar.|O tronco não inclina.
coice-diagonal-na-polia-polia-cabo|Prenda a tornozeleira e fique um pouco de lado para a polia.|Leve a perna para trás e para fora e volte.|A ponta do pé olha para fora.
pull-through-com-elastico-elastico-miniband|Prenda o elástico embaixo, atrás de você, e segure entre as pernas.|Leve o quadril para trás e volte à frente.|Os braços só seguram.
cadeira-abdutora-com-tronco-inclinado-maquina|Sente na abdutora com o tronco inclinado à frente.|Abra as pernas e volte devagar.|Segure nas alças para ficar firme.
abducao-deitado-com-miniband-elastico-miniband|Deite de lado, com a miniband acima dos joelhos.|Suba a perna de cima e desça devagar.|O quadril não vira para trás.
fire-hydrant-com-miniband-elastico-miniband|Fique em quatro apoios, com a miniband acima dos joelhos.|Abra um joelho para o lado e volte.|As costas ficam paradas.
caminhada-para-frente-com-miniband-elastico-miniband|Miniband nos tornozelos e joelhos um pouco dobrados.|Dê passos à frente mantendo os pés afastados.|O elástico não pode afrouxar.
elevacao-de-quadril-em-pe-hip-hike-banco|Fique em um degrau, com um pé para fora.|Baixe o quadril desse lado e suba.|O joelho de apoio fica esticado.
aducao-deitado-com-peso-anilha|Deite de lado, com a perna de baixo esticada e uma anilha leve nela.|Suba a perna de baixo e desça.|Segure a anilha com a mão.
aducao-em-pe-com-miniband-elastico-miniband|Prenda a miniband em um apoio e em um tornozelo.|Leve a perna para dentro e volte.|Segure em algo firme.
prancha-de-copenhague-com-joelho-banco|De lado, apoie o joelho de cima no banco e o antebraço no chão.|Suba o quadril e segure.|É a versão mais fácil da Copenhague.
panturrilha-em-pe-com-halteres-halteres|Em pé, com um halter em cada mão.|Suba nas pontas dos pés e desça devagar.|Use um step para descer mais.
panturrilha-em-pe-a-uma-perna-na-maquina-maquina|Fique na máquina em pé, com só um pé na plataforma.|Suba na ponta do pé e desça até alongar.|Use metade da carga.
panturrilha-no-hack-a-uma-perna-maquina|Fique no hack com a ponta de um pé na plataforma.|Suba e desça devagar.|O joelho fica quase esticado.
panturrilha-com-elastico-elastico-miniband|Sente com a perna esticada e o elástico na sola do pé.|Empurre a ponta do pé para a frente e volte.|Segure firme as pontas.
panturrilha-no-smith-sentado-smith|Sente com a barra sobre as coxas, protegida, e os pés em um step.|Suba os calcanhares e desça até alongar.|Confira as travas.
panturrilha-com-joelho-dobrado-peso-corporal|Encoste as costas na parede, com os joelhos dobrados.|Suba os calcanhares e desça devagar.|Os joelhos não mudam de posição.
panturrilha-em-pe-com-pausa-maquina|Fique na máquina em pé, com a ponta dos pés na plataforma.|Suba, segure 2 segundos, desça e segure mais 2.|Não quique embaixo.
caminhada-na-ponta-dos-pes-halteres|Em pé, com um halter em cada mão.|Suba nas pontas dos pés e caminhe.|Passos curtos e tornozelos firmes.
caminhada-nos-calcanhares-peso-corporal|Em pé, tire a ponta dos pés do chão.|Caminhe apoiado só nos calcanhares.|Faça em piso que não escorregue.
abdominal-supra-na-polia-deitado-polia-cabo|Deite de costas para a polia baixa e segure a corda ao lado da cabeça.|Suba os ombros do chão e desça.|O pescoço fica solto.
abdominal-com-halter-no-peito-halteres|Deite com os joelhos dobrados e o halter no peito.|Suba os ombros e desça devagar.|Segure o halter com as duas mãos.
abdominal-canivete-com-peso-halteres|Deite com os braços e as pernas esticados e um halter nas mãos.|Suba tudo junto levando o peso aos pés e desça.|Comece com 2 kg.
abdominal-declinado-com-peso-anilha|Prenda os pés no banco declinado e abrace a anilha.|Suba o tronco e desça devagar.|Desça só até onde controlar.
abdominal-infra-na-polia-polia-cabo|Deite com os pés presos no cabo da polia baixa.|Leve os joelhos ao peito e volte devagar.|O quadril sai um pouco do chão.
elevacao-de-pernas-com-peso-barra-fixa-paralelas|Pendure-se com um halter preso entre os pés.|Suba os joelhos ou as pernas e desça.|Peça ajuda para pôr o halter.
elevacao-de-joelhos-com-giro-barra-fixa-paralelas|Pendure-se na barra, com o corpo firme.|Suba os joelhos para um lado, desça e troque.|O corpo não balança.
flexao-lateral-na-polia-polia-cabo|De lado para a polia baixa, segure a alça com a mão de perto.|Incline para o lado contrário e volte.|O quadril fica parado.
flexao-lateral-com-kettlebell-kettlebell|Em pé, segure o kettlebell com uma das mãos.|Incline para o lado do peso e volte.|Não incline para a frente.
rotacao-na-polia-polia-cabo|De lado para a polia, na altura do peito, com os braços esticados.|Gire o tronco para o outro lado e volte.|O pé de trás gira junto.
rotacao-com-elastico-elastico-miniband|Prenda o elástico ao lado, na altura do peito.|Gire o tronco com os braços esticados e volte.|Vá sem tranco.
lenhador-com-elastico-elastico-miniband|Prenda o elástico no alto e segure com as duas mãos.|Puxe em diagonal até o joelho contrário e volte.|Dobre de leve os joelhos.
lenhador-com-halter-halteres|Segure um halter com as duas mãos ao lado do quadril.|Suba em diagonal até acima do ombro contrário e volte.|O movimento é controlado.
pallof-ajoelhado-polia-cabo|Fique com um joelho no chão, de lado para a polia.|Estique os braços à frente, segure e volte.|O quadril não gira.
pallof-acima-da-cabeca-polia-cabo|De lado para a polia, com a alça no peito.|Empurre para cima, segure e volte.|O corpo fica reto.
roda-abdominal-com-barra-barra|Ajoelhe e segure uma barra com anilhas redondas.|Role a barra à frente com o corpo firme e volte.|Pare antes de a lombar afundar.
prancha-com-remada-na-polia-polia-cabo|Fique em prancha alta, de frente para a polia baixa.|Puxe a alça com uma mão e volte devagar.|O quadril não gira.
prancha-com-arrasto-de-peso-kettlebell|Fique em prancha alta, com o kettlebell ao lado de uma mão.|Arraste o peso por baixo do corpo com a outra mão; troque.|Afaste os pés.
bird-dog-com-remada-halteres|Apoie um joelho e uma mão no banco e estique a outra perna atrás.|Puxe o halter até a cintura e desça.|O quadril fica reto.
dead-bug-com-peso-halteres|Deite com um halter em cada mão no alto e os joelhos a 90 graus.|Desça um braço e a perna contrária e troque.|A lombar fica no chão.
dead-bug-com-elastico-elastico-miniband|Deite com o elástico preso atrás da cabeça e puxado para o alto.|Estique uma perna por vez sem soltar o elástico.|A lombar não descola.
flexao-com-pausa-peso-corporal|Mãos um pouco além dos ombros e corpo reto.|Desça, segure 2 segundos perto do chão e empurre.|O quadril não cai na pausa.
flexao-alternada-na-bola-medicine-ball|Fique em flexão com uma mão sobre a bola.|Desça, empurre e passe a bola para a outra mão.|Use uma bola firme, que não amasse.
flexao-com-joelho-ao-lado-peso-corporal|Comece em flexão, com o corpo reto.|Ao descer, leve um joelho na direção do cotovelo; volte e troque.|O quadril fica na altura dos ombros.
flexao-com-rotacao-peso-corporal|Comece em flexão, com os pés afastados.|Empurre e abra um braço para o teto; volte e troque.|O quadril gira junto com o tronco.
flexao-com-mao-solta-peso-corporal|Deite o peito no chão, com as mãos embaixo dos ombros.|Tire as mãos do chão, apoie de novo e empurre o corpo reto.|A barriga sobe junto com o peito.
flexao-fechada-peso-corporal|Mãos embaixo dos ombros e cotovelos junto ao corpo.|Desça com os cotovelos raspando nas costelas e empurre.|Faça de joelhos se precisar.
flexao-em-degraus-peso-corporal|Fique em flexão, com uma mão mais à frente do que a outra.|Desça, empurre e troque a posição das mãos.|Os ombros ficam alinhados com o quadril.
flexao-a-uma-perna-peso-corporal|Fique em flexão e tire um pé do chão.|Desça e empurre sem abaixar a perna; troque na outra série.|O quadril não gira.
flexao-com-pes-na-bola-bola-suica|Apoie as canelas na bola e as mãos no chão.|Desça o peito e empurre com o corpo reto.|Comece com a bola nas coxas.
flexao-com-batida-nas-coxas-peso-corporal|Fique em flexão, com o corpo firme.|Empurre com força, bata as mãos nas coxas e volte ao apoio.|Amorteça dobrando os cotovelos.
flexao-escapular-peso-corporal|Fique em prancha alta, com os braços esticados.|Junte as escápulas e depois empurre o chão, sem dobrar os cotovelos.|O movimento é pequeno.
flexao-com-maos-para-tras-peso-corporal|Deitado, apoie as mãos ao lado da cintura com os dedos para fora.|Empurre inclinando o corpo à frente e desça.|Aqueça bem os punhos.
flexao-em-parada-de-mao-com-deficit-peso-corporal|Fique em parada de mão na parede, com as mãos em apoios.|Desça a cabeça abaixo dos apoios e empurre.|Ponha um colchonete embaixo da cabeça.
parada-de-mao-livre-peso-corporal|Apoie as mãos no chão e suba as pernas sem parede.|Segure o equilíbrio com os dedos e o corpo reto.|Aprenda antes a sair de lado com segurança.
parada-de-cabeca-peso-corporal|Apoie a cabeça e as mãos no chão, formando um triângulo.|Suba os joelhos e depois as pernas, com o peso nas mãos.|Saia se sentir pressão no pescoço.
parada-de-mao-de-barriga-para-a-parede-peso-corporal|De costas para a parede, suba os pés por ela até ficar quase em pé de mão.|Segure com a barriga perto da parede.|Desça andando antes de cansar.
toque-no-ombro-em-parada-de-mao-peso-corporal|Fique em parada de mão, de barriga para a parede.|Passe o peso para um braço e toque o ombro com o outro; troque.|Só faça depois de segurar 40 segundos.
pike-isometrico-peso-corporal|Pés em um banco, quadril alto e mãos no chão.|Segure com os ombros em cima das mãos.|Respire sem prender o ar.
barra-fixa-com-pausa-barra-fixa-paralelas|Pendure-se com as mãos um pouco além dos ombros.|Puxe, segure 2 segundos em cima e desça.|Os ombros ficam longe das orelhas.
barra-fixa-lenta-barra-fixa-paralelas|Pendure-se com o corpo firme.|Puxe em 3 segundos e desça em 3 segundos.|Poucas repetições já bastam.
barra-fixa-fechada-barra-fixa-paralelas|Segure a barra com as mãos quase juntas, palmas para a frente.|Puxe o peito na direção das mãos e desça.|Desça até esticar os braços.
barra-fixa-pegada-mista-barra-fixa-paralelas|Segure com uma palma para a frente e a outra para você.|Puxe sem girar o corpo e desça.|Troque as mãos a cada série.
barra-fixa-maquina-de-escrever-barra-fixa-paralelas|Puxe até o queixo passar da barra, com a pegada aberta.|Leve o corpo de um lado para o outro lá em cima.|Domine antes a barra arqueiro.
barra-fixa-com-toalha-barra-fixa-paralelas|Passe duas toalhas na barra e segure uma em cada mão.|Puxe até as mãos chegarem ao peito e desça.|Confira se as toalhas são fortes.
barra-fixa-em-volta-ao-mundo-barra-fixa-paralelas|Pendure-se com a pegada aberta.|Suba por um lado, passe o queixo pela barra e desça pelo outro.|Faça os dois sentidos.
barra-fixa-explosiva-barra-fixa-paralelas|Pendure-se com o corpo firme.|Puxe com velocidade até a barra ficar no peito e desça.|Não solte a barra.
barra-fixa-com-palma-barra-fixa-paralelas|Pendure-se com o corpo parado.|Puxe com força, solte, bata palma e segure de novo.|Só com colchão embaixo e muita prática.
barra-fixa-com-um-braco-barra-fixa-paralelas|Pendure-se com uma mão só, com a outra livre.|Puxe até o queixo passar da barra e desça devagar.|Exige anos de preparo.
suspensao-ativa-barra-fixa-paralelas|Pendure-se com os braços esticados.|Puxe os ombros para baixo e segure.|Os cotovelos não dobram.
suspensao-com-um-braco-barra-fixa-paralelas|Pendure-se e solte uma das mãos.|Segure com o ombro firme e troque.|Deixe os pés perto de um apoio.
suspensao-supinada-em-90-graus-barra-fixa-paralelas|Segure com as palmas para você e suba até a metade.|Segure com os cotovelos em 90 graus.|Desça devagar no fim.
rosca-na-barra-fixa-barra-fixa-paralelas|Segure uma barra baixa com as palmas para você e o corpo inclinado.|Puxe a testa na direção da barra dobrando só os cotovelos.|Os cotovelos ficam altos.
triceps-na-barra-baixa-barra-fixa-paralelas|Apoie as mãos em uma barra baixa, com o corpo inclinado.|Dobre os cotovelos até a cabeça passar por baixo e empurre.|Quanto mais baixa a barra, mais difícil.
triceps-esfinge-no-banco-banco|Apoie as mãos em um banco, com o corpo reto.|Desça os cotovelos até perto do banco e empurre.|O banco não pode escorregar.
mergulho-com-pausa-barra-fixa-paralelas|Fique no alto das barras, com os braços esticados.|Desça, segure 2 segundos e empurre.|Pare com o cotovelo em 90 graus.
mergulho-com-elastico-barra-fixa-paralelas|Prenda o elástico nas barras e apoie os joelhos nele.|Desça com controle e empurre.|Suba e saia do elástico com cuidado.
mergulho-negativo-barra-fixa-paralelas|Suba com a ajuda de um banco até esticar os braços.|Desça em 4 segundos e volte pelo banco.|É o passo antes do mergulho completo.
mergulho-na-barra-reta-barra-fixa-paralelas|Apoie-se acima de uma barra reta, com ela no quadril.|Desça o peito até a barra e empurre.|Incline o corpo à frente.
mergulho-coreano-barra-fixa-paralelas|Apoie-se com a barra atrás do corpo.|Desça com os braços para trás e empurre.|Só para quem tem muita mobilidade.
apoio-nas-paralelas-barra-fixa-paralelas|Suba nas barras com os braços esticados.|Segure empurrando os ombros para baixo.|Os cotovelos ficam retos.
caminhada-nas-paralelas-barra-fixa-paralelas|Suba nas barras com os braços esticados.|Ande com as mãos à frente e volte.|Dê passos curtos.
l-sit-grupado-barra-fixa-paralelas|Apoie-se nas barras com os braços esticados.|Suba os joelhos ao peito e segure.|É o começo do L-sit.
v-sit-peso-corporal|Sente com as mãos ao lado do quadril.|Tire tudo do chão e suba as pernas em V.|Domine antes 20 segundos de L-sit.
manna-grupada-peso-corporal|Sente com as mãos atrás do quadril.|Suba o quadril e as pernas, empurrando o chão.|Aqueça bem ombros e punhos.
front-lever-a-uma-perna-barra-fixa-paralelas|Pendure-se e deixe o corpo deitado no ar, com uma perna dobrada.|Segure com os braços esticados e troque a perna.|O quadril fica na linha dos ombros.
front-lever-com-pernas-abertas-barra-fixa-paralelas|Pendure-se e deixe o corpo deitado no ar, com as pernas afastadas.|Segure com os braços esticados.|Volte grupando os joelhos.
remada-em-front-lever-grupado-barra-fixa-paralelas|Fique em front lever, com os joelhos no peito.|Puxe a barra até a barriga e volte.|O tronco continua deitado.
descida-em-front-lever-barra-fixa-paralelas|Suba de cabeça para baixo na barra.|Desça o corpo reto bem devagar.|Dobre os joelhos para facilitar.
back-lever-grupado-argolas|Passe os pés por dentro das argolas e fique de barriga para baixo, com os joelhos no peito.|Segure com os braços esticados.|Deixe as argolas baixas.
planche-avancada-grupada-peso-corporal|Mãos no chão, joelhos no peito e costas retas.|Incline à frente até os pés saírem do chão e segure.|Os cotovelos ficam esticados.
planche-com-pernas-abertas-peso-corporal|Mãos no chão e pernas afastadas atrás.|Incline à frente até o corpo ficar no ar.|Fortaleça os punhos por meses antes.
sapo-em-equilibrio-peso-corporal|Agache, apoie as mãos e encoste os joelhos nos braços.|Incline à frente até tirar os pés do chão.|Ponha uma almofada à frente.
bandeira-humana-grupada-barra-fixa-paralelas|Segure em uma barra em pé, uma mão no alto e outra embaixo.|Empurre com a de baixo, puxe com a de cima e tire os pés do chão com os joelhos dobrados.|Faça com um colchão ao lado.
dragon-flag-com-joelhos-dobrados-banco|Deite no banco e segure atrás da cabeça.|Suba o quadril e desça devagar com os joelhos dobrados.|O peso fica no alto das costas, nunca no pescoço.
crucifixo-no-trx-trx-suspensao|Incline o corpo à frente, com as mãos nas alças.|Abra os braços com os cotovelos um pouco dobrados e feche.|Fique mais em pé para facilitar.
crucifixo-invertido-no-trx-trx-suspensao|Incline o corpo para trás, com os braços esticados.|Abra os braços até a linha dos ombros e volte.|O corpo fica reto.
face-pull-no-trx-trx-suspensao|Incline o corpo para trás, segurando as alças.|Puxe na direção da testa abrindo os cotovelos e volte.|O quadril não cai.
remada-no-trx-com-uma-mao-trx-suspensao|Segure as duas alças com uma mão e incline para trás.|Puxe até a cintura sem girar e volte.|Deixe os pés afastados.
mergulho-no-trx-trx-suspensao|Apoie-se nas alças ao lado do corpo, com os braços esticados.|Desça dobrando os cotovelos e empurre.|As alças balançam: comece com os pés no chão.
afundo-no-trx-trx-suspensao|Segure as alças à frente do peito.|Dê um passo para trás, desça e volte.|Use os braços só para o equilíbrio.
pistol-no-trx-trx-suspensao|Segure as alças e estique uma perna à frente.|Desça com a outra e suba.|O calcanhar fica no chão.
salto-no-trx-trx-suspensao|Segure as alças à frente, com os pés na largura do quadril.|Agache e salte, usando os braços para ajudar.|Caia macio, dobrando os joelhos.
ponte-no-trx-trx-suspensao|Deite com os calcanhares nas alças.|Suba o quadril até o corpo ficar reto e desça.|Os pés ficam parados no ar.
escalador-no-trx-trx-suspensao|Fique em prancha alta, com os pés nas alças.|Traga um joelho de cada vez ao peito.|O quadril não sobe demais.
prancha-lateral-no-trx-trx-suspensao|Deite de lado, com os pés nas alças e o antebraço no chão.|Suba o quadril e segure.|O ombro fica em cima do cotovelo.
roda-no-trx-trx-suspensao|Ajoelhe com as mãos nas alças, à frente.|Incline o corpo levando os braços à frente e volte.|Pare antes de a lombar afundar.
agachamento-isometrico-na-meia-ponta-peso-corporal|Encoste as costas na parede, com os joelhos em 90 graus.|Suba os calcanhares e segure.|Desça os calcanhares se tremer demais.
agachamento-com-pes-juntos-peso-corporal|Em pé, com os pés e os joelhos juntos.|Agache com os braços à frente e suba.|Desça só até o calcanhar querer sair.
agachamento-sumo-sem-carga-peso-corporal|Pés bem afastados e pontas para fora.|Desça com o tronco reto e suba.|Os joelhos seguem os pés.
agachamento-com-pulso-peso-corporal|Agache até a metade do caminho.|Suba e desça só um palmo, sem parar.|O peito fica aberto.
agachamento-dragao-peso-corporal|Fique em um pé e passe a outra perna por trás e para o lado.|Desça até embaixo e suba.|Segure em algo no começo.
agachamento-sissy-assistido-peso-corporal|Segure em uma coluna, com os pés na largura do quadril.|Leve os joelhos à frente e incline o corpo para trás; volte.|Desça pouco no começo.
agachamento-patinador-peso-corporal|Fique em um pé, com a outra perna dobrada atrás.|Desça até o joelho de trás chegar perto do chão e suba.|Use uma almofada embaixo do joelho.
nordica-inversa-assistida-elastico-miniband|Ajoelhe com o elástico preso à frente, nas mãos.|Incline o corpo reto para trás e volte.|O quadril não dobra.
afundo-cruzado-peso-corporal|Em pé, com as mãos na cintura.|Leve uma perna atrás e para o lado oposto, desça e volte.|O quadril olha para a frente.
afundo-relogio-peso-corporal|Em pé, imagine um relógio no chão.|Dê um passo à frente, um ao lado e um atrás, voltando ao centro.|Volte sempre ao mesmo ponto.
afundo-com-joelho-alto-peso-corporal|Dê um passo para trás e desça.|Suba levando o joelho de trás até a frente do quadril.|A perna de apoio fica firme.
afundo-com-pulso-peso-corporal|Um pé à frente e outro atrás, na posição baixa.|Suba e desça só um palmo, sem parar.|O tronco fica reto.
ajoelhar-e-levantar-peso-corporal|Em pé, em um piso macio.|Apoie um joelho, depois o outro, e levante um pé de cada vez.|Não caia de uma vez sobre o joelho.
subida-no-banco-com-corrida-banco|Fique de frente para um banco baixo e firme.|Troque os pés no banco com pequenos saltos.|Apoie a parte da frente do pé inteira.
ponte-isometrica-a-uma-perna-peso-corporal|Deite, suba o quadril e estique uma perna.|Segure com o quadril reto.|Troque a perna na próxima série.
ponte-na-ponta-dos-pes-peso-corporal|Deite com os joelhos dobrados e suba os calcanhares.|Suba o quadril e desça.|Os joelhos ficam alinhados.
ponte-com-joelho-no-peito-peso-corporal|Deite e abrace um joelho junto ao peito.|Suba o quadril com a outra perna e desça.|A lombar fica protegida pelo joelho abraçado.
elevacao-de-perna-em-quatro-apoios-peso-corporal|Fique em quatro apoios, com uma perna esticada atrás.|Suba a perna até a linha das costas e desça.|A lombar não afunda.
circulos-em-quatro-apoios-peso-corporal|Fique em quatro apoios e tire um joelho do chão.|Desenhe círculos com o joelho.|O tronco fica parado.
coice-de-sapo-banco|Deite de barriga para baixo no banco, com as pernas para fora e as solas juntas.|Suba as pernas apertando os glúteos e desça.|Segure firme no banco.
elevacao-lateral-de-perna-em-pe-peso-corporal|Em pé, segure em um apoio.|Abra uma perna para o lado e volte.|O tronco não inclina.
isometria-de-adutores-com-bola-bola-suica|Deite com os joelhos dobrados e a bola entre eles.|Aperte a bola e segure, respirando.|A força é constante, sem tranco.
panturrilha-no-agachamento-peso-corporal|Agache até a metade e fique.|Suba e desça os calcanhares sem mudar a altura.|Segure em algo se precisar.
panturrilha-com-salto-baixo-peso-corporal|Em pé, com os joelhos quase esticados.|Dê saltinhos baixos usando só os tornozelos.|Caia na parte da frente do pé.
tibial-sentado-com-elastico-elastico-miniband|Sente com a perna esticada e o elástico no peito do pé.|Puxe a ponta do pé para você e volte.|O elástico precisa estar bem preso.
prancha-com-pes-elevados-banco|Antebraços no chão e pés em um banco.|Segure o corpo reto.|A lombar não afunda.
prancha-com-elevacao-de-perna-peso-corporal|Fique em prancha, com os antebraços no chão.|Suba uma perna, desça e troque.|O quadril não gira.
prancha-com-braco-a-frente-peso-corporal|Fique em prancha, com os pés afastados.|Estique um braço à frente, volte e troque.|O corpo não balança.
prancha-com-joelho-ao-cotovelo-peso-corporal|Fique em prancha alta.|Leve um joelho ao cotovelo do mesmo lado e troque.|As costas ficam na mesma altura.
prancha-com-abertura-de-pes-peso-corporal|Fique em prancha, com os pés juntos.|Dê um passo para fora com cada pé e volte.|Passos curtos, sem subir o quadril.
prancha-estrela-peso-corporal|Fique em prancha lateral, com o braço esticado.|Suba o braço e a perna de cima e segure.|O quadril fica alto.
prancha-lateral-com-giro-peso-corporal|Fique em prancha lateral, com o braço de cima no alto.|Passe o braço por baixo do corpo e volte.|O quadril não desce.
prancha-lateral-de-joelhos-peso-corporal|Deite de lado, com os joelhos dobrados e o antebraço no chão.|Suba o quadril e segure.|O corpo fica reto dos joelhos à cabeça.
prancha-de-joelhos-peso-corporal|Apoie os antebraços e os joelhos no chão.|Segure o corpo reto dos joelhos à cabeça.|O quadril não sobe.
prancha-rkc-peso-corporal|Fique em prancha, com os antebraços no chão.|Aperte barriga, glúteos e coxas com toda a força.|Bastam 10 a 20 segundos.
prancha-com-alavanca-longa-peso-corporal|Fique em prancha, com os cotovelos à frente dos ombros.|Segure sem a lombar afundar.|Leve os cotovelos à frente aos poucos.
prancha-com-remo-dos-pes-peso-corporal|Fique em prancha alta, com um pano embaixo dos pés.|Arraste os pés na direção das mãos e volte.|Use um piso liso.
tesoura-vertical-peso-corporal|Deite com as pernas para o alto.|Desça uma perna de cada vez, trocando no ar.|A lombar fica no chão.
batida-de-pernas-deitado-peso-corporal|Deite com as pernas esticadas, um palmo acima do chão.|Bata as pernas com movimentos curtos.|Suba mais as pernas se a lombar sair do chão.
abdominal-com-pernas-para-o-alto-peso-corporal|Deite com as pernas apontadas para o teto.|Suba os ombros na direção dos pés e desça.|O pescoço fica solto.
abdominal-reverso-com-elevacao-peso-corporal|Deite com as pernas para o alto.|Empurre os pés para o teto, tirando o quadril do chão.|Desça sem bater.
abdominal-v-alternado-peso-corporal|Deite com os braços e as pernas esticados.|Suba uma perna e o braço contrário até se tocarem.|Troque o lado a cada vez.
abdominal-borboleta-peso-corporal|Deite com as solas dos pés juntas e os joelhos abertos.|Suba o tronco até sentar e desça.|Use os braços para ajudar.
abdominal-cotovelo-no-joelho-peso-corporal|Deite com um tornozelo sobre o joelho contrário.|Suba levando o cotovelo ao joelho cruzado e desça.|Não puxe a cabeça com a mão.
abdominal-em-pe-peso-corporal|Em pé, com as mãos perto da cabeça.|Suba um joelho e leve o cotovelo contrário até ele.|O apoio fica firme.
sentar-e-recolher-banco|Sente na ponta do banco, segurando atrás.|Estique as pernas à frente e traga os joelhos ao peito.|O tronco inclina só um pouco.
vacuo-abdominal-peso-corporal|Em pé ou deitado, solte todo o ar.|Puxe a barriga para dentro e segure alguns segundos.|Pare se ficar tonto.
canoinha-grupada-peso-corporal|Deite com os joelhos no peito e os ombros fora do chão.|Segure com a lombar colada no chão.|É o começo da canoinha.
arco-e-canoa-peso-corporal|Deite de costas na posição da canoinha.|Role para a barriga em posição de super-homem e volte.|As mãos e os pés não tocam o chão.
super-homem-isometrico-peso-corporal|Deite de barriga para baixo, com os braços à frente.|Tire braços e pernas do chão e segure.|O pescoço fica na linha das costas.
nadador-no-chao-peso-corporal|Deite de barriga para baixo, com os braços à frente.|Leve os braços em arco até as costas e volte.|O peito fica um pouco fora do chão.
y-t-w-no-chao-peso-corporal|Deite de barriga para baixo, com a testa apoiada.|Suba os braços formando as letras Y, T e W.|Os polegares apontam para o teto.
pendurado-em-meia-volta-barra-fixa-paralelas|Pendure-se e suba os joelhos ao peito.|Gire os joelhos em círculo e troque o sentido.|O corpo não balança.
elevacao-de-perna-alternada-na-barra-barra-fixa-paralelas|Pendure-se com o corpo firme.|Suba uma perna esticada de cada vez.|Desça devagar.
bicicleta-na-barra-barra-fixa-paralelas|Pendure-se com o corpo firme.|Pedale no ar com os joelhos altos.|Os ombros ficam ativos.
l-na-barra-barra-fixa-paralelas|Pendure-se com os braços esticados.|Suba as pernas retas à frente e segure.|Dobre os joelhos para facilitar.
agachamento-frontal-do-cross-barra|Segure a barra na frente dos ombros, com os cotovelos altos.|Agache até embaixo e suba.|O tronco fica reto.
clean-com-duplo-kettlebell-kettlebell|Pés afastados, com dois kettlebells no chão.|Leve os pesos para trás e suba até os ombros.|Os pesos sobem perto do corpo.
swing-com-duplo-kettlebell-kettlebell|Pés bem afastados, com um kettlebell em cada mão.|Leve o quadril para trás e estenda com força.|As costas ficam retas.
snatch-com-pausa-no-alto-kettlebell|Fique com o kettlebell entre os pés.|Suba até o alto em um movimento e segure 2 segundos.|Gire o punho cedo para o peso não bater.
thruster-com-um-braco-kettlebell|Segure um kettlebell na altura do ombro.|Agache e, ao subir, empurre para o alto.|Troque o lado na metade.
thruster-com-medicine-ball-medicine-ball|Segure a bola na frente do peito.|Agache e, ao subir, empurre a bola para o alto.|Não solte a bola.
agachamento-com-bola-e-giro-medicine-ball|Segure a bola na frente do peito.|Agache e, ao subir, gire o tronco para um lado; troque.|O pé de trás gira junto.
agachamento-com-peso-no-alto-e-halter-halteres|Segure um halter acima da cabeça, com o braço esticado.|Agache olhando para a frente e suba.|Comece bem leve.
terra-e-remada-com-kettlebell-kettlebell|Fique com um kettlebell em cada mão.|Leve o quadril para trás, puxe os pesos e fique em pé.|As costas ficam retas.
agachar-e-pressionar-com-halteres-halteres|Halteres nos ombros e pés afastados.|Agache, suba, pare e só depois empurre para o alto.|É mais calmo do que o thruster.
rosca-e-desenvolvimento-halteres|Em pé, com um halter em cada mão.|Dobre os cotovelos e depois empurre para o alto.|O corpo não balança.
afundo-com-rosca-halteres|Em pé, com um halter em cada mão.|Desça em afundo, faça a rosca e volte.|Firme o pé da frente antes da rosca.
afundo-com-desenvolvimento-halteres|Halteres na altura dos ombros.|Dê um passo, desça, suba e empurre para o alto.|Use carga leve.
agachamento-com-elevacao-frontal-halteres|Em pé, com um halter leve em cada mão.|Agache subindo os braços à frente e volte.|Pare na altura dos ombros.
remada-e-triceps-coice-halteres|Incline o tronco com um halter em cada mão.|Puxe os pesos e estique os cotovelos para trás.|As costas ficam retas.
complexo-com-barra-barra|Use uma barra leve, no chão.|Faça terra, remada, clean, agachamento e desenvolvimento sem soltar.|A carga é a do movimento mais fraco.
complexo-com-kettlebell-kettlebell|Segure um kettlebell com uma mão.|Faça swing, clean, desenvolvimento e agachamento; troque.|Descanse antes de perder a forma.
bear-complex-barra|Comece com a barra no chão.|Faça clean, agachamento frontal, desenvolvimento, agachamento atrás e outro desenvolvimento.|Use pouca carga.
hang-snatch-com-halter-halteres|Em pé, segure um halter na frente das coxas.|Estenda o quadril e leve o halter até o alto.|O halter sobe perto do corpo.
clean-e-jerk-com-halteres-halteres|Halteres ao lado das pernas.|Leve aos ombros e, com um impulso, para o alto.|Dobre os joelhos ao receber.
muscle-clean-barra|Barra no chão, com as costas retas.|Puxe até os ombros sem agachar para receber.|Use pouca carga.
muscle-snatch-barra|Segure a barra com as mãos bem abertas.|Puxe até o alto sem agachar.|Ótimo com a barra vazia.
puxada-de-clean-clean-pull-barra|Barra no chão, com as mãos na largura dos ombros.|Suba com força e termine encolhendo os ombros.|Os braços ficam esticados.
drop-snatch-barra|Barra nas costas, com a pegada aberta.|Desça rápido e receba a barra com os braços esticados.|Só com barra leve e professor por perto.
agachamento-overhead-com-bastao-peso-corporal|Segure um cabo de vassoura acima da cabeça, com as mãos abertas.|Agache com o peito aberto e suba.|Ótimo para treinar a posição.
thruster-com-saco-de-areia-saco-de-areia|Abrace o saco na altura do peito.|Agache e empurre o saco para o alto.|Expire ao empurrar.
afundo-com-saco-no-ombro-saco-de-areia|Ponha o saco em um dos ombros.|Dê um passo à frente, desça e volte.|Troque de ombro na metade.
terra-com-saco-de-areia-saco-de-areia|Saco entre os pés, com as costas retas.|Segure, fique em pé e desça.|O saco fica perto do corpo.
saco-de-areia-por-cima-do-ombro-saco-de-areia|Pegue o saco do chão até o colo.|Estenda o quadril e jogue o saco para trás do ombro.|Confira se não há ninguém atrás.
rotacao-com-saco-de-areia-saco-de-areia|Segure o saco na frente do quadril.|Leve de um lado para o outro, girando os pés.|O giro vem do quadril.
arrasto-de-saco-em-prancha-saco-de-areia|Fique em prancha alta, com o saco ao lado.|Puxe o saco por baixo do corpo com uma mão; troque.|O quadril não gira.
carregar-pedra-atlas-stone-pedra-atlas-stone|Fique com a bola entre os pés e abrace por baixo.|Leve ao colo, abrace e fique em pé.|Só com professor e carga leve no começo.
levantar-tora-log-press-tora-log|Pegue a tora pelas alças e leve ao colo.|Role até o peito e empurre para o alto.|Aprenda a largar a tora à frente.
caminhada-yoke-yoke|Fique embaixo da estrutura, com ela nas costas.|Suba com as pernas e ande com passos curtos.|Deixe o caminho livre.
segurar-em-cruz-crucifix-hold-halteres|Em pé, com um halter leve em cada mão.|Abra os braços na altura dos ombros e segure.|Os ombros não sobem.
caminhada-do-fazendeiro-com-barra-hexagonal-barra-hexagonal|Fique dentro da barra e segure as alças.|Fique em pé e caminhe com passos curtos.|O tronco fica reto.
caminhada-com-anilhas-na-pinca-anilha|Segure uma anilha em cada mão, só com as pontas dos dedos.|Caminhe com os ombros para trás.|Proteja os pés e use pouca carga.
caminhada-cruzada-com-peso-kettlebell|Um kettlebell no alto e outro ao lado do corpo.|Caminhe reto e troque os lados na volta.|A barriga fica firme.
caminhada-abracando-halter-halteres|Abrace um halter em pé junto ao peito.|Caminhe com o tronco reto.|Respire curto, sem prender o ar.
salto-na-caixa-a-uma-perna-caixa-pliometrica|Fique em um pé, de frente para uma caixa baixa.|Salte e caia com o mesmo pé; desça andando.|Comece com 20 cm.
salto-na-caixa-sentado-caixa-pliometrica|Sente em um banco, com uma caixa à frente.|Levante saltando para a caixa e desça andando.|Deixe a caixa a um passo do banco.
salto-na-caixa-com-peso-caixa-pliometrica|Segure um halter leve em cada mão, de frente para a caixa.|Salte, fique em pé e desça andando.|A caixa é mais baixa do que a de sempre.
subida-na-caixa-explosiva-caixa-pliometrica|Apoie um pé inteiro na caixa.|Suba com força até sair um pouco do chão e troque.|Caia macio.
descida-lenta-da-caixa-caixa-pliometrica|Fique em pé em uma caixa baixa.|Desça um pé até o chão em 3 segundos e volte.|O joelho segue a ponta do pé.
saltos-sobre-barreiras-peso-corporal|Fique de frente para barreiras baixas.|Salte uma de cada vez, com os pés juntos.|Use barreiras que caem ao toque.
salto-a-uma-perna-no-lugar-peso-corporal|Fique em um pé só, com o joelho solto.|Salte baixo e caia no mesmo lugar.|Pare se o tornozelo falhar.
salto-lateral-a-uma-perna-peso-corporal|Fique em um pé, ao lado de uma linha.|Salte de um lado para o outro da linha.|Comece com saltos curtos.
salto-com-joelho-alto-power-skip-peso-corporal|Em pé, com espaço à frente.|Salte subindo um joelho com força e troque.|Use os braços.
passadas-saltadas-bounding-peso-corporal|Corra devagar para pegar impulso.|Dê passos longos, ficando mais tempo no ar.|Faça em piso macio.
agachamento-isometrico-com-salto-peso-corporal|Agache e segure 2 segundos.|Salte sem pegar mais impulso.|Caia com os joelhos dobrados.
salto-com-barra-hexagonal-barra-hexagonal|Fique no centro da barra, com pouca carga.|Agache um pouco e salte segurando as alças.|Reponha a posição a cada salto.
polichinelo-com-agachamento-peso-corporal|Em pé, com os braços ao lado do corpo.|Abra os pés em um salto, agache e volte.|Caia macio.
polichinelo-frontal-peso-corporal|Em pé, com os braços abertos na altura dos ombros.|Salte abrindo as pernas e feche os braços à frente.|O ritmo é leve.
meio-polichinelo-sem-salto-peso-corporal|Em pé, com os braços ao lado do corpo.|Dê um passo para o lado subindo os braços e troque.|Boa opção para quem não pode saltar.
burpee-sem-salto-peso-corporal|Em pé, agache e apoie as mãos no chão.|Leve um pé de cada vez para trás, volte e fique em pé.|Vá no seu ritmo.
burpee-com-barra-fixa-barra-fixa-paralelas|Fique embaixo de uma barra fixa.|Faça um burpee, salte e puxe até o queixo passar.|Confira a altura da barra antes.
burpee-com-escalador-peso-corporal|Agache e leve os pés para trás.|Faça quatro escaladores, volte e salte.|O quadril não sobe demais.
burpee-lateral-peso-corporal|Fique ao lado de uma linha no chão.|Faça um burpee e salte de lado por cima dela.|Olhe onde vai cair.
burpee-com-remada-halteres|Fique com um halter em cada mão.|Desça à flexão, puxe cada halter e fique em pé.|Use halteres de base reta.
escalador-cruzado-peso-corporal|Fique em prancha alta.|Leve cada joelho na direção do cotovelo contrário.|O quadril fica baixo.
escalador-lento-peso-corporal|Fique em prancha alta, com as mãos em um banco se precisar.|Traga um joelho ao peito, pare e troque.|A barriga fica firme.
escalador-com-deslizante-peso-corporal|Fique em prancha alta, com um pano embaixo dos pés.|Deslize um joelho ao peito e troque.|Use um piso liso.
caminhada-do-urso-para-o-lado-peso-corporal|Mãos e pés no chão, com os joelhos a um palmo.|Ande para o lado movendo mão e pé juntos.|As costas ficam retas.
caminhada-do-urso-para-tras-peso-corporal|Mãos e pés no chão, com os joelhos a um palmo.|Ande para trás com passos curtos.|Olhe o caminho antes.
caminhada-do-crocodilo-peso-corporal|Fique na parte baixa da flexão.|Ande rente ao chão, trocando mãos e pés.|Poucos metros já bastam.
caminhada-do-pato-peso-corporal|Agache até embaixo, com o tronco reto.|Ande sem levantar.|Evite se o joelho dói.
caminhada-da-foca-peso-corporal|Deite de barriga para baixo, com os braços esticados.|Ande só com as mãos, arrastando os pés.|O quadril fica firme.
salto-do-sapo-peso-corporal|Agache com as mãos entre os pés.|Salte à frente e caia agachado.|Caia macio, com o pé inteiro.
rolamento-e-levantar-peso-corporal|Agache e role para trás no colchonete.|Volte com impulso e fique em pé.|O queixo fica no peito.
giro-do-escorpiao-em-pe-peso-corporal|Apoie as mãos no chão, como um urso.|Tire um pé, gire o corpo por cima e volte.|Faça devagar.
corda-naval-ondas-para-fora-corda-naval|Agache um pouco, com uma ponta em cada mão.|Abra e feche os braços fazendo ondas de lado.|Os joelhos ficam dobrados.
corda-naval-com-polichinelo-corda-naval|Fique em pé, com uma ponta em cada mão.|Faça o polichinelo subindo as cordas.|Mantenha um ritmo que dê para seguir.
corda-naval-com-afundo-corda-naval|Segure as pontas, em pé.|Faça ondas enquanto troca de afundo.|O tronco fica reto.
corda-naval-sentado-corda-naval|Sente no chão, com os pés um pouco fora dele.|Faça ondas alternadas.|Apoie os pés se a lombar cansar.
corda-naval-em-prancha-corda-naval|Fique em prancha alta, com uma ponta na mão.|Faça ondas com um braço e troque.|O quadril não gira.
slam-ball-com-burpee-slam-ball|Segure a bola acima da cabeça.|Jogue no chão, faça um burpee com as mãos nela e suba.|A bola não pode quicar.
slam-ball-lateral-slam-ball|Segure a bola acima da cabeça.|Jogue ao lado de um pé e troque o lado.|Dobre os joelhos ao pegar.
arremesso-ajoelhado-medicine-ball|Ajoelhe de frente para uma parede firme.|Jogue a bola do peito e receba de volta.|Mantenha o tronco reto.
arremesso-para-o-alto-medicine-ball|Agache com a bola entre as pernas.|Suba com força e jogue a bola para o alto.|Deixe a bola cair no chão.
abdominal-com-passe-de-bola-medicine-ball|Deite de frente para a parede, com a bola nas mãos.|Suba jogando a bola na parede e receba.|Use uma bola leve.
passe-lateral-ajoelhado-medicine-ball|Ajoelhe de lado para a parede.|Gire o tronco e jogue a bola; receba e volte.|O giro vem do quadril.
empurrar-treno-baixo-treno|Segure na parte baixa das hastes, com os braços esticados.|Empurre com passos curtos e fortes.|As costas ficam retas.
remada-no-treno-treno|Fique de frente para o trenó, segurando as alças.|Puxe até o corpo, ande para trás e repita.|O tronco fica firme.
treno-com-corda-treno|Fique parado, com a corda presa ao trenó.|Puxe uma mão de cada vez até o trenó chegar.|O quadril fica baixo.
arrastar-treno-de-lado-treno|Prenda o cinto e fique de lado para o trenó.|Ande de lado, sem cruzar os pés.|O tronco fica reto.
salto-no-pneu-pneu|Fique em pé na frente de um pneu deitado e firme.|Salte para dentro e para fora.|Confira a altura da borda.
escada-de-agilidade-um-pe-peso-corporal|Fique na ponta da escada no chão.|Corra pondo um pé em cada espaço.|Olhe um pouco à frente.
escada-de-agilidade-dentro-e-fora-peso-corporal|Fique de lado para a escada.|Ponha os dois pés dentro e depois os dois fora, andando de lado.|Comece devagar.
corrida-em-zigue-zague-peso-corporal|Ponha cones em zigue-zague.|Corra de um a outro, freando em cada troca.|Dobre os joelhos ao mudar de direção.
teste-em-t-peso-corporal|Ponha quatro cones em forma de T.|Corra à frente, vá de lado aos dois cones e volte de costas.|Não cruze os pés no lateral.
corrida-parada-com-bracos-peso-corporal|Em pé, com os cotovelos em 90 graus.|Corra no lugar com passos rápidos e baixos.|Caia na parte da frente do pé.
calcanhar-no-gluteo-peso-corporal|Em pé, com o tronco reto.|Corra no lugar levando o calcanhar ao glúteo.|Os joelhos apontam para o chão.
sombra-de-boxe-peso-corporal|Um pé à frente e as mãos perto do rosto.|Dê socos no ar, girando o quadril.|Não estique o cotovelo com tranco.
chute-frontal-peso-corporal|Fique em guarda, com um pé à frente.|Suba o joelho e estique a perna; volte e troque.|Chute na altura que der.
sit-up-na-corda-corda|Sente com as pernas esticadas e segure a corda.|Desça até deitar andando com as mãos e volte.|Os pés ficam no chão.
salto-de-corda-alternado-corda-de-pular|Segure a corda, com os cotovelos perto do corpo.|Pule trocando os pés, como se corresse.|Os saltos são baixos.
salto-de-corda-cruzado-corda-de-pular|Pule corda em um ritmo fácil.|Cruze os braços à frente e descruze no salto seguinte.|Aprenda antes sem pular.
alongamento-de-gluteo-sentado-peso-corporal|Sente em uma cadeira, com um tornozelo sobre o outro joelho.|Incline o tronco à frente e segure.|As costas ficam retas.
alongamento-de-gluteo-cruzado-sentado-peso-corporal|Sente no chão e cruze um pé por cima da outra perna.|Abrace o joelho contra o peito e gire o tronco.|Os dois lados do quadril ficam no chão.
alongamento-do-trato-iliotibial-peso-corporal|Em pé, cruze uma perna atrás da outra.|Incline o tronco para o lado da perna da frente e segure.|Segure em uma parede.
alongamento-de-posterior-em-pe-peso-corporal|Apoie o calcanhar em um degrau baixo, com a perna esticada.|Incline o tronco à frente e segure.|As costas não curvam.
alongamento-de-posterior-deitado-com-faixa-elastico-miniband|Deite e passe a faixa na sola de um pé.|Suba a perna esticada até sentir alongar e segure.|A outra perna fica no chão.
alongamento-de-quadriceps-deitado-de-lado-peso-corporal|Deite de lado e segure o pé de cima.|Leve o calcanhar ao glúteo e segure.|Os joelhos ficam juntos.
alongamento-de-quadriceps-de-brucos-elastico-miniband|Deite de barriga para baixo, com a faixa em um pé.|Puxe a faixa até o calcanhar chegar perto do glúteo.|O quadril não sai do chão.
alongamento-de-adutores-em-pe-peso-corporal|Pés bem afastados.|Dobre um joelho e estique a outra perna; segure e troque.|Os pés ficam inteiros no chão.
alongamento-de-adutores-na-parede-peso-corporal|Deite com as pernas para cima, apoiadas na parede.|Deixe as pernas abrirem pelo próprio peso.|Junte com a ajuda das mãos.
pernas-na-parede-peso-corporal|Deite com o quadril perto da parede e as pernas para cima.|Fique solto, respirando devagar.|Bom para o fim do treino.
afundo-com-braco-no-alto-peso-corporal|Ajoelhe com uma perna à frente.|Suba o braço do lado de trás e incline para o outro lado.|Aperte o glúteo da perna de trás.
lagarto-lizard-peso-corporal|Dê um passo bem longo à frente, com as mãos por dentro do pé.|Desça os antebraços se der e segure.|Apoie o joelho de trás para facilitar.
meia-espacate-peso-corporal|Ajoelhe e estique uma perna à frente.|Leve o quadril para trás, inclinando o tronco.|A ponta do pé olha para cima.
espacate-frontal-peso-corporal|Ajoelhe com blocos ou almofadas ao lado.|Deslize um pé à frente e outro atrás até onde der.|Nunca force nem balance.
espacate-lateral-peso-corporal|Apoie as mãos no chão, com os pés afastados.|Deslize os pés para os lados aos poucos.|Pare no primeiro sinal de dor.
panqueca-sentado-peso-corporal|Sente com as pernas bem abertas.|Leve o peito à frente com as costas retas e segure.|Sente em uma almofada para facilitar.
alongamento-de-peitoral-no-chao-peso-corporal|Deite de barriga para baixo, com um braço aberto.|Role o corpo para o lado desse braço e segure.|Vá até um alongamento leve.
alongamento-de-peitoral-no-batente-peso-corporal|Apoie os antebraços nos dois lados de uma porta aberta.|Dê um passo à frente e segure.|Os cotovelos ficam na altura dos ombros.
abrir-o-peito-com-as-maos-atras-peso-corporal|Em pé, junte as mãos atrás do corpo.|Estique os braços e suba um pouco.|As costelas não abrem.
alongamento-de-ombro-com-toalha-peso-corporal|Uma mão no alto e outra atrás das costas, com uma toalha.|Puxe de leve para cima, segure e depois para baixo.|Troque os lados.
alongamento-de-ombro-no-banco-banco|Ajoelhe de frente para o banco, com os cotovelos nele.|Desça o peito na direção do chão e segure.|A lombar não afunda.
alongamento-de-trapezio-com-mao-peso-corporal|Sente e segure embaixo da cadeira com uma mão.|Incline a cabeça para o outro lado e segure.|A mão na cabeça não puxa.
alongamento-da-escapula-peso-corporal|Sente e vire o rosto para uma axila.|Leve o queixo até ela e segure.|O ombro contrário fica baixo.
circulos-de-pescoco-em-meia-lua-peso-corporal|Sente com as costas retas e o queixo no peito.|Leve a orelha a um ombro e volte pela frente ao outro.|Não gire a cabeça para trás.
circulos-de-ombro-peso-corporal|Em pé, com os braços soltos.|Gire os ombros para trás e depois para a frente.|O movimento é grande e lento.
circulos-de-punho-peso-corporal|Estique os braços à frente.|Gire os punhos para um lado e depois para o outro.|Bom antes de flexões.
extensao-de-punho-em-quatro-apoios-peso-corporal|Fique em quatro apoios, com os dedos virados para você.|Leve o quadril para trás e segure.|Alivie o peso se doer.
abrir-e-fechar-as-maos-peso-corporal|Estique os braços à frente.|Abra bem os dedos e feche a mão.|Bom para quem usa muito o celular.
circulos-de-tornozelo-peso-corporal|Tire um pé do chão, segurando em algo.|Gire o tornozelo para os dois lados.|Só o pé se mexe.
alongamento-do-tibial-peso-corporal|Ajoelhe com o peito dos pés no chão.|Sente devagar sobre os calcanhares e segure.|Use uma almofada se o joelho incomodar.
alongamento-da-sola-do-pe-peso-corporal|Ajoelhe com os dedos dos pés dobrados.|Sente sobre os calcanhares e segure.|Comece com 15 segundos.
rolar-a-bolinha-no-pe-peso-corporal|Em pé, ponha uma bolinha embaixo do pé.|Role do calcanhar aos dedos com pouca força.|Segure em algo.
descida-do-calcanhar-no-degrau-peso-corporal|Fique com a ponta dos pés em um degrau.|Desça os calcanhares e segure.|Segure no corrimão.
rotacao-de-tronco-em-pe-peso-corporal|Em pé, com os braços soltos.|Gire o tronco para os lados, com os braços seguindo.|Os joelhos ficam soltos.
rotacao-toracica-em-quatro-apoios-peso-corporal|Fique em quatro apoios, com uma mão na nuca.|Leve o cotovelo ao outro braço e depois ao teto.|O quadril fica parado.
rotacao-toracica-no-agachamento-peso-corporal|Agache até embaixo, com uma mão no chão.|Suba o outro braço ao teto e troque.|Os calcanhares ficam no chão.
inclinacao-de-pelve-em-pe-peso-corporal|Encoste as costas na parede.|Leve a lombar à parede e solte.|O movimento é pequeno.
joelho-ao-peito-alternado-peso-corporal|Deite e abrace um joelho.|Segure, respirando, e troque.|A outra perna fica esticada.
torcao-com-pernas-cruzadas-peso-corporal|Deite com uma perna cruzada sobre a outra.|Leve os joelhos para um lado e segure.|Os ombros ficam no chão.
limpador-de-para-brisa-sentado-peso-corporal|Sente com os joelhos dobrados e os pés afastados.|Leve os dois joelhos para um lado e depois para o outro.|Apoie as mãos atrás.
rotacao-de-quadril-em-pe-car-peso-corporal|Fique em um pé, segurando em algo.|Suba o joelho, abra para o lado, leve atrás e volte.|O tronco fica parado.
rotacao-de-ombro-controlada-car-peso-corporal|Em pé, com um braço esticado.|Desenhe o maior círculo que der, bem devagar.|O corpo não ajuda.
agachamento-com-apoio-e-balanco-peso-corporal|Agache até embaixo, segurando em uma coluna.|Balance de leve para os lados.|Os calcanhares ficam no chão.
tornozelo-ajoelhado-com-peso-kettlebell|Ajoelhe com um pé à frente e o kettlebell sobre o joelho.|Leve o joelho além da ponta do pé e segure.|O calcanhar não sai do chão.
bom-dia-sem-carga-peso-corporal|Em pé, com as mãos na nuca.|Leve o quadril para trás e volte.|Bom para aquecer antes do terra.
caminhada-com-chute-reto-peso-corporal|Ande com os braços à frente.|Chute uma perna esticada na direção da mão a cada passo.|O tronco fica reto.
caminhada-abracando-o-joelho-peso-corporal|Ande devagar.|A cada passo, abrace um joelho no peito.|Suba na ponta do outro pé.
caminhada-com-quadriceps-peso-corporal|Ande devagar.|A cada passo, segure um pé atrás por um instante.|Olhe um ponto fixo.
liberacao-de-adutores-com-rolo-rolo-foam-roller|Deite de barriga para baixo, com uma coxa aberta sobre o rolo.|Role da virilha até perto do joelho.|Evite os ossos.
liberacao-da-lateral-da-coxa-com-rolo-rolo-foam-roller|Deite de lado, com o rolo embaixo da coxa.|Role do quadril até acima do joelho.|Alivie com o outro pé no chão.
liberacao-do-tibial-com-rolo-rolo-foam-roller|Ajoelhe com a frente da perna no rolo.|Role do joelho ao tornozelo, com pouco peso.|Evite o osso da canela.
liberacao-de-peitoral-com-bolinha-peso-corporal|Encoste uma bolinha entre o peito e a parede.|Role devagar abaixo da clavícula.|Pare se formigar.
liberacao-de-trapezio-com-bolinha-peso-corporal|Encoste uma bolinha entre as costas e a parede.|Role ao lado da coluna, nunca em cima dela.|A pressão é leve.
guerreiro-i-peso-corporal|Dê um passo longo à frente e dobre o joelho.|Suba os braços e segure.|O calcanhar de trás empurra o chão.
guerreiro-ii-peso-corporal|Pernas afastadas, um pé para fora.|Dobre esse joelho, abra os braços e segure.|O joelho fica em cima do pé.
guerreiro-iii-peso-corporal|Fique em um pé, com os braços à frente.|Incline o tronco e suba a outra perna atrás.|O quadril fica reto.
triangulo-peso-corporal|Pernas afastadas e braços abertos.|Leve uma mão à canela e a outra ao teto.|Os dois joelhos ficam esticados.
arvore-peso-corporal|Fique em um pé, com o outro na canela ou na coxa.|Junte as mãos e segure.|Não apoie o pé no joelho.
cadeira-de-ioga-peso-corporal|Em pé, com os pés juntos.|Dobre os joelhos como se fosse sentar e suba os braços.|O peso fica nos calcanhares.
saudacao-ao-sol-peso-corporal|Em pé, com as mãos juntas.|Suba os braços, dobre à frente, vá à prancha, à cobra e ao cachorro, e volte.|Siga a respiração.
camelo-peso-corporal|Ajoelhe com as mãos na lombar.|Abra o peito e leve as mãos aos calcanhares se der.|Não solte a cabeça para trás com força.
arco-deitado-peso-corporal|Deite de barriga para baixo e segure os tornozelos.|Suba o peito e as coxas e segure.|Respire curto.
arado-peso-corporal|Deite e leve as pernas por cima da cabeça.|Apoie as costas com as mãos e segure.|Não mexa a cabeça na posição.
vela-peso-corporal|Deite e suba as pernas e o quadril, com as mãos nas costas.|Segure com o peso nos ombros.|Não vire a cabeça.
esfinge-peso-corporal|Deite de barriga para baixo, com os antebraços no chão.|Suba o peito de leve e segure.|A barriga fica solta.
dobra-a-frente-em-pe-peso-corporal|Em pé, com os joelhos um pouco dobrados.|Solte o tronco à frente e deixe a cabeça pender.|Suba devagar para não ficar tonto.
relaxamento-final-peso-corporal|Deite de costas, com os braços e as pernas soltos.|Feche os olhos e respire devagar.|Fique de 2 a 5 minutos.
corrida-em-subida-peso-corporal|Escolha uma subida leve e um caminho seguro.|Corra com passos curtos e volte andando.|Olhe alguns metros à frente.
corrida-leve-peso-corporal|Escolha um caminho plano.|Corra em um ritmo em que dê para conversar.|Se faltar ar, caminhe um pouco.
corrida-intercalada-com-caminhada-peso-corporal|Comece caminhando 5 minutos.|Corra 1 minuto e caminhe 2, várias vezes.|Aumente a corrida aos poucos.
tiros-de-corrida-peso-corporal|Aqueça por 10 minutos.|Corra forte por um trecho curto e volte andando.|Pare se sentir fisgada.
corrida-de-ritmo-peso-corporal|Aqueça por 10 minutos.|Corra em um ritmo firme, em que só dê para dizer frases curtas.|Termine com 5 minutos leves.
corrida-na-areia-peso-corporal|Escolha uma areia firme, perto da água.|Corra com passos curtos.|Comece com 10 minutos.
caminhada-com-mochila-peso-corporal|Ponha pouco peso em uma mochila bem ajustada.|Caminhe com o tronco reto.|Comece com 5% do seu peso.
trilha-peso-corporal|Vá com tênis de sola firme e água.|Caminhe em ritmo constante, com cuidado nas descidas.|Avise alguém do caminho.
caminhada-nordica-peso-corporal|Segure um bastão em cada mão.|Caminhe empurrando o chão com os bastões.|O bastão entra ao lado do pé contrário.
bicicleta-ao-ar-livre-bicicleta|Ajuste o banco na altura do quadril e ponha o capacete.|Pedale em ritmo constante.|Use luzes e respeite o trânsito.
subida-de-bicicleta-bicicleta|Escolha uma subida e uma marcha leve.|Pedale sentado e só levante no fim.|Desça freando com as duas mãos.
tabata-na-bicicleta-bicicleta|Aqueça por 5 minutos.|Pedale forte 20 segundos e leve 10, oito vezes.|Só para quem já treina.
bicicleta-com-uma-perna-bicicleta|Na bike parada, apoie um pé fora do pedal.|Pedale só com a outra perna e troque.|Use pouca carga.
remo-longo-remo-ergometro|Prenda os pés e segure o cabo.|Empurre com as pernas, incline e puxe; volte na ordem contrária.|O ritmo é calmo.
remo-so-com-as-pernas-remo-ergometro|Prenda os pés, com os braços esticados.|Empurre e volte sem usar os braços.|É um bom treino de técnica.
eliptico-de-costas-eliptico|Segure nas alças fixas.|Pedale para trás em ritmo constante.|O tronco fica reto.
esteira-de-costas-esteira|Segure nas barras, com a esteira bem lenta.|Caminhe para trás com passos curtos.|Prenda o cordão de segurança.
esteira-12-3-30-esteira|Ponha a inclinação em 12.|Caminhe a 4,8 km/h por até 30 minutos.|Comece com 10 minutos.
esteira-desligada-esteira|Segure nas barras, com a esteira desligada.|Empurre a lona com os pés.|Confira se o aparelho permite.
escada-de-dois-em-dois-escada|Segure no corrimão.|Suba pulando um degrau por vez.|Diminua a velocidade.
tiros-na-escada-escada|Aqueça subindo devagar.|Suba rápido por um trecho e desça andando.|Olhe os degraus.
corda-em-ritmo-leve-corda-de-pular|Segure a corda, com os cotovelos perto do corpo.|Pule baixo, com os dois pés juntos.|Pare para descansar quando errar muito.
corda-com-joelho-alto-corda-de-pular|Pule corda em ritmo fácil.|Troque os pés subindo os joelhos.|O tronco fica reto.
corda-a-uma-perna-corda-de-pular|Pule corda em ritmo fácil.|Pule cinco vezes em cada pé.|Caia macio.
natacao-livre-peso-corporal|Aqueça os ombros antes de entrar.|Nade crawl respirando para os lados.|Só em local com salva-vidas.
corrida-na-agua-peso-corporal|Fique na piscina com água na altura do peito.|Corra no lugar ou à frente.|Bom para quem quer pouco impacto.
danca-livre-peso-corporal|Escolha uma música de que você goste.|Dance sem parar, no seu ritmo.|Deixe espaço em volta.
step-basico-step|Fique de frente para um step baixo.|Suba e desça com um pé de cada vez.|O pé fica inteiro no step.
patinacao-peso-corporal|Ponha capacete e proteções.|Deslize empurrando para os lados, com os joelhos dobrados.|Aprenda a frear antes.
chute-lateral-frente-e-atras-peso-corporal|Deite de lado, com as pernas um pouco à frente.|Leve a perna de cima à frente e atrás.|O quadril não balança.
chute-lateral-sobe-e-desce-peso-corporal|Deite de lado, com o corpo reto.|Suba a perna de cima esticada e desça com controle.|A cintura fica longe do chão.
batidas-de-calcanhar-heel-beats-peso-corporal|Deite de barriga para baixo, com as pernas esticadas.|Suba as pernas e bata os calcanhares.|A barriga sobe na direção das costas.
cisne-mergulho-swan-dive-peso-corporal|Deite de barriga para baixo e suba o peito.|Solte as mãos e balance o corpo em arco.|Faça primeiro o cisne simples.
balanco-com-pes-nas-maos-rocking-peso-corporal|Deite de barriga para baixo e segure os pés.|Suba o corpo e balance à frente e atrás.|O balanço vem da respiração.
equilibrio-controlado-control-balance-peso-corporal|Deite e leve as pernas por cima da cabeça.|Segure um tornozelo e suba a outra perna; troque.|O peso fica nos ombros.
caranguejo-de-pilates-crab-peso-corporal|Sente com as pernas cruzadas, segurando os pés.|Role para trás e volte.|Não role até o pescoço.
teaser-com-uma-perna-peso-corporal|Deite com um pé no chão e a outra perna esticada.|Suba o tronco até sentar e desça devagar.|É o começo do teaser.
teaser-com-joelhos-dobrados-peso-corporal|Sente com as canelas na altura dos joelhos.|Incline para trás e volte sem apoiar os pés.|As costas ficam compridas.
meio-enrolar-half-roll-back-peso-corporal|Sente com os joelhos dobrados.|Leve a pelve para trás até a metade e volte.|Os ombros ficam soltos.
alongamento-com-uma-perna-reta-peso-corporal|Deite e segure um tornozelo, com a perna no alto.|Troque as pernas no ar com dois toques curtos.|A lombar fica no chão.
prancha-com-joelhos-no-ar-peso-corporal|Fique em quatro apoios.|Tire os joelhos um palmo do chão e segure.|As costas ficam retas.
prancha-com-pes-alternados-peso-corporal|Fique em prancha alta.|Suba um pé, dois toques, e troque.|O quadril fica parado.
elevacao-de-bracos-deitado-peso-corporal|Deite com os joelhos dobrados e os braços para o teto.|Leve os braços atrás e volte.|As costelas não abrem.
circulos-de-braco-deitado-peso-corporal|Deite com os braços ao lado do corpo.|Leve os braços atrás, abra em círculo e volte.|A lombar não mexe.
escapulas-deitado-peso-corporal|Deite com os braços para o teto.|Suba os ombros do chão e solte.|Os cotovelos ficam retos.
tracao-de-calcanhar-deitado-peso-corporal|Deite com os joelhos dobrados.|Deslize um calcanhar para longe e volte.|A pelve não balança.
extensao-de-costas-curta-peso-corporal|Deite de barriga para baixo, com as mãos na testa.|Suba o peito um palmo e desça.|O olhar fica no chão.
extensao-de-costas-com-bracos-em-t-peso-corporal|Deite de barriga para baixo, com os braços abertos.|Suba o peito levando os braços ao quadril.|O pescoço fica comprido.
ponte-com-uma-perna-esticada-peso-corporal|Deite, suba o quadril e estique uma perna.|Desça e suba a perna três vezes e troque.|O quadril fica na mesma altura.
ponte-vertebra-a-vertebra-peso-corporal|Deite com os joelhos dobrados.|Suba o quadril uma parte das costas por vez e desça igual.|Vá sem pressa.
passe-lateral-peso-corporal|Deite de lado, com as pernas esticadas.|Deslize o pé de cima pela outra perna, estique para o alto e desça.|O tronco fica firme.
elevacao-interna-de-coxa-peso-corporal|Deite de lado, com a perna de cima cruzada à frente.|Suba a perna de baixo e desça.|A ponta do pé olha à frente.
agachamento-em-pe-de-pilates-peso-corporal|Em pé, com calcanhares juntos e pontas para fora.|Dobre os joelhos e suba apertando as coxas.|O tronco fica reto.
equilibrio-na-ponta-dos-pes-peso-corporal|Em pé, com os pés na largura do quadril.|Suba nas pontas, segure e desça.|O peso fica no meio dos pés.
descer-a-parede-em-agachamento-peso-corporal|Encoste as costas na parede.|Deslize até sentar no ar e suba.|Os joelhos ficam em cima dos pés.
alongar-e-abrir-com-anel-anel-magic-circle|Sente com o anel entre as mãos.|Aperte com os braços à frente, no alto e embaixo.|Os ombros ficam baixos.
anel-nos-tornozelos-anel-magic-circle|Deite com as pernas para o alto e o anel entre os tornozelos.|Aperte e solte devagar.|A lombar fica no chão.
teaser-com-anel-anel-magic-circle|Deite com o anel entre os tornozelos.|Suba tronco e pernas em V e desça.|Aperte o anel o tempo todo.
enrolar-com-anel-anel-magic-circle|Deite com o anel entre as mãos.|Enrole o tronco até sentar e volte.|Os pés ficam no chão.
ponte-com-pes-na-bola-e-enrolar-bola-suica|Deite com os calcanhares na bola.|Suba o quadril e puxe a bola; volte.|Os braços ajudam no chão.
prancha-com-pernas-na-bola-bola-suica|Apoie as canelas na bola e as mãos no chão.|Segure o corpo reto.|Quanto mais longe a bola, mais difícil.
abdominal-lateral-na-bola-bola-suica|Deite de lado na bola, com os pés na parede.|Suba o tronco de lado e desça.|Os pés ficam firmes.
cisne-na-bola-bola-suica|Deite de barriga na bola, com os pés no chão.|Suba o peito e desça.|O pescoço fica comprido.
sentar-e-quicar-na-bola-bola-suica|Sente no centro da bola, com os pés no chão.|Quique de leve com as costas retas.|A bola não pode rolar.
marcha-na-bola-bola-suica|Sente na bola, com as costas retas.|Tire um pé do chão, volte e troque.|A bola fica parada.
remada-com-elastico-em-pe-elastico-miniband|Prenda o elástico à frente, na altura da barriga.|Puxe os cotovelos para trás e volte.|As costelas ficam fechadas.
abraco-com-elastico-hug-elastico-miniband|Passe o elástico pelas costas.|Feche os braços como em um abraço e volte.|Os ombros ficam baixos.
rotacao-de-ombro-com-elastico-elastico-miniband|Segure o elástico com os cotovelos em 90 graus, junto ao corpo.|Abra as mãos para os lados e volte.|Os cotovelos não saem do lugar.
chute-com-elastico-deitado-elastico-miniband|Deite com o elástico na sola de um pé.|Estique a perna para a frente e volte.|O elástico não pode escapar.
circulos-de-perna-com-elastico-elastico-miniband|Deite com o elástico na sola de um pé e a perna no alto.|Desenhe círculos com a perna.|A pelve fica parada.
abdominal-no-rolo-rolo-foam-roller|Deite ao longo do rolo, com os pés no chão.|Suba a cabeça e os ombros e desça.|Os braços no chão ajudam no equilíbrio.
prancha-com-rolo-rolo-foam-roller|Fique em prancha, com as canelas no rolo.|Puxe os joelhos ao peito e volte.|O rolo anda devagar.
marcha-no-rolo-rolo-foam-roller|Deite ao longo do rolo, com os joelhos dobrados.|Tire um pé do chão e troque.|O corpo não balança.
cem-no-reformer-com-alcas-reformer|Deite com as mãos nas alças e as pernas no alto.|Bombeie os braços contra a mola.|A cabeça desce se o pescoço cansar.
coordenacao-no-reformer-reformer|Deite com as mãos nas alças e os joelhos dobrados.|Estique braços e pernas, abra e feche as pernas e volte.|A lombar fica apoiada.
remo-alto-no-reformer-reformer|Sente de frente para as molas, com as alças nas mãos.|Incline para trás puxando ao peito e volte.|As costas ficam firmes.
prancha-longa-para-baixo-reformer|Mãos na barra e pés no apoio, em prancha.|Leve o carrinho para trás e volte.|O quadril não cai.
alongamento-longo-de-costas-reformer|Sente na barra, com os pés no carrinho.|Dobre os cotovelos, empurre o carrinho e volte.|Peça a um professor para acompanhar.
serpente-no-reformer-reformer|Mãos na barra lateral e pés no carrinho.|Suba o quadril e estique em prancha, girando.|Só com professor.
corrida-no-reformer-reformer|Deite com a ponta dos pés na barra.|Baixe um calcanhar de cada vez, trocando.|A pelve fica parada.
agachamento-em-pe-no-reformer-reformer|Um pé na plataforma e outro no carrinho.|Dobre os joelhos e suba com controle.|Suba e desça com o carrinho preso.
abraco-no-reformer-reformer|Sente de costas para as molas, com as alças nas mãos.|Feche os braços à frente e volte.|O peito fica aberto.
triceps-ajoelhado-no-reformer-reformer|Ajoelhe de frente para as molas, com as alças nas mãos.|Leve os braços esticados para trás e volte.|O tronco fica reto.
alongamento-de-posterior-no-reformer-reformer|Ajoelhe em uma perna, com o outro pé na barra.|Leve o carrinho para trás e segure.|Vá até um alongamento leve.
macaco-no-cadillac-cadillac|Deite com as mãos e os pés na barra de empurrar.|Estique as pernas e enrole o quadril.|Mantenha a barra presa pela corrente.
torre-no-cadillac-cadillac|Deite com os pés na barra de empurrar.|Suba o quadril uma parte por vez e desça.|A corrente de segurança fica presa.
gato-no-cadillac-cadillac|Ajoelhe com as mãos na barra.|Arredonde as costas empurrando a barra e estique.|O quadril fica sobre os joelhos.
pernas-em-bicicleta-nas-molas-cadillac|Deite com os pés nas molas.|Pedale no ar com controle.|A pelve fica parada.
triceps-na-cadeira-cadeira-wunda-chair|Sente na borda da cadeira, com as mãos no pedal.|Empurre o pedal para baixo e volte.|Os ombros ficam longe das orelhas.
afundo-na-cadeira-cadeira-wunda-chair|Um pé na cadeira e outro no pedal.|Suba com a perna de cima e desça devagar.|Segure nas alças.
panturrilha-na-cadeira-cadeira-wunda-chair|Fique em pé, com a ponta de um pé no pedal.|Empurre o pedal só com o tornozelo e volte.|O joelho fica parado.
`;
  /* outros nomes de cada exercício, usados só na busca */
  const OUTROS = `
supreto,supretoha,supino-reto-smith|bench press
supino-inclinado-barra,supinc,supino-inclinado-smith|incline bench press
supino-declinado-barra,supino-declinado-halteres|decline bench press
supmaq,supino-articulado-maquina|chest press
crucifixo-reto-halteres,crucifixo-inclinado-halteres|fly, flye
cruci|peck deck, pec deck, crucifixo máquina, fly máquina
cross,crossover-polia-media-polia-cabo,crossover-polia-baixa-polia-cabo|cable crossover, cruzamento de cabos
flexao|push up, flexão de solo, apoio
flexao-diamante-peso-corporal|diamond push up
flexao-de-joelhos-peso-corporal|knee push up
mergulho-nas-paralelas-peito-barra-fixa-paralelas,mergulho-nas-paralelas-triceps-barra-fixa-paralelas|dip, dips, paralela
mergass|assisted dip
mergulho-no-banco-banco|bench dip, tríceps banco
barrafixa|pull up, barra
gravitonbf|assisted pull up
muscle-up-barra-fixa-paralelas|muscle up
remada-australiana-invertida-barra-fixa-paralelas|inverted row, australian pull up
puxada|lat pulldown, puxada frente, pulley costas, puxador
puxada-com-triangulo-polia-cabo|puxada fechada, close grip pulldown
pulldown-bracos-estendidos-polia-cabo|straight arm pulldown
remcurv,remada-curvada-halteres|bent over row
remuni|serrote, one arm row, dumbbell row
rembaixa|seated row, remada sentada
remada-cavalinho-t-bar-landmine,remada-cavalinho-maquina-maquina|t bar row
remreneg|renegade row
desenv,desenvolvimento-militar-barra,desenvolvimento-sentado-barra|shoulder press, military press, overhead press
desenvmq|shoulder press máquina
desenvolvimento-arnold-halteres|arnold press
elevlat,elevacao-lateral-na-polia-polia-cabo,elevacao-lateral-maquina-maquina|lateral raise, abertura lateral
elevfront,elevacao-frontal-halteres|front raise
cruinv,crucifixo-invertido-halteres,crucifixo-invertido-na-polia-polia-cabo|reverse fly, voador inverso, posterior de ombro
face-pull-polia-cabo|puxada para o rosto, posterior de ombro
remada-alta-barra,remada-alta-halteres|upright row
rotacao-externa-na-polia-polia-cabo,rotacao-externa-halteres,rotacao-externa-com-elastico-elastico-miniband|external rotation, manguito rotador
parada-de-mao-na-parede-peso-corporal|handstand, bananeira
flexao-em-parada-de-mao-peso-corporal|handstand push up, hspu
encolhe,encolhimento-barra|shrug, trapézio
roscadir,rosca-direta-barra-ez|biceps curl, bíceps barra
rosca-alternada-halteres|alternating curl, bíceps halter
roscamar|hammer curl
scott,rosca-scott-barra-ez|preacher curl, banco scott
rosca-concentrada-halteres|concentration curl
rosca-inversa-barra-ez|reverse curl
pulley|pushdown, tríceps polia, tríceps barra
triceps-corda-polia-cabo|rope pushdown, tríceps polia
testa,triceps-testa-barra-ez,triceps-testa-halteres|skull crusher
frances,triceps-frances-barra-ez|overhead extension
triceps-coice-halteres|kickback
supino-pegada-fechada-barra|close grip bench press, supino fechado
suspensao-na-barra-dead-hang-barra-fixa-paralelas|pendurar na barra
agacha|back squat, squat
agachamento-frontal-barra|front squat
hack|hack squat, hack machine
agachamento-bulgaro-halteres,agachamento-bulgaro-peso-corporal|bulgarian split squat
agachapc|air squat
agachamento-na-parede-cadeirinha-peso-corporal|wall sit
legpress|leg 45, prensa
extensora|leg extension
afundo-halteres,afundo-peso-corporal|lunge, avanço, split squat
passada-avanco-caminhando-halteres,passadapc|walking lunge
subida-no-banco-step-up-halteres|step up
flexora|lying leg curl, flexora deitado
cadflex|seated leg curl, flexora sentado
stiff,stiff-halteres|stiff leg deadlift
levantamento-terra-romeno-barra|rdl, romanian deadlift
terra|deadlift
levantamento-terra-barra-hexagonal|trap bar deadlift
flexao-nordica-peso-corporal|nordic curl, nórdico
hipthrust,elevacao-pelvica-smith,hipmaq|hip thrust, elevação de quadril
ponte-de-gluteo-peso-corporal|glute bridge, elevação pélvica no chão
coice-na-polia-polia-cabo|cable kickback, glúteo na polia
adutora|adductor machine
abdutora|abductor machine
pantu,pantsent|calf raise, gêmeos
prancha|plank, abdominal isométrico
prancha-lateral-peso-corporal|side plank
supra|crunch, abdominal reto
abdominal-infra-peso-corporal|reverse crunch
abdominal-bicicleta-peso-corporal|bicycle crunch
rotacao-russa-peso-corporal,rotrussamb,rotacao-russa-anilha|russian twist
roda-abdominal-roda-abdominal|ab wheel, rollout
escalador|corrida na prancha
lenhador-na-polia-polia-cabo|woodchopper
hiperlomb|back extension, extensão lombar
kbswing|balanço com kettlebell
farmer,caminhada-do-fazendeiro-farmer-walk-kettlebell|farmers carry, hyrox
sledpush,puxar-treno-sled-pull-treno|hyrox
wallball|hyrox, bola na parede
polichinelo-peso-corporal|jumping jack
pularcorda|jump rope, corda
remoerg|rower, remo indoor, hyrox
bikeerg|bike, ergométrica
eliptico-transport-eliptico|elliptical
gato-camelo-peso-corporal|cat cow, gato e vaca
skierg-skierg|ski erg, esqui, simulador de esqui, hyrox
skierg-intervalado-skierg|ski erg, tiros no ski, hyrox
corrida-ao-ar-livre-peso-corporal|corrida na rua, running, cooper
caminhada-ao-ar-livre-peso-corporal|caminhada na rua, andar, walking
subir-escadas-peso-corporal|escada do prédio, stairs
burpee-com-salto-em-distancia-peso-corporal|burpee broad jump, hyrox
avanco-com-saco-de-areia-saco-de-areia|sandbag lunges, passada com sandbag, hyrox
agachamento-com-saco-de-areia-saco-de-areia|sandbag squat, sandbag
saco-de-areia-ao-ombro-saco-de-areia|sandbag to shoulder, sandbag
clean-com-saco-de-areia-saco-de-areia|sandbag clean, sandbag
caminhada-com-saco-de-areia-saco-de-areia|sandbag carry, bear hug carry
remada-com-saco-de-areia-saco-de-areia|sandbag row, sandbag
arrastar-treno-de-frente-treno|sled drag, trenó com cinto
wall-ball-sentado-na-caixa-medicine-ball|wall ball box, hyrox
agachamento-com-kettlebell-no-rack-kettlebell|front rack squat, agachamento frontal kettlebell
clean-and-press-kettlebell|clean e desenvolvimento
kettlebell-figura-8-kettlebell|figure eight, oito
caminhada-com-peso-de-um-lado-kettlebell|suitcase carry, mala
caminhada-com-peso-no-alto-kettlebell|overhead carry, waiter walk
caminhada-com-peso-no-rack-kettlebell|front rack carry
afundo-com-peso-no-alto-halteres|overhead lunge
subida-na-caixa-com-joelho-alto-caixa-pliometrica|step up com joelho, knee drive
salto-em-profundidade-caixa-pliometrica|drop jump, depth jump, pliometria
salto-lateral-sobre-a-caixa-caixa-pliometrica|lateral box jump
escada-de-agilidade-peso-corporal|agility ladder, coordenação
deslocamento-lateral-peso-corporal|lateral shuffle, passada lateral
agachamento-com-salto-e-giro-peso-corporal|180 jump squat, salto com giro
prancha-com-salto-de-pes-peso-corporal|plank jack, polichinelo na prancha
caminhada-do-caranguejo-peso-corporal|crab walk
prancha-do-urso-peso-corporal|bear plank, bear hold
chute-por-baixo-peso-corporal|kick through, animal flow
corda-naval-circulos-corda-naval|battle rope circles
corda-naval-com-agachamento-corda-naval|battle rope squat
arremesso-de-bola-para-tras-medicine-ball|overhead throw, lançamento
passe-de-bola-acima-da-cabeca-medicine-ball|soccer throw, overhead slam wall
puxada-de-arranco-snatch-high-pull-barra|high pull, snatch pull, puxada alta de lpo
split-jerk-barra|split jerk, arremesso
power-snatch-barra|arranco de potência, lpo
squat-clean-barra|clean completo, metida ao peito, lpo
cluster-barra|squat clean thruster
subir-na-corda-corda|rope climb, corda
caminhada-em-parada-de-mao-peso-corporal|handstand walk
chest-to-bar-barra-fixa-paralelas|c2b, barra no peito
ghd-sit-up-maquina|ghd, abdominal ghd
levantamento-terra-com-barra-e-remada-barra|deadlift row
virar-pneu-pneu|tire flip, pneu
marreta-no-pneu-pneu|sledgehammer
remada-nas-argolas-argolas|ring row
flexao-nas-argolas-argolas|ring push up
apoio-nas-argolas-argolas|ring support hold
mergulho-nas-argolas-argolas|ring dip
muscle-up-nas-argolas-argolas|ring muscle up
crucifixo-nas-argolas-argolas|ring fly
barra-fixa-nas-argolas-argolas|ring pull up
barra-escapular-barra-fixa-paralelas|scapular pull up, escápula, depressão escapular
barra-fixa-parada-no-alto-barra-fixa-paralelas|flexed arm hang, isometria na barra
barra-fixa-em-l-barra-fixa-paralelas|l pull up, l-sit pull up
barra-fixa-arqueiro-barra-fixa-paralelas|archer pull up
barra-fixa-com-um-braco-assistida-barra-fixa-paralelas|one arm pull up, uma mão
barra-fixa-comando-barra-fixa-paralelas|commando pull up
remada-australiana-com-pes-elevados-barra-fixa-paralelas|inverted row feet elevated
remada-na-mesa-peso-corporal|table row, remada em casa
remada-com-toalha-na-porta-peso-corporal|towel row, remada em casa
front-lever-grupado-barra-fixa-paralelas|tuck front lever
front-lever-barra-fixa-paralelas|alavanca frontal
back-lever-argolas|alavanca dorsal
skin-the-cat-argolas|german hang, giro nas argolas
prancha-inclinada-a-frente-peso-corporal|planche lean, pseudo planche
planche-grupada-peso-corporal|tuck planche
flexao-pseudo-planche-peso-corporal|pseudo planche push up
posicao-do-corvo-peso-corporal|crow pose, frog stand, bakasana
bandeira-humana-barra-fixa-paralelas|human flag, bandeira
flexao-na-parede-peso-corporal|wall push up
flexao-negativa-peso-corporal|eccentric push up
flexao-com-batida-no-ombro-peso-corporal|shoulder tap push up
flexao-hindu-peso-corporal|dive bomber, hindu push up
flexao-com-um-braco-peso-corporal|one arm push up
flexao-com-maos-elevadas-banco|deficit push up, paralelinhas
flexao-esfinge-peso-corporal|sphinx push up, extensão de tríceps no chão
flexao-pike-com-pes-elevados-banco|elevated pike push up
agachamento-no-banco-banco|box squat, sentar e levantar
agachamento-camarao-peso-corporal|shrimp squat
agachamento-cossaco-peso-corporal|cossack squat, cossaco
pistol-no-banco-banco|pistol box, agachamento unilateral no banco
agachamento-isometrico-a-uma-perna-peso-corporal|single leg wall sit
afundo-reverso-sem-carga-peso-corporal|reverse lunge
subida-no-banco-sem-carga-banco|step up
panturrilha-a-uma-perna-no-chao-peso-corporal|single leg calf raise
ponte-com-pes-elevados-banco|elevated glute bridge
caminhada-em-ponte-peso-corporal|hamstring walkout
prancha-reversa-peso-corporal|reverse plank
prancha-lateral-com-elevacao-de-quadril-peso-corporal|side plank dip
prancha-sobe-e-desce-peso-corporal|up down plank, plank to push up
prancha-body-saw-trx-suspensao|body saw, serra
ponte-de-ginastica-peso-corporal|bridge, wheel pose, arco
limpador-de-para-brisa-barra-fixa-paralelas|windshield wiper
limpador-de-para-brisa-no-chao-peso-corporal|floor windshield wiper
abdominal-sapo-peso-corporal|frog crunch, borboleta
toque-nos-calcanhares-peso-corporal|heel touch, alternate heel
canoinha-com-balanco-peso-corporal|hollow rock
super-homem-alternado-peso-corporal|alternating superman
remada-kroc-halteres|kroc row
remada-gorila-kettlebell|gorilla row
remada-alta-para-posterior-de-ombro-polia-cabo|rear delt row
remada-helms-halteres|helms row
puxada-com-pegada-neutra-polia-cabo|neutral grip pulldown
puxada-ajoelhado-com-dois-cabos-polia-cabo|half kneeling pulldown, double cable
levantamento-terra-com-deficit-barra|deficit deadlift
levantamento-terra-no-smith-smith|smith deadlift
terra-romeno-no-smith-smith|smith rdl, stiff no smith
terra-romeno-na-polia-polia-cabo|cable rdl, stiff na polia
terra-romeno-com-pe-atras-halteres|b stance rdl, kickstand
terra-com-halteres-halteres|dumbbell deadlift
bom-dia-sentado-barra|seated good morning
agachamento-com-barra-de-seguranca-barra|safety squat bar, ssb
agachamento-com-pausa-barra|pause squat
agachamento-caixa-com-barra-barra|box squat
agachamento-belt-maquina|belt squat, agachamento com cinto
agachamento-com-calcanhar-elevado-halteres|heel elevated squat, cyclist squat
agachamento-hack-reverso-maquina|reverse hack squat
leg-press-com-pes-altos-maquina|leg press para glúteo e posterior
leg-press-com-pes-afastados-maquina|leg press sumô
afundo-na-polia-polia-cabo|cable lunge
afundo-cruzado-halteres|curtsy lunge, reverência
afundo-com-pe-elevado-a-frente-halteres|front foot elevated split squat
descida-do-degrau-banco|step down
cadeira-extensora-com-pausa-maquina|leg extension pause
extensao-de-joelho-na-polia-polia-cabo|cable leg extension
flexao-de-joelho-na-polia-polia-cabo|cable leg curl, flexora na polia
flexora-com-halter-halteres|dumbbell leg curl
nordica-reversa-peso-corporal|reverse nordic curl
hip-thrust-a-uma-perna-banco|single leg hip thrust
hip-thrust-com-pe-a-frente-barra|b stance hip thrust
extensao-de-quadril-na-polia-em-pe-polia-cabo|cable hip extension
abducao-no-banco-inclinado-halteres|side lying abduction
abducao-sentado-com-miniband-elastico-miniband|seated band abduction
monster-walk-elastico-miniband|caminhada do monstro
aducao-com-bola-bola-suica|adductor squeeze
panturrilha-hack-maquina|hack calf raise
panturrilha-sentado-com-halteres-halteres|seated dumbbell calf raise
tibial-com-elastico-elastico-miniband|dorsiflexion, tibial anterior
tibial-na-maquina-maquina|tib raise, tibialis
desenvolvimento-z-barra|z press
desenvolvimento-atras-da-nuca-barra|behind the neck press
desenvolvimento-na-polia-polia-cabo|cable shoulder press
elevacao-lateral-sentado-halteres|seated lateral raise
elevacao-lateral-apoiado-halteres|leaning lateral raise
elevacao-lateral-lu-anilha|lu raise
crucifixo-invertido-com-elastico-elastico-miniband|band reverse fly
rotacao-interna-na-polia-polia-cabo|internal rotation, manguito rotador
rotacao-interna-com-elastico-elastico-miniband|internal rotation, manguito rotador
rotacao-externa-a-90-graus-polia-cabo|external rotation 90 90, manguito rotador
rotacao-cubana-halteres|cuban press
serratil-na-polia-polia-cabo|serratus punch, serrátil anterior
supino-com-pausa-barra|pause bench press
supino-com-apoio-alto-barra|board press
supino-com-halteres-juntos-halteres|squeeze press, hex press
supino-unilateral-na-maquina-maquina|single arm chest press
crucifixo-no-chao-halteres|floor fly
rosca-com-cabo-deitado-polia-cabo|lying cable curl
rosca-martelo-cruzada-halteres|cross body hammer curl
rosca-com-apoio-na-parede-barra-ez|strict curl
rosca-garcom-halteres|waiter curl
rosca-scott-com-halteres-martelo-halteres|hammer preacher curl
triceps-tate-halteres|tate press
triceps-frances-unilateral-halteres|single arm overhead extension
triceps-testa-na-polia-polia-cabo|cable skull crusher
triceps-cruzado-na-polia-polia-cabo|crossover triceps extension
triceps-kaz-smith|kaz press
rosca-inversa-na-polia-polia-cabo|reverse cable curl
hand-grip-peso-corporal|gripper, aperto de mão
pronacao-e-supinacao-halteres|pronation supination
desvio-lateral-do-punho-halteres|radial deviation
encolhimento-inclinado-halteres|chest supported shrug, trapézio médio
abdominal-na-polia-em-pe-polia-cabo|standing cable crunch
lenhador-invertido-na-polia-polia-cabo|cable lift, lenhador invertido
abdominal-obliquo-no-banco-romano-maquina|side bend roman chair
rotacao-de-tronco-na-maquina-maquina|torso rotation, rotary torso
hiperextensao-reversa-no-banco-banco|reverse hyper em casa
rolamento-para-tras-roll-over-peso-corporal|roll over
canivete-jackknife-peso-corporal|jackknife
tesoura-no-ar-scissors-peso-corporal|single straight leg stretch, scissors
descida-de-pernas-lower-lift-peso-corporal|double straight leg, lower lift
chute-de-uma-perna-single-leg-kick-peso-corporal|single leg kick
chute-de-duas-pernas-double-leg-kick-peso-corporal|double leg kick
puxada-de-pescoco-neck-pull-peso-corporal|neck pull
torcao-sentado-spine-twist-peso-corporal|spine twist
torcao-de-quadril-hip-twist-peso-corporal|hip circles, hip twist
leg-pull-de-costas-peso-corporal|leg pull back, leg pull supine
chute-ajoelhado-side-kick-kneeling-peso-corporal|kneeling side kick
bumerangue-boomerang-peso-corporal|boomerang
flexao-de-pilates-push-up-peso-corporal|pilates push up
elevacao-lateral-de-pernas-juntas-peso-corporal|double leg lift side
circulos-de-lado-peso-corporal|side leg circles
bicicleta-de-lado-peso-corporal|side bicycle
concha-no-solo-clam-peso-corporal|clam, clamshell
dardo-dart-peso-corporal|dart
inclinacao-de-pelve-pelvic-tilt-peso-corporal|pelvic tilt, báscula
descolamento-de-cabeca-chest-lift-peso-corporal|chest lift
chest-lift-com-rotacao-peso-corporal|chest lift rotation
ponte-com-marcha-peso-corporal|marching bridge
abertura-de-joelho-deitado-peso-corporal|knee fold, bent knee fallout
rolamento-de-parede-roll-down-peso-corporal|roll down
estrela-star-peso-corporal|star, side bend star
side-bend-peso-corporal|side bend pilates
aperto-do-anel-entre-os-joelhos-anel-magic-circle|magic circle, anel, flex ring
ponte-com-anel-anel-magic-circle|magic circle bridge
aperto-do-anel-com-os-bracos-anel-magic-circle|magic circle, anel
chest-lift-com-anel-anel-magic-circle|magic circle chest lift
perna-de-lado-com-anel-anel-magic-circle|magic circle side leg
cem-na-bola-bola-suica|hundred ball
passar-a-bola-bola-suica|ball pass
rolar-a-bola-a-frente-bola-suica|ball roll out
alongamento-sobre-a-bola-bola-suica|back extension stretch ball
equilibrio-no-rolo-rolo-foam-roller|foam roller march
ponte-no-rolo-rolo-foam-roller|foam roller bridge
cisne-no-rolo-rolo-foam-roller|foam roller swan
remada-sentada-com-elastico-rowing-elastico-miniband|band row pilates
abertura-de-perna-com-elastico-elastico-miniband|leg stretch band
footwork-no-reformer-reformer|reformer, trabalho de pés
panturrilha-no-reformer-reformer|running, reformer calf
hundred-no-reformer-reformer|cem no reformer
pes-nas-alcas-circulos-reformer|feet in straps, leg circles reformer
pes-nas-alcas-sapo-reformer|frog reformer
long-stretch-no-reformer-reformer|long stretch
elefante-no-reformer-reformer|elephant
alongamento-de-joelhos-no-reformer-reformer|knee stretch
afundo-no-reformer-reformer|scooter, eves lunge
remada-no-reformer-reformer|rowing
puxar-as-alcas-no-reformer-reformer|pulling straps
ponte-no-reformer-reformer|bridge reformer, bottom lift
sereia-no-reformer-reformer|mermaid reformer
splits-no-reformer-reformer|side splits
roll-down-no-cadillac-cadillac|roll back bar
pernas-nas-molas-no-cadillac-cadillac|leg springs
ponte-pendurada-no-cadillac-cadillac|hanging, half hanging
empurrar-a-barra-no-cadillac-cadillac|push through bar
bracos-nas-molas-no-cadillac-cadillac|arm springs, punching
pressao-de-pes-na-cadeira-cadeira-wunda-chair|wunda chair, footwork chair
subida-na-cadeira-cadeira-wunda-chair|step up chair, going up
pike-na-cadeira-cadeira-wunda-chair|pike chair, pull up chair
cisne-na-cadeira-cadeira-wunda-chair|swan chair
liberacao-de-quadriceps-com-rolo-rolo-foam-roller|foam roller, automassagem
liberacao-de-panturrilha-com-rolo-rolo-foam-roller|foam roller, automassagem
liberacao-de-posterior-com-rolo-rolo-foam-roller|foam roller, automassagem
liberacao-de-gluteo-com-rolo-rolo-foam-roller|foam roller, automassagem
liberacao-das-costas-com-rolo-rolo-foam-roller|foam roller, automassagem
liberacao-de-dorsal-com-rolo-rolo-foam-roller|foam roller lat, automassagem
extensao-toracica-no-rolo-rolo-foam-roller|thoracic extension
passar-a-linha-na-agulha-peso-corporal|thread the needle
anjo-na-parede-peso-corporal|wall angel, wall slide
alongamento-dormindo-de-lado-peso-corporal|sleeper stretch
mobilidade-de-punhos-no-chao-peso-corporal|wrist stretch, punho
circulos-de-quadril-peso-corporal|hip cars, hip circles
balanco-de-perna-a-frente-peso-corporal|leg swing, aquecimento
balanco-de-perna-de-lado-peso-corporal|lateral leg swing, aquecimento
alongamento-do-sofa-peso-corporal|couch stretch
balanco-de-adutores-ajoelhado-peso-corporal|adductor rock back
agachamento-com-rotacao-do-tronco-peso-corporal|deep squat rotation
corredor-com-alongamento-de-posterior-peso-corporal|runner stretch, lunge to hamstring
alongamento-em-pe-para-os-lados-peso-corporal|side bend stretch
alongamento-de-biceps-na-parede-peso-corporal|biceps stretch
alongamento-de-soleo-peso-corporal|soleus stretch
bebe-feliz-peso-corporal|happy baby
alongamento-de-pernas-afastadas-peso-corporal|straddle, pancake
pendurado-para-alongar-barra-fixa-paralelas|passive hang
respiracao-diafragmatica-peso-corporal|respiração, breathing, relaxar
alongamento-de-pescoco-a-frente-peso-corporal|neck stretch
retracao-de-queixo-peso-corporal|chin tuck, postura
cachorro-para-baixo-com-pedalada-peso-corporal|downward dog pedal
escorpiao-deitado-peso-corporal|scorpion stretch
supino-guilhotina-smith|guillotine press
desenvolvimento-bradford-barra|bradford press
supino-reto-pegada-aberta-barra|wide grip bench press
supino-reto-pegada-supinada-barra|reverse grip bench press
supino-com-barra-suica-barra|swiss bar bench press, football bar
supino-com-arco-barra|powerlifting bench, supino de competição
supino-com-elastico-na-barra-barra|banded bench press
supino-inclinado-pegada-neutra-halteres|neutral grip incline press
supino-inclinado-unilateral-halteres|single arm incline press
supino-inclinado-pegada-fechada-barra|close grip incline press
supino-alternado-halteres|alternating bench press
supino-na-bola-suica-bola-suica|swiss ball press
supino-na-ponte-halteres|glute bridge floor press
supino-no-chao-unilateral-kettlebell|single arm floor press
supino-com-meia-descida-barra|pin press, supino parcial
supino-reto-na-polia-polia-cabo|cable bench press
supino-inclinado-na-polia-polia-cabo|incline cable press
supino-inclinado-com-elastico-elastico-miniband|incline band press
supino-unilateral-com-elastico-elastico-miniband|single arm band press
crucifixo-unilateral-halteres|single arm fly
crucifixo-na-bola-suica-bola-suica|swiss ball fly
crossover-ajoelhado-polia-cabo|kneeling cable crossover
crossover-com-maos-cruzadas-polia-cabo|cross over cruzado
pullover-na-bola-suica-bola-suica|swiss ball pullover
pullover-com-elastico-elastico-miniband|band pullover
pullover-com-kettlebell-kettlebell|kettlebell pullover
supino-vertical-na-maquina-maquina|vertical chest press
flexao-com-peso-nas-costas-anilha|weighted push up
flexao-com-elastico-elastico-miniband|banded push up
remada-curvada-na-polia-polia-cabo|cable bent over row
remada-curvada-pegada-aberta-barra|wide grip bent over row
remada-yates-barra|yates row
remada-curvada-com-barra-ez-barra-ez|ez bar row
remada-com-barra-hexagonal-barra-hexagonal|trap bar row
remada-unilateral-no-landmine-landmine|landmine row
remada-unilateral-no-smith-smith|smith one arm row
remada-seal-com-barra-barra|seal row
remada-alternada-halteres|alternating row
remada-em-pe-na-polia-alta-polia-cabo|high cable row
remada-baixa-unilateral-sentado-polia-cabo|single arm seated row
remada-baixa-com-corda-polia-cabo|rope seated row
remada-ajoelhado-na-polia-polia-cabo|half kneeling row
remada-sentado-com-elastico-elastico-miniband|seated band row
remada-unilateral-com-elastico-elastico-miniband|single arm band row
remada-com-pausa-halteres|pause row
puxada-com-barra-reta-fechada-polia-cabo|close grip pulldown
puxada-com-barra-romana-polia-cabo|wide neutral pulldown, barra romana
puxada-com-corda-polia-cabo|rope pulldown
puxada-unilateral-supinada-polia-cabo|single arm supinated pulldown
pulldown-unilateral-braco-estendido-polia-cabo|single arm straight arm pulldown
pulldown-estendido-com-elastico-elastico-miniband|band straight arm pulldown
levantamento-terra-snatch-grip-barra|snatch grip deadlift
levantamento-terra-com-pausa-barra|pause deadlift
levantamento-terra-sumo-com-halteres-halteres|dumbbell sumo deadlift
levantamento-terra-sumo-com-kettlebell-kettlebell|kettlebell sumo deadlift
levantamento-terra-unilateral-kettlebell|single leg deadlift
levantamento-terra-mala-kettlebell|suitcase deadlift
levantamento-terra-com-elastico-elastico-miniband|band deadlift
levantamento-terra-com-medicine-ball-medicine-ball|medicine ball deadlift
levantamento-terra-landmine-landmine|landmine deadlift
terra-romeno-landmine-a-uma-perna-landmine|landmine single leg rdl
rack-pull-no-smith-smith|smith rack pull
bom-dia-com-elastico-elastico-miniband|band good morning
bom-dia-no-smith-smith|smith good morning
bom-dia-com-halter-halteres|dumbbell good morning
hiperextensao-com-peso-anilha|weighted back extension
hiperextensao-a-uma-perna-maquina|single leg back extension
desenvolvimento-sentado-pegada-neutra-halteres|neutral grip shoulder press
desenvolvimento-alternado-halteres|alternating shoulder press
desenvolvimento-ajoelhado-halteres|half kneeling press
desenvolvimento-com-duplo-kettlebell-kettlebell|double kettlebell press
desenvolvimento-kettlebell-invertido-kettlebell|bottoms up press
desenvolvimento-unilateral-com-halter-halteres|single arm dumbbell press
desenvolvimento-com-barra-hexagonal-barra-hexagonal|trap bar overhead press
desenvolvimento-smith-sentado-pela-frente-smith|smith shoulder press
desenvolvimento-landmine-ajoelhado-landmine|half kneeling landmine press
desenvolvimento-landmine-com-duas-maos-landmine|two hand landmine press
desenvolvimento-scott-halteres|scott press
elevacao-lateral-unilateral-halteres|single arm lateral raise
elevacao-lateral-com-kettlebell-kettlebell|kettlebell lateral raise
elevacao-lateral-com-anilha-anilha|plate lateral raise
elevacao-lateral-com-pausa-halteres|pause lateral raise
elevacao-lateral-21-halteres|21 lateral raise
elevacao-lateral-por-tras-na-polia-polia-cabo|behind the back cable raise
elevacao-lateral-cruzada-na-polia-polia-cabo|cable cross lateral raise
elevacao-frontal-alternada-halteres|alternating front raise
elevacao-frontal-inclinado-halteres|incline front raise
elevacao-frontal-com-elastico-elastico-miniband|band front raise
elevacao-frontal-com-barra-ez-barra-ez|ez bar front raise
elevacao-frontal-com-kettlebell-kettlebell|kettlebell front raise
volante-com-anilha-anilha|bus driver, plate steering
crucifixo-invertido-apoiado-halteres|chest supported reverse fly
crucifixo-invertido-unilateral-na-polia-polia-cabo|single arm cable rear delt fly
crucifixo-invertido-deitado-de-lado-halteres|side lying rear delt fly
face-pull-com-elastico-elastico-miniband|band face pull
face-pull-ajoelhado-polia-cabo|kneeling face pull
remada-alta-com-kettlebell-kettlebell|kettlebell upright row
remada-alta-com-elastico-elastico-miniband|band upright row
remada-alta-no-smith-smith|smith upright row
elevacao-em-y-com-halteres-halteres|y raise
elevacao-em-y-na-polia-polia-cabo|cable y raise
encolhimento-por-tras-barra|behind the back shrug
encolhimento-com-kettlebell-kettlebell|kettlebell shrug
encolhimento-com-elastico-elastico-miniband|band shrug
encolhimento-unilateral-halteres|single arm shrug
encolhimento-acima-da-cabeca-barra|overhead shrug
rosca-direta-com-halteres-halteres|dumbbell curl
rosca-direta-pegada-aberta-barra|wide grip curl
rosca-direta-pegada-fechada-barra|close grip curl
rosca-direta-no-smith-smith|smith curl, drag curl smith
rosca-com-anilha-anilha|plate curl
rosca-com-pausa-halteres|pause curl
rosca-negativa-barra|eccentric curl
rosca-sentado-halteres|seated curl
rosca-martelo-com-barra-neutra-barra|hammer bar curl
rosca-martelo-inclinada-halteres|incline hammer curl
rosca-martelo-com-kettlebell-kettlebell|kettlebell hammer curl
rosca-martelo-com-elastico-elastico-miniband|band hammer curl
rosca-scott-com-barra-barra|barbell preacher curl
rosca-scott-na-polia-polia-cabo|cable preacher curl
rosca-spider-com-halteres-halteres|dumbbell spider curl
rosca-concentrada-na-polia-polia-cabo|cable concentration curl
rosca-com-corda-na-polia-alta-ajoelhado-polia-cabo|high cable curl
rosca-com-toalha-peso-corporal|towel curl, rosca em casa
rosca-isometrica-na-parede-halteres|isometric curl hold
triceps-pulley-barra-v-polia-cabo|v bar pushdown
triceps-corda-unilateral-polia-cabo|single arm rope pushdown
triceps-frances-sentado-com-dois-halteres-halteres|two dumbbell overhead extension
triceps-frances-na-polia-baixa-polia-cabo|low cable overhead extension
triceps-frances-com-elastico-elastico-miniband|band overhead extension
triceps-frances-com-kettlebell-kettlebell|kettlebell overhead extension
triceps-testa-inclinado-barra-ez|incline skull crusher
triceps-testa-declinado-barra-ez|decline skull crusher
triceps-testa-no-chao-halteres|floor skull crusher
triceps-testa-com-kettlebell-kettlebell|kettlebell skull crusher
triceps-coice-com-os-dois-bracos-halteres|double arm kickback
triceps-coice-com-elastico-elastico-miniband|band kickback
triceps-coice-com-kettlebell-kettlebell|kettlebell kickback
supino-fechado-com-halteres-halteres|close grip dumbbell press
supino-fechado-com-elastico-elastico-miniband|band close grip press
mergulho-entre-bancos-com-peso-anilha|weighted bench dip
mergulho-com-peso-barra-fixa-paralelas|weighted dip, mergulho lastrado
barra-fixa-com-peso-barra-fixa-paralelas|weighted pull up, barra lastrada
rosca-punho-por-tras-barra|behind the back wrist curl
rosca-punho-com-elastico-elastico-miniband|band wrist curl
rosca-punho-inversa-com-halteres-halteres|dumbbell reverse wrist curl
rosca-punho-inversa-na-polia-polia-cabo|cable reverse wrist curl
rosca-inversa-com-halteres-halteres|dumbbell reverse curl
rosca-inversa-com-elastico-elastico-miniband|band reverse curl
extensao-dos-dedos-com-elastico-elastico-miniband|finger extension
suspensao-com-toalha-barra-fixa-paralelas|towel hang
segurar-barra-pesada-barra|barbell hold, grip
agachamento-livre-barra-baixa-barra|low bar squat
agachamento-1-e-meio-barra|one and a half squat
agachamento-lento-barra|tempo squat
agachamento-frontal-com-halteres-halteres|dumbbell front squat
agachamento-frontal-no-smith-smith|smith front squat
agachamento-sumo-com-barra-barra|barbell sumo squat
agachamento-sumo-no-smith-smith|smith sumo squat
agachamento-sumo-na-polia-polia-cabo|cable sumo squat
agachamento-sumo-no-step-kettlebell|deficit sumo squat
agachamento-com-halteres-ao-lado-halteres|dumbbell squat
agachamento-com-barra-hexagonal-barra-hexagonal|trap bar squat
agachamento-goblet-com-pausa-kettlebell|pause goblet squat
agachamento-com-miniband-elastico-miniband|banded squat
agachamento-na-bola-bola-suica|wall ball squat, agachamento na parede com bola
agachamento-a-uma-perna-no-smith-smith|smith single leg squat
agachamento-bulgaro-com-barra-barra|barbell bulgarian split squat
agachamento-bulgaro-com-kettlebell-kettlebell|goblet bulgarian split squat
agachamento-bulgaro-no-trx-trx-suspensao|trx bulgarian split squat
agachamento-bulgaro-para-gluteo-halteres|glute bulgarian split squat
agachamento-cossaco-com-peso-kettlebell|goblet cossack squat
agachamento-jefferson-barra|jefferson squat, jefferson deadlift
agachamento-hack-com-barra-barra|barbell hack squat
agachamento-em-v-na-maquina-maquina|v squat
leg-press-com-pes-juntos-maquina|narrow leg press
leg-press-com-pes-baixos-maquina|low foot leg press
afundo-com-kettlebell-kettlebell|goblet lunge
afundo-reverso-com-barra-barra|barbell reverse lunge
afundo-reverso-no-smith-smith|smith reverse lunge
afundo-reverso-com-deficit-halteres|deficit reverse lunge
afundo-parado-com-kettlebell-kettlebell|goblet split squat
afundo-parado-com-barra-barra|barbell split squat
afundo-lateral-com-kettlebell-kettlebell|goblet lateral lunge
afundo-lateral-no-deslizante-peso-corporal|sliding lateral lunge
afundo-com-rotacao-medicine-ball|lunge twist
passada-com-barra-barra|barbell walking lunge
passada-com-kettlebell-no-alto-kettlebell|overhead walking lunge
passada-para-tras-peso-corporal|backward walking lunge
subida-no-banco-com-barra-barra|barbell step up
subida-no-banco-com-kettlebell-kettlebell|goblet step up
subida-lateral-no-banco-halteres|lateral step up
subida-cruzada-no-banco-halteres|crossover step up
extensora-com-elastico-em-pe-elastico-miniband|terminal knee extension, tke
cadeira-extensora-isometrica-maquina|isometric leg extension
cadeira-extensora-21-maquina|21 leg extension
cadeira-extensora-com-pes-para-fora-maquina|toes out leg extension
mesa-flexora-unilateral-maquina|single leg lying curl
cadeira-flexora-unilateral-maquina|single leg seated curl
mesa-flexora-com-pausa-maquina|pause leg curl
flexora-no-deslizante-peso-corporal|slider leg curl
flexora-a-uma-perna-na-bola-bola-suica|single leg swiss ball curl
nordica-assistida-com-elastico-elastico-miniband|band assisted nordic curl
glute-ham-raise-maquina|ghr, ghd
elevacao-pelvica-com-elastico-elastico-miniband|band hip thrust
elevacao-pelvica-com-kettlebell-kettlebell|kettlebell hip thrust
elevacao-pelvica-com-pausa-barra|pause hip thrust
elevacao-pelvica-aberta-halteres|sumo hip thrust
elevacao-pelvica-na-extensora-maquina|leg extension hip thrust
ponte-com-barra-no-chao-barra|barbell glute bridge
ponte-com-kettlebell-kettlebell|kettlebell glute bridge
ponte-com-abducao-elastico-miniband|glute bridge abduction
ponte-com-calcanhares-longe-peso-corporal|long lever bridge
frog-pump-com-peso-halteres|weighted frog pump
coice-no-smith-smith|smith donkey kick
coice-na-polia-com-joelho-dobrado-polia-cabo|cable donkey kick
coice-em-pe-com-elastico-elastico-miniband|standing band kickback
coice-diagonal-na-polia-polia-cabo|diagonal cable kickback
pull-through-com-elastico-elastico-miniband|band pull through
cadeira-abdutora-com-tronco-inclinado-maquina|leaning abductor machine
abducao-deitado-com-miniband-elastico-miniband|side lying band abduction
fire-hydrant-com-miniband-elastico-miniband|band fire hydrant
caminhada-para-frente-com-miniband-elastico-miniband|banded forward walk
elevacao-de-quadril-em-pe-hip-hike-banco|hip hike, queda de quadril
aducao-deitado-com-peso-anilha|weighted side lying adduction
aducao-em-pe-com-miniband-elastico-miniband|band standing adduction
prancha-de-copenhague-com-joelho-banco|short lever copenhagen
panturrilha-em-pe-com-halteres-halteres|dumbbell calf raise
panturrilha-em-pe-a-uma-perna-na-maquina-maquina|single leg machine calf raise
panturrilha-no-hack-a-uma-perna-maquina|single leg hack calf
panturrilha-com-elastico-elastico-miniband|band calf raise, flexão plantar
panturrilha-no-smith-sentado-smith|smith seated calf raise
panturrilha-com-joelho-dobrado-peso-corporal|bent knee calf raise, sóleo
panturrilha-em-pe-com-pausa-maquina|pause calf raise
caminhada-na-ponta-dos-pes-halteres|tiptoe farmer walk
caminhada-nos-calcanhares-peso-corporal|heel walk, tibial
abdominal-supra-na-polia-deitado-polia-cabo|lying cable crunch
abdominal-com-halter-no-peito-halteres|dumbbell crunch
abdominal-canivete-com-peso-halteres|weighted v up
abdominal-declinado-com-peso-anilha|weighted decline sit up
abdominal-infra-na-polia-polia-cabo|cable reverse crunch
elevacao-de-pernas-com-peso-barra-fixa-paralelas|weighted leg raise
elevacao-de-joelhos-com-giro-barra-fixa-paralelas|oblique knee raise
flexao-lateral-na-polia-polia-cabo|cable side bend
flexao-lateral-com-kettlebell-kettlebell|kettlebell side bend
rotacao-na-polia-polia-cabo|cable rotation
rotacao-com-elastico-elastico-miniband|band rotation
lenhador-com-elastico-elastico-miniband|band wood chop
lenhador-com-halter-halteres|dumbbell wood chop
pallof-ajoelhado-polia-cabo|half kneeling pallof
pallof-acima-da-cabeca-polia-cabo|overhead pallof press
roda-abdominal-com-barra-barra|barbell rollout
prancha-com-remada-na-polia-polia-cabo|plank cable row
prancha-com-arrasto-de-peso-kettlebell|plank pull through
bird-dog-com-remada-halteres|bird dog row
dead-bug-com-peso-halteres|weighted dead bug
dead-bug-com-elastico-elastico-miniband|band dead bug
flexao-com-pausa-peso-corporal|pause push up
flexao-alternada-na-bola-medicine-ball|medicine ball push up
flexao-com-joelho-ao-lado-peso-corporal|spiderman push up
flexao-com-rotacao-peso-corporal|t push up, rotational push up
flexao-com-mao-solta-peso-corporal|hand release push up
flexao-fechada-peso-corporal|close grip push up
flexao-em-degraus-peso-corporal|staggered push up
flexao-a-uma-perna-peso-corporal|single leg push up
flexao-com-pes-na-bola-bola-suica|feet on ball push up
flexao-com-batida-nas-coxas-peso-corporal|superman push up, explosive push up
flexao-escapular-peso-corporal|scapular push up
flexao-com-maos-para-tras-peso-corporal|maltese push up
flexao-em-parada-de-mao-com-deficit-peso-corporal|deficit handstand push up
parada-de-mao-livre-peso-corporal|freestanding handstand
parada-de-cabeca-peso-corporal|headstand
parada-de-mao-de-barriga-para-a-parede-peso-corporal|chest to wall handstand
toque-no-ombro-em-parada-de-mao-peso-corporal|handstand shoulder tap
pike-isometrico-peso-corporal|pike hold
barra-fixa-com-pausa-barra-fixa-paralelas|pause pull up
barra-fixa-lenta-barra-fixa-paralelas|tempo pull up
barra-fixa-fechada-barra-fixa-paralelas|close grip pull up
barra-fixa-pegada-mista-barra-fixa-paralelas|mixed grip pull up
barra-fixa-maquina-de-escrever-barra-fixa-paralelas|typewriter pull up
barra-fixa-com-toalha-barra-fixa-paralelas|towel pull up
barra-fixa-em-volta-ao-mundo-barra-fixa-paralelas|around the world pull up
barra-fixa-explosiva-barra-fixa-paralelas|high pull up, explosive pull up
barra-fixa-com-palma-barra-fixa-paralelas|clapping pull up
barra-fixa-com-um-braco-barra-fixa-paralelas|one arm pull up
suspensao-ativa-barra-fixa-paralelas|active hang
suspensao-com-um-braco-barra-fixa-paralelas|one arm hang
suspensao-supinada-em-90-graus-barra-fixa-paralelas|90 degree hold
rosca-na-barra-fixa-barra-fixa-paralelas|bodyweight curl
triceps-na-barra-baixa-barra-fixa-paralelas|bodyweight skull crusher
triceps-esfinge-no-banco-banco|bench triceps extension
mergulho-com-pausa-barra-fixa-paralelas|pause dip
mergulho-com-elastico-barra-fixa-paralelas|assisted dip
mergulho-negativo-barra-fixa-paralelas|negative dip
mergulho-na-barra-reta-barra-fixa-paralelas|straight bar dip
mergulho-coreano-barra-fixa-paralelas|korean dip
apoio-nas-paralelas-barra-fixa-paralelas|support hold
caminhada-nas-paralelas-barra-fixa-paralelas|parallel bar walk
l-sit-grupado-barra-fixa-paralelas|tuck l sit
v-sit-peso-corporal|v sit
manna-grupada-peso-corporal|manna
front-lever-a-uma-perna-barra-fixa-paralelas|one leg front lever
front-lever-com-pernas-abertas-barra-fixa-paralelas|straddle front lever
remada-em-front-lever-grupado-barra-fixa-paralelas|front lever row
descida-em-front-lever-barra-fixa-paralelas|front lever negative
back-lever-grupado-argolas|tuck back lever
planche-avancada-grupada-peso-corporal|advanced tuck planche
planche-com-pernas-abertas-peso-corporal|straddle planche
sapo-em-equilibrio-peso-corporal|frog stand
bandeira-humana-grupada-barra-fixa-paralelas|tuck human flag
dragon-flag-com-joelhos-dobrados-banco|tuck dragon flag
crucifixo-no-trx-trx-suspensao|trx fly
crucifixo-invertido-no-trx-trx-suspensao|trx reverse fly
face-pull-no-trx-trx-suspensao|trx face pull
remada-no-trx-com-uma-mao-trx-suspensao|single arm trx row
mergulho-no-trx-trx-suspensao|trx dip
afundo-no-trx-trx-suspensao|trx lunge
pistol-no-trx-trx-suspensao|trx pistol squat
salto-no-trx-trx-suspensao|trx jump squat
ponte-no-trx-trx-suspensao|trx bridge
escalador-no-trx-trx-suspensao|trx mountain climber
prancha-lateral-no-trx-trx-suspensao|trx side plank
roda-no-trx-trx-suspensao|trx fallout
agachamento-isometrico-na-meia-ponta-peso-corporal|wall sit calf raise
agachamento-com-pes-juntos-peso-corporal|close stance squat
agachamento-sumo-sem-carga-peso-corporal|bodyweight sumo squat
agachamento-com-pulso-peso-corporal|pulse squat
agachamento-dragao-peso-corporal|dragon squat
agachamento-sissy-assistido-peso-corporal|assisted sissy squat
agachamento-patinador-peso-corporal|skater squat
nordica-inversa-assistida-elastico-miniband|assisted reverse nordic
afundo-cruzado-peso-corporal|curtsy lunge, afundo reverência
afundo-relogio-peso-corporal|clock lunge
afundo-com-joelho-alto-peso-corporal|reverse lunge knee drive
afundo-com-pulso-peso-corporal|pulse lunge
ajoelhar-e-levantar-peso-corporal|kneel to stand, tall kneeling squat
subida-no-banco-com-corrida-banco|toe taps, step jump
ponte-isometrica-a-uma-perna-peso-corporal|single leg bridge hold
ponte-na-ponta-dos-pes-peso-corporal|heels up bridge
ponte-com-joelho-no-peito-peso-corporal|cook hip lift
elevacao-de-perna-em-quatro-apoios-peso-corporal|straight leg kickback
circulos-em-quatro-apoios-peso-corporal|hip circles quadruped
coice-de-sapo-banco|reverse frog
elevacao-lateral-de-perna-em-pe-peso-corporal|standing leg raise
isometria-de-adutores-com-bola-bola-suica|adductor squeeze
panturrilha-no-agachamento-peso-corporal|squat calf raise
panturrilha-com-salto-baixo-peso-corporal|ankle hops
tibial-sentado-com-elastico-elastico-miniband|banded tibialis raise
prancha-com-pes-elevados-banco|feet elevated plank
prancha-com-elevacao-de-perna-peso-corporal|plank leg lift
prancha-com-braco-a-frente-peso-corporal|plank reach
prancha-com-joelho-ao-cotovelo-peso-corporal|spider plank
prancha-com-abertura-de-pes-peso-corporal|plank step out
prancha-estrela-peso-corporal|star plank
prancha-lateral-com-giro-peso-corporal|side plank rotation
prancha-lateral-de-joelhos-peso-corporal|knee side plank
prancha-de-joelhos-peso-corporal|knee plank
prancha-rkc-peso-corporal|rkc plank
prancha-com-alavanca-longa-peso-corporal|long lever plank
prancha-com-remo-dos-pes-peso-corporal|sliding pike
tesoura-vertical-peso-corporal|scissor kicks vertical
batida-de-pernas-deitado-peso-corporal|flutter kicks
abdominal-com-pernas-para-o-alto-peso-corporal|toe touch crunch, vertical leg crunch
abdominal-reverso-com-elevacao-peso-corporal|leg raise hip lift
abdominal-v-alternado-peso-corporal|single leg v up
abdominal-borboleta-peso-corporal|butterfly sit up
abdominal-cotovelo-no-joelho-peso-corporal|cross body crunch
abdominal-em-pe-peso-corporal|standing crunch
sentar-e-recolher-banco|seated knee tuck
vacuo-abdominal-peso-corporal|stomach vacuum
canoinha-grupada-peso-corporal|tuck hollow hold
arco-e-canoa-peso-corporal|hollow to arch roll
super-homem-isometrico-peso-corporal|superman hold
nadador-no-chao-peso-corporal|swimmer, floor angel
y-t-w-no-chao-peso-corporal|ytw raises
pendurado-em-meia-volta-barra-fixa-paralelas|hanging knee circles
elevacao-de-perna-alternada-na-barra-barra-fixa-paralelas|hanging single leg raise
bicicleta-na-barra-barra-fixa-paralelas|hanging bicycle
l-na-barra-barra-fixa-paralelas|hanging l sit
agachamento-frontal-do-cross-barra|front squat crossfit
clean-com-duplo-kettlebell-kettlebell|double kettlebell clean
swing-com-duplo-kettlebell-kettlebell|double kettlebell swing
snatch-com-pausa-no-alto-kettlebell|kettlebell snatch hold
thruster-com-um-braco-kettlebell|single arm thruster
thruster-com-medicine-ball-medicine-ball|med ball thruster
agachamento-com-bola-e-giro-medicine-ball|squat twist
agachamento-com-peso-no-alto-e-halter-halteres|single arm overhead squat
terra-e-remada-com-kettlebell-kettlebell|deadlift row
agachar-e-pressionar-com-halteres-halteres|squat to press
rosca-e-desenvolvimento-halteres|curl to press
afundo-com-rosca-halteres|lunge curl
afundo-com-desenvolvimento-halteres|lunge press
agachamento-com-elevacao-frontal-halteres|squat front raise
remada-e-triceps-coice-halteres|row kickback
complexo-com-barra-barra|barbell complex
complexo-com-kettlebell-kettlebell|kettlebell flow
bear-complex-barra|bear complex
hang-snatch-com-halter-halteres|hang dumbbell snatch
clean-e-jerk-com-halteres-halteres|dumbbell clean and jerk
muscle-clean-barra|muscle clean
muscle-snatch-barra|muscle snatch
puxada-de-clean-clean-pull-barra|clean pull
drop-snatch-barra|snatch balance, drop snatch
agachamento-overhead-com-bastao-peso-corporal|pvc overhead squat
thruster-com-saco-de-areia-saco-de-areia|sandbag thruster
afundo-com-saco-no-ombro-saco-de-areia|sandbag shoulder lunge
terra-com-saco-de-areia-saco-de-areia|sandbag deadlift
saco-de-areia-por-cima-do-ombro-saco-de-areia|sandbag over shoulder
rotacao-com-saco-de-areia-saco-de-areia|sandbag rotation
arrasto-de-saco-em-prancha-saco-de-areia|sandbag drag
carregar-pedra-atlas-stone-pedra-atlas-stone|atlas stone, strongman
levantar-tora-log-press-tora-log|log press, strongman
caminhada-yoke-yoke|yoke walk, strongman
segurar-em-cruz-crucifix-hold-halteres|crucifix hold
caminhada-do-fazendeiro-com-barra-hexagonal-barra-hexagonal|trap bar carry
caminhada-com-anilhas-na-pinca-anilha|plate pinch carry
caminhada-cruzada-com-peso-kettlebell|cross body carry
caminhada-abracando-halter-halteres|goblet carry
salto-na-caixa-a-uma-perna-caixa-pliometrica|single leg box jump
salto-na-caixa-sentado-caixa-pliometrica|seated box jump
salto-na-caixa-com-peso-caixa-pliometrica|weighted box jump
subida-na-caixa-explosiva-caixa-pliometrica|explosive step up
descida-lenta-da-caixa-caixa-pliometrica|eccentric step down
saltos-sobre-barreiras-peso-corporal|hurdle jumps
salto-a-uma-perna-no-lugar-peso-corporal|single leg hop
salto-lateral-a-uma-perna-peso-corporal|single leg lateral hop
salto-com-joelho-alto-power-skip-peso-corporal|power skip
passadas-saltadas-bounding-peso-corporal|bounding
agachamento-isometrico-com-salto-peso-corporal|squat jump pause
salto-com-barra-hexagonal-barra-hexagonal|trap bar jump
polichinelo-com-agachamento-peso-corporal|squat jack
polichinelo-frontal-peso-corporal|seal jack
meio-polichinelo-sem-salto-peso-corporal|step jack, low impact
burpee-sem-salto-peso-corporal|step back burpee
burpee-com-barra-fixa-barra-fixa-paralelas|burpee pull up
burpee-com-escalador-peso-corporal|burpee mountain climber
burpee-lateral-peso-corporal|lateral burpee
burpee-com-remada-halteres|burpee row
escalador-cruzado-peso-corporal|cross body mountain climber
escalador-lento-peso-corporal|slow mountain climber
escalador-com-deslizante-peso-corporal|slider mountain climber
caminhada-do-urso-para-o-lado-peso-corporal|lateral bear crawl
caminhada-do-urso-para-tras-peso-corporal|backward bear crawl
caminhada-do-crocodilo-peso-corporal|crocodile walk, lizard crawl
caminhada-do-pato-peso-corporal|duck walk
caminhada-da-foca-peso-corporal|seal walk
salto-do-sapo-peso-corporal|frog jump
rolamento-e-levantar-peso-corporal|rock and stand
giro-do-escorpiao-em-pe-peso-corporal|kick through flow, animal flow
corda-naval-ondas-para-fora-corda-naval|battle rope outside waves
corda-naval-com-polichinelo-corda-naval|battle rope jacks
corda-naval-com-afundo-corda-naval|battle rope lunge
corda-naval-sentado-corda-naval|seated battle rope
corda-naval-em-prancha-corda-naval|plank battle rope
slam-ball-com-burpee-slam-ball|slam ball burpee
slam-ball-lateral-slam-ball|side slam
arremesso-ajoelhado-medicine-ball|kneeling chest pass
arremesso-para-o-alto-medicine-ball|overhead toss
abdominal-com-passe-de-bola-medicine-ball|sit up throw
passe-lateral-ajoelhado-medicine-ball|kneeling side throw
empurrar-treno-baixo-treno|low sled push
remada-no-treno-treno|sled row
treno-com-corda-treno|hand over hand sled pull
arrastar-treno-de-lado-treno|lateral sled drag
salto-no-pneu-pneu|tire jump
escada-de-agilidade-um-pe-peso-corporal|agility ladder one foot
escada-de-agilidade-dentro-e-fora-peso-corporal|agility ladder icky shuffle, in out
corrida-em-zigue-zague-peso-corporal|zig zag run, cone drill
teste-em-t-peso-corporal|t drill
corrida-parada-com-bracos-peso-corporal|fast feet, high knees
calcanhar-no-gluteo-peso-corporal|butt kicks
sombra-de-boxe-peso-corporal|shadow boxing
chute-frontal-peso-corporal|front kick
sit-up-na-corda-corda|rope lay to stand
salto-de-corda-alternado-corda-de-pular|boxer step, alternate rope jump
salto-de-corda-cruzado-corda-de-pular|criss cross rope
alongamento-de-gluteo-sentado-peso-corporal|seated figure four
alongamento-de-gluteo-cruzado-sentado-peso-corporal|seated spinal twist
alongamento-do-trato-iliotibial-peso-corporal|it band stretch
alongamento-de-posterior-em-pe-peso-corporal|standing hamstring stretch
alongamento-de-posterior-deitado-com-faixa-elastico-miniband|supine hamstring stretch
alongamento-de-quadriceps-deitado-de-lado-peso-corporal|side lying quad stretch
alongamento-de-quadriceps-de-brucos-elastico-miniband|prone quad stretch
alongamento-de-adutores-em-pe-peso-corporal|standing adductor stretch, side lunge stretch
alongamento-de-adutores-na-parede-peso-corporal|wall straddle
pernas-na-parede-peso-corporal|legs up the wall, relaxar
afundo-com-braco-no-alto-peso-corporal|lunge side bend
lagarto-lizard-peso-corporal|lizard pose
meia-espacate-peso-corporal|half split
espacate-frontal-peso-corporal|front split
espacate-lateral-peso-corporal|side split, middle split
panqueca-sentado-peso-corporal|pancake stretch
alongamento-de-peitoral-no-chao-peso-corporal|floor chest stretch
alongamento-de-peitoral-no-batente-peso-corporal|doorway stretch
abrir-o-peito-com-as-maos-atras-peso-corporal|chest opener
alongamento-de-ombro-com-toalha-peso-corporal|towel shoulder stretch
alongamento-de-ombro-no-banco-banco|bench shoulder stretch
alongamento-de-trapezio-com-mao-peso-corporal|upper trap stretch
alongamento-da-escapula-peso-corporal|levator scapulae stretch
circulos-de-pescoco-em-meia-lua-peso-corporal|neck half circles
circulos-de-ombro-peso-corporal|shoulder rolls
circulos-de-punho-peso-corporal|wrist circles
extensao-de-punho-em-quatro-apoios-peso-corporal|wrist extension stretch
abrir-e-fechar-as-maos-peso-corporal|finger stretch
circulos-de-tornozelo-peso-corporal|ankle circles
alongamento-do-tibial-peso-corporal|tibialis stretch
alongamento-da-sola-do-pe-peso-corporal|toe stretch, fáscia plantar
rolar-a-bolinha-no-pe-peso-corporal|plantar release
descida-do-calcanhar-no-degrau-peso-corporal|heel drop stretch
rotacao-de-tronco-em-pe-peso-corporal|torso twist
rotacao-toracica-em-quatro-apoios-peso-corporal|quadruped thoracic rotation
rotacao-toracica-no-agachamento-peso-corporal|squat t spine rotation
inclinacao-de-pelve-em-pe-peso-corporal|standing pelvic tilt
joelho-ao-peito-alternado-peso-corporal|single knee to chest
torcao-com-pernas-cruzadas-peso-corporal|crossed leg twist
limpador-de-para-brisa-sentado-peso-corporal|seated windshield wiper
rotacao-de-quadril-em-pe-car-peso-corporal|hip car, controlled rotation
rotacao-de-ombro-controlada-car-peso-corporal|shoulder car
agachamento-com-apoio-e-balanco-peso-corporal|squat rock
tornozelo-ajoelhado-com-peso-kettlebell|weighted ankle stretch
bom-dia-sem-carga-peso-corporal|bodyweight good morning
caminhada-com-chute-reto-peso-corporal|frankenstein walk, toy soldier
caminhada-abracando-o-joelho-peso-corporal|knee hug walk
caminhada-com-quadriceps-peso-corporal|walking quad stretch
liberacao-de-adutores-com-rolo-rolo-foam-roller|adductor foam roll
liberacao-da-lateral-da-coxa-com-rolo-rolo-foam-roller|it band foam roll
liberacao-do-tibial-com-rolo-rolo-foam-roller|tibialis foam roll
liberacao-de-peitoral-com-bolinha-peso-corporal|chest ball release
liberacao-de-trapezio-com-bolinha-peso-corporal|trap ball release
guerreiro-i-peso-corporal|warrior 1, ioga
guerreiro-ii-peso-corporal|warrior 2, ioga
guerreiro-iii-peso-corporal|warrior 3, ioga
triangulo-peso-corporal|triangle pose, ioga
arvore-peso-corporal|tree pose, ioga, equilíbrio
cadeira-de-ioga-peso-corporal|chair pose, ioga
saudacao-ao-sol-peso-corporal|sun salutation, ioga
camelo-peso-corporal|camel pose, ioga
arco-deitado-peso-corporal|bow pose, ioga
arado-peso-corporal|plow pose, ioga
vela-peso-corporal|shoulder stand, ioga
esfinge-peso-corporal|sphinx pose, ioga
dobra-a-frente-em-pe-peso-corporal|forward fold, ioga
relaxamento-final-peso-corporal|savasana, ioga, relaxar
corrida-em-subida-peso-corporal|hill run
corrida-leve-peso-corporal|easy run, trote
corrida-intercalada-com-caminhada-peso-corporal|run walk
tiros-de-corrida-peso-corporal|sprints
corrida-de-ritmo-peso-corporal|tempo run
corrida-na-areia-peso-corporal|beach run
caminhada-com-mochila-peso-corporal|rucking
trilha-peso-corporal|hiking
caminhada-nordica-peso-corporal|nordic walking
bicicleta-ao-ar-livre-bicicleta|cycling, pedalar
subida-de-bicicleta-bicicleta|hill climb bike
tabata-na-bicicleta-bicicleta|tabata bike
bicicleta-com-uma-perna-bicicleta|single leg cycling
remo-longo-remo-ergometro|long row
remo-so-com-as-pernas-remo-ergometro|legs only row
eliptico-de-costas-eliptico|reverse elliptical
esteira-de-costas-esteira|backward treadmill walk
esteira-12-3-30-esteira|12 3 30, caminhada inclinada
esteira-desligada-esteira|deadmill sprint
escada-de-dois-em-dois-escada|double step stairmaster
tiros-na-escada-escada|stair sprints
corda-em-ritmo-leve-corda-de-pular|easy jump rope
corda-com-joelho-alto-corda-de-pular|high knee jump rope
corda-a-uma-perna-corda-de-pular|single leg jump rope
natacao-livre-peso-corporal|swimming, crawl
corrida-na-agua-peso-corporal|aqua jogging, hidro
danca-livre-peso-corporal|dance cardio, zumba
step-basico-step|step aerobics
patinacao-peso-corporal|inline skating
chute-lateral-frente-e-atras-peso-corporal|side kick front back
chute-lateral-sobe-e-desce-peso-corporal|side kick up down
batidas-de-calcanhar-heel-beats-peso-corporal|heel beats
cisne-mergulho-swan-dive-peso-corporal|swan dive
balanco-com-pes-nas-maos-rocking-peso-corporal|rocking
equilibrio-controlado-control-balance-peso-corporal|control balance
caranguejo-de-pilates-crab-peso-corporal|crab
teaser-com-uma-perna-peso-corporal|single leg teaser
teaser-com-joelhos-dobrados-peso-corporal|bent knee teaser
meio-enrolar-half-roll-back-peso-corporal|half roll back
alongamento-com-uma-perna-reta-peso-corporal|single straight leg stretch
prancha-com-joelhos-no-ar-peso-corporal|quadruped hover
prancha-com-pes-alternados-peso-corporal|leg pull taps
elevacao-de-bracos-deitado-peso-corporal|arm arcs
circulos-de-braco-deitado-peso-corporal|supine arm circles
escapulas-deitado-peso-corporal|scapular isolation
tracao-de-calcanhar-deitado-peso-corporal|heel slides
extensao-de-costas-curta-peso-corporal|basic back extension
extensao-de-costas-com-bracos-em-t-peso-corporal|back extension t
ponte-com-uma-perna-esticada-peso-corporal|shoulder bridge kick
ponte-vertebra-a-vertebra-peso-corporal|articulating bridge
passe-lateral-peso-corporal|passe side series
elevacao-interna-de-coxa-peso-corporal|inner thigh lift
agachamento-em-pe-de-pilates-peso-corporal|plié, standing footwork
equilibrio-na-ponta-dos-pes-peso-corporal|heel raises
descer-a-parede-em-agachamento-peso-corporal|wall slide
alongar-e-abrir-com-anel-anel-magic-circle|ring arm series
anel-nos-tornozelos-anel-magic-circle|ring ankle squeeze
teaser-com-anel-anel-magic-circle|teaser magic circle
enrolar-com-anel-anel-magic-circle|roll up ring
ponte-com-pes-na-bola-e-enrolar-bola-suica|ball bridge curl
prancha-com-pernas-na-bola-bola-suica|ball plank
abdominal-lateral-na-bola-bola-suica|ball side crunch
cisne-na-bola-bola-suica|ball swan
sentar-e-quicar-na-bola-bola-suica|ball bounce
marcha-na-bola-bola-suica|ball march
remada-com-elastico-em-pe-elastico-miniband|standing band row pilates
abraco-com-elastico-hug-elastico-miniband|hug a tree
rotacao-de-ombro-com-elastico-elastico-miniband|external rotation band
chute-com-elastico-deitado-elastico-miniband|band leg press pilates
circulos-de-perna-com-elastico-elastico-miniband|band leg circles
abdominal-no-rolo-rolo-foam-roller|foam roller chest lift
prancha-com-rolo-rolo-foam-roller|roller knee tuck
marcha-no-rolo-rolo-foam-roller|foam roller march
cem-no-reformer-com-alcas-reformer|reformer hundred straps
coordenacao-no-reformer-reformer|coordination
remo-alto-no-reformer-reformer|rowing series
prancha-longa-para-baixo-reformer|down stretch
alongamento-longo-de-costas-reformer|long back stretch
serpente-no-reformer-reformer|snake and twist
corrida-no-reformer-reformer|running reformer
agachamento-em-pe-no-reformer-reformer|standing side reformer
abraco-no-reformer-reformer|hug a tree reformer
triceps-ajoelhado-no-reformer-reformer|kneeling arm pull
alongamento-de-posterior-no-reformer-reformer|reformer hamstring stretch
macaco-no-cadillac-cadillac|monkey
torre-no-cadillac-cadillac|tower
gato-no-cadillac-cadillac|cat cadillac
pernas-em-bicicleta-nas-molas-cadillac|bicycle leg springs
triceps-na-cadeira-cadeira-wunda-chair|chair press down
afundo-na-cadeira-cadeira-wunda-chair|chair lunge
panturrilha-na-cadeira-cadeira-wunda-chair|tendon stretch single
`;
  /* exercícios com risco maior de lesão ou queda: continuam na lista, com o triângulo vermelho, e nunca entram no que o app recomenda */
  const PERIGOS = `
muscle-up-barra-fixa-paralelas|Exige muito do ombro na virada.
kipping-pull-up-barra-fixa-paralelas|O balanço força muito o ombro.
puxada-aberta-pela-nuca-polia-cabo|Força o ombro e o pescoço.
desenvolvimento-atras-da-nuca-barra|Força o ombro atrás da cabeça.
push-jerk-barra|Barra pesada acima da cabeça, com velocidade.
clean-and-jerk-barra|Barra pesada acima da cabeça, com velocidade.
split-jerk-barra|Barra pesada acima da cabeça, com velocidade.
cluster-barra|Barra pesada acima da cabeça, com velocidade.
snatch-arranco-barra|Barra pesada acima da cabeça, com velocidade.
hang-power-snatch-barra|Barra pesada acima da cabeça, com velocidade.
power-snatch-barra|Barra pesada acima da cabeça, com velocidade.
agachamento-overhead-barra|Barra acima da cabeça durante o agachamento.
flexao-em-parada-de-mao-peso-corporal|Uma falha joga o peso do corpo no pescoço.
parada-de-mao-na-parede-peso-corporal|Risco de queda se os braços falharem.
caminhada-em-parada-de-mao-peso-corporal|Risco de queda de costas ou de cabeça.
wall-walk-peso-corporal|Risco de queda se os braços falharem.
jm-press-barra|A barra desce perto do pescoço.
agachamento-sissy-peso-corporal|Força muito o joelho.
nordica-reversa-peso-corporal|Força muito o joelho.
bom-dia-sentado-barra|Força muito a lombar.
levantamento-terra-com-deficit-barra|Força muito a lombar.
dragon-flag-banco|O peso pode ir para o pescoço.
levantamento-turco-turkish-get-up-kettlebell|Peso acima da cabeça durante todo o movimento.
kettlebell-windmill-kettlebell|Peso acima da cabeça, com giro da coluna.
salto-em-profundidade-caixa-pliometrica|Impacto muito alto no joelho e no tornozelo.
burpee-com-salto-na-caixa-caixa-pliometrica|Risco de tropeçar na caixa já cansado.
subir-na-corda-corda|Risco de queda de altura.
ghd-sit-up-maquina|Força muito a lombar.
virar-pneu-pneu|Peso alto com a coluna curvada.
marreta-no-pneu-pneu|A marreta pode voltar no corpo.
muscle-up-nas-argolas-argolas|Exige muito do ombro na virada.
crucifixo-nas-argolas-argolas|Força muito o ombro.
mergulho-nas-argolas-argolas|Força muito o ombro, com apoio instável.
barra-fixa-com-um-braco-assistida-barra-fixa-paralelas|Força demais o cotovelo e o ombro.
back-lever-argolas|Força o ombro e o cotovelo para trás.
skin-the-cat-argolas|Leva o ombro ao limite, com todo o peso.
bandeira-humana-barra-fixa-paralelas|Torce o ombro com o peso do corpo.
ponte-de-ginastica-peso-corporal|Curva muito a coluna, com carga nos punhos.
rolamento-para-tras-roll-over-peso-corporal|O peso do corpo pode ir para o pescoço.
canivete-jackknife-peso-corporal|O peso do corpo pode ir para o pescoço.
bumerangue-boomerang-peso-corporal|O peso do corpo pode ir para o pescoço.
splits-no-reformer-reformer|Risco de queda com o carrinho em movimento.
ponte-pendurada-no-cadillac-cadillac|Risco de queda do aparelho.
supino-guilhotina-smith|A barra desce perto do pescoço.
desenvolvimento-bradford-barra|Força o ombro atrás da cabeça.
supino-reto-pegada-supinada-barra|A barra pode escapar das mãos.
supino-com-elastico-na-barra-barra|O elástico acelera a barra na direção do peito.
desenvolvimento-kettlebell-invertido-kettlebell|O peso pode tombar sobre o braço ou o rosto.
triceps-testa-declinado-barra-ez|O peso fica sobre o rosto, com a cabeça baixa.
mergulho-entre-bancos-com-peso-anilha|Força muito o ombro com carga.
flexao-com-batida-nas-coxas-peso-corporal|A queda pega o rosto e os punhos se falhar.
flexao-em-parada-de-mao-com-deficit-peso-corporal|Uma falha joga o peso do corpo no pescoço.
parada-de-mao-livre-peso-corporal|Risco de queda de costas ou de cabeça.
parada-de-cabeca-peso-corporal|O peso pode cair no pescoço.
parada-de-mao-de-barriga-para-a-parede-peso-corporal|Risco de queda se os braços falharem.
toque-no-ombro-em-parada-de-mao-peso-corporal|Risco de queda ao tirar uma mão.
barra-fixa-com-palma-barra-fixa-paralelas|Soltar a barra no ar pode causar queda.
barra-fixa-com-um-braco-barra-fixa-paralelas|Força demais o cotovelo e o ombro.
mergulho-coreano-barra-fixa-paralelas|Leva o ombro ao limite, com todo o peso.
manna-grupada-peso-corporal|Força o ombro muito para trás.
descida-em-front-lever-barra-fixa-paralelas|Fica de cabeça para baixo, longe do chão.
back-lever-grupado-argolas|Força o ombro e o cotovelo para trás.
planche-com-pernas-abertas-peso-corporal|Carga muito alta em punhos, cotovelos e ombros.
bandeira-humana-grupada-barra-fixa-paralelas|Torce o ombro com o peso do corpo.
dragon-flag-com-joelhos-dobrados-banco|O peso pode ir para o pescoço.
agachamento-dragao-peso-corporal|Torce o joelho com todo o peso.
agachamento-com-peso-no-alto-e-halter-halteres|Peso acima da cabeça sem apoio.
bear-complex-barra|A barra passa por cima da cabeça já no cansaço.
muscle-snatch-barra|A barra passa por cima da cabeça.
drop-snatch-barra|A barra pesada fica acima da cabeça em queda rápida.
saco-de-areia-por-cima-do-ombro-saco-de-areia|Peso solto, com giro da coluna.
carregar-pedra-atlas-stone-pedra-atlas-stone|Peso alto com a coluna curvada.
levantar-tora-log-press-tora-log|Peso alto passando perto do rosto.
caminhada-yoke-yoke|Carga muito alta na coluna em movimento.
salto-na-caixa-a-uma-perna-caixa-pliometrica|Risco de queda e de torcer o joelho.
salto-na-caixa-com-peso-caixa-pliometrica|Risco de queda com carga nas mãos.
arremesso-para-o-alto-medicine-ball|A bola volta de cima da cabeça.
espacate-frontal-peso-corporal|Forçar pode romper a parte de trás da coxa.
espacate-lateral-peso-corporal|Forçar pode romper a virilha.
arado-peso-corporal|O peso do corpo pode ir para o pescoço.
vela-peso-corporal|O peso do corpo pode ir para o pescoço.
cisne-mergulho-swan-dive-peso-corporal|Balanço com a lombar muito arqueada.
balanco-com-pes-nas-maos-rocking-peso-corporal|Força muito a lombar e o joelho.
equilibrio-controlado-control-balance-peso-corporal|O peso do corpo pode ir para o pescoço.
caranguejo-de-pilates-crab-peso-corporal|Rolar com o peso na cabeça machuca o pescoço.
alongamento-longo-de-costas-reformer|Risco de escorregar do aparelho.
serpente-no-reformer-reformer|O carrinho corre com o corpo no ar.
`;
  const base = window.POTE_EX; if (!base) return;
  RAW.trim().split("\n").forEach((ln, n) => {
    const [ids, ...passos] = ln.trim().split("|");
    ids.split(",").forEach(id => {
      const x = base.porId[id];
      if (!x || x.passos || passos.length !== 3 || passos.some(p => !p.trim())) { console.error("exercicios-textos.js: linha inválida", n + 1, ln); return; }
      x.passos = passos.map(p => p.trim());
    });
  });
  OUTROS.trim().split("\n").forEach(ln => {
    const [ids, nomes] = ln.trim().split("|");
    ids.split(",").forEach(id => { const x = base.porId[id]; if (!x || x.outros || !nomes) { console.error("exercicios-textos.js: outros nomes", ln); return; } x.outros = nomes; });
  });
  PERIGOS.trim().split("\n").forEach(ln => {
    const [id, motivo] = ln.trim().split("|"), x = base.porId[id];
    if (!x || x.perigo || !motivo) { console.error("exercicios-textos.js: perigo", ln); return; }
    x.perigo = motivo;
  });
})();
