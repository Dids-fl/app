/* ---------- porquinho do cadastro ----------
   Patinhas soltas e tênis. Cada movimento é uma função do tempo (0 a 1): o mesmo t desenha sempre a mesma pose, e t = 1 é a pose parada.
   Usa tenis, halter, potinho e ONG_SIMB, de desenhos.js. O porquinho do resto do app continua sendo o porco() */
const PORQ = (() => {
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-k)**3,ei=k=>k*k,eio=k=>k<.5?4*k**3:1-(-2*k+2)**3/2,f1=v=>v.toFixed(1),sob=k=>k<=0||k>=1?0:Math.sin(k*Math.PI);
const L2="var(--pele2)",TI="var(--tinta)";
const linha=(d,w=4.5,c=TI)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* trilhas: [[ms,valor,ritmo],...]. Cada canal tem o seu tempo; o estado sai só de t */
const RIT={l:k=>k,o:eo,i:ei,io:k=>k<.5?2*k*k:1-(-2*k+2)**2/2,b:k=>1+2.2*(k-1)**3+1.2*(k-1)**2};
const mx=(a,b,k)=>typeof a==="number"?a+(b-a)*k:Array.isArray(a)?a.map((v,i)=>mx(v,b[i],k)):Object.fromEntries(Object.keys(a).map(c=>[c,mx(a[c],b[c],k)]));
const tr=(t,p)=>{if(t<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(t<p[i][0])return mx(p[i-1][1],p[i][1],RIT[p[i][2]||"io"](sg(t,p[i-1][0],p[i][0])));return p[p.length-1][1]};
const bate=(t,c,l)=>{const d=Math.abs(t-c)/l;return d>=1?0:(1+Math.cos(d*Math.PI))/2};
/* rosto: e,d pálpebras (0 fecha, 1 abre); q pálpebra de baixo; h fecha sorrindo; o olhar; se,sd sobrancelhas [altura, ponta de dentro, arco]; w,c,t,a boca [largura, curva, torta, abertura]; g dentes cerrados */
const R=(x={})=>({e:.95,d:.95,q:0,h:0,o:[0,0],se:[0,1,2],sd:[0,1,2],w:8,c:3,t:1,a:0,g:0,...x});
const F={calmo:R(),foco:R({e:.8,d:.8,q:.05,se:[2.5,3.5,.5],sd:[2.5,3.5,.5],w:6.5,c:.5,t:.6}),
 forca:R({e:.44,d:.44,q:.2,se:[4.5,5,-1],sd:[4.5,5,-1],w:10,c:0,t:0,g:1}),
 orgulho:R({e:.82,d:.82,q:.1,se:[-1.5,0,3],sd:[-3.5,-.5,4],w:9.5,c:4,t:2.2}),
 alegre:R({e:.95,d:.95,q:.13,se:[-3.5,0,4],sd:[-3.5,0,4],w:10,c:4,t:.8,a:3.8}),
 duvida:R({e:.86,d:1,se:[1,2,0],sd:[-6,-1,4.5],w:6,c:-1.5,t:-1.8}),
 sono:R({e:.28,d:.28,se:[0,-2,2],sd:[0,-2,2],w:6,c:-1,t:0})};
const ver=(f,x,y)=>({...f,o:[x,y]});
let PIS=1,RESP=0;
function rosto(f){
 const olho1=(x,ab,m)=>{const cy=54,rx=10,ry=9.5,a=ab*PIS,cor="var(--pele)";
  if(a<.1)return linha(`M${x-9} ${cy+(f.h>.5?2:1)}q9 ${f.h>.5?-7:5} 18 0`);
  const tampa=(y,cima)=>{const s=cl((y-cy)/(ry+.8),-.999,.999),w=(rx+.8)*Math.sqrt(1-s*s),g=cima?s>0:s<0;return `<path d="M${f1(x-w)} ${f1(y)}A${rx+.8} ${ry+.8} 0 ${+g} ${+cima} ${f1(x+w)} ${f1(y)}Q${x} ${f1(y+(cima?-2.5:-4.5))} ${f1(x-w)} ${f1(y)}z" fill="${cor}"/>`+(cima?linha(`M${f1(x-w)} ${f1(y)}Q${x} ${f1(y-2.5)} ${f1(x+w)} ${f1(y)}`,3):"")};
  const [vx,vy]=[(m?-1.6:1.6)+f.o[0]*.75,.8+f.o[1]*.75],vd=Math.min(1,3.3/(Math.hypot(vx,vy*1.1)||1)),px=x+vx*vd,py=cy+vy*vd,yc=cy+ry-a*(2*ry),yb=cy+ry-f.q*2*ry;
  return `<ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/><circle cx="${f1(px)}" cy="${f1(py)}" r="6" fill="${TI}"/><circle cx="${f1(px+2)}" cy="${f1(py-2.2)}" r="1.900" fill="#fff"/>`+(f.q*PIS>.02&&a>.1?tampa(Math.max(yb,yc+2),0):"")+(a<.97?tampa(yc,1):"")};
 const s=([y,i,c],m)=>{const X=v=>m?110-v:v;return linha(`M${X(28)} ${f1(41+y)}Q${X(37.5)} ${f1(41+y+i/2-c)} ${X(47)} ${f1(41+y+i)}`)};
 let b;const [x1,x2,y1,y2]=[55-f.w,55+f.w,86+f.t/2,86-f.t];
 if(f.g>.35){const h=2.5+6*f.g;b=`<rect x="${f1(55-f.w-1)}" y="${f1(86-h/2)}" width="${f1(2*f.w+2)}" height="${f1(h)}" rx="${f1(Math.min(4,h/2))}" fill="${TI}"/>`+(h>6?`<rect x="${f1(57-f.w)}" y="${f1(88-h/2)}" width="${f1(2*f.w-4)}" height="${f1(h-4)}" rx="1.500" fill="#fff"/><path d="M52 ${f1(88-h/2)}v${f1(h-4)}M58 ${f1(88-h/2)}v${f1(h-4)}" stroke="${TI}" stroke-width="1.200"/>`:"")}
 else if(f.a>.6)b=`<path d="M${f1(x1)} ${f1(y1-2)}Q55 ${f1(85+f.c*.5)} ${f1(x2)} ${f1(y2-2)}Q55 ${f1(86+f.c+f.a*2.4)} ${f1(x1)} ${f1(y1-2)}z" fill="${TI}" stroke="${TI}" stroke-width="3" stroke-linejoin="round"/>`+(f.a>2.5?linha(`M${f1(x1+3)} ${f1(85.8)}Q55 ${f1(87+f.c*.5)} ${f1(x2-3)} ${f1(85)}`,2,"#fff"):"");
 else b=linha(`M${f1(x1)} ${f1(y1)}Q55 ${f1(86+f.c*1.5)} ${f1(x2)} ${f1(y2)}`,3.2);
 return olho1(38,f.e,0)+olho1(72,f.d,1)+s(f.se,0)+s(f.sd,1)+`<ellipse cx="55" cy="70" rx="15" ry="10.500" fill="${L2}"/><ellipse cx="55" cy="66.500" rx="9" ry="3" fill="#fff" opacity=".3"/><ellipse cx="50" cy="71" rx="2.600" ry="4" fill="${TI}"/><ellipse cx="60" cy="71" rx="2.600" ry="4" fill="${TI}"/>`+b}
/* camadas: sombra, atrás, tênis, corpo com orelhas, rosto, objeto, mãos. x,y,r mexem só o corpo; o tênis fica no chão, salvo em pes */
function porq({x=0,y=0,sy=1,r=0,f=F.calmo,or=0,E=[-10,60],D=[120,60],pes,ar=0,fy=0,fx1=0,atras="",obj="",fx=""}={}){
 sy+=RESP;const sx=1+(1-sy)*.7,e=1-cl(-ar/60,0,.5),mao=h=>`<circle cx="${f1(h[0])}" cy="${f1(h[1])}" r="10" fill="${L2}"/>`;
 const pe=([a,yy,g,v=1])=>`<g transform="translate(${f1(a)} ${f1(yy)}) rotate(${f1(g)}) scale(${v*.82} .82) translate(-20 -31)">${tenis(0,0)}</g>`;
 const ore=(d,g,c)=>`<path d="${d}" fill="${L2}" transform="rotate(${f1(g)} ${c} 22)"/>`;
 return `<ellipse cx="${f1(55+x*.6)}" cy="100" rx="${f1(40*e)}" ry="${f1(4*e)}" fill="#000" opacity=".22"/>${atras}${(pes||[[35,100+ar,0,-1],[75,100+ar,0]]).map(pe).join("")}<g transform="translate(${f1(55+x)} ${f1(91+y+ar)}) rotate(${f1(r)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-55 -99)">${ore("M20 30Q8 2 38 12z",-or,28)}${ore("M90 30Q102 2 72 12z",or,82)}<path d="M55 10C89 10 106 34 106 58S86 94 55 94 4 82 4 58 21 10 55 10z" fill="var(--pele)"/><ellipse cx="55" cy="82" rx="30" ry="11" fill="#fff" opacity=".22"/>${linha("M24 20Q40 12 56 12",5,"#fff").replace("/>",' opacity=".35"/>')}<g transform="translate(${f1(fx1)} ${f1(fy)})">${rosto(f)}</g></g>${obj}${mao(E)}${mao(D)}${fx}`}
const FE="var(--ferro)";
const barraP=(y,ds,lag=0)=>`<rect x="-29" y="${f1(y-2.5)}" width="168" height="5" rx="2.500" fill="${FE}"/>${ds.map(([x,w,h,c])=>[x,110-x-w].map(v=>`<rect x="${v}" y="${f1(y-h/2+lag)}" width="${w}" height="${h}" rx="4" fill="${c||FE}"/>`).join("")).join("")}`;
const peso=(x,y,e=.38,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${e}) translate(-44 -15.500)">${halter(0,0)}</g>`;
const ANILHAS=[[-34,7,22],[-26,10,32,"var(--dado)"],[-15,4,14]];
const kettle=(x,y)=>`<g transform="translate(${f1(x)} ${f1(y)})"><path d="M-11-24C-19-48 19-48 11-24" fill="none" stroke="${FE}" stroke-width="7" stroke-linecap="round"/><path d="M0-31C15-31 21-19 21-10 21-4 17 0 12 0H-12C-17 0-21-4-21-10-21-19-15-31 0-31z" fill="${FE}"/><circle cx="0" cy="-14" r="8" fill="var(--dado)"/></g>`;
const linhas=(x,y)=>linha(`M${f1(x+13)} ${f1(y-9)}q5 4 5 10M${f1(x-13)} ${f1(y-9)}q-1-6 3-10`,3.5,"var(--txt2)");
const estrela=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${f1(s)})" d="M0-6Q1-1 6 0 1 1 0 6-1 1-6 0-1-1 0-6z" fill="var(--ambar)"/>`;
/* levantamento de frente. k(t): 1 no chão, 0 em pé. As anilhas atrasam em relação à barra */
const CHAO=84,altB=k=>k>1?CHAO:mix(68,CHAO,k);
const barraC=(t,kt,f,o={})=>{const k=kt(t),b=altB(k),lag=(altB(kt(t-55))-b)*.45,h=cl((CHAO-b)/19);
 return porq({y:mix(-4,0,cl(k)),sy:1-.11*k,fy:mix(-18,-7,cl(k)),f,or:(kt(t)-kt(t-90))*16,E:[5,b],D:[105,b],
 atras:[-22,132].map(x=>`<ellipse cx="${x}" cy="100" rx="${f1(15-5*h)}" ry="${f1(3.500-h)}" fill="#000" opacity=".22"/>`).join(""),
 obj:linha(`M13 ${f1(b+5)}H97`,4,"#000").replace("/>",' opacity=".13"/>')+barraP(b,ANILHAS,Math.min(lag,CHAO-b)),...o})};
const DUR={forca:2300,corda:2300,sol:2200,corre:2300,nunca:2600,volta:2300,menos:2500,mais:2600,festa:900};
const MOV={
 /* desce com controle, firma, empurra rápido, segura */
 forca:t=>barraC(t,u=>tr(u,[[0,0],[120,-.06],[720,1.02,"io"],[930,1.1,"o"],[1060,.82,"i"],[1260,-.14,"o"],[1560,0,"io"]]),tr(t,[[0,F.orgulho],[180,ver(F.foco,0,3)],[760,ver(F.foco,0,3)],[940,F.forca],[1300,F.forca],[1600,F.orgulho]])),
 /* pulos baixos, de quem sabe pular corda; a corda para na frente do tênis */
 corda:t=>{const v=u=>tr(u,[[0,0],[160,-.05,"o"],[560,.55,"i"],[1440,2.45,"l"],[1900,3,"o"]]),p=v(t),J=q=>bate(q,1,.24)+bate(q,2,.24),h=J(p),ar=-10*h,m=34+66*Math.cos(2*Math.PI*p),an=2*Math.PI*p,g=t<1900&&t>160?1:0,my=62+ar*.5+2.5*g*Math.sin(an),mx1=2*g*Math.cos(an),c=(m-my/4)/.75,frac=((p%1)+1)%1,tras=frac>.002&&frac<.5,co=linha(`M${f1(-11-mx1)} ${f1(my)}C-29 ${f1(c)} 139 ${f1(c)} ${f1(121+mx1)} ${f1(my)}`,4,"var(--calor)");
  return porq({ar,sy:1-.05*(bate(p,.72,.1)+bate(p,1.72,.1))-.07*(bate(p,1.27,.12)+bate(p,2.27,.12))+.02*h,or:9*(J(p-.09)-h),f:tr(t,[[0,F.alegre],[260,ver(F.foco,0,1)],[1750,ver(F.foco,0,1)],[2050,F.alegre]]),E:[-11-mx1,my],D:[121+mx1,my],atras:tras?co:"",obj:tras?"":co})},
 /* acorda: inspira, o sol sobe, os olhos abrem depois */
 sol:t=>{const n=tr(t,[[0,66],[420,72,"io"],[820,26,"o"],[1080,32,"io"]]),s=tr(t,[[0,34],[380,37],[980,20,"o"],[1250,25,"io"]]);
  return porq({sy:tr(t,[[0,.95],[420,.9],[780,1.05,"o"],[1050,.99],[1250,1]]),or:tr(t,[[0,-12],[520,-14],[900,6,"o"],[1200,0]]),fy:tr(t,[[0,3],[450,4],[800,-4,"o"],[1200,0]]),f:tr(t,[[0,F.sono],[480,R({...F.sono,e:.12,d:.12})],[800,R({e:1,d:1,se:[-5,0,4],sd:[-5,0,4],w:6,c:2})],[1150,R({e:1,d:1,se:[-4,0,4],sd:[-4,0,4],w:8,c:3})],[1420,F.alegre]]),E:[-8,n],D:[118,tr(t-50,[[0,66],[420,72,"io"],[820,26,"o"],[1080,32,"io"]])],
  atras:`<g transform="translate(55 ${f1(s)})"><circle r="44" fill="var(--ambar)"/>${Array.from({length:9},(_,i)=>{const z=tr(t,[[0,.001],[720+Math.abs(i-4)*55,.001],[980+Math.abs(i-4)*55,1,"b"]]);return `<rect x="-3" y="${f1(-49-9*z)}" width="6" height="${f1(9*z)}" rx="3" fill="var(--ambar)" transform="rotate(${-72+i*18})"/>`}).join("")}</g>`})},
 /* passada com contato e voo; os braços vão ao contrário das pernas */
 corre:t=>{const z=tr(t,[[0,0],[300,.05,"i"],[1800,.93,"l"],[2300,1,"o"]]),a=.3+10*Math.PI*z,vel=tr(t,[[0,0],[300,1],[1800,1],[2300,0]]),pe=(h,b)=>{const c=Math.cos(b),s=Math.sin(b);return [h+22*c,99-14*Math.max(0,-s)-(c<-.5?5:0),c<0?-c*40:-c*12]};
  return porq({y:-3-3.5*Math.abs(Math.sin(a)),r:tr(t,[[0,7],[260,2],[560,11,"o"],[1800,10],[2300,7]]),or:-5-3*Math.sin(2*a)*vel,f:tr(t,[[0,ver(F.foco,3,0)],[1900,ver(F.foco,3,0)],[2200,ver(F.orgulho,2.5,0)]]),fx1:3,E:[-6+10*Math.cos(a),60-7*Math.cos(a)],D:[122-7*Math.cos(a),50-9*Math.cos(a)],pes:[pe(46,a+Math.PI),pe(64,a)],atras:[[-10,18,20],[-14,34,14],[-12,76,12]].map(([x,y,w],i)=>{const q=(t/260+i*.37)%1,d=vel*q*12;return linha(`M${f1(x-d)} ${y}h${f1(-w*(1-.45*vel*q))}`,4,"var(--dado)")}).join("")})},
 /* olha primeiro, o corpo vai depois; coça; olha para você; volta ao halter */
 nunca:t=>{const g=t>980&&t<1560?3.5*Math.sin((t-980)/580*Math.PI*4):0,m=tr(t,[[0,[120,60]],[640,[121,64]],[960,[101,5],"o"]]),i=tr(t,[[0,0],[1000,0],[1240,1,"b"]]);
  return porq({x:tr(t,[[0,0],[260,0],[620,-3,"o"]]),r:tr(t,[[0,0],[260,0],[620,-4,"o"],[1650,-4],[1850,-1.5],[2250,-1.5],[2500,-3]]),or:tr(t,[[0,0],[380,0],[700,7,"o"],[1000,0]]),f:tr(t,[[0,F.calmo],[160,F.calmo],[260,ver(F.calmo,-4,3),"o"],[820,ver(F.calmo,-4,3)],[1080,ver(F.duvida,-4,3)],[1650,ver(F.duvida,-4,3)],[1760,ver(F.duvida,0,0),"o"],[2250,ver(F.duvida,0,0)],[2380,ver(F.duvida,-4,3),"o"]]),E:[-10,60],D:[m[0]+g,m[1]],obj:peso(-14,92,.5),fx:`<g transform="translate(126 ${f1(-6-4*i)}) scale(${(.7+.3*i).toFixed(2)})" opacity="${cl(i).toFixed(2)}">${linha("M-7-8a7.500 7.500 0 1 1 10 8q-3 2-3 6",4.5,"var(--txt2)")}<circle cx="0" cy="13.500" r="3" fill="var(--txt2)"/></g>`})},
 /* chega em dois passos, pousa a bolsa e cumprimenta com o queixo */
 volta:t=>{const x=tr(t,[[0,-14],[260,-7,"io"],[520,0,"io"]]),bo=tr(t,[[0,-9],[520,-9],[680,0,"i"],[740,-1.5,"o"],[820,0,"i"]]),pa=(b,ini)=>{const k=sg(t,ini,ini+260);return [b-14*(1-eio(k)),100-6*sob(k),-8*sob(k)]},w=t>980&&t<1720?11*Math.sin((t-980)/740*Math.PI*4)*(1-.45*sg(t,980,1720)):0,m=tr(t,[[0,[120+x,60]],[620,[120,62]],[940,[119,18],"b"]]),B=-13+x;
  return porq({x,y:-2*(bate(t,130,130)+bate(t,390,130)),sy:1-.05*bate(t,700,110),r:tr(t,[[0,4],[520,3],[700,-2],[1000,3,"o"]])+w*.12,fy:tr(t,[[0,0],[760,2],[900,-5,"o"],[1150,0]]),or:tr(t,[[0,-6],[520,4,"o"],[800,-5],[1050,0]]),f:tr(t,[[0,ver(F.calmo,2,0)],[540,ver(F.calmo,-3,3)],[760,ver(F.calmo,0,0)],[940,F.alegre],[1800,F.alegre]]),E:[B,71+bo],D:[m[0]+w,m[1]+Math.abs(w)*.15],pes:[[...pa(35,260),-1],pa(75,0)],
  obj:`<g transform="translate(${f1(B)} ${f1(bo)}) rotate(${f1(t<680?(t<260?5:-4)*Math.sin(t/80)*.7:0)} 0 71)">${linha("M-10 83Q0 60 10 83",3.5,FE)}<rect x="-20" y="80" width="40" height="19" rx="8" fill="var(--calor)"/><path d="M-10 80v19M10 80v19" stroke="#fff" stroke-width="3" opacity=".55"/></g>`,fx:t>920?linhas(119,18):""})},
 /* rosca alternada: sobe rápido, desce devagar; o olhar acompanha */
 menos:t=>{const A=u=>tr(u,[[0,0],[560,0],[880,1.04,"o"],[1050,1],[1600,0,"io"]]),B=u=>tr(u,[[0,1],[480,0,"io"],[1450,0],[1780,1.04,"o"],[1960,1]]),e=A(t),d=B(t),arco=k=>5*sob(cl(k));
  const E=[-13-arco(e),mix(72,36,e)],D=[120+arco(d),mix(72,36,d)];return porq({x:1.5*(e-d),r:-1.6*(e-d),sy:1+.015*(e+d-1),or:(A(t-90)-e+B(t-90)-d)*-10,f:tr(t,[[0,ver(F.calmo,2,0)],[420,ver(F.foco,0,3)],[600,ver(F.foco,-3.5,2)],[900,ver(F.foco,-3.5,-1)],[1350,ver(F.foco,0,1)],[1500,ver(F.foco,3.5,2)],[1800,ver(F.foco,3.5,-1)],[2150,ver(F.calmo,2,0)]]),E,D,obj:peso(...E,.46,f1(10*e-5))+peso(...D,.46,f1(5-10*d))})},
 /* puxa o peso grande sem esforço aparente, segura olhando para você, pousa */
 mais:t=>{const L=u=>tr(u,[[0,0],[480,0],[600,.12,"i"],[860,1.05,"o"],[1040,1],[1480,1],[1780,0,"i"]]),l=L(t),k=tr(t,[[0,0],[420,1],[620,1],[860,-.3,"o"],[1100,0],[1760,0],[1850,.8,"o"],[2100,0]]),X=121+4*sob(cl(l)),Y=99-34*l,z=tr(t,[[0,0],[1950,0],[2200,1,"b"]]);
  return porq({x:-3*l,r:tr(t,[[0,0],[420,3],[860,-3,"o"],[1480,-2],[1800,1],[2100,0]]),sy:1-.07*k,or:(L(t-90)-l)*14,f:tr(t,[[0,F.orgulho],[200,ver(F.foco,4,3)],[560,ver(F.foco,4,3)],[680,R({...F.foco,g:0,c:-1})],[960,ver(F.orgulho,0,0)],[1480,ver(F.orgulho,0,0)],[1600,ver(F.orgulho,4,2)],[1950,ver(F.orgulho,0,0)],[2060,R({...F.orgulho,e:0,h:1,se:[1,1,3]}),"o"],[2260,R({...F.orgulho,e:0,h:1,se:[1,1,3]})],[2400,F.orgulho]]),E:[-10,60-3*l],D:[X,Y-41],atras:`<ellipse cx="121" cy="100" rx="${f1(20-7*l)}" ry="${f1(3.500-1.200*l)}" fill="#000" opacity=".22"/>`,obj:kettle(X,Y),fx:z>.02?estrela(138,36,1.1*z)+estrela(128,22,.7*z):""})},
 festa:t=>{const n=tr(t,[[0,60],[160,66],[420,34,"b"]]);return porq({ar:0,sy:tr(t,[[0,1],[130,.92,"o"],[380,1.03,"o"],[600,1]]),r:tr(t,[[0,4],[300,0]]),or:tr(t,[[0,0],[160,-8],[460,6,"o"],[700,0]]),f:tr(t,[[0,ver(F.calmo,2.5,-1)],[180,ver(F.calmo,0,0)],[420,F.alegre]]),E:[-8,n],D:[118,n]})}
};
const POSE=Object.fromEntries(Object.entries(MOV).map(([k,f])=>[k,t=>f(t*DUR[k])]));
const quadro=c=>`<svg viewBox="-36 -34 182 139" aria-hidden="true">${c}</svg>`;
const CORA='<path d="M294 99c-4-4-11-8-11-14a6 6 0 0 1 11-3.500 6 6 0 0 1 11 3.500c0 6-7 10-11 14z"/>';
const potin=(h,sq=0,pulso=1)=>{let p=potinho(h).replace(/<text[^]*?<\/text>/,"").replace(/<circle id="moeda"[^>]*>/,"").replace(/<g fill="var\(--calor\)">[^]*?<\/g>/,`<g fill="var(--calor)" transform="translate(294 89) scale(${pulso.toFixed(3)}) translate(-294 -89)">${CORA}</g>`);if(!h)p=p.replace(/<g id="moe"[^]*?<\/g>/,"");return `<g transform="translate(-84 35) translate(294 123) scale(${(1+sq).toFixed(3)} ${(1-sq).toFixed(3)}) translate(-294 -123)">${p}</g>`};
/* confere o pote, respira, firma, a barra trava um instante e sobe; a moeda cai e ele acompanha com o olhar */
const DAB=2800;
function abertura(n){const t=n*DAB,ka=u=>tr(u,[[0,1],[260,1],[470,.86,"io"],[660,1.1,"io"],[800,.92,"i"],[960,.86,"l"],[1130,-.16,"o"],[1420,0,"io"]]),tre=t>800&&t<980?Math.sin(t/14)*.8:0;
 const m=sg(t,1420,1740),pg=tr(t,[[0,0],[1740,0],[2060,14.5,"o"],[2300,13]]),q=tr(t,[[0,0],[1740,0],[1800,.06,"o"],[1920,-.025],[2060,0]]),co=1+.16*bate(t,1900,170);
 const f=tr(t,[[0,ver(F.foco,0,2)],[110,ver(F.calmo,4,0),"o"],[300,ver(F.calmo,4,0)],[430,ver(F.foco,0,3)],[660,ver(F.foco,0,3)],[790,F.forca],[1180,F.forca],[1420,ver(F.calmo,4,-3)],[1740,ver(F.calmo,4,1)],[1980,ver(F.orgulho,4,1)],[2250,ver(F.orgulho,4,1)],[2450,F.alegre]]);
 return `<svg viewBox="0 -8 264 158" aria-hidden="true"><g transform="translate(${f1(36+tre)} 42)">${barraC(t,ka,f)}</g>${m>0&&m<1?`<ellipse cx="222" cy="${f1(mix(2,60,m*m))}" rx="${f1(2+6*Math.abs(Math.cos(m*5)))}" ry="8" fill="var(--ambar)" stroke="var(--ambar-700)" stroke-width="2"/>`:""}<g transform="translate(12 -16)">${potin(pg,q,co)}</g></svg>`}
const sombra=(x=80,rx=52)=>`<ellipse cx="${x}" cy="122" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`,bri=d=>linha(d,5,"#fff").replace("/>",' opacity=".35"/>');
const olho=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#121212"/><circle cx="${x+r*.32}" cy="${y-r*.36}" r="${r*.3}" fill="#fff"/>`;
const CAUSA={
 patas:t=>{const a=Math.sin(t*Math.PI*9)*15*(1-t)**.7,o=4*(tr(t,[[0,0],[.3,-1,"o"],[.6,.4],[.8,0]])),ca=tr(t,[[0,0],[.12,0],[.32,-6,"b"],[.72,-6],[.92,0]]),pi=1-bate(t,.5,.06);return sombra(80,46)+`<g transform="rotate(${f1(a)} 112 104)">${linha("M112 106q22-2 20-24",11,"#B97F47")}</g><path d="M50 121q-6-52 30-52t30 52z" fill="#D9A066"/><path d="M64 121q-2-34 16-34t16 34z" fill="#fff" opacity=".9"/><rect x="50" y="110" width="26" height="12" rx="6" fill="#D9A066"/><rect x="84" y="110" width="26" height="12" rx="6" fill="#D9A066"/><g transform="rotate(${f1(ca)} 80 84)"><path d="M80 6c28 0 40 17 40 38S105 82 80 82 40 65 40 44 52 6 80 6z" fill="#D9A066"/><path d="M80 6.500c9 0 11 18 9 32H71c-2-14 0-32 9-32z" fill="#fff" opacity=".85"/><g transform="rotate(${f1(o)} 46 20)"><path d="M49 12Q20 14 24 52q3 13 15 7 11-20 10-47z" fill="#7A4E2D"/></g><g transform="rotate(${f1(-o)} 114 20)"><path d="M111 12q29 2 25 40-3 13-15 7-11-20-10-47z" fill="#7A4E2D"/></g><ellipse cx="80" cy="62" rx="22" ry="16" fill="#fff" opacity=".92"/>${[62,98].map(x=>`<g transform="translate(0 42) scale(1 ${Math.max(.12,pi).toFixed(2)}) translate(0 -42)">${olho(x,42)}</g>`).join("")}<path d="M71 53q9-4 18 0-1 8-9 10-8-2-9-10z" fill="#121212"/>${linha("M80 63v3q-6 6-12 1M80 66q6 6 12 1",3,"#121212")}<path d="M75 71h10v6a5 5 0 0 1-10 0z" fill="var(--calor)"/></g><path d="M58 83q22 9 44 0" fill="none" stroke="var(--calor)" stroke-width="7" stroke-linecap="round"/><circle cx="80" cy="93" r="6" fill="var(--ambar)"/>`},
 prato:t=>{const v=Math.sin(t*Math.PI*4)*3*(1-t);return sombra(80,44)+`<g opacity=".8">${[56,80,104].map((x,i)=>linha(`M${x} ${36+(i%2?-v:v)}q-7-7 0-14t0-13`,4.5,"var(--txt2)")).join("")}</g><path d="M30 68q4-24 25-20 8-12 25-6 16-6 25 6 20-3 25 20z" fill="#F7F1E4"/><path d="M34 68q3-19 20-17 12-6 20 4 6 5 3 13z" fill="#7A4E2D"/><circle cx="48" cy="60" r="4" fill="#5B371E"/><circle cx="62" cy="58" r="4" fill="#5B371E"/><path d="M92 58q9-17 26-7-5 16-26 7z" fill="#5FA35A"/><path d="M86 60q1-14 12-17 5 14-12 17z" fill="#79BD73"/><path d="M14 66h132q-2 38-36 50H50Q16 104 14 66z" fill="var(--calor)"/><path d="M14 66h132l-1 10H15z" fill="#fff" opacity=".28"/><rect x="52" y="112" width="56" height="10" rx="5" fill="var(--calor)"/>${bri("M28 86q5 13 16 19")}`},
 mar:t=>{const a=Math.sin(t*Math.PI*7)*(1-t),x=tr(t,[[0,0],[.15,4],[.5,-9,"o"],[1,0]]);return `<g transform="translate(${f1(x)} ${f1(a*2)})"><g transform="translate(112 54) scale(${f1(1-.18*Math.abs(a))} 1) translate(-112 -54)"><path d="M108 54l34-24q6 4 2 24 4 20-2 24z" fill="#E0713F"/></g><path d="M62 24q18-20 36-10-7 9-5 20z" fill="#E0713F"/><path d="M12 54Q38 14 80 20q28 4 40 34-12 32-44 34Q36 92 12 54z" fill="#FF9A62"/><path d="M56 23q11 30 0 64l13 2q11-34 0-69zM88 22q10 32-2 64l10-4q9-28 1-56z" fill="#fff" opacity=".9"/><path d="M74 60q14 0 16 14-14 2-16-14z" fill="#E0713F"/><ellipse cx="80" cy="82" rx="26" ry="5" fill="#fff" opacity=".2"/><circle cx="36" cy="47" r="9" fill="#fff"/>${olho(35,48,5.5)}${linha("M22 63q7 5 14 0",3,"#121212")}</g>${[[14,28,4],[23,13,3],[9,8,2]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${f1(y-(t<1?((t*2+i*.3)%1)*8:0))}" r="${r}" fill="none" stroke="var(--dado)" stroke-width="2.500"/>`).join("")}<path d="M4 108q12-10 25 0t25 0 25 0 25 0 25 0 25 0v14H4z" fill="var(--dado)" opacity=".35"/>${linha("M4 108q12-10 25 0t25 0 25 0 25 0 25 0 25 0",5,"var(--dado)")}`},
 livro:t=>{const k=tr(t,[[0,0],[.12,0],[.5,1,"b"]]),p=0;return sombra(80,58)+`<path d="M12 52q34-12 68 6 34-18 68-6v62q-36-10-68 7-32-17-68-7z" fill="#8A4B3C"/><path d="M20 46q30-8 60 10v60q-30-15-60-9z" fill="#F7F1E4"/><path d="M140 46q-30-8-60 10v60q30-15 60-9z" fill="#E6DCC8"/>${linha("M31 63q19-3 38 6M31 78q19-3 38 6M31 93q19-3 38 6M129 78q-19-3-38 6M129 93q-19-3-38 6",3.5,"#A89D89")}<path d="M112 48v22l6-5 6 5V46z" fill="var(--calor)"/><g transform="translate(80 ${f1(mix(52,22,k)-5*p)}) scale(${f1(mix(.3,1,k))}) rotate(${f1((1-k)*-60)})"><path d="M0-19l5.600 11.900 13 1.700-9.500 9 2.400 12.900L0 10.200l-11.500 6.300 2.400-12.900-9.500-9 13-1.700z" fill="var(--ambar)" stroke="var(--ambar)" stroke-width="4" stroke-linejoin="round"/></g>${linha("M44 28v10M39 33h10M116 24v8M112 28h8",3.5,"var(--txt2)")}`}
};
/* o pote da ONG escolhida: vazio, com o símbolo dela na etiqueta */
const vidro=ong=>`<svg class="vidro" viewBox="254 8 80 122" aria-hidden="true">${potinho(0).replace(/<text[^]*?<\/text>/,"").replace(/<g id="moe"[^]*?<\/g>/,"").replace(/<g fill="var\(--calor\)">[^]*?<\/g>/,`<g fill="var(--calor)" transform="translate(-79.400 -15) scale(1.270)">${ONG_SIMB[ong]||ONG_SIMB.patas}</g>`)}</svg>`;
/* a linha cresce e o porquinho sobe junto, andando; no fim, comemora. y0: a altura de onde a pessoa parte */
const DAN=3000,X=m=>24+m/12*262,altura=(m,y0)=>y0-(y0-86)*(1-Math.exp(-m/4.2))/(1-Math.exp(-12/4.2)),sobeAno=t=>tr(t*DAN,[[0,0],[180,0],[2050,1,"io"]]);
function curva(t,y0=200){const Y=m=>altura(m,y0);const z=t*3000,k=tr(z,[[0,0],[180,0],[2050,1,"io"]]),m=12*k,n=Math.max(1,Math.ceil(m*3)),p=Array.from({length:n+1},(_,i)=>`${f1(X(m*i/n))} ${f1(Y(m*i/n))}`).join("L"),fa=k*Math.PI*9,h=k<1?Math.abs(Math.sin(fa))*4:0,pe=(b,a)=>[b+7*Math.cos(a),100-7*Math.max(0,Math.sin(a)),-8*Math.max(0,Math.sin(a))];
 return `<path d="M${p}L${f1(X(m))} 222L24 222Z" fill="var(--dado)" opacity=".16"/><path d="M${p}" fill="none" stroke="var(--dado)" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="${y0}" r="6" fill="var(--bfun)"/>${[3,6].map(v=>`<circle cx="${f1(X(v))}" cy="${f1(Y(v))}" r="${f1(6*Math.max(0,RIT.b(sg(m,v,v+1.2))-(m<=v?1:0)))}" fill="var(--dado)" stroke="var(--sup)" stroke-width="3"/>`).join("")}<g transform="translate(${f1(X(m))} ${f1(Y(m)-2)}) scale(.62) translate(-55 -101)">${k<1?porq({y:-h,r:mix(9,4,k),or:-3+3*Math.cos(2*fa),f:ver(F.calmo,3,-2),E:[-10+6*Math.cos(fa),60-3*Math.cos(fa)],D:[120-6*Math.cos(fa),58+3*Math.cos(fa)],pes:k>0?[pe(37,fa+Math.PI),pe(73,fa)]:undefined}):MOV.festa(z-2050)}</g>`}
/* quem está na tela: a chave muda quando muda a pergunta ou a resposta, e só então o movimento recomeça */
let vez=0,visto="";
const cena=(sel,d)=>{const e=$(sel);if(e)e.innerHTML=d};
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
const escolhido="#tela .obc[aria-checked=true] .fig",daAbertura=t=>cena("#obcena",abertura(t));
/* chamada depois de cada desenho da tela */
function anima(){
 const q=S.q,st=q?.modo==="ob"&&!BLOQ&&!precisaConta()&&!window.poteInativo?passos()[q.i]:"";
 const chave=st==="obj"&&q.abre?"abre"+q.abre:st==="obj"||st==="exp"?st+q[st]:st==="time"?st+q.ong:st==="previ"?st:"";
 const pediu=pedido;pedido=false;
 if(!chave)return visto?para():undefined;
 if(chave===visto)return;
 para();visto=chave;
 if(st==="obj"&&q.abre){if(q.abre===2)vive(()=>daAbertura(1));return}
 if(st==="time")return roda(1800,t=>cena("#obcausa",causa(q.ong,t)),undefined,pediu);
 if(st==="previ")return roda(DAN,t=>{cena("#obcurva",curva(t,PARTIDA[q.exp]));const k=sobeAno(t);$$("#tela [data-n]").forEach(b=>{b.textContent=(b.dataset.antes||"")+Math.round(b.dataset.n*k)+(b.dataset.depois||"")})});
 const p=OPC[q[st]],d=t=>cena(escolhido,quadro(POSE[p](t)));if(p)roda(DUR[p],d,()=>vive(()=>d(1)),pediu)}
/* a pessoa tocou no halter */
let subindo=false;
function levanta(fim){if(subindo)return;subindo=true;let bateu=false;const acaba=()=>{if(!subindo)return;subindo=false;clearTimeout(garante);fim()},garante=setTimeout(acaba,DAB+600);   // sem quadros de animação, segue assim mesmo

 roda(DAB,t=>{daAbertura(t);if(t*DAB>1740&&!bateu){bateu=true;vibrar(25)}},acaba,true)}
/* resposta do cadastro -> movimento */
const OPC={forca:"forca",gordura:"corda",saude:"sol",correr:"corre",nunca:"nunca",volta:"volta",ini:"menos",exp:"mais"},PARTIDA={nunca:200,volta:190,ini:180,exp:166};
const causa=(ong,t)=>(CAUSA[ong]||CAUSA.patas)(t);
return{anima,toque,levanta,abertura,vidro,causa:ong=>causa(ong,1),pose:v=>quadro(POSE[OPC[v]](1)),ano:exp=>curva(1,PARTIDA[exp])};
})();
