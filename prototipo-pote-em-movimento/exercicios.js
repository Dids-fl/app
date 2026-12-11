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
    ep: "Elíptico", rm: "Remo ergômetro", ec: "Escada", ai: "Air bike", cp: "Corda de pular"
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
