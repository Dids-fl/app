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
    aq: "Anel/magic circle", rl: "Rolo/foam roller", at: "Pedra/atlas stone", lg: "Tora/log", yk: "Yoke", st: "Step",
    mo: "Mochila", ca: "Cadeira", dz: "Deslizante/toalha", bt: "Bastão",
    cl: "Clava", mc: "Macebell", bu: "Saco búlgaro", br: "Barrel", pp: "Ped-o-pull", bf: "Barra flexível",
    rg: "Régua de escalada", pq: "Prancha de equilíbrio", cf: "Corretor de pés", vt: "Colete de peso",
    tz: "Caneleira", bp: "Bola pequena", by: "Bloco de ioga", fi: "Faixa de ioga"
  };
  const TIPOS = { M: "Musculação", C: "Calistenia", F: "Funcional", K: "Cardio", B: "Mobilidade/alongamento", P: "Pilates" };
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
agachamento-frontal-do-cross-barra:Agachamento Frontal com Pegada Olímpica|qu|gl,cr|ba|F|m|c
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
Supino Máquina Pegada Neutra|pe|tc,om|mq|M|i|c
Supino Máquina com Pausa|pe|tc,om|mq|M|m|c
Supino Inclinado Máquina Unilateral|pe|om,tc|mq|M|m|c
Voador Unilateral|pe||mq|M|i|c
Voador com Pausa|pe||mq|M|i|c
Flexão com Mãos no Smith|pe|tc,cr|sm|M|i|r
Supino Smith Pegada Aberta|pe|om|sm|M|m|c
Supino Landmine com uma Mão|pe|om,tc,cr|lm|M|m|c
Crucifixo no Landmine|pe|om,cr|lm|M|m|c
Supino Alternado na Polia|pe|tc,cr|cb|M|m|c
Supino Ajoelhado na Polia|pe|cr,tc|cb|M|m|c
Flexão com Mãos nos Halteres|pe|tc,cr|ha|M|m|r
Crucifixo Alternado|pe|cr|ha|M|m|c
Supino com Rotação|pe|om,tc|ha|M|m|c
Supino Spoto|pe|tc|ba|M|a|c
Supino Larsen|pe|tc,cr|ba|M|a|c
Flexão no Bosu Virado|pe|cr,tc|bo|C|m|r
Flexão com Deslizante|pe|cr,tc|dz|C|a|r
Flexão com Mochila|pe|tc,cr|mo|C|m|r
Supino no Chão com Mochila|pe|tc|mo|C|i|r
Flexão entre Cadeiras|pe|tc,om|ca|C|a|r
Aperto de Mãos no Peito|pe|om|pc|C|i|t
Puxada Articulada Unilateral|co|bi|mq|M|i|c
Puxada Alta com Pausa|co|bi|cb|M|m|c
Puxada Aberta com Inclinação|co|bi,tr|cb|M|m|c
Puxada Alternada na Polia|co|bi|cb|M|m|c
Pulldown Estendido Ajoelhado|co|cr|cb|M|m|c
Remada Máquina Unilateral|co|bi|mq|M|i|c
Remada Máquina com Pausa|co|bi,tr|mq|M|m|c
Remada Alta na Máquina Articulada|co|tr,bi|mq|M|i|c
Remada Cavalinho Pegada Aberta|co|tr,bi|lm|M|m|c
Remada Landmine com Dois Braços|co|bi,lo|lm|M|m|c
Remada Curvada com Pausa no Chão|co|bi,lo|ba|M|a|c
Remada Unilateral Cotovelo Aberto|co|om,tr|ha|M|m|c
Remada Curvada com Duplo Kettlebell|co|bi,lo|kb|M|m|c
Remada na Polia em Afundo|co|cr,gl|cb|M|m|c
Remada com Anilha|co|bi|an|M|i|c
Remada com Mochila|co|bi|mo|C|i|r
Remada com Toalha Isométrica|co|bi|pc|C|i|t
Puxada Deitado com Toalha|co|om|pc|C|i|r
Arrasto no Chão com Toalha|co|cr|dz|C|m|r
Barra Fixa em Isometria na Metade|co|bi|fx|C|m|t
Barra Fixa Inclinada no Smith|co|bi|sm|M|i|r
Encolhimento com Pausa|tr|an|ha|M|i|c
Encolhimento Sentado|tr||ha|M|i|c
Encolhimento com Anilhas|tr|an|an|M|i|c
Encolhimento Unilateral na Polia|tr||cb|M|i|c
Encolhimento com Mochila|tr|an|mo|C|i|r
Elevação em Y no Banco Inclinado|tr|om|ha|M|i|c
Desenvolvimento Máquina Unilateral|om|tc|mq|M|i|c
Desenvolvimento Máquina Pegada Neutra|om|tc|mq|M|i|c
Desenvolvimento Máquina com Pausa|om|tc|mq|M|m|c
Desenvolvimento Sentado sem Encosto|om|cr,tc|ha|M|m|c
Desenvolvimento a partir das Travas|om|tc|ba|M|a|c
Desenvolvimento em Afundo|om|cr,gl|ha|M|m|c
Desenvolvimento com Anilha|om|tc|an|M|i|c
Desenvolvimento em W|om|tr,co|ha|M|m|c
Desenvolvimento com Elástico Ajoelhado|om|cr,tc|el|M|i|r
Desenvolvimento com Mochila|om|tc|mo|C|i|r
Elevação Lateral Máquina Unilateral|om||mq|M|i|c
Elevação Lateral Parcial|om||ha|M|m|c
Elevação Lateral com Drop na Polia|om||cb|M|m|c
Elevação Lateral Deitado de Lado|om||ha|M|m|c
Elevação Lateral com Garrafas|om||pc|C|i|r
Elevação Frontal Sentado|om||ha|M|i|c
Elevação Frontal Pegada Neutra|om||ha|M|i|c
Elevação Frontal na Polia com Corda|om|pe|cb|M|i|c
Crucifixo Invertido Sentado|om|co,tr|ha|M|i|c
Crucifixo Invertido Máquina Unilateral|om|co|mq|M|i|c
Crucifixo Invertido na Polia Alta Cruzado|om|co,tr|cb|M|m|c
Face Pull Sentado|om|tr,co|cb|M|i|c
Face Pull com Desenvolvimento|om|tr|cb|M|m|c
Rotação Externa Deitado de Lado|om||ha|M|i|c
Rotação Externa com Cotovelo no Joelho|om||ha|M|m|c
Rotação Interna Deitado|om||ha|M|i|c
Círculos com Anilha em Volta da Cabeça|om|cr|an|M|i|r
Deslizar na Parede com Elástico|om|tr|el|C|i|r
Rosca Máquina Unilateral|bi||mq|M|i|c
Rosca Máquina com Pausa|bi||mq|M|m|c
Rosca com Barra Romana|bi|an|ba|M|i|c
Rosca Direta Ajoelhado|bi||ez|M|m|c
Rosca Direta com Barra EZ Fechada|bi|an|ez|M|i|c
Rosca Inclinada na Polia|bi||cb|M|m|c
Rosca na Polia com Barra EZ|bi||cb|M|i|c
Rosca Alternada na Polia|bi||cb|M|i|c
Rosca Scott na Polia Unilateral|bi||cb|M|m|c
Rosca Scott Inversa|an|bi|ez|M|m|c
Rosca Alternada com Isometria|bi||ha|M|m|c
Rosca Alternada Inclinada|bi||ha|M|m|c
Rosca Concentrada em Pé|bi||ha|M|m|c
Rosca no Landmine|bi|an|lm|M|m|c
Rosca com Pegada Falsa|bi||ha|M|m|c
Rosca com Mochila|bi|an|mo|C|i|r
Tríceps Máquina Unilateral|tc||mq|M|i|c
Tríceps Francês na Máquina|tc||mq|M|i|c
Tríceps Pulley Pegada Fechada|tc||cb|M|i|c
Tríceps Pulley Ajoelhado|tc|cr|cb|M|m|c
Tríceps Corda com Pausa|tc||cb|M|m|c
Tríceps Francês Deitado na Polia|tc||cb|M|m|c
Tríceps Testa Alternado|tc||ha|M|m|c
Tríceps Testa com Supino|tc|pe|ez|M|a|c
Tríceps Testa Parado no Chão|tc||ez|M|a|c
Tríceps Francês Sentado com Anilha|tc||an|M|i|c
Tríceps Francês com Mochila|tc||mo|C|i|r
Mergulho na Cadeira|tc|pe,om|ca|C|i|r
Tríceps na Parede|tc|cr|pc|C|i|r
Rosca Punho Sentado com Barra EZ|an||ez|M|i|c
Flexão dos Dedos com Barra|an||ba|M|m|c
Desvio do Punho com Martelo|an||pc|M|i|r
Apertar Toalha|an||pc|C|i|r
Suspensão na Ponta dos Dedos|an|co|fx|C|a|t
Caminhada com Halteres pela Ponta|an|tr|ha|M|m|t
Agachamento Smith Pés à Frente|qu|gl|sm|M|m|c
Agachamento Smith com Pausa|qu|gl|sm|M|m|c
Agachamento Smith Pés Juntos|qu||sm|M|m|c
Agachamento Hack Pés Juntos|qu||mq|M|m|c
Agachamento Hack Pés Afastados|qu|ad,gl|mq|M|m|c
Agachamento Hack com Pausa|qu|gl|mq|M|m|c
Agachamento Hack Unilateral|qu|gl|mq|M|a|c
Leg Press com Pausa|qu|gl|mq|M|m|c
Leg Press com Elástico nos Joelhos|gl|qu,ab|mq|M|i|c
Agachamento Landmine com Desenvolvimento|qu|om,gl|lm|M|m|c
Agachamento Sumô no Landmine|ad|gl,qu|lm|M|i|c
Afundo Reverso no Landmine|qu|gl|lm|M|m|c
Afundo Lateral no Landmine|ad|qu,gl|lm|M|m|c
Agachamento Búlgaro no Landmine|qu|gl|lm|M|m|c
Agachamento com Anilha à Frente|qu|om,cr|an|M|i|c
Agachamento com Barra e Elástico|qu|gl|ba|M|a|c
Agachamento a partir das Travas|qu|gl|ba|M|a|c
Agachamento Frontal com Braços Cruzados|qu|cr,gl|ba|M|m|c
Agachamento Frontal com Pausa|qu|cr,gl|ba|M|a|c
Agachamento Goblet com Calcanhar no Apoio|qu||kb|M|i|c
Agachamento Goblet Lento|qu|gl|ha|M|i|c
Agachamento com Peso de um Lado|qu|cr,gl|kb|M|m|c
Agachamento com Mochila|qu|gl|mo|C|i|r
Agachamento Búlgaro com Mochila|qu|gl|mo|C|m|r
Agachamento Búlgaro com Pausa|qu|gl|ha|M|m|c
Agachamento Búlgaro Lento|qu|gl|ha|M|m|c
Agachamento Búlgaro na Polia|gl|qu|cb|M|m|c
Afundo Smith Pé Elevado Atrás|gl|qu|sm|M|m|c
Afundo com Halter de um Lado|qu|cr,gl|ha|M|m|c
Afundo com Salto e Halteres|qu|gl,pa|ha|F|a|c
Passada Lateral|ad|qu,gl|pc|C|i|r
Passada com Mochila|qu|gl|mo|C|m|r
Subida na Cadeira de Casa|qu|gl|ca|C|i|r
Subida no Banco com Halter e Joelho Alto|gl|qu,cr|ha|M|m|c
Descida do Banco pela Frente|qu|gl|bc|M|m|r
Cadeira Extensora Lenta|qu||mq|M|i|c
Cadeira Extensora Alternada|qu||mq|M|i|c
Cadeira Extensora com Tronco à Frente|qu||mq|M|m|c
Extensão de Joelho Sentado sem Peso|qu||ca|C|i|r
Contração do Quadríceps Deitado|qu||pc|C|i|t
Elevação da Perna Reta|qu|cr|pc|C|i|r
Stiff com Barra EZ|po|gl,lo|ez|M|i|c
Stiff com Pausa|po|gl,lo|ba|M|m|c
Stiff Lento|po|gl,lo|ha|M|i|c
Stiff no Step|po|gl,lo|ha|M|a|c
Stiff com Mochila|po|gl,lo|mo|C|i|r
Stiff Unilateral na Polia|po|gl,cr|cb|M|m|c
Stiff Unilateral com Barra|po|gl,cr|ba|M|a|c
Stiff Unilateral sem Carga|po|gl,cr|pc|C|i|r
Levantamento Terra com Elástico na Barra|po|gl,lo|ba|M|a|c
Levantamento Terra Parcial do Bloco|po|gl,lo|ba|M|m|c
Levantamento Terra com Alça Alta|po|gl,qu|hx|M|i|c
Levantamento Terra com Halter entre os Pés|gl|po,ad|ha|M|i|c
Bom Dia com Barra de Segurança|po|lo,gl|ba|M|a|c
Bom Dia Aberto|ad|po,lo|ba|M|a|c
Mesa Flexora Lenta|po||mq|M|i|c
Mesa Flexora com Ponta do Pé Esticada|po||mq|M|i|c
Cadeira Flexora com Pausa|po||mq|M|i|c
Cadeira Flexora com Tronco à Frente|po||mq|M|m|c
Flexora Ajoelhado na Polia|po||cb|M|m|c
Flexora em Pé sem Peso|po||pc|C|i|r
Ponte com Toalha Puxando|po|gl|dz|C|m|r
Isometria de Posterior no Chão|po|gl|pc|C|i|t
Elevação Pélvica Smith com Pausa|gl|po|sm|M|m|c
Elevação Pélvica Smith Unilateral|gl|po|sm|M|a|c
Elevação Pélvica com Pés Elevados|gl|po|ba|M|a|c
Elevação Pélvica com Abdução no Final|gl|ab|el|M|i|r
Elevação Pélvica Curta em Cima|gl||ba|M|m|c
Elevação Pélvica na Cadeira|gl|po|ca|C|i|r
Elevação Pélvica com Mochila|gl|po|mo|C|i|r
Glúteo na Máquina em Pé|gl|po|mq|M|i|c
Coice na Cadeira Flexora em Pé|gl|po|mq|M|m|c
Coice na Polia com Tronco Inclinado|gl|po|cb|M|m|c
Coice no Chão com Halter|gl|po|ha|M|m|c
Chute para Trás em Pé|gl||pc|C|i|r
Pull Through com Kettlebell|gl|po,cr|kb|F|m|c
Cadeira Abdutora com Pausa|ab|gl|mq|M|i|c
Cadeira Abdutora com Pulso|ab|gl|mq|M|m|c
Abdução na Polia Joelho Dobrado|ab|gl|cb|M|m|c
Abdução Deitado com Peso|ab|gl|an|M|m|c
Abdução Sentado na Cadeira|ab||el|C|i|r
Isometria de Glúteo Médio na Parede|ab|gl|pc|C|m|t
Cadeira Adutora com Pausa|ad||mq|M|i|c
Adução Deslizando|ad|cr|dz|C|m|r
Adução com Toalha entre os Joelhos|ad||ca|C|i|t
Panturrilha em Pé Lenta|pa||mq|M|i|c
Panturrilha Sentado Unilateral|pa||mq|M|m|c
Panturrilha Sentado com Pausa|pa||mq|M|i|c
Panturrilha no Leg Press Unilateral|pa||mq|M|m|c
Panturrilha no Leg Press Pontas para Fora|pa||mq|M|i|c
Panturrilha com Barra Hexagonal|pa|an|hx|M|m|c
Panturrilha na Polia|pa||cb|M|i|c
Panturrilha com Kettlebell|pa||kb|M|i|c
Panturrilha com Mochila|pa||mo|C|i|r
Panturrilha Sentado na Cadeira|pa||ca|C|i|r
Tibial Sentado sem Peso|pa||ca|C|i|r
Tibial com Kettlebell|pa||kb|M|m|c
Abdominal Máquina com Rotação|cr||mq|M|m|c
Abdominal Máquina com Pausa|cr||mq|M|i|c
Abdominal na Polia Ajoelhado com Giro|cr||cb|M|m|c
Elevação de Joelhos na Paralela com Peso|cr||fx|M|a|c
Levantar e Baixar na Polia (Lift)|cr|om|cb|M|m|c
Puxar e Baixar na Polia (Chop)|cr|om|cb|M|m|c
Pallof com Passo Lateral|cr|gl|cb|M|m|c
Pallof em Agachamento|cr|qu|cb|M|m|c
Rotação Landmine Ajoelhado|cr|om|lm|M|m|c
Roda Abdominal na Parede|cr|om|ro|C|i|r
Roda Abdominal com Pausa|cr|om|ro|C|a|r
Roda Abdominal na Diagonal|cr|om|ro|C|a|r
Prancha com Arrasto de Halter|cr|om|ha|F|m|c
Prancha com Peso no Quadril Lateral|cr|ab|ha|M|m|c
Abdominal com Toalha Deslizando|cr|om|dz|C|a|r
Joelhos ao Peito Deslizando|cr|qu|dz|C|m|r
Marcha Sentado|cr|qu|ca|C|i|r
Giro Sentado com Bastão|cr||bt|C|i|r
Inclinação Sentado|cr||ca|C|i|r
Extensão Lombar Máquina com Pausa|lo|gl|mq|M|i|c
Hiperextensão com Barra|lo|gl,po|ba|M|a|c
Hiperextensão com Giro|lo|cr|mq|M|m|r
Hiperextensão com Pausa|lo|gl,po|mq|M|i|r
Flexão Militar|pe|tc,om|pc|C|m|r
Flexão Lenta|pe|tc,cr|pc|C|m|r
Flexão 21|pe|tc|pc|C|a|r
Flexão Isométrica na Metade|pe|tc,cr|pc|C|m|t
Flexão com Deslocamento Lateral|pe|tc,cr|pc|C|m|r
Flexão T com Halter|pe|om,cr|ha|F|a|c
Flexão nas Barrinhas|pe|tc|fx|C|m|r
Flexão em Prancha Alta para Agachamento|pe|qu,om|pc|F|m|r
Mergulho com Joelhos no Peito|tc|pe,cr|fx|C|a|r
Mergulho Russo|tc|om,pe|fx|C|a|r
Barra Supinada com Peso|co|bi|fx|C|a|c
Barra Fixa com Joelhos no Peito|co|bi,cr|fx|C|a|r
Barra Fixa com Apoio do Pé|co|bi|fx|C|i|r
Barra Fixa a partir do Salto|co|bi|fx|C|i|r
Barra Fixa em Escada de Repetições|co|bi|fx|C|m|r
Barra Fixa 21|co|bi|fx|C|a|r
Barra Fixa com Pegada Diferente a cada Série|co|bi,an|fx|C|m|r
Barra Fixa até o Peito Baixo|co|bi,cr|fx|C|a|r
Barra Fixa Alta até a Cintura|co|bi,cr|fx|C|a|r
Muscle-up com Elástico|co|pe,tc|fx|C|a|r
Muscle-up Negativo|co|pe,tc|fx|C|a|r
Remada Australiana Supinada|co|bi|fx|C|i|r
Remada Australiana Aberta|co|tr,bi|fx|C|m|r
Remada Australiana com uma Mão|co|bi,cr|fx|C|a|r
Remada Australiana com Pausa|co|bi,tr|fx|C|m|r
Remada Australiana com Joelhos Dobrados|co|bi|fx|C|i|r
Remada Arqueiro nas Argolas|co|bi,cr|ag|C|a|r
Face Pull nas Argolas|om|tr,co|ag|C|m|r
Rosca nas Argolas|bi|an|ag|C|m|r
Tríceps nas Argolas|tc|cr|ag|C|m|r
Rolamento nas Argolas|cr|om|ag|C|a|r
L-sit nas Argolas|cr|om,tc|ag|C|a|t
Flexão nas Argolas Arqueiro|pe|tc,cr|ag|C|a|r
Prancha nas Argolas|cr|om|ag|C|m|t
Flexão Pike na Parede|om|tc|pc|C|a|r
Parada de Mão com Pés na Caixa|om|tc,cr|cx|C|m|t
Caminhada das Mãos em Volta da Caixa|om|cr|cx|C|a|r
Entrada de Parada de Mão|om|cr|pc|C|m|r
Parada de Antebraços na Parede|om|cr|pc|C|a|t
Tripé de Cabeça com Joelhos nos Braços|om|cr|pc|C|m|t
Corvo de Lado|tc|cr,om|pc|C|a|t
Equilíbrio nos Cotovelos|cr|om,tc|pc|C|a|t
Balanço de Planche|om|cr,pe|pc|C|m|r
Planche com Elástico|om|cr,pe|el|C|a|t
Front Lever com Elástico|co|cr|fx|C|a|t
Elevação de Front Lever Grupado|co|cr|fx|C|a|r
Elevação de Pernas até a Barra Lenta|cr|co|fx|C|a|r
Elevação de Joelhos com Peso|cr||fx|C|m|c
Círculos de Pernas na Barra|cr|co|fx|C|a|r
Isometria de Pernas em L Alternado|cr|qu|fx|C|m|t
Compressão Sentado|cr|qu|pc|C|m|r
Compressão com Pernas Afastadas|cr|qu,ad|pc|C|a|r
Agachamento Pistol Negativo|qu|gl|pc|C|m|r
Agachamento Pistol com Peso à Frente|qu|gl,cr|kb|C|a|c
Agachamento Pistol com Elástico|qu|gl|el|C|m|r
Agachamento Lento sem Carga|qu|gl|pc|C|i|r
Agachamento com Braços no Alto|qu|om,cr|pc|C|m|r
Agachamento Ajoelhar e Voltar|qu|gl|pc|C|m|r
Agachamento com Chute Lateral|qu|ab,gl|pc|F|i|r
Agachamento com Joelho Alto|qu|cr|pc|F|i|r
Agachamento com Soco|qu|om,cr|pc|F|i|r
Agachamento Patinador com Apoio|qu|gl|ca|C|m|r
Afundo com Pés nas Pontas|qu|gl,pa|pc|C|a|r
Afundo em Volta Completa|qu|gl,ad|pc|C|m|r
Afundo Isométrico|qu|gl|pc|C|i|t
Subida Lateral sem Carga|qu|ab,gl|bc|C|i|r
Nórdica Parcial|po|gl|pc|C|m|r
Nórdica com Mãos no Chão|po|gl|pc|C|m|r
Ponte com Pés Juntos e Joelhos Abertos|gl|ad|pc|C|i|r
Ponte com Pulso|gl|po|pc|C|i|r
Extensão de Quadril no Banco|gl|lo,po|bc|C|m|r
Batida de Calcanhares de Bruços|gl|po|pc|C|i|r
Elevação de Perna de Bruços|gl|lo|pc|C|i|r
Elevação de Perna com Joelho Dobrado de Lado|ab|gl|pc|C|i|r
Prancha Lateral com Abdução|ab|cr,gl|pc|C|a|t
Panturrilha na Ponta em Isometria|pa||pc|C|i|t
Panturrilha com Pés para Dentro|pa||pc|C|i|r
Prancha com Peso Deslocado|cr|om|pc|C|i|t
Prancha com Toque no Joelho|cr|om|pc|C|m|r
Prancha com Toque no Pé|cr|om,po|pc|C|m|r
Prancha com Quadril de Lado|cr|om|pc|C|i|r
Prancha de um Braço|cr|om|pc|C|a|t
Prancha Lateral com Joelho ao Cotovelo|cr|ab|pc|C|m|r
Prancha Lateral com Pé Elevado|cr|ab|bc|C|a|t
Canoinha com Braços ao Lado|cr||pc|C|i|t
Canoinha com Flutter|cr||pc|C|m|r
Rolar da Canoinha para o Super-Homem|cr|lo|pc|C|a|r
Abdominal com Braços Esticados|cr||pc|C|i|r
Abdominal com Pés na Parede|cr||pc|C|i|r
Abdominal com Toque Cruzado|cr||pc|C|m|r
Abdominal com Pausa no Alto|cr||pc|C|i|r
Abdominal Rolando a Coluna|cr||pc|C|m|r
Descida Lenta do Abdominal|cr||pc|C|i|r
Abdominal Isométrico com Mãos nas Coxas|cr||pc|C|i|t
Perna Reta Descendo Alternada|cr||pc|C|i|r
Isometria com Costas na Parede e Pernas no Ar|cr|qu|pc|C|a|t
Ponte de Ginástica com Pés no Banco|lo|om,gl|bc|C|a|t
Super-Homem com Braços ao Lado|lo|co|pc|C|i|r
Extensão Lombar no Chão com Mãos na Cabeça|lo||pc|C|i|r
Burpee com Joelho Alto|ct|qu,cr|pc|F|a|r
Burpee com uma Perna|ct|cr,qu|pc|F|a|r
Burpee com Halteres|ct|om,qu|ha|F|a|c
Burpee com Kettlebell|ct|gl,om|kb|F|m|c
Burpee com Medicine Ball|ct|om|md|F|m|r
Burpee com Bosu|ct|cr,om|bo|F|a|r
Burpee de Frente para o Remo|ct|qu|rm|F|m|r
Remar e Agachar|ct|co,qu|rm|F|m|t
Circuito de Cross Training em Casa|ct|qu,co|pc|F|m|t
Treino de Transição do Cross Training|ct|qu|pc|F|m|t
Wall Ball com Alvo Baixo|qu|om,gl|md|F|i|r
Wall Ball em Dupla Parada|qu|om|md|F|m|r
Swing com Pausa no Chão|gl|po,lo|kb|F|m|c
Swing Alternado|gl|po,cr|kb|F|a|c
Swing com Passo|gl|po|kb|F|a|c
Swing de Halter com Elástico|gl|po|ha|F|m|c
Clean de Kettlebell a partir do Chão|ct|gl,om|kb|F|m|c
Clean e Agachamento com Kettlebell|ct|qu,gl|kb|F|m|c
Clean, Agachamento e Desenvolvimento|ct|qu,om|kb|F|a|c
Remada de Kettlebell em Posição de Urso|co|cr,bi|kb|F|a|c
Levantar do Chão com Halter (Meio Turco)|cr|om|ha|F|m|c
Kettlebell Passando por Baixo no Afundo|qu|cr,gl|kb|F|m|c
Arrasto de Kettlebell em Prancha Lateral|cr|om,ab|kb|F|a|c
Halo Ajoelhado|om|cr|kb|F|i|c
Caminhada com Kettlebell de Fundo para Cima|om|an,cr|kb|F|a|t
Snatch de Halter Alternado|ct|gl,om|ha|F|m|c
Clean de Halter a partir do Chão|ct|gl,tr|ha|F|m|c
Push Press com Halteres|om|tc,qu|ha|F|m|c
Push Press com Kettlebell|om|tc,qu|kb|F|m|c
Subida na Caixa com Halteres nos Ombros|qu|gl|ha|F|a|c
Subida na Caixa com Saco de Areia|qu|gl,cr|sb|F|a|c
Agachamento Abraçando Saco (Bear Hug)|qu|gl,cr|sb|F|m|c
Caminhada em Afundo com Halteres|qu|gl|ha|F|m|c
Caminhada com Medicine Ball no Peito|cr|qu,om|md|F|i|t
Agachamento com Arremesso para o Alto|qu|om,gl|md|F|m|r
Arremesso de Bola entre as Pernas|gl|po,lo|md|F|m|r
Slam com Passo à Frente|ct|cr,co|sl|F|m|r
Slam Ajoelhado|cr|co|sl|F|i|r
Rotação Rápida com Bola na Parede|cr|om|md|F|m|r
Passe de Bola Deitado|pe|tc|md|F|m|r
Corda Naval com Passo Lateral|ct|om,qu|cn|F|m|t
Corda Naval com Salto|ct|om,qu|cn|F|a|t
Corda Naval com uma Mão|om|cr,an|cn|F|m|t
Corda Naval Ajoelhado|om|cr|cn|F|i|t
Corda Naval Cruzada|om|cr,pe|cn|F|m|t
Trenó com Empurrão em Sprint|qu|gl,pa|tn|F|a|d
Trenó com Passada Longa|gl|qu,po|tn|F|m|d
Trenó Puxado entre as Pernas|gl|po|tn|F|m|d
Trenó com Supino|pe|tc|tn|F|m|r
Salto na Caixa Baixa Seguido|qu|pa,gl|cx|F|m|r
Salto Agachado com Mãos na Cabeça|qu|gl,pa|pc|F|m|r
Salto Triplo Parado|qu|gl,pa|pc|F|a|r
Salto com Meia Volta|qu|gl,cr|pc|F|m|r
Salto em X|qu|pa|pc|F|i|r
Saltos Laterais sobre a Linha|pa|qu|pc|F|i|t
Salto Frente e Trás sobre a Linha|pa|qu|pc|F|i|t
Saltitos na Caixa (Toe Taps)|pa|qu|cx|F|i|t
Queda e Freio|qu|gl|pc|F|i|r
Queda em um Pé|qu|gl,ab|pc|F|m|r
Corrida para Trás|qu|pa|pc|F|m|t
Carioca|ab|ad,pa|pc|F|m|t
Skipping com Braços no Alto|qu|cr,om|pc|F|m|t
Marcha com Joelho Alto|qu|cr|pc|F|i|t
Polichinelo com Halteres Leves|ct|om|ha|F|m|t
Polichinelo em Prancha|cr|om,ab|pc|F|m|t
Polichinelo Cruzado|ct|ad,pe|pc|F|i|t
Escalador com Pés no Chão Alternado|cr|om,qu|pc|F|i|r
Escalador com Mãos no Banco|cr|om|bc|F|i|t
Escalador com Pausa|cr|om|pc|F|m|r
Prancha para Agachamento com Salto|ct|cr,qu|pc|F|m|r
Caminhada das Mãos com Flexão|ct|pe,po|pc|F|m|r
Caminhada do Macaco|ct|qu,om|pc|F|m|t
Caminhada do Escorpião|ct|om,gl|pc|F|a|t
Caminhada da Lagarta de Costas|gl|po,cr|pc|F|m|t
Sentar no Chão e Levantar|ct|qu,cr|pc|F|i|r
Rolar no Chão|ct|cr|pc|F|i|r
Levantar da Cadeira|qu|gl|ca|F|i|r
Levantar da Cadeira com Peso|qu|gl|ha|F|i|c
Equilíbrio em um Pé|ab|pa,cr|pc|F|i|t
Equilíbrio com Alcance|gl|ab,po|pc|F|m|r
Caminhada em Linha|pa|cr,ab|pc|F|i|t
Marcha em Pé com Apoio|qu|cr|ca|F|i|t
Chute para Trás com Elástico em Pé|gl|po|el|F|i|r
Agachamento com Miniband e Passo Lateral|gl|ab,qu|el|F|i|r
Agachamento e Remada com Elástico|ct|co,qu|el|F|i|r
Agachamento e Remada no TRX|ct|co,qu|trx|F|i|r
Afundo com Remada no TRX|ct|co,qu|trx|F|m|r
Corredor no TRX|qu|gl,pa|trx|F|m|r
Afundo e Rotação com Bola|cr|qu,gl|md|F|m|r
Puxada de Corda Mão a Mão|co|bi,an|cv|F|m|t
Subida na Corda Sentado|co|bi,cr|cv|F|m|r
Virar Pneu Leve em Dupla|ct|gl,qu|pn|F|m|r
Marreta Alternando os Lados|ct|cr,om|pn|F|m|t
Caminhada com Carga Diferente em cada Mão|cr|an,tr|kb|F|m|t
Caminhada com Garrafões|an|tr,cr|pc|F|i|t
Terra com Mochila|gl|po,lo|mo|F|i|r
Swing com Mochila|gl|po|mo|F|m|r
Thruster com Mochila|qu|om,gl|mo|F|m|r
Caminhada em Ritmo Forte|ct|pa,gl|pc|K|i|t
Caminhada Intervalada|ct|pa|pc|K|i|t
Caminhada de Costas|qu|pa|pc|K|i|t
Caminhada em Subida|gl|pa,qu|pc|K|m|t
Caminhada na Areia|pa|gl|pc|K|m|t
Caminhada na Água|ct|qu|pc|K|i|t
Corrida Fartlek|ct|qu,pa|pc|K|m|t
Corrida Longa|ct|qu,pa|pc|K|m|t
Corrida Progressiva|ct|qu|pc|K|m|t
Corrida com Subidas Curtas|gl|qu,pa|pc|K|a|t
Corrida de 400 Metros em Séries|ct|qu,pa|pc|K|a|t
Corrida em Vai e Vem de 20 Metros|ct|qu|pc|K|a|t
Corrida Parada em Casa|ct|qu,pa|pc|K|i|t
Corrida com Carrinho de Bebê|ct|qu|pc|K|m|t
Esteira com Inclinação Progressiva|gl|pa,qu|es|K|m|t
Esteira em Pirâmide de Velocidade|ct|qu,pa|es|K|m|t
Esteira de Lado|ab|ad|es|K|a|t
Caminhada na Esteira com Mochila|ct|gl,cr|es|K|m|t
Esteira em Ritmo de Conversa|ct|qu|es|K|i|t
Bicicleta em Ritmo de Conversa|ct|qu|bk|K|i|t
Bicicleta com Carga Alta e Giro Lento|qu|gl|bk|K|m|t
Bicicleta com Giro Rápido|ct|qu|bk|K|m|t
Bicicleta em Pé|qu|gl,cr|bk|K|m|t
Bicicleta em Pirâmide|ct|qu|bk|K|m|t
Air Bike só com os Braços|om|co,pe|ai|K|m|t
Air Bike em Ritmo Constante|ct|qu,om|ai|K|m|t
Remo em Pirâmide|ct|co,qu|rm|K|m|t
Remo em Ritmo de Conversa|ct|co|rm|K|i|t
Remo em 500 Metros|ct|co,qu|rm|K|a|t
SkiErg em Ritmo de Conversa|ct|co,tc|se|K|i|t
SkiErg com Braços Alternados|ct|co,cr|se|K|m|t
SkiErg Ajoelhado|co|cr,tc|se|K|m|t
Elíptico sem as Mãos|ct|cr,qu|ep|K|m|t
Elíptico em Ritmo de Conversa|ct|qu|ep|K|i|t
Elíptico com Carga Alta|gl|qu,po|ep|K|m|t
Escada em Ritmo de Conversa|gl|qu,pa|ec|K|i|t
Escada de Lado|ab|gl|ec|K|a|t
Descer Escadas|qu|pa|pc|K|m|t
Corda Intervalada|pa|ct|cp|K|m|t
Corda Alternando os Pés|pa|qu|cp|K|i|t
Corda para os Lados|pa|qu|cp|K|m|t
Step com Joelho Alto|qu|gl,cr|st|K|i|t
Step em Volta|ct|qu,gl|st|K|m|t
Subir e Descer do Degrau em Casa|qu|gl,pa|pc|K|i|t
Funk ou Samba em Casa|ct|gl,qu|pc|K|m|t
Luta com Saco de Pancada|ct|om,cr|pc|K|m|t
Capoeira: Ginga|ct|qu,cr|pc|K|i|t
Muay Thai: Joelhadas no Ar|cr|qu,gl|pc|K|m|t
Natação Nado Costas|ct|co,om|pc|K|m|t
Natação Nado Peito|ct|pe,ad|pc|K|m|t
Batida de Pernas com Prancha|qu|gl,cr|pc|K|i|t
Hidroginástica Livre|ct||pc|K|i|t
Remo em Caiaque|co|om,cr|pc|K|m|t
Stand Up Paddle|cr|om,co|pc|K|m|t
Futebol ou Pelada|ct|qu,pa|pc|K|m|t
Beach Tennis|ct|om,qu|pc|K|m|t
Vôlei|ct|om,pa|pc|K|m|t
Basquete|ct|qu,pa|pc|K|m|t
Alongamento de Panturrilha no Degrau|pa||pc|B|i|t
Alongamento de Panturrilha com Toalha|pa|po|pc|B|i|t
Alongamento de Panturrilha em Afundo|pa||pc|B|i|t
Alongamento de Posterior no Banco|po||bc|B|i|t
Alongamento de Posterior na Parede|po||pc|B|i|t
Alongamento de Posterior com Joelho Ativo|po||pc|B|i|r
Alongamento de Posterior Sentado na Cadeira|po||ca|B|i|t
Alongamento de Posterior com uma Perna Dobrada|po|ad|pc|B|i|t
Alongamento de Flexor com Pé no Banco|qu||bc|B|m|t
Alongamento de Flexor em Pé|qu|gl|pc|B|i|t
Alongamento de Flexor na Beira da Cama|qu||pc|B|i|t
Alongamento de Quadríceps na Cadeira|qu||ca|B|i|t
Alongamento de Glúteo na Parede|gl||pc|B|i|t
Alongamento de Glúteo em Pé|gl||pc|B|m|t
Joelho ao Ombro Contrário|gl||pc|B|i|t
Pombo Elevado no Banco|gl||bc|B|m|t
Pombo com Tronco Alto|gl|qu|pc|B|m|t
Alongamento de Adutores Deitado|ad||pc|B|i|t
Alongamento de Adutores com Joelho no Chão|ad||pc|B|i|t
Agachamento Lateral para Alongar|ad|gl|pc|B|i|r
Agachamento de Sumô Sustentado|ad|gl|pc|B|i|t
Rotação de Quadril Sentado|gl|ad|pc|B|i|r
Rotação de Quadril Deitado|gl||pc|B|i|r
90/90 com Troca|gl|ad|pc|B|m|r
90/90 com Inclinação|gl||pc|B|m|t
Círculos de Quadril Deitado|gl|qu|pc|B|i|r
Pêndulo de Perna Deitado|gl|cr|pc|B|m|r
Agachamento com Braço para o Teto|gl|tr,ad|pc|B|m|r
Agachamento para Dobra à Frente|po|gl|pc|B|i|r
Mobilidade de Tornozelo com Elástico|pa||el|B|m|r
Mobilidade de Tornozelo no Agachamento|pa||pc|B|m|r
Tornozelo com Joelho no Chão|pa||pc|B|i|r
Alfabeto com o Pé|pa||pc|B|i|r
Puxar Toalha com os Dedos do Pé|pa||pc|B|i|r
Abrir os Dedos do Pé|pa||pc|B|i|r
Alongamento de Tibial Ajoelhado|pa|qu|pc|B|i|t
Cadeia de Trás com Pé na Parede|po|pa|pc|B|i|t
Alongamento da Coluna em Pé na Parede|co|po,om|pc|B|i|t
Alongamento de Dorsal na Barra Baixa|co|om|fx|B|i|t
Alongamento de Dorsal no Banco|co|tc|bc|B|m|t
Postura da Criança para os Lados|co|om|pc|B|i|t
Abraço nas Costas|co|tr|pc|B|i|t
Alongamento das Costas com os Dedos Cruzados|co|tr,om|pc|B|i|t
Alongamento das Costas Segurando um Poste|co|bi|pc|B|i|t
Rotação Torácica na Parede|co|cr|pc|B|i|r
Rotação Torácica com Mão na Cabeça|co|cr|pc|B|i|r
Rotação Torácica Sentado|co|cr|ca|B|i|r
Extensão Torácica na Cadeira|co|om|ca|B|i|r
Gato-Camelo Sentado|lo|co|ca|B|i|r
Onda da Coluna em Quatro Apoios|lo|co|pc|B|m|r
Balanço para Trás em Quatro Apoios|lo|gl|pc|B|i|r
Rolar as Costas para Frente e Trás|lo|cr|pc|B|i|r
Inclinação Lateral Sentado no Chão|cr|co|pc|B|i|t
Inclinação Lateral Ajoelhado|cr|co,ad|pc|B|m|t
Meia Torção Sentado|lo|gl|pc|B|i|t
Torção em Afundo|cr|qu,gl|pc|B|m|t
Torção de Pé na Parede|cr|co|pc|B|i|t
Peito Aberto no Rolo|pe|om|rl|B|i|t
Anjo no Rolo|om|pe|rl|B|i|r
Alongamento de Peitoral com Braço Alto|pe|om|pc|B|i|t
Alongamento de Peitoral na Bola|pe|om|bs|B|i|t
Alongamento de Bíceps Sentado|bi|om,pe|pc|B|i|t
Alongamento de Tríceps com Toalha|tc|om|pc|B|i|t
Alongamento de Tríceps na Parede|tc|co|pc|B|i|t
Alongamento de Ombro para Trás no Chão|om|pe|pc|B|m|t
Alongamento de Ombro com Bastão|om|pe|bt|B|i|r
Deslocamento de Ombro com Bastão|om|pe|bt|B|m|r
Rotação Externa com Bastão|om||bt|B|i|r
Pêndulo de Ombro|om||pc|B|i|r
Escalar a Parede com os Dedos|om||pc|B|i|r
Braços de Cacto no Chão|om|pe|pc|B|i|r
Nadar em Pé|om|tr|pc|B|i|r
Rotação de Pescoço|tr||pc|B|i|r
Isometria de Pescoço com a Mão|tr||pc|B|i|t
Encolher e Soltar os Ombros|tr||pc|B|i|r
Alongamento do Polegar|an||pc|B|i|t
Reza Invertida|an||pc|B|i|t
Mãos em Reza|an||pc|B|i|t
Pausa Ativa no Trabalho|ct|tr,om|pc|B|i|t
Alongamento em X no Chão|ct|co,om|pc|B|i|t
Escorpião para o Lado de Bruços|gl|pe,cr|pc|B|m|r
Liberação de Glúteo com Bolinha|gl||pc|B|i|t
Liberação de Panturrilha com Bolinha|pa||pc|B|i|t
Liberação das Costas com Bolinha na Parede|co|tr|pc|B|i|t
Liberação de Antebraço com Bolinha|an||pc|B|i|t
Liberação de Flexor de Quadril com Rolo|qu||rl|B|m|t
Cachorro para Baixo com Perna no Alto|po|gl,om|pc|B|m|t
Cachorro para Cima|lo|pe,om|pc|B|m|t
Guerreiro Reverso|cr|qu,ad|pc|B|m|t
Ângulo Lateral Estendido|ad|cr,qu|pc|B|m|t
Meia-Lua em Pé|ab|po,cr|pc|B|a|t
Deusa|ad|qu|pc|B|i|t
Barco|cr|qu|pc|B|m|t
Gafanhoto|lo|gl|pc|B|m|t
Peixe|pe|co|pc|B|m|t
Águia|gl|om|pc|B|m|t
Dançarino|qu|om|pc|B|m|t
Montanha|ct||pc|B|i|t
Lua Crescente|qu|om|pc|B|i|t
Herói|qu|pa|pc|B|m|t
Cara de Vaca|gl|om,tc|pc|B|m|t
Respiração Quadrada|ct||pc|B|i|t
Respiração 4-7-8|ct||pc|B|i|t
Relaxamento Contraindo e Soltando|ct||pc|B|i|t
Aquecimento de Ombros com Elástico|om|tr|el|B|i|r
Aquecimento de Quadril com Miniband|gl|ab|el|B|i|r
Agachamento para Prancha com Rotação|ct|gl,co|pc|B|m|r
Ponte de Mesa|gl|om,pe|pc|B|i|t
Enrolar com Pausas (Roll Up Assistido)|cr||pc|P|i|r
Enrolar com Elástico|cr||el|P|i|r
Cem com Joelhos Dobrados|cr||pc|P|i|t
Cem com Pernas Baixas|cr||pc|P|a|t
Preparação para o Teaser|cr|qu|pc|P|m|r
Teaser com Pés na Parede|cr|qu|pc|P|m|r
Teaser com Bola entre os Pés|cr|ad,qu|bs|P|a|r
Serrote com Pausa|cr|po|pc|P|i|r
Rolamento com Pernas Abertas Preparação|cr|ad|pc|P|m|t
Natação em Quatro Apoios|lo|gl,cr|pc|P|i|r
Cisne com Mãos nas Têmporas|lo||pc|P|m|r
Extensão com Rotação de Bruços|lo|cr|pc|P|m|r
Puxada de Braços de Bruços|co|lo|pc|P|i|r
Ponte com Braços no Alto|gl|cr,po|pc|P|m|r
Ponte com Extensão de Joelho|gl|qu,cr|pc|P|m|r
Ponte com Bola entre os Joelhos|gl|ad|bs|P|i|r
Marcha Deitado (Mesa Alternada)|cr||pc|P|i|r
Inseto Morto com Bola|cr||bs|P|m|r
Inseto Morto com Elástico nos Pés|cr|qu|el|P|m|r
Inseto Morto só com as Pernas|cr||pc|P|i|r
Perdigueiro com Joelhos no Ar|cr|gl,om|pc|P|a|r
Perdigueiro com Cotovelo no Joelho|cr|gl,lo|pc|P|i|r
Prancha com Rolamento de Coluna|cr|om|pc|P|m|r
Prancha Lateral com Braço por Baixo|cr|om|pc|P|m|r
Mermaid com Prancha|cr|om|pc|P|a|r
Torção na Prancha (Twist)|cr|om|pc|P|a|r
Lateral com Duas Pernas e Braço no Alto|cr|ab|pc|P|m|r
Chute Lateral com Elástico|ab|gl|el|P|m|r
Grande Círculo de Lado|ab|gl,ad|pc|P|m|r
Perna de Lado em Arabesco|gl|ab|pc|P|m|r
Fire Hydrant com Extensão|gl|ab|pc|P|m|r
Joelho ao Nariz e Extensão|gl|cr|pc|P|i|r
Alongamento de Uma Perna com Cabeça Apoiada|cr||pc|P|i|r
Alongamento de Duas Pernas só com Braços|cr||pc|P|i|r
Descida de Pernas com Joelhos Dobrados|cr||pc|P|i|r
Relógio da Pelve|cr|lo|pc|P|i|r
Rolamento de Coluna Sentado na Cadeira|cr|lo|ca|P|i|r
Torção Sentado na Cadeira|cr||ca|P|i|r
Pilates em Pé: Equilíbrio com Perna à Frente|qu|cr,gl|pc|P|i|r
Pilates em Pé: Perna para o Lado|ab|cr|pc|P|i|r
Pilates na Parede: Ponte|gl|po|pc|P|i|r
Pilates na Parede: Ponte com uma Perna|gl|po,cr|pc|P|m|r
Pilates na Parede: Cem|cr||pc|P|i|t
Pilates na Parede: Abertura de Pernas|ad|ab|pc|P|i|r
Pilates na Parede: Círculos com uma Perna|qu|gl,cr|pc|P|m|r
Braços com Halteres Leves: Abraço|pe|om|ha|P|i|r
Braços com Halteres Leves: Barbear|tc|om|ha|P|m|r
Braços com Halteres Leves: Zíper|om|tr|ha|P|i|r
Braços com Halteres Leves: Círculos|om||ha|P|i|r
Anel em Pé na Altura do Quadril|pe|tc|aq|P|i|r
Anel acima da Cabeça|om|tc|aq|P|m|r
Anel atrás das Costas|tc|co|aq|P|m|r
Agachamento com Anel nos Joelhos|ad|qu|aq|P|i|r
Descida Lateral no Reformer|ab|gl,qu|rf|P|m|r
Patinador no Reformer|gl|qu,ab|rf|P|a|r
Prancha no Reformer nos Antebraços|cr|om|rf|P|m|t
Joelhos ao Peito no Reformer|cr|om|rf|P|m|r
Rotação Ajoelhado no Reformer|cr|om|rf|P|m|r
Rosca no Reformer|bi|cr|rf|P|i|r
Peito Ajoelhado no Reformer|pe|om,cr|rf|P|m|r
Expansão do Peito no Reformer|co|om,tc|rf|P|m|r
Salto no Reformer com Prancha|pa|qu,gl|rf|P|m|r
Salto com uma Perna no Reformer|pa|qu,gl|rf|P|a|r
Perna nas Alças: Abrir e Fechar|ad|ab|rf|P|i|r
Extensão de Costas no Reformer|lo|co|rf|P|m|r
Teaser no Reformer|cr|qu,om|rf|P|a|r
Bailarino no Cadillac|po|gl|cd|P|m|r
Remada no Cadillac|co|bi|cd|P|i|r
Sereia no Cadillac|cr|co|cd|P|m|r
Chute Lateral nas Molas no Cadillac|ab|gl|cd|P|m|r
Agachamento no Cadillac|qu|gl|cd|P|i|r
Flexão na Cadeira de Pilates|pe|tc,cr|wc|P|a|r
Rolamento na Cadeira de Pilates|cr|lo|wc|P|i|r
Remo Lateral na Cadeira de Pilates|cr|om|wc|P|m|r
Flexora na Cadeira de Pilates|po|gl|wc|P|m|r
Prancha no Bosu de Pilates|cr|om|bo|P|m|t
Ponte com Pés no Bosu|gl|po,cr|bo|P|m|r
Supino com Correntes|pe|tc,om|ba|M|a|c
Supino Inclinado Pegada Supinada|pe|tc,bi|ba|M|a|c
Supino Declinado Pegada Fechada|tc|pe|ba|M|m|c
Supino Declinado Pegada Neutra|pe|tc|ha|M|m|c
Crucifixo Declinado na Polia|pe|om|cb|M|m|c
Crucifixo Inclinado com Giro|pe|om|ha|M|m|c
Abraço na Polia com uma Mão|pe|om|cb|M|m|c
Pullover Declinado com Barra|co|pe,tc|ba|M|a|c
Pullover com Supino|pe|co,tc|ez|M|m|c
Puxada no Banco Inclinado|co|bi|cb|M|m|c
Remada Shotgun|co|bi,cr|cb|M|m|c
Remada Caiaque na Polia|co|cr,om|cb|M|m|c
Remada com Rotação Externa|co|om|ha|M|m|c
Remada na Polia no Banco Inclinado|co|bi,om|cb|M|i|c
Remada na Polia Agachado|co|qu,bi|cb|M|m|c
Retração de Escápulas na Polia|tr|co|cb|M|i|c
Descida de Escápulas na Polia|co|tr|cb|M|i|c
Retração de Escápulas com Elástico|tr|co|el|M|i|r
Encolhimento de Arranco|tr|co|ba|M|m|c
Encolhimento de Clean|tr|co|ba|M|m|c
Elevação em Diagonal (Scaption)|om|tr|ha|M|i|c
Elevação Powell|om|tr|ha|M|m|c
Elevação Lateral na Polia com Corpo Inclinado|om|tr|cb|M|m|c
Elevação Frontal até o Alto|om|tr|ha|M|m|c
Desenvolvimento de Bruços no Banco|om|tr|ha|M|m|c
Desenvolvimento Inclinando o Corpo (Bent Press)|om|cr,gl|kb|M|a|c
Volta ao Mundo com Halteres|om|pe|ha|M|m|c
Soco para o Teto Deitado|pe|om|ha|M|i|c
Abertura com Elástico e Giro|om|tr|el|M|i|r
Rosca com Apoio de Braços|bi|an|ez|M|i|c
Rosca com Impulso|bi|an,om|ha|M|a|c
Rosca Deitado no Banco Reto|bi|an|ha|M|m|c
Rosca Direta com Kettlebell|bi|an|kb|M|i|c
Rosca Inclinada Aberta|bi|an|ha|M|m|c
Rosca Scott na Bola|bi|an|bs|M|i|c
Rosca em Um Pé|bi|cr,gl|ha|M|m|c
Rosca com Agachamento Sustentado|bi|qu|cb|M|m|c
Tríceps Testa na Bola|tc|cr|bs|M|m|c
Tríceps Testa Atrás da Cabeça|tc||ez|M|m|c
Tríceps Pulley no Banco Inclinado|tc||cb|M|m|c
Tríceps Concentrado na Polia|tc||cb|M|m|c
Tríceps Pulley Arrastado|tc||cb|M|m|c
Tríceps Pulley Isométrico|tc||cb|M|i|t
Tríceps Coice Alternado|tc|om|ha|M|i|c
Tríceps com Toalha em Dupla|tc||dz|M|i|r
Supino Supinado para Tríceps|tc|pe|ba|M|a|c
Torção da Barra Flexível|an||bf|M|i|r
Flexão do Punho com Barra Flexível|an||bf|M|i|r
Rosca Punho Pegada Neutra|an||ha|M|i|c
Pronação na Polia|an||cb|M|m|c
Supinação na Polia|an|bi|cb|M|m|c
Punho Fechado na Polia|an|bi|cb|M|m|c
Virar Kettlebell com o Punho|an||kb|M|m|c
Pinça no Centro da Anilha|an||an|M|a|t
Segurar Halter Grosso|an|tr|ha|M|m|t
Balde de Arroz|an||pc|M|i|t
Agachamento com Correntes|qu|gl|ba|M|a|c
Agachamento Frontal sem as Mãos|qu|cr|ba|M|a|c
Agachamento com Salto e Barra|qu|gl,pa|ba|M|a|c
Agachamento Espanhol com Elástico|qu|gl|el|M|m|r
Agachamento Ajoelhado com Barra|gl|qu|ba|M|m|c
Agachamento com Bom Dia (Kang)|gl|po,qu,lo|ba|M|a|c
Agachamento Sissy com Anilha|qu|cr|an|M|a|c
Afundo Zercher|qu|gl,cr|ba|M|a|c
Segurar Barra nos Cotovelos|cr|bi,co|ba|M|m|t
Leg Press Alternado|qu|gl|mq|M|m|c
Extensão Curta de Joelho no Rolo|qu||rl|M|i|r
Flexão de Quadril na Polia|cr|qu|cb|M|i|c
Marcha com Miniband nos Pés|cr|qu,gl|el|M|i|r
Curvar a Coluna com Barra (Jefferson Curl)|po|lo|ba|M|a|c
Levantamento Terra com Correntes|po|gl,co|ba|M|a|c
Levantamento Terra com Barra Grossa|po|an,gl|ba|M|m|c
Levantamento Terra até o Joelho|po|gl,co|ba|M|m|c
Levantamento Terra Zercher|po|gl,bi,cr|ba|M|a|c
Ponte com Supino de um Braço|gl|pe,cr|ha|M|m|c
Marcha com Barra nas Costas|gl|cr,qu|ba|M|m|c
Elevação Pélvica Ajoelhado com Elástico|gl|po|el|M|i|r
Coice de Quatro Apoios na Polia|gl|po|cb|M|i|c
Rotação Externa de Quadril na Polia|gl|ab|cb|M|m|c
Rotação Interna de Quadril com Elástico|ab|gl|el|M|i|r
Concha Reversa|ab|gl|el|M|i|r
Panturrilha na Bola contra a Parede|pa||bs|M|i|r
Panturrilha com Bolinha nos Tornozelos|pa||pc|M|i|r
Isometria de Sóleo na Parede|pa|qu|pc|M|i|t
Pé para Fora com Elástico|pa||el|M|i|r
Pé para Dentro com Elástico|pa||el|M|i|r
Encurtar o Pé|pa||pc|M|i|t
Abdominal na Polia Sentado|cr||cb|M|i|c
Flexão Lateral na Polia Alta|cr||cb|M|m|c
Abdominal com Barra no Alto|cr|om|ba|M|a|c
Sit-up Turco|cr|om|kb|M|m|c
Giro de Judô na Polia|cr|om,gl|cb|M|m|c
Extensão Lombar na Bola com Peso|lo|gl|bs|M|m|c
Flexão de Pescoço com Anilha|tr||an|M|a|c
Extensão de Pescoço com Anilha|tr||an|M|a|c
Extensão de Pescoço com Capacete de Carga|tr||an|M|a|c
Flexão de Pescoço Deitado|tr||pc|M|i|r
Extensão de Pescoço de Bruços|tr||pc|M|i|r
Flexão Asteca|pe|cr,tc|pc|C|a|r
Flexão Super-Homem|pe|cr,om|pc|C|a|r
Flexão Russa|tc|pe,om|pc|C|m|r
Flexão com Rolagem dos Pés (Tyson)|pe|om,tc,qu|pc|C|m|r
Flexão Relógio|pe|tc,cr|pc|C|a|r
Flexão com Toque no Pé por Baixo|pe|cr|pc|C|m|r
Flexão com Punhos Fechados|pe|tc,an|pc|C|m|r
Flexão nas Pontas dos Dedos|an|pe,tc|pc|C|a|r
Flexão de Tríceps Deitado de Lado|tc|cr|pc|C|i|r
Flexão com Queda dos Apoios|pe|tc|an|C|a|r
Flexão em Planche Grupada|om|pe,tc,cr|pc|C|a|r
Planche Completa|om|pe,cr|pc|C|a|t
Flexão a 90 Graus|om|tc,cr|pc|C|a|r
Flexão Pelicano nas Argolas|bi|pe,om|ag|C|a|r
Mergulho Impossível|tc|om|fx|C|a|r
Mergulho em L|tc|cr,pe|fx|C|a|pc
Mergulho Escapular|tr|tc|fx|C|i|r
Barra Fixa por Trás da Nuca|co|bi,om|fx|C|a|pc
Subida e Giro na Barra (Pull-over)|co|cr,bi|fx|C|a|r
Suspensão em Arco|co|om,lo|fx|C|m|t
Suspensão com Pegada Falsa nas Argolas|an|co|ag|C|m|t
Suspensão na Régua de Dedos|an|co|rg|C|a|t
Suspensão com Mão Aberta na Régua|an|co|rg|C|m|t
Barra Fixa na Régua de Dedos|co|an,bi|rg|C|a|r
Puxada Curta na Régua|an|co|rg|C|a|t
Cruz de Ferro nas Argolas|pe|co,om,bi|ag|C|a|t
Cruz de Ferro com Elástico|pe|co,om|ag|C|a|t
Maltesa nas Argolas|om|pe,bi|ag|C|a|t
Remada em Front Lever|co|bi,cr|fx|C|a|r
Hefesto|bi|co,an|fx|C|a|r
Subida para Parada de Mão com Pernas Abertas|om|cr|pc|C|a|r
Stalder|om|cr|pc|C|a|r
Giro em Parada de Mão|om|cr|pc|C|a|t
Parada de Mão nas Argolas|om|cr,tc|ag|C|a|t
L-sit para Parada de Ombros nas Argolas|om|tc,cr|ag|C|a|r
L-sit com Pés no Chão|cr|tc|pc|C|i|t
Anjo de Bruços|tr|om,lo|pc|C|i|r
Super-Homem com Toalha|co|lo|dz|C|i|r
Rosca com a Perna|bi|an|pc|C|i|r
Rosca com a Outra Mão|bi|an|pc|C|i|r
Rotação Externa na Parede|om||pc|C|i|t
Agachamento de Frente para a Parede|qu|gl,co|pc|C|i|r
Afundo com Joelho à Frente|qu|gl|pc|C|a|r
Rolamento com Pistol|qu|cr,gl|pc|C|a|r
Cossaco sem Levantar|ad|qu,gl|pc|C|m|r
Avião com Giro de Quadril|gl|po,ab|pc|C|m|r
Copenhague com Repetições|ad|cr|bc|C|a|r
Pike na Bola Suíça|cr|om|bs|C|a|r
Joelhos ao Peito na Bola Suíça|cr|om|bs|C|m|r
Giro em Prancha na Bola|cr|om|bs|C|m|r
Rotação Russa na Bola|cr|gl|bs|C|m|r
Braços Alternados na Bola|lo|om,gl|bs|C|i|r
Equilíbrio de Joelhos na Bola|cr|qu|bs|C|a|t
Hiperextensão Reversa na Bola|gl|lo,po|bs|C|i|r
Crucifixo no Deslizante|pe|om|dz|C|m|r
Pike no Deslizante|cr|om|dz|C|m|r
Afundo Reverso no Deslizante|gl|qu|dz|C|i|r
Rotação de Tronco no TRX|cr|om|trx|C|m|r
Afundo Lateral no TRX|ad|qu,gl|trx|C|i|r
Fallout nas Argolas|cr|om,co|ag|C|a|r
Abdominal no Bosu|cr||bo|C|i|r
Abdominal McGill|cr||pc|C|i|t
Abdominal Janda|cr|po|pc|C|m|r
Contração do Assoalho Pélvico (Kegel)|cr||pc|C|i|t
Relaxar o Assoalho Pélvico|cr||pc|C|i|t
Split Clean|ct|qu,tr|ba|F|a|c
Split Snatch|ct|om,qu|ba|F|a|c
Clean a partir do Bloco|ct|qu,tr|ba|F|a|c
Snatch a partir do Bloco|ct|om,tr|ba|F|a|c
Hang Squat Clean|ct|qu,tr|ba|F|a|c
Terra de Clean|po|qu,co|ba|F|m|c
Tall Clean|tr|om,qu|ba|F|m|c
Tall Snatch|om|tr,qu|ba|F|a|c
Equilíbrio de Jerk|om|qu,cr|ba|F|m|c
Descida do Jerk|qu|cr|ba|F|m|c
Squat Jerk|ct|om,qu|ba|F|a|c
Jerk por Trás|om|tc,qu|ba|F|a|c
Sots Press|om|qu,cr|ba|F|a|c
Joelhos aos Cotovelos|cr|co|fx|F|m|r
Barra Fixa Borboleta|co|bi,cr|fx|F|a|r
Muscle-up com Balanço|co|pe,tc|fx|F|a|r
Flexão em Parada de Mão com Impulso|om|tc,cr|pc|F|a|r
Passagem pelas Barrinhas|cr|tc,om|fx|F|m|r
Subir na Corda sem as Pernas|co|bi,an|cv|F|a|r
Avião à Frente|cr|qu|pc|F|m|t
Avião Atrás|gl|po,lo|pc|F|m|t
Burpee Invertido|ct|cr,om|pc|F|a|r
Sit-up com Apoio Lombar|cr||pc|F|i|r
Clean de Kettlebell de Fundo para Cima|om|an,cr|kb|F|a|c
Segurar Kettlebell de Fundo para Cima|an|om|kb|F|m|t
Balanço de Navio com Kettlebell|cr|om|kb|F|m|r
Clean com Palma Aberta|om|an,gl|kb|F|a|c
Jerk com Duplo Kettlebell|om|qu,tc|kb|F|a|c
Ciclo Longo com Kettlebell|ct|om,gl|kb|F|a|c
Snatch com Duplo Kettlebell|ct|om,po|kb|F|a|c
Moinho com Duplo Kettlebell|cr|om,po|kb|F|a|c
Barra de Braço com Kettlebell|om|cr|kb|F|a|t
Agachamento com Rolamento e Kettlebell|qu|cr,gl|kb|F|a|c
Terra com Puxada Alta de Kettlebell|po|tr,om|kb|F|m|c
Balanço com Clava|gl|po,an|cl|F|i|c
Moinho com Clava|om|cr,an|cl|F|m|c
Moinho Reverso com Clava|om|cr,an|cl|F|a|c
Arremesso para Trás com Clava|tc|om,an|cl|F|m|c
Círculo por Dentro com Clava|om|an|cl|F|m|c
Círculo por Fora com Clava|om|an|cl|F|m|c
Varrida com Clavas|co|om,cr|cl|F|a|c
Coração para Fora com Clavas Leves|om|an|cl|F|i|r
Coração para Dentro com Clavas Leves|om|an|cl|F|i|r
Agachamento com Clava|qu|cr,om|cl|F|m|c
Giro 360 com Macebell|om|co,cr,an|mc|F|m|c
Balanço 10 para 2 com Macebell|om|tr,an|mc|F|m|c
Rosca Balística com Macebell|bi|an,om|mc|F|m|c
Agachamento Bárbaro com Macebell|qu|om,cr|mc|F|a|c
Escavar com Macebell|co|cr,gl|mc|F|m|c
Remada com Macebell|co|bi,cr|mc|F|m|c
Uppercut em Afundo com Macebell|cr|om,qu|mc|F|m|c
Desenvolvimento com Macebell|om|tc,cr|mc|F|m|c
Giro com Saco Búlgaro|om|cr,an|bu|F|m|c
Swing com Saco Búlgaro|gl|po,lo|bu|F|i|c
Snatch com Saco Búlgaro|ct|om,gl|bu|F|a|c
Agachamento com Saco Búlgaro|qu|gl|bu|F|i|c
Afundo com Giro e Saco Búlgaro|gl|qu,cr|bu|F|m|c
Lançar o Saco Búlgaro no Ombro|cr|om,gl|bu|F|a|c
Levantamento Turco com Saco|ct|cr,qu|sb|F|a|c
Marcha Abraçando Saco|cr|qu,co|sb|F|m|t
Afundo Lateral Abraçando Saco|ad|qu,gl|sb|F|m|c
Caminhada Zercher|cr|bi,qu|ba|F|m|d
Desenvolvimento com Halter Gigante|om|tc,cr|ha|F|a|c
Carregar Barril|ct|co,gl|sb|F|a|c
Roda de Conan|ct|cr,bi|ba|F|a|d
Desenvolvimento Viking|om|tc,qu|lm|F|m|c
Empurrão em Afundo no Landmine|om|pe,cr|lm|F|m|c
Rolamento no Landmine|cr|co,om|lm|F|a|c
Salto com Contramovimento|qu|gl,pa|pc|F|i|r
Salto com Corrida de Aproximação|qu|gl,pa|pc|F|m|r
Salto Lateral com Parada|ab|gl,qu|pc|F|m|r
Salto Diagonal Alternado|gl|qu,ab|pc|F|m|r
Salto em Afundo Búlgaro|qu|gl|bc|F|a|r
Salto de Joelhos para o Agachamento|qu|gl,cr|pc|F|a|r
Rolamento com Salto Grupado|ct|cr,qu|pc|F|a|r
Corrida na Parede|qu|cr,pa|pc|F|i|t
Saída em Três Apoios|gl|qu,po|pc|F|m|d
A-Skip|qu|pa,cr|pc|F|i|t
B-Skip|po|qu,pa|pc|F|m|t
Passada em Garra|po|gl|pc|F|m|t
Vai e Vem 5-10-5|ct|qu,ab|pc|F|m|t
Arremesso de Baixo para a Frente|gl|po,om|md|F|m|r
Slam de Bola com uma Mão|cr|co,om|sl|F|m|r
Passe de Bola Costas com Costas|cr||md|F|i|r
Posição Tandem|pa|cr|pc|F|i|t
Equilíbrio de Olhos Fechados|pa|cr|pc|F|i|t
Passo Lateral com Apoio|ab|gl|pc|F|i|r
Equilíbrio na Prancha de Equilíbrio|pa|cr|pq|F|m|t
Agachamento na Prancha de Equilíbrio|qu|cr,gl|pq|F|a|r
Subida no Bosu|qu|gl,cr|bo|F|i|r
Soco Reto (Jab e Direto)|om|cr,tc|pc|F|i|t
Gancho|om|cr,pe|pc|F|i|t
Soco de Baixo para Cima (Uppercut)|om|cr,bi|pc|F|i|t
Esquiva em V|cr|qu|pc|F|m|t
Chute Circular|gl|ab,cr|pc|F|m|t
Saída Sentado (Sit Out)|cr|om|pc|F|m|r
Fuga de Quadril|cr|gl|pc|F|i|r
Segurar Marreta à Frente|om|an|ha|F|m|t
Natação Nado Borboleta|ct|om,co|pc|K|a|k
Natação: Tiros de 50 Metros|ct|om,co|pc|K|m|k
Natação com Boia nas Pernas|co|om,tc|pc|K|m|k
Soltar o Ar na Água|ct||pc|K|i|t
Respiração Lateral com Prancha|ct|cr|pc|K|i|t
Ergômetro de Braço|om|co,bi,tc|mq|K|i|k
Escalador Vertical (VersaClimber)|ct|om,qu|mq|K|m|k
Escada Infinita Inclinada|ct|qu,om|mq|K|m|k
Esteira Curva|ct|po,pa|es|K|m|k
Teste do Bronco|ct|qu,pa|pc|K|a|k
Marcha Atlética|ct|gl,pa|pc|K|m|d
Patinação no Deslizante|ab|qu,gl|dz|K|m|t
Jump na Cama Elástica|ct|qu,pa|pc|K|i|k
Bambolê|cr|gl|pc|K|i|k
Tênis|ct|qu,om|pc|K|m|k
Padel|ct|qu,om|pc|K|i|k
Tênis de Mesa|ct|om|pc|K|i|k
Handebol|ct|qu,om|pc|K|m|k
Futevôlei|ct|qu,pa|pc|K|m|k
Jiu-jitsu|ct|cr,co|pc|K|m|k
Judô|ct|co,qu|pc|K|m|k
Karatê ou Taekwondo|ct|gl,cr|pc|K|i|k
Escalada em Parede|ct|co,an|pc|K|m|k
Surfe|ct|om,co|pc|K|m|k
Mountain Bike|ct|qu,gl|bk|K|m|k
Rádio Taissô|ct||pc|B|i|t
Postura do Bastão|po|cr|pc|B|i|t
Postura Fácil|ad||pc|B|i|t
Meio Lótus|gl|ad|pc|B|m|t
Lótus|gl|ad|pc|B|a|t
Postura do Trovão|qu|pa|pc|B|i|t
Leão|ct||pc|B|i|r
Crocodilo|lo||pc|B|i|t
Rã de Ioga|qu|om|pc|B|a|t
Portão|ad|cr|pc|B|i|t
Pirâmide|po|pa|pc|B|m|t
Triângulo Torcido|po|cr,gl|pc|B|a|t
Meia-Lua Torcida|po|gl,cr|pc|B|a|t
Ângulo Lateral Torcido|gl|cr,qu|pc|B|m|t
Cadeira Torcida|cr|qu,gl|pc|B|m|t
Dobra em Pé com Pernas Afastadas|po|ad|pc|B|i|t
Mão no Pé em Pé|po|qu,cr|pc|B|m|t
Espacate em Pé|po|gl|pc|B|a|t
Laço|cr|om,pa|pc|B|a|t
Torção do Sábio (Marichi)|cr|po|pc|B|m|t
Torção Sentado de Lado|cr|gl|pc|B|i|t
Garça|po|qu|pc|B|m|t
Tartaruga|po|ad,lo|pc|B|a|t
Galo|cr|tc,om|pc|B|a|t
Pêndulo|cr|tc,om|pc|B|a|t
Balança|cr|tc|pc|B|a|t
Vagalume|cr|po,tc|pc|B|a|t
Pressão nos Braços|cr|tc,ad|pc|B|a|t
Oito Ângulos|cr|tc,ad|pc|B|a|t
Espacate no Ar|tc|cr,po|pc|B|a|t
Golfinho|om|po|pc|B|i|t
Parada de Antebraços Livre|om|cr|pc|B|a|t
Escorpião|om|lo,cr|pc|B|a|t
Pressão nas Orelhas|lo|po|pc|B|a|t
Embrião|lo|gl|pc|B|a|t
Rei Pombo|qu|gl,om|pc|B|a|t
Bastão Invertido|lo|om,pe|pc|B|a|t
Ponte com Apoio|lo|gl|pc|B|i|t
Prancha Lateral com Perna no Alto|cr|om,ab|pc|B|a|t
Postura Selvagem|om|lo,qu|pc|B|m|t
Cachorro Filhote|om|co|pc|B|i|t
Oito Apoios|pe|tc,lo|pc|B|i|t
Prancha Baixa de Ioga|tc|cr,pe|pc|B|m|t
Herói Deitado|qu|cr|pc|B|a|t
Saudação ao Sol B|ct||pc|B|m|r
Saudação à Lua|ct||pc|B|i|r
Respiração com Narinas Alternadas|ct||pc|B|i|t
Respiração do Oceano|ct||pc|B|i|t
Respiração da Abelha|ct||pc|B|i|t
Respiração Rápida da Barriga|cr||pc|B|a|t
Meditação Sentado|ct||pc|B|i|t
Escaneamento do Corpo|ct||pc|B|i|t
Tai Chi: Mãos de Nuvem|ct|cr|pc|B|i|t
Qi Gong: Empurrar o Céu|ct|om|pc|B|i|r
Pedalada do Elefante|po|pa|pc|B|i|r
Torção com Pé Atrás (Bretzel)|qu|cr,gl|pc|B|m|t
90/90 com Subida de Quadril|gl|ad|pc|B|m|r
Deslizar o Rolo na Parede|om|tr|rl|B|i|r
Afundo para Meia Espacate|po|qu|pc|B|i|r
Deslizar o Nervo da Perna|po||pc|B|i|r
Deslizar o Nervo do Braço|an||pc|B|i|r
Bombear os Pés|pa||pc|B|i|r
Rotação de Quadril em Quatro Apoios|gl|ab|pc|B|i|r
Liberação dos Fibulares com Rolo|pa||rl|B|m|t
Liberação de Tríceps com Rolo|tc||rl|B|i|t
Liberação de Romboides com Bolinha|tr|co|pc|B|i|t
Overhead no Reformer|cr|lo|rf|P|a|r
Massagem Curta da Coluna|po|cr,lo|rf|P|m|r
Massagem Longa da Coluna|po|cr,lo|rf|P|a|r
Semicírculo no Reformer|gl|lo,po|rf|P|m|r
Massagem da Barriga: Costas Curvas|cr|qu|rf|P|m|r
Massagem da Barriga: Mãos Atrás|cr|qu,om|rf|P|m|r
Massagem da Barriga: Braços à Frente|cr|qu,lo|rf|P|a|r
Caixa Curta: Costas Curvas|cr|lo|rf|P|m|r
Caixa Curta: Costas Retas|cr|qu|rf|P|m|r
Caixa Curta: Lado a Lado|cr|lo|rf|P|m|r
Caixa Curta: Giro|cr|lo|rf|P|m|r
Caixa Curta: Árvore|po|cr|rf|P|m|r
Caixa Curta: Volta ao Mundo|cr|lo|rf|P|a|r
Nado Costas no Reformer|cr|om|rf|P|m|r
Nado Peito no Reformer|co|om,lo|rf|P|a|r
Cisne na Caixa do Reformer|lo|gl,om|rf|P|a|r
Cavalgada no Reformer|ad|cr,om|rf|P|a|r
Alongamento de Tendão no Reformer|cr|pa,po|rf|P|a|r
Subida Alta no Reformer (Up Stretch)|cr|om,po|rf|P|m|r
Arabesco no Reformer|gl|po,cr|rf|P|a|r
Alongamento de Coxa no Reformer|qu|cr|rf|P|m|r
Espacate Frontal no Reformer|po|qu,gl|rf|P|a|r
Espacate Russo no Reformer|po|qu,gl|rf|P|a|r
Saca-Rolhas no Reformer|cr|lo|rf|P|a|r
Tique-Taque no Reformer|cr|ad|rf|P|m|r
Estrela no Reformer|cr|om,ab|rf|P|a|r
Gafanhoto no Reformer|gl|lo,po|rf|P|a|r
Parada de Cabeça no Reformer|cr|om|rf|P|a|r
Respiração no Cadillac|cr|gl|cd|P|i|r
Águia Aberta no Cadillac|co|po|cd|P|m|r
Barra Pendurada no Cadillac|co|bi,gl|cd|P|a|r
Avião no Cadillac|gl|po,cr|cd|P|a|r
Caminhada nas Molas|po|cr|cd|P|i|r
Cisne no Cadillac|lo|om|cd|P|m|r
Teaser no Cadillac|cr|om|cd|P|a|r
Rolar para Dentro e para Fora no Cadillac|cr|lo|cd|P|m|r
Rolar pelos Ombros no Cadillac|gl|cr,lo|cd|P|a|r
Esgrima nas Molas|om|qu,cr|cd|P|m|r
Subida Lateral na Cadeira de Pilates|gl|ab,qu|wc|P|m|r
Pedal em Pé na Cadeira de Pilates|gl|po,cr|wc|P|m|r
Pedal Cruzado na Cadeira de Pilates|ab|gl|wc|P|m|r
Mesa na Cadeira de Pilates|gl|tc,om|wc|P|a|r
Montanhista na Cadeira de Pilates|qu|gl,cr|wc|P|a|r
Mergulho na Cadeira de Pilates|tc|om|wc|P|m|r
Tendão de Aquiles na Cadeira de Pilates|pa||wc|P|i|r
Teaser na Cadeira de Pilates|cr|om|wc|P|a|r
Balé no Barrel: Perna à Frente|po||br|P|i|r
Balé no Barrel: Perna de Lado|ad|cr|br|P|i|r
Balé no Barrel: Perna Atrás|qu|gl|br|P|m|r
Cavalgada no Barrel|ad|cr|br|P|m|r
Cisne no Barrel|lo|gl|br|P|m|r
Abdominal Curvo no Barrel|cr|lo|br|P|m|r
Abdominal Lateral no Barrel|cr|ab|br|P|m|r
Alongar para Trás no Barrel|pe|om,cr|br|P|i|t
Tesoura no Barrel Pequeno|cr|po|br|P|m|r
Bicicleta no Barrel Pequeno|cr|po,qu|br|P|m|r
Rolar para Trás no Barrel Pequeno|cr|lo|br|P|a|r
Queixo no Anel|tr||aq|P|i|r
Testa no Anel|tr||aq|P|i|r
Centro no Ped-o-Pull|cr|om|pp|P|m|r
Peito Aberto no Ped-o-Pull|co|tc|pp|P|m|r
Dobra de Joelhos no Ped-o-Pull|qu|cr|pp|P|m|r
Arabesco no Ped-o-Pull|gl|po,cr|pp|P|a|r
Ponte Alta de Pilates|lo|gl,om|pc|P|a|r
Bicicleta no Alto|cr|po|pc|P|a|r
Batata Quente|ab|gl|pc|P|m|r
Tesoura Grande de Lado|gl|po,qu|pc|P|m|r
Braços com Halteres Leves: Besouro|om|tr|ha|P|i|c
Braços com Halteres Leves: Boxe|om|co,cr|ha|P|i|c
Braços com Halteres Leves: Rosca|bi||ha|P|i|c
Braços com Halteres Leves: Inclinação|cr|om|ha|P|i|c
Suspensão Invertida na Barra|co|cr,om|fx|C|m|t
Descida da Suspensão Invertida ao Back Lever|co|om,lo|fx|C|a|r
Círculo em Front Lever|co|cr,om|fx|C|a|r
Barra Fixa Búlgara nas Argolas|co|bi,om|ag|C|a|pc
Barra Fixa com Dois Dedos|co|an,bi|fx|C|a|r
Subir na Corda em L|co|cr,bi|cv|C|a|t
Parada de Mão com Braços Dobrados|om|tc,cr|pc|C|a|r
Mergulho para Parada de Mão|om|tc,pe|fx|C|a|r
Parada de Mão para Equilíbrio nos Cotovelos|om|cr,tc|pc|C|a|r
Flexão Búlgara em Parada de Mão nas Tiras|om|tc,cr|ag|C|a|r
Cruz Invertida nas Argolas|om|pe,tr|ag|C|a|t
Agachamento Havaiano|gl|qu,ab|pc|C|a|r
Agachamento Parado na Ponta dos Pés|pa|qu|pc|C|m|t
Flexão com Alcance no Deslizante|pe|om,cr|dz|C|m|r
Flexão com Joelhos ao Peito no Deslizante|pe|cr,tc|dz|C|m|r
Flexão com Mãos no Elástico|pe|cr,om|el|C|a|r
Abdominal de Cabeça para Baixo com Botas|cr|qu|fx|C|a|r
Hiperextensão Reversa em Sapo|gl|lo|bc|C|i|r
Adução Deitado de Lado|ad||pc|C|i|r
Círculo em Volta do Corpo com Kettlebell|cr|an,om|kb|F|i|c
Clean Gorila com Kettlebells|co|gl,om|kb|F|a|c
Swing por Fora das Pernas|gl|po,lo|kb|F|m|c
Remada Balística com Kettlebell|co|bi,po|kb|F|m|c
Swing com Giro do Quadril|gl|cr,po|kb|F|a|c
Thruster com Giro e Kettlebell|ct|om,qu,cr|kb|F|m|c
Terra em uma Perna Passando o Peso|po|gl,cr|kb|F|m|c
Agachamento em Pose de Cavalo com Kettlebell|ad|qu,gl|kb|F|m|c
Balanço Lateral com Clava|cr|om,gl|cl|F|m|c
Pêndulo com Clava|om|an|cl|F|i|c
Bandeira Lateral com Clava|om|an,cr|cl|F|m|c
Arremesso Gama com Clava|tc|om,an|cl|F|a|c
Martelo com Clava|gl|cr,an|cl|F|m|c
Balanço Paralelo com Clavas Leves|om|an|cl|F|i|r
Chicote com Macebell|co|om,cr|mc|F|a|c
Moinho com Macebell|om|cr,an|mc|F|m|c
Varrida com Saco Búlgaro|co|om,cr|bu|F|m|c
Agachamento com Balanço Lateral e Saco Búlgaro|qu|cr,gl|bu|F|m|c
Toques no Pneu|qu|pa,cr|pn|F|i|t
Carregar Pneu|ct|co,cr|pn|F|a|d
Rolar com Saco no Peito|cr|co|sb|F|m|r
Passe Lateral na Parede em Afundo|cr|om,qu|md|F|m|r
Braços de Costas na Cadeira de Pilates|tc|om|wc|P|m|r
Braços em Sapo na Cadeira de Pilates|pe|tc|wc|P|m|r
Águia na Cadeira de Pilates|lo|om,co|wc|P|a|r
Sereia na Cadeira de Pilates|cr|om|wc|P|i|r
Lavadeira na Cadeira de Pilates|lo|om,cr|wc|P|m|r
Alongar a Coluna na Cadeira de Pilates|lo|cr|wc|P|i|r
Saca-Rolhas na Cadeira de Pilates|cr|om,lo|wc|P|a|r
Pernas em Sapo na Cadeira de Pilates|ad|gl,qu|wc|P|i|r
Serpente na Cadeira de Pilates|cr|om|wc|P|a|r
Círculos de Braço no Reformer|om|co,cr|rf|P|i|r
Sapo Alto no Reformer|gl|po,cr|rf|P|a|r
Arco para Trás no Reformer|lo|qu,om|rf|P|a|r
Joelhos com Costas Retas no Reformer|cr|qu,gl|rf|P|m|r
Joelhos no Ar no Reformer|cr|qu,om|rf|P|a|r
Batidas de Pernas nas Molas|ad|po|cd|P|m|r
Pequenos Círculos no Barrel|ad|cr|br|P|i|r
Helicóptero no Barrel|cr|ad,po|br|P|m|r
Braços no Barrel Pequeno|pe|om|br|P|i|r
Nado no Barrel|lo|gl,om|br|P|m|r
Ponte no Barrel Pequeno|gl|po,lo|br|P|m|r
Teaser no Barrel|cr|qu|br|P|a|r
Arco do Pé no Corretor de Pés|pa||cf|P|i|r
Calcanhar no Corretor de Pés|pa||cf|P|i|r
Dedões no Corretor de Pés|pa||cf|P|i|r
`;

  const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const lista = [], porId = {};
  RAW.trim().split("\n").forEach((ln, n) => {
    ln = ln.trim(); if (!ln) return;
    let id = null, m = ln.match(/^([a-z0-9-]+):(.*)$/);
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
