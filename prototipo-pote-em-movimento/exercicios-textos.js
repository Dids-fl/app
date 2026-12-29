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
})();
