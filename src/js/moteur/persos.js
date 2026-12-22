/* Personnages : fiches d'apparence, marche de profil (8 images), dos assis, bustes de face */
const FICHES={
 yvan:{peau:'#e2ad84',ch:'#35302f',gris:'#a7a2a0',coif:'ebouriffe',yeux:'#3a2418',haut:'#5c2038',tee:'#ece9e4',style:'sweat',bas:'#2b3040',chauss:'#e6e2da',barbe:.16,chaine:1},
 bogdan:{peau:'#efc19c',ch:'#3b281d',coif:'court',lunettes:1,yeux:'#4a3222',haut:'#28405e',tee:'#dfe3e8',style:'col',bas:'#3a3632',chauss:'#33241a',barbe:.28},
 celine:{peau:'#f0c2a4',ch:'#2e1e1a',coif:'tresse',yeux:'#6f7f68',haut:'#efeae2',style:'v',sourire:1,taches:1,chaine:1,cils:1,levres:'#c8686c'},
 lea:{peau:'#f3c9ac',ch:'#3a2620',coif:'long',yeux:'#6f7f68',haut:'#6f8f8a',style:'rond',cils:1,sourire:1,taches:1,levres:'#cc6c70',jeune:1}, // 23 ans, sa mère en plus jeune et plus fine
 ouvreuse:{peau:'#efc79c',ch:'#17131a',coif:'chignon',yeux:'#241812',haut:'#25222c',tee:'#f2eee8',style:'uniforme',bas:'#25222c',chauss:'#120e14',levres:'#b8404c'},
 s1:{peau:'#e9bd9c',ch:'#c9c4bc',coif:'carre',yeux:'#567',haut:'#2a2430',style:'rond',cils:1},
 s2:{peau:'#8a5a3c',ch:'#1c1412',coif:'court',yeux:'#2a1810',haut:'#7a6a3c',style:'col'},
 s3:{peau:'#efc8a8',ch:'#b98a4a',coif:'long',yeux:'#486',haut:'#6a2a4a',style:'rond',cils:1},
 s4:{peau:'#e4b490',ch:'#8a8680',coif:'court',yeux:'#456',haut:'#3c4a3a',style:'col',lunettes:1},
 s5:{peau:'#d8a47c',ch:'#241a18',coif:'carre',yeux:'#321',haut:'#a85a3a',style:'rond',cils:1,lunettes:1}};
