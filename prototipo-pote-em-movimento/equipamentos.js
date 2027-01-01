/* =========================================================
   Pote · catálogo de equipamentos de academia (Minha Academia)
   Carregado depois de exercicios.js e antes do script principal (funciona em file://).
   Cada item: id, nome (PT), prompt (EN, para o modelo CLIP), kw (palavras-chave PT/EN para o OCR da placa),
   musculos, e exercicios (ids da base, calculados pelos critérios "m": equipamento + nome).
   Exporta window.POTE_EQ = { lista, porId }
   ========================================================= */
(function () {
  "use strict";
  const P = s => `a photo of ${s} in a gym`;
  /* m: [[códigos de equipamento da base, regex do nome (opcional)], ...] */
  const C = [
    ["leg45", "Leg press 45°", P("a 45 degree leg press machine with a sled and weight plates"), ["leg press 45", "leg press", "leg 45", "legpress"], ["Quadríceps", "Glúteos"], [["mq", /^Leg Press (45|Unilateral|com )|Panturrilha no Leg/]]],
    ["leghor", "Leg press horizontal", P("a horizontal seated leg press machine"), ["leg press horizontal", "leg horizontal", "seated leg press"], ["Quadríceps", "Glúteos"], [["mq", /Leg Press Horizontal/]]],
    ["legvert", "Leg press vertical", P("a vertical leg press machine"), ["leg press vertical", "vertical leg press"], ["Quadríceps"], [["mq", /Leg Press Vertical/]]],
    ["hack", "Hack (agachamento)", P("a hack squat machine with shoulder pads"), ["hack", "hack squat", "agachamento hack"], ["Quadríceps", "Glúteos"], [["mq", /Hack/]]],
    ["pendulo", "Agachamento pêndulo", P("a pendulum squat machine"), ["pendulo", "pendulum squat", "agachamento pendulo"], ["Quadríceps", "Glúteos"], [["mq", /Pêndulo/]]],
    ["extensora", "Cadeira extensora", P("a leg extension machine with a seat and a padded roller at the ankles"), ["extensora", "cadeira extensora", "extensao de pernas", "extensao de joelho", "leg extension"], ["Quadríceps"], [["mq", /Cadeira Extensora/]]],
    ["flexsent", "Cadeira flexora", P("a seated leg curl machine"), ["cadeira flexora", "flexora sentada", "seated leg curl"], ["Posterior de coxa"], [["mq", /Cadeira Flexora/]]],
    ["mesaflex", "Mesa flexora", P("a lying leg curl machine where you lie face down"), ["mesa flexora", "flexora deitada", "lying leg curl", "prone leg curl"], ["Posterior de coxa"], [["mq", /Mesa Flexora/]]],
    ["flexpe", "Flexora em pé", P("a standing leg curl machine"), ["flexora em pe", "standing leg curl"], ["Posterior de coxa"], [["mq", /Flexora em Pé/]]],
    ["adutora", "Cadeira adutora", P("a hip adductor machine with pads on the inner thighs"), ["adutora", "cadeira adutora", "adutores", "adductor", "hip adduction"], ["Adutores"], [["mq", /Adutora/]]],
    ["abdutora", "Cadeira abdutora", P("a hip abductor machine with pads on the outer thighs"), ["abdutora", "cadeira abdutora", "abdutores", "abductor", "hip abduction"], ["Abdutores", "Glúteos"], [["mq", /Abdutora/]]],
    ["pantsent", "Panturrilha sentado", P("a seated calf raise machine"), ["panturrilha sentado", "gemeos sentado", "seated calf"], ["Panturrilha"], [["mq", /Panturrilha Sentado/]]],
    ["pantpe", "Panturrilha em pé", P("a standing calf raise machine with shoulder pads"), ["panturrilha em pe", "gemeos em pe", "standing calf", "calf raise"], ["Panturrilha"], [["mq", /Panturrilha em Pé|Panturrilha Burrico/]]],
    ["gluteomaq", "Glúteo máquina (coice)", P("a glute kickback machine"), ["gluteo maquina", "maquina de gluteo", "glute kickback", "coice"], ["Glúteos"], [["mq", /Glúteo na Máquina/]]],
    ["hipmaq", "Hip thrust máquina", P("a hip thrust machine"), ["hip thrust", "elevacao pelvica"], ["Glúteos"], [["mq", /Hip Thrust Máquina/]]],
    ["peckdeck", "Peck deck (voador)", P("a pec deck fly machine with two arm pads"), ["peck deck", "pec deck", "voador", "crucifixo maquina", "pec fly", "chest fly"], ["Peito"], [["mq", /Voador/]]],
    ["cruzinv", "Crucifixo invertido (máquina)", P("a reverse fly rear delt machine"), ["crucifixo invertido", "reverse fly", "rear delt", "deltoide posterior"], ["Ombros", "Costas"], [["mq", /Crucifixo Invertido Máquina/]]],
    ["supmaq", "Supino máquina sentado", P("a seated chest press machine"), ["supino maquina", "supino sentado", "chest press", "supino articulado"], ["Peito", "Tríceps"], [["mq", /^Supino Máquina|Supino Vertical na Máquina|Supino Unilateral na Máquina|Supino Articulado|Supino Declinado Máquina/]]],
    ["supincmaq", "Supino inclinado máquina", P("an incline chest press machine"), ["supino inclinado", "incline chest press", "incline press"], ["Peito", "Ombros"], [["mq", /Supino Inclinado Máquina/]]],
    ["desenvmaq", "Desenvolvimento máquina", P("a seated shoulder press machine"), ["desenvolvimento", "shoulder press", "ombro maquina"], ["Ombros", "Tríceps"], [["mq", /Desenvolvimento Máquina|Elevação Lateral Máquina/]]],
    ["remadamaq", "Remada sentada máquina", P("a seated row machine with a chest pad"), ["remada sentada", "remada maquina", "seated row", "remada cavalinho"], ["Costas", "Bíceps"], [["mq", /^Remada (Máquina|Baixa Máquina|Cavalinho Máquina)/]]],
    ["remadaart", "Remada articulada", P("a plate loaded iso lateral row machine"), ["remada articulada", "iso lateral row", "hammer row"], ["Costas"], [["mq", /Remada Articulada|^Remada Alta na Máquina Articulada/]]],
    ["pulldown", "Puxada alta / pulldown", P("a lat pulldown machine with a long bar and a seat with knee pads"), ["puxada", "puxada alta", "pulldown", "lat pulldown", "puxador"], ["Costas", "Bíceps"], [["mq", /Pulldown|Pullover na Máquina/], ["cb", /^Puxada|Pulldown/]]],
    ["puxadaart", "Puxada articulada", P("a plate loaded iso lateral pulldown machine"), ["puxada articulada", "iso lateral pulldown"], ["Costas"], [["mq", /Puxada Articulada/]]],
    ["graviton", "Graviton (barra assistida)", P("an assisted pull-up and dip machine"), ["graviton", "barra assistida", "assistido", "assisted pull up", "assisted dip"], ["Costas", "Peito", "Tríceps"], [["mq", /Graviton/]]],
    ["crossover", "Crossover / polia", P("a cable crossover machine with two pulley towers"), ["crossover", "cross over", "polia", "cabo", "cable"], ["Peito", "Costas", "Ombros", "Braços"], [["cb"]]],
    ["poliabaixa", "Polia baixa (remada sentada)", P("a low cable row station with a seat and foot plate"), ["remada baixa", "low row", "polia baixa"], ["Costas", "Bíceps"], [["cb", /Remada Baixa|Remada Unilateral na Polia/]]],
    ["smith", "Smith (barra guiada)", P("a smith machine with a guided barbell on rails"), ["smith", "barra guiada", "multipower"], ["Corpo todo"], [["sm"]]],
    ["rack", "Rack / gaiola", P("a power rack squat cage with a barbell"), ["rack", "gaiola", "power rack", "squat rack"], ["Pernas", "Peito", "Costas"], [["ba", /^Agachamento (Livre|Frontal|Zercher|Overhead)|^Supino|Desenvolvimento Militar|Rack Pull|Bom Dia/]]],
    ["bancoreto", "Banco reto", P("a flat weight bench"), ["banco reto", "flat bench"], ["Peito", "Tríceps"], [["ba", /Supino Reto|Supino Pegada Fechada|Tríceps Testa|JM Press/], ["ha", /Supino Reto|Crucifixo Reto|Pullover|Tríceps Testa|Tríceps Francês|Supino Pegada Neutra|Supino Unilateral/], ["bc"]]],
    ["bancoincl", "Banco inclinado", P("an incline weight bench"), ["banco inclinado", "incline bench"], ["Peito", "Ombros"], [["ba", /Inclinad/], ["ha", /Inclinad/]]],
    ["bancodecl", "Banco declinado", P("a decline weight bench with leg holders"), ["banco declinado", "decline bench"], ["Peito", "Abdômen"], [["ba", /Declinad/], ["ha", /Declinad/], ["bc", /Declinad|Infra no Banco/]]],
    ["scott", "Banco scott", P("a preacher curl bench"), ["scott", "banco scott", "preacher curl", "rosca scott"], ["Bíceps"], [["ez", /Scott/], ["ha", /Scott/], ["mq", /Scott/]]],
    ["romano", "Banco romano (lombar)", P("a roman chair back extension bench"), ["banco romano", "lombar", "hiperextensao", "back extension", "roman chair"], ["Lombar", "Glúteos"], [["mq", /Banco Romano|Hiperextensão Reversa|Extensão Lombar/]]],
    ["abdmaq", "Abdominal máquina", P("an abdominal crunch machine"), ["abdominal maquina", "abdominal", "ab crunch", "crunch machine"], ["Abdômen"], [["mq", /Abdominal Máquina/]]],
    ["paralelas", "Paralelas / cadeira do capitão", P("a power tower with dip bars and a captain's chair"), ["paralelas", "dip", "capitao", "power tower"], ["Peito", "Tríceps", "Abdômen"], [["fx", /Paralelas|Elevação de (Pernas|Joelhos)|L-sit/], ["mq", /Capitão|Mergulho na Máquina/]]],
    ["barrafixa", "Barra fixa", P("a pull-up bar"), ["barra fixa", "pull up", "pull-up", "chin up"], ["Costas", "Bíceps"], [["fx", /Barra Fixa|Muscle-up|Kipping|Remada Australiana|Suspensão|Toes to Bar/]]],
    ["barra", "Barra olímpica", P("an olympic barbell with weight plates"), ["barra olimpica", "barra reta", "barbell"], ["Corpo todo"], [["ba"]]],
    ["barraez", "Barra EZ (W)", P("an EZ curl bar"), ["barra w", "barra ez", "ez bar"], ["Bíceps", "Tríceps"], [["ez"]]],
    ["barrahex", "Barra hexagonal", P("a hexagonal trap bar"), ["barra hexagonal", "trap bar", "hex bar"], ["Pernas", "Costas"], [["hx"]]],
    ["halteres", "Halteres", P("a rack of dumbbells"), ["halter", "halteres", "dumbbell", "dumbbells"], ["Corpo todo"], [["ha"]]],
    ["kettlebell", "Kettlebell", P("kettlebells on the floor"), ["kettlebell", "kettlebells"], ["Corpo todo"], [["kb"]]],
    ["anilhas", "Anilhas", P("a stack of weight plates"), ["anilha", "anilhas", "weight plate"], ["Corpo todo"], [["an"]]],
    ["landmine", "Landmine", P("a landmine barbell attachment on the floor"), ["landmine"], ["Corpo todo"], [["lm"]]],
    ["esteira", "Esteira", P("a treadmill"), ["esteira", "treadmill"], ["Cardio"], [["es"]]],
    ["bike", "Bicicleta ergométrica", P("a stationary exercise bike"), ["bicicleta", "bike", "ergometrica", "spinning", "exercise bike"], ["Cardio", "Quadríceps"], [["bk"]]],
    ["eliptico", "Elíptico (transport)", P("an elliptical cross trainer machine"), ["eliptico", "transport", "elliptical", "cross trainer"], ["Cardio"], [["ep"]]],
    ["remo", "Remo ergométrico", P("an indoor rowing machine"), ["remo", "rower", "rowing", "remo ergometrico"], ["Cardio", "Costas"], [["rm"]]],
    ["escada", "Escada (simulador)", P("a stair climber machine"), ["escada", "stair", "stepper", "stairmaster"], ["Cardio", "Glúteos"], [["ec"]]],
    ["airbike", "Air bike", P("an air bike with a large fan wheel"), ["air bike", "assault", "fan bike"], ["Cardio"], [["ai"]]],
    ["trx", "TRX / suspensão", P("TRX suspension straps hanging from an anchor"), ["trx", "suspensao", "suspension"], ["Corpo todo"], [["trx"]]],
    ["bolasuica", "Bola suíça", P("a large swiss exercise ball"), ["bola suica", "swiss ball", "fitball", "bola de pilates"], ["Abdômen"], [["bs"]]],
    ["bosu", "Bosu", P("a bosu balance trainer half ball"), ["bosu"], ["Abdômen", "Equilíbrio"], [["bo"]]],
    ["caixa", "Caixa pliométrica", P("a plyometric jump box"), ["caixa", "caixa pliometrica", "box jump", "plyo box"], ["Pernas"], [["cx"]]],
    ["cordanaval", "Corda naval", P("heavy battle ropes on the floor"), ["corda naval", "battle rope"], ["Corpo todo"], [["cn"]]],
    ["treno", "Trenó", P("a weight sled on artificial turf"), ["treno", "sled", "prowler"], ["Pernas"], [["tn"]]],
    ["slamball", "Slam ball", P("a black slam ball"), ["slam ball", "slamball"], ["Corpo todo"], [["sl"]]],
    ["medicine", "Medicine ball", P("a medicine ball"), ["medicine ball", "bola medicinal", "wall ball"], ["Corpo todo"], [["md"]]],
    ["roda", "Roda abdominal", P("an ab wheel roller"), ["roda abdominal", "ab wheel", "rolinho"], ["Abdômen"], [["ro"]]],
    ["elastico", "Elástico / miniband", P("resistance bands and mini bands"), ["elastico", "miniband", "resistance band", "faixa elastica"], ["Corpo todo"], [["el"]]],
    ["cordapular", "Corda de pular", P("a jump rope"), ["corda de pular", "pular corda", "jump rope"], ["Cardio"], [["cp"]]],
    ["colchonete", "Colchonete / área livre", P("exercise mats on a gym floor"), ["colchonete", "tapete", "mat", "solo"], ["Corpo todo"], [["pc", /Alongamento|Prancha|Abdominal|Ponte|Postura|Pilates|Gato|Cobra|Dead Bug|Inseto|Perdigueiro|O Cem|Enrolar/]]],
    /* novos (pote-ml/saida/novos_equipamentos.md: classes unificadas dos datasets de treino da cabeça CLIP) */
    ["roscamaq", "Rosca bíceps máquina", P("a seated biceps curl machine with an arm pad and handles"), ["rosca maquina", "biceps maquina", "arm curl", "biceps curl"], ["Bíceps"], [["mq", /Rosca Scott Máquina|Rosca Máquina/]]],
    ["tricepsmaq", "Tríceps máquina", P("a seated triceps extension machine with an arm pad"), ["triceps maquina", "triceps extension", "arm extension"], ["Tríceps"], [["mq", /Tríceps Máquina|^Tríceps Francês na Máquina/]]],
    ["abdadut", "Adutora/abdutora combinada", P("a seated hip adduction and abduction machine with leg pads"), ["adutora", "abdutora", "adductor", "abductor", "inner thigh", "outer thigh"], ["Adutores", "Abdutores", "Glúteos"], [["mq", /Adutora|Abdutora/]]],
    ["rotacaotronco", "Rotação de tronco (máquina)", P("a rotary torso machine with a seat and chest pads for twisting"), ["rotacao de tronco", "rotary torso", "torso rotation"], ["Oblíquos", "Abdômen"], []],
    ["elevlatmaq", "Elevação lateral máquina", P("a seated lateral raise machine with pads for the arms"), ["elevacao lateral", "lateral raise", "deltoid"], ["Ombros"], [["mq", /Elevação Lateral Máquina/]]],
    ["mergulhomaq", "Mergulho sentado máquina", P("a seated dip machine with two handles at the sides"), ["mergulho", "seated dip", "triceps press", "dip machine"], ["Tríceps", "Peito"], [["mq", /Mergulho na Máquina/]]],
    ["lombarmaq", "Extensão lombar máquina", P("a seated back extension machine with a pad behind the upper back"), ["lombar", "extensao lombar", "back extension", "lower back"], ["Lombar", "Glúteos"], [["mq", /Extensão Lombar Máquina/]]],
    ["ghd", "GHD (glute ham developer)", P("a glute ham developer bench with a round hip pad and ankle rollers"), ["ghd", "glute ham", "nordic"], ["Posterior de coxa", "Glúteos", "Lombar"], [["pc", /Flexão Nórdica/], ["mq", /^Hiperextensão Lombar|^GHD|^Glute Ham|^Hiperextensão (a uma Perna|com Giro|com Pausa)/]]],
    ["functional", "Functional trainer (polia dupla)", P("a functional trainer with two adjustable pulley columns"), ["functional trainer", "polia dupla", "dual pulley", "cable"], ["Peito", "Costas", "Ombros", "Braços"], [["cb"]]],
    ["multiestacao", "Estação multifuncional", P("a multi station cable gym with several weight stacks"), ["estacao", "multiestacao", "multi station", "jungle"], ["Corpo todo"], [["cb"]]],
    ["bancoreg", "Banco regulável", P("an adjustable weight bench with an inclined backrest"), ["banco regulavel", "adjustable bench", "fid"], ["Peito", "Ombros", "Tríceps"], [["ba", /Supino Reto|Supino Pegada Fechada|Tríceps Testa|JM Press|Inclinad/], ["ha", /Supino Reto|Crucifixo Reto|Pullover|Tríceps Testa|Tríceps Francês|Supino Pegada Neutra|Supino Unilateral|Inclinad/], ["bc"]]],
    ["remadat", "Remada T (cavalinho)", P("a T-bar row machine with a chest pad and a lever arm loaded with plates"), ["remada t", "remada cavalinho", "t-bar row", "t bar"], ["Costas", "Bíceps"], [["lm", /Remada Cavalinho/], ["mq", /Remada Cavalinho Máquina/]]],
    ["step", "Step aeróbico", P("an adjustable aerobic step platform"), ["step", "aerobic step"], ["Pernas", "Cardio"], [["ha", /Subida no Banco/]]],
    ["saco", "Saco de pancada", P("a heavy punching bag hanging from a chain"), ["saco de pancada", "punching bag", "boxe"], ["Corpo todo", "Cardio"], []],
    ["paralelaslivres", "Paralelas livres (dip station)", P("free standing parallel dip bars on the floor"), ["paralelas", "dip station", "dip bars", "parallettes"], ["Tríceps", "Peito", "Abdômen"], [["fx", /Paralelas|L-sit/]]],
    ["pullovermaq", "Pullover máquina", P("a pullover machine with a curved bar above the seat"), ["pullover", "pull over"], ["Costas", "Peito"], [["mq", /Pullover na Máquina/]]]
  ];
  /* nome em inglês + sinônimos (para o conjunto de prompts do CLIP) */
  const EN = {
    leg45: ["45 degree leg press machine", "leg press machine", "sled leg press"], leghor: ["horizontal leg press machine", "seated leg press machine"],
    legvert: ["vertical leg press machine"], hack: ["hack squat machine"], pendulo: ["pendulum squat machine"],
    extensora: ["leg extension machine", "quadriceps extension machine"], flexsent: ["seated leg curl machine"],
    mesaflex: ["lying leg curl machine", "prone hamstring curl machine"], flexpe: ["standing leg curl machine"],
    adutora: ["hip adductor machine", "inner thigh machine"], abdutora: ["hip abductor machine", "outer thigh machine"],
    pantsent: ["seated calf raise machine"], pantpe: ["standing calf raise machine"], gluteomaq: ["glute kickback machine"], hipmaq: ["hip thrust machine"],
    peckdeck: ["pec deck machine", "chest fly machine"], cruzinv: ["reverse fly machine", "rear delt fly machine"],
    supmaq: ["seated chest press machine"], supincmaq: ["incline chest press machine"], desenvmaq: ["shoulder press machine"],
    remadamaq: ["seated row machine"], remadaart: ["plate loaded row machine", "iso lateral row machine"],
    pulldown: ["lat pulldown machine", "cable pulldown station"], puxadaart: ["plate loaded lat pulldown machine", "iso lateral pulldown machine"],
    graviton: ["assisted pull-up machine", "assisted dip machine"], crossover: ["cable crossover machine", "cable machine with pulleys"],
    poliabaixa: ["seated cable row station", "low pulley row"], smith: ["smith machine"], rack: ["power rack", "squat rack"],
    bancoreto: ["flat weight bench"], bancoincl: ["incline weight bench"], bancodecl: ["decline weight bench"], scott: ["preacher curl bench"],
    romano: ["roman chair back extension bench", "hyperextension bench"], abdmaq: ["ab crunch machine"],
    paralelas: ["power tower with dip bars", "captain's chair dip station"], barrafixa: ["pull-up bar"],
    barra: ["olympic barbell", "barbell with weight plates"], barraez: ["EZ curl bar"], barrahex: ["hexagonal trap bar"],
    halteres: ["dumbbells", "dumbbell rack"], kettlebell: ["kettlebells"], anilhas: ["weight plates"], landmine: ["landmine attachment"],
    esteira: ["treadmill", "running machine"], bike: ["stationary exercise bike", "spin bike"], eliptico: ["elliptical cross trainer", "elliptical machine"],
    remo: ["indoor rowing machine", "rowing ergometer"], escada: ["stair climber machine", "stairmaster"], airbike: ["air bike with a fan", "assault bike"],
    trx: ["TRX suspension trainer straps"], bolasuica: ["swiss exercise ball", "stability ball"], bosu: ["bosu balance trainer"],
    caixa: ["plyometric jump box"], cordanaval: ["battle ropes"], treno: ["weight sled", "prowler sled"], slamball: ["slam ball"],
    medicine: ["medicine ball"], roda: ["ab wheel"], elastico: ["resistance bands"], cordapular: ["jump rope"], colchonete: ["exercise mats"],
    roscamaq: ["biceps curl machine", "machine preacher curl"], tricepsmaq: ["triceps extension machine"],
    abdadut: ["hip adduction and abduction combo machine"], rotacaotronco: ["rotary torso machine"], elevlatmaq: ["lateral raise machine"],
    mergulhomaq: ["seated dip machine"], lombarmaq: ["seated back extension machine"], ghd: ["glute ham developer", "GHD bench"],
    functional: ["functional trainer", "dual adjustable pulley machine"], multiestacao: ["multi-station cable gym", "jungle gym cable machine"],
    bancoreg: ["adjustable weight bench", "FID bench"], remadat: ["T-bar row machine"], step: ["aerobic step platform"],
    saco: ["punching bag", "heavy bag"], paralelaslivres: ["dip station", "parallel dip bars"], pullovermaq: ["pullover machine"]
  };
  /* grupos de máquinas parecidas (o CLIP confunde entre elas) */
  const GRUPO = { leg45: "legpress", leghor: "legpress", legvert: "legpress", hack: "agachmaq", pendulo: "agachmaq",
    flexsent: "flexora", mesaflex: "flexora", flexpe: "flexora", adutora: "aduabd", abdutora: "aduabd", pantsent: "pant", pantpe: "pant",
    supmaq: "supino", supincmaq: "supino", pulldown: "puxada", puxadaart: "puxada", remadamaq: "remada", remadaart: "remada", poliabaixa: "remada",
    bancoreto: "banco", bancoincl: "banco", bancodecl: "banco", barra: "barras", barraez: "barras", barrahex: "barras", medicine: "bolas", slamball: "bolas",
    /* bancoreg fica fora de "banco": no grupo, somava 4 bancos e passava o leg press na foto de teste 01 */
    abdadut: "aduabd", scott: "rosca", roscamaq: "rosca", crossover: "polias", functional: "polias" };
  /* separados por equipamento: cada aparelho só confere os nomes dos exercícios dele */
  const porEquip = {}; ((window.POTE_EX && window.POTE_EX.lista) || []).forEach((e, i) => (porEquip[e.equip] ||= []).push([i, e]));
  const exsDe = m => [...new Set(m.map(([eq]) => eq))].flatMap(q => (porEquip[q] || []).filter(([, e]) => m.some(([eq, re]) => eq === q && (!re || re.test(e.nome))))).sort((a, b) => a[0] - b[0]).map(([, e]) => e.id);
  const lista = C.map(([id, nome, prompt, kw, musculos, m]) => ({
    id, nome, prompt, kw, musculos, en: EN[id] || [], grupo: GRUPO[id] || id,
    exercicios: exsDe(m)
  }));
  const porId = {}; lista.forEach(x => { porId[x.id] = x; });
  window.POTE_EQ = { lista, porId };
})();
