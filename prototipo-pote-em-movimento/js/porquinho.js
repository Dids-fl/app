/* ---------- porquinho ----------
   O mesmo em todo o app: patinhas soltas e tênis. No cadastro ele faz os movimentos abaixo; nas outras telas, porco() (no fim do arquivo)
   desenha a pose, e o CSS (.vivo) dá vida a ela. Cada movimento é uma função do tempo (0 a 1): o mesmo t desenha sempre a mesma pose, e t = 1 é a pose parada.
   Usa tenis, halter, potinho e ONG_SIMB, de desenhos.js */
const PORQ = (() => {
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-k)**3,ei=k=>k*k,eio=k=>k<.5?4*k**3:1-(-2*k+2)**3/2,f1=v=>v.toFixed(2),sob=k=>k<=0||k>=1?0:Math.sin(k*Math.PI);
const L2="var(--pele2)",TI="var(--tinta)";
const linha=(d,w=4.5,c=TI)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* trilhas: [[ms,valor,ritmo],...]. Cada canal tem o seu tempo; o estado sai só de t */
const RIT={l:k=>k,o:eo,i:ei,io:k=>k<.5?2*k*k:1-(-2*k+2)**2/2,b:k=>1+2.2*(k-1)**3+1.2*(k-1)**2};
const mx=(a,b,k)=>typeof a==="number"?a+(b-a)*k:Array.isArray(a)?a.map((v,i)=>mx(v,b[i],k)):Object.fromEntries(Object.keys(a).map(c=>[c,mx(a[c],b[c],k)]));
const tr=(t,p)=>{if(t<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(t<p[i][0])return mx(p[i-1][1],p[i][1],RIT[p[i][2]||"io"](sg(t,p[i-1][0],p[i][0])));return p[p.length-1][1]};
/* curva contínua por todos os pontos, sem parar em cada um e sem passar do valor deles */
const su=(t,p)=>{const n=p.length-1;if(t<=p[0][0])return p[0][1];if(t>=p[n][0])return p[n][1];let i=0;while(t>=p[i+1][0])i++;
 const inc=j=>(p[j+1][1]-p[j][1])/(p[j+1][0]-p[j][0]),m=j=>{if(!j||j===n)return 0;const a=inc(j-1),b=inc(j);return a*b<=0?0:2*a*b/(a+b)};
 const h=p[i+1][0]-p[i][0],k=(t-p[i][0])/h,q=k*k,c=q*k;return (2*c-3*q+1)*p[i][1]+(c-2*q+k)*h*m(i)+(3*q-2*c)*p[i+1][1]+(c-q)*h*m(i+1)};
const bate=(t,c,l)=>{const d=Math.abs(t-c)/l;return d>=1?0:(1+Math.cos(d*Math.PI))/2};
/* rosto: e,d pálpebras (0 fecha, 1 abre); q pálpebra de baixo; h fecha sorrindo; o olhar; se,sd sobrancelhas [altura, ponta de dentro, arco]; w,c,t,a boca [largura, curva, torta, abertura]; g dentes cerrados */
const R=(x={})=>({e:.95,d:.95,q:0,h:0,o:[0,0],se:[0,1,2],sd:[0,1,2],w:8,c:3,t:1,a:0,g:0,...x});
const F={calmo:R(),foco:R({e:.76,d:.76,q:.05,se:[2.5,4.5,.5],sd:[2.5,4.5,.5],w:6.5,c:.5,t:.6}),
 forca:R({e:.44,d:.44,q:.2,se:[4.5,5,-1],sd:[4.5,5,-1],w:10,c:0,t:0,g:1}),
 orgulho:R({e:.82,d:.82,q:.1,se:[-1.5,0,3],sd:[-3.5,-.5,4],w:9.5,c:4,t:2.2}),
 alegre:R({e:.95,d:.95,q:.13,se:[-3.5,0,4],sd:[-3.5,0,4],w:13.5,c:4,t:.4,a:3.8}),
 duvida:R({e:.86,d:1,se:[1,2,0],sd:[-6,-1,4.5],w:6,c:-1.5,t:-1.8}),
 sono:R({e:.28,d:.28,se:[0,-2,2],sd:[0,-2,2],w:6,c:-1,t:0})};
const ver=(f,x,y)=>({...f,o:[x,y]});
let PIS=1,RESP=0;
/* olho fechado que o CSS mostra por um instante, para piscar */
const PALP=[38,72].map(x=>`<g class="palp"><ellipse cx="${x}" cy="54" rx="14" ry="13" fill="var(--pele)"/>${linha(`M${x-9} 55q9 5 18 0`)}</g>`).join("");
function rosto(f,vivo){
 const olho1=(x,ab,m)=>{const cy=54,rx=10,ry=9.5,a=ab*PIS,cor="var(--pele)";
  if(a<.1)return linha(`M${x-9} ${cy+(f.h>.5?2:1)}q9 ${f.h>.5?-7:5} 18 0`);
  const tampa=(y,cima)=>{const s=cl((y-cy)/(ry+.8),-.999,.999),w=(rx+.8)*Math.sqrt(1-s*s),g=cima?s>0:s<0;return `<path d="M${f1(x-w)} ${f1(y)}A${rx+.8} ${ry+.8} 0 ${+g} ${+cima} ${f1(x+w)} ${f1(y)}Q${x} ${f1(y+(cima?-2.5:-4.5))} ${f1(x-w)} ${f1(y)}z" fill="${cor}"/>`+(cima?linha(`M${f1(x-w)} ${f1(y)}Q${x} ${f1(y-2.5)} ${f1(x+w)} ${f1(y)}`,3):"")};
  const [vx,vy]=[(m?-1.6:1.6)+f.o[0]*.75,.8+f.o[1]*.75],vd=Math.min(1,3.3/(Math.hypot(vx,vy*1.1)||1)),px=x+vx*vd,py=cy+vy*vd,yc=cy+ry-a*(2*ry),yb=cy+ry-f.q*2*ry;
  return `<ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>${vivo?'<g class="pup">':""}<circle cx="${f1(px)}" cy="${f1(py)}" r="6" fill="${TI}"/><circle cx="${f1(px+2)}" cy="${f1(py-2.2)}" r="1.900" fill="#fff"/>${vivo?"</g>":""}`+(f.q*PIS>.02&&a>.1?tampa(Math.max(yb,yc+2),0):"")+(a<.97?tampa(yc,1):"")};
 const s=([y,i,c],m)=>{const X=v=>m?110-v:v;return linha(`M${X(28)} ${f1(41+y)}Q${X(37.5)} ${f1(41+y+i/2-c)} ${X(47)} ${f1(41+y+i)}`)};
 let b;const [x1,x2,y1,y2]=[55-f.w,55+f.w,86+f.t/2,86-f.t];
 if(f.g>.35){const h=2.5+6*f.g;b=`<rect x="${f1(55-f.w-1)}" y="${f1(86-h/2)}" width="${f1(2*f.w+2)}" height="${f1(h)}" rx="${f1(Math.min(4,h/2))}" fill="${TI}"/>`+(h>6?`<rect x="${f1(57-f.w)}" y="${f1(88-h/2)}" width="${f1(2*f.w-4)}" height="${f1(h-4)}" rx="1.500" fill="#fff"/><path d="M52 ${f1(88-h/2)}v${f1(h-4)}M58 ${f1(88-h/2)}v${f1(h-4)}" stroke="${TI}" stroke-width="1.200"/>`:"")}
 else if(f.a>.6)b=`<path d="M${f1(x1)} ${f1(y1-2)}Q55 ${f1(85+f.c*.5)} ${f1(x2)} ${f1(y2-2)}Q55 ${f1(86+f.c+f.a*2.4)} ${f1(x1)} ${f1(y1-2)}z" fill="${TI}" stroke="${TI}" stroke-width="3" stroke-linejoin="round"/>`+(f.a>2.5?linha(`M${f1(x1+3)} ${f1(85.8)}Q55 ${f1(87+f.c*.5)} ${f1(x2-3)} ${f1(85)}`,2,"#fff"):"");
 else b=linha(`M${f1(x1)} ${f1(y1)}Q55 ${f1(86+f.c*1.5)} ${f1(x2)} ${f1(y2)}`,3.2);
 return olho1(38,f.e,0)+olho1(72,f.d,1)+(vivo&&f.e>.1?PALP:"")+s(f.se,0)+s(f.sd,1)+`<ellipse cx="55" cy="70" rx="15" ry="10.500" fill="${L2}"/><ellipse cx="55" cy="66.500" rx="9" ry="3" fill="#fff" opacity=".3"/><ellipse cx="50" cy="71" rx="2.600" ry="4" fill="${TI}"/><ellipse cx="60" cy="71" rx="2.600" ry="4" fill="${TI}"/>`+b}
/* camadas: sombra, atrás, tênis, corpo com orelhas, rosto, objeto, mãos. x,y,r mexem só o corpo; o tênis fica no chão, salvo em pes.
   As mãos têm contorno porque, na frente do corpo, a cor delas quase some. vivo: põe as classes que o CSS anima */
function porq({x=0,y=0,sy=1,r=0,f=F.calmo,or=0,E=[-10,60],D=[120,60],pes,ar=0,fy=0,fx1=0,atras="",obj="",fx="",dentro="",vivo=false}={}){
 sy+=RESP;const sx=1+(1-sy)*.7,e=1-cl(-ar/60,0,.5),k=c=>vivo?` class="${c}"`:"",mao=(h,c)=>`<circle${k("mao "+c)} cx="${f1(h[0])}" cy="${f1(h[1])}" r="9.500" fill="${L2}" stroke="var(--pele3)" stroke-width="1.700"/>`;
 const pe=([a,yy,g,v=1])=>`<g transform="translate(${f1(a)} ${f1(yy)}) rotate(${f1(g)}) scale(${v*.82} .82) translate(-20 -31)">${tenis(0,0)}</g>`;
 const ore=(d,g,c,l)=>`<path${k("ore "+l)} d="${d}" fill="${L2}" transform="rotate(${f1(g)} ${c} 22)"/>`;
 return `<ellipse${k("sb")} cx="${f1(55+x*.6)}" cy="100" rx="${f1(40*e)}" ry="${f1(4*e)}" fill="#000" opacity=".22"/>${atras}${vivo?'<g class="pc">':""}${(pes||[[35,100+ar,0,-1],[75,100+ar,0]]).map(pe).join("")}<g transform="translate(${f1(55+x)} ${f1(91+y+ar)}) rotate(${f1(r)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-55 -99)">${ore("M20 30Q8 2 38 12z",-or,28,"e")}${ore("M90 30Q102 2 72 12z",or,82,"d")}<path d="M55 10C89 10 106 34 106 58S86 94 55 94 4 82 4 58 21 10 55 10z" fill="var(--pele)"/>${dentro}<ellipse cx="55" cy="82" rx="30" ry="11" fill="#fff" opacity=".22"/>${linha("M24 20Q40 12 56 12",5,"#fff").replace("/>",' opacity=".35"/>')}<g transform="translate(${f1(fx1)} ${f1(fy)})">${rosto(f,vivo)}</g></g>${obj}${mao(E,"e")}${mao(D,"d")}${vivo?"</g>":""}${fx}`}
const FE="var(--ferro)";
const barraP=(y,ds,lag=0)=>`<rect x="-29" y="${f1(y-2.5)}" width="168" height="5" rx="2.500" fill="${FE}"/>${ds.map(([x,w,h,c])=>[x,110-x-w].map(v=>`<rect x="${v}" y="${f1(y-h/2+lag)}" width="${w}" height="${h}" rx="4" fill="${c||FE}"/>`).join("")).join("")}`;
const peso=(x,y,e=.38,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${e}) translate(-44 -15.500)">${halter(0,0)}</g>`;
const ANILHAS=[[-34,7,22],[-26,10,32,"var(--dado-f)"],[-15,4,14]];
const kettle=(x,y)=>`<g transform="translate(${f1(x)} ${f1(y)})"><path d="M-11-24C-19-48 19-48 11-24" fill="none" stroke="${FE}" stroke-width="7" stroke-linecap="round"/><path d="M0-31C15-31 21-19 21-10 21-4 17 0 12 0H-12C-17 0-21-4-21-10-21-19-15-31 0-31z" fill="${FE}"/><circle cx="0" cy="-14" r="8" fill="var(--dado-f)"/></g>`;
const linhas=(x,y)=>linha(`M${f1(x+13)} ${f1(y-9)}q5 4 5 10M${f1(x-13)} ${f1(y-9)}q-1-6 3-10`,3.5,"var(--txt2)");
const estrela=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${f1(s)})" d="M0-6Q1-1 6 0 1 1 0 6-1 1-6 0-1-1 0-6z" fill="var(--ambar)"/>`;
/* levantamento de frente. k(t): 1 no chão, 0 em pé. As anilhas atrasam em relação à barra */
const CHAO=84,altB=k=>k>1?CHAO:mix(68,CHAO,k);
const barraC=(t,kt,f,o={})=>{const k=kt(t),b=altB(k),lag=(altB(kt(t-55))-b)*.45,h=cl((CHAO-b)/19);
 return porq({y:mix(-4,0,cl(k)),sy:1-.11*k,fy:mix(-18,-7,cl(k)),f,or:(kt(t)-kt(t-90))*16,E:[5,b],D:[105,b],
 atras:[-22,132].map(x=>`<ellipse cx="${x}" cy="100" rx="${f1(15-5*h)}" ry="${f1(3.500-h)}" fill="#000" opacity=".22"/>`).join(""),
 obj:linha(`M13 ${f1(b+5)}H97`,4,"#000").replace("/>",' opacity=".13"/>')+barraP(b,ANILHAS,Math.min(lag,CHAO-b)),...o})};
const DUR={massa:2500,podio:2600,forca:2300,corda:2300,sol:2200,corre:2300,nunca:2600,volta:2300,menos:2500,mais:2600};
/* quanto da pose final já está no corpo. Com volta, o movimento sai dessa mesma pose, sem salto ao tocar */
const firma=(t,D,a,volta)=>eio(sg(t,D*a,D*.86))+(volta?1-eio(sg(t,0,280)):0);
/* ganhar massa: a cabeça de sempre num corpo de fisiculturista, desenhado em volta de x = 0.
   sobe e dobra: ombro e cotovelo, 1 na pose; o cotovelo fica sempre dobrado; bi: bíceps cheio; pe: quanto cada lado do peito saltou; y: o tronco abaixa */
const P1="var(--pele)",L3="var(--pele3)",sh=(d,c=P1,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`,risco=(d,w=1.6)=>linha(d,w,L3),dois=s=>`<g>${s}</g><g transform="scale(-1 1)">${s}</g>`;
const cabeca=o=>porq({pes:[],...o}).replace(/^<ellipse[^>]*>/,"").replace(/<circle cx="[^"]*" cy="[^"]*" r="9\.500"[^>]*>/g,"");
const PERNA=sh("M2 112L31 108C43 118 45 134 34 146C39 152 37 162 28 170H15C10 163 10 154 12 147C5 138 1 126 2 112z")+sh("M31 108C43 118 45 134 34 146C36 134 36 120 31 108zM34 146C39 152 37 162 28 170H24C31 162 33 154 30 147z",L2,.75)+risco("M22 137C21 140 21 142 23 145")
 +`<g transform="translate(12 149.650) scale(.85)">${tenis(0,0)}</g>`;
const SHORTS=`<path d="M0 109H26.500C38 112 47 122 50 141Q28 149 3.500 145L0 126z" fill="var(--dado-f)"/><path d="M35 114.500Q43.500 124 45 142.500" fill="none" stroke="#fff" stroke-width="2.200" opacity=".75"/>`;
function forte({sobe=1,dobra=1,bi=1,pe=[0,0],y=0,f=F.orgulho,or=0,r=0}={}){
 const g=8*(1-bi),braco=`<g transform="rotate(${f1(52*(1-sobe))} 46 62)">${sh(`M44 54C50 ${f1(34+g)} 76 ${f1(26+g)} 88 48C95 58 92 70 84 76C72 88 54 86 42 76z`)}${sh("M92 62C92 72 86 76 80 79C68 87 54 85 42 76C58 78 76 76 92 62z",L2,.8)}${risco(`M63 ${f1(42+g)}C67 ${f1(37+g)} 72 ${f1(37+g)} 76 ${f1(40+g)}`)}
 <g transform="rotate(${f1(112*(1-dobra))} 84 65)">${sh("M73 60C70 48 75 36 80 20L94 18C106 32 109 52 98 66C91 76 76 76 73 60z")}${sh("M94 18C106 32 109 52 98 66C95 69 92 70 89 70C99 56 99 38 89 19z",L2,.75)}${risco("M84 36C81 44 81 50 84 56")}<circle cx="87" cy="13" r="10.500" fill="${L2}" stroke="${L3}" stroke-width="1.700"/>${risco("M82 9.500q3.500-2.500 7 0M81.500 14q3.500-2 7 0",1.4)}</g></g>${sh("M24 52C34 40 54 40 60 54C64 68 56 78 47 80C38 76 30 66 24 52z")}${sh("M60 54C64 68 56 78 47 80C44 79 42 77 40 75C52 73 57 64 56 48z",L2,.75)}${risco("M46 50C50 57 50 63 47 69")}`;
 const peito=k=>`<g transform="translate(0 ${f1(-3.500*k)})">${sh("M0 60C10 52 34 50 43 60C47 74 40 88 24 91C12 92 4 88 0 84z",L2)}${sh("M1.200 57C12 49 34 48 42 57C46 70 39 83 24 86C12 87 4 84 1.200 80z")}</g>`;
 return `<ellipse cx="0" cy="176" rx="66" ry="5" fill="#000" opacity=".22"/>${dois(PERNA)}<g transform="translate(0 ${f1(y)}) rotate(${f1(r)} 0 112) translate(0 112) scale(1 ${(1+RESP).toFixed(4)}) translate(0 -112)">`
  +dois(sh("M0 42H26C44 50 54 64 53 82C50 96 34 100 27 116H0z",L2)+sh("M0 22C24 24 32 40 46 50L0 62z")+sh("M30 34C36 42 40 46 48 50L36 52C34 46 32 40 30 34z",L2,.7)+sh("M0 40H22C40 46 50 60 49 78C46 94 30 98 25 116H0z")+sh("M49 78C46 94 30 98 25 116H18C22 100 34 92 40 80z",L2,.7))
  +dois(sh("M0 86H17C21 96 19 108 15 118H0z",L2,.85)+[[91,13],[99.5,12.5],[108,11.5]].map(([a,w])=>`<rect x="1.200" y="${a-3.7}" width="${w}" height="7.400" rx="3.200" fill="${P1}"/>`).join(""))
  +dois(SHORTS)+`<path d="M-26.500 110.500H26.500" stroke="#fff" stroke-width="3" opacity=".55"/>`
  +`${peito(pe[0])}<g transform="scale(-1 1)">${peito(pe[1])}</g>${dois(braco)}${risco("M0 66V83",1.8)}<clipPath id="cptrap"><path d="M-60 56L-46 50C-32 40-24 24 0 22C24 24 32 40 46 50L60 56V90H-60z"/></clipPath><g clip-path="url(#cptrap)">${sh("M-34.500 33C-33 49 -22 58.800 0 58.800S33 49 34.500 33z",L2,.8)}</g>`
  +`<g transform="translate(0 -11) scale(.72) translate(-55 0)">${cabeca({f,or})}</g></g>`}
/* treinar para competição: o degrau do meio sobe debaixo dele. d: quanto o degrau está baixo */
const TROFEU=`<path d="M-15-33C-28-34-27-15-11-14M15-33C28-34 27-15 11-14" fill="none" stroke="var(--ambar)" stroke-width="4.500"/><path d="M-17-39H17C17-20 12-10 0-9C-12-10-17-20-17-39z" fill="var(--ambar)"/><path d="M-11-34C-11-23-9-17-5-14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><path d="M-3.500-10H3.500V-3H-3.500z" fill="#C98A10"/><rect x="-11" y="-4" width="22" height="7" rx="2.500" fill="#C98A10"/><path transform="translate(0 -26) scale(1.150)" d="M0-6L1.800-2 6-1.800 2.800 1 3.800 5.200 0 2.900-3.800 5.200-2.800 1-6-1.800-1.800-2z" fill="#fff"/>`;
const CONFETE=[[-30,-18,20,"--dado"],[-14,-38,-30,"--calor"],[128,-34,35,"--dado"],[142,-14,-20,"--ambar"],[-40,8,-15,"--ambar"],[150,14,25,"--calor"],[8,-34,10,"--ambar"],[104,-40,-25,"--calor"]];
function podio({d=0,ar=0,sy=1,m=0,f=F.alegre,or=0,c=1}={}){
 const num=(x,y,n,e,cor)=>`<g transform="translate(${x} ${f1(y)}) scale(${e})">${linha(["M-3-6L1-9V0","M-3.500-6.500C-3-10 3.500-10 3.500-6.500C3.500-4 0-2.500-3.500 0H3.500","M-3-9H3L0-5.500C5-5.500 4.500 0 0 0C-2 0-3-.5-3.500-1.500"][n-1],2.4,`var(${cor})`)}</g>`,h=-7+m,topo=100+d;
 /* o confete sai de trás dele, passa do lugar e desce devagar até parar */
 const papel=([x,y,r,cor],i)=>{const k=cl(c*1.35-i*.045),q=eo(cl(k*1.6)),b=22*sob(cl(k*1.1-.1));return `<rect x="-3.500" y="-2" width="7" height="4" rx="1.500" transform="translate(${f1(mix(55,x,q))} ${f1(mix(20,y,q)-b)}) rotate(${f1(r+(1-k)*420*(i%2?1:-1))})" fill="var(${cor})" opacity="${cl(k*6).toFixed(2)}"/>`};
 return `<ellipse cx="55" cy="136" rx="98" ry="5" fill="#000" opacity=".22"/><path d="M-41 118q0-4 4-4H12V136H-41z" fill="var(--ferro)"/><path d="M98 122h49q4 0 4 4V136H98z" fill="var(--ferro)"/>${num(-16,130.5,2,1,"--sup")}${num(126,133.5,3,.82,"--sup")}<clipPath id="cpdeg"><path d="M0 60H110V136H0z"/></clipPath><g clip-path="url(#cpdeg)"><path d="M6 ${f1(topo+4)}q0-4 4-4H100q4 0 4 4V${f1(topo+36)}H6z" fill="var(--dado-f)"/><rect x="6" y="${f1(topo)}" width="98" height="6" rx="3" fill="#fff" opacity=".35"/>${num(55,topo+28.5,1,1.9,"--txdado")}</g>${CONFETE.map(papel).join("")}`
  +`<g transform="translate(0 ${f1(d)})">${porq({ar,sy,f,or,E:[35,h+ar],D:[75,h+ar],pes:[[35,100+ar,0,-1],[75,100+ar,0]],obj:`<g transform="translate(55 ${f1(h+4+ar)}) scale(1.150)">${TROFEU}</g>`})}</g>`}
const MOV={
 /* abaixa um pouco os braços, sem desdobrar, toma impulso, sobe para a pose com força e dança o peito, um lado de cada vez */
 massa:t=>{const S1=u=>tr(u,[[0,1],[80,1],[430,.46,"io"],[800,.4],[1100,1.07,"o"],[1280,1,"io"]]),s=S1(t);
  return forte({sobe:s,dobra:tr(t,[[0,1],[120,1],[500,.97,"io"],[780,.96],[1040,1.04,"o"],[1280,1,"io"]]),bi:tr(t,[[0,1],[500,0],[900,.2],[1150,1.6,"o"],[1420,1]]),y:tr(t,[[0,0],[480,1],[740,4,"io"],[1040,-2.5,"o"],[1260,0,"io"]]),pe:[bate(t,1560,95)+bate(t,1940,95),bate(t,1750,95)+bate(t,2130,95)],r:1.2*(bate(t,1750,140)+bate(t,2130,140)-bate(t,1560,140)-bate(t,1940,140)),
   or:(S1(t-90)-s)*12,f:tr(t,[[0,F.orgulho],[260,ver(F.foco,0,2)],[780,ver(F.foco,0,2)],[1020,F.forca],[1320,F.forca],[1520,F.orgulho]])})},
 /* o degrau desce, ele agacha e salta; o degrau sobe, ele cai em cima e ergue o troféu */
 podio:t=>{const M=u=>tr(u,[[0,0],[380,7,"io"],[1120,7],[1420,-6,"o"],[1640,0,"io"]]),ar=-48*sob(sg(t,620,1130));
  return podio({d:tr(t,[[0,0],[380,36,"io"],[720,36],[980,0,"o"]]),ar:t<720?ar:ar*(1-.35*sg(t,720,1130)),sy:1-.11*bate(t,560,170)+.05*bate(t,800,160)-.1*bate(t,1190,120),m:M(t),or:(M(t-90)-M(t))*1.4,c:t<240?1-sg(t,0,240):sg(t,1180,2500),
   f:tr(t,[[0,F.alegre],[260,ver(F.foco,0,2)],[640,ver(F.foco,0,-3)],[1130,ver(F.foco,0,-3)],[1320,R({...F.alegre,e:0,d:0,h:1})],[1850,R({...F.alegre,e:0,d:0,h:1})],[2050,F.alegre]])})},
 /* desce com controle, firma, empurra rápido, segura */
 forca:t=>barraC(t,u=>tr(u,[[0,0],[120,-.06],[720,1.02,"io"],[930,1.1,"o"],[1060,.82,"i"],[1260,-.14,"o"],[1560,0,"io"]]),tr(t,[[0,F.orgulho],[180,ver(F.foco,0,3)],[760,ver(F.foco,0,3)],[940,F.forca],[1300,F.forca],[1600,F.orgulho]])),
 /* pulos baixos, de quem sabe pular corda; a corda para na frente do tênis */
 corda:t=>{const F1=firma(t,DUR.corda,.6,1),v=u=>tr(u,[[0,0],[160,-.05,"o"],[560,.55,"i"],[1440,2.45,"l"],[1900,3,"o"]]),p=v(t),J=q=>bate(q,1,.24)+bate(q,2,.24),h=J(p),ar=-10*h,m=34+66*Math.cos(2*Math.PI*p),an=2*Math.PI*p,g=t<1900&&t>160?1:0,my=62+ar*.5+2.5*g*Math.sin(an),mx1=2*g*Math.cos(an),c=(m-my/4)/.75,frac=((p%1)+1)%1,tras=frac>.002&&frac<.5,co=linha(`M${f1(-11-mx1)} ${f1(my)}C-29 ${f1(c)} 139 ${f1(c)} ${f1(121+mx1)} ${f1(my)}`,4,"var(--calor)");
  return porq({ar,x:-F1,r:-5*F1,pes:[[35-3*F1,100+ar,0,-1],[75+8*F1,100+ar-4*F1,-18*F1]],sy:1-.05*(bate(p,.72,.1)+bate(p,1.72,.1))-.07*(bate(p,1.27,.12)+bate(p,2.27,.12))+.02*h,or:9*(J(p-.09)-h),f:tr(t,[[0,F.alegre],[260,ver(F.foco,0,1)],[1750,ver(F.foco,0,1)],[2050,F.alegre]]),E:[-11-mx1,my],D:[121+mx1,my],atras:tras?co:"",obj:tras?"":co})},
 /* acorda: inspira, o sol sobe, os olhos abrem depois */
 sol:t=>{const F1=firma(t,DUR.sol,.35),n=tr(t,[[0,66],[420,72,"io"],[820,26,"o"],[1080,32,"io"]]),s=tr(t,[[0,34],[380,37],[980,20,"o"],[1250,25,"io"]]);
  return porq({pes:[[35-5*F1,100,0,-1],[75+5*F1,100,0]],sy:.05*F1+tr(t,[[0,.95],[420,.9],[780,1.05,"o"],[1050,.99],[1250,1]]),or:tr(t,[[0,-12],[520,-14],[900,6,"o"],[1200,0]]),fy:tr(t,[[0,3],[450,4],[800,-4,"o"],[1200,0]]),f:tr(t,[[0,F.sono],[480,R({...F.sono,e:.12,d:.12})],[800,R({e:1,d:1,se:[-5,0,4],sd:[-5,0,4],w:6,c:2})],[1150,R({e:1,d:1,se:[-4,0,4],sd:[-4,0,4],w:8,c:3})],[1420,F.alegre]]),E:[-8-4*F1,n-19*F1],D:[118+4*F1,tr(t-50,[[0,66],[420,72,"io"],[820,26,"o"],[1080,32,"io"]])-19*F1],
  atras:`<g transform="translate(55 ${f1(s)})"><circle r="44" fill="var(--ambar)"/>${Array.from({length:9},(_,i)=>{const z=tr(t,[[0,.001],[720+Math.abs(i-4)*55,.001],[980+Math.abs(i-4)*55,1,"b"]]);return `<rect x="-3" y="${f1(-49-9*z)}" width="6" height="${f1(9*z)}" rx="3" fill="var(--ambar)" transform="rotate(${-72+i*18})"/>`}).join("")}</g>`})},
 /* passada com contato e voo; os braços vão ao contrário das pernas */
 corre:t=>{const z=tr(t,[[0,0],[300,.05,"i"],[1800,.93,"l"],[2300,1,"o"]]),a=.3+10*Math.PI*z,vel=tr(t,[[0,0],[300,1],[1800,1],[2300,0]]),pe=(h,b)=>{const c=Math.cos(b),s=Math.sin(b);return [h+22*c,99-14*Math.max(0,-s)-(c<-.5?5:0),c<0?-c*40:-c*12]};
  return porq({sy:1+vel*(.07*Math.abs(Math.sin(a))-.045),y:-3-3.5*Math.abs(Math.sin(a)),r:tr(t,[[0,7],[260,2],[560,11,"o"],[1800,10],[2300,7]]),or:-5-3*Math.sin(2*a)*vel,f:tr(t,[[0,ver(F.foco,3,0)],[1900,ver(F.foco,3,0)],[2200,ver(F.orgulho,2.5,0)]]),fx1:3,E:[-6+10*Math.cos(a),60-7*Math.cos(a)],D:[122-7*Math.cos(a),50-9*Math.cos(a)],pes:[pe(46,a+Math.PI),pe(64,a)],atras:[[-10,18,20],[-14,34,14],[-12,76,12]].map(([x,y,w],i)=>{const q=(t/260+i*.37)%1,d=vel*q*12;return linha(`M${f1(x-d)} ${y}h${f1(-w*(1-.45*vel*q))}`,4,"var(--dado)")}).join("")})},
 /* olha primeiro, o corpo vai depois; coça; olha para você; volta ao halter */
 nunca:t=>{const g=t>980&&t<1560?3.5*Math.sin((t-980)/580*Math.PI*4):0,m=tr(t,[[0,[120,60]],[640,[121,64]],[960,[101,5],"o"]]),i=tr(t,[[0,0],[1000,0],[1240,1,"b"]]);
  return porq({sy:1-.05*bate(t,840,200)+.03*bate(t,1090,170)-.03*bate(t,1720,150),x:tr(t,[[0,0],[260,0],[620,-3,"o"]]),r:tr(t,[[0,0],[260,0],[620,-4,"o"],[1650,-4],[1850,-1.5],[2250,-1.5],[2500,-3]]),or:tr(t,[[0,0],[380,0],[700,7,"o"],[1000,0]]),f:tr(t,[[0,F.calmo],[160,F.calmo],[260,ver(F.calmo,-4,3),"o"],[820,ver(F.calmo,-4,3)],[1080,ver(F.duvida,-4,3)],[1650,ver(F.duvida,-4,3)],[1760,ver(F.duvida,0,0),"o"],[2250,ver(F.duvida,0,0)],[2380,ver(F.duvida,-4,3),"o"]]),E:[-10,60],D:[m[0]+g,m[1]],obj:peso(-14,92,.5),fx:`<g transform="translate(126 ${f1(-6-4*i)}) scale(${(.7+.3*i).toFixed(2)})" opacity="${cl(i).toFixed(2)}">${linha("M-7-8a7.500 7.500 0 1 1 10 8q-3 2-3 6",4.5,"var(--txt2)")}<circle cx="0" cy="13.500" r="3" fill="var(--txt2)"/></g>`})},
 /* chega em dois passos, pousa a bolsa e cumprimenta com o queixo */
 volta:t=>{const F1=firma(t,DUR.volta,.3),x=tr(t,[[0,-14],[260,-7,"io"],[520,0,"io"]]),bo=tr(t,[[0,-9],[520,-9],[680,0,"i"],[740,-1.5,"o"],[820,0,"i"]]),pa=(b,ini)=>{const k=sg(t,ini,ini+260);return [b-14*(1-eio(k)),100-6*sob(k),-8*sob(k)]},w=t>980&&t<1720?11*Math.sin((t-980)/740*Math.PI*4)*(1-.45*sg(t,980,1720)):0,m=tr(t,[[0,[120+x,60]],[620,[120,62]],[940,[119,18],"b"]]),B=-13+x;
  return porq({x:x-2*F1,y:-2*(bate(t,130,130)+bate(t,390,130)),sy:1-.05*bate(t,700,110),r:-5*F1+tr(t,[[0,4],[520,3],[700,-2],[1000,3,"o"]])+w*.12,fy:tr(t,[[0,0],[760,2],[900,-5,"o"],[1150,0]]),or:tr(t,[[0,-6],[520,4,"o"],[800,-5],[1050,0]]),f:tr(t,[[0,ver(F.calmo,2,0)],[540,ver(F.calmo,-3,3)],[760,ver(F.calmo,0,0)],[940,F.alegre],[1800,F.alegre]]),E:[B,71+bo],D:[m[0]+w,m[1]+Math.abs(w)*.15],pes:[[...pa(35,260),-1],pa(75,0)],
  obj:`<g transform="translate(${f1(B)} ${f1(bo)}) rotate(${f1(t<680?(t<260?5:-4)*Math.sin(t/80)*.7:0)} 0 71)">${linha("M-10 83Q0 60 10 83",3.5,FE)}<rect x="-20" y="80" width="40" height="19" rx="8" fill="var(--calor)"/><path d="M-10 80v19M10 80v19" stroke="#fff" stroke-width="3" opacity=".55"/></g>`,fx:t>920?linhas(119,18):""})},
 /* rosca alternada: sobe rápido, desce devagar; o olhar acompanha */
 menos:t=>{const F1=firma(t,DUR.menos,.6,1),A=u=>tr(u,[[0,0],[560,0],[880,1.04,"o"],[1050,1],[1600,0,"io"]]),B=u=>tr(u,[[0,1],[480,0,"io"],[1450,0],[1780,1.04,"o"],[1960,1]]),e=A(t),d=B(t),arco=k=>5*sob(cl(k));
  const E=[-13-arco(e),mix(72,36,e)],D=[120+arco(d),mix(72,36,d)];return porq({x:1.5*(e-d)-4*F1,r:-1.6*(e-d)-4*F1,sy:1+.015*(e+d-1),or:(A(t-90)-e+B(t-90)-d)*-10,f:tr(t,[[0,ver(F.calmo,2,0)],[420,ver(F.foco,0,3)],[600,ver(F.foco,-3.5,2)],[900,ver(F.foco,-3.5,-1)],[1350,ver(F.foco,0,1)],[1500,ver(F.foco,3.5,2)],[1800,ver(F.foco,3.5,-1)],[2150,ver(F.calmo,2,0)]]),E,D,obj:peso(...E,.46,f1(10*e-5))+peso(...D,.46,f1(5-10*d))})},
 /* puxa o peso grande sem esforço aparente, segura olhando para você, pousa */
 mais:t=>{const F1=firma(t,DUR.mais,.6,1),L=u=>tr(u,[[0,0],[480,0],[600,.12,"i"],[860,1.05,"o"],[1040,1],[1480,1],[1780,0,"i"]]),l=L(t),k=tr(t,[[0,0],[420,1],[620,1],[860,-.3,"o"],[1100,0],[1760,0],[1850,.8,"o"],[2100,0]]),X=121+4*sob(cl(l)),Y=99-34*l,z=tr(t,[[0,0],[1950,0],[2200,1,"b"]]);
  return porq({x:-3*l-5*F1,pes:[[35-7*F1,100,0,-1],[75+2*F1,100,0]],r:-8*F1+tr(t,[[0,0],[420,3],[860,-3,"o"],[1480,-2],[1800,1],[2100,0]]),sy:1-.07*k,or:(L(t-90)-l)*14,f:tr(t,[[0,F.orgulho],[200,ver(F.foco,4,3)],[560,ver(F.foco,4,3)],[680,R({...F.foco,g:0,c:-1})],[960,ver(F.orgulho,0,0)],[1480,ver(F.orgulho,0,0)],[1600,ver(F.orgulho,4,2)],[1950,ver(F.orgulho,0,0)],[2060,R({...F.orgulho,e:0,h:1,se:[1,1,3]}),"o"],[2260,R({...F.orgulho,e:0,h:1,se:[1,1,3]})],[2400,F.orgulho]]),E:[-10+F1,60-3*l-6*F1],D:[X,Y-41],atras:`<ellipse cx="121" cy="100" rx="${f1(20-7*l)}" ry="${f1(3.500-1.200*l)}" fill="#000" opacity=".22"/>`,obj:kettle(X,Y),fx:z>.02?estrela(138,36,1.1*z)+estrela(128,22,.7*z):""})}
};
const POSE=Object.fromEntries(Object.entries(MOV).map(([k,f])=>[k,t=>f(t*DUR[k])]));
/* o corpo inteiro e o pódio pedem um quadro mais alto */
const VISTA={massa:"-110 -20 220 200",podio:"-55 -60 220 200"};
const quadro=(c,p)=>`<svg viewBox="${VISTA[p]||"-36 -34 182 139"}" aria-hidden="true">${c}</svg>`;
const CORA='<path d="M294 99c-4-4-11-8-11-14a6 6 0 0 1 11-3.500 6 6 0 0 1 11 3.500c0 6-7 10-11 14z"/>';
/* parado, o pote é o mesmo texto do quadro anterior. Um resto que arredonda para zero já é pote vazio: senão as últimas moedas ficavam no fundo */
let poVez="",poFeito="";
const potin=(h,sq=0,pulso=1)=>{if(h<.05)h=0;const ch=[h.toFixed(1),sq.toFixed(3),pulso.toFixed(3)].join();if(ch===poVez)return poFeito;let p=potinho(h).replace(/<text[^]*?<\/text>/,"").replace(/<circle id="moeda"[^>]*>/,"").replace(/<g fill="var\(--pata\)">[^]*?<\/g>/,`<g fill="var(--pata)" transform="translate(294 89) scale(${pulso.toFixed(3)}) translate(-294 -89)">${CORA}</g>`);if(!h)p=p.replace(/<g id="moe"[^]*?<\/g>/,"");poVez=ch;return poFeito=`<g transform="translate(-84 35) translate(294 123) scale(${(1+sq).toFixed(3)} ${(1-sq).toFixed(3)}) translate(-294 -123)">${p}</g>`};
/* a abertura roda sozinha, em círculo: dois levantamentos, uma moeda em cada um, e a virada do mês. A folha velha enrola, se solta do
   calendário e some no ar; a doação sai do pote e ele recomeça vazio. u: instante dentro da volta; n: quantas voltas já deu */
const REP=2600,VIRA=2*REP,VOLTA=VIRA+3300,MOEDA=15;
const kaC=u=>u>=VIRA||u<0?1:su(u%REP,[[0,1],[260,1],[560,1.09],[860,.8],[1200,-.1],[1500,0],[1950,0],[2550,1],[REP,1]]);
const caiMoeda=m=>`<ellipse opacity="${+(m>0&&m<1)}" cx="222" cy="${f1(mix(2,60,m*m))}" rx="${f1(2+6*Math.abs(Math.cos(m*5)))}" ry="8" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="2"/>`;
const mesCurto=k=>{const m=MESES[(+MES_ISO.slice(5)-1+k)%12];return m[0].toUpperCase()+m.slice(1,3)};
const pagina=(tx,o=1)=>`<rect x="138" y="-28" width="44" height="34" rx="5" fill="#fff" stroke="${TI}" stroke-width="2.500"/><text x="160" y="-5" text-anchor="middle" fill="${TI}" opacity="${o.toFixed(2)}" style="font:700 15px var(--f-placar)">${tx}</text>`;
/* a folha de papel, presa em cima: a dobra fica perto do topo e um canto sobe antes do outro. c: quanto a ponta de baixo virou, em radianos */
const CORTES=[0,.05,.1,.16,.22,.29,.37,.46,.56,.66,.76,.85,.92,.97,1],LF=31;
const borda=(c,lado)=>{let y=0,z=0;return CORTES.map((s,i)=>{if(i){const a=CORTES[i-1],m=(a+s)/2,g=c*(1-(1-m)**3);y+=(s-a)*LF*Math.cos(g);z+=(s-a)*LF*Math.sin(g)}const b=(1-s)*LF,canto=b<5?5-Math.sqrt(25-(5-b)**2):0;return [lado*(22-canto)/(1-z/140),y]})};
function folha(tx,c,dif,o=1){const e=borda(c-dif,-1),d=borda(c+dif,1),v=CORTES.findIndex((s,i)=>i&&c*(1-(1-s)**3)>Math.PI/2),vira=v<0?CORTES.length:v,meio=Math.cos(c*.85),k=7;
 const forma=(a,b)=>b-a>1?"M"+[...e.slice(a,b),...d.slice(a,b).reverse()].map(([x,y])=>`${f1(x)} ${f1(y)}`).join("L")+"z":"M0 0",lado=(p,cor)=>`<path d="${p}" fill="${cor}" stroke="${TI}" stroke-width="2.500" stroke-linejoin="round"/>`;
 const gira=Math.atan2(d[k][1]-e[k][1],d[k][0]-e[k][0])*180/Math.PI;
 return lado(forma(0,vira+1),"#fff")+`<text transform="translate(0 ${f1((e[k][1]+d[k][1])/2)}) rotate(${f1(gira)}) scale(1 ${Math.max(.01,meio).toFixed(3)})" y="5.700" text-anchor="middle" fill="${TI}" opacity="${(o*cl(meio*4)).toFixed(2)}" style="font:700 15px var(--f-placar)">${tx}</text>`+lado(vira<CORTES.length?forma(vira,CORTES.length):"M0 0","#DBDBDB")}
/* vira por cima do calendário, solta, desvira no ar com o mês antigo à vista, plana para a esquerda e se desfaz */
function voa(z,tx){if(z<=250||z>=2850)return"";
 const c=su(z,[[250,0],[1050,2.5],[1200,2.6],[1850,.35],[2300,-.45],[2850,.35]]),dif=su(z,[[250,0],[600,.32],[1050,.12],[1500,-.2],[2000,.12],[2850,0]]),d=su(z,[[1000,0],[1500,.36],[2150,.7],[2850,1]]),y=su(z,[[1000,0],[1450,-9],[2150,8],[2850,0]]),r=su(z,[[1000,0],[1500,-12],[2150,12],[2850,-2]]),o=1-su(z,[[1800,0],[2850,1]]);
 return `<g opacity="${o.toFixed(3)}" transform="translate(${f1(160-108*d)} ${f1(-25+y)}) rotate(${f1(r)}) scale(${(1-.18*d).toFixed(3)})">${folha(tx,c,dif,z<1200?1-sg(z,470,600):1)}</g>`}
/* um mês por vez: o antigo some quando a dobra chega nele, e o novo só aparece depois que a folha passou */
const folhinha=(z,n)=>`${pagina(mesCurto(z>250?n+1:n),z>250?sg(z,780,940):1)}<rect x="138" y="-35" width="44" height="10" rx="4" fill="var(--dado-f)" stroke="${TI}" stroke-width="2.500"/>${voa(z,mesCurto(n))}`;
/* a moeda gira de lado e volta como coração */
const sai=z=>[0,1,2,3].map(i=>{const k=sg(z,1450+i*150,2450+i*150),x=222+[-9,7,-2,11][i]+3*Math.sin(k*5+i),y=mix(16,-38,eio(k)*.4+k*.6),g=Math.cos(cl(k/.6)*Math.PI),l=Math.max(.04,Math.abs(g)).toFixed(3);
 return `<g opacity="${(cl(k*8)*cl((1-k)*3)).toFixed(3)}" transform="translate(${f1(x)} ${f1(y)}) scale(${l} 1)"><circle r="6" opacity="${+(g>0)}" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="2"/><g opacity="${+(g<=0)}" fill="var(--pata)" transform="scale(.75) translate(-294 -90)">${CORA}</g></g>`}).join("");
function abertura(u=0,n=0){const mes=u>=VIRA,t=mes?0:u%REP,z=u-VIRA,b=mes?0:MOEDA*Math.floor(u/REP);
 const pg=mes?su(z,[[0,2*MOEDA],[1450,2*MOEDA],[2450,0]]):su(t,[[0,b],[1880,b],[2170,b+MOEDA+1.5],[2420,b+MOEDA]]),q=mes?0:su(t,[[0,0],[1850,0],[1950,.05],[2090,-.02],[2260,0]]),co=1+.16*(mes?bate(z,1500,260):bate(t,2060,200));
 const f=mes?tr(z,[[0,ver(F.foco,0,2)],[320,ver(F.calmo,4,-4)],[950,ver(F.calmo,4,-4)],[1550,ver(F.calmo,-1,-4)],[1800,ver(F.calmo,-1,-4)],[2150,ver(F.alegre,4,0)],[2750,ver(F.alegre,4,0)],[3250,ver(F.foco,0,2)]])
  :tr(t,[[0,ver(F.foco,0,2)],[520,ver(F.foco,0,3)],[820,F.forca],[1150,F.forca],[1480,ver(F.calmo,4,-3)],[1700,ver(F.calmo,4,-2)],[2050,F.alegre],[2250,F.alegre],[REP,ver(F.foco,0,2)]]);
 RESP=.01*Math.sin(u/VOLTA*Math.PI*10);const porco=barraC(u,kaC,f);RESP=0;
 return `<svg viewBox="0 -46 264 196" aria-hidden="true">${folhinha(mes?z:0,n)}<g transform="translate(36 42)">${porco}</g>${sai(mes?z:0)}${caiMoeda(mes?0:sg(t,1540,1890))}<g transform="translate(12 -16)">${potin(pg,q,co)}</g></svg>`}
/* "Você grava seus treinos?": rosca alternada na frente do celular, em círculo. Quem olha está atrás do celular, então a tela dele mostra
   o mesmo movimento, menor. Ele fica mais ao fundo, com um lado coberto pelo celular. Na segunda metade da volta ele repara na câmera e sorri. u: instante dentro da volta; s: segundos gravados */
const ROSCA=3400,FILMA=2*ROSCA,sobeR=u=>su((u%ROSCA+ROSCA)%ROSCA,[[0,0],[200,0],[820,1.03],[1050,1],[1750,0],[ROSCA,0]]);
function grava(u=0,s=0){const A=v=>sobeR(v),B=v=>sobeR(v-ROSCA/2),e=A(u),d=B(u),arco=k=>5*sob(cl(k)),E=[-13-arco(e),mix(72,36,e)],D=[120+arco(d),mix(72,36,d)];
 const f=o=>{const [x,y]=o||[4,-1];return tr(u,[[0,ver(F.foco,-3,2)],[820,ver(F.foco,-3.5,-1)],[1500,ver(F.foco,0,2)],[1900,ver(F.foco,3,2)],[2520,ver(F.foco,3.5,-1)],[3300,ver(F.foco,0,2)],[3750,ver(F.orgulho,x,y)],[4900,ver(F.orgulho,x,y)],[5300,ver(F.alegre,x,y)],[6100,ver(F.alegre,x,y)],[FILMA,ver(F.foco,-3,2)]])};
 PIS=1-bate(u,3420,95)-bate(u,6350,95);RESP=.008*Math.sin(u/FILMA*Math.PI*8);
 const cena1=o=>porq({x:1.5*(e-d),r:-1.6*(e-d),sy:1+.015*(e+d-.5),or:(A(u-90)-e+B(u-90)-d)*-10,f:f(o),E,D,obj:peso(...E,.46,f1(10*e-5))+peso(...D,.46,f1(5-10*d))}),ele=cena1(),nele=cena1([0,0]);PIS=1;RESP=0;
 return `<svg viewBox="-4 -48 268 198" aria-hidden="true"><g transform="translate(44 -10) scale(1.460)">${ele}</g><g transform="translate(222 0)"><ellipse cx="0" cy="142" rx="36" ry="4" fill="#000" opacity=".22"/>${linha("M0 92L-25 140M0 92L25 140M0 92V136",5,FE)}<circle cx="0" cy="93" r="6.500" fill="${FE}"/><rect x="-17" y="78" width="34" height="12" rx="5" fill="${FE}"/><rect x="-38" y="-42" width="76" height="126" rx="13" fill="#1C1C1C" stroke="${FE}" stroke-width="2.500"/>
  <clipPath id="cpcel"><rect x="-32.500" y="-36.500" width="65" height="115" rx="8"/></clipPath><g clip-path="url(#cpcel)"><path d="M-33-37H33V79H-33z" fill="#E8E8E8"/><path d="M-33 42H33V79H-33z" fill="#CFCFCF"/><g transform="translate(-18.700 9) scale(.34)">${nele}</g><rect x="-19" y="-32" width="38" height="14" rx="7" fill="#1C1C1C" opacity=".82"/><circle cx="-11" cy="-25" r="3.300" fill="#FF4B4B" opacity="${(.65+.35*Math.cos(u/FILMA*Math.PI*12)).toFixed(2)}"/><text x="5" y="-21" text-anchor="middle" fill="#fff" style="font:700 11px var(--f-placar)">${Math.floor(s/60)%10}:${String(s%60).padStart(2,"0")}</text><circle cx="0" cy="65" r="8.500" fill="none" stroke="#fff" stroke-width="2.500"/><rect x="-3.600" y="61.400" width="7.200" height="7.200" rx="2" fill="#FF4B4B"/></g></g></svg>`}
/* "Como você treina?": o aluno levanta os halteres e o personal, mais ao fundo e num tom mais escuro, apita. u: instante dentro da volta */
const prancheta=(x,y,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})"><rect x="-17" y="-25" width="34" height="46" rx="5" fill="var(--dado-f)"/><rect x="-13" y="-19" width="26" height="36" rx="2.500" fill="#fff"/><rect x="-8" y="-29" width="16" height="8" rx="3" fill="${FE}"/>${[-11,-2,7].map(v=>linha(`M-9 ${v}l2 2 3.500-4`,2.2,"var(--dado-f)")+linha(`M0 ${v}H9`,2.2,"#A2A2A2")).join("")}</g>`;
const cordao=`<path d="M40 90C46 104 66 104 86 84" fill="none" stroke="var(--calor)" stroke-width="3.500" stroke-linecap="round"/>`;
/* s: sopro, 0 a 1; z: tremor do apito */
const apito=(s,z,y)=>`<g transform="translate(0 ${f1(y)})">${s>.03?[-32,0,32].map(a=>`<g transform="translate(35 85) rotate(${a})" opacity="${cl(s*2.500).toFixed(2)}">${linha(`M${f1(-28-3*s)} 0H${f1(-30-12*s)}`,4,"var(--ambar)")}</g>`).join(""):""}<g transform="translate(37 82) rotate(${f1(-6+z)}) scale(1.500)"><path d="M-3-5H15V1.500H7.300A7.500 7.500 0 1 1-3-5z" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.300" stroke-linejoin="round"/><circle cx="0" cy="2.500" r="2.500" fill="var(--ambar-700)"/></g></g>`;
const bochecha=(b,y)=>b<.02?"":`<g fill="var(--pele2)" opacity="${(.55*cl(b)).toFixed(2)}">${[[24,64],[86,62]].map(([x,v])=>`<ellipse cx="${x}" cy="${f1(v+y)}" rx="${f1(6+3.500*b)}" ry="${f1(5+3*b)}"/>`).join("")}</g>`;
const testeira=`<path d="M14.500 27Q55 15 95.500 27L99.500 35Q55 22 10.500 35z" fill="var(--calor)"/>`;
/* duas repetições: a primeira sai fácil, com um apito; a segunda empaca no meio, ganha um apito de incentivo e outro, longo, no alto */
const VDUPLA=5400;
const kDupla=u=>tr(((u%VDUPLA)+VDUPLA)%VDUPLA,[[0,0],[200,-.05],[760,1.05,"o"],[900,1],[1300,1],[2050,0,"io"],[2300,0],[2450,-.06],[2950,.5,"o"],[3500,.55,"l"],[3950,1.05,"o"],[4100,1],[4550,1],[5250,0,"io"],[VDUPLA,0]]);
const sopro=u=>Math.max(...[[760,1240],[3060,3420],[3880,4640]].map(([a,b])=>cl((u-a)/90)*cl((b-u)/130)));
const puxa=u=>Math.max(bate(u,620,200),bate(u,2920,180),bate(u,3740,180));
function dupla(u=0){
 const k=kDupla(u),q=cl(k),s=sopro(u),p=puxa(u),emp=u>2850&&u<3650?Math.sin(u/28)*1.1*bate(u,3250,400):0,treme=s*2.500*Math.sin(u/24),pulso=s*(.8+.2*Math.sin(u/38));
 const fA=tr(u,[[0,ver(F.foco,2,1)],[250,ver(F.foco,0,2)],[640,F.forca],[1250,F.forca],[1650,ver(F.foco,0,1)],[2250,ver(F.foco,3,1)],[2550,ver(F.foco,0,2)],[2850,F.forca],[4300,F.forca],[4750,ver(F.alegre,2,0)],[5150,ver(F.alegre,2,0)],[VDUPLA,ver(F.foco,2,1)]]);
 const olha=R({e:.85,d:.85,se:[0,1,2],sd:[0,1,2],w:2,c:0,o:[-3.500,1]}),sopra=R({e:0,d:0,h:1,se:[-2,0,3],sd:[-2,0,3],w:2,c:0,o:[-3.500,1]}),bravo=R({e:.95,d:.95,se:[-5,1,3],sd:[-5,1,3],w:2,c:0,o:[-3.500,1]});
 const fP=tr(u,[[0,olha],[480,olha],[680,bravo],[800,sopra],[1240,sopra],[1450,olha],[2700,olha],[2900,bravo],[3420,bravo],[3700,bravo],[3900,sopra],[4640,sopra],[4850,olha],[VDUPLA,olha]]);
 const E=[mix(1,-3,q)+emp*.6,mix(68,-9,k)+emp],D=[110-E[0]+emp,E[1]-emp*2];
 const aluno=porq({x:emp*.5,y:-1.500*q,sy:.96+.06*k-.05*bate(u,2440,200)-.03*bate(u,200,180),or:(kDupla(u-90)-k)*12,f:fA,E,D,obj:peso(...E,.44)+peso(...D,.44,f1(emp*2))}).replace('opacity=".35"/>','opacity=".35"/>'+testeira);
 const alto=-3*p+1.500*s,prof=porq({r:1-4*s,sy:1+.045*p-.015*s+.006*Math.sin(u/VDUPLA*Math.PI*8),or:7*s*Math.sin(u/60)*.4+4*p,f:fP,E:[20,89+alto],D:[116,84-1.500*p],obj:bochecha(Math.max(p*.7,pulso),alto)+cordao+prancheta(104,76-1.500*p,8+1.500*s),fx:apito(pulso,treme,alto)});
 return `<svg viewBox="-4 -14 268 164" aria-hidden="true"><g style="--pele:#DE9080;--pele2:#C26C5A;--pele3:#944634" transform="translate(151 32) scale(.880)">${prof}</g><g transform="translate(19 31) scale(1.080)">${aluno}</g></svg>`}
const sombra=(x=80,rx=52)=>`<ellipse cx="${x}" cy="122" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`,bri=d=>linha(d,5,"#fff").replace("/>",' opacity=".35"/>');
const olho=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#121212"/><circle cx="${x+r*.32}" cy="${y-r*.36}" r="${r*.3}" fill="#fff"/>`;
const CAUSA={
 patas:t=>{const a=Math.sin(t*Math.PI*9)*15*(1-t)**.7,o=4*(tr(t,[[0,0],[.3,-1,"o"],[.6,.4],[.8,0]])),ca=tr(t,[[0,0],[.12,0],[.32,-6,"b"],[.72,-6],[.92,0]]),pi=1-bate(t,.5,.06);return sombra(80,46)+`<g transform="rotate(${f1(a)} 112 104)">${linha("M112 106q22-2 20-24",11,"#B97F47")}</g><path d="M50 121q-6-52 30-52t30 52z" fill="#D9A066"/><path d="M64 121q-2-34 16-34t16 34z" fill="#fff" opacity=".9"/><rect x="50" y="110" width="26" height="12" rx="6" fill="#D9A066"/><rect x="84" y="110" width="26" height="12" rx="6" fill="#D9A066"/><g transform="rotate(${f1(ca)} 80 84)"><path d="M80 6c28 0 40 17 40 38S105 82 80 82 40 65 40 44 52 6 80 6z" fill="#D9A066"/><path d="M80 6.500c9 0 11 18 9 32H71c-2-14 0-32 9-32z" fill="#fff" opacity=".85"/><g transform="rotate(${f1(o)} 46 20)"><path d="M49 12Q20 14 24 52q3 13 15 7 11-20 10-47z" fill="#7A4E2D"/></g><g transform="rotate(${f1(-o)} 114 20)"><path d="M111 12q29 2 25 40-3 13-15 7-11-20-10-47z" fill="#7A4E2D"/></g><ellipse cx="80" cy="62" rx="22" ry="16" fill="#fff" opacity=".92"/>${[62,98].map(x=>`<g transform="translate(0 42) scale(1 ${Math.max(.12,pi).toFixed(2)}) translate(0 -42)">${olho(x,42)}</g>`).join("")}<path d="M71 53q9-4 18 0-1 8-9 10-8-2-9-10z" fill="#121212"/>${linha("M80 63v3q-6 6-12 1M80 66q6 6 12 1",3,"#121212")}<path d="M75 71h10v6a5 5 0 0 1-10 0z" fill="var(--calor)"/></g><path d="M58 83q22 9 44 0" fill="none" stroke="var(--calor)" stroke-width="7" stroke-linecap="round"/><circle cx="80" cy="93" r="6" fill="var(--ambar)"/>`},
 prato:t=>{const v=Math.sin(t*Math.PI*4)*3*(1-t);return sombra(80,44)+`<g opacity=".8">${[56,80,104].map((x,i)=>linha(`M${x} ${36+(i%2?-v:v)}q-7-7 0-14t0-13`,4.5,"var(--txt2)")).join("")}</g><path d="M30 68q4-24 25-20 8-12 25-6 16-6 25 6 20-3 25 20z" fill="#F7F1E4"/><path d="M34 68q3-19 20-17 12-6 20 4 6 5 3 13z" fill="#7A4E2D"/><circle cx="48" cy="60" r="4" fill="#5B371E"/><circle cx="62" cy="58" r="4" fill="#5B371E"/><path d="M92 58q9-17 26-7-5 16-26 7z" fill="#5FA35A"/><path d="M86 60q1-14 12-17 5 14-12 17z" fill="#79BD73"/><path d="M14 66h132q-2 38-36 50H50Q16 104 14 66z" fill="var(--calor)"/><path d="M14 66h132l-1 10H15z" fill="#fff" opacity=".28"/><rect x="52" y="112" width="56" height="10" rx="5" fill="var(--calor)"/>${bri("M28 86q5 13 16 19")}`},
 mar:t=>{const a=Math.sin(t*Math.PI*7)*(1-t),x=tr(t,[[0,0],[.15,4],[.5,-9,"o"],[1,0]]);return `<g transform="translate(${f1(x)} ${f1(a*2)})"><g transform="translate(112 54) scale(${f1(1-.18*Math.abs(a))} 1) translate(-112 -54)"><path d="M108 54l34-24q6 4 2 24 4 20-2 24z" fill="#E0713F"/></g><path d="M62 24q18-20 36-10-7 9-5 20z" fill="#E0713F"/><path d="M12 54Q38 14 80 20q28 4 40 34-12 32-44 34Q36 92 12 54z" fill="#FF9A62"/><path d="M56 23q11 30 0 64l13 2q11-34 0-69zM88 22q10 32-2 64l10-4q9-28 1-56z" fill="#fff" opacity=".9"/><path d="M74 60q14 0 16 14-14 2-16-14z" fill="#E0713F"/><ellipse cx="80" cy="82" rx="26" ry="5" fill="#fff" opacity=".2"/><circle cx="36" cy="47" r="9" fill="#fff"/>${olho(35,48,5.5)}${linha("M22 63q7 5 14 0",3,"#121212")}</g>${[[14,28,4],[23,13,3],[9,8,2]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${f1(y-(t<1?((t*2+i*.3)%1)*8:0))}" r="${r}" fill="none" stroke="var(--dado-f)" stroke-width="2.500"/>`).join("")}<path d="M4 108q12-10 25 0t25 0 25 0 25 0 25 0 25 0v14H4z" fill="var(--dado-f)" opacity=".35"/>${linha("M4 108q12-10 25 0t25 0 25 0 25 0 25 0 25 0",5,"var(--dado-f)")}`},
 livro:t=>{const k=tr(t,[[0,0],[.12,0],[.5,1,"b"]]),p=0;return sombra(80,58)+`<path d="M12 52q34-12 68 6 34-18 68-6v62q-36-10-68 7-32-17-68-7z" fill="#8A4B3C"/><path d="M20 46q30-8 60 10v60q-30-15-60-9z" fill="#F7F1E4"/><path d="M140 46q-30-8-60 10v60q30-15 60-9z" fill="#E6DCC8"/>${linha("M31 63q19-3 38 6M31 78q19-3 38 6M31 93q19-3 38 6M129 78q-19-3-38 6M129 93q-19-3-38 6",3.5,"#A89D89")}<path d="M112 48v22l6-5 6 5V46z" fill="var(--calor)"/><g transform="translate(80 ${f1(mix(52,22,k)-5*p)}) scale(${f1(mix(.3,1,k))}) rotate(${f1((1-k)*-60)})"><path d="M0-19l5.600 11.900 13 1.700-9.500 9 2.400 12.900L0 10.200l-11.500 6.300 2.400-12.900-9.500-9 13-1.700z" fill="var(--ambar)" stroke="var(--ambar)" stroke-width="4" stroke-linejoin="round"/></g>${linha("M44 28v10M39 33h10M116 24v8M112 28h8",3.5,"var(--txt2)")}`}
};
/* o pote da ONG escolhida: vazio, com o símbolo dela na etiqueta */
const vidro=ong=>`<svg class="vidro" viewBox="254 8 80 122" aria-hidden="true">${potinho(0).replace(/<text[^]*?<\/text>/,"").replace(/<g id="moe"[^]*?<\/g>/,"").replace(/<g fill="var\(--pata\)">[^]*?<\/g>/,`<g fill="var(--pata)" transform="translate(-79.400 -15) scale(1.270)">${ong?ONG_SIMB[ong]||ONG_SIMB.patas:CORA}</g>`)}</svg>`;
/* quem está na tela: a chave muda quando muda a pergunta ou a resposta, e só então o movimento recomeça */
let vez=0,visto="";
/* o desenho é montado uma vez; a cada quadro só mudam os atributos que mudaram. Remontar tudo a 60 quadros por segundo travava no celular.
   Só quando entra ou sai uma forma (a boca abre, a moeda aparece) a cena é montada de novo */
const MONTADO=new WeakMap(),nomeDe=p=>/^[^\s>]*/.exec(p)[0],atrs=p=>[...p.slice(0,p.indexOf(">")).matchAll(/([\w-]+)="([^"]*)"/g)];
const cena=(sel,d)=>{const e=$(sel);if(!e)return;const ps=d.split("<").slice(1),a=MONTADO.get(e);
 if(a&&a.ps.length===ps.length&&a.nos[0]?.parentNode===e&&ps.every((p,i)=>p===a.ps[i]||nomeDe(p)===nomeDe(a.ps[i]))){
  let k=-1;ps.forEach((p,i)=>{if(p[0]==="/")return;k++;if(p===a.ps[i])return;const no=a.nos[k],velho=new Map(atrs(a.ps[i]).map(m=>[m[1],m[2]]));
   for(const[,c,v]of atrs(p)){if(velho.get(c)!==v)no.setAttribute(c,v);velho.delete(c)}
   for(const c of velho.keys())no.removeAttribute(c);
   const tx=p.slice(p.indexOf(">")+1);if(tx!==a.ps[i].slice(a.ps[i].indexOf(">")+1))no.textContent=tx});
  a.ps=ps;return}
 e.innerHTML=d;const nos=[...(e.querySelectorAll?.("*")||[])];if(nos.length===ps.filter(p=>p[0]!=="/").length)MONTADO.set(e,{ps,nos});else MONTADO.delete(e)};
function para(){vez++;visto="";PIS=1;RESP=0}
/* toque: a pessoa escolheu uma opção. O movimento é pequeno, dentro do cartão, e foi pedido: toca sempre, também na opção já
   marcada e com reduzir movimento. Sem toque, reduzir movimento deixa só a pose final */
let pedido=false;
const toque=()=>{pedido=true;visto=""};
function roda(ms,f,fim,sempre){const v=++vez;PIS=1;RESP=0;if(calmo.matches&&!sempre){f(1);fim?.();return}const t0=performance.now();(function q(){if(v!==vez)return;const t=Math.min(1,(performance.now()-t0)/ms);f(t);if(t<1)requestAnimationFrame(q);else fim?.()})()}
/* parado, ele só respira e pisca de vez em quando */
function vive(d){if(calmo.matches)return;const v=vez,espera=ms=>setTimeout(g,ms);
 function g(){if(v!==vez)return;if(document.hidden||window.poteInativo)return espera(2000);const t0=performance.now();
  (function q(){if(v!==vez)return;const t=performance.now()-t0;PIS=1-bate(t,700,95);RESP=.012*sob(sg(t,0,1500));d();if(t<1500)requestAnimationFrame(q);else{PIS=1;RESP=0;espera(1900)}})()}
 espera(1500)}
/* a abertura e as perguntas da gravação e do personal, volta após volta, até a pessoa seguir. Com o app escondido, espera. É a ilustração que explica o app, pequena e parada
   no lugar: roda também com reduzir movimento, porque os quadros soltos pareciam travamento */
function laco(quadroDe){const v=vez;let u=0,ant=0;
 (function q(a){if(v!==vez)return;if(document.hidden||window.poteInativo){ant=0;return void setTimeout(()=>requestAnimationFrame(q),1000)}
  if(a){u+=ant?Math.min(a-ant,100):0;ant=a;cena("#obcena",quadroDe(u))}requestAnimationFrame(q)})()}
const escolhido="#tela .obc[aria-checked=true] .fig";
/* chamada depois de cada desenho da tela */
function anima(){
 const q=S.q,st=q?.modo==="ob"&&!BLOQ&&!precisaConta()&&!window.poteInativo?passos()[q.i]:"";
 const chave=st==="obj"&&q.abre?"abre":st==="grava"||st==="personal"?st:(st==="obj"||st==="exp")&&q[st]?st+q[st]:st==="time"&&q.ong?st+q.ong:"";
 const pediu=pedido;pedido=false;
 if(!chave)return visto?para():undefined;
 if(chave===visto)return;
 para();visto=chave;
 if(st==="obj"&&q.abre)return laco(u=>abertura(u%VOLTA,Math.floor(u/VOLTA)));
 if(st==="grava")return laco(u=>grava(u%FILMA,Math.floor(u/1000)));
 if(st==="personal")return laco(u=>dupla(u%VDUPLA));
 if(st==="time")return roda(1800,t=>cena("#obcausa",causa(q.ong,t)),undefined,pediu);
 const p=OPC[q[st]],d=t=>cena(escolhido,quadro(POSE[p](t),p));if(p)roda(DUR[p],d,()=>vive(()=>d(1)),pediu)}
/* resposta do cadastro -> movimento */
const OPC={forca:"forca",gordura:"corda",saude:"sol",correr:"corre",massa:"massa",competir:"podio",nunca:"nunca",volta:"volta",ini:"menos",exp:"mais"};
/* sem ONG escolhida, o porquinho olha para o pote */
const causa=(ong,t)=>ong?(CAUSA[ong]||CAUSA.patas)(t):`<g transform="translate(25 20)">${porq({f:ver(F.calmo,4,0)})}</g>`;
/* fora do cadastro. calmo: pronto para treinar; feliz: mãos para cima; espia: olha para cima, com as mãos na beira da tela */
const JEITO={calmo:{f:F.orgulho,E:[-9,63],D:[119,63]},feliz:{f:{...F.alegre,e:0,d:0,h:1},r:-3,E:[-12,24],D:[121,20],pes:[[32,100,0,-1],[79,97,-16]]},espia:{f:{...ver(F.calmo,0,-5),se:[-2,0,3],sd:[-2,0,3]},E:[20,82],D:[90,82]}};
return{anima,toque,abertura,grava,dupla,vidro,causa:ong=>causa(ong,1),pose:v=>quadro(POSE[OPC[v]](1),OPC[v]),jeito:(v,dentro)=>porq({...JEITO[v],dentro,vivo:true})};
})();
/* o porquinho das outras telas. As moedinhas saltam do alto da cabeça quando a pessoa toca nele, no Início */
const porco=(x,y,e,jeito="calmo",dentro)=>`<g class="porco" transform="translate(${x} ${y}) scale(${e})"><g class="faisca" aria-hidden="true">${[4,3.2,3.6].map(r=>`<circle cx="55" cy="6" r="${r}" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="1.4"/>`).join("")}</g>${PORQ.jeito(jeito,dentro)}</g>`;