const MARCHE_N=8;
const reflet=c=>{const n=parseInt(c.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.min(255,Math.round(v*1.35+10)).toString(16).padStart(2,'0')).join('')};
/* ---- profil, tourné vers la droite, pieds en (0,0), ~57 de haut ---- */
function profil(p,f){const ph=f/MARCHE_N*Math.PI*2,marche=f>=0,o=k=>mixe(k,.8);
  const reb=marche&&Math.abs(Math.sin(ph))>.7?1:0,hy=-25+reb;
  const jambe=(q,som)=>{const a1=marche?Math.sin(q)*.55:0,leve=marche?Math.max(0,-Math.cos(q)):0,a2=a1-leve*.7,c=som?o(p.bas):p.bas;
    const [kx,ky]=seg(0,hy,12,a1,6,c),[ax,ay]=seg(kx,ky,10,a2,4.5,c);const py=Math.min(-3,d2(ay))-(leve>.4?1:0);
    rh(d2(ax-2.5),py,7.5,3,som?o(p.chauss):p.chauss);rh(d2(ax-2.5),py+2.5,7.5,.5,'#1a1210')};
  const bras=(a,som)=>{const c=som?o(p.haut):mixe(p.haut,1.08);const [ex,ey]=seg(0,hy-15,8,a,4.5,c),[mx,my]=seg(ex,ey,7,a*.6+.15,4,c);ovale2(d2(mx),d2(my)+1,1.8,1.8,som?o(p.peau):p.peau)};
  bras(marche?Math.sin(ph)*.55:-.08,1);jambe(ph+Math.PI,1);jambe(ph,0);
  rh(-5,hy-17,10,18,p.haut);rh(-5.5,hy-15,1,14,p.haut);rh(4.5,hy-14,1,11,p.haut);rh(-5.5,hy-15,3,16,o(p.haut));rh(-5,hy-1,10,1.5,o(p.haut));
  if(p.style==='sweat'){rh(-7,hy-18,6,5,o(p.haut));rh(3.5,hy-16,1.5,5,p.tee)}
  bras(marche?-Math.sin(ph)*.6:.05,0);
  const T=hy-24;rh(-2,hy-20,4.5,4,o(p.peau));ovale2(.5,T,5.5,6.5,p.peau);rh(5.5,T,1.5,2,p.peau);rh(4,T+3.5,2,1,mixe(p.peau,.7));
  rh(3,T-1.5,1.5,1.5,'#fff');rh(3.5,T-1.5,1,1.5,p.yeux);rh(2.5,T-3.5,3,.5,p.ch);
  if(p.barbe){ctx.globalAlpha=p.barbe*1.6;rh(0,T+3,5,3.5,p.ch);ctx.globalAlpha=1}
  ovale2(-2.5,T-2.5,4.5,5.5,p.ch);rh(-6.5,T-2,3.5,5,p.ch);rh(-2,T-7.5,6.5,3,p.ch);rh(-1.5,T-.5,2,2.5,mixe(p.peau,.88));
  rh(-3,T-7,4,.5,mixe(p.ch,1.3));if(p.lunettes){rh(-1,T-2,3,.5,'#1c1a20');rh(2,T-3,3.5,.5,'#1c1a20');rh(2,T+.5,3.5,.5,'#1c1a20');rh(2,T-3,.5,4,'#1c1a20');rh(5,T-3,.5,4,'#1c1a20')}
  if(p.coif==='chignon'){ovale2(-7.5,T-3.5,2.8,2.8,p.ch);ovale2(-8,T-4.5,1,.8,reflet(p.ch));rh(3,T-6,2.5,1.5,p.ch);rh(4,T+3.5,2,1,p.levres);rh(2.5,T-2,2.5,.5,'#17131a')}
  if(p.style==='uniforme'){rh(-1,hy-18,5.5,2.5,'#b8202c');rh(3,hy-16,1.5,5,'#d83a44');rh(1.5,hy-11,2.5,1,'#e0b850')}
  if(p.coif==='ebouriffe'){rh(3,T-6,3,1.5,p.ch);rh(-7,T-5,1.5,1.5,p.ch);rh(-3,T-8.5,2,1,p.ch);for(let i=0;i<16;i++)rh(d2(-6+rnd(i)*8.5),d2(T-7.5+rnd(i+40)*(rnd(i)>.55?2.5:7)),.5,1.5,p.gris)}}
function drawProfil(id,x,y,f,face){ombre(x,y,10);sprite(id+'_p'+f,14,62,28,64,()=>profil(FICHES[id],f),x,y,face<0)}
/* ---- de dos, assis : tête centrée en (0,0) ; k = taille (1 petit, 3 premier plan) ---- */
function dos(p,k){const e=(a,b,c,d,col)=>ovale2(d2(a*k),d2(b*k),d2(c*k),d2(d*k),col),ch=p.ch,cl=reflet(ch),so=mixe(ch,.72);
  e(0,15,10,8,mixe(p.haut,.85));e(-1,15.5,8.5,7,p.haut);rh(d2(-10*k),d2(15*k),d2(20*k),d2(10*k),mixe(p.haut,.85));rh(d2(-9.5*k),d2(15.5*k),d2(17*k),d2(9.5*k),p.haut);
  rh(d2(-2*k),d2(4*k),d2(4*k),d2(5*k),mixe(p.peau,.8));
  if(p.coif==='court'||p.coif==='ebouriffe'){e(-5.5,1,1,1.6,p.peau);e(5.5,1,1,1.6,mixe(p.peau,.85))}
  e(0,0,5.6,6.6,so);e(-.4,-.4,5,6,ch);
  if(p.coif==='long'||p.coif==='carre'){const l=p.coif==='long'?14:7;rh(d2(-5.6*k),0,d2(11.2*k),d2(l*k),so);rh(d2(-5.4*k),0,d2(9.8*k),d2(l*k),ch);for(let i=0;i<7*k;i++)rh(d2((-5+rnd(i)*9.5)*k),d2((rnd(i+9)*3-3)*k),.5,d2((l-1)*k),i%3?so:cl)}
  if(p.coif==='tresse'){for(let i=0;i<8*k;i++){const a=i/(8*k);rh(d2((-4.6+a*9.2)*k),d2((-4.5+Math.abs(a-.5)*4)*k),.5,d2(6*k),i%2?cl:so)}
    for(let i=0;i<6;i++)e(3.4+i*.75,5+i*2,1.9-i*.12,1.4,i%2?ch:cl)}
  e(-1.6,-3.6,2.4,1,cl);if(p.gris)for(let i=0;i<14*k;i++)rh(d2((-4.5+rnd(i)*9)*k),d2((-5+rnd(i+70)*9)*k),.5,d2(1.2*k),p.gris);
  if(p.coif==='ebouriffe'){e(-4,-5.2,1.3,1.3,ch);e(3,-6,1.6,1.2,ch);e(5,-3,1.2,1.4,ch)}}
