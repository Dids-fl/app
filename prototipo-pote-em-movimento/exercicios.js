/* =========================================================
   Pote · base de exercícios (pt-BR)
   Carregado com <script src="exercicios.js"> antes do script principal (funciona em file://).
   Cada linha: [id:]Nome|grupo|secundários|equipamento|tipo|nível|registro
   - id opcional (os treinos prontos e o histórico usam ids fixos); sem id, vira um slug de nome+equipamento
   - grupo/secundários, equipamento, tipo, nível e registro usam os códigos das tabelas abaixo
   Exporta window.POTE_EX = { lista, porId, GRUPOS, EQUIPS, TIPOS, NIVEIS, REGS }
   ========================================================= */
(function () {
  "use strict";
  const GRUPOS = {
    pe: "Peito", co: "Costas", om: "Ombros", tr: "Trapézio", bi: "Bíceps", tc: "Tríceps", an: "Antebraço",
    qu: "Quadríceps", po: "Posterior de coxa", gl: "Glúteos", ad: "Adutores", ab: "Abdutores", pa: "Panturrilha",
    cr: "Abdômen/core", lo: "Lombar", ct: "Corpo todo"
  };
  const EQUIPS = {
    ba: "Barra", ez: "Barra EZ", hx: "Barra hexagonal", ha: "Halteres", kb: "Kettlebell", an: "Anilha", mq: "Máquina",
    cb: "Polia/cabo", sm: "Smith", lm: "Landmine", bc: "Banco", el: "Elástico/miniband", trx: "TRX/suspensão",
    md: "Medicine ball", bs: "Bola suíça", bo: "Bosu", sl: "Slam ball", cn: "Corda naval", cx: "Caixa pliométrica",
    tn: "Trenó", ro: "Roda abdominal", fx: "Barra fixa/paralelas", pc: "Peso corporal", es: "Esteira", bk: "Bicicleta",
    ep: "Elíptico", rm: "Remo ergômetro", ec: "Escada", ai: "Air bike", cp: "Corda de pular",
    sb: "Saco de areia", ag: "Argolas", se: "SkiErg", pn: "Pneu", cv: "Corda", rf: "Reformer", cd: "Cadillac", wc: "Cadeira/Wunda chair",
    aq: "Anel/magic circle", rl: "Rolo/foam roller", at: "Pedra/atlas stone", lg: "Tora/log", yk: "Yoke", st: "Step"
  };
  const TIPOS = { M: "Musculação", C: "Calistenia", F: "Funcional/cross", K: "Cardio", B: "Mobilidade/alongamento", P: "Pilates" };
  const NIVEIS = { i: "Iniciante", m: "Intermediário", a: "Avançado" };
  /* tipo de registro: colunas da tabela de séries (k = campo salvo; opt = pode ficar vazio) */
  const REGS = {
    carga:  { nome: "Carga", cols: [{ k: "kg", l: "KG" }, { k: "reps", l: "REPS" }] },
    pc:     { nome: "Peso corporal", cols: [{ k: "kg", l: "+KG", opt: true }, { k: "reps", l: "REPS" }] },
    assist: { nome: "Assistido", cols: [{ k: "kg", l: "−KG" }, { k: "reps", l: "REPS" }] },
    reps:   { nome: "Só repetições", cols: [{ k: "reps", l: "REPS" }] },
    tempo:  { nome: "Tempo", cols: [{ k: "tempo", l: "TEMPO" }] },
    dist:   { nome: "Distância", cols: [{ k: "km", l: "KM" }, { k: "tempo", l: "TEMPO" }] },
    cardio: { nome: "Cardio", cols: [{ k: "tempo", l: "TEMPO" }, { k: "km", l: "KM/NÍV", opt: true }] }
  };
  const REG_COD = { c: "carga", pc: "pc", as: "assist", r: "reps", t: "tempo", d: "dist", k: "cardio" };

  const RAW = `
supreto:Supino Reto|pe|tc,om|ba|M|i|c
supretoha:Supino Reto|pe|tc,om|ha|M|i|c
Supino Reto|pe|tc,om|sm|M|i|c
Supino Inclinado|pe|om,tc|ba|M|i|c
supinc:Supino Inclinado|pe|om,tc|ha|M|i|c
Supino Inclinado|pe|om,tc|sm|M|i|c
Supino Declinado|pe|tc|ba|M|m|c
Supino Declinado|pe|tc|ha|M|m|c
Supino Declinado|pe|tc|sm|M|m|c
supmaq:Supino Máquina|pe|tc,om|mq|M|i|c
Supino Inclinado Máquina|pe|om,tc|mq|M|i|c
Supino Declinado Máquina|pe|tc|mq|M|i|c
Supino Articulado|pe|tc,om|mq|M|i|c
Supino com Elástico|pe|tc|el|M|i|r
Supino no Chão (Floor Press)|pe|tc|ba|M|m|c
Supino no Chão (Floor Press)|pe|tc|ha|M|m|c
Supino no Chão (Floor Press)|pe|tc|kb|M|m|c
Supino Pegada Neutra|pe|tc|ha|M|i|c
Supino Unilateral|pe|cr,tc|ha|M|m|c
Supino Svend|pe|om|an|M|i|c
Supino Landmine|pe|om,tc|lm|M|m|c
Supino na Polia em Pé|pe|tc|cb|M|m|c
Crucifixo Reto|pe|om|ha|M|i|c
Crucifixo Inclinado|pe|om|ha|M|i|c
Crucifixo Declinado|pe||ha|M|m|c
cruci:Voador (Peck Deck)|pe|om|mq|M|i|c
cross:Crossover Polia Alta|pe|om|cb|M|i|c
Crossover Polia Média|pe|om|cb|M|i|c
Crossover Polia Baixa|pe|om|cb|M|i|c
Crossover Unilateral|pe|cr|cb|M|m|c
Crucifixo na Polia (Banco Reto)|pe||cb|M|m|c
Crucifixo Inclinado na Polia|pe|om|cb|M|m|c
Crucifixo com Elástico|pe||el|M|i|r
Pullover|pe|co,tc|ha|M|i|c
Pullover|pe|co,tc|ez|M|m|c
flexao:Flexão de Braço|pe|tc,om,cr|pc|C|i|pc
Flexão Inclinada (Mãos no Banco)|pe|tc|bc|C|i|r
Flexão Declinada (Pés no Banco)|pe|om,tc|bc|C|m|pc
Flexão de Joelhos|pe|tc|pc|C|i|r
Flexão Diamante|tc|pe|pc|C|m|pc
Flexão Aberta|pe|om|pc|C|i|r
Flexão Arqueiro|pe|tc|pc|C|a|r
Flexão Explosiva (com Palma)|pe|tc|pc|C|a|r
Flexão no TRX|pe|cr,tc|trx|C|m|r
Flexão na Bola Suíça|pe|cr|bs|C|m|r
Flexão no Bosu|pe|cr|bo|C|m|r
Flexão com Medicine Ball|pe|tc|md|F|m|r
Mergulho nas Paralelas (Peito)|pe|tc,om|fx|C|m|pc
mergass:Mergulho Assistido (Graviton)|pe|tc|mq|M|i|as
barrafixa:Barra Fixa Pronada|co|bi|fx|C|m|pc
Barra Fixa Supinada (Chin-up)|co|bi|fx|C|m|pc
Barra Fixa Pegada Neutra|co|bi|fx|C|m|pc
Barra Fixa Aberta|co|bi|fx|C|a|pc
gravitonbf:Barra Fixa Assistida (Graviton)|co|bi|mq|M|i|as
Barra Fixa com Elástico|co|bi|el|C|i|r
Barra Fixa Negativa|co|bi|fx|C|i|r
Muscle-up|co|tc,pe|fx|C|a|r
Kipping Pull-up|co|cr|fx|F|a|r
Remada Australiana (Invertida)|co|bi|fx|C|i|r
Remada no TRX|co|bi|trx|C|i|r
puxada:Puxada Alta (Pulldown)|co|bi|cb|M|i|c
Puxada Alta Pegada Supinada|co|bi|cb|M|i|c
Puxada com Triângulo|co|bi|cb|M|i|c
Puxada Aberta pela Nuca|co|om|cb|M|a|c
Puxada Unilateral na Polia|co|bi|cb|M|m|c
pulldownmq:Pulldown na Máquina|co|bi|mq|M|i|c
Puxada Articulada|co|bi|mq|M|i|c
Pulldown Braços Estendidos|co|tc|cb|M|m|c
Pullover na Polia com Corda|co||cb|M|m|c
Pullover na Máquina|co|pe|mq|M|i|c
Pulldown com Elástico|co||el|M|i|r
remcurv:Remada Curvada|co|bi,lo|ba|M|m|c
Remada Curvada Supinada|co|bi|ba|M|m|c
Remada Pendlay|co|lo|ba|M|a|c
Remada Curvada|co|bi|ha|M|i|c
Remada Curvada|co|bi|sm|M|i|c
remuni:Remada Unilateral (Serrote)|co|bi|ha|M|i|c
Remada Unilateral|co|bi|kb|M|i|c
rembaixa:Remada Baixa (Triângulo)|co|bi|cb|M|i|c
Remada Baixa Pegada Aberta|co|om|cb|M|i|c
Remada Unilateral na Polia|co|bi|cb|M|m|c
Remada Cavalinho (T-Bar)|co|bi|lm|M|m|c
Remada Cavalinho Máquina|co|bi|mq|M|i|c
remmaq:Remada Máquina|co|bi|mq|M|i|c
Remada Articulada|co|bi|mq|M|i|c
Remada Baixa Máquina|co|bi|mq|M|i|c
Remada no Banco Inclinado (Seal Row)|co|om|ha|M|m|c
Remada Meadows|co|bi|lm|M|a|c
Remada com Elástico|co|bi|el|M|i|r
remreneg:Remada Renegada|co|cr,om|ha|F|a|c
Rack Pull|co|lo,gl|ba|M|a|c
desenv:Desenvolvimento|om|tc|ha|M|i|c
Desenvolvimento Militar|om|tc,cr|ba|M|m|c
Desenvolvimento Sentado|om|tc|ba|M|m|c
Desenvolvimento|om|tc|sm|M|i|c
desenvmq:Desenvolvimento Máquina|om|tc|mq|M|i|c
Desenvolvimento Arnold|om|tc|ha|M|m|c
Desenvolvimento Unilateral|om|cr|kb|M|m|c
Desenvolvimento Landmine|om|pe|lm|M|m|c
Desenvolvimento com Elástico|om|tc|el|M|i|r
Push Press|om|qu,tc|ba|F|a|c
Push Jerk|om|qu|ba|F|a|c
elevlat:Elevação Lateral|om||ha|M|i|c
Elevação Lateral na Polia|om||cb|M|m|c
Elevação Lateral Máquina|om||mq|M|i|c
Elevação Lateral com Elástico|om||el|M|i|r
Elevação Lateral Inclinado|om||ha|M|m|c
elevfront:Elevação Frontal|om|pe|an|M|i|c
Elevação Frontal|om|pe|ha|M|i|c
Elevação Frontal|om|pe|ba|M|i|c
Elevação Frontal na Polia|om|pe|cb|M|i|c
cruinv:Crucifixo Invertido Máquina|om|co,tr|mq|M|i|c
Crucifixo Invertido|om|co|ha|M|i|c
Crucifixo Invertido na Polia|om|co|cb|M|m|c
Face Pull|om|tr,co|cb|M|i|c
Remada Alta|om|tr|ba|M|m|c
Remada Alta|om|tr|ez|M|m|c
Remada Alta|om|tr|ha|M|i|c
Remada Alta na Polia|om|tr|cb|M|m|c
Rotação Externa na Polia|om||cb|M|i|c
Rotação Externa|om||ha|M|i|c
Rotação Externa com Elástico|om||el|M|i|r
Abertura com Elástico (Pull-apart)|om|co|el|M|i|r
Y-T-W no Banco Inclinado|om|tr|ha|M|i|c
Elevação em Y no TRX|om|tr|trx|C|i|r
Flexão Pike|om|tc|pc|C|m|r
Flexão em Parada de Mão|om|tc|pc|C|a|r
Parada de Mão na Parede|om|cr|pc|C|m|t
Wall Walk|om|cr|pc|F|m|r
encolhe:Encolhimento|tr||ha|M|i|c
Encolhimento|tr||ba|M|i|c
Encolhimento|tr||sm|M|i|c
Encolhimento|tr||hx|M|m|c
Encolhimento na Máquina|tr||mq|M|i|c
Encolhimento na Polia|tr||cb|M|i|c
roscadir:Rosca Direta|bi|an|ba|M|i|c
Rosca Direta|bi|an|ez|M|i|c
Rosca Direta|bi||kb|M|i|c
Rosca Alternada|bi|an|ha|M|i|c
roscamar:Rosca Martelo|bi|an|ha|M|i|c
Rosca Martelo na Polia (Corda)|bi|an|cb|M|i|c
scott:Rosca Scott Máquina|bi||mq|M|i|c
Rosca Scott|bi||ez|M|i|c
Rosca Scott Unilateral|bi||ha|M|m|c
Rosca Concentrada|bi||ha|M|i|c
Rosca Inclinada|bi||ha|M|m|c
Rosca na Polia Baixa|bi||cb|M|i|c
Rosca Unilateral na Polia|bi||cb|M|i|c
Rosca Bayesian (Polia por Trás)|bi||cb|M|m|c
Rosca Duplo Bíceps na Polia Alta|bi||cb|M|m|c
Rosca Spider|bi||ez|M|m|c
Rosca 21|bi||ba|M|m|c
Rosca Arrastada (Drag Curl)|bi||ba|M|m|c
Rosca Zottman|bi|an|ha|M|m|c
Rosca Máquina|bi||mq|M|i|c
Rosca com Elástico|bi||el|M|i|r
Rosca no TRX|bi||trx|C|i|r
pulley:Tríceps Pulley (Barra)|tc||cb|M|i|c
Tríceps Corda|tc||cb|M|i|c
Tríceps Pulley Inverso|tc||cb|M|i|c
Tríceps Unilateral na Polia|tc||cb|M|m|c
Tríceps Francês na Polia (Corda)|tc||cb|M|m|c
Tríceps Coice na Polia|tc||cb|M|i|c
testa:Tríceps Testa|tc||ba|M|m|c
Tríceps Testa|tc||ez|M|i|c
Tríceps Testa|tc||ha|M|i|c
frances:Tríceps Francês|tc||ha|M|i|c
Tríceps Francês|tc||ez|M|m|c
Tríceps Coice|tc||ha|M|i|c
tricmaq:Tríceps Máquina|tc||mq|M|i|c
Mergulho na Máquina|tc|pe|mq|M|i|c
Mergulho no Banco|tc|pe|bc|C|i|pc
Mergulho nas Paralelas (Tríceps)|tc|pe|fx|C|m|pc
Tríceps no TRX|tc||trx|C|m|r
Tríceps com Elástico|tc||el|M|i|r
Supino Pegada Fechada|tc|pe,om|ba|M|m|c
Supino Pegada Fechada|tc|pe|sm|M|m|c
JM Press|tc|pe|ba|M|a|c
Rosca Inversa|an|bi|ez|M|i|c
Rosca Punho|an||ba|M|i|c
Rosca Punho Inversa|an||ba|M|i|c
Rosca Punho|an||ha|M|i|c
Rosca Punho na Polia|an||cb|M|i|c
Rolo de Punho (Wrist Roller)|an||an|M|i|c
Pegada de Anilhas (Pinça)|an||an|M|m|t
Suspensão na Barra (Dead Hang)|an|co|fx|C|i|t
agacha:Agachamento Livre|qu|gl,po,cr|ba|M|m|c
Agachamento Frontal|qu|gl,cr|ba|M|a|c
Agachamento|qu|gl|sm|M|i|c
hack:Agachamento Hack|qu|gl|mq|M|i|c
Agachamento Pêndulo|qu|gl|mq|M|m|c
gobletkb:Agachamento Goblet|qu|gl,cr|kb|M|i|c
Agachamento Goblet|qu|gl|ha|M|i|c
Agachamento Búlgaro|qu|gl|ha|M|m|c
Agachamento Búlgaro|qu|gl|sm|M|m|c
Agachamento Búlgaro|qu|gl|pc|C|i|r
Agachamento Sumô|ad|gl,qu|ha|M|i|c
Agachamento Sumô|ad|gl,qu|kb|M|i|c
agachapc:Agachamento Livre|qu|gl|pc|C|i|r
Agachamento com Salto|qu|gl,pa|pc|F|m|r
Agachamento Pistol|qu|gl,cr|pc|C|a|r
Agachamento Sissy|qu||pc|C|a|r
Agachamento Landmine|qu|gl|lm|M|i|c
Agachamento Zercher|qu|gl,cr|ba|M|a|c
Agachamento Overhead|qu|om,cr|ba|F|a|c
Agachamento na Parede (Cadeirinha)|qu||pc|C|i|t
Agachamento com Elástico|qu|gl|el|M|i|r
Agachamento no TRX|qu|gl|trx|C|i|r
Agachamento no Bosu|qu|cr|bo|F|m|r
legpress:Leg Press 45°|qu|gl,po|mq|M|i|c
legh:Leg Press Horizontal|qu|gl|mq|M|i|c
Leg Press Unilateral|qu|gl|mq|M|m|c
Leg Press Vertical|qu|gl|mq|M|m|c
extensora:Cadeira Extensora|qu||mq|M|i|c
Cadeira Extensora Unilateral|qu||mq|M|i|c
Afundo|qu|gl|ha|M|i|c
Afundo|qu|gl|ba|M|m|c
Afundo|qu|gl|sm|M|i|c
Afundo|qu|gl|pc|C|i|r
Passada (Avanço Caminhando)|qu|gl|ha|M|m|c
passadapc:Passada (Avanço Caminhando)|qu|gl|pc|C|i|r
Afundo Reverso|gl|qu|ha|M|i|c
Afundo Lateral|ad|qu,gl|ha|M|m|c
Subida no Banco (Step-up)|qu|gl|ha|M|i|c
Subida na Caixa|qu|gl|cx|F|i|r
Extensão de Joelho com Elástico|qu||el|M|i|r
Avanço com Salto|qu|gl|pc|F|m|r
flexora:Mesa Flexora|po||mq|M|i|c
cadflex:Cadeira Flexora|po||mq|M|i|c
Flexora em Pé Unilateral|po||mq|M|i|c
stiff:Stiff|po|gl,lo|ba|M|m|c
Stiff|po|gl|ha|M|i|c
Stiff|po|gl|kb|M|i|c
Stiff Unilateral|po|gl,cr|ha|M|m|c
Levantamento Terra Romeno|po|gl,lo|ba|M|m|c
terra:Levantamento Terra|po|gl,lo,co,tr|ba|M|m|c
Levantamento Terra|po|gl,qu|hx|M|i|c
Levantamento Terra|po|gl|kb|M|i|c
Levantamento Terra Sumô|po|gl,ad|ba|M|m|c
Bom Dia (Good Morning)|po|lo|ba|M|a|c
Flexão Nórdica|po||pc|C|a|r
Flexora com Bola Suíça|po|gl|bs|C|i|r
Flexora no TRX|po|gl|trx|C|m|r
Flexora com Elástico|po||el|M|i|r
hipthrust:Elevação Pélvica (Hip Thrust)|gl|po|ba|M|i|c
Elevação Pélvica|gl|po|sm|M|i|c
Elevação Pélvica|gl|po|ha|M|i|c
hipmaq:Hip Thrust Máquina|gl|po|mq|M|i|c
Elevação Pélvica Unilateral|gl|po|pc|C|m|r
Ponte de Glúteo|gl|po|pc|C|i|r
Ponte de Glúteo|gl|po|an|M|i|c
Ponte de Glúteo com Miniband|gl|ab|el|M|i|r
gluteomaq:Glúteo na Máquina (Coice)|gl|po|mq|M|i|c
Coice na Polia|gl|po|cb|M|i|c
Coice em Quatro Apoios|gl||pc|C|i|r
Coice com Miniband|gl||el|M|i|r
Pull Through na Polia|gl|po|cb|M|i|c
Frog Pump|gl||pc|C|i|r
Hiperextensão para Glúteo (Banco Romano)|gl|po,lo|mq|M|i|pc
Skater (Salto Lateral)|gl|qu|pc|F|i|r
adutora:Cadeira Adutora|ad||mq|M|i|c
Adução na Polia|ad||cb|M|i|c
Adução com Elástico|ad||el|M|i|r
Prancha de Copenhague|ad|cr|bc|C|a|t
abdutora:Cadeira Abdutora|ab|gl|mq|M|i|c
Abdução de Quadril na Polia|ab|gl|cb|M|i|c
Caminhada Lateral com Miniband|ab|gl|el|M|i|r
Concha (Clamshell) com Miniband|ab|gl|el|M|i|r
Abdução em Pé com Elástico|ab|gl|el|M|i|r
Fire Hydrant|ab|gl|pc|C|i|r
pantu:Panturrilha em Pé|pa||mq|M|i|c
pantsent:Panturrilha Sentado|pa||mq|M|i|c
Panturrilha no Leg Press|pa||mq|M|i|c
Panturrilha Burrico|pa||mq|M|m|c
Panturrilha|pa||sm|M|i|c
Panturrilha|pa||ba|M|m|c
Panturrilha Unilateral|pa||ha|M|i|c
Panturrilha no Degrau|pa||pc|C|i|r
Saltitos (Pogo Jumps)|pa||pc|F|i|r
Tibial na Parede|pa||pc|C|i|r
prancha:Prancha|cr|om|pc|C|i|t
Prancha Lateral|cr||pc|C|i|t
Prancha Alta (Braços Estendidos)|cr|om|pc|C|i|t
Prancha com Toque no Ombro|cr|om|pc|C|m|r
Prancha com Rotação (T)|cr|om|pc|C|m|r
Prancha com Peso|cr||an|M|m|t
Prancha na Bola Suíça|cr||bs|C|m|t
Prancha no Bosu|cr||bo|C|m|t
Prancha no TRX|cr||trx|C|m|t
Canoinha (Hollow Hold)|cr||pc|C|m|t
L-sit|cr|qu|fx|C|a|t
supra:Abdominal Supra|cr||pc|C|i|r
Abdominal Supra com Anilha|cr||an|M|i|c
Abdominal Infra|cr||pc|C|i|r
Abdominal Infra no Banco|cr||bc|C|i|r
Abdominal Remador|cr||pc|C|i|r
Abdominal Bicicleta|cr||pc|C|i|r
Abdominal Oblíquo|cr||pc|C|i|r
Abdominal Canivete (V-up)|cr||pc|C|m|r
Abdominal Tesoura|cr||pc|C|i|r
Abdominal Declinado|cr||bc|C|m|pc
abdmaq:Abdominal Máquina|cr||mq|M|i|c
polia:Abdominal na Polia (Ajoelhado)|cr||cb|M|i|c
Abdominal na Bola Suíça|cr||bs|C|i|r
Abdominal Sit-up|cr||pc|C|i|r
Sit-up com Medicine Ball|cr||md|F|i|r
elevpernas:Elevação de Pernas Deitado|cr||pc|C|i|r
Elevação de Pernas na Barra|cr|an|fx|C|a|r
Elevação de Joelhos na Barra|cr||fx|C|m|r
Elevação de Pernas na Cadeira do Capitão|cr||mq|C|i|r
Toes to Bar|cr|co|fx|F|a|r
Roda Abdominal|cr|om|ro|C|m|r
Roda Abdominal em Pé|cr|om|ro|C|a|r
Rotação Russa|cr||pc|C|i|r
rotrussamb:Rotação Russa|cr||md|F|i|r
Rotação Russa|cr||an|M|i|c
Pallof Press|cr||cb|M|i|c
Pallof Press com Elástico|cr||el|M|i|r
Lenhador na Polia|cr|om|cb|M|m|c
Lenhador com Medicine Ball|cr|om|md|F|m|r
Rotação Landmine (Arco-íris)|cr|om|lm|M|m|c
escalador:Escalador (Mountain Climber)|cr|om|pc|F|i|t
Pike no TRX|cr|om|trx|C|a|r
Joelho ao Peito no TRX|cr||trx|C|m|r
Mexer a Panela na Bola Suíça|cr||bs|C|m|r
Flexão Lateral de Tronco|cr||ha|M|i|c
Dragon Flag|cr||bc|C|a|r
Equilíbrio Unipodal no Bosu|cr|pa|bo|F|i|t
hiperlomb:Hiperextensão Lombar (Banco Romano)|lo|gl,po|mq|M|i|pc
Extensão Lombar Máquina|lo||mq|M|i|c
Hiperextensão Reversa|lo|gl|mq|M|m|c
Hiperextensão na Bola Suíça|lo|gl|bs|C|i|r
Super-Homem (Superman)|lo|gl|pc|C|i|r
burpee:Burpee|ct|pe,qu|pc|F|i|r
Burpee com Salto na Caixa|ct|qu|cx|F|a|r
Burpee sobre a Barra|ct||ba|F|m|r
Sprawl|ct||pc|F|m|r
Thruster|ct|qu,om|ba|F|m|c
thrusterha:Thruster|ct|qu,om|ha|F|m|c
Thruster|ct|qu,om|kb|F|m|c
Thruster Landmine|ct|qu,om|lm|F|m|c
wallball:Wall Ball|ct|qu,om|md|F|i|r
kbswing:Kettlebell Swing|ct|gl,po|kb|F|i|c
Kettlebell Swing Americano|ct|gl,om|kb|F|m|c
Kettlebell Swing Unilateral|ct|gl,cr|kb|F|m|c
Swing|ct|gl|ha|F|i|c
Power Clean|ct|po,tr|ba|F|a|c
Hang Clean|ct|tr|ba|F|a|c
Clean|ct|tr|ha|F|m|c
cleankb:Clean|ct|om|kb|F|m|c
Clean and Jerk|ct|om|ba|F|a|c
Snatch (Arranco)|ct|om,po|ba|F|a|c
Hang Power Snatch|ct|om|ba|F|a|c
Snatch|ct|om|ha|F|m|c
Snatch|ct|om|kb|F|m|c
Sumo Deadlift High Pull|ct|tr|kb|F|m|c
Levantamento Turco (Turkish Get-up)|ct|om,cr|kb|F|a|c
Man Maker|ct||ha|F|a|c
Devil Press|ct||ha|F|a|c
Kettlebell Windmill|cr|om|kb|F|a|c
Kettlebell Halo|om|cr|kb|F|i|c
boxjump:Box Jump (Salto na Caixa)|qu|gl,pa|cx|F|i|r
Box Jump Over|ct|qu|cx|F|m|r
Salto Grupado (Tuck Jump)|qu|cr|pc|F|m|r
Salto em Distância|qu|gl|pc|F|m|r
farmer:Caminhada do Fazendeiro (Farmer Walk)|ct|an,tr|ha|F|i|d
Caminhada do Fazendeiro (Farmer Walk)|ct|an,tr|kb|F|i|d
Caminhada do Fazendeiro (Farmer Walk)|ct|an,tr|hx|F|m|d
sledpush:Empurrar Trenó (Sled Push)|ct|qu,gl|tn|F|m|d
Puxar Trenó (Sled Pull)|ct|po,co|tn|F|m|d
Arrastar Trenó de Costas|qu||tn|F|m|d
cordanaval:Corda Naval: Ondas Alternadas|ct|om,cr|cn|F|i|t
Corda Naval: Ondas Duplas|ct|om|cn|F|i|t
Corda Naval: Slam|ct|om,cr|cn|F|m|t
slamball:Slam Ball|ct|cr,om|sl|F|i|r
Slam Ball Rotacional|cr|om|sl|F|m|r
Arremesso de Medicine Ball no Peito|pe|tc|md|F|i|r
Arremesso Lateral de Medicine Ball|cr||md|F|m|r
Polichinelo|ct||pc|F|i|t
Skipping (Joelho Alto)|ct|qu|pc|F|i|t
bearcrawl:Caminhada do Urso (Bear Crawl)|ct|cr,om|pc|F|i|t
Corrida Resistida com Elástico|qu|gl|el|F|m|t
Vai e Volta (Shuttle Run)|ct||pc|F|i|t
pularcorda:Pular Corda|ct|pa|cp|K|i|t
Pular Corda (Double Under)|ct|pa|cp|F|a|r
corresteira:Corrida na Esteira|ct|qu,pa|es|K|i|d
Caminhada na Esteira|ct||es|K|i|d
Caminhada Inclinada na Esteira|ct|gl,pa|es|K|i|d
Tiros na Esteira (HIIT)|ct||es|K|m|d
bikeerg:Bicicleta Ergométrica|ct|qu|bk|K|i|k
Bicicleta Horizontal|ct|qu|bk|K|i|k
Bike Indoor (Spinning)|ct|qu|bk|K|m|k
HIIT na Bicicleta|ct|qu|bk|K|m|k
Elíptico (Transport)|ct||ep|K|i|k
Elíptico Intervalado|ct||ep|K|m|k
remoerg:Remo Ergômetro|ct|co,qu|rm|K|i|d
Remo Intervalado|ct|co|rm|K|m|d
Escada (Simulador)|ct|gl,qu|ec|K|i|k
Escada Intervalada|ct|gl|ec|K|m|k
airbike:Air Bike|ct||ai|K|i|k
Air Bike: Sprints|ct||ai|K|a|k
Alongamento de Peitoral na Parede|pe|om|pc|B|i|t
Alongamento de Ombro (Braço Cruzado)|om||pc|B|i|t
Alongamento de Tríceps|tc||pc|B|i|t
Alongamento de Dorsal|co||pc|B|i|t
Alongamento de Antebraço|an||pc|B|i|t
Alongamento Lateral de Pescoço|tr||pc|B|i|t
Postura da Criança|lo|co|pc|B|i|t
Gato-Camelo|lo|cr|pc|B|i|r
Cachorro Olhando para Baixo|po|om,pa|pc|B|i|t
Cobra (Extensão de Coluna)|lo|cr|pc|B|i|t
Alongamento de Quadríceps em Pé|qu||pc|B|i|t
Alongamento de Posterior Sentado|po|lo|pc|B|i|t
Alongamento de Posterior com Elástico|po||el|B|i|t
Alongamento do Flexor de Quadril|qu|gl|pc|B|i|t
Alongamento do Piriforme (Figura 4)|gl||pc|B|i|t
Borboleta (Adutores)|ad||pc|B|i|t
Sapo (Frog Stretch)|ad||pc|B|m|t
Pombo (Pigeon)|gl||pc|B|m|t
Alongamento de Panturrilha na Parede|pa||pc|B|i|t
Joelhos ao Peito (Lombar)|lo||pc|B|i|t
Torção de Coluna Deitado|lo|cr|pc|B|i|t
Rotação Torácica (Livro Aberto)|co|lo|pc|B|i|r
Mobilidade de Quadril 90/90|gl|ad|pc|B|i|r
Agachamento Profundo Sustentado|qu|gl|pc|B|i|t
Mobilidade de Tornozelo na Parede|pa||pc|B|i|r
Deslocamento de Ombro com Elástico|om||el|B|i|r
Círculos de Braço|om||pc|B|i|r
World's Greatest Stretch|ct||pc|B|i|r
Spiderman com Rotação|ct||pc|B|i|r
Lagarta (Inchworm)|ct|po|pc|B|i|r
O Cem (The Hundred)|cr||pc|P|i|r
Enrolar (Roll Up)|cr||pc|P|m|r
Alongamento de Uma Perna (Single Leg Stretch)|cr||pc|P|i|r
Alongamento de Duas Pernas (Double Leg Stretch)|cr||pc|P|m|r
Criss-Cross|cr||pc|P|i|r
Spine Stretch Forward|lo|po|pc|P|i|r
Serrote (Saw)|cr|lo|pc|P|i|r
Cisne (Swan)|lo||pc|P|i|r
Nado (Swimming)|lo|gl|pc|P|i|t
Teaser|cr||pc|P|a|r
Rolamento (Rolling Like a Ball)|cr||pc|P|i|r
Círculos com a Perna (Single Leg Circles)|cr|ad|pc|P|i|r
Chute Lateral (Side Kick)|ab|gl|pc|P|i|r
Abdução Lateral Deitado|ab|gl|pc|P|i|r
Adução de Quadril Deitado|ad||pc|P|i|r
Ponte (Shoulder Bridge)|gl|po|pc|P|i|r
Leg Pull Front|cr|om|pc|P|m|r
Saca-rolhas (Corkscrew)|cr||pc|P|m|r
Open Leg Rocker|cr||pc|P|m|r
Foca (Seal)|cr||pc|P|i|r
Sereia (Mermaid)|cr|co|pc|P|i|r
Toque dos Pés (Toe Taps)|cr||pc|P|i|r
Inseto Morto (Dead Bug)|cr||pc|P|i|r
Perdigueiro (Bird Dog)|cr|lo|pc|P|i|r
Ponte na Bola Suíça|gl|po|bs|P|i|r
SkiErg|ct|co,tc,cr|se|K|i|k
SkiErg Intervalado|ct|co,tc,cr|se|K|m|k
Corrida ao Ar Livre|ct|qu,pa|pc|K|i|d
Caminhada ao Ar Livre|ct|pa,gl|pc|K|i|d
Subir Escadas|ct|qu,gl,pa|pc|K|i|k
Burpee com Salto em Distância|ct|pe,qu,gl|pc|F|m|d
Avanço com Saco de Areia|qu|gl,cr|sb|F|m|d
Agachamento com Saco de Areia|qu|gl,cr|sb|F|i|c
Saco de Areia ao Ombro|ct|gl,lo,co|sb|F|m|c
Clean com Saco de Areia|ct|gl,qu,co|sb|F|m|c
Caminhada com Saco de Areia|ct|cr,co|sb|F|i|d
Remada com Saco de Areia|co|bi,lo|sb|F|i|c
Arrastar Trenó de Frente|ct|qu,gl,pa|tn|F|i|d
Wall Ball Sentado na Caixa|ct|qu,om|md|F|i|r
Agachamento com Kettlebell no Rack|qu|gl,cr|kb|F|m|c
Clean and Press|ct|om,gl|kb|F|m|c
Kettlebell Figura 8|cr|gl,om|kb|F|m|r
Caminhada com Peso de um Lado|cr|an,tr|kb|F|i|d
Caminhada com Peso no Alto|om|cr,tr|kb|F|m|d
Caminhada com Peso no Rack|cr|om,co|kb|F|m|d
Afundo com Peso no Alto|qu|om,gl,cr|ha|F|a|c
Subida na Caixa com Joelho Alto|qu|gl,cr|cx|F|i|r
Salto em Profundidade|qu|pa,gl|cx|F|a|r
Salto Lateral sobre a Caixa|qu|ab,pa|cx|F|m|r
Escada de Agilidade|ct|pa|pc|F|i|t
Deslocamento Lateral|ct|ab,qu|pc|F|i|t
Agachamento com Salto e Giro|qu|gl,cr|pc|F|m|r
Prancha com Salto de Pés|cr|om,ab|pc|F|i|t
Caminhada do Caranguejo|ct|tc,gl|pc|F|i|t
Prancha do Urso|cr|om,qu|pc|F|i|t
Chute por Baixo|ct|cr,om|pc|F|m|r
Corda Naval: Círculos|ct|om,cr|cn|F|m|t
Corda Naval com Agachamento|ct|qu,om|cn|F|m|t
Arremesso de Bola para Trás|ct|gl,lo,om|md|F|m|r
Passe de Bola acima da Cabeça|co|cr,tc|md|F|i|r
Puxada de Arranco (Snatch High Pull)|ct|tr,gl,om|ba|F|a|c
Split Jerk|om|qu,cr|ba|F|a|c
Power Snatch|ct|gl,tr,om|ba|F|a|c
Squat Clean|ct|qu,gl,tr|ba|F|a|c
Cluster|ct|qu,om,gl|ba|F|a|c
Subir na Corda|co|bi,an,cr|cv|F|a|r
Caminhada em Parada de Mão|om|tc,cr|pc|F|a|d
Chest-to-Bar|co|bi,cr|fx|F|a|r
GHD Sit-up|cr|qu|mq|F|a|r
Levantamento Terra com Barra e Remada|ct|co,gl,po|ba|F|m|c
Virar Pneu|ct|gl,qu,co|pn|F|a|r
Marreta no Pneu|ct|cr,co|pn|F|m|r
Remada nas Argolas|co|bi,cr|ag|C|i|r
Flexão nas Argolas|pe|tc,cr,om|ag|C|m|r
Apoio nas Argolas|tc|om,cr|ag|C|m|t
Mergulho nas Argolas|tc|pe,om|ag|C|a|pc
Muscle-up nas Argolas|co|pe,tc,cr|ag|C|a|r
Crucifixo nas Argolas|pe|om,cr|ag|C|a|r
Barra Fixa nas Argolas|co|bi|ag|C|m|pc
Barra Escapular|co|tr|fx|C|i|r
Barra Fixa Parada no Alto|co|bi,an|fx|C|m|t
Barra Fixa em L|co|cr,bi|fx|C|a|r
Barra Fixa Arqueiro|co|bi|fx|C|a|r
Barra Fixa com um Braço Assistida|co|bi,an|fx|C|a|r
Barra Fixa Comando|co|bi,cr|fx|C|m|r
Remada Australiana com Pés Elevados|co|bi,cr|fx|C|m|r
Remada na Mesa|co|bi|pc|C|i|r
Remada com Toalha na Porta|co|bi,an|pc|C|i|r
Front Lever Grupado|co|cr|fx|C|a|t
Front Lever|co|cr,lo|fx|C|a|t
Back Lever|co|om,cr|ag|C|a|t
Skin the Cat|om|co,cr|ag|C|a|r
Prancha Inclinada à Frente|om|cr,tc|pc|C|m|t
Planche Grupada|om|pe,cr,tc|pc|C|a|t
Flexão Pseudo Planche|pe|om,tc,cr|pc|C|a|r
Posição do Corvo|om|cr,tc|pc|C|m|t
Bandeira Humana|cr|om,co|fx|C|a|t
Flexão na Parede|pe|tc|pc|C|i|r
Flexão Negativa|pe|tc,cr|pc|C|i|r
Flexão com Batida no Ombro|pe|cr,tc|pc|C|m|r
Flexão Hindu|pe|om,tc,lo|pc|C|m|r
Flexão com um Braço|pe|tc,cr|pc|C|a|r
Flexão com Mãos Elevadas|pe|tc,om|bc|C|m|r
Flexão Esfinge|tc|pe,cr|pc|C|m|r
Flexão Pike com Pés Elevados|om|tc|bc|C|a|r
Agachamento no Banco|qu|gl|bc|C|i|r
Agachamento Camarão|qu|gl|pc|C|a|r
Agachamento Cossaco|ad|qu,gl|pc|C|m|r
Pistol no Banco|qu|gl|bc|C|m|r
Agachamento Isométrico a uma Perna|qu|gl|pc|C|m|t
Afundo Reverso sem Carga|gl|qu,po|pc|C|i|r
Subida no Banco sem Carga|qu|gl|bc|C|i|r
Panturrilha a uma Perna no Chão|pa||pc|C|i|r
Ponte com Pés Elevados|gl|po|bc|C|i|r
Caminhada em Ponte|po|gl|pc|C|m|r
Prancha Reversa|gl|om,lo,po|pc|C|i|t
Prancha Lateral com Elevação de Quadril|cr|ab|pc|C|m|r
Prancha Sobe e Desce|cr|tc,om|pc|C|m|r
Prancha Body Saw|cr|om|trx|C|a|r
Ponte de Ginástica|lo|om,gl|pc|C|a|t
Limpador de Para-brisa|cr|co|fx|C|a|r
Limpador de Para-brisa no Chão|cr||pc|C|m|r
Abdominal Sapo|cr||pc|C|i|r
Toque nos Calcanhares|cr||pc|C|i|r
Canoinha com Balanço|cr||pc|C|m|t
Super-Homem Alternado|lo|gl|pc|C|i|r
Remada Kroc|co|bi,an|ha|M|a|c
Remada Gorila|co|bi,cr|kb|M|m|c
Remada Alta para Posterior de Ombro|om|co,bi|cb|M|m|c
Remada Helms|co|bi|ha|M|m|c
Puxada com Pegada Neutra|co|bi|cb|M|i|c
Puxada Ajoelhado com Dois Cabos|co|bi|cb|M|m|c
Levantamento Terra com Déficit|po|gl,lo,qu|ba|M|a|c
Levantamento Terra no Smith|po|gl,lo|sm|M|i|c
Terra Romeno no Smith|po|gl|sm|M|i|c
Terra Romeno na Polia|po|gl|cb|M|i|c
Terra Romeno com Pé Atrás|po|gl|ha|M|m|c
Terra com Halteres|po|gl,qu,lo|ha|M|i|c
Bom Dia Sentado|lo|po,gl|ba|M|a|c
Agachamento com Barra de Segurança|qu|gl,lo|ba|M|m|c
Agachamento com Pausa|qu|gl|ba|M|m|c
Agachamento Caixa com Barra|qu|gl,po|ba|M|m|c
Agachamento Belt|qu|gl|mq|M|i|c
Agachamento com Calcanhar Elevado|qu|gl|ha|M|i|c
Agachamento Hack Reverso|gl|qu,po|mq|M|m|c
Leg Press com Pés Altos|gl|po,qu|mq|M|i|c
Leg Press com Pés Afastados|ad|qu,gl|mq|M|i|c
Afundo na Polia|qu|gl,cr|cb|M|m|c
Afundo Cruzado|gl|qu,ab|ha|M|m|c
Afundo com Pé Elevado à Frente|qu|gl|ha|M|m|c
Descida do Degrau|qu|gl,ab|bc|M|i|r
Cadeira Extensora com Pausa|qu||mq|M|m|c
Extensão de Joelho na Polia|qu||cb|M|m|c
Flexão de Joelho na Polia|po||cb|M|m|c
Flexora com Halter|po||ha|M|m|c
Nórdica Reversa|qu|cr|pc|M|a|r
Hip Thrust a uma Perna|gl|po|bc|M|m|pc
Hip Thrust com Pé à Frente|gl|po|ba|M|m|c
Extensão de Quadril na Polia em Pé|gl|po|cb|M|i|c
Abdução no Banco Inclinado|ab|gl|ha|M|m|c
Abdução Sentado com Miniband|ab|gl|el|M|i|r
Monster Walk|ab|gl,qu|el|M|i|r
Adução com Bola|ad||bs|M|i|t
Panturrilha Hack|pa||mq|M|i|c
Panturrilha Sentado com Halteres|pa||ha|M|i|c
Tibial com Elástico|pa||el|M|i|r
Tibial na Máquina|pa||mq|M|i|c
Desenvolvimento Z|om|cr,tc|ba|M|a|c
Desenvolvimento Atrás da Nuca|om|tc|ba|M|a|c
Desenvolvimento na Polia|om|tc|cb|M|m|c
Elevação Lateral Sentado|om||ha|M|i|c
Elevação Lateral Apoiado|om||ha|M|m|c
Elevação Lateral Lu|om|tr|an|M|m|c
Crucifixo Invertido com Elástico|om|co|el|M|i|r
Rotação Interna na Polia|om||cb|M|i|c
Rotação Interna com Elástico|om||el|M|i|r
Rotação Externa a 90 Graus|om||cb|M|m|c
Rotação Cubana|om|tr|ha|M|m|c
Serrátil na Polia|pe|om|cb|M|m|c
Supino com Pausa|pe|tc,om|ba|M|m|c
Supino com Apoio Alto|tc|pe|ba|M|a|c
Supino com Halteres Juntos|pe|tc|ha|M|i|c
Supino Unilateral na Máquina|pe|tc,cr|mq|M|i|c
Crucifixo no Chão|pe||ha|M|i|c
Rosca com Cabo Deitado|bi||cb|M|m|c
Rosca Martelo Cruzada|bi|an|ha|M|i|c
Rosca com Apoio na Parede|bi||ez|M|m|c
Rosca Garçom|bi||ha|M|i|c
Rosca Scott com Halteres Martelo|bi|an|ha|M|m|c
Tríceps Tate|tc|pe|ha|M|m|c
Tríceps Francês Unilateral|tc||ha|M|i|c
Tríceps Testa na Polia|tc||cb|M|m|c
Tríceps Cruzado na Polia|tc||cb|M|m|c
Tríceps Kaz|tc|pe|sm|M|a|c
Rosca Inversa na Polia|an|bi|cb|M|i|c
Hand Grip|an||pc|M|i|r
Pronação e Supinação|an||ha|M|i|c
Desvio Lateral do Punho|an||ha|M|i|c
Encolhimento Inclinado|tr|co|ha|M|m|c
Abdominal na Polia em Pé|cr||cb|M|m|c
Lenhador Invertido na Polia|cr|om|cb|M|m|c
Abdominal Oblíquo no Banco Romano|cr|lo|mq|M|m|r
Rotação de Tronco na Máquina|cr||mq|M|i|c
Hiperextensão Reversa no Banco|lo|gl|bc|M|i|r
Rolamento para Trás (Roll Over)|cr|lo|pc|P|a|r
Canivete (Jackknife)|cr|lo,gl|pc|P|a|r
Tesoura no Ar (Scissors)|cr|po|pc|P|i|r
Descida de Pernas (Lower Lift)|cr||pc|P|m|r
Chute de Uma Perna (Single Leg Kick)|po|lo,gl|pc|P|i|r
Chute de Duas Pernas (Double Leg Kick)|lo|gl,po|pc|P|m|r
Puxada de Pescoço (Neck Pull)|cr|lo|pc|P|a|r
Torção Sentado (Spine Twist)|cr|lo|pc|P|i|r
Torção de Quadril (Hip Twist)|cr|qu|pc|P|a|r
Leg Pull de Costas|gl|om,cr|pc|P|m|r
Chute Ajoelhado (Side Kick Kneeling)|ab|cr,gl|pc|P|m|r
Bumerangue (Boomerang)|cr|lo|pc|P|a|r
Flexão de Pilates (Push Up)|pe|tc,cr,po|pc|P|m|r
Elevação Lateral de Pernas Juntas|cr|ab,ad|pc|P|m|r
Círculos de Lado|ab|gl|pc|P|i|r
Bicicleta de Lado|ab|gl,po|pc|P|m|r
Concha no Solo (Clam)|ab|gl|pc|P|i|r
Dardo (Dart)|lo|co,gl|pc|P|i|r
Inclinação de Pelve (Pelvic Tilt)|cr|gl|pc|P|i|r
Descolamento de Cabeça (Chest Lift)|cr||pc|P|i|r
Chest Lift com Rotação|cr||pc|P|i|r
Ponte com Marcha|gl|cr,po|pc|P|m|r
Abertura de Joelho Deitado|cr|ad|pc|P|i|r
Rolamento de Parede (Roll Down)|lo|cr,po|pc|P|i|r
Estrela (Star)|cr|ab,om|pc|P|a|r
Side Bend|cr|om|pc|P|m|r
Aperto do Anel entre os Joelhos|ad|cr|aq|P|i|r
Ponte com Anel|gl|ad,po|aq|P|i|r
Aperto do Anel com os Braços|pe|om|aq|P|i|r
Chest Lift com Anel|cr|ad|aq|P|m|r
Perna de Lado com Anel|ab|ad|aq|P|m|r
Cem na Bola|cr||bs|P|m|r
Passar a Bola|cr|ad|bs|P|m|r
Rolar a Bola à Frente|cr|om|bs|P|m|r
Alongamento sobre a Bola|lo|cr|bs|P|i|t
Equilíbrio no Rolo|cr||rl|P|m|r
Ponte no Rolo|gl|po,cr|rl|P|m|r
Cisne no Rolo|lo|co|rl|P|i|r
Remada Sentada com Elástico (Rowing)|co|bi|el|P|i|r
Abertura de Perna com Elástico|ab|cr|el|P|i|r
Footwork no Reformer|qu|gl,pa|rf|P|i|r
Panturrilha no Reformer|pa||rf|P|i|r
Hundred no Reformer|cr|co|rf|P|m|r
Pés nas Alças: Círculos|ad|cr,ab|rf|P|i|r
Pés nas Alças: Sapo|ad|gl,qu|rf|P|i|r
Long Stretch no Reformer|cr|om,pe|rf|P|m|r
Elefante no Reformer|po|cr|rf|P|i|r
Alongamento de Joelhos no Reformer|cr|qu|rf|P|m|r
Afundo no Reformer|gl|qu,po|rf|P|m|r
Remada no Reformer|co|bi,om|rf|P|m|r
Puxar as Alças no Reformer|co|tc,lo|rf|P|m|r
Ponte no Reformer|gl|po|rf|P|i|r
Sereia no Reformer|cr|co|rf|P|i|r
Splits no Reformer|ad|ab,gl|rf|P|a|r
Roll Down no Cadillac|cr|lo|cd|P|i|r
Pernas nas Molas no Cadillac|po|gl,cr|cd|P|i|r
Ponte Pendurada no Cadillac|gl|lo,co|cd|P|a|r
Empurrar a Barra no Cadillac|co|lo,om|cd|P|m|r
Braços nas Molas no Cadillac|pe|om,tc|cd|P|i|r
Pressão de Pés na Cadeira|qu|gl|wc|P|i|r
Subida na Cadeira|qu|gl,cr|wc|P|m|r
Pike na Cadeira|cr|om|wc|P|a|r
Cisne na Cadeira|lo|co|wc|P|m|r
Liberação de Quadríceps com Rolo|qu||rl|B|i|t
Liberação de Panturrilha com Rolo|pa||rl|B|i|t
Liberação de Posterior com Rolo|po||rl|B|i|t
Liberação de Glúteo com Rolo|gl||rl|B|i|t
Liberação das Costas com Rolo|co||rl|B|i|t
Liberação de Dorsal com Rolo|co||rl|B|i|t
Extensão Torácica no Rolo|co||rl|B|i|r
Passar a Linha na Agulha|co|om|pc|B|i|r
Anjo na Parede|om|co|pc|B|i|r
Alongamento Dormindo de Lado|om||pc|B|i|t
Mobilidade de Punhos no Chão|an||pc|B|i|t
Círculos de Quadril|gl|ab|pc|B|i|r
Balanço de Perna à Frente|po|qu|pc|B|i|r
Balanço de Perna de Lado|ad|ab|pc|B|i|r
Alongamento do Sofá|qu||pc|B|m|t
Balanço de Adutores Ajoelhado|ad||pc|B|i|r
Agachamento com Rotação do Tronco|co|gl,ad|pc|B|m|r
Corredor com Alongamento de Posterior|po|qu|pc|B|i|r
Alongamento em Pé para os Lados|cr|co|pc|B|i|t
Alongamento de Bíceps na Parede|bi|pe|pc|B|i|t
Alongamento de Sóleo|pa||pc|B|i|t
Bebê Feliz|gl|ad,lo|pc|B|i|t
Alongamento de Pernas Afastadas|ad|po|pc|B|m|t
Pendurado para Alongar|co|om|fx|B|i|t
Respiração Diafragmática|cr||pc|B|i|t
Alongamento de Pescoço à Frente|tr||pc|B|i|t
Retração de Queixo|tr||pc|B|i|r
Cachorro para Baixo com Pedalada|pa|po,om|pc|B|i|r
Escorpião Deitado|lo|qu,pe|pc|B|m|r
Supino Guilhotina|pe|om|sm|M|a|c
Desenvolvimento Bradford|om|tc|ba|M|a|c
Supino Reto Pegada Aberta|pe|om,tc|ba|M|a|c
Supino Reto Pegada Supinada|pe|tc,om|ba|M|a|c
Supino com Barra Suíça|pe|tc|ba|M|m|c
Supino com Arco|pe|tc,om|ba|M|a|c
Supino com Elástico na Barra|pe|tc|ba|M|a|c
Supino Inclinado Pegada Neutra|pe|om,tc|ha|M|i|c
Supino Inclinado Unilateral|pe|cr,om|ha|M|m|c
Supino Inclinado Pegada Fechada|tc|pe,om|ba|M|m|c
Supino Alternado|pe|cr,tc|ha|M|m|c
Supino na Bola Suíça|pe|gl,cr|bs|M|m|c
Supino na Ponte|pe|gl,tc|ha|M|m|c
Supino no Chão Unilateral|pe|tc,cr|kb|M|i|c
Supino com Meia Descida|pe|tc|ba|M|m|c
Supino Reto na Polia|pe|tc|cb|M|m|c
Supino Inclinado na Polia|pe|om,tc|cb|M|m|c
Supino Inclinado com Elástico|pe|om|el|M|i|r
Supino Unilateral com Elástico|pe|cr|el|M|i|r
Crucifixo Unilateral|pe|cr|ha|M|m|c
Crucifixo na Bola Suíça|pe|cr,gl|bs|M|m|c
Crossover Ajoelhado|pe|om,cr|cb|M|m|c
Crossover com Mãos Cruzadas|pe|om|cb|M|m|c
Pullover na Bola Suíça|pe|co,cr|bs|M|m|c
Pullover com Elástico|co|pe|el|M|i|r
Pullover com Kettlebell|co|pe,tc|kb|M|i|c
Supino Vertical na Máquina|pe|tc|mq|M|i|c
Flexão com Peso nas Costas|pe|tc,cr|an|M|m|c
Flexão com Elástico|pe|tc|el|M|m|r
Remada Curvada na Polia|co|bi,lo|cb|M|m|c
Remada Curvada Pegada Aberta|co|om,tr|ba|M|m|c
Remada Yates|co|bi,tr|ba|M|m|c
Remada Curvada com Barra EZ|co|bi|ez|M|i|c
Remada com Barra Hexagonal|co|bi,tr|hx|M|m|c
Remada Unilateral no Landmine|co|bi|lm|M|m|c
Remada Unilateral no Smith|co|bi|sm|M|m|c
Remada Seal com Barra|co|bi,tr|ba|M|m|c
Remada Alternada|co|bi,cr|ha|M|m|c
Remada em Pé na Polia Alta|co|bi|cb|M|i|c
Remada Baixa Unilateral Sentado|co|bi,cr|cb|M|i|c
Remada Baixa com Corda|co|bi,om|cb|M|i|c
Remada Ajoelhado na Polia|co|cr,bi|cb|M|i|c
Remada Sentado com Elástico|co|bi|el|M|i|r
Remada Unilateral com Elástico|co|bi,cr|el|M|i|r
Remada com Pausa|co|bi|ha|M|m|c
Puxada com Barra Reta Fechada|co|bi|cb|M|i|c
Puxada com Barra Romana|co|bi|cb|M|i|c
Puxada com Corda|co|bi|cb|M|m|c
Puxada Unilateral Supinada|co|bi|cb|M|m|c
Pulldown Unilateral Braço Estendido|co|cr|cb|M|m|c
Pulldown Estendido com Elástico|co||el|M|i|r
Levantamento Terra Snatch Grip|po|co,tr,lo,gl|ba|M|a|c
Levantamento Terra com Pausa|po|gl,lo,qu|ba|M|a|c
Levantamento Terra Sumô com Halteres|gl|ad,qu,po|ha|M|i|c
Levantamento Terra Sumô com Kettlebell|gl|ad,qu,po|kb|M|i|c
Levantamento Terra Unilateral|po|gl,cr|kb|M|m|c
Levantamento Terra Mala|cr|po,gl,an|kb|M|m|c
Levantamento Terra com Elástico|po|gl|el|M|i|r
Levantamento Terra com Medicine Ball|po|gl,lo|md|F|i|r
Levantamento Terra Landmine|po|gl,qu|lm|M|i|c
Terra Romeno Landmine a uma Perna|po|gl,cr|lm|M|m|c
Rack Pull no Smith|lo|gl,tr,po|sm|M|m|c
Bom Dia com Elástico|po|lo,gl|el|M|i|r
Bom Dia no Smith|po|lo,gl|sm|M|m|c
Bom Dia com Halter|po|lo,gl|ha|M|i|c
Hiperextensão com Peso|lo|gl,po|an|M|m|c
Hiperextensão a uma Perna|gl|po,lo|mq|M|a|r
Desenvolvimento Sentado Pegada Neutra|om|tc|ha|M|i|c
Desenvolvimento Alternado|om|tc,cr|ha|M|i|c
Desenvolvimento Ajoelhado|om|cr,tc|ha|M|m|c
Desenvolvimento com Duplo Kettlebell|om|tc,cr|kb|M|m|c
Desenvolvimento Kettlebell Invertido|om|an,cr|kb|M|a|c
Desenvolvimento Unilateral com Halter|om|tc,cr|ha|M|i|c
Desenvolvimento com Barra Hexagonal|om|tc|hx|M|a|c
Desenvolvimento Smith Sentado pela Frente|om|tc|sm|M|i|c
Desenvolvimento Landmine Ajoelhado|om|pe,cr|lm|M|i|c
Desenvolvimento Landmine com Duas Mãos|om|pe,tc|lm|M|i|c
Desenvolvimento Scott|om|tc|ha|M|m|c
Elevação Lateral Unilateral|om||ha|M|i|c
Elevação Lateral com Kettlebell|om||kb|M|m|c
Elevação Lateral com Anilha|om||an|M|i|c
Elevação Lateral com Pausa|om||ha|M|m|c
Elevação Lateral 21|om||ha|M|m|c
Elevação Lateral por Trás na Polia|om||cb|M|m|c
Elevação Lateral Cruzada na Polia|om||cb|M|m|c
Elevação Frontal Alternada|om||ha|M|i|c
Elevação Frontal Inclinado|om|pe|ha|M|m|c
Elevação Frontal com Elástico|om||el|M|i|r
Elevação Frontal com Barra EZ|om||ez|M|i|c
Elevação Frontal com Kettlebell|om|cr|kb|M|i|c
Volante com Anilha|om|an|an|M|i|r
Crucifixo Invertido Apoiado|om|co|ha|M|i|c
Crucifixo Invertido Unilateral na Polia|om|co|cb|M|m|c
Crucifixo Invertido Deitado de Lado|om||ha|M|m|c
Face Pull com Elástico|om|co,tr|el|M|i|r
Face Pull Ajoelhado|om|co,cr|cb|M|m|c
Remada Alta com Kettlebell|om|tr|kb|M|m|c
Remada Alta com Elástico|om|tr|el|M|i|r
Remada Alta no Smith|om|tr|sm|M|m|c
Elevação em Y com Halteres|om|tr|ha|M|m|c
Elevação em Y na Polia|om|tr|cb|M|m|c
Encolhimento por Trás|tr||ba|M|m|c
Encolhimento com Kettlebell|tr|an|kb|M|i|c
Encolhimento com Elástico|tr||el|M|i|r
Encolhimento Unilateral|tr|cr|ha|M|i|c
Encolhimento Acima da Cabeça|tr|om|ba|M|a|c
Rosca Direta com Halteres|bi|an|ha|M|i|c
Rosca Direta Pegada Aberta|bi||ba|M|i|c
Rosca Direta Pegada Fechada|bi||ba|M|i|c
Rosca Direta no Smith|bi||sm|M|i|c
Rosca com Anilha|bi|an|an|M|i|c
Rosca com Pausa|bi||ha|M|m|c
Rosca Negativa|bi||ba|M|a|c
Rosca Sentado|bi||ha|M|i|c
Rosca Martelo com Barra Neutra|bi|an|ba|M|i|c
Rosca Martelo Inclinada|bi|an|ha|M|m|c
Rosca Martelo com Kettlebell|bi|an|kb|M|i|c
Rosca Martelo com Elástico|bi|an|el|M|i|r
Rosca Scott com Barra|bi||ba|M|m|c
Rosca Scott na Polia|bi||cb|M|m|c
Rosca Spider com Halteres|bi||ha|M|m|c
Rosca Concentrada na Polia|bi||cb|M|m|c
Rosca com Corda na Polia Alta Ajoelhado|bi||cb|M|m|c
Rosca com Toalha|bi|an|pc|M|i|r
Rosca Isométrica na Parede|bi||ha|M|m|t
Tríceps Pulley Barra V|tc||cb|M|i|c
Tríceps Corda Unilateral|tc||cb|M|i|c
Tríceps Francês Sentado com Dois Halteres|tc||ha|M|m|c
Tríceps Francês na Polia Baixa|tc||cb|M|m|c
Tríceps Francês com Elástico|tc||el|M|i|r
Tríceps Francês com Kettlebell|tc|cr|kb|M|m|c
Tríceps Testa Inclinado|tc||ez|M|m|c
Tríceps Testa Declinado|tc||ez|M|a|c
Tríceps Testa no Chão|tc||ha|M|i|c
Tríceps Testa com Kettlebell|tc||kb|M|m|c
Tríceps Coice com os Dois Braços|tc|om|ha|M|m|c
Tríceps Coice com Elástico|tc||el|M|i|r
Tríceps Coice com Kettlebell|tc||kb|M|m|c
Supino Fechado com Halteres|tc|pe|ha|M|i|c
Supino Fechado com Elástico|tc|pe|el|M|i|r
Mergulho entre Bancos com Peso|tc|pe|an|M|a|c
Mergulho com Peso|tc|pe,om|fx|M|a|pc
Barra Fixa com Peso|co|bi|fx|M|a|pc
Rosca Punho por Trás|an||ba|M|m|c
Rosca Punho com Elástico|an||el|M|i|r
Rosca Punho Inversa com Halteres|an||ha|M|i|c
Rosca Punho Inversa na Polia|an||cb|M|i|c
Rosca Inversa com Halteres|an|bi|ha|M|i|c
Rosca Inversa com Elástico|an|bi|el|M|i|r
Extensão dos Dedos com Elástico|an||el|M|i|r
Suspensão com Toalha|an|co|fx|M|a|t
Segurar Barra Pesada|an|tr|ba|M|m|t
Agachamento Livre Barra Baixa|qu|gl,lo,po|ba|M|a|c
Agachamento 1 e Meio|qu|gl|ba|M|m|c
Agachamento Lento|qu|gl|ba|M|m|c
Agachamento Frontal com Halteres|qu|gl,cr|ha|M|i|c
Agachamento Frontal no Smith|qu|gl|sm|M|m|c
Agachamento Sumô com Barra|ad|gl,qu|ba|M|m|c
Agachamento Sumô no Smith|ad|gl,qu|sm|M|i|c
Agachamento Sumô na Polia|ad|gl,qu|cb|M|i|c
Agachamento Sumô no Step|ad|gl,qu|kb|M|m|c
Agachamento com Halteres ao Lado|qu|gl|ha|M|i|c
Agachamento com Barra Hexagonal|qu|gl,po|hx|M|i|c
Agachamento Goblet com Pausa|qu|gl,cr|kb|M|i|c
Agachamento com Miniband|qu|gl,ab|el|M|i|r
Agachamento na Bola|qu|gl|bs|M|i|r
Agachamento a uma Perna no Smith|qu|gl|sm|M|a|c
Agachamento Búlgaro com Barra|qu|gl|ba|M|a|c
Agachamento Búlgaro com Kettlebell|qu|gl|kb|M|m|c
Agachamento Búlgaro no TRX|qu|gl,cr|trx|C|m|r
Agachamento Búlgaro para Glúteo|gl|qu,po|ha|M|m|c
Agachamento Cossaco com Peso|ad|gl,qu|kb|M|a|c
Agachamento Jefferson|qu|ad,gl,po|ba|M|a|c
Agachamento Hack com Barra|qu|gl,po|ba|M|a|c
Agachamento em V na Máquina|qu|gl|mq|M|i|c
Leg Press com Pés Juntos|qu|gl|mq|M|i|c
Leg Press com Pés Baixos|qu||mq|M|m|c
Afundo com Kettlebell|qu|gl|kb|M|i|c
Afundo Reverso com Barra|gl|qu,po|ba|M|m|c
Afundo Reverso no Smith|gl|qu|sm|M|i|c
Afundo Reverso com Déficit|gl|qu,po|ha|M|m|c
Afundo Parado com Kettlebell|qu|gl|kb|M|i|c
Afundo Parado com Barra|qu|gl|ba|M|m|c
Afundo Lateral com Kettlebell|ad|qu,gl|kb|M|i|c
Afundo Lateral no Deslizante|ad|qu,gl|pc|C|m|r
Afundo com Rotação|qu|cr,gl|md|F|i|r
Passada com Barra|qu|gl,cr|ba|M|a|c
Passada com Kettlebell no Alto|qu|om,cr,gl|kb|F|a|c
Passada para Trás|gl|qu|pc|C|m|r
Subida no Banco com Barra|qu|gl|ba|M|a|c
Subida no Banco com Kettlebell|qu|gl|kb|M|i|c
Subida Lateral no Banco|gl|qu,ab|ha|M|m|c
Subida Cruzada no Banco|gl|qu,ab|ha|M|m|c
Extensora com Elástico em Pé|qu||el|M|m|r
Cadeira Extensora Isométrica|qu||mq|M|i|t
Cadeira Extensora 21|qu||mq|M|m|c
Cadeira Extensora com Pés para Fora|qu|ad|mq|M|i|c
Mesa Flexora Unilateral|po||mq|M|i|c
Cadeira Flexora Unilateral|po||mq|M|i|c
Mesa Flexora com Pausa|po||mq|M|m|c
Flexora no Deslizante|po|gl|pc|C|m|r
Flexora a uma Perna na Bola|po|gl,cr|bs|C|a|r
Nórdica Assistida com Elástico|po|gl|el|C|m|r
Glute Ham Raise|po|gl,lo|mq|M|a|r
Elevação Pélvica com Elástico|gl|po|el|M|i|r
Elevação Pélvica com Kettlebell|gl|po|kb|M|i|c
Elevação Pélvica com Pausa|gl|po|ba|M|m|c
Elevação Pélvica Aberta|gl|ab,ad|ha|M|i|c
Elevação Pélvica na Extensora|gl|po|mq|M|m|c
Ponte com Barra no Chão|gl|po|ba|M|m|c
Ponte com Kettlebell|gl|po|kb|M|i|c
Ponte com Abdução|gl|ab|el|M|i|r
Ponte com Calcanhares Longe|po|gl|pc|C|m|r
Frog Pump com Peso|gl||ha|M|i|c
Coice no Smith|gl|po|sm|M|m|c
Coice na Polia com Joelho Dobrado|gl||cb|M|m|c
Coice em Pé com Elástico|gl|po|el|M|i|r
Coice Diagonal na Polia|gl|ab|cb|M|m|c
Pull Through com Elástico|gl|po|el|M|i|r
Cadeira Abdutora com Tronco Inclinado|ab|gl|mq|M|i|c
Abdução Deitado com Miniband|ab|gl|el|M|i|r
Fire Hydrant com Miniband|ab|gl|el|M|i|r
Caminhada para Frente com Miniband|ab|gl,qu|el|M|i|r
Elevação de Quadril em Pé (Hip Hike)|ab|cr|bc|M|m|r
Adução Deitado com Peso|ad||an|M|i|c
Adução em Pé com Miniband|ad||el|M|i|r
Prancha de Copenhague com Joelho|ad|cr|bc|C|m|t
Panturrilha em Pé com Halteres|pa||ha|M|i|c
Panturrilha em Pé a uma Perna na Máquina|pa||mq|M|m|c
Panturrilha no Hack a uma Perna|pa||mq|M|m|c
Panturrilha com Elástico|pa||el|M|i|r
Panturrilha no Smith Sentado|pa||sm|M|m|c
Panturrilha com Joelho Dobrado|pa||pc|C|i|r
Panturrilha em Pé com Pausa|pa||mq|M|m|c
Caminhada na Ponta dos Pés|pa||ha|M|i|t
Caminhada nos Calcanhares|pa||pc|C|i|t
Abdominal Supra na Polia Deitado|cr||cb|M|m|c
Abdominal com Halter no Peito|cr||ha|M|i|c
Abdominal Canivete com Peso|cr||ha|M|a|c
Abdominal Declinado com Peso|cr||an|M|a|c
Abdominal Infra na Polia|cr||cb|M|m|c
Elevação de Pernas com Peso|cr||fx|M|a|c
Elevação de Joelhos com Giro|cr||fx|C|m|r
Flexão Lateral na Polia|cr||cb|M|i|c
Flexão Lateral com Kettlebell|cr||kb|M|i|c
Rotação na Polia|cr||cb|M|m|c
Rotação com Elástico|cr||el|M|i|r
Lenhador com Elástico|cr|om|el|M|i|r
Lenhador com Halter|cr|om|ha|M|i|c
Pallof Ajoelhado|cr||cb|M|i|c
Pallof acima da Cabeça|cr|om|cb|M|m|c
Roda Abdominal com Barra|cr|om|ba|M|a|r
Prancha com Remada na Polia|cr|co|cb|M|a|c
Prancha com Arrasto de Peso|cr|om|kb|F|m|r
Bird Dog com Remada|cr|co|ha|M|a|c
Dead Bug com Peso|cr||ha|M|m|c
Dead Bug com Elástico|cr||el|M|i|r
Flexão com Pausa|pe|tc,cr|pc|C|m|r
Flexão Alternada na Bola|pe|tc,cr|md|C|m|r
Flexão com Joelho ao Lado|pe|cr,tc|pc|C|m|r
Flexão com Rotação|pe|cr,om|pc|C|m|r
Flexão com Mão Solta|pe|tc,cr|pc|C|i|r
Flexão Fechada|tc|pe|pc|C|m|r
Flexão em Degraus|pe|tc,cr|pc|C|m|r
Flexão a uma Perna|pe|tc,cr,gl|pc|C|m|r
Flexão com Pés na Bola|pe|cr,tc|bs|C|a|r
Flexão com Batida nas Coxas|pe|tc,cr|pc|C|a|r
Flexão Escapular|om|cr|pc|C|i|r
Flexão com Mãos para Trás|om|pe,tc|pc|C|a|r
Flexão em Parada de Mão com Déficit|om|tc,tr|pc|C|a|r
Parada de Mão Livre|om|cr,an|pc|C|a|t
Parada de Cabeça|om|cr|pc|C|a|t
Parada de Mão de Barriga para a Parede|om|cr|pc|C|a|t
Toque no Ombro em Parada de Mão|om|cr|pc|C|a|r
Pike Isométrico|om|cr,tc|pc|C|m|t
Barra Fixa com Pausa|co|bi|fx|C|a|r
Barra Fixa Lenta|co|bi|fx|C|a|r
Barra Fixa Fechada|co|bi|fx|C|m|r
Barra Fixa Pegada Mista|co|bi,cr|fx|C|m|r
Barra Fixa Máquina de Escrever|co|bi,tc|fx|C|a|r
Barra Fixa com Toalha|co|an,bi|fx|C|a|r
Barra Fixa em Volta ao Mundo|co|bi,om|fx|C|a|r
Barra Fixa Explosiva|co|bi|fx|C|a|r
Barra Fixa com Palma|co|bi,pe|fx|C|a|r
Barra Fixa com um Braço|co|bi,an|fx|C|a|r
Suspensão Ativa|co|tr|fx|C|i|t
Suspensão com um Braço|an|co|fx|C|a|t
Suspensão Supinada em 90 Graus|bi|co|fx|C|m|t
Rosca na Barra Fixa|bi|co|fx|C|a|r
Tríceps na Barra Baixa|tc|cr|fx|C|m|r
Tríceps Esfinge no Banco|tc|cr|bc|C|i|r
Mergulho com Pausa|tc|pe,om|fx|C|a|r
Mergulho com Elástico|tc|pe|fx|C|i|r
Mergulho Negativo|tc|pe,om|fx|C|m|r
Mergulho na Barra Reta|pe|tc,om|fx|C|a|r
Mergulho Coreano|om|tc,pe|fx|C|a|r
Apoio nas Paralelas|tc|om,cr|fx|C|i|t
Caminhada nas Paralelas|om|tc,cr|fx|C|a|t
L-sit Grupado|cr|tc|fx|C|m|t
V-sit|cr|qu,tc|pc|C|a|t
Manna Grupada|cr|om,tc|pc|C|a|t
Front Lever a uma Perna|co|cr,bi|fx|C|a|t
Front Lever com Pernas Abertas|co|cr|fx|C|a|t
Remada em Front Lever Grupado|co|bi,cr|fx|C|a|r
Descida em Front Lever|co|cr|fx|C|a|r
Back Lever Grupado|co|om,cr|ag|C|a|t
Planche Avançada Grupada|om|pe,cr,tc|pc|C|a|t
Planche com Pernas Abertas|om|pe,cr,tc|pc|C|a|t
Sapo em Equilíbrio|om|cr,an|pc|C|m|t
Bandeira Humana Grupada|om|co,cr|fx|C|a|t
Dragon Flag com Joelhos Dobrados|cr|co|bc|C|a|r
Crucifixo no TRX|pe|cr,om|trx|C|a|r
Crucifixo Invertido no TRX|om|co|trx|C|m|r
Face Pull no TRX|om|co,tr|trx|C|m|r
Remada no TRX com uma Mão|co|bi,cr|trx|C|m|r
Mergulho no TRX|tc|pe,om|trx|C|a|r
Afundo no TRX|qu|gl|trx|C|i|r
Pistol no TRX|qu|gl,cr|trx|C|m|r
Salto no TRX|qu|gl,pa|trx|C|m|r
Ponte no TRX|gl|po|trx|C|m|r
Escalador no TRX|cr|om|trx|C|m|r
Prancha Lateral no TRX|cr|ab|trx|C|a|t
Roda no TRX|cr|om|trx|C|a|r
Agachamento Isométrico na Meia Ponta|qu|pa|pc|C|m|t
Agachamento com Pés Juntos|qu|gl|pc|C|i|r
Agachamento Sumô sem Carga|ad|gl,qu|pc|C|i|r
Agachamento com Pulso|qu|gl|pc|C|i|r
Agachamento Dragão|qu|gl,cr|pc|C|a|r
Agachamento Sissy Assistido|qu|cr|pc|C|m|r
Agachamento Patinador|qu|gl|pc|C|a|r
Nórdica Inversa Assistida|qu|cr|el|C|m|r
Afundo Cruzado|gl|qu,ab|pc|C|i|r
Afundo Relógio|qu|gl,ad|pc|C|m|r
Afundo com Joelho Alto|gl|qu,cr|pc|C|m|r
Afundo com Pulso|qu|gl|pc|C|m|r
Ajoelhar e Levantar|qu|gl,cr|pc|C|i|r
Subida no Banco com Corrida|qu|gl,pa|bc|C|m|r
Ponte Isométrica a uma Perna|gl|po,cr|pc|C|m|t
Ponte na Ponta dos Pés|gl|po,pa|pc|C|i|r
Ponte com Joelho no Peito|gl|po|pc|C|m|r
Elevação de Perna em Quatro Apoios|gl|lo|pc|C|i|r
Círculos em Quatro Apoios|gl|ab|pc|C|i|r
Coice de Sapo|gl|po|bc|C|i|r
Elevação Lateral de Perna em Pé|ab|gl|pc|C|i|r
Isometria de Adutores com Bola|ad||bs|C|i|t
Panturrilha no Agachamento|pa|qu|pc|C|m|r
Panturrilha com Salto Baixo|pa||pc|C|i|r
Tibial Sentado com Elástico|pa||el|C|i|r
Prancha com Pés Elevados|cr|om|bc|C|m|t
Prancha com Elevação de Perna|cr|gl|pc|C|m|r
Prancha com Braço à Frente|cr|om|pc|C|m|r
Prancha com Joelho ao Cotovelo|cr|om|pc|C|m|r
Prancha com Abertura de Pés|cr|ab|pc|C|i|r
Prancha Estrela|cr|ab,om|pc|C|a|t
Prancha Lateral com Giro|cr|om|pc|C|m|r
Prancha Lateral de Joelhos|cr|ab|pc|C|i|t
Prancha de Joelhos|cr||pc|C|i|t
Prancha RKC|cr|gl|pc|C|m|t
Prancha com Alavanca Longa|cr|om|pc|C|a|t
Prancha com Remo dos Pés|cr|om|pc|C|m|r
Tesoura Vertical|cr||pc|C|m|r
Batida de Pernas Deitado|cr||pc|C|i|t
Abdominal com Pernas para o Alto|cr||pc|C|i|r
Abdominal Reverso com Elevação|cr||pc|C|m|r
Abdominal V Alternado|cr||pc|C|m|r
Abdominal Borboleta|cr||pc|C|i|r
Abdominal Cotovelo no Joelho|cr||pc|C|i|r
Abdominal em Pé|cr||pc|C|i|r
Sentar e Recolher|cr||bc|C|i|r
Vácuo Abdominal|cr||pc|C|i|t
Canoinha Grupada|cr||pc|C|i|t
Arco e Canoa|cr|lo|pc|C|m|r
Super-Homem Isométrico|lo|gl|pc|C|i|t
Nadador no Chão|lo|om,co|pc|C|i|r
Y T W no Chão|om|tr,co|pc|C|i|r
Pendurado em Meia Volta|cr|co|fx|C|a|r
Elevação de Perna Alternada na Barra|cr||fx|C|m|r
Bicicleta na Barra|cr||fx|C|m|t
L na Barra|cr|co|fx|C|a|t
Agachamento Frontal do Cross|qu|gl,cr|ba|F|m|c
Clean com Duplo Kettlebell|ct|gl,po|kb|F|a|c
Swing com Duplo Kettlebell|gl|po,cr|kb|F|a|c
Snatch com Pausa no Alto|ct|om,gl|kb|F|a|c
Thruster com um Braço|ct|qu,om|kb|F|m|c
Thruster com Medicine Ball|ct|qu,om|md|F|i|r
Agachamento com Bola e Giro|qu|cr|md|F|i|r
Agachamento com Peso no Alto e Halter|qu|om,cr|ha|F|a|c
Terra e Remada com Kettlebell|po|co,gl|kb|F|m|c
Agachar e Pressionar com Halteres|ct|qu,om|ha|F|i|c
Rosca e Desenvolvimento|bi|om|ha|F|i|c
Afundo com Rosca|qu|bi,gl|ha|F|i|c
Afundo com Desenvolvimento|qu|om,gl|ha|F|m|c
Agachamento com Elevação Frontal|qu|om|ha|F|i|c
Remada e Tríceps Coice|co|tc|ha|F|i|c
Complexo com Barra|ct|po,co,om,qu|ba|F|a|c
Complexo com Kettlebell|ct|gl,om,qu|kb|F|m|c
Bear Complex|ct|qu,om,gl|ba|F|a|c
Hang Snatch com Halter|ct|gl,om|ha|F|m|c
Clean e Jerk com Halteres|ct|om,qu|ha|F|m|c
Muscle Clean|ct|tr,om|ba|F|a|c
Muscle Snatch|ct|om,tr|ba|F|a|c
Puxada de Clean (Clean Pull)|po|tr,gl,qu|ba|F|a|c
Drop Snatch|ct|om,qu|ba|F|a|c
Agachamento Overhead com Bastão|qu|om,cr|pc|F|i|r
Thruster com Saco de Areia|ct|qu,om|sb|F|m|c
Afundo com Saco no Ombro|qu|gl,cr|sb|F|m|c
Terra com Saco de Areia|po|gl,lo|sb|F|i|c
Saco de Areia por cima do Ombro|ct|gl,po,lo|sb|F|a|c
Rotação com Saco de Areia|cr|om|sb|F|m|c
Arrasto de Saco em Prancha|cr|om|sb|F|m|r
Carregar Pedra (Atlas Stone)|ct|gl,lo,bi|at|F|a|c
Levantar Tora (Log Press)|om|ct,tc|lg|F|a|c
Caminhada Yoke|ct|tr,qu,cr|yk|F|a|c
Segurar em Cruz (Crucifix Hold)|om|an|ha|F|m|t
Caminhada do Fazendeiro com Barra Hexagonal|ct|an,tr|hx|F|m|c
Caminhada com Anilhas na Pinça|an|tr|an|F|m|t
Caminhada Cruzada com Peso|ct|cr,om|kb|F|m|c
Caminhada Abraçando Halter|cr|bi,qu|ha|F|i|c
Salto na Caixa a uma Perna|qu|gl,pa|cx|F|a|r
Salto na Caixa Sentado|gl|qu,pa|cx|F|m|r
Salto na Caixa com Peso|qu|gl|cx|F|a|c
Subida na Caixa Explosiva|qu|gl,pa|cx|F|m|r
Descida Lenta da Caixa|qu|gl|cx|F|m|r
Saltos sobre Barreiras|qu|gl,pa|pc|F|a|r
Salto a uma Perna no Lugar|pa|qu|pc|F|m|r
Salto Lateral a uma Perna|gl|pa,qu|pc|F|a|r
Salto com Joelho Alto (Power Skip)|gl|pa,qu|pc|F|m|r
Passadas Saltadas (Bounding)|gl|po,pa|pc|F|a|r
Agachamento Isométrico com Salto|qu|gl|pc|F|m|r
Salto com Barra Hexagonal|qu|gl,pa|hx|F|a|c
Polichinelo com Agachamento|qu|ab,om|pc|F|i|r
Polichinelo Frontal|om|pe,pa|pc|F|i|r
Meio Polichinelo sem Salto|ab|om|pc|F|i|r
Burpee sem Salto|ct|pe,qu|pc|F|i|r
Burpee com Barra Fixa|ct|co,pe|fx|F|a|r
Burpee com Escalador|ct|cr,pe|pc|F|m|r
Burpee Lateral|ct|qu,pe|pc|F|m|r
Burpee com Remada|ct|co,pe|ha|F|a|c
Escalador Cruzado|cr|om|pc|F|m|r
Escalador Lento|cr|om|pc|F|i|r
Escalador com Deslizante|cr|om|pc|F|m|r
Caminhada do Urso para o Lado|ct|cr,om|pc|F|m|t
Caminhada do Urso para Trás|ct|om,qu|pc|F|m|t
Caminhada do Crocodilo|ct|pe,cr|pc|F|a|t
Caminhada do Pato|qu|gl|pc|F|m|t
Caminhada da Foca|pe|tc,cr|pc|F|m|t
Salto do Sapo|gl|qu,pa|pc|F|m|r
Rolamento e Levantar|cr|qu,gl|pc|F|m|r
Giro do Escorpião em Pé|ct|om,cr|pc|F|a|r
Corda Naval: Ondas para Fora|om|cr|cn|F|m|t
Corda Naval com Polichinelo|ct|om,ab|cn|F|m|t
Corda Naval com Afundo|ct|qu,om|cn|F|a|t
Corda Naval Sentado|om|cr|cn|F|m|t
Corda Naval em Prancha|cr|om|cn|F|a|t
Slam Ball com Burpee|ct|cr,pe|sl|F|a|r
Slam Ball Lateral|cr|om|sl|F|m|r
Arremesso Ajoelhado|cr|pe,om|md|F|m|r
Arremesso para o Alto|ct|gl,om|md|F|m|r
Abdominal com Passe de Bola|cr||md|F|m|r
Passe Lateral Ajoelhado|cr|om|md|F|m|r
Empurrar Trenó Baixo|qu|gl,cr|tn|F|a|c
Remada no Trenó|co|bi,po|tn|F|m|c
Trenó com Corda|co|bi,cr|tn|F|m|c
Arrastar Trenó de Lado|ab|ad,gl|tn|F|m|c
Salto no Pneu|qu|gl,pa|pn|F|m|r
Escada de Agilidade: Um Pé|pa|qu|pc|F|i|t
Escada de Agilidade: Dentro e Fora|pa|ab,qu|pc|F|m|t
Corrida em Zigue-Zague|qu|gl,pa|pc|F|m|t
Teste em T|qu|ab,gl|pc|F|m|t
Corrida Parada com Braços|ct|cr|pc|F|i|t
Calcanhar no Glúteo|po|pa|pc|F|i|t
Sombra de Boxe|ct|om,cr|pc|F|i|t
Chute Frontal|gl|qu,cr|pc|F|i|r
Sit-up na Corda|cr|co|cv|F|m|r
Salto de Corda Alternado|pa|qu|cp|F|i|t
Salto de Corda Cruzado|pa|om|cp|F|a|t
Alongamento de Glúteo Sentado|gl||pc|B|i|t
Alongamento de Glúteo Cruzado Sentado|gl|ab|pc|B|i|t
Alongamento do Trato Iliotibial|ab||pc|B|i|t
Alongamento de Posterior em Pé|po||pc|B|i|t
Alongamento de Posterior Deitado com Faixa|po||el|B|i|t
Alongamento de Quadríceps Deitado de Lado|qu||pc|B|i|t
Alongamento de Quadríceps de Bruços|qu||el|B|i|t
Alongamento de Adutores em Pé|ad||pc|B|i|t
Alongamento de Adutores na Parede|ad||pc|B|i|t
Pernas na Parede|po||pc|B|i|t
Afundo com Braço no Alto|qu|cr,co|pc|B|i|t
Lagarto (Lizard)|gl|ad,qu|pc|B|m|t
Meia Espacate|po||pc|B|m|t
Espacate Frontal|po|qu,ad|pc|B|a|t
Espacate Lateral|ad|po|pc|B|a|t
Panqueca Sentado|ad|po|pc|B|m|t
Alongamento de Peitoral no Chão|pe|om|pc|B|i|t
Alongamento de Peitoral no Batente|pe|om|pc|B|i|t
Abrir o Peito com as Mãos Atrás|pe|om|pc|B|i|t
Alongamento de Ombro com Toalha|om|tc|pc|B|i|t
Alongamento de Ombro no Banco|om|co|bc|B|m|t
Alongamento de Trapézio com Mão|tr||pc|B|i|t
Alongamento da Escápula|tr||pc|B|i|t
Círculos de Pescoço em Meia Lua|tr||pc|B|i|r
Círculos de Ombro|tr|om|pc|B|i|r
Círculos de Punho|an||pc|B|i|r
Extensão de Punho em Quatro Apoios|an||pc|B|i|t
Abrir e Fechar as Mãos|an||pc|B|i|r
Círculos de Tornozelo|pa||pc|B|i|r
Alongamento do Tibial|pa||pc|B|i|t
Alongamento da Sola do Pé|pa||pc|B|i|t
Rolar a Bolinha no Pé|pa||pc|B|i|t
Descida do Calcanhar no Degrau|pa||pc|B|i|t
Rotação de Tronco em Pé|cr|lo|pc|B|i|r
Rotação Torácica em Quatro Apoios|co|cr|pc|B|i|r
Rotação Torácica no Agachamento|co|qu|pc|B|m|r
Inclinação de Pelve em Pé|lo|cr|pc|B|i|r
Joelho ao Peito Alternado|lo|gl|pc|B|i|t
Torção com Pernas Cruzadas|lo|gl|pc|B|i|t
Limpador de Para-brisa Sentado|gl|ad|pc|B|i|r
Rotação de Quadril em Pé (CAR)|gl|ab|pc|B|m|r
Rotação de Ombro Controlada (CAR)|om||pc|B|m|r
Agachamento com Apoio e Balanço|ad|pa,gl|pc|B|i|t
Tornozelo Ajoelhado com Peso|pa||kb|B|m|t
Bom Dia sem Carga|po|lo|pc|B|i|r
Caminhada com Chute Reto|po|cr|pc|B|i|r
Caminhada Abraçando o Joelho|gl|pa|pc|B|i|r
Caminhada com Quadríceps|qu||pc|B|i|r
Liberação de Adutores com Rolo|ad||rl|B|m|t
Liberação da Lateral da Coxa com Rolo|ab||rl|B|m|t
Liberação do Tibial com Rolo|pa||rl|B|m|t
Liberação de Peitoral com Bolinha|pe||pc|B|i|t
Liberação de Trapézio com Bolinha|tr||pc|B|i|t
Guerreiro I|qu|om,gl|pc|B|i|t
Guerreiro II|qu|ad,om|pc|B|i|t
Guerreiro III|gl|po,cr|pc|B|m|t
Triângulo|po|cr,ad|pc|B|i|t
Árvore|gl|pa|pc|B|i|t
Cadeira de Ioga|qu|gl,om|pc|B|i|t
Saudação ao Sol|ct|om,po|pc|B|i|r
Camelo|qu|pe,lo|pc|B|a|t
Arco Deitado|qu|lo,pe|pc|B|m|t
Arado|lo|po|pc|B|a|t
Vela|cr|lo|pc|B|a|t
Esfinge|lo|cr|pc|B|i|t
Dobra à Frente em Pé|po|lo|pc|B|i|t
Relaxamento Final|ct||pc|B|i|t
Corrida em Subida|qu|gl,pa|pc|K|m|d
Corrida Leve|qu|pa,po|pc|K|i|d
Corrida Intercalada com Caminhada|qu|pa|pc|K|i|d
Tiros de Corrida|qu|po,gl|pc|K|a|d
Corrida de Ritmo|qu|pa,po|pc|K|m|d
Corrida na Areia|pa|qu,gl|pc|K|m|d
Caminhada com Mochila|qu|gl,tr|pc|K|m|d
Trilha|qu|gl,pa|pc|K|m|d
Caminhada Nórdica|qu|om,co|pc|K|i|d
Bicicleta ao Ar Livre|qu|gl,po|bk|K|i|d
Subida de Bicicleta|qu|gl,pa|bk|K|a|d
Tabata na Bicicleta|qu|gl|bk|K|a|k
Bicicleta com uma Perna|qu|po|bk|K|a|k
Remo Longo|co|qu,po|rm|K|i|d
Remo só com as Pernas|qu|gl|rm|K|i|d
Elíptico de Costas|qu|gl,pa|ep|K|m|k
Esteira de Costas|qu|pa|es|K|m|k
Esteira 12-3-30|gl|pa,qu|es|K|m|k
Esteira Desligada|qu|gl,po|es|K|a|k
Escada de Dois em Dois|gl|qu|ec|K|m|k
Tiros na Escada|qu|gl,pa|ec|K|a|k
Corda em Ritmo Leve|pa|om|cp|K|i|t
Corda com Joelho Alto|qu|pa|cp|K|m|t
Corda a uma Perna|pa||cp|K|a|t
Natação Livre|co|om,ct|pc|K|m|d
Corrida na Água|qu|ct|pc|K|i|t
Dança Livre|ct|qu,pa|pc|K|i|t
Step Básico|qu|pa,gl|st|K|i|t
Patinação|gl|qu,ab|pc|K|m|d
Chute Lateral Frente e Atrás|gl|ab,cr|pc|P|m|r
Chute Lateral Sobe e Desce|ab|gl|pc|P|i|r
Batidas de Calcanhar (Heel Beats)|gl|po|pc|P|i|r
Cisne Mergulho (Swan Dive)|lo|gl,co|pc|P|a|r
Balanço com Pés nas Mãos (Rocking)|qu|lo|pc|P|a|r
Equilíbrio Controlado (Control Balance)|cr|po,lo|pc|P|a|r
Caranguejo de Pilates (Crab)|cr|lo|pc|P|a|r
Teaser com uma Perna|cr||pc|P|m|r
Teaser com Joelhos Dobrados|cr||pc|P|i|r
Meio Enrolar (Half Roll Back)|cr|lo|pc|P|i|r
Alongamento com uma Perna Reta|cr|po|pc|P|m|r
Prancha com Joelhos no Ar|cr|qu,om|pc|P|i|t
Prancha com Pés Alternados|cr|gl|pc|P|m|r
Elevação de Braços Deitado|om|cr|pc|P|i|r
Círculos de Braço Deitado|om|cr|pc|P|i|r
Escápulas Deitado|tr|om|pc|P|i|r
Tração de Calcanhar Deitado|cr|gl|pc|P|i|r
Extensão de Costas Curta|lo|gl|pc|P|i|r
Extensão de Costas com Braços em T|lo|co,om|pc|P|m|r
Ponte com uma Perna Esticada|gl|po,cr|pc|P|m|r
Ponte Vértebra a Vértebra|gl|lo,po|pc|P|i|r
Passé Lateral|ab|gl|pc|P|m|r
Elevação Interna de Coxa|ad||pc|P|i|r
Agachamento em Pé de Pilates|qu|gl,ad|pc|P|i|r
Equilíbrio na Ponta dos Pés|pa|cr|pc|P|i|r
Descer a Parede em Agachamento|qu|gl|pc|P|i|r
Alongar e Abrir com Anel|pe|om|aq|P|i|r
Anel nos Tornozelos|ad|cr|aq|P|m|r
Teaser com Anel|cr|ad|aq|P|a|r
Enrolar com Anel|cr||aq|P|i|r
Ponte com Pés na Bola e Enrolar|gl|po,cr|bs|P|m|r
Prancha com Pernas na Bola|cr|om|bs|P|m|t
Abdominal Lateral na Bola|cr||bs|P|m|r
Cisne na Bola|lo|gl|bs|P|i|r
Sentar e Quicar na Bola|cr|qu|bs|P|i|t
Marcha na Bola|cr|qu|bs|P|i|r
Remada com Elástico em Pé|co|bi|el|P|i|r
Abraço com Elástico (Hug)|pe|om|el|P|i|r
Rotação de Ombro com Elástico|om||el|P|i|r
Chute com Elástico Deitado|po|qu,cr|el|P|i|r
Círculos de Perna com Elástico|gl|ad,po|el|P|i|r
Abdominal no Rolo|cr||rl|P|m|r
Prancha com Rolo|cr|om|rl|P|a|r
Marcha no Rolo|cr||rl|P|m|r
Cem no Reformer com Alças|cr|co|rf|P|m|t
Coordenação no Reformer|cr|tc|rf|P|m|r
Remo Alto no Reformer|co|bi,cr|rf|P|m|r
Prancha Longa para Baixo|pe|tc,cr|rf|P|m|r
Alongamento Longo de Costas|tc|om,cr|rf|P|a|r
Serpente no Reformer|cr|om,ab|rf|P|a|r
Corrida no Reformer|pa|qu|rf|P|i|r
Agachamento em Pé no Reformer|qu|gl,ad|rf|P|m|r
Abraço no Reformer|pe|om|rf|P|i|r
Tríceps Ajoelhado no Reformer|tc|cr|rf|P|m|r
Alongamento de Posterior no Reformer|po||rf|P|i|t
Macaco no Cadillac|po|cr,lo|cd|P|m|r
Torre no Cadillac|po|gl,lo|cd|P|m|r
Gato no Cadillac|lo|cr,om|cd|P|m|r
Pernas em Bicicleta nas Molas|po|qu,cr|cd|P|m|r
Tríceps na Cadeira|tc|om|wc|P|m|r
Afundo na Cadeira|qu|gl|wc|P|m|r
Panturrilha na Cadeira|pa||wc|P|i|r
`;

  const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const lista = [], porId = {};
  RAW.trim().split("\n").forEach((ln, n) => {
    ln = ln.trim(); if (!ln) return;
    let id = null, m = ln.match(/^([a-z0-9]+):(.*)$/);
    if (m) { id = m[1]; ln = m[2]; }
    const [nome, g, sec, eq, tp, nv, rg] = ln.split("|");
    if (!GRUPOS[g] || !EQUIPS[eq] || !TIPOS[tp] || !NIVEIS[nv] || !REG_COD[rg]) { console.error("exercicios.js: linha inválida", n, ln); return; }
    if (!id) { id = slug(nome + "-" + EQUIPS[eq]); let k = 2; while (porId[id]) id = slug(nome + "-" + EQUIPS[eq]) + "-" + k++; }
    if (porId[id]) { console.error("exercicios.js: id repetido", id); return; }
    const reg = REG_COD[rg];
    const ex = {
      id, nome, grupo: g, grupoNome: GRUPOS[g],
      secundarios: sec ? sec.split(",").filter(Boolean) : [],
      equip: eq, equipNome: EQUIPS[eq], tipo: tp, tipoNome: TIPOS[tp], nivel: NIVEIS[nv],
      registro: reg, colunas: REGS[reg].cols.map(c => c.l)
    };
    ex.secundariosNomes = ex.secundarios.map(s => GRUPOS[s]);
    lista.push(ex); porId[id] = ex;
  });
  window.POTE_EX = { lista, porId, GRUPOS, EQUIPS, TIPOS, NIVEIS, REGS };
})();
