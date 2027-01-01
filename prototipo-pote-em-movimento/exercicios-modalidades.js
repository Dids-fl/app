/* =========================================================
   Pote · mais exercícios de pilates, mobilidade, cardio, caneleira, máquinas e cross training (pt-BR)
   Carregado depois de exercicios-variacoes.js, de quem usa as ferramentas (window.POTE_EX.ferramentas).
   serie(): exercícios novos que dividem a posição inicial. montagem() e modos(): variações de um movimento.
   Só as variações guardam `variacao`; o app não as recomenda sozinho. Textos do Pote.
   Falta a revisão de um profissional de educação física.
   ========================================================= */
(function () {
  "use strict";
  const B = window.POTE_EX; if (!B || !B.ferramentas) return;
  const { linhas, poe, montagem, REG } = B.ferramentas;
  const comPonto = t => /\.$/.test(t) ? t : t + ".";
  /* linha: nome | nível 0-2 | como fazer | em inglês | cuidado (se for outro) | posição (se for outra) | perigo | registro (se for outro) | grupo (se for outro) */
  const serie = (prefixo, d, txt) => linhas(txt).forEach(([nome, nv, faz, en, cuida, pos, per, rg, g]) =>
    poe({ nome: prefixo + nome, g: g || d.g, sec: d.sec || "", eq: d.eq, tipo: d.tipo, niv: +nv, reg: REG[rg || d.reg] || rg || d.reg, en, per, passos: [pos || d.pos, comPonto(faz), cuida || d.cuida] }));
  /* linha: movimento | grupo | secundários | equipamento | nível | registro | posição | cuidado | em inglês | códigos; modo: código | nome | como fazer | em inglês | nível a mais | registro */
  const modos = (tipo, txt, tab, junta = " ") => {
    const M = Object.fromEntries(linhas(tab).map(([k, ...c]) => [k, c]));
    linhas(txt).forEach(([mov, g, sec, eq, nv, rg, pos, cuida, en, cods]) => (cods === "*" ? Object.keys(M) : cods.split(" ")).forEach(k => {
      const c = M[k]; if (!c) { console.error("exercicios-modalidades.js: modo", mov, k); return; }
      const [nome, faz, enP, mais, reg] = c;
      poe({ nome: mov + junta + nome, g, sec, eq, tipo, niv: Math.min(2, +nv + +mais), reg: REG[reg || rg] || rg, de: mov, en: `${en} ${enP}`, passos: [pos, faz, cuida] });
    }));
  };

  /* ---------- PILATES ---------- */
  /* pés na barra: a mesma posição do pé em três aparelhos */
  montagem(`
Pés com Calcanhares Paralelos|qu|gl,po|P|0|r|Apoie os calcanhares na largura do quadril, estique as pernas e volte.|A lombar não descola nem arqueia.|parallel heels footwork|rf wc cd
Pés com Pontas Paralelas|qu|pa,gl|P|0|r|Apoie a ponta dos pés, com os calcanhares altos. Estique as pernas e volte.|Os calcanhares não descem.|parallel toes footwork|rf wc cd
Pés em V|qu|ad,gl|P|0|r|Junte os calcanhares e abra as pontas. Estique as pernas e volte.|Os joelhos seguem a direção dos pés.|pilates v footwork|rf wc cd
Pés em Pássaro no Poleiro|qu|pa|P|0|r|Abrace a barra com a ponta e o calcanhar dos pés. Estique as pernas e volte.|Mantenha o arco do pé ativo.|bird on a perch arches footwork|rf wc cd
Pés Abertos nos Calcanhares|gl|ad,qu|P|0|r|Abra os pés além do quadril, nos calcanhares. Estique as pernas e volte.|Os joelhos não entram para dentro.|wide second position heels footwork|rf wc cd
Pés Abertos nas Pontas|ad|qu,pa|P|1|r|Abra os pés além do quadril, nas pontas. Estique as pernas e volte.|Os joelhos não entram para dentro.|wide second position toes footwork|rf wc cd
Pés com uma Perna no Calcanhar|qu|gl,cr|P|1|r|Apoie um calcanhar e deixe a outra perna no ar. Estique e volte. Troque.|O quadril fica alinhado.|single leg heel footwork|rf wc cd
Pés com uma Perna na Ponta|qu|pa,cr|P|1|r|Apoie a ponta de um pé e deixe a outra perna no ar. Estique e volte. Troque.|O quadril fica alinhado.|single leg toe footwork|rf wc cd
Subir e Descer os Calcanhares|pa|qu|P|0|r|Com as pernas esticadas e a ponta dos pés apoiada, desça e suba os calcanhares.|Os joelhos não travam.|calf raises lower lift footwork|rf cd
Corrida dos Calcanhares|pa|qu|P|0|t|Com a ponta dos pés apoiada, dobre um joelho e desça o outro calcanhar. Alterne.|O quadril não balança.|running prances footwork|cd
Meia Ponta Sustentada|pa|qu|P|1|t|Estique as pernas na ponta dos pés e segure no ponto mais alto.|Continue respirando.|releve hold footwork|rf cd
Pulso Curto com Joelhos Dobrados|qu|gl|P|1|r|Dobre os joelhos até a metade e faça empurrões curtos.|O movimento é pequeno e sem tranco.|small pulses footwork|rf wc cd
`, `
rf|no Reformer|rf|Deite no carrinho, com os ombros nos apoios e os pés na barra.|reformer|0||
wc|na Cadeira de Pilates|wc|Sente na cadeira com as costas retas e os pés no pedal.|wunda chair|1||
cd|no Cadillac|cd|Deite de costas no Cadillac, com os pés na barra presa pela corrente.|cadillac tower|0||
`);
  montagem(`
Pernas Descendo e Subindo|cr|ad,po|P|0|r|Com as pernas juntas e esticadas, desça até a lombar querer arquear e suba.|Desça só até onde a lombar fica parada.|legs lower and lift|rf cd el tz
Pernas em Tesoura|cr|po|P|1|r|Com as pernas esticadas, uma desce enquanto a outra sobe. Alterne.|O quadril fica imóvel.|leg scissors|rf cd el tz
Pernas em Bicicleta|cr|qu,po|P|1|r|Dobre e estique uma perna de cada vez, como se pedalasse no ar.|O quadril fica imóvel.|leg bicycle|rf el tz
Pernas Dobrando em Paralelo|po|cr,gl|P|0|r|Com os joelhos juntos, dobre as pernas até o peito e estique em diagonal.|O quadril não sai do apoio.|parallel leg press|rf cd el
Pernas Abrindo no Alto|ad|ab,cr|P|0|r|Com as pernas para o teto, abra até sentir alongar e feche com força.|Abra só até onde não dói.|leg openings adductor|cd el tz
Círculos com uma Perna Presa|cr|ad,po|P|0|r|Com uma perna presa e a outra no apoio, faça círculos. Troque o lado.|O quadril não acompanha o círculo.|single leg circles strap|rf cd
Perna Cruzando o Corpo|gl|ab,cr|P|0|r|Com uma perna presa, cruze por cima do corpo e abra para o lado. Troque.|Os dois ombros ficam no apoio.|single leg cross body stretch strap|rf cd el
Pernas em Diamante|ad|gl,cr|P|0|r|Junte os calcanhares com os joelhos abertos. Estique as pernas e volte.|Os calcanhares não se separam.|diamond leg press|rf cd el
Ponte com Pernas nas Alças|po|gl,lo|P|2|r|Com as pernas esticadas, suba o quadril aos poucos e desça vértebra por vértebra.|O peso fica nos ombros, não no pescoço.|short spine bridge straps|rf cd
`, `
rf|no Reformer|rf|Deite no carrinho e ponha os pés nas alças, com as pernas para o alto.|reformer feet in straps|0||
cd|nas Molas do Cadillac|cd|Deite no Cadillac e ponha os pés nas alças das molas de perna.|cadillac leg springs|0||
el|com Elástico|el|Deite de costas, passe o elástico nos pés e segure as pontas ao lado do corpo.|resistance band|0||
tz|com Caneleira no Solo|tz|Deite de costas, com uma caneleira leve em cada tornozelo.|ankle weights mat|0||
`);
  /* braços: de frente, de costas e de lado para as molas */
  const frente = [["srf", "Sentado no Reformer", "rf", "Sente no carrinho de frente para as molas, com uma alça em cada mão.", "seated reformer", 0], ["jrf", "Ajoelhado no Reformer", "rf", "Ajoelhe no carrinho de frente para as molas, com uma alça em cada mão.", "kneeling reformer", 1], ["ecd", "em Pé no Cadillac", "cd", "Fique em pé de frente para o Cadillac, com uma mola em cada mão.", "standing cadillac", 0], ["scd", "Sentado no Cadillac", "cd", "Sente no Cadillac de frente para as molas de braço, com as pernas esticadas.", "seated cadillac", 0], ["pel", "em Pé com Elástico de Pilates", "el", "Prenda o elástico à frente, na altura do peito, e segure uma ponta em cada mão.", "standing band pilates", 0]];
  const costas = [["srf", "Sentado no Reformer", "rf", "Sente no carrinho de costas para as molas, com uma alça em cada mão.", "seated reformer facing away", 0], ["jrf", "Ajoelhado no Reformer", "rf", "Ajoelhe no carrinho de costas para as molas, com uma alça em cada mão.", "kneeling reformer facing away", 1], ["ecd", "em Pé no Cadillac", "cd", "Fique em pé de costas para o Cadillac, com uma mola em cada mão.", "standing cadillac facing away", 0], ["pel", "em Pé com Elástico de Pilates", "el", "Prenda o elástico atrás, na altura do peito, e segure uma ponta em cada mão.", "standing band pilates facing away", 0]];
  const lado = [["srf", "Sentado de Lado no Reformer", "rf", "Sente de lado no carrinho, com a alça na mão de fora.", "side seated reformer", 0], ["jrf", "Ajoelhado de Lado no Reformer", "rf", "Ajoelhe de lado no carrinho, com a alça na mão de fora.", "side kneeling reformer", 1], ["ecd", "em Pé de Lado no Cadillac", "cd", "Fique em pé de lado para o Cadillac, com a mola na mão de fora.", "side standing cadillac", 0]];
  const tabDe = l => l.map(([k, n, eq, pos, en, m]) => [k, n, eq, pos, en, m, "", ""].join("|")).join("\n");
  montagem(`
Rosca|bi|cr|P|0|r|Dobre os cotovelos levando as mãos aos ombros e estique devagar.|Os cotovelos ficam altos e parados.|pilates bicep curls|srf jrf ecd scd
Remada Alta|co|bi,om|P|0|r|Puxe com os cotovelos altos até a linha dos ombros e volte devagar.|Os ombros ficam longe das orelhas.|high row pilates springs|srf jrf ecd scd pel
Remada Fechada|co|bi|P|0|r|Puxe com os cotovelos rentes ao corpo até a cintura e volte devagar.|O tronco não vai para trás.|low row pilates springs|srf jrf ecd scd pel
Expansão do Peito|co|om,tc|P|0|r|Com os braços esticados, puxe para trás, olhe para os dois lados e volte.|As costelas não abrem.|chest expansion|ecd scd pel
Braços em T|om|co,tr|P|1|r|Com os braços esticados à frente, abra para os lados e volte.|Não suba os ombros.|reverse fly t arms|srf jrf ecd scd pel
Braços em Y|om|tr,cr|P|1|r|Com os braços esticados, suba em diagonal até ao lado das orelhas e desça.|A lombar não arqueia.|y raise pilates|srf jrf ecd scd pel
Rotação dos Ombros|om|tr|P|1|r|Com os cotovelos dobrados na altura dos ombros, gire as mãos para o teto e volte.|Use pouca carga.|external rotation 90 90 pilates|srf jrf ecd scd pel
`, tabDe(frente));
  montagem(`
Abraço|pe|om,cr|P|0|r|Com os braços abertos, feche à frente como se abraçasse uma árvore e abra.|Os cotovelos ficam um pouco dobrados.|hug a tree|srf ecd pel
Saudação|om|tc,cr|P|1|r|Junte os dedos na testa, estique os braços em diagonal para cima e volte.|O tronco não vai para trás.|salute|srf jrf ecd pel
Socos Alternados|pe|tc,cr|P|0|r|Estique um braço à frente enquanto o outro dobra. Alterne sem parar.|O tronco não gira.|alternating punches pilates|srf jrf ecd pel
Círculos à Frente|om|pe,cr|P|1|r|Suba os braços à frente, abra para os lados e volte ao começo. Inverta.|O círculo cabe no que você enxerga.|arm circles pilates|srf jrf ecd pel
Oferecer a Bandeja|om|pe,bi|P|0|r|Com as palmas para cima, estique os braços à frente, abra para os lados e volte.|Os cotovelos começam colados no corpo.|serve a tray offering|srf jrf ecd pel
Empurrar à Frente|pe|tc,om|P|0|r|Com os cotovelos dobrados, empurre as mãos à frente e volte devagar.|Os ombros ficam baixos.|chest press pilates|srf jrf ecd pel
`, tabDe(costas));
  montagem(`
Rotação para Fora|om||P|0|r|Com o cotovelo colado no corpo, leve a mão para fora e volte. Troque o lado.|O punho fica reto.|external rotation pilates|srf jrf ecd
Sacar a Espada|om|cr,co|P|1|r|Puxe a mão do quadril oposto até o alto, em diagonal, e volte. Troque o lado.|Olhe para a mão.|draw a sword|srf jrf ecd
Giro do Tronco|cr|co|P|1|r|Com as duas mãos na alça, gire o tronco para longe da mola e volte. Troque o lado.|O quadril fica de frente.|side twist pilates springs|srf jrf ecd
Braço por Cima|cr|co,om|P|1|r|Leve o braço por cima da cabeça inclinando o tronco e volte. Troque o lado.|O quadril não escorrega.|side arm overhead bend pilates|srf jrf ecd
`, tabDe(lado));
  serie("Salto no Reformer: ", { g: "qu", sec: "pa,gl", eq: "rf", tipo: "P", reg: "r", pos: "Prenda a prancha de salto e deite no carrinho, com os pés nela.", cuida: "Volte macio, passando pela ponta e pelo calcanhar." }, `
Pés em V|0|Salte com os calcanhares juntos e as pontas abertas|jumpboard v position jumps
Pés Abertos|0|Salte com os pés além do quadril e os joelhos para fora|jumpboard wide jumps
Alternando os Pés|1|Salte com um pé e receba com o outro, como em uma corrida|jumpboard alternating leaps
Abrindo e Fechando|1|Salte, abra as pernas no ar e junte antes de voltar|jumpboard jacks
Tesoura no Ar|1|Salte e troque uma perna à frente da outra no ar|jumpboard scissor jumps
Batendo os Calcanhares|2|Salte e bata os calcanhares um no outro antes de voltar|jumpboard beats
Joelhos ao Peito|2|Salte e leve os joelhos ao peito antes de voltar|jumpboard tuck jumps
De Lado com uma Perna|1|Deite de lado, salte com a perna de cima e volte. Troque|jumpboard side lying single leg
Com os Braços nas Alças|1|Salte puxando as alças para o lado do quadril e volte junto|jumpboard with arm straps
Ritmo Dois Curtos e Um Longo|1|Faça dois saltos curtos e um longo, sem perder o ritmo|jumpboard interval rhythm
Cem com Salto|2|Cabeça alta, braços batendo ao lado do corpo e saltos no mesmo ritmo|jumpboard hundred
`);
  serie("", { g: "cr", sec: "om", eq: "rf", tipo: "P", reg: "r", pos: "Ponha as mãos na barra e os pés no apoio dos ombros, em prancha.", cuida: "Escolha uma mola que segure o carrinho." }, `
Prancha com uma Perna no Alto no Reformer|2|Tire um pé do apoio e leve o carrinho para trás e para a frente. Troque|reformer long stretch single leg
Prancha com Pike no Reformer|2|Suba o quadril puxando o carrinho e volte à prancha|reformer pike long stretch
Prancha com Torção no Reformer|2|Gire o quadril para um lado, leve o carrinho para trás e volte. Troque|reformer twisted long stretch
Prancha com Flexão no Reformer|2|Com o carrinho parado, faça uma flexão e depois leve o carrinho para trás|reformer push up long stretch||||r|pe
Prancha Lateral no Reformer|2|Fique de lado, com uma mão no apoio dos pés, e abra o carrinho. Troque|reformer side plank star prep
Escalador no Reformer|1|Leve um joelho ao peito de cada vez, sem mexer o carrinho|reformer mountain climber
Afundo com Remada no Reformer|1|Com um pé no carrinho, desça em afundo e puxe as alças. Troque|reformer lunge row||Um pé fica firme no chão, ao lado do carrinho.||r|gl
Afundo com Rosca no Reformer|1|Com um pé no carrinho, segure o afundo e dobre os cotovelos. Troque|reformer lunge bicep curl||Fique com um pé no chão e o outro no carrinho, de frente para as molas.||r|gl
Espacate de Lado com Agachamento no Reformer|2|Abra o carrinho, agache no meio, suba e feche|reformer side split squat||Fique em pé, com um pé na plataforma e outro na borda do carrinho.||r|ad
Empurrar o Carrinho em Pé no Reformer|0|Com um pé no chão, empurre o carrinho para trás com o outro. Troque|reformer scooter standing||Fique em pé ao lado, com as mãos na barra e um pé no apoio dos ombros.||r|gl
Quatro Apoios com Extensão no Reformer|1|Empurre o carrinho com uma perna para trás e volte. Troque|reformer quadruped leg press back||Fique de joelhos no carrinho, com as mãos na barra e um pé no apoio.||r|gl
Empurrar para Trás de Joelhos no Reformer|1|Com os braços esticados, leve o quadril para trás e volte sem mexer a coluna|reformer kneeling abdominals facing back||Fique de quatro apoios no carrinho, com as mãos na estrutura.
Braços de Bruços na Caixa do Reformer|1|Puxe as alças até o quadril, subindo o peito, e volte|reformer long box pulling straps t||Deite de bruços na caixa longa, com uma alça em cada mão.||r|co
Tríceps de Bruços na Caixa do Reformer|1|Com os braços ao lado do corpo, estique os cotovelos e volte|reformer long box triceps||Deite de bruços na caixa longa, com as mãos nas alças perto do quadril.||r|tc
Peito de Costas na Caixa do Reformer|1|Com as costas na caixa, abra os braços e feche acima do peito|reformer long box chest fly||Deite de costas na caixa longa, com uma alça em cada mão.||r|pe
Pernas de Bruços na Caixa do Reformer|1|Dobre os joelhos trazendo os calcanhares ao glúteo e estique|reformer long box hamstring curl||Deite de bruços na caixa longa, com os pés nas alças.||r|po
Teaser com Braços nas Alças no Reformer|2|Suba pernas e tronco em V, puxando as alças, e desça devagar|reformer teaser with straps||Deite de costas na caixa longa, com uma alça em cada mão.
Rolar para Trás no Reformer|1|Arredonde a lombar, incline para trás e volte puxando a barriga|reformer half roll back||Sente no carrinho de frente para as molas, com as mãos nas alças.
Rolar para Trás com Giro no Reformer|1|Incline para trás, gire o tronco abrindo um braço e volte. Alterne|reformer roll back twist||Sente no carrinho, com os pés no apoio e as mãos nas alças.
Agachamento de Costas para a Barra no Reformer|1|Dobre os joelhos levando o carrinho e estique devagar|reformer standing squat platform||Fique em pé, com um pé na plataforma e o outro na almofada dos ombros.||r|qu
`);
  serie("", { g: "cr", sec: "", eq: "cd", tipo: "P", reg: "r", pos: "Deite no Cadillac e segure a barra móvel com os braços esticados.", cuida: "Segure a barra o tempo todo, porque a mola puxa." }, `
Enrolar com Barra Móvel no Cadillac|1|Suba enrolando a coluna e empurre a barra à frente. Volte devagar|cadillac push through bar roll up
Sentar e Empurrar a Barra no Cadillac|0|Empurre a barra à frente, arredonde a coluna e volte crescendo|cadillac seated push through||Sente com os pés nas colunas e as mãos na barra móvel.
Descida de Escápulas no Cadillac|0|Com os braços esticados, desça e solte os ombros|cadillac scapula depression bar||Sente embaixo da barra alta e segure com as mãos afastadas.||r|co
Puxada na Barra com Molas no Cadillac|1|Puxe a barra até o peito e volte com controle|cadillac lat pull roll bar||Sente de frente para a barra de molas, com os braços no alto.||r|co
Rolar com Barra de Molas e Rosca no Cadillac|1|Desça enrolando a coluna, dobre os cotovelos e suba|cadillac roll down bicep curl||Sente de frente para a barra de molas, com as palmas para cima.
Oblíquos com Barra de Molas no Cadillac|1|Desça enrolando a coluna virado para um lado e suba. Alterne|cadillac roll down oblique||Sente de frente para a barra de molas e gire um pouco o tronco.
Afundo com Molas no Cadillac|1|Desça em afundo enquanto os braços empurram as molas e suba. Troque|cadillac standing lunge arm springs||Fique em pé de costas para o Cadillac, com uma mola em cada mão.||r|gl
Perna em Pé na Mola do Cadillac|1|Leve a perna para trás e volte sem mexer o tronco. Troque|cadillac standing leg spring extension||Fique em pé, com a mola no tornozelo e a mão na coluna.||r|gl
Perna de Lado em Pé na Mola do Cadillac|1|Abra a perna para o lado e volte devagar. Troque|cadillac standing leg spring abduction||Fique em pé de lado, com a mola no tornozelo de fora.||r|ab
Nado nas Molas do Cadillac|2|De bruços, suba e desça as pernas alternando, com os pés nas alças|cadillac swimming leg springs||Deite de bruços, com um pé em cada alça das molas.||r|po
Subir na Barra com Pés Presos no Cadillac|2|Suba o quadril até o corpo ficar reto e desça devagar|cadillac half hanging lift||Ponha os tornozelos nas alças altas e segure a barra.|Pendurado, com risco de queda.
`);
  serie("", { g: "cr", sec: "", eq: "wc", tipo: "P", reg: "r", pos: "Fique em pé de frente para a cadeira, com as mãos no pedal.", cuida: "Controle a subida do pedal, sem soltar de uma vez." }, `
Pedal com uma Mão na Cadeira de Pilates|1|Empurre o pedal com uma mão, com o tronco parado. Troque|wunda chair single arm pump
Flexão de Joelhos na Cadeira de Pilates|1|De joelhos, empurre o pedal dobrando os cotovelos e volte|wunda chair kneeling push up||Ajoelhe de frente para a cadeira, com as mãos no pedal.||r|pe
Prancha Lateral na Cadeira de Pilates|2|De lado, segure o pedal embaixo e suba o quadril. Troque|wunda chair side plank||Apoie uma mão no pedal e estique as pernas para o lado.
Abdominal Sentado na Cadeira de Pilates|1|Incline para trás, com as mãos no pedal de trás, e volte|wunda chair seated teaser prep||Sente na cadeira de costas para o pedal.
Cisne com uma Mão na Cadeira de Pilates|2|De bruços, desça o pedal com uma mão e suba o peito. Troque|wunda chair single arm swan||Deite de bruços no assento, com as mãos no pedal.||r|lo
Extensão de Perna Deitado na Cadeira de Pilates|0|Empurre o pedal com os calcanhares e volte devagar|wunda chair supine leg press||Deite no chão, com os calcanhares no pedal e os joelhos dobrados.||r|po
Ponte com Pés no Pedal da Cadeira de Pilates|1|Desça o pedal, suba o quadril e segure. Volte devagar|wunda chair bridge||Deite no chão, com a ponta dos pés no pedal.||r|gl
Subida com Joelho Alto na Cadeira de Pilates|2|Suba no assento e leve o outro joelho ao alto. Desça devagar. Troque|wunda chair step up knee lift||Fique com um pé no assento e outro no pedal, segurando as alças.||r|qu
Agachamento de Lado no Pedal da Cadeira de Pilates|1|Empurre o pedal com um pé enquanto a outra perna agacha. Troque|wunda chair side leg pump||Fique em pé de lado para a cadeira, com um pé no pedal.||r|ab
`);
  serie("", { g: "cr", sec: "", eq: "br", tipo: "P", reg: "r", pos: "Sente no Barrel com os pés presos na escada.", cuida: "Mantenha a coluna longa em toda a curva." }, `
Rolar para Trás com Giro no Barrel|1|Incline para trás sobre a curva, gire o tronco e volte. Alterne|ladder barrel round back twist
Perna Descendo e Subindo no Barrel|1|Com as costas na curva, desça e suba as pernas juntas|spine corrector leg lower lift||Deite com o quadril na curva do Barrel pequeno e segure as alças.
Abertura de Pernas no Barrel|0|Com as pernas para o teto, abra e feche devagar|spine corrector leg openings||Deite com o quadril na curva do Barrel pequeno.||r|ad
Perna de Lado no Barrel|0|Deitado de lado na curva, suba e desça a perna de cima. Troque|spine corrector side leg lift||Deite de lado, com o quadril apoiado na curva.||r|ab
Alongar o Flexor no Barrel|0|Incline o tronco para trás com uma perna esticada e respire. Troque|ladder barrel hip flexor stretch||Fique em pé de costas para o Barrel, com um pé na escada.||t|qu
Salto de Cisne no Barrel|2|De bruços, balance para a frente e para trás com o peito alto|ladder barrel swan dive||Deite de bruços sobre a curva, com os pés na escada.||r|lo
`);
  /* solo com acessórios */
  const SOLO = `
ca|com Caneleira|tz|Ponha uma caneleira leve em cada tornozelo e deite de costas.|ankle weights|1||
bt|com Bola Pequena entre os Tornozelos|bp|Deite de costas e aperte a bola pequena entre os tornozelos.|small ball between ankles|0||
bj|com Bola Pequena entre os Joelhos|bp|Deite de costas e aperte a bola pequena entre os joelhos.|small ball between knees|0||
bl|com Bola Pequena nas Costas|bp|Sente e encaixe a bola pequena na curva da lombar, para apoiar.|small ball behind back|0||
bq|com Bola Pequena embaixo do Quadril|bp|Deite com a bola pequena embaixo do quadril, na parte de trás.|small ball under pelvis|0||
at|com Anel entre os Tornozelos|aq|Deite de costas e ponha o anel entre os tornozelos.|magic circle between ankles|1||
an|com Anel nas Mãos|aq|Deite de costas e segure o anel com as duas mãos, acima do peito.|magic circle in hands|0||
el|com Elástico nos Pés|el|Deite de costas, passe o elástico nos pés e segure as pontas.|resistance band around feet|0||
hl|com Halteres Leves|ha|Deite de costas com um halter leve em cada mão, acima do peito.|light dumbbells|1||
bs|com Bola Suíça nas Mãos|bs|Deite de costas e segure a bola suíça com os braços esticados.|stability ball in hands|1||
ro|sobre o Rolo|rl|Deite com as costas e a cabeça ao longo do rolo.|foam roller lengthwise|1||
mb|com Miniband nas Coxas|el|Deite de costas com a miniband logo acima dos joelhos.|miniband thighs|0||
`;
  montagem(`
O Cem|cr||P|0|r|Suba a cabeça e bata os braços ao lado do corpo por 100 tempos.|O pescoço fica longo.|pilates hundred|bt bj bq at ca ro mb
Enrolar|cr||P|1|r|Suba enrolando a coluna até sentar e desça vértebra por vértebra.|Não pegue impulso com os braços.|pilates roll up|bj hl bs
Meio Enrolar|cr||P|0|r|Incline para trás até a metade, arredondando a lombar, e volte.|A barriga puxa para dentro.|half roll back|bl
Alongamento de uma Perna|cr||P|0|r|Leve um joelho ao peito, estique o outro e troque.|O quadril não balança.|single leg stretch|ca bq an ro hl
Alongamento de Duas Pernas|cr||P|1|r|Estique braços e pernas para longe, faça um círculo com os braços e abrace.|A lombar fica no apoio.|double leg stretch|bt at hl ca an
Criss-Cross|cr||P|1|r|Leve um ombro em direção ao joelho oposto e troque.|Os cotovelos ficam abertos.|criss cross|bq bl ca
Descida de Pernas|cr||P|1|r|Desça as pernas esticadas até a lombar querer sair do apoio e suba.|Desça pouco no começo.|lower lift|bt bq at ca bs hl
Tesoura|cr|po|P|1|r|Com as pernas para o alto, separe uma à frente e outra atrás e troque.|O quadril fica parado.|scissors|bq ca an ro
Bicicleta|cr|qu|P|1|r|Com as pernas para o alto, pedale em círculos grandes.|O quadril fica parado.|bicycle legs|bq ca ro
Toque dos Pés|cr||P|0|r|Com os joelhos dobrados no ar, desça um pé até tocar o chão e troque.|A lombar não muda de lugar.|toe taps|bj bq ro hl mb an
Círculos com as Pernas|cr|ad|P|1|r|Com as pernas para o alto, faça círculos pequenos para os dois lados.|Aumente o círculo só se a lombar não sair do lugar.|leg circles|bq ca bt at
Abrir e Fechar as Pernas|ad|cr|P|0|r|Com as pernas para o teto, abra e feche devagar.|Não deixe a perna cair.|leg openings|bq ca ro
Descolamento de Cabeça|cr||P|0|r|Suba a cabeça e os ombros olhando para os joelhos e desça.|O queixo não encosta no peito.|chest lift|bj hl bl
Descolamento com Rotação|cr||P|0|r|Suba os ombros, gire para um lado, volte ao centro e desça. Alterne.|O quadril não gira junto.|chest lift with rotation|bj bl hl an
Teaser|cr|qu|P|2|r|Suba pernas e tronco em V, segure e desça enrolando.|Dobre os joelhos se a lombar puxar.|teaser|bj bt ca hl
Ponte|gl|po|P|0|r|Suba o quadril vértebra por vértebra e desça do mesmo jeito.|O peso fica nos pés, não no pescoço.|pilates shoulder bridge|bj hl an ro mb
Ponte Pulsando no Alto|gl|po,ad|P|0|r|Suba o quadril e faça pulsos curtos no alto.|O quadril não desce entre os pulsos.|bridge pulses|bj mb an
Inseto Morto|cr||P|0|r|Desça um braço e a perna oposta, volte e troque.|A lombar não arqueia.|dead bug pilates|hl ca ro
Saca-Rolhas|cr||P|2|r|Com as pernas juntas para o alto, desenhe um círculo grande e inverta.|Os ombros ficam no chão.|corkscrew|bq bt ca
Braços em Círculo Deitado|om|cr|P|0|r|Leve os braços para trás, abra para os lados e volte ao começo.|As costelas não abrem.|supine arm circles|hl ro
Braços Abrindo Deitado|pe|cr|P|0|r|Abra os braços para os lados com os cotovelos macios e feche.|Os braços não caem no chão.|supine arm openings|hl ro
`, SOLO);
  const LADOS = `
ca|com Caneleira|tz|Deite de lado com uma caneleira leve em cada tornozelo.|side lying ankle weights|1||
mb|com Miniband|el|Deite de lado com a miniband logo acima dos joelhos.|side lying miniband|1||
bp|com Bola Pequena na Cintura|bp|Deite de lado com a bola pequena embaixo da cintura.|side lying small ball under waist|1||
aj|Ajoelhado|pc|Ajoelhe e apoie uma mão no chão, com a outra perna esticada para o lado.|kneeling side|1||
an|com Antebraço Apoiado|pc|Deite de lado, apoiado no antebraço, com o peito alto.|side lying forearm|1||
bs|sobre a Bola Suíça|bs|Fique de lado sobre a bola suíça, com um joelho e uma mão no chão.|side over stability ball|1||
em|em Pé com Apoio|ca|Fique em pé de lado para uma cadeira, com uma mão nela.|standing support|0||
`;
  montagem(`
Perna Subindo e Descendo de Lado|ab|gl|P|0|r|Suba a perna de cima até onde o quadril não se mexe e desça. Troque.|A cintura fica longa.|side leg lift up down|ca mb bp aj an bs em
Perna para a Frente e para Trás|ab|gl,cr|P|0|r|Leve a perna à frente com dois toques e depois para trás. Troque.|O tronco não balança.|side kick front back|ca mb bp bs em
Círculos com a Perna de Lado|ab|gl|P|0|r|Desenhe círculos pequenos com a perna esticada e inverta. Troque.|O movimento sai do quadril.|side leg circles|ca bp aj an bs em
Bicicleta com a Perna de Lado|ab|cr,qu|P|1|r|Pedale com a perna de cima, bem grande, e inverta. Troque.|O quadril fica empilhado.|side bicycle|ca bp aj an bs em
Joelho à Frente e Chute de Lado|ab|qu,cr|P|1|r|Traga o joelho ao peito e estique a perna para o lado. Troque.|O pé não cai no fim.|side develope passe|ca mb bp aj an bs em
Concha|ab|gl|P|0|r|Com os joelhos dobrados e os pés juntos, abra o joelho de cima e feche. Troque.|O quadril não rola para trás.|clam|ca bp an
Concha com os Pés no Alto|ab|gl|P|1|r|Tire os pés do chão, abra o joelho de cima e feche. Troque.|O quadril não rola para trás.|clam feet lifted|ca mb bp an
Concha ao Contrário|ab|gl|P|0|r|Com os joelhos juntos, suba só o pé de cima e desça. Troque.|Os joelhos não se separam.|reverse clam|ca mb bp an
Perna de Baixo Subindo|ad||P|0|r|Cruze a perna de cima à frente e suba a de baixo. Troque.|A perna fica esticada.|inner thigh lift|ca bp an
Duas Pernas Subindo de Lado|cr|ab,ad|P|1|r|Com as pernas juntas, suba as duas do chão e desça. Troque.|O tronco não rola.|side double leg lift|ca bp an
Pulsos com a Perna no Alto|ab|gl|P|0|r|Suba a perna de cima e faça pulsos curtos no alto. Troque.|A ponta do pé olha para a frente.|side leg pulses|ca mb bp aj an bs em
Batidas com os Calcanhares de Lado|ad|gl|P|1|r|Com as duas pernas no ar, bata os calcanhares. Troque o lado.|O quadril fica parado.|side heel beats|ca bp
`, LADOS);
  const BRUCOS = `
ca|com Caneleira|tz|Deite de bruços com uma caneleira leve em cada tornozelo.|prone ankle weights|1||
bb|com Bola Pequena embaixo da Barriga|bp|Deite de bruços com a bola pequena embaixo da barriga.|prone small ball under belly|0||
bt|com Bola Pequena entre os Tornozelos|bp|Deite de bruços e aperte a bola pequena entre os tornozelos.|prone small ball ankles|0||
hl|com Halteres Leves|ha|Deite de bruços com um halter leve em cada mão.|prone light dumbbells|1||
bs|sobre a Bola Suíça|bs|Deite com a barriga na bola suíça e os pés na parede.|prone stability ball|1||
an|com Anel embaixo das Mãos|aq|Deite de bruços com as mãos em cima do anel, à frente.|prone magic circle|1||
`;
  montagem(`
Cisne|lo|gl,co|P|0|r|Suba o peito crescendo para a frente e desça devagar.|O pescoço acompanha a coluna.|swan|bt hl an ca
Nado|lo|gl,co|P|1|r|Suba um braço e a perna oposta, alternando rápido.|A barriga fica firme.|swimming|bb hl bs ca
Dardo|lo|co|P|0|r|Com os braços ao lado do corpo, suba o peito olhando para o chão e desça.|Os ombros vão para longe das orelhas.|dart|bb hl bs bt
Chute de uma Perna|po|lo,gl|P|0|r|Dobre um joelho com dois toques em direção ao glúteo e troque.|O quadril fica no apoio.|single leg kick|ca bb
Chute de Duas Pernas|po|lo,co|P|1|r|Chute os dois calcanhares três vezes e estique subindo o peito.|O quadril fica no apoio.|double leg kick|ca bb bt
Pernas Subindo de Bruços|gl|lo,po|P|0|r|Suba as duas pernas esticadas um pouco do chão e desça.|A lombar não aperta.|prone double leg lift|ca bb bt bs
Batida de Pernas de Bruços|gl|po,ad|P|0|r|Tire as pernas do chão e bata uma na outra, abrindo pouco.|O quadril fica no apoio.|prone heel beats|ca bb bs
Braços em W de Bruços|co|om,tr|P|0|r|Com os cotovelos dobrados, suba os braços e junte as escápulas.|A testa olha para o chão.|prone w arms|hl bb bs
`, BRUCOS);
  montagem(`
Coice em Quatro Apoios|gl|po,cr|P|0|r|Estique uma perna para trás até a altura do quadril e volte. Troque.|A lombar não afunda.|quadruped leg extension pilates|ca mb bp hl
Perna Aberta em Quatro Apoios|ab|gl,cr|P|0|r|Com o joelho dobrado, abra a perna para o lado e volte. Troque.|O tronco não inclina.|quadruped fire hydrant pilates|ca bp hl
Círculos em Quatro Apoios de Pilates|gl|ab,cr|P|1|r|Com uma perna esticada atrás, faça círculos pequenos. Troque.|O tronco não balança.|quadruped leg circles pilates|ca mb hl
Perdigueiro|cr|lo,gl|P|0|r|Estique um braço e a perna oposta, segure e volte. Troque.|O quadril fica alinhado.|bird dog pilates|ca bp hl mb
Pulsos para Cima em Quatro Apoios|gl|po|P|0|r|Com o joelho dobrado, empurre o pé para o teto em pulsos curtos. Troque.|O movimento sai do glúteo, não da lombar.|quadruped heel press pulses|ca mb bp hl
Joelho ao Cotovelo em Quatro Apoios|cr|gl|P|1|r|Leve o joelho ao cotovelo oposto por baixo do corpo e estique. Troque.|Empurre o chão com as mãos.|quadruped knee to elbow pilates|ca hl mb
`, `
ca|com Caneleira de Pilates|tz|Fique de quatro apoios com uma caneleira leve em cada tornozelo.|ankle weights|1||
mb|com Miniband de Pilates|el|Fique de quatro apoios com a miniband logo acima dos joelhos.|miniband|0||
bp|com Bola Pequena atrás do Joelho|bp|Fique de quatro apoios e prenda a bola pequena atrás de um joelho.|small ball behind knee|1||
hl|com Halteres Leves nas Mãos|ha|Fique de quatro apoios com as mãos em dois halteres leves.|light dumbbells|1||
`);
  serie("Pilates na Parede: ", { g: "cr", sec: "", eq: "pc", tipo: "P", reg: "r", pos: "Deite de costas, com os pés na parede e os joelhos em 90 graus.", cuida: "Os pés empurram a parede sem escorregar." }, `
Ponte Marchando|1|Suba o quadril e tire um pé de cada vez da parede|wall pilates bridge march||||r|gl
Ponte com Joelhos Abrindo|0|Suba o quadril, abra os joelhos, feche e desça|wall pilates bridge abduction||||r|gl
Abdominal com Toque na Parede|0|Suba os ombros e toque a parede com as mãos|wall pilates crunch reach
Abdominal Cruzado|0|Suba os ombros e leve uma mão ao joelho oposto. Alterne|wall pilates cross crunch
Caminhar com os Pés|0|Suba o quadril e ande com os pés parede acima e abaixo|wall pilates foot walk||||r|po
Bicicleta com um Pé na Parede|1|Com um pé na parede, estique a outra perna e traga ao peito. Troque|wall pilates single leg bicycle
Flexão com Cotovelos Fechados|0|Dobre os cotovelos rentes ao corpo e empurre|wall pilates push up||Fique em pé de frente para a parede, com as mãos nela.||r|tc
Perna para Trás em Pé|0|Leve uma perna para trás e volte sem arquear a lombar. Troque|wall pilates standing kickback||Fique em pé de frente para a parede, com os antebraços nela.||r|gl
Perna para o Lado em Pé|0|Suba a perna de fora para o lado e desça. Troque|wall pilates standing side leg||Fique em pé de lado, com uma mão na parede.||r|ab
Prancha com Pés na Parede|2|Fique em prancha com os pés na parede e segure|wall pilates plank feet on wall||Fique de quatro apoios, de costas para a parede.||t
Panturrilha com Costas na Parede|0|Dobre um pouco os joelhos e suba os calcanhares|wall pilates calf raise||Fique em pé, com as costas na parede e os joelhos macios.||r|pa
Braços Deslizando|0|Com os braços na parede, deslize até o alto e volte|wall pilates arm slides||Sente com as costas na parede e as pernas cruzadas.||r|om
Perna no Alto com Pés Alternados|0|Tire um pé da parede, estique para o teto e volte. Alterne|wall pilates alternating leg lift
`);
  serie("Barra de Balé: ", { g: "qu", sec: "gl,pa", eq: "ca", tipo: "P", reg: "r", pos: "Fique em pé com uma mão em uma barra ou cadeira firme.", cuida: "O tronco fica alto e o quadril não inclina." }, `
Plié em Primeira Posição|0|Com os calcanhares juntos, dobre os joelhos para fora e suba|barre plie first position
Plié em Segunda Posição|0|Com os pés afastados, desça com o tronco reto e suba|barre plie second position
Plié com Calcanhar Alto|1|Desça no plié, suba os calcanhares e mantenha enquanto sobe|barre plie heel raise
Plié com Pulso|1|Desça no plié e faça pulsos curtos embaixo|barre plie pulses
Relevé|0|Suba na ponta dos pés, segure e desça devagar|barre releve||||r|pa
Relevé em uma Perna|1|Suba na ponta de um pé só e desça devagar. Troque|barre single leg releve||||r|pa
Tendu|0|Arraste a ponta do pé à frente, ao lado e atrás. Troque|barre tendu||||r|ab
Dégagé|0|Arraste o pé e tire um pouco do chão, rápido. Troque|barre degage||||r|ab
Grand Battement|1|Chute a perna esticada para o alto com controle. Troque|barre grand battement||||r|po
Passé|0|Suba a ponta do pé pela perna até o joelho e desça. Troque|barre passe retire||||r|cr
Développé|1|Suba o pé até o joelho e estique a perna à frente. Troque|barre developpe
Rond de Jambe|0|Desenhe meio círculo no chão com a ponta do pé. Troque|barre rond de jambe||||r|ab
Arabesco com Pulso|1|Leve a perna para trás e faça pulsos curtos para cima. Troque|barre arabesque pulses||||r|gl
Attitude com Pulso|1|Com o joelho dobrado atrás, suba a perna em pulsos. Troque|barre attitude pulses||||r|gl
Cadeira na Ponta dos Pés|1|Dobre os joelhos com os calcanhares altos e segure|barre chair pose heels up||||t
Dobra com Perna para Trás|1|Incline o tronco à frente enquanto a perna sobe atrás. Troque|barre standing penche||||r|po
Coxa em V Estreito|1|Junte os calcanhares, suba neles e faça pulsos com os joelhos dobrados|barre narrow v thigh work
Afundo com Calcanhar Alto|1|Desça em afundo na ponta dos pés e suba. Troque|barre lunge releve
Joelho ao Lado com Pulso|1|Suba o joelho dobrado ao lado do corpo e faça pulsos. Troque|barre side attitude pulses||||r|ab
Alongar na Barra|0|Ponha o calcanhar no apoio e incline o tronco à frente. Troque|barre hamstring stretch||||t|po
`);
  serie("Pilates na Cadeira: ", { g: "cr", sec: "", eq: "ca", tipo: "P", reg: "r", pos: "Sente na ponta de uma cadeira firme, com os pés no chão.", cuida: "Cresça a coluna antes de cada movimento." }, `
Marcha com Barriga Firme|0|Suba um joelho sem mexer o tronco e troque|chair pilates seated march
Cem Sentado|0|Incline um pouco para trás e bata os braços ao lado do corpo|chair pilates seated hundred
Meio Enrolar|0|Arredonde a lombar para trás e volte crescendo|chair pilates half roll back
Serrote|0|Gire o tronco e leve a mão ao pé oposto. Alterne|chair pilates saw
Sereia|0|Leve um braço por cima da cabeça e incline para o lado. Alterne|chair pilates mermaid
Cisne|0|Suba o peito olhando à frente e volte à posição reta|chair pilates swan||||r|lo
Perna Estendida|0|Estique um joelho, segure 2 segundos e desça. Troque|chair pilates leg extension||||r|qu
Círculos com o Pé|0|Tire um pé do chão e gire o tornozelo para os dois lados. Troque|chair pilates ankle circles||||r|pa
Abrir e Fechar os Joelhos|0|Abra os joelhos contra as mãos e feche|chair pilates knee press out||||r|ab
Levantar e Sentar Enrolando|0|Incline à frente, levante e desenrole a coluna. Volte a sentar|chair pilates stand up roll||||r|qu
Mergulho Curto|1|Com as mãos na cadeira, desça pouco o quadril à frente e suba|chair pilates dips||||r|tc
Prancha Inclinada|1|Com as mãos no assento, deixe o corpo reto e segure|chair pilates incline plank||Encoste a cadeira na parede e apoie as mãos no assento.||t
Perna para Trás em Pé|0|Leve uma perna para trás sem inclinar e volte. Troque|chair pilates standing leg back||Fique em pé atrás da cadeira, com as mãos no encosto.||r|gl
Panturrilha em Pé|0|Suba os calcanhares devagar e desça|chair pilates calf raise||Fique em pé atrás da cadeira, segurando o encosto.||r|pa
`);
  serie("", { g: "cr", sec: "", eq: "pc", tipo: "P", reg: "r", pos: "Deite de costas, com os joelhos dobrados e os braços ao lado.", cuida: "Solte o ar no esforço e mantenha o pescoço solto." }, `
Respiração Lateral das Costelas|0|Puxe o ar abrindo as costelas para os lados e solte fechando|lateral breathing pilates||||r
Contração da Barriga Baixa|0|Solte o ar puxando a barriga para dentro, segure 5 segundos e solte|transversus activation||||r
Joelhos de um Lado ao Outro|0|Com os joelhos juntos, leve as pernas a um lado e volte. Alterne|knee sway pilates
Enrolar com Joelhos Dobrados|0|Suba enrolando até sentar, com ajuda das mãos nas coxas, e desça|assisted bent knee roll up
Alongamento de uma Perna com Pausa|0|Abrace um joelho, segure 3 tempos e troque|single leg stretch hold
Coordenação no Solo|1|Estique braços e pernas, abra e feche as pernas e volte|coordination mat
Rolamento com Pernas Cruzadas|1|Role para trás até os ombros e volte sem encostar os pés|rolling open cross legged||Sente com as pernas cruzadas e segure os pés.
Prancha com Perna para o Lado|1|Em prancha, leve um pé para o lado, toque e volte. Alterne|plank side tap pilates||Fique em prancha com as mãos embaixo dos ombros.
Prancha para Cachorro com Joelho|1|Suba o quadril, traga um joelho ao peito e volte. Alterne|down dog knee to chest pilates||Fique em prancha, com o corpo reto.
Prancha de Costas com Chute|2|Com o quadril alto, chute uma perna para o teto e desça. Troque|leg pull back kick||Sente com as pernas esticadas e as mãos atrás.
Ajoelhado Inclinando para Trás|1|Incline o corpo reto para trás e volte|thigh stretch mat||Ajoelhe com o corpo reto e os braços à frente.||r|qu
Extensão de Costas com Mãos na Testa|0|Suba o peito com as mãos embaixo da testa e desça|prone back extension hands forehead||Deite de bruços com as mãos embaixo da testa.||r|lo
Diamante de Bruços|0|Com os calcanhares juntos e os joelhos abertos, suba as coxas|prone diamond press glutes||Deite de bruços com os joelhos dobrados e abertos.||r|gl
Postura de Descanso com Respiração|0|Sente nos calcanhares, solte o tronco à frente e respire nas costas|rest position breathing||Ajoelhe com os joelhos afastados.||t|lo
Enrolar em Pé com Agachamento|0|Desça enrolando a coluna, agache, estique as pernas e suba|standing roll down squat||Fique em pé, com os pés na largura do quadril.
Equilíbrio em um Pé com Braços|0|Suba um joelho e mexa os braços devagar. Troque|standing balance arms pilates||Fique em pé, com o peso nos dois pés.
`);

  /* ---------- MOBILIDADE ---------- */
  modos("B", `
Alongamento de Posterior Deitado|po||fi|0|t|Deite de costas e passe a faixa na sola de um pé, com a perna no alto.|O outro quadril fica no chão.|supine hamstring stretch strap|*
Alongamento de Posterior em Pé com Calcanhar à Frente|po|pa|pc|0|t|Ponha um calcanhar à frente, com a perna esticada, e incline o tronco.|As costas ficam retas.|standing heel hamstring stretch|*
Alongamento de Quadríceps de Lado|qu||pc|0|t|Deite de lado e segure o pé de cima, atrás do corpo.|Os joelhos ficam juntos.|side lying quad stretch|*
Alongamento de Quadríceps de Bruços com Faixa|qu||fi|0|t|Deite de bruços, passe a faixa em um pé e segure por cima do ombro.|O quadril não sai do chão.|prone quad stretch strap|*
Alongamento de Flexor Ajoelhado|qu|gl|pc|0|t|Ponha um joelho no chão e o outro pé à frente. Aperte o glúteo de trás.|A lombar não arqueia.|half kneeling hip flexor stretch|*
Alongamento de Adutores Sentado|ad||pc|0|t|Sente com as solas dos pés juntas e segure os tornozelos.|Não empurre os joelhos com força.|seated butterfly adductor stretch|*
Alongamento de Adutores com Pernas Abertas|ad|po|pc|1|t|Sente com as pernas bem abertas e as mãos no chão à frente.|Os joelhos olham para o teto.|seated straddle stretch|*
Alongamento de Glúteo Figura 4|gl||pc|0|t|Deite, cruze um tornozelo no joelho oposto e segure a coxa.|A cabeça fica no chão.|figure four glute stretch|*
Alongamento de Glúteo em Pombo|gl||pc|1|t|Dobre uma perna à frente, no chão, e estique a outra atrás.|Se o joelho incomodar, feche o ângulo.|pigeon glute stretch|*
Alongamento de Panturrilha com Joelho Reto|pa||pc|0|t|Ponha as mãos na parede e uma perna atrás, com o calcanhar no chão.|O pé de trás aponta para a frente.|straight knee calf stretch|*
Alongamento de Panturrilha com Joelho Dobrado|pa||pc|0|t|Ponha as mãos na parede, uma perna atrás, e dobre os dois joelhos.|O calcanhar não sai do chão.|bent knee soleus stretch|*
Alongamento de Peitoral no Canto|pe|om|pc|0|t|Fique de frente para um canto, com um antebraço em cada parede.|Não force o ombro para a frente.|corner pec stretch|*
Alongamento de Dorsal Ajoelhado|co|om|bc|0|t|Ajoelhe de frente para um banco e apoie os cotovelos nele.|A barriga fica firme.|kneeling lat stretch bench|*
Alongamento de Ombro Cruzado|om||pc|0|t|Cruze um braço na frente do peito e segure com o outro.|O ombro fica baixo.|cross body shoulder stretch|*
Alongamento de Tríceps com Faixa|tc|om|fi|0|t|Segure a faixa atrás das costas, com uma mão no alto e outra embaixo.|O cotovelo aponta para o teto.|overhead triceps stretch strap|*
Alongamento de Bíceps com Mãos Atrás|bi|pe|pc|0|t|Sente, apoie as mãos atrás com os dedos para trás e deslize o quadril.|Os cotovelos ficam esticados.|seated biceps stretch|*
Alongamento de Antebraço para Baixo|an||pc|0|t|Estique um braço com a palma para baixo e puxe a mão com a outra.|O cotovelo fica reto.|wrist extensor stretch|*
Alongamento de Antebraço para Cima|an||pc|0|t|Estique um braço com a palma para a frente e puxe os dedos com a outra.|O cotovelo fica reto.|wrist flexor stretch|*
Alongamento Lateral do Tronco|cr|co|pc|0|t|Fique em pé, segure um punho no alto e incline para o lado.|O quadril não vai junto.|standing side bend stretch|*
Alongamento de Rotação Deitado|lo|gl|pc|0|t|Deite de costas e leve um joelho dobrado para o outro lado.|O ombro oposto fica no chão.|supine spinal twist stretch|*
Alongamento de Pescoço para o Lado|tr||pc|0|t|Sente reto e incline a cabeça para um lado, com a mão apoiada nela.|A mão só pesa, não puxa.|neck side stretch|cr di
Alongamento do Levantador da Escápula|tr||pc|0|t|Sente, gire a cabeça 45 graus e olhe para a axila.|A mão só pesa, não puxa.|levator scapulae stretch|cr di
Alongamento de Tibial Sentado|pa||pc|0|t|Ajoelhe e sente nos calcanhares, com o peito dos pés no chão.|Tire peso com as mãos se incomodar.|seated tibialis stretch|di mo
Alongamento de Abdômen de Bruços|cr|lo|pc|0|t|Deite de bruços e suba o peito apoiado nos antebraços.|Os ombros ficam longe das orelhas.|prone abdominal stretch|di mo
`, `
cr|Contraindo e Relaxando|Faça força contra o apoio por 5 segundos, solte e alongue um pouco mais.|contract relax pnf|0|
mo|em Movimento|Entre e saia do alongamento devagar, sem parar em nenhum ponto.|dynamic|0|r
di|por Dois Minutos|Entre até sentir puxar leve e fique 2 minutos, respirando fundo.|long hold two minutes|0|
at|com Força no Fim|Vá até o fim do movimento e tente ir além só com o músculo, por 5 segundos.|end range lift off active|1|r
`);
  /* massagem: mesmo músculo com ferramentas diferentes */
  montagem(`
Massagem na Coxa pela Frente|qu||B|0|t|Vá do joelho ao quadril, devagar, e pare 20 segundos no ponto sensível.|Não passe em cima do joelho.|quadriceps self massage|bo bt rd
Massagem na Coxa por Trás|po||B|0|t|Vá do joelho ao glúteo, devagar, e pare no ponto sensível.|Não aperte atrás do joelho.|hamstring self massage|bo bt rd
Massagem na Panturrilha|pa||B|0|t|Vá do calcanhar até perto do joelho e gire o pé no ponto sensível.|Não use em panturrilha inchada ou quente.|calf self massage|bt rd
Massagem no Glúteo|gl||B|0|t|Apoie o peso em um lado, procure o ponto sensível e faça círculos.|Evite o osso no fim da coluna.|glute self massage|rd bt
Massagem na Parte de Dentro da Coxa|ad||B|0|t|Vá do joelho até a metade da coxa, com pouca pressão.|Não chegue até a virilha.|adductor self massage|bo bt rd
Massagem na Lateral do Quadril|ab||B|0|t|Procure o ponto macio logo abaixo do osso do quadril e segure.|Não aperte em cima do osso.|tfl hip self massage|bo bt rd
Massagem na Frente da Canela|pa||B|0|t|Passe ao lado do osso, do joelho até o tornozelo.|Fique no músculo, fora do osso.|shin self massage|bo bt rd
Massagem no Peito|pe||B|0|t|Faça círculos pequenos perto da axila e mexa o braço devagar.|Use pouca pressão.|pec self massage|rd bt
Massagem no Antebraço|an||B|0|t|Vá do punho ao cotovelo e abra e feche a mão no ponto sensível.|Não aperte o osso do cotovelo.|forearm self massage|bt rd
Massagem na Sola do Pé|pa||B|0|t|Passe do calcanhar aos dedos por 1 minuto em cada pé.|A pressão é forte, mas sem dor aguda.|plantar foot self massage|ro bt
Massagem ao Lado da Coluna|co||B|0|t|Dobre e estique os joelhos para a pressão subir e descer.|A pressão fica no músculo, nunca no osso.|paraspinal self massage|du
Massagem na Nuca|tr||B|0|t|Faça sim e não com a cabeça, bem devagar.|Pare se sentir tontura.|suboccipital self massage|du
`, `
bo|com Bolinha|pc|Ponha uma bolinha de tênis ou de massagem entre o músculo e o chão.|ball|0||
bt|com Bastão|bt|Sente e segure o bastão com as duas mãos em cima do músculo.|massage stick|0||
rd|com Pistola de Massagem|mq|Ligue a pistola na velocidade baixa e encoste sem apertar.|massage gun|0||
ro|com Rolo|rl|Sente e apoie o pé descalço em cima do rolo.|foam roller|0||
du|com Duas Bolinhas|pc|Junte duas bolinhas em uma meia e deite com elas nas costas.|peanut double ball|0||
`);
  serie("Círculo Controlado ", { g: "ct", sec: "", eq: "pc", tipo: "B", reg: "r", pos: "Fique em pé, firme, com a barriga contraída.", cuida: "Faça o maior círculo que conseguir sem dor e sem pressa." }, `
da Escápula|0|Suba o ombro, leve para trás, desça e traga à frente. Inverta|scapula cars controlled articular rotation||||r|co
do Pescoço|0|Desça o queixo, leve a orelha ao ombro e passe para o outro lado|neck cars||||r|tr
da Coluna|0|Arredonde, incline para um lado, estenda e passe para o outro|spine cars||||r|lo
do Cotovelo|0|Com o braço dobrado, estique girando a palma e volte|elbow cars||||r|bi
do Joelho|0|Com o joelho dobrado, gire o pé para fora, estique e volte girando para dentro|knee cars||Sente e segure uma coxa por baixo, com o pé no ar.||r|qu
do Dedão|0|Suba o dedão, abra, desça e volte sem mexer os outros dedos|big toe cars||Sente descalço, com o pé no chão.||r|pa
do Quadril Deitado de Lado|0|Suba o joelho, abra, leve para trás e volte. Inverta|side lying hip cars||Deite de lado, com as costas na parede.||r|gl
do Ombro Deitado de Lado|0|Desenhe um círculo no chão com a mão, em volta da cabeça|side lying shoulder cars arm bar circle||Deite de lado com os joelhos dobrados à frente.||r|om
`);
  serie("Ioga na Cadeira: ", { g: "co", sec: "", eq: "ca", tipo: "B", reg: "t", pos: "Sente na ponta de uma cadeira firme, com os pés no chão.", cuida: "Respire fundo e não force o fim do movimento." }, `
Guerreiro I|0|Vire uma coxa no assento, estique a outra perna atrás e suba os braços|chair yoga warrior one||||t|qu
Guerreiro II|0|Vire uma coxa no assento, abra os braços e olhe para a mão da frente|chair yoga warrior two||||t|qu
Triângulo|0|Com as pernas abertas, leve uma mão à canela e a outra ao teto|chair yoga triangle||||t|cr
Pombo|0|Ponha um tornozelo no joelho oposto e incline à frente|chair yoga pigeon||||t|gl
Dobra à Frente|0|Solte o tronco sobre as coxas e deixe os braços caírem|chair yoga forward fold||||t|lo
Torção|0|Gire o tronco para o encosto e segure com as duas mãos. Troque|chair yoga twist
Águia|0|Cruze as coxas e os braços à frente do rosto. Troque|chair yoga eagle arms||||t|om
Inclinação Lateral|0|Segure o assento com uma mão e leve o outro braço por cima. Troque|chair yoga side bend||||t|cr
Peito Aberto|0|Segure o encosto atrás de você e suba o peito|chair yoga chest opener||||t|pe
Cachorro para Baixo|0|Com as mãos no assento, ande para trás e alongue as costas|chair yoga downward dog||Fique em pé de frente para a cadeira encostada na parede.||t|po
Saudação ao Sol|0|Suba os braços, dobre à frente, suba o peito e volte. Repita|chair yoga sun salutation||||r|ct
Afundo com Apoio|0|Ponha um pé no assento e leve o quadril à frente. Troque|chair yoga lunge||Fique em pé de frente para a cadeira encostada na parede.||t|qu
Árvore com Apoio|0|Segure o encosto, apoie um pé na outra perna e equilibre. Troque|chair yoga tree||Fique em pé atrás da cadeira.||t|gl
Pernas para o Alto|0|Ponha as panturrilhas no assento, solte os braços e descanse|chair yoga legs up||Deite de costas, com o quadril perto da cadeira.||t|po
`);
  montagem(`
Triângulo|po|cr,ad|B|0|t|Abra as pernas, leve a mão de baixo ao apoio e a outra ao teto. Troque.|O peito gira para cima.|triangle pose trikonasana|by pa
Ângulo Lateral|qu|cr,ad|B|0|t|Dobre um joelho, apoie a mão ao lado do pé e estique o outro braço. Troque.|O joelho fica em cima do pé.|side angle pose|by pa
Meia-Lua|gl|po,cr|B|1|t|Apoie uma mão, tire uma perna do chão e abra o quadril. Troque.|Olhe para baixo se perder o equilíbrio.|half moon pose|by pa
Dobra à Frente|po|lo|B|0|t|Dobre o quadril, apoie as mãos e solte a cabeça.|Dobre um pouco os joelhos se puxar muito.|standing forward fold uttanasana|by pa
Pirâmide|po||B|0|t|Com um pé à frente, incline o tronco sobre a perna esticada. Troque.|O quadril fica de frente.|pyramid pose|by pa
Lagarto|qu|ad|B|1|t|Ponha os dois antebraços no apoio, por dentro do pé da frente. Troque.|O joelho de trás pode ir ao chão.|lizard pose|by
Meia Espacate|po||B|0|t|Com um joelho no chão, estique a perna da frente e incline. Troque.|As costas ficam retas.|half split pose|by fi
Espacate|po|qu|B|2|t|Deslize a perna da frente até onde conseguir e sustente com as mãos. Troque.|Vá devagar e saia devagar.|full split hanumanasana|by pa
Pombo|gl||B|1|t|Dobre a perna da frente e apoie o quadril dela para ficar nivelado. Troque.|O joelho da frente não pode doer.|pigeon pose|by fi
Camelo|cr|qu,co|B|1|t|De joelhos, abra o peito e leve as mãos ao apoio atrás de você.|O pescoço fica longo.|camel pose|by pa
Ponte de Ioga|gl|co|B|0|t|Suba o quadril e encaixe o apoio embaixo do osso do fim da coluna.|Não gire a cabeça.|supported bridge|by
Peixe|pe|co|B|0|t|Deite com o apoio embaixo do meio das costas e abra os braços.|Apoie também a cabeça.|supported fish|by
Borboleta Deitada|ad||B|0|t|Deite com as solas dos pés juntas e deixe os joelhos caírem.|Ponha apoio embaixo dos joelhos se puxar.|reclined butterfly|by fi pa
Mão no Dedão Deitado|po||B|0|t|Suba uma perna esticada segurando o pé, com a outra no chão. Troque.|Os ombros ficam no chão.|reclined hand to big toe|fi pa
Dançarino|qu|gl,om|B|1|t|Segure um pé atrás e empurre contra a mão, com o peito alto. Troque.|O joelho de apoio não trava.|dancer pose|fi pa
Cara de Vaca com os Braços|om|tc|B|0|t|Leve uma mão pelo alto e outra por baixo, nas costas. Troque.|As costelas não abrem.|cow face arms|fi
Barco|cr|qu|B|1|t|Incline para trás e tire os pés do chão, em V.|As costas ficam retas.|boat pose|by fi pa
Cadeira de Ioga|qu|gl|B|0|t|Dobre os joelhos como se fosse sentar e suba os braços.|O peso fica nos calcanhares.|chair pose|by pa
Cachorro para Baixo|po|om,pa|B|0|t|Suba o quadril e empurre o chão com as mãos.|Os joelhos podem dobrar.|downward facing dog|by pa
Guerreiro III|gl|po,cr|B|1|t|Incline o tronco e suba a perna de trás até fazer um T. Troque.|O quadril fica virado para o chão.|warrior three|by pa
Sentado com Dobra à Frente|po|lo|B|0|t|Com as pernas esticadas, incline o tronco a partir do quadril.|Sente no apoio se a lombar arredondar.|seated forward fold|fi by
Guirlanda|ad|gl|B|0|t|Agache com os pés abertos e as mãos juntas à frente do peito.|Os calcanhares ficam apoiados.|garland squat malasana|by pa
`, `
by|com Bloco|by|Deixe um ou dois blocos de ioga ao seu lado, na altura que precisar.|yoga block|0||
fi|com Faixa|fi|Deixe a faixa de ioga na mão ou em volta do pé, para alcançar sem forçar.|yoga strap|0||
pa|na Parede|pc|Fique perto da parede e use o contato dela como apoio.|wall supported|0||
`);
  serie("", { g: "ct", sec: "", eq: "pc", tipo: "B", reg: "t", pos: "Fique em pé no tapete, com os pés firmes.", cuida: "Entre e saia da postura devagar." }, `
Guerreiro Humilde|1|Em afundo, junte as mãos atrás e leve o ombro por dentro do joelho|humble warrior||||t|gl
Guerreiro Dançante|0|Passe do guerreiro II ao reverso e ao ângulo lateral, sem parar|dancing warrior flow||||r|qu
Deusa com Giro|0|Desça na postura da deusa e leve um ombro à frente de cada vez|goddess twist||||r|ad
Cachorro de Três Pernas com Joelho ao Nariz|1|Suba uma perna, traga o joelho ao nariz e volte|three legged dog knee to nose||Fique no cachorro olhando para baixo.||r|cr
Cachorro Virado|2|Do cachorro com uma perna no alto, gire até o pé tocar o chão atrás|wild thing flip dog||Fique no cachorro olhando para baixo, com uma perna no alto.||t|om
Dobra com Ombro Preso|1|Dobre à frente com as pernas abertas e passe um braço por trás do joelho|wide leg fold twist||||t|po
Afundo Baixo com Quadríceps|1|Com o joelho no chão, segure o pé de trás com a mão|low lunge quad stretch||Fique em afundo com o joelho de trás em um colchonete.||t|qu
Mesa Invertida Balançando|0|Suba o quadril em mesa, volte entre as mãos e repita|reverse table rock back||Sente com as mãos atrás e os pés no chão.||r|om
Vaca e Gato com Perna|0|Estique uma perna atrás na vaca e traga ao peito no gato. Troque|cat cow leg extension||Fique de quatro apoios.||r|lo
Fio na Agulha com Perna Aberta|0|Passe um braço por baixo do corpo com a perna oposta esticada ao lado|thread the needle leg extended||Fique de quatro apoios.||t|co
Bebê Feliz com uma Perna|0|Segure um pé com o joelho dobrado ao lado do corpo. Troque|half happy baby||Deite de costas.||t|gl
Banana Deitada|0|Leve pés e mãos para o mesmo lado, como uma meia-lua. Troque|bananasana||Deite de costas, com os braços no alto.||t|cr
Quadrado|1|Empilhe uma canela em cima da outra e incline à frente. Troque|fire log double pigeon||Sente com as pernas cruzadas.||t|gl
Sapo Meio Aberto|0|De bruços, dobre um joelho para o lado e relaxe. Troque|half frog prone yin||Deite de bruços.||t|ad
Dragão Baixo|1|Leve o quadril ao chão com o pé da frente longe e relaxe. Troque|yin dragon pose||Fique em afundo com o joelho de trás no chão.||t|qu
Lagarta Sentada|0|Solte o tronco sobre as pernas, sem forçar, e fique|yin caterpillar||Sente com as pernas esticadas e macias.||t|po
Foca de Ioga|1|Suba o peito com os braços esticados e relaxe os glúteos|yin seal pose||Deite de bruços, com as mãos um pouco à frente dos ombros.||t|lo
Criança com Torção|0|Na postura da criança, passe um braço por baixo do peito. Troque|child pose twist||Sente nos calcanhares com o tronco à frente.||t|co
Dedos dos Pés Dobrados|0|Sente nos calcanhares com os dedos dos pés dobrados no chão|toe squat yin||Ajoelhe com os pés juntos.||t|pa
Agachamento com Braços Presos|2|Agache, passe um braço por trás das costas e segure a outra mão|bound squat||Fique em pé com os pés afastados.||t|ad
`);
  serie("Tai Chi: ", { g: "ct", sec: "", eq: "pc", tipo: "B", reg: "t", pos: "Fique em pé, com os joelhos macios e os ombros soltos.", cuida: "Mova-se devagar, no ritmo da respiração." }, `
Abertura|0|Suba os braços à frente até os ombros e desça dobrando os joelhos|tai chi commencement
Separar a Crina do Cavalo|0|Dê um passo à frente e separe as mãos, uma sobe e outra desce. Alterne|part the wild horse mane
A Garça Abre as Asas|0|Ponha o peso atrás, suba uma mão e desça a outra|white crane spreads wings
Escovar o Joelho|0|Passe uma mão perto do joelho e empurre com a outra. Alterne|brush knee twist step
Tocar o Alaúde|0|Junte as mãos à frente, com um calcanhar apoiado|play the lute
Repelir o Macaco|0|Ande para trás empurrando uma mão à frente por vez|repulse the monkey
Agarrar a Cauda do Pássaro|1|Apare, puxe, pressione e empurre, trocando o peso|grasp the sparrow tail
Chicote Simples|1|Feche uma mão em gancho e abra a outra para o lado|single whip
O Galo em uma Perna|1|Suba um joelho e a mão do mesmo lado. Troque|golden rooster stands on one leg
Fechamento|0|Junte as mãos, suba respirando e desça até o quadril|tai chi closing form
Caminhada|0|Ande apoiando o calcanhar e passando o peso bem devagar|tai chi walking
`);
  serie("Qi Gong: ", { g: "ct", sec: "", eq: "pc", tipo: "B", reg: "r", pos: "Fique em pé, com os pés na largura dos ombros.", cuida: "O movimento acompanha a respiração, sem força." }, `
Abrir o Arco|0|Agache pouco e puxe um arco imaginário para um lado. Alterne|drawing the bow eight brocades
Separar Céu e Terra|0|Empurre uma mão para cima e outra para baixo. Alterne|separate heaven and earth eight brocades
Olhar para Trás|0|Gire a cabeça para trás com os braços abertos e volte. Alterne|wise owl gazes backward
Balançar a Cabeça e a Cauda|1|Agache aberto e desenhe um arco com o tronco. Alterne|sway the head shake the tail
Tocar os Pés|0|Desça as mãos pelas pernas até os pés e suba pelas costas|two hands hold the feet
Socar com Olhos Firmes|0|Agache aberto e estique um soco lento de cada vez|clench the fists glare fiercely
Quicar nos Calcanhares|0|Suba na ponta dos pés e solte os calcanhares, leve|bouncing on the heels
Abraçar a Árvore|0|Segure os braços em círculo à frente do peito, parado|standing post zhan zhuang||||t
Balanço dos Braços|0|Gire o tronco e deixe os braços baterem soltos no corpo|knocking on the door arm swings
`);
  serie("Respiração ", { g: "cr", sec: "", eq: "pc", tipo: "B", reg: "t", pos: "Sente ou deite em um lugar calmo, com os ombros soltos.", cuida: "Se ficar tonto, volte a respirar normal." }, `
com Saída Longa|0|Puxe o ar em 4 tempos e solte em 6 a 8 tempos|extended exhale breathing
Ritmada 5 por 5|0|Puxe o ar em 5 segundos e solte em 5 segundos, sem pausa|coherent resonance breathing
com Lábios Fechados|0|Puxe o ar pelo nariz e solte devagar, com os lábios quase fechados|pursed lip breathing
em Três Partes|0|Encha a barriga, as costelas e o peito, e solte na ordem inversa|three part breath
com Suspiro Duplo|0|Puxe o ar duas vezes pelo nariz e solte longo pela boca|physiological sigh
em 360 Graus|0|Ponha as mãos na cintura e empurre todas elas com o ar|360 breathing brace
do Crocodilo|0|De bruços, com a testa nas mãos, empurre o chão com a barriga|crocodile breathing||Deite de bruços.
com Pés na Parede|0|Com os joelhos em 90 graus, solte todo o ar e segure 2 segundos|90 90 wall breathing||Deite de costas, com os pés na parede.
Contando até Dez|0|Conte cada saída de ar até dez e comece de novo|breath counting
`);
  serie("", { g: "ct", sec: "", eq: "bt", tipo: "B", reg: "r", pos: "Fique em pé e segure um bastão com as mãos afastadas.", cuida: "Afaste mais as mãos se o ombro travar." }, `
Inclinação Lateral com Bastão|0|Leve o bastão ao alto e incline para os dois lados|stick side bend||||r|cr
Rotação de Tronco com Bastão|0|Ponha o bastão nos ombros e gire para os dois lados|stick trunk rotation||||r|cr
Bom Dia com Bastão na Coluna|0|Encoste o bastão na cabeça, costas e quadril e incline o tronco|dowel hip hinge||Segure o bastão atrás das costas, na vertical.||r|po
Agachamento com Bastão no Alto para Mobilidade|0|Agache devagar com os braços esticados no alto|stick overhead squat mobility||||r|ct
Elevação do Braço com Bastão|0|Empurre um braço para o alto com a ajuda do outro. Troque|stick assisted shoulder flexion||||r|om
Bastão atrás das Costas|0|Com uma mão no alto e outra embaixo, puxe o bastão. Troque|stick internal rotation stretch||||r|om
Extensão das Costas com Bastão|0|Ajoelhe, ponha os cotovelos no banco segurando o bastão e desça o peito|stick bench thoracic extension||Ajoelhe de frente para um banco com o bastão nas mãos.||r|co
Afundo com Giro e Bastão|0|Desça em afundo com o bastão nos ombros e gire para a frente da perna. Alterne|stick lunge rotation||||r|gl
Tornozelo com Bastão|0|Leve o joelho por fora do bastão, sem tirar o calcanhar. Troque|stick ankle mobilization||Apoie o bastão na frente do pé, com um joelho no chão.||r|pa
Remar no Ar com Bastão|0|Desenhe remadas dos dois lados, girando o tronco|stick kayak rotation||||r|co
`);
  serie("", { g: "ct", sec: "", eq: "pc", tipo: "B", reg: "r", pos: "Fique em pé com espaço livre em volta.", cuida: "Comece pequeno e aumente aos poucos." }, `
Balanço de Perna Cruzado|0|Balance a perna em diagonal na frente do corpo. Troque|cross body leg swing||||r|gl
Joelho Abrindo o Quadril Andando|0|Suba o joelho à frente, abra para o lado e dê um passo. Alterne|walking hip opener open the gate||||r|gl
Joelho Fechando o Quadril Andando|0|Suba o joelho ao lado, traga para a frente e dê um passo. Alterne|walking hip closer close the gate||||r|gl
Tornozelo na Mão Andando|0|Puxe um tornozelo em direção ao quadril oposto e dê um passo. Alterne|walking figure four cradle||||r|gl
Avião Andando|0|Incline o tronco com uma perna atrás, volte e dê um passo. Alterne|walking single leg airplane||||r|po
Varrer o Chão Andando|0|Estique uma perna à frente, varra o chão com as mãos e ande. Alterne|walking hamstring scoops||||r|po
Afundo para Trás com Inclinação|0|Dê um passo atrás e incline para o lado da perna da frente. Alterne|reverse lunge side reach||||r|qu
Calcanhar e Ponta Andando|0|Ande nos calcanhares e depois na ponta dos pés|heel toe walks||||r|pa
Abraço e Abertura dos Braços|0|Cruze os braços em um abraço e abra bem para trás|arm hugs dynamic chest||||r|pe
Nado Costas em Pé|0|Gire um braço de cada vez para trás, bem grande|standing backstroke arm circles||||r|om
Perna ao Lado Oposto Deitado|1|De costas, leve um pé ao lado oposto do corpo e volte. Alterne|iron cross stretch dynamic||Deite de costas, com os braços abertos.||r|lo
Cossaco Balançando com Mãos no Chão|0|Passe o peso de uma perna para a outra, com as mãos à frente|cossack rocking hands down||Agache aberto, com as mãos no chão.||r|ad
Urso para Cócoras|0|Empurre o quadril para trás até agachar e volte aos quatro apoios|bear to squat mobility||Fique de quatro apoios, com os joelhos no ar.||r|ct
Ponte com Braço por Cima|1|Suba o quadril e leve um braço por cima da cabeça. Alterne|bridge with overhead reach thoracic||Sente com os pés no chão e uma mão atrás.||r|co
`);
  serie("", { g: "ct", sec: "", eq: "kb", tipo: "B", reg: "r", pos: "Escolha um kettlebell leve.", cuida: "O peso ajuda a alongar, não a treinar força." }, `
Cócoras com Kettlebell Abrindo os Joelhos|0|Segure o peso no peito, agache e empurre os joelhos com os cotovelos|kettlebell goblet squat pry||||t|ad
Cossaco com Kettlebell para Alongar|1|Segure o peso à frente, desça em uma perna e fique 5 segundos. Troque|kettlebell cossack stretch hold||||t|ad
Descida da Coluna com Peso Leve|1|Desça enrolando a coluna, vértebra por vértebra, e suba igual|light jefferson curl mobility||Fique em pé em um degrau, com o peso à frente.||r|lo
Pullover para Alongar com Kettlebell|0|Leve o peso para trás da cabeça e respire no fim do movimento|kettlebell pullover stretch||Deite de costas, com o peso acima do peito.||t|co
Braço no Alto com Giro no Chão|1|Com o peso apontado para o teto, role o corpo para o lado e volte|kettlebell arm bar mobility|Fique sempre olhando para o peso.|Deite de costas, com o peso em um braço esticado.||r|om
Borboleta com Peso nos Joelhos|1|Ponha um peso leve em cada coxa e suba e desça os joelhos|weighted butterfly stretch||Sente com as solas dos pés juntas.||r|ad
Panqueca com Peso|2|Com as pernas abertas, incline à frente segurando o peso e volte|weighted pancake good morning||Sente com as pernas bem abertas.||r|ad
`);
  serie("Tendões da Mão: ", { g: "an", sec: "", eq: "pc", tipo: "B", reg: "r", pos: "Sente com o cotovelo apoiado e a mão para cima.", cuida: "Faça sem força, só para deslizar." }, `
Gancho|0|Dobre só as pontas dos dedos, como um gancho, e estique|hook fist tendon glide
Punho Reto|0|Dobre os dedos até a base da palma, sem dobrar as pontas|straight fist tendon glide
Punho Fechado|0|Feche a mão inteira com leveza e abra bem os dedos|full fist tendon glide
Polegar nos Dedos|0|Toque a ponta do polegar em cada dedo, ida e volta|thumb opposition
Dedos Abrindo com Elástico|0|Ponha um elástico em volta dos dedos e abra a mão|finger extension rubber band
`);

  /* ---------- CARDIO ---------- */
  modos("K", `
Esteira|ct|qu,pa|es|0|dist|Prenda o cabo de segurança na roupa e aqueça 5 minutos andando.|Baixe a velocidade antes de descer da esteira.|treadmill|a30 m1 m4 d123 py pg fi re co
Caminhada na Esteira|ct|gl,pa|es|0|dist|Suba andando devagar e solte as mãos do apoio quando estiver firme.|Olhe para a frente, não para os pés.|treadmill walk|m1 pg fi lo re mo
Bicicleta|ct|qu|bk|0|cardio|Ajuste o banco para o joelho ficar quase reto embaixo. Aqueça 5 minutos.|O joelho não abre para fora.|stationary bike|a30 m1 m4 d123 pg fi re co mo
Bicicleta Horizontal|ct|qu|bk|0|cardio|Ajuste o banco para o joelho não travar e apoie as costas.|As costas ficam no encosto.|recumbent bike|a30 m1 pg fi lo re mo
Bike Indoor|ct|qu,gl|bk|1|cardio|Ajuste banco e guidão na altura do quadril e prenda os pés.|Nunca solte os pés com o pedal girando.|indoor cycling|tb a30 m1 m4 d123 py pg fi co
Elíptico|ct|qu,gl|ep|0|cardio|Suba com o apoio firme e comece com carga leve.|Os calcanhares ficam apoiados.|elliptical|tb a30 m1 m4 d123 py pg fi re mo
Remo|ct|co,qu|rm|0|dist|Prenda os pés, segure o cabo e sente com as costas retas.|Empurre com as pernas antes de puxar com os braços.|rowing machine|tb a30 m1 m4 pg fi re co
Escada|ct|gl,qu|ec|0|cardio|Suba com uma mão no corrimão e comece devagar.|O corpo não pendura no corrimão.|stair climber|tb a30 m1 m4 py pg fi re
Air Bike|ct|qu,om|ai|1|cardio|Ajuste o banco na altura do quadril e segure as alças.|Volte devagar entre os trechos fortes.|air assault bike|tb a30 m1 m4 py pg re co
SkiErg|ct|co,tc|se|1|dist|Fique em pé de frente para o aparelho e segure as alças no alto.|Dobre o quadril para puxar, não só os braços.|ski erg|tb a30 m1 m4 py pg fi co
Corda de Pular|ct|pa|cp|1|tempo|Ajuste a corda na altura das axilas e escolha um piso firme.|Os saltos são baixos e nas pontas dos pés.|jump rope|tb a30 m1 py em
Ergômetro de Braço|om|co,bi|mq|0|cardio|Ajuste o eixo na altura dos ombros e sente com as costas retas.|Os ombros ficam longe das orelhas.|arm ergometer|a30 m1 pg fi re
Escalador Vertical|ct|qu,co|mq|1|cardio|Prenda os pés e segure as alças na altura do peito.|Use passos curtos no começo.|versaclimber|tb a30 m1 py pg
Corrida|ct|qu,pa|pc|0|dist|Escolha um lugar plano e seguro e aqueça 5 minutos trotando.|Aterrisse com o pé embaixo do corpo.|running|a30 m1 m4 d123 py re co
Caminhada|ct|gl,pa|pc|0|dist|Escolha um tênis confortável e um caminho plano.|Os braços acompanham o passo.|walking|py pg lo re mo
Natação|ct|co,om|pc|1|dist|Entre na água, solte os braços e nade 100 metros leves.|Tenha sempre alguém por perto.|swimming|m1 py pg fi lo re co
Bicicleta na Rua|ct|qu,gl|bk|1|dist|Ponha o capacete, confira os freios e escolha um caminho seguro.|Respeite os sinais e use luzes.|road cycling|m1 m4 pg fi lo re
Step|ct|qu,gl|st|0|tempo|Ponha o step em piso firme e suba com o pé inteiro.|Desça perto do step.|step aerobics|tb a30 m1 pg em
Patins|ct|gl,ad|pc|1|dist|Ponha capacete e proteção nos punhos, cotovelos e joelhos.|Confira se você sabe frear antes de acelerar.|inline skating|m1 pg fi lo
Corrida na Água|ct|qu|pc|0|tempo|Entre até o peito ou use um colete flutuante na parte funda.|O tronco fica reto, sem cair à frente.|aqua jogging|tb a30 m1 pg lo
Subir Escadas|ct|gl,qu|pc|1|tempo|Escolha uma escada com corrimão, seca e bem iluminada.|Desça andando e segurando no corrimão.|stair running|a30 m1 py em re
`, `
tb|Tabata|Faça 20 segundos forte e 10 segundos parado, 8 vezes.|tabata intervals|2|
a30|30 por 30|Alterne 30 segundos forte e 30 segundos leve, de 8 a 15 vezes.|30 30 intervals|1|
m1|1 Minuto por 1 Minuto|Alterne 1 minuto forte e 1 minuto leve, por 10 a 20 minutos.|one minute intervals|0|
m4|4 Blocos de 4 Minutos|Faça 4 minutos forte e 3 minutos leve, 4 vezes.|4x4 norwegian intervals|2|
d123|30, 20 e 10|Em cada minuto, faça 30 segundos leve, 20 médio e 10 forte. São 5 minutos.|10 20 30 intervals|1|
py|em Pirâmide de Tempo|Faça 1, 2, 3, 2 e 1 minuto forte, com 1 minuto leve entre eles.|pyramid intervals|1|
pg|Aumentando Aos Poucos|Comece leve e aumente um pouco a cada 3 minutos, até ficar difícil falar.|progressive build|0|
fi|em Ritmo Firme|Fique 20 minutos em um ritmo em que só dá para falar frases curtas.|tempo steady threshold|1|
lo|Longo e Leve|Fique 40 minutos ou mais em um ritmo em que dá para conversar.|long slow distance zone 2|0|
re|de Recuperação|Fique 15 a 20 minutos bem leve, para soltar o corpo.|recovery easy|0|
co|12 Minutos no Relógio|Veja até onde você chega em 12 minutos, em ritmo constante.|12 minute test|2|
mo|com Mudança de Ritmo|Mude o ritmo quando quiser, a cada 1 ou 2 minutos, sem parar.|fartlek speed play|0|
em|a Cada Minuto|Comece um bloco de 40 segundos a cada minuto e descanse o resto. São 10.|emom every minute on the minute|1|
`, ": ");
  serie("Pular Corda: ", { g: "ct", sec: "pa", eq: "cp", tipo: "K", reg: "t", pos: "Segure a corda com os cotovelos perto do corpo.", cuida: "Pule baixo e gire a corda com os punhos." }, `
Passo do Boxeador|0|Passe o peso de um pé para o outro a cada volta|boxer step jump rope
Para Trás|1|Gire a corda para trás e pule com os dois pés|backward jump rope
Frente e Trás|0|Pule um pouco à frente em uma volta e atrás na outra|front back bell jump rope
Abrindo e Fechando|1|Abra e feche os pés a cada volta, como um polichinelo|jumping jack jump rope
Tesoura|1|Troque um pé à frente do outro a cada volta|scissors jump rope
Calcanhar à Frente|1|Toque um calcanhar à frente a cada volta. Alterne|heel tap jump rope
Ponta Atrás|1|Toque a ponta de um pé atrás a cada volta. Alterne|toe tap jump rope
Calcanhar no Glúteo|1|Corra no lugar levando os calcanhares ao glúteo|butt kick jump rope
Dois Saltos em Cada Pé|1|Pule duas vezes em um pé e duas no outro|two and two hop jump rope
Corda ao Lado do Corpo|0|Gire a corda de um lado e do outro, sem pular dentro|side swing jump rope
Lado e Salto|1|Gire a corda ao lado do corpo, abra e pule uma vez|side swing jump combo
Braços Cruzados Direto|2|Cruze os braços e continue pulando com eles cruzados|cross jump rope
Giro do Quadril|1|Pule virando os joelhos para um lado e para o outro|twister jump rope
Chute Baixo|1|Dê um chute baixo à frente a cada volta. Alterne|can can kick jump rope
Correndo para a Frente|1|Corra para a frente passando a corda a cada passo|running jump rope
Sem Corda|0|Faça o mesmo movimento só com as mãos, sem a corda|ghost jump rope||||t
Duplo Alternado|2|Passe a corda duas vezes embaixo de cada salto, trocando os pés|alternating double unders
`);
  serie("Step: ", { g: "ct", sec: "qu,gl", eq: "st", tipo: "K", reg: "t", pos: "Fique de frente para o step, com a música ligada.", cuida: "Pise com o pé inteiro em cima do step." }, `
Passo em V|0|Suba com os pés abertos e desça com os pés juntos|v step aerobics
Toque em Cima|0|Toque a ponta do pé no step e troque|tap up step
Chute à Frente|0|Suba com um pé e chute com o outro. Alterne|step kick
Calcanhar no Glúteo|0|Suba com um pé e leve o outro calcanhar ao glúteo. Alterne|step hamstring curl
Perna para o Lado|0|Suba com um pé e abra a outra perna. Alterne|step side leg lift
Por Cima|1|Suba de um lado e desça do outro. Volte|over the top step
Passo em L|1|Suba à frente, suba o joelho e desça ao lado|l step aerobics
Três Joelhos|1|Suba e leve o mesmo joelho ao alto três vezes. Troque|step repeater knees
Mambo|1|Pise no step com um pé, volte e pise atrás. Troque|step mambo
Afundo Atrás|1|De cima do step, toque um pé atrás no chão. Alterne|step lunge back
Montar e Desmontar|1|De cima, desça um pé de cada lado e suba de novo|straddle step
Giro|2|Suba girando o corpo e desça do outro lado|turn step
Corrida em Cima|1|Suba e desça correndo, com passos curtos|step run up
Salto em Cima|2|Suba com um salto baixo e desça andando|power step jump
`);
  serie("Ginástica Aeróbica: ", { g: "ct", sec: "", eq: "pc", tipo: "K", reg: "t", pos: "Fique em pé com espaço dos dois lados.", cuida: "Mantenha um ritmo em que dá para falar frases curtas." }, `
Marcha com Braços|0|Marche no lugar subindo os braços à frente e no alto|aerobics march arms
Passo e Toque|0|Dê um passo ao lado e junte o outro pé. Alterne|step touch
Dois Passos para o Lado|0|Dê dois passos para um lado e dois para o outro|double step touch
Passo Cruzado|0|Ande de lado cruzando um pé por trás e volte|grapevine
Calcanhar à Frente|0|Toque um calcanhar à frente e troque|heel dig
Joelho com Puxada|0|Suba um joelho puxando os braços para baixo. Alterne|knee lift pull down
Soco com Passo|0|Dê um passo ao lado e um soco à frente. Alterne|step punch
Agachar e Alcançar|0|Agache tocando o chão e suba com os braços no alto|squat reach cardio
Joelho Cruzado|0|Leve o cotovelo ao joelho oposto, em pé. Alterne|standing cross crunch cardio
Balanço Lateral|0|Passe o peso de um pé para o outro, balançando os braços|side to side sway
Pular Poças|1|Dê saltos curtos para o lado, um pé de cada vez|puddle jumpers
Esqui|1|Troque um pé à frente do outro com os braços opostos|cross country ski jacks
Mambo|0|Pise à frente com um pé, volte e pise atrás. Troque|mambo step aerobics
Chá-Chá-Chá|0|Pise à frente, volte e faça três passos curtos. Alterne|cha cha step
Corrida no Lugar com Agachamento|1|Corra 10 passos no lugar e agache uma vez. Repita|run in place squat
Patinador sem Salto|0|Leve um pé por trás do outro, de lado a lado, sem saltar|low impact skater
Sentado com Braços e Pernas|0|Sentado, marche e soque o ar ao mesmo tempo|seated cardio march punch||Sente na ponta de uma cadeira firme.
Polichinelo Sentado|0|Sentado, abra braços e pernas ao mesmo tempo e feche|seated jumping jack||Sente na ponta de uma cadeira firme, com as costas retas.
`);
  serie("Boxe no Ar: ", { g: "ct", sec: "om,cr", eq: "pc", tipo: "K", reg: "t", pos: "Fique em guarda, com um pé à frente e as mãos no queixo.", cuida: "A mão volta sempre para o queixo." }, `
Jab|0|Estique a mão da frente e volte rápido|shadow boxing jab
Jab e Direto|0|Solte a mão da frente e depois a de trás, girando o quadril|jab cross
Jab, Direto e Gancho|1|Solte jab, direto e um gancho com a mão da frente|jab cross hook
Jab, Direto, Gancho e Direto|1|Solte os quatro golpes seguidos e volte à guarda|jab cross hook cross
Ganchos no Corpo|1|Dobre os joelhos e solte ganchos na altura das costelas|body hooks
Uppercuts Rápidos|0|Suba os punhos de baixo para cima, alternando|fast uppercuts
Socos Rápidos|1|Solte socos curtos e rápidos por 20 segundos|speed punches
Socos para o Alto|0|Soque para o teto, alternando os braços|overhead punches
Pêndulo e Direto|1|Desvie o tronco para um lado e solte o direto. Alterne|slip cross
Agachar e Socar|0|Agache, suba e solte dois socos|squat punch
Joelhada|0|Puxe as mãos para baixo e suba o joelho de trás. Troque|knee strike shadow
Chute Baixo|1|Gire o quadril e chute na altura da coxa. Troque|low roundhouse kick shadow
Chute Empurrando|0|Suba o joelho e empurre à frente com a sola do pé. Troque|teep push kick shadow
Chute para o Lado|1|Suba o joelho e empurre o pé para o lado. Troque|side kick shadow
Deslocamento com Jab|0|Ande à frente e atrás em guarda, soltando jabs|footwork jab
Três Minutos de Assalto|1|Misture golpes e deslocamento por 3 minutos e descanse 1|three minute shadow round
`);
  serie("Dança: ", { g: "ct", sec: "", eq: "pc", tipo: "K", reg: "t", pos: "Escolha a música e afaste os móveis.", cuida: "Use um tênis que deixe o pé girar." }, `
Forró|0|Faça dois passos para um lado e dois para o outro, no ritmo|forro dance
Samba no Pé|1|Troque os pés em três tempos curtos, com os joelhos macios|samba dance
Axé|0|Siga a coreografia com braços grandes e passos marcados|axe dance
Funk|0|Dobre os joelhos e solte o quadril no ritmo|funk dance
Salsa|0|Pise à frente e atrás em três tempos, com pausa no quarto|salsa dance
Merengue|0|Marche no lugar soltando o quadril a cada passo|merengue dance
Bachata|0|Dê três passos ao lado e um toque com o quadril|bachata dance
Reggaeton|0|Dobre os joelhos e marque o ritmo com o peito e o quadril|reggaeton dance
Hip Hop|1|Siga o ritmo com joelhos dobrados e movimentos soltos|hip hop dance
Jazz|1|Faça chutes, giros e deslocamentos pela sala|jazz dance
Balé Fitness|1|Repita pliés, saltos baixos e chutes sem parar|ballet cardio
Dança do Ventre|0|Desenhe oitos com o quadril e marque com batidas|belly dance
Frevo|2|Agache, chute e pule no ritmo rápido|frevo dance
Sertanejo Universitário|0|Faça dois passos ao lado e um giro lento|brazilian country dance
Dança de Salão em Dupla|0|Combine o passo básico e gire com o par|ballroom dancing
Sapateado|1|Bata calcanhar e ponta no ritmo da música|tap dance
Zouk|1|Use passos longos e giros do tronco|zouk dance
Coreografia de K-pop|1|Repita o refrão até decorar e dance a música inteira|kpop dance
Anos 80|0|Faça corridas no lugar, palmas e giros|80s dance cardio
`);
  serie("", { g: "ct", sec: "", eq: "pc", tipo: "K", reg: "t", pos: "Aqueça 5 minutos e confira o piso e o equipamento.", cuida: "Beba água nas pausas e pare se sentir tontura." }, `
Futsal|1|Jogue em tempos de 10 minutos, com trocas|futsal indoor soccer
Badminton|0|Troque golpes com deslocamento curto e rápido|badminton
Squash|2|Jogue na parede com trocas rápidas de direção|squash racquet
Pickleball|0|Jogue em quadra pequena, com raquete sólida|pickleball
Frescobol|0|Troque bolas na areia sem deixar cair|frescobol beach paddle
Peteca|0|Bata a peteca com a palma da mão, por cima da rede|peteca indiaca
Queimada|0|Corra, desvie e arremesse a bola nas partidas|dodgeball
Rúgbi de Toque|1|Corra e passe a bola para trás, sem contato|touch rugby
Futebol Americano com Bandeira|1|Corra rotas curtas e volte à posição|flag football
Beisebol ou Softbol|0|Rebata, corra até a base e volte ao jogo|baseball softball
Frisbee|0|Corra e pegue o disco no ar|ultimate frisbee
Golfe Andando|0|Ande pelo campo carregando ou puxando os tacos|golf walking
Skate|1|Reme com um pé, deslize e troque a base|skateboarding||Ponha capacete e proteções e teste os eixos.
Patinação no Gelo|1|Empurre para o lado e deslize com os joelhos dobrados|ice skating
Hóquei|1|Corra ou patine conduzindo a bola com o taco|hockey
Esgrima|1|Avance e recue em guarda e ataque com afundo|fencing
Kickboxing|1|Combine socos e chutes no saco ou com um parceiro|kickboxing
Krav Magá|1|Treine defesas e contra-ataques em sequência|krav maga
Kung Fu|1|Repita formas e deslocamentos baixos|kung fu
Aikidô|1|Treine entradas, giros e rolamentos com um parceiro|aikido
Luta Olímpica|2|Treine entradas e saídas em rounds curtos|wrestling
Roda de Capoeira|1|Jogue na roda com ginga, esquivas e chutes|capoeira roda
Remo em Barco|1|Reme empurrando com as pernas, no ritmo do grupo|outdoor rowing||Ponha o colete e confira o tempo e a água.
Canoa Havaiana|1|Reme de um lado e troque a cada 12 remadas|outrigger canoe||Ponha o colete e sente perto da borda da canoa.
Bodyboard|1|Bata as pernas para entrar na onda e deslize|bodyboarding||Entre no mar perto do salva-vidas, com nadadeiras.
Kitesurf ou Windsurf|2|Use o peso do corpo contra a vela e deslize|kitesurf windsurf||Faça aulas antes e confira o vento e o colete.
Mergulho com Snorkel|0|Nade devagar batendo as nadadeiras|snorkeling||Entre na água calma com alguém ao lado.
Polo Aquático|2|Nade e passe a bola sem tocar o fundo|water polo||Entre na piscina com touca de proteção.
Cavalgada Esportiva|1|Acompanhe o passo do cavalo com o quadril solto|horseback riding||Ponha o capacete e ajuste os estribos.
BMX|2|Dê tiros curtos e passe pelos obstáculos baixos|bmx||Ponha capacete, luvas e joelheiras.
Ciclismo com Cicloturismo|1|Pedale leve por horas, com paradas a cada 40 minutos|bike touring||Leve água, câmara reserva e luzes.
Corrida de Orientação|1|Corra de um ponto ao outro usando mapa e bússola|orienteering||Leve o mapa, água e o celular carregado.
Corrida com Obstáculos|2|Corra e passe por muros, cordas e rastejos|obstacle course race
Corrida de Montanha|2|Suba andando firme e corra nas partes planas|mountain trail running||Use tênis com sola que segure e leve água.
Triatlo Curto|2|Nade, pedale e corra em sequência, sem parar|sprint triathlon
Corrida e Bicicleta em Sequência|2|Pedale 20 minutos e saia correndo por 10|brick workout run bike
Plogging|0|Corra leve e agache para recolher o lixo do caminho|plogging||Leve luvas e um saco.
Passeio Rápido com Cachorro|0|Ande firme com a guia curta e pare nas esquinas|brisk dog walk||Prenda a guia e leve água para os dois.
Faxina em Ritmo Forte|0|Varra, esfregue e carregue sem parar por 20 minutos|vigorous house cleaning
Jardinagem|0|Cave, plante e carregue terra trocando de posição|gardening
Brincar de Pega-Pega|0|Corra e mude de direção com as crianças|tag game
Videogame de Dança|0|Siga os passos da tela sem parar entre as músicas|dance video game exergame
`);
  serie("Natação: ", { g: "ct", sec: "co,om", eq: "pc", tipo: "K", reg: "d", pos: "Entre na água e nade 100 metros leves para aquecer.", cuida: "Fique na raia e tenha alguém por perto." }, `
Uma Mão Espera a Outra|0|No crawl, só puxe quando a outra mão chegar à frente|catch up drill freestyle
Punho Fechado|1|Nade crawl com as mãos fechadas para sentir o antebraço|fist drill
Seis Pernadas e Troca|1|De lado, bata seis pernadas e troque com uma braçada|six kick switch drill
Um Braço Só|1|Nade com um braço e deixe o outro à frente. Troque|single arm freestyle drill
Dedos na Água|0|Arraste a ponta dos dedos na superfície ao voltar o braço|fingertip drag drill
Remadinha|0|Parado na água, desenhe oitos com as mãos à frente|sculling drill
Pernada de Costas|0|De costas, bata as pernas com os braços ao lado|backstroke kick
Pernada de Peito|0|Bata as pernas do nado peito e deslize|breaststroke kick
Pernada de Golfinho|1|Ondule o corpo com as pernas juntas|dolphin kick
Pernada de Lado|1|Bata as pernas de lado, com um braço à frente. Troque|side kick swim drill
Com Palmar|1|Nade crawl com os palmares, em ritmo leve|hand paddles swim
Com Nadadeiras|0|Nade com pernadas longas e corpo reto|fins swim
Respirando a Cada Três|0|No crawl, respire uma vez a cada três braçadas|bilateral breathing freestyle
Saída e Deslize|0|Empurre a parede e deslize reto até perder força|streamline push off
Virada Olímpica|2|Dê uma cambalhota perto da parede e empurre com os pés|flip turn practice
Tiros de 25 Metros|1|Nade 25 metros forte e descanse 30 segundos. Repita|25 meter sprints
Séries de 100 Metros|1|Nade 100 metros em ritmo firme e descanse 20 segundos|100 meter repeats swim
Medley|2|Nade borboleta, costas, peito e crawl em sequência|individual medley
Cabeça Alta|1|Nade crawl olhando para a frente, em trechos curtos|tarzan water polo drill||||d
Em Água Aberta|2|Nade perto da margem, olhando a direção a cada 8 braçadas|open water swim|Nunca nade sozinho.|Use touca colorida e boia de sinalização.|Risco de afogamento sem apoio por perto.
`);
  serie("Hidroginástica: ", { g: "ct", sec: "", eq: "pc", tipo: "K", reg: "t", pos: "Fique na piscina com água na altura do peito.", cuida: "Use a água como resistência e mantenha o tronco reto." }, `
Corrida no Lugar|0|Corra sem sair do lugar, com os joelhos altos|water aerobics jog in place
Polichinelo|0|Abra e feche braços e pernas embaixo da água|water jumping jacks
Esqui|0|Troque braços e pernas à frente e atrás|water cross country ski
Chute à Frente|0|Chute uma perna à frente e troque com um salto|water kicks
Bicicleta com Espaguete|0|Sente no espaguete e pedale|water bicycle noodle
Empurrar a Prancha|0|Empurre a prancha para a frente e puxe de volta|kickboard push pull
Braços com Halteres de Espuma|0|Empurre os halteres para baixo e controle a subida|foam dumbbell press down
Caminhada para Trás|0|Ande para trás contra a água, com passos longos|water backward walk
Joelhos ao Peito|1|Suspenso nos braços, traga os dois joelhos ao peito|water tuck jumps
Balanço de Perna|0|Segure na borda e balance uma perna de lado. Troque|pool edge leg swings
Pernas na Borda|0|Segure na borda e bata as pernas esticadas|pool edge flutter kicks
Salto e Giro|1|Salte girando o quadril para um lado e para o outro|water twist jump
Agachamento com Salto|1|Agache até a água chegar ao queixo e salte|water squat jump
Socos Embaixo da Água|0|Soque à frente com as mãos abertas, alternando|underwater punches
Bicicleta Aquática|1|Pedale na bicicleta dentro da piscina, em pé e sentado|aqua bike
`);
  serie("Educativo de Corrida: ", { g: "ct", sec: "pa,qu", eq: "pc", tipo: "K", reg: "d", pos: "Escolha um trecho plano de 20 a 40 metros.", cuida: "Volte andando e mantenha o tronco alto." }, `
Aceleração Progressiva|1|Acelere aos poucos por 60 metros e solte|running strides
Tornozelo Rápido|0|Dê passos bem curtos, empurrando com o tornozelo|ankling drill
Calcanhar no Glúteo com Avanço|0|Corra levando os calcanhares ao glúteo|butt kicks advancing
Saltos Alternados Curtos|1|Dê saltos baixos de um pé para o outro|short bounds drill
Perna Reta|1|Corra com as pernas quase retas, puxando o chão para trás|straight leg bound
Cadência|1|Corra 1 minuto com passos mais curtos e rápidos|cadence drill
Tiro Curto em Subida|2|Corra forte 10 segundos morro acima e volte andando|hill sprints
Descida Controlada|1|Desça leve com passos curtos|controlled downhill running
Curva em Pista|1|Corra a curva inclinando o corpo para dentro|curve running
Largada Deitado|1|Saia do chão e corra 10 metros|prone start sprint
Quilômetros em Série|2|Corra 1 quilômetro firme e descanse 2 minutos. Repita|one kilometer repeats
Final Forte|1|Corra leve e aperte o ritmo nos últimos 5 minutos|fast finish run
`);
  serie("Escada de Agilidade: ", { g: "ct", sec: "pa,qu", eq: "pc", tipo: "F", reg: "t", pos: "Estique a escada no chão e fique em uma ponta.", cuida: "Comece devagar e só acelere sem errar." }, `
Dois Pés por Quadrado|0|Pise com os dois pés em cada quadrado, correndo|agility ladder two feet
Ickey|1|Entre com dois pés, saia com um e troque de lado|ickey shuffle
De Lado|0|Ande de lado pondo os dois pés em cada quadrado|agility ladder lateral
Tesoura|1|Troque um pé dentro e outro fora, de lado|agility ladder scissors
Amarelinha|0|Pule com dois pés fora e um dentro|agility ladder hopscotch
Cruzando por Trás|2|Pise dentro cruzando um pé por trás do outro|agility ladder crossover
Saltos com os Dois Pés|0|Salte de quadrado em quadrado com os pés juntos|agility ladder bunny hops
Mãos na Escada|1|Em prancha, ande com as mãos pelos quadrados|agility ladder hand walk||||t|cr
Giro do Quadril|1|Salte virando o quadril a cada quadrado|agility ladder hip twist
`);

  /* ---------- MUSCULAÇÃO ---------- */
  serie("", { g: "gl", sec: "", eq: "tz", tipo: "M", reg: "c", pos: "Prenda uma caneleira em cada tornozelo.", cuida: "Escolha um peso que não puxe a lombar." }, `
Coice com Caneleira|0|De quatro apoios, estique uma perna para trás e para cima. Troque|ankle weight donkey kick
Coice com Joelho Dobrado e Caneleira|0|De quatro apoios, empurre o pé para o teto. Troque|ankle weight bent knee kickback
Coice em Pé com Caneleira|0|Segure em um apoio e leve a perna para trás. Troque|ankle weight standing kickback
Abdução em Pé com Caneleira|0|Segure em um apoio e abra a perna para o lado. Troque|ankle weight standing abduction||||c|ab
Abdução Deitado com Caneleira|0|De lado, suba a perna de cima e desça devagar. Troque|ankle weight side lying abduction||||c|ab
Abdução em Quatro Apoios com Caneleira|0|Abra o joelho dobrado para o lado e volte. Troque|ankle weight fire hydrant||||c|ab
Adução Deitado com Caneleira|0|De lado, suba a perna de baixo e desça. Troque|ankle weight side lying adduction||||c|ad
Adução em Pé com Caneleira|0|Segure em um apoio e cruze a perna na frente do corpo. Troque|ankle weight standing adduction||||c|ad
Flexora em Pé com Caneleira|0|Segure em um apoio e leve o calcanhar ao glúteo. Troque|ankle weight standing leg curl||||c|po
Flexora de Bruços com Caneleira|0|De bruços, dobre os joelhos até o glúteo e desça devagar|ankle weight prone leg curl||||c|po
Extensora Sentado com Caneleira|0|Sentado, estique um joelho, segure 1 segundo e desça. Troque|ankle weight seated leg extension||||c|qu
Flexão de Quadril em Pé com Caneleira|0|Suba o joelho até a altura do quadril e desça. Troque|ankle weight standing hip flexion||||c|qu
Perna Reta Subindo com Caneleira|0|Deitado, suba uma perna esticada até 45 graus e desça. Troque|ankle weight straight leg raise||||c|qu
Elevação de Pernas com Caneleira|1|Deitado, suba as duas pernas e desça sem encostar no chão|ankle weight lying leg raise||||c|cr
Abdominal Infra com Caneleira|1|Deitado, traga os joelhos ao peito tirando o quadril do chão|ankle weight reverse crunch||||c|cr
Abdominal Bicicleta com Caneleira|1|Deitado, leve o cotovelo ao joelho oposto, pedalando|ankle weight bicycle crunch||||c|cr
Ponte a uma Perna com Caneleira|1|Suba o quadril com uma perna esticada no ar. Troque|ankle weight single leg bridge
Extensão de Quadril de Bruços com Caneleira|0|De bruços, suba uma perna esticada e desça. Troque|ankle weight prone hip extension
Círculos de Perna com Caneleira|1|De lado, faça círculos com a perna de cima. Troque|ankle weight side leg circles||||c|ab
Marcha com Caneleira|0|Marche no lugar com os joelhos altos|ankle weight march||||t|qu
Subida no Step com Caneleira|0|Suba no degrau e leve o outro joelho ao alto. Troque|ankle weight step up||||c|qu
Diagonal para Trás com Caneleira|0|Em pé, leve a perna em diagonal para trás e para fora. Troque|ankle weight diagonal kickback
Pulsos de Glúteo com Caneleira|1|De quatro apoios, com a perna no alto, faça pulsos curtos. Troque|ankle weight glute pulses
Sapo de Bruços com Caneleira|1|De bruços, com os calcanhares juntos, suba as coxas|ankle weight frog press prone
Agachamento com Abdução e Caneleira|0|Agache e, ao subir, abra uma perna para o lado. Alterne|ankle weight squat side kick||||c|ab
Elevação Lateral com Caneleira no Punho|0|Suba os braços ao lado até a altura dos ombros e desça|wrist weight lateral raise||Fique em pé com uma caneleira em cada punho.||c|om
Rosca com Caneleira no Punho|0|Dobre os cotovelos levando as mãos aos ombros e desça|wrist weight curl||Fique em pé com uma caneleira em cada punho.||c|bi
Elevação de Joelhos na Barra com Caneleira|2|Pendurado, suba os joelhos ao peito e desça sem balançar|ankle weight hanging knee raise||||c|cr
`);
  modos("M", `
Supino Máquina|pe|tc,om|mq|0|carga|Ajuste o assento para as alças ficarem na linha do peito.|Os ombros ficam no encosto.|machine chest press|um le pa is dr
Supino Inclinado Máquina|pe|om,tc|mq|0|carga|Ajuste o assento para as alças ficarem na parte alta do peito.|Os ombros ficam no encosto.|incline machine press|um le ps pa dr
Voador|pe||mq|0|carga|Sente com as costas no encosto e os cotovelos na altura dos ombros.|Abra só até onde o ombro não puxa.|pec deck|um le pa is dr
Crossover|pe|om|cb|1|carga|Fique entre as polias, com um pé à frente e uma alça em cada mão.|Os cotovelos ficam um pouco dobrados.|cable crossover|um le ps pa is dr
Puxada na Polia Alta|co|bi|cb|0|carga|Sente com as coxas presas e segure a barra além dos ombros.|O tronco não balança.|lat pulldown|um le pa is dr
Puxada com Triângulo|co|bi|cb|0|carga|Sente com as coxas presas e segure o triângulo.|Desça os ombros antes de puxar.|v bar pulldown|um le ps pa dr
Remada Sentado na Polia|co|bi|cb|0|carga|Sente com os pés no apoio, os joelhos macios e o triângulo nas mãos.|A lombar não arredonda.|seated cable row|um le ps pa is dr
Remada na Máquina|co|bi|mq|0|carga|Ajuste o peito no apoio e segure as alças.|O peito não sai do apoio.|machine row|um le pa is dr
Desenvolvimento na Máquina|om|tc|mq|0|carga|Ajuste o assento para as alças ficarem na altura dos ombros.|A lombar fica no encosto.|machine shoulder press|um le pa dr
Elevação Lateral na Máquina|om||mq|0|carga|Sente com os braços encostados nas almofadas.|Os ombros ficam baixos.|machine lateral raise|um le ps pa is dr
Crucifixo Invertido na Máquina|om|tr|mq|0|carga|Sente de frente para o encosto e segure as alças à frente.|O peito fica no apoio.|reverse pec deck|um le ps pa is dr
Tríceps Barra na Polia|tc||cb|0|carga|Fique em pé e segure a barra com os cotovelos ao lado do corpo.|Os cotovelos ficam parados.|triceps pushdown bar|um le pa dr
Tríceps com Corda na Polia|tc||cb|0|carga|Fique em pé e segure a corda com as palmas de frente.|Abra a corda no fim do movimento.|rope pushdown|um le pa dr
Rosca na Polia|bi|an|cb|0|carga|Fique em pé de frente para a polia baixa, com a barra nas mãos.|Os cotovelos ficam ao lado do corpo.|cable curl|um le ps pa is dr
Rosca Scott na Máquina|bi||mq|0|carga|Apoie os braços inteiros na almofada e segure as alças.|Não estique o cotovelo com tranco.|machine preacher curl|um le ps pa is dr
Leg Press|qu|gl|mq|0|carga|Apoie os pés no meio da plataforma, na largura do quadril.|A lombar não descola do banco.|leg press|um le is dr
Leg Press a uma Perna|qu|gl|mq|1|carga|Apoie um pé no meio da plataforma e deixe o outro no chão. Troque o lado.|O joelho segue a direção do pé.|single leg press|um le ps
Agachamento no Hack|qu|gl|mq|1|carga|Apoie as costas e os ombros, com os pés no meio da plataforma.|Os calcanhares ficam apoiados.|hack squat|um le is dr
Cadeira Extensora|qu||mq|0|carga|Ajuste o encosto para o joelho ficar na linha do eixo.|O quadril não sai do banco.|leg extension|um pa dr
Mesa Flexora|po||mq|0|carga|Deite com os joelhos fora da mesa e o rolo acima do calcanhar.|O quadril fica na mesa.|lying leg curl|um pa is dr
Cadeira Flexora|po||mq|0|carga|Sente com a coxa presa e o rolo atrás do tornozelo.|As costas ficam no encosto.|seated leg curl|um le pa is dr
Cadeira Abdutora|ab|gl|mq|0|carga|Sente com as almofadas do lado de fora dos joelhos.|Não solte o peso na volta.|hip abduction machine|um le pa is dr
Cadeira Adutora|ad||mq|0|carga|Sente com as almofadas do lado de dentro dos joelhos.|Abra só até onde é confortável.|hip adduction machine|um le ps pa is dr
Panturrilha na Máquina em Pé|pa||mq|0|carga|Apoie a ponta dos pés no degrau e os ombros nas almofadas.|Os joelhos ficam quase retos.|standing calf machine|um le pa is dr
Panturrilha na Máquina Sentado|pa||mq|0|carga|Apoie a ponta dos pés no degrau e a almofada nas coxas.|Desça o calcanhar até alongar.|seated calf machine|um le pa is dr
Elevação Pélvica na Máquina|gl|po|mq|0|carga|Apoie as costas, prenda o cinto no quadril e os pés na plataforma.|O queixo fica perto do peito.|hip thrust machine|um le ps pa is dr
Coice na Máquina|gl|po|mq|0|carga|Apoie o peito e ponha um pé na plataforma. Troque o lado.|A lombar não arqueia.|glute kickback machine|um le ps pa
Abdominal na Máquina|cr||mq|0|carga|Ajuste o assento e segure as alças ao lado da cabeça.|Puxe com a barriga, não com os braços.|ab crunch machine|um le is dr
`, `
um|Um e Meio|Faça o movimento inteiro, volte até a metade, repita e volte tudo. Isso é uma.|one and a half reps|1|
le|com Volta em 4 Segundos|Faça a parte do esforço em 1 segundo e volte em 4 segundos.|slow eccentric tempo|0|
ps|com Pausa de 2 Segundos|Segure 2 segundos no ponto de mais força e volte devagar.|paused reps|0|
pa|com Repetições Curtas no Fim|Faça as repetições completas e termine com 5 curtas, só na parte alongada.|lengthened partials|1|
is|Parado na Metade|Leve o peso até a metade do caminho e segure o tempo combinado.|isometric hold mid range|0|tempo
dr|Baixando a Carga|Faça até quase falhar, tire um quarto do peso e continue sem descanso.|drop set|1|
`);

  /* ---------- CROSS TRAINING E FUNCIONAL ---------- */
  serie("", { g: "ct", sec: "qu,gl", eq: "tn", tipo: "F", reg: "d", pos: "Ponha uma carga leve no trenó e confira o piso.", cuida: "As costas ficam retas e os passos, curtos." }, `
Empurrar Trenó com Braços Esticados|0|Segure no alto dos postes com os braços esticados e ande|sled push straight arms high handles
Empurrar Trenó com Braços Dobrados|1|Encoste o peito perto dos postes, braços dobrados, e empurre|sled push bent arms
Empurrar Trenó com um Braço|2|Empurre com uma mão e troque na volta|single arm sled push
Empurrar Trenó em Trechos de 12 Metros|1|Empurre 12 metros, respire 5 segundos e continue|sled push intervals
Puxar Trenó com Corda Andando para Trás|1|Segure a corda e ande para trás com o quadril baixo|sled rope pull walking back||||d|co
Puxar Trenó com Corda e Quadril|1|Estique o quadril para trás a cada puxada longa|sled pull hip extension||||d|co
Arrastar Trenó com Passada Cruzada|1|Com o cinto de lado, ande cruzando os pés. Volte de frente|sled crossover drag||||d|ab
Trenó com Remada a Cada Passo|1|Ande para trás e faça uma remada a cada dois passos|sled row walk back||||d|co
Trenó: Empurrar e Voltar Puxando|1|Empurre na ida e volte puxando de costas|sled push and drag back
`);
  serie("Cross Training: ", { g: "ct", sec: "", eq: "pc", tipo: "F", reg: "t", pos: "Deixe as estações montadas perto da área de corrida.", cuida: "Comece mais leve do que você acha que aguenta." }, `
Corrida e SkiErg|1|Corra 500 metros e faça 500 metros no SkiErg. Repita 3 vezes|treino híbrido, cross training run ski intervals
Corrida e Remo|1|Corra 500 metros e reme 500 metros. Repita 3 vezes|treino híbrido, cross training run row intervals
Corrida e Trenó|2|Corra 400 metros e empurre o trenó por 25 metros. Repita 4 vezes|treino híbrido, cross training run sled push
Corrida e Burpee com Salto|2|Corra 400 metros e faça 20 metros de burpee com salto. Repita|treino híbrido, cross training run burpee broad jump
Corrida e Fazendeiro|1|Corra 400 metros e ande 100 metros com os pesos. Repita 4 vezes|treino híbrido, cross training run farmers carry
Corrida e Passada com Saco|2|Corra 400 metros e faça 25 metros de passada com o saco. Repita|treino híbrido, cross training run sandbag lunge
Corrida e Wall Ball|1|Corra 400 metros e faça 20 wall balls. Repita 4 vezes|treino híbrido, cross training run wall balls
Pernas Cansadas|2|Faça 20 agachamentos e saia correndo 400 metros. Repita 5 vezes|compromised running squats
Oito Estações com Corrida|2|Passe por 8 estações, com uma corrida curta entre elas|treino híbrido, cross training run stations
Estações em Dupla|1|Corram juntos e dividam as repetições de cada estação|treino híbrido, cross training partner stations
Quatro Estações sem Corrida|1|Passe por quatro estações, 3 minutos em cada, sem descanso|treino híbrido, cross training station circuit
A Cada Minuto|1|Alterne uma estação por minuto e descanse o que sobrar. São 16 minutos|treino híbrido, cross training emom
Pegada Parada com Peso|1|Segure os pesos do fazendeiro parado por 1 minuto. Repita 4 vezes|farmers hold grip endurance||||t|an
`);
  serie("", { g: "qu", sec: "om,gl", eq: "md", tipo: "F", reg: "r", pos: "Fique a um passo da parede, com a bola no peito.", cuida: "Pegue a bola já descendo para o agachamento." }, `
Wall Ball em Séries Curtas|0|Faça blocos de 10 repetições com 10 segundos de pausa|broken wall ball sets
Wall Ball com Pausa Embaixo|1|Segure 2 segundos no fundo antes de arremessar|paused wall ball
Wall Ball de Lado|1|Fique de lado, agache e jogue girando o tronco. Troque|rotational wall ball
Wall Ball com um Braço|2|Agache e empurre a bola com uma mão só. Troque|single arm wall ball
Wall Ball com Salto|2|Agache e salte junto com o arremesso|jumping wall ball
Wall Ball em Afundo|2|Desça em afundo, suba e arremesse. Alterne a perna|lunge wall ball
Wall Ball de Joelhos|1|De joelhos, jogue a bola ao alvo só com os braços e o tronco|tall kneeling wall ball||Ajoelhe a um passo da parede, com a bola no peito.||r|om
Agachamento e Segurar a Bola|0|Agache com a bola no peito e fique embaixo|wall ball squat hold||||t
`);
  serie("", { g: "ct", sec: "", eq: "pc", tipo: "F", reg: "r", pos: "Fique em pé com espaço livre à frente.", cuida: "O quadril não cai quando os pés vão para trás." }, `
Burpee com Salto Curto|0|Faça o burpee e dê um salto pequeno à frente|short burpee broad jump
Burpee com Passo e Salto|0|Ande com os pés para trás, volte andando e salte à frente|step burpee broad jump
Burpee com Peito no Chão|1|Encoste o peito no chão, solte as mãos e levante|chest to floor hand release burpee
Burpee com Flexão Dupla|2|Faça duas flexões embaixo antes de levantar|double push up burpee
Burpee com Giro de 180 Graus|2|Levante e salte dando meia volta|180 burpee
Burpee para Prancha Lateral|2|Embaixo, gire para uma prancha lateral, volte e levante. Alterne|burpee side plank
Burpee com Rolamento|2|Role para trás, volte e levante em um salto|candlestick roll burpee
Burpee com Agachamento Parado|1|Volte os pés e segure o agachamento 2 segundos antes de levantar|burpee squat hold
Burpee com Batida no Ombro|1|Na prancha, toque cada ombro uma vez e levante|shoulder tap burpee
`);
  serie("", { g: "ct", sec: "", eq: "bc", tipo: "F", reg: "r", pos: "Apoie as mãos em um banco firme, na largura dos ombros.", cuida: "Confira se o banco não escorrega." }, `
Burpee com as Mãos no Banco|0|Leve os pés para trás e volte|incline bench burpee
`);
  serie("Movimento Animal: ", { g: "ct", sec: "om,cr", eq: "pc", tipo: "C", reg: "r", pos: "Fique de quatro apoios, com os joelhos a um palmo do chão.", cuida: "Mova-se devagar e em silêncio." }, `
Caranguejo Parado|0|Vire de barriga para cima, com o quadril no ar, e segure|crab hold animal flow||||t
Caranguejo com Alcance|1|Suba o quadril e leve um braço por cima da cabeça. Alterne|crab reach
Raspador|1|Leve um joelho ao cotovelo oposto e empurre a perna para trás. Alterne|scorpion reach animal flow
Chute por Baixo para o Lado|1|Gire o corpo e chute uma perna para o lado. Alterne|side kickthrough
Explosão do Urso|2|Sente nos calcanhares e lance o corpo até a prancha|loaded beast to plank explosion
Meia Volta do Urso|1|Gire por baixo do corpo até ficar de barriga para cima. Volte|underswitch
Macaco para o Lado|1|Agachado, ponha as mãos ao lado e passe os pés. Volte|lateral ape
Macaco para a Frente|1|Agachado, ponha as mãos à frente e traga os pés|forward ape
Onda do Corpo|1|Da prancha, desça o peito e suba em onda até o cachorro|wave unload animal flow
`);
  serie("", { g: "ct", sec: "", eq: "pc", tipo: "C", reg: "r", pos: "Treine em um colchão ou na grama, com espaço livre.", cuida: "Aprenda com alguém ao lado antes de tentar só." }, `
Estrelinha|2|Apoie uma mão de cada vez e passe as pernas pelo alto|cartwheel|||O corpo passa de cabeça para baixo.
Estrelinha Baixa|1|Apoie as mãos e passe as pernas dobradas, perto do chão|low bent leg cartwheel
Rolamento para a Frente|1|Agache, ponha as mãos no chão e role sobre os ombros|forward roll|O queixo fica colado no peito.
Rolamento de Ombro|1|Role em diagonal, de um ombro ao quadril oposto|shoulder roll parkour
Salto com Aterrissagem em Silêncio|0|Salte de um degrau baixo e pouse sem barulho|precision landing drill||||r|qu
Pré-Salto Mortal: Salto Grupado Alto|2|Salte e abrace os joelhos no ponto mais alto|high tuck set drill
Parada de Mão Tirando os Pés da Parede|2|De barriga para a parede, afaste um pé de cada vez|handstand toe pulls||Suba na parada de mão de barriga para a parede.|Risco de queda de cabeça para baixo.|r|om
Parada de Mão com Passo das Mãos|2|Dê passos pequenos com as mãos, perto da parede|handstand hand steps wall||Suba na parada de mão com os pés na parede.|Risco de queda de cabeça para baixo.|r|om
`);
  serie("", { g: "ct", sec: "", eq: "bc", tipo: "C", reg: "r", pos: "Escolha um banco firme e baixo, com espaço livre depois dele.", cuida: "Aprenda com alguém ao lado antes de tentar só." }, `
Passada de Gato sobre o Banco|2|Apoie as mãos no banco e passe os pés entre elas|kong vault bench|||Você pode prender o pé e cair.
Passagem de Lado sobre o Banco|1|Apoie uma mão e passe as pernas de lado|safety vault bench
`);
  delete B.ferramentas;
})();