function drawDos(id,x,y,k=1){sprite(id+'_d'+k,Math.ceil(12*k),Math.ceil(9*k),Math.ceil(24*k),Math.ceil(35*k),()=>dos(FICHES[id],k),x,y)}
/* ---- buste de face : tête centrée en (0,0) ---- */
function buste(p,o){p={tee:'#d8d2c8',...p};const S0=mixe(p.peau,.82),S1=mixe(p.peau,1.12),ch=p.ch,cl=reflet(ch),so=mixe(ch,.7),hs=mixe(p.haut,.78),hl=mixe(p.haut,1.12),j=p.jeune?.87:1;
  // cheveux derrière
  if(p.coif==='long'){ovale2(0,2,14*j,16,so);rh(-14*j,2,28*j,30,so);for(let i=0;i<30;i++)rh(d2((-13+rnd(i)*26)*j),2,.5,28+rnd(i+5)*4,i%3?ch:cl)}
  if(p.coif==='carre'){ovale2(0,0,14,15,so);rh(-14,0,28,14,so);for(let i=0;i<22;i++)rh(d2(-13.5+rnd(i)*27),0,.5,13,i%3?ch:cl)}
  if(p.coif==='tresse')ovale2(0,-2,12.5,14,so);
  // épaules, vêtement
  rh(-4.5,10,9,10,S0);rh(-4.5,14,7.5,6,p.peau);
  for(let k=0;k<34;k+=.5){const w=d2(Math.min(23,9+Math.sqrt(k)*5.2)*j);rh(-w,16+k,2*w,.5,p.haut);rh(w-4,16+k,4,.5,hs);if(k>5)rh(-w+1,16+k,1,.5,hl)}
  rh(-14,31,.5,18,hs);rh(14,31,.5,18,hs);
  if(p.style==='v'){for(let k=0;k<17;k+=.5){const w=d2(8.5-k*.45);rh(-w,15+k,2*w,.5,k>13?S0:p.peau);rh(-w-1,15+k,1,.5,hl);rh(w,15+k,1,.5,hs)}for(let i=-20;i<21;i+=2.5)if(Math.abs(i)>9)rh(i,24,.5,26,hs);for(let i=0;i<26;i++)rh(d2(-6+rnd(i)*12),d2(17+rnd(i+3)*7),.5,.5,S0)}
  if(p.style==='sweat'){for(let k=0;k<34;k+=.5){const w=d2(Math.max(3,8-k*.16));rh(-w,16+k,2*w,.5,p.tee);rh(-w-.5,16+k,.5,.5,'#c9c4c8');rh(w,16+k,.5,.5,'#8c868c')}for(let k=0;k<6;k+=.5){const w=d2(5.5-k*.8);rh(-w,16+k,2*w,.5,p.peau)}
    for(let k=0;k<12;k+=.5){rh(d2(-12-k*.1),14+k,d2(5-k*.12),.5,hl);rh(d2(7+k*.05),14+k,d2(5-k*.12),.5,hs)}rh(-9.5,22,1,13,'#e8e0dc');rh(9,22,1,11,'#e8e0dc')}
  if(p.style==='col'){rh(-6,16,12,3,p.tee);for(let k=0;k<6;k+=.5){rh(-8+k*.6,15+k,4,.5,p.tee);rh(4-k*.6,15+k,4,.5,mixe(p.tee,.85))}}
  if(p.style==='rond'){for(let k=0;k<5;k+=.5){const w=d2(7-k*1.1);rh(-w,16+k,2*w,.5,p.peau)}rh(-7.5,16,1,1.5,hl);rh(6.5,16,1,1.5,hs)}
  if(p.chaine)for(let a=-6;a<=6;a+=.5)rh(a,d2(21.5-a*a*.13),.5,.5,rnd(a+9)>.35?'#f2cc5a':'#a87a20');
  // tête
  ovale2(-11.5*j,1,2,3.5,p.peau);ovale2(11.5*j,1,2,3.5,S0);
  const rx=11*j;ovale2(0,-1,rx,13,S0);ovale2(0,5,9*j,9.5,S0);ovale2(-1,-1.5,rx-1.5,12.5,p.peau);ovale2(-.8,4.5,8*j,9,p.peau);ovale2(-4,-6.5,4,2,S1);
  ctx.globalAlpha=.2;ovale2(-6,5,2.5,1.5,'#e8705c');ovale2(5.5,5,2.5,1.5,'#d8604c');ctx.globalAlpha=1;
  if(p.taches)for(let i=0;i<30;i++)rh(d2(-8+rnd(i+2)*16),d2(1.5+rnd(i+50)*4.5),.5,.5,mixe(p.peau,.86));
  if(p.barbe){ctx.globalAlpha=p.barbe;for(let k=6;k<14;k+=.5){const w=d2(8.8*Math.sqrt(Math.max(0,1-(k-5)*(k-5)/85)));rh(-w,k,2*w,.5,ch)}rh(-4,6,8,1.5,ch);ctx.globalAlpha=1}
  // yeux
  const g=o.g||0;[-5,5].forEach(cx=>{cx*=j;if(o.b){rh(d2(cx-2.5),.5,5,.5,mixe(p.peau,.55))}else{rh(d2(cx-2.5),-1,5,2.5,'#f8f2ec');rh(d2(cx-1.5+g),-1.5,3,3,p.yeux);rh(d2(cx-.5+g),-1,1,2,'#0c0808');rh(d2(cx-1+g),-1,.5,.5,'#fff');rh(d2(cx-3),-2,6,p.cils?1:.5,p.cils?'#22140f':mixe(p.peau,.45));if(p.cils)rh(d2(cx+(cx<0?-3.5:3)),-2,.5,1,'#22140f');rh(d2(cx-2),1.5,4,.5,S0)}
    rh(d2(cx-2.5),-6,5,1,reflet(ch));rh(d2(cx+(cx<0?-3.5:2.5)),-5.5,1,1,reflet(ch))});
  if(p.lunettes){[-5,5].forEach(cx=>{rh(cx-4,-3.5,8,.5,'#1c1a20');rh(cx-4,3,8,.5,'#1c1a20');rh(cx-4,-3,.5,6,'#1c1a20');rh(cx+3.5,-3,.5,6,'#1c1a20')});rh(-1,-1.5,2,.5,'#1c1a20')}
  // nez, bouche
  rh(1,-1,.5,5,S0);rh(-1,-1,1,4.5,S1);rh(-2,4.5,4.5,.5,mixe(p.peau,.68));rh(-1,3.5,1.5,.5,S1);
  const lv=p.levres||mixe(p.peau,.72);
  if(o.m===1){rh(-3,7.5,6,3,'#4a1418');rh(-2.5,7.5,5,1,'#f4ece4');rh(-3,10.5,6,.5,lv)}else if(o.m===2){rh(-2.5,8,5,1.5,'#4a1418');rh(-2.5,9.5,5,.5,lv)}
  else{rh(-3.5,8.5,7,.5,mixe(p.peau,.5));rh(-4,8,.5,.5,mixe(p.peau,.55));rh(3.5,8,.5,.5,mixe(p.peau,.55));rh(-3,9,6,1,lv);if(p.sourire||o.s){rh(-4.5,8,1,.5,mixe(p.peau,.5));rh(3.5,8,1,.5,mixe(p.peau,.5));rh(-5.5,7,.5,1,S0);rh(5,7,.5,1,S0)}}
  // cheveux devant
  if(p.coif==='ebouriffe'){ovale2(0,-10,12,7,so);ovale2(-.5,-11,11.5,6.5,ch);rh(-12,-9,3,9,ch);rh(9.5,-9,3,10,so);
    [[-9,5],[-6.5,6.5],[-4,4.5],[-1,7],[2,5],[4.5,6.5],[7.5,5]].forEach(([a,l],i)=>{for(let k=0;k<l;k+=.5)rh(d2(a+k*.35*(i%2?1:-.4)),-10+k,d2(3-k*.35),.5,ch)});
    [[-10,-15,3],[-4,-18,4],[3,-18.5,3.5],[8,-15.5,3]].forEach(([a,b,s])=>ovale2(a,b,s,2,ch));
    for(let i=0;i<52;i++){const a=rnd(i)*22-11;rh(d2(a),d2(-17+rnd(i+90)*9),i%3?.5:1.5,i%3?1+rnd(i+7)*2:.5,i%5<3?p.gris:cl)}}
  if(p.coif==='court'){ovale2(0,-10.5,11.5,5.5,so);ovale2(-.5,-11,11,5.2,ch);rh(-11.5,-10,2,8,ch);rh(9.5,-10,2,8,so);for(let i=0;i<18;i++)rh(d2(-9+rnd(i)*17),d2(-15+rnd(i+20)*4),2,.5,i%3?cl:so)}
  if(p.coif==='tresse'){for(let k=0;k<9;k+=.5){const y=-15+k,w=11.8*Math.sqrt(Math.max(0,1-Math.pow((y+1)/14.6,2))),c=Math.max(0,(k-3.5)*1.9);rh(-d2(w),y,d2(w-c)+.5,.5,ch);rh(d2(c),y,d2(w-c),.5,ch)}
    rh(-12,-7,2,9,ch);rh(10,-7,2,8,so);for(let i=0;i<14;i++)rh(d2(-9+i*1.35),d2(-13.5+Math.abs(i-7)*.5),1.5,.5,i%3?cl:so);
    for(let k=0;k<13;k+=.5){rh(d2(10.5+Math.sin(k*.3)),k,.5,.5,ch);rh(d2(-10.5-Math.sin(k*.25)*1.2),k,.5,.5,ch)}
    for(let i=0;i<9;i++){const yy=9+i*3.4,xx=-11.5-Math.sin(i*.35)*1.5;ovale2(d2(xx),yy,3.4-i*.12,2.4,so);ovale2(d2(xx-1.2),yy-.5,1.7,1.5,ch);ovale2(d2(xx+1.2),yy,1.6,1.4,i%2?cl:ch)}rh(-13.5,38,4,1.5,'#8a6a5a');rh(-13.5,39.5,4,6,ch)}
  if(p.coif==='long'||p.coif==='carre'){for(let k=0;k<11;k+=.5){const y=-15+k,w=12.5*j*Math.sqrt(Math.max(0,1-Math.pow((y+1)/15,2))),c=Math.pow(k/11,1.6)*9;rh(-d2(w),y,d2(w-c)+.5,.5,ch);rh(d2(c),y,d2(w-c),.5,ch)}
    const L=p.coif==='long'?32:14;rh(d2(-13.5*j),-5,3.5,L,ch);rh(d2(10*j),-5,3.5,L,so);rh(d2(-12.5*j),-4,.5,L-2,cl);rh(d2(-10.5*j),-3,.5,L-4,so);rh(d2(11.5*j),-3,.5,L-4,ch);rh(-7,-12.5,5,.5,cl);rh(2,-13,4,.5,cl);rh(-.5,-15,.5,4,mixe(p.peau,.8))}}
function drawBuste(id,x,y,o={}){const n=id.charCodeAt(0)*7+id.length*31+id.charCodeAt(1)*3,b=o.b??((t+n*13)%(190+n%60)<7?1:0),parle=speech&&speech.who===id&&speech.n<speech.text.length;
  const m=parle?[1,0,2,0][(t>>2)%4]:0,g=o.g||0,s=o.s?1:0,re=Math.sin((t+n*9)/46)>.55?.5:0;
  sprite([id,b,m,g,s].join('_'),26,22,52,72,()=>buste(FICHES[id],{b,m,g,s}),x,y+re)}
