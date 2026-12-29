/* Personnages : fiches d'apparence, marche de profil (8 images), dos assis, bustes de face */
const FICHES={
 yvan:{peau:'#e2ad84',ch:'#35302f',gris:'#a7a2a0',coif:'ebouriffe',yeux:'#3a2418',haut:'#5c2038',tee:'#ece9e4',style:'sweat',bas:'#2b3040',chauss:'#e6e2da',barbe:.16,chaine:1},
 bogdan:{peau:'#efc19c',ch:'#3b281d',coif:'court',lunettes:1,yeux:'#4a3222',haut:'#28405e',tee:'#dfe3e8',style:'col',bas:'#3a3632',chauss:'#33241a',barbe:.28},
 celine:{peau:'#f0c2a4',ch:'#2e1e1a',coif:'tresse',yeux:'#6f7f68',haut:'#efeae2',style:'v',bas:'#262c3c',chauss:'#e6e0d4',sourire:1,taches:7,chaine:1,cils:1,levres:'#c8686c'},
 lea:{peau:'#f3c9ac',ch:'#3a2620',coif:'long',yeux:'#6f7f68',haut:'#6f8f8a',style:'rond',cils:1,sourire:1,taches:5,levres:'#cc6c70',jeune:1}, // 23 ans, sa mère en plus jeune et plus fine
 mamie:{peau:'#efcdb4',ch:'#e6e2de',coif:'boucle',yeux:'#56708a',haut:'#7a5a8c',style:'rond',lunettes:1,rides:1,perles:1,levres:'#b8606a',sourire:1},
 voisin:{peau:'#e8b896',ch:'#6e5038',coif:'court',yeux:'#46607a',haut:'#4a5a34',tee:'#e8e0cc',style:'col',barbe:.4,moustache:1},
 bb:{peau:'#ecc09c',ch:'#7a4a26',coif:'court',yeux:'#3a5a3a',haut:'#3f8a4a',tee:'#3f8a4a',style:'rond',bas:'#4a5470',chauss:'#e0ddd6'},
 hm:{peau:'#e6b48e',ch:'#1e1816',coif:'ebouriffe',gris:'#3a302c',yeux:'#2e2018',haut:'#d8a22e',tee:'#f4f0e4',style:'sweat',bas:'#2a3450',chauss:'#b83a34'},
 vigile:{peau:'#c89268',ch:'#1a1514',coif:'court',yeux:'#2a1a12',haut:'#1c1e26',tee:'#f0ece4',style:'gilet',bas:'#1c1e26',chauss:'#0e0c10',barbe:.4},
 yvanM:{peau:'#e2ad84',ch:'#35302f',gris:'#a7a2a0',coif:'ebouriffe',yeux:'#3a2418',haut:'#3c3f4b',tee:'#ece9e4',style:'sweat',bas:'#2b3040',chauss:'#e6e2da',barbe:.16,chaine:1,manteau:1},
 celineM:{peau:'#f0c2a4',ch:'#2e1e1a',coif:'tresse',yeux:'#6f7f68',haut:'#d01f2e',style:'',bas:'#262c3c',chauss:'#e6e0d4',levres:'#c8686c',manteau:1},
 leaM:{peau:'#f3c9ac',ch:'#3a2620',coif:'long',yeux:'#6f7f68',haut:'#2f6a62',style:'',levres:'#cc6c70',manteau:1},
 barman:{peau:'#d9a27a',ch:'#241a16',coif:'court',yeux:'#2e1e14',haut:'#f0ebe0',tee:'#f0ebe0',style:'gilet',moustache:1},
 ouvreuse:{peau:'#efc79c',ch:'#17131a',coif:'chignon',yeux:'#241812',haut:'#25222c',tee:'#f2eee8',style:'uniforme',bas:'#25222c',chauss:'#120e14',levres:'#b8404c'},
 s1:{peau:'#e9bd9c',ch:'#c9c4bc',coif:'carre',yeux:'#567',haut:'#2a2430',style:'rond',cils:1},
 s2:{peau:'#8a5a3c',ch:'#1c1412',coif:'court',yeux:'#2a1810',haut:'#7a6a3c',style:'col'},
 s3:{peau:'#efc8a8',ch:'#b98a4a',coif:'long',yeux:'#486',haut:'#6a2a4a',style:'rond',cils:1},
 s4:{peau:'#e4b490',ch:'#8a8680',coif:'court',yeux:'#456',haut:'#3c4a3a',style:'col',lunettes:1},
 s5:{peau:'#d8a47c',ch:'#241a18',coif:'carre',yeux:'#321',haut:'#a85a3a',style:'rond',cils:1,lunettes:1}};
const MARCHE_N=8;
const reflet=c=>{const n=parseInt(c.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.min(255,Math.round(v*1.35+10)).toString(16).padStart(2,'0')).join('')};
/* ---- profil, tourné vers la droite, pieds en (0,0), ~57 de haut ---- */
function profil(p,f,q){p={bas:'#2c2a34',chauss:'#1a1416',...p};const ph=f/MARCHE_N*Math.PI*2,marche=f>=0,o=k=>mixe(k,.8);
  const reb=marche&&Math.abs(Math.sin(ph))>.7?1:0,hy=-25+reb;
  const jambe=(q,som)=>{const a1=marche?Math.sin(q)*.55:0,leve=marche?Math.max(0,-Math.cos(q)):0,a2=a1-leve*.7,c=som?o(p.bas):p.bas;
    const [kx,ky]=seg(0,hy,12,a1,6,c),[ax,ay]=seg(kx,ky,10,a2,4.5,c);const py=Math.min(-3,d2(ay))-(leve>.4?1:0);
    rh(d2(ax-2.5),py,7.5,3,som?o(p.chauss):p.chauss);rh(d2(ax-2.5),py+2.5,7.5,.5,'#1a1210')};
  const bras=(a,som)=>{const c=som?o(p.haut):mixe(p.haut,1.08);const [ex,ey]=seg(0,hy-15,8,a,4.5,c),[mx,my]=seg(ex,ey,7,a*.6+.15,4,c);ovale2(d2(mx),d2(my)+1,1.8,1.8,som?o(p.peau):p.peau)};
  if(p.coif==='tresse')for(let i=0;i<7;i++)ovale2(-6-i*.25,hy-22+i*2.6,2,1.7,i%2?p.ch:reflet(p.ch));
  if(p.coif==='tresse'){seg(-6,hy-28,12,-.25,.5,p.ch);seg(-5,hy-22,9,-.4,.5,p.ch)}
  const poing=(a,som)=>{const c=som?o(p.haut):mixe(p.haut,1.08),[ex,ey]=seg(0,hy-15,6,a*.55,4.5,c),[mx,my]=seg(ex,ey,8,a,4,c);ovale2(d2(mx),d2(my),2.3,2.3,som?o(p.peau):p.peau)};
  if(q!==undefined)poing([1.3,1.9,1.5,2.1][q],1);else bras(marche?Math.sin(ph)*.55:-.08,1);jambe(ph+Math.PI,1);jambe(ph,0);
  rh(-5,hy-17,10,18,p.haut);rh(-5.5,hy-15,1,14,p.haut);rh(4.5,hy-14,1,11,p.haut);rh(-5.5,hy-15,3,16,o(p.haut));rh(-5,hy-1,10,1.5,o(p.haut));
  if(p.manteau){rh(-5.5,hy-2,11,15,p.haut);rh(-5.5,hy-2,3,15,o(p.haut));rh(3,hy-14,.5,26,o(p.haut))}
  if(p.echarpe){rh(-3.5,hy-20,8,3.5,p.echarpe);rh(-5.5,hy-18,3,11,mixe(p.echarpe,.85))}
  if(p.style==='sweat'){rh(-7,hy-18,6,5,o(p.haut));rh(3.5,hy-16,1.5,5,p.tee)}
  if(q!==undefined)poing([2.1,1.4,1.8,1.2][q],0);else bras(marche?-Math.sin(ph)*.6:.05,0);
  const T=hy-24;rh(-2,hy-20,4.5,4,o(p.peau));ovale2(.5,T,5.5,6.5,p.peau);rh(5.5,T,1.5,2,p.peau);rh(4,T+3.5,2,1,mixe(p.peau,.7));
  rh(3,T-1.5,1.5,1.5,'#fff');rh(3.5,T-1.5,1,1.5,p.yeux);rh(2.5,T-3.5,3,.5,p.ch);
  if(p.barbe){ctx.globalAlpha=p.barbe*1.6;rh(0,T+3,5,3.5,p.ch);ctx.globalAlpha=1}
  ovale2(-2.5,T-2.5,4.5,5.5,p.ch);rh(-6.5,T-2,3.5,5,p.ch);rh(-2,T-7.5,6.5,3,p.ch);rh(-1.5,T-.5,2,2.5,mixe(p.peau,.88));
  rh(-3,T-7,4,.5,mixe(p.ch,1.3));if(p.lunettes){rh(-1,T-2,3,.5,'#1c1a20');rh(2,T-3,3.5,.5,'#1c1a20');rh(2,T+.5,3.5,.5,'#1c1a20');rh(2,T-3,.5,4,'#1c1a20');rh(5,T-3,.5,4,'#1c1a20')}
  if(p.coif==='long'||p.coif==='carre'){const l=p.coif==='long'?17:9;rh(-7,T-3,5.5,l,p.ch);rh(-6,T-2,.5,l-2,reflet(p.ch));rh(-4,T-1,.5,l-3,mixe(p.ch,.7))}
  if(p.coif==='boucle')[[-6,-5],[-7,-1],[-3,-7.5],[1,-7],[-6,2],[-3,-3]].forEach(([a,b],i)=>ovale2(a,T+b,2.8,2.5,i%2?p.ch:mixe(p.ch,.88)));
  if(p.coif==='tresse'){seg(1,T-3,12,.12,1,p.ch);seg(2.5,T-5,8,.1,.5,reflet(p.ch))}
  if(p.coif==='chignon'){ovale2(-7.5,T-3.5,2.8,2.8,p.ch);ovale2(-8,T-4.5,1,.8,reflet(p.ch));rh(3,T-6,2.5,1.5,p.ch);rh(4,T+3.5,2,1,p.levres);rh(2.5,T-2,2.5,.5,'#17131a')}
  if(p.style==='uniforme'){rh(-1,hy-18,5.5,2.5,'#b8202c');rh(3,hy-16,1.5,5,'#d83a44');rh(1.5,hy-11,2.5,1,'#e0b850')}
  if(p.moustache)rh(3.5,T+2.5,3,1,p.ch);
  if(p.chapeau){const c=p.chapeau.c;if(p.chapeau.t==='haut'){rh(-6,T-16,10,11,c);rh(-6,T-16,1.5,11,reflet(c));rh(-6,T-7.5,10,2,'#8c2030');rh(-9,T-5.5,17,1.5,c)}else{ovale2(-1.5,T-5,6.5,4.5,c);rh(-8,T-4,13.5,2.5,mixe(c,.82));ovale2(-2,T-10,2,2,mixe(c,1.3))}}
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
    for(let i=0;i<6;i++)e(3.4+i*.75,5+i*2,1.9-i*.12,1.4,i%2?ch:cl);[[-5.4,0,11,-.12],[-4.4,3,9,.1],[5.6,-1,8,.2],[-2,4,6,-.2],[1.5,5,6,.15]].forEach(([a,b,l,v],i)=>seg(a*k,b*k,l*k,v,i<1?1:.5,i%2?cl:ch))}
  if(p.coif==='boucle')for(let i=0;i<14;i++)e(-4.5+rnd(i)*9,-5+rnd(i+30)*9,2,1.8,i%2?ch:so);
  e(-1.6,-3.6,2.4,1,cl);if(p.gris)for(let i=0;i<14*k;i++)rh(d2((-4.5+rnd(i)*9)*k),d2((-5+rnd(i+70)*9)*k),.5,d2(1.2*k),p.gris);
  if(p.coif==='ebouriffe'){e(-4,-5.2,1.3,1.3,ch);e(3,-6,1.6,1.2,ch);e(5,-3,1.2,1.4,ch)}}
function drawDos(id,x,y,k=1){sprite(id+'_d'+k,Math.ceil(12*k),Math.ceil(9*k),Math.ceil(24*k),Math.ceil(35*k),()=>dos(FICHES[id],k),x,y)}
/* ---- buste de face : tête centrée en (0,0) ---- */
function buste(p,o){p={tee:'#d8d2c8',...p};const S0=mixe(p.peau,.82),S1=mixe(p.peau,1.12),ch=p.ch,cl=reflet(ch),so=mixe(ch,.7),hs=mixe(p.haut,.78),hl=mixe(p.haut,1.12),j=p.jeune?.87:1;
  // cheveux derrière
  if(p.coif==='long'){ovale2(0,2,14*j,16,so);rh(-14*j,2,28*j,30,so);for(let i=0;i<30;i++)rh(d2((-13+rnd(i)*26)*j),2,.5,28+rnd(i+5)*4,i%3?ch:cl)}
  if(p.coif==='carre'){ovale2(0,0,14,15,so);rh(-14,0,28,14,so);for(let i=0;i<22;i++)rh(d2(-13.5+rnd(i)*27),0,.5,13,i%3?ch:cl)}
  if(p.coif==='tresse')ovale2(0,-2,12.5,14,so);
  if(p.coif==='boucle'){ovale2(0,-2,14,14,so);for(let i=0;i<13;i++){const a=Math.PI*(.02+i/12*.96)+Math.PI;ovale2(d2(Math.cos(a)*13),d2(Math.sin(a)*13+3),3.5,3.5,i%2?ch:mixe(ch,.88))}}
  // épaules, vêtement
  rh(-4.5,10,9,10,S0);rh(-4.5,14,7.5,6,p.peau);
  for(let k=0;k<34;k+=.5){const w=d2(Math.min(23,9+Math.sqrt(k)*5.2)*j);rh(-w,16+k,2*w,.5,p.haut);rh(w-4,16+k,4,.5,hs);if(k>5)rh(-w+1,16+k,1,.5,hl)}
  rh(-14,31,.5,18,hs);rh(14,31,.5,18,hs);
  if(p.style==='v'){for(let k=0;k<17;k+=.5){const w=d2(8.5-k*.45);rh(-w,15+k,2*w,.5,k>13?S0:p.peau);rh(-w-1,15+k,1,.5,hl);rh(w,15+k,1,.5,hs)}for(let i=-20;i<21;i+=2.5)if(Math.abs(i)>9)rh(i,24,.5,26,hs);for(let i=0;i<5;i++)rh(d2(-6+rnd(i)*12),d2(17+rnd(i+3)*7),.5,.5,S0)}
  if(p.style==='sweat'){for(let k=0;k<34;k+=.5){const w=d2(Math.max(3,8-k*.16));rh(-w,16+k,2*w,.5,p.tee);rh(-w-.5,16+k,.5,.5,'#c9c4c8');rh(w,16+k,.5,.5,'#8c868c')}for(let k=0;k<6;k+=.5){const w=d2(5.5-k*.8);rh(-w,16+k,2*w,.5,p.peau)}
    for(let k=0;k<12;k+=.5){rh(d2(-12-k*.1),14+k,d2(5-k*.12),.5,hl);rh(d2(7+k*.05),14+k,d2(5-k*.12),.5,hs)}rh(-9.5,22,1,13,'#e8e0dc');rh(9,22,1,11,'#e8e0dc')}
  if(p.style==='col'){rh(-6,16,12,3,p.tee);for(let k=0;k<6;k+=.5){rh(-8+k*.6,15+k,4,.5,p.tee);rh(4-k*.6,15+k,4,.5,mixe(p.tee,.85))}}
  if(p.style==='rond'){for(let k=0;k<5;k+=.5){const w=d2(7-k*1.1);rh(-w,16+k,2*w,.5,p.peau)}rh(-7.5,16,1,1.5,hl);rh(6.5,16,1,1.5,hs)}
  if(p.chaine)for(let a=-6;a<=6;a+=.5)rh(a,d2(21.5-a*a*.13),.5,.5,rnd(a+9)>.35?'#f2cc5a':'#a87a20');
  // tête
  ovale2(-11.5*j,1,2,3.5,p.peau);ovale2(11.5*j,1,2,3.5,S0);
  const rx=11*j;ovale2(0,-1,rx,13,S0);ovale2(0,5,9*j,9.5,S0);ovale2(-1,-1.5,rx-1.5,12.5,p.peau);ovale2(-.8,4.5,8*j,9,p.peau);ovale2(-4,-6.5,4,2,S1);
  ctx.globalAlpha=.2;ovale2(-6,5,2.5,1.5,'#e8705c');ovale2(5.5,5,2.5,1.5,'#d8604c');ctx.globalAlpha=1;
  if(o.r){ctx.globalAlpha=.38;ovale2(-6,4.5,3.8,2.6,'#ee4a40');ovale2(5.5,4.5,3.8,2.6,'#e23e36');ctx.globalAlpha=.25;ovale2(0,3,8,2,'#ee4a40');ctx.globalAlpha=1}
  if(p.taches)for(let i=0;i<p.taches;i++)rh(d2(-8+rnd(i+2)*16),d2(1.5+rnd(i+50)*4.5),.5,.5,mixe(p.peau,.86));
  if(p.barbe){ctx.globalAlpha=p.barbe;for(let k=6;k<14;k+=.5){const w=d2(8.8*Math.sqrt(Math.max(0,1-(k-5)*(k-5)/85)));rh(-w,k,2*w,.5,ch)}rh(-4,6,8,1.5,ch);ctx.globalAlpha=1}
  // yeux
  const g=o.g||0;[-5,5].forEach(cx=>{cx*=j;if(o.b){rh(d2(cx-2.5),.5,5,.5,mixe(p.peau,.55))}else{rh(d2(cx-2.5),-1,5,2.5,'#f8f2ec');const e=o.d?.5:-1.5;rh(d2(cx-1.5+g),Math.max(-1,e),3,o.d?1.5:3,p.yeux);rh(d2(cx-.5+g),e+.5,1,o.d?1:2,'#0c0808');if(o.d)rh(d2(cx-3),-1.5,6,1.5,mixe(p.peau,.92));else rh(d2(cx-1+g),-1,.5,.5,'#fff');rh(d2(cx-3),-2,6,p.cils?1:.5,p.cils?'#22140f':mixe(p.peau,.45));if(p.cils)rh(d2(cx+(cx<0?-3.5:3)),-2,.5,1,'#22140f');rh(d2(cx-2),1.5,4,.5,S0)}
    rh(d2(cx-2.5),-6,5,1,reflet(ch));rh(d2(cx+(cx<0?-3.5:2.5)),-5.5,1,1,reflet(ch))});
  if(p.rides){[-8.5,7].forEach(x=>{rh(x,2.5,1.5,.5,S0);rh(x,4,1.5,.5,S0)});rh(-5.5,7,.5,3,S0);rh(5.5,7,.5,3,S0);rh(-4,-9,8,.5,S0);rh(-3,-7.5,6,.5,S0)}
  if(p.perles)for(let a=-7;a<=7;a+=2)ovale2(a,d2(20.5-a*a*.07),1,1,'#fbf4ea');
  if(p.lunettes){[-5,5].forEach(cx=>{rh(cx-4,-3.5,8,.5,'#1c1a20');rh(cx-4,3,8,.5,'#1c1a20');rh(cx-4,-3,.5,6,'#1c1a20');rh(cx+3.5,-3,.5,6,'#1c1a20')});rh(-1,-1.5,2,.5,'#1c1a20')}
  // nez, bouche
  rh(1,-1,.5,5,S0);rh(-1,-1,1,4.5,S1);rh(-2,4.5,4.5,.5,mixe(p.peau,.68));rh(-1,3.5,1.5,.5,S1);
  const lv=p.levres||mixe(p.peau,.72);
  if(o.t){rh(-3.5,9,7,.5,mixe(p.peau,.5));rh(-4.5,9.5,1.5,.5,mixe(p.peau,.5));rh(3,9.5,1.5,.5,mixe(p.peau,.5));rh(-5,10,.5,1,S0);rh(4.5,10,.5,1,S0);rh(-2,10.5,4,.5,S0);rh(-3,-7,2,1,ch);rh(1,-7,2,1,ch);rh(7,3,1,1.5,'#a8d4ff');rh(7,5,1.5,3,'#8cc4ff')}else if(o.m===1){rh(-3,7.5,6,3,'#4a1418');rh(-2.5,7.5,5,1,'#f4ece4');rh(-3,10.5,6,.5,lv)}else if(o.m===2){rh(-2.5,8,5,1.5,'#4a1418');rh(-2.5,9.5,5,.5,lv)}
  else{rh(-3.5,8.5,7,.5,mixe(p.peau,.5));rh(-4,8,.5,.5,mixe(p.peau,.55));rh(3.5,8,.5,.5,mixe(p.peau,.55));rh(-3,9,6,1,lv);if(o.s){rh(-5,7.5,1,.5,mixe(p.peau,.5));rh(4,7.5,1,.5,mixe(p.peau,.5));}if((p.sourire&&!o.n)||o.s){rh(-4.5,8,1,.5,mixe(p.peau,.5));rh(3.5,8,1,.5,mixe(p.peau,.5));rh(-5.5,7,.5,1,S0);rh(5,7,.5,1,S0)}}
  // cheveux devant
  if(p.coif==='ebouriffe'){ovale2(0,-10,12,7,so);ovale2(-.5,-11,11.5,6.5,ch);rh(-12,-9,3,9,ch);rh(9.5,-9,3,10,so);
    [[-9,5],[-6.5,6.5],[-4,4.5],[-1,7],[2,5],[4.5,6.5],[7.5,5]].forEach(([a,l],i)=>{for(let k=0;k<l;k+=.5)rh(d2(a+k*.35*(i%2?1:-.4)),-10+k,d2(3-k*.35),.5,ch)});
    [[-10,-15,3],[-4,-18,4],[3,-18.5,3.5],[8,-15.5,3]].forEach(([a,b,s])=>ovale2(a,b,s,2,ch));
    for(let i=0;i<52;i++){const a=rnd(i)*22-11;rh(d2(a),d2(-17+rnd(i+90)*9),i%3?.5:1.5,i%3?1+rnd(i+7)*2:.5,i%5<3?p.gris:cl)}}
  if(p.coif==='boucle'){[[-9,-9],[-5.5,-12],[-1.5,-13.5],[3,-13],[7,-11],[10,-8],[-11.5,-4],[11.5,-3.5]].forEach(([a,b],i)=>{ovale2(a,b,3.6,3.2,i%2?ch:mixe(ch,.9));ovale2(a-1,b-1,1.3,1,'#fff')})}
  if(p.coif==='court'){ovale2(0,-10.5,11.5,5.5,so);ovale2(-.5,-11,11,5.2,ch);rh(-11.5,-10,2,8,ch);rh(9.5,-10,2,8,so);for(let i=0;i<18;i++)rh(d2(-9+rnd(i)*17),d2(-15+rnd(i+20)*4),2,.5,i%3?cl:so)}
  if(p.coif==='tresse'){for(let k=0;k<9;k+=.5){const y=-15+k,w=11.8*Math.sqrt(Math.max(0,1-Math.pow((y+1)/14.6,2))),c=Math.max(0,(k-3.5)*1.9);rh(-d2(w),y,d2(w-c)+.5,.5,ch);rh(d2(c),y,d2(w-c),.5,ch)}
    rh(-12,-7,2,9,ch);rh(10,-7,2,8,so);for(let i=0;i<14;i++)rh(d2(-9+i*1.35),d2(-13.5+Math.abs(i-7)*.5),1.5,.5,i%3?cl:so);
    const meche=(x,y,l,a,w,c,q=.35)=>{for(let k=0;k<l;k+=.5)rh(d2(x+Math.sin(k*q)*a+k*a*.05),y+k,k>l*.7?.5:w,.5,c)};
    meche(9.5,-8,27,1.2,1.5,ch);meche(11,-6,31,1.6,1,cl,.28);meche(8.5,-9,15,1.3,.5,ch,.45);meche(12.5,-3,23,-1,.5,so);meche(-10.5,-8,22,-1.1,1.5,ch);meche(-9,-9,14,-1.2,.5,cl,.45);meche(-12.5,-4,17,-1.3,.5,ch,.3);
    for(let i=0;i<9;i++){const yy=9+i*3.4,xx=-11.5-Math.sin(i*.35)*1.5;ovale2(d2(xx),yy,3.4-i*.12,2.4,so);ovale2(d2(xx-1.2),yy-.5,1.7,1.5,ch);ovale2(d2(xx+1.2),yy,1.6,1.4,i%2?cl:ch)}rh(-13.5,38,4,1.5,'#8a6a5a');rh(-13.5,39.5,4,6,ch);[[12,-1.4],[19,1.6],[27,-1.5],[33,1.4]].forEach(([y,v])=>seg(-11.5+v*2,y,5,v*.5,.5,ch))}
  if(p.coif==='long'||p.coif==='carre'){for(let k=0;k<11;k+=.5){const y=-15+k,w=12.5*j*Math.sqrt(Math.max(0,1-Math.pow((y+1)/15,2))),c=Math.pow(k/11,1.6)*9;rh(-d2(w),y,d2(w-c)+.5,.5,ch);rh(d2(c),y,d2(w-c),.5,ch)}
    const L=p.coif==='long'?32:14;rh(d2(-13.5*j),-5,3.5,L,ch);rh(d2(10*j),-5,3.5,L,so);rh(d2(-12.5*j),-4,.5,L-2,cl);rh(d2(-10.5*j),-3,.5,L-4,so);rh(d2(11.5*j),-3,.5,L-4,ch);rh(-7,-12.5,5,.5,cl);rh(2,-13,4,.5,cl);rh(-.5,-15,.5,4,mixe(p.peau,.8))}}
function drawBuste(id,x,y,o={}){const n=id.charCodeAt(0)*7+id.length*31+id.charCodeAt(1)*3,b=o.b??((t+n*13)%(190+n%60)<7?1:0),parle=speech&&speech.who===id&&speech.n<speech.text.length;
  const m=parle?[1,0,2,0][(t>>2)%4]:0,g=o.g||0,s=o.s?1:0,d=o.d?1:0,rr=o.r?1:0,nn=o.n?1:0,tt=o.t?1:0,re=Math.sin((t+n*9)/46)>.55?.5:0;
  sprite([id,b,m,g,s,d,rr,nn,tt].join('_'),26,22,52,72,()=>buste(FICHES[id],{b,m,g,s,d,r:rr,n:nn,t:tt}),x,y+re)}
/* ---- debout de face, pieds en (0,0) ---- */
function deface(p,o){const bas=p.bas||'#2c2a34',hs=mixe(p.haut,.75),hl=mixe(p.haut,1.12),S0=mixe(p.peau,.82),ch=p.ch,T=-50;
  if(p.coif==='long'||p.coif==='carre'){const l=p.coif==='long'?15:8;ovale2(0,T-1,6.8,7.2,mixe(ch,.75));rh(-6.8,T,13.6,l,mixe(ch,.8))}
  rh(-5.5,-25,5,23,bas);rh(.5,-25,5,23,mixe(bas,.85));rh(-6,-3,5.5,3,p.chauss||'#1a1416');rh(.5,-3,5.5,3,mixe(p.chauss||'#1a1416',.85));
  rh(-9.5,-41,3.5,15,p.haut);rh(6,-41,3.5,15,hs);ovale2(-8,-25,1.6,1.8,p.peau);ovale2(8,-25,1.6,1.8,S0);
  rh(-6.5,-43,13,20,p.haut);rh(-8,-42,16,3,p.haut);rh(4,-42,2.5,19,hs);rh(-6.5,-40,.5,17,hl);rh(-6.5,-24,13,1,hs);rh(-2,-46,4,4,S0);
  if(p.manteau){rh(-7,-25,14,12,p.haut);rh(3.5,-25,3.5,12,hs);rh(-.5,-41,.5,28,hs);[-38,-33,-28].forEach(y=>rh(1,y,1,1,'#1a1214'));rh(-4,-44,3.5,4,hl);rh(.5,-44,3.5,4,hs)}
  else if(p.style==='sweat'){for(let k=0;k<17;k+=.5)rh(-2.5+k*.06,-43+k,5-k*.12,.5,p.tee);rh(-5,-44,3,4,hl);rh(2,-44,3,4,hs);rh(-1.5,-42,3,.5,'#e8c04a')}
  if(p.style==='col'||p.style==='gilet'){const c=p.tee||'#eee6d8';rh(-3,-43.5,2.5,2.5,c);rh(.5,-43.5,2.5,2.5,mixe(c,.88))}
  if(p.style==='rond'||p.style==='v')rh(-2.5,-43,5,p.style==='v'?4:1.5,p.peau);
  if(p.style==='uniforme'){rh(-3,-43.5,6,2.5,'#b8202c');rh(-1,-41,2,6,'#d83a44');rh(3,-37,2,1,'#e0b850')}
  if(p.style==='gilet'){rh(-6.5,-42,3.5,19,'#1c1820');rh(3,-42,3.5,19,'#141018');for(let k=0;k<8;k+=.5){rh(-3,-35+k,k*.4,.5,'#1c1820');rh(3-k*.4,-35+k,k*.4,.5,'#141018')}rh(-3,-27,6,4,'#1c1820');rh(-2,-42,1.5,1.5,'#8c1c26');rh(.5,-42,1.5,1.5,'#8c1c26');rh(-.5,-41.5,1,.5,'#5a0e16')}
  ovale2(0,T,5.7,6.7,S0);ovale2(-.4,T-.2,5.2,6.4,p.peau);rh(-6.3,T-.5,1,2.5,p.peau);rh(5.3,T-.5,1,2.5,S0);
  [-2.5,2.5].forEach(x=>{if(o.b)rh(x-1,T,2,.5,mixe(p.peau,.55));else{rh(x-1,T-.5,2,1.5,'#fff');rh(x-.5,T-.5,1,1.5,p.yeux.length>4?p.yeux:'#3a2a20')}rh(x-1.5,T-2.5,3,.5,ch)});
  if(p.lunettes)[-2.5,2.5].forEach(x=>{rh(x-2,T-1.5,4,.5,'#1c1a20');rh(x-2,T+1.5,4,.5,'#1c1a20');rh(x-2,T-1.5,.5,3,'#1c1a20');rh(x+1.5,T-1.5,.5,3,'#1c1a20')});
  rh(0,T+.5,.5,1.5,S0);if(p.barbe){ctx.globalAlpha=p.barbe;rh(-3.5,T+2.5,7,3.5,ch);ctx.globalAlpha=1}
  if(p.moustache)rh(-2,T+2.5,4,1,ch);
  if(o.m)rh(-1.5,T+3.5,3,1.5,'#4a1418');else rh(-1.5,T+3.5,3,.5,p.levres||mixe(p.peau,.55));
  ovale2(0,T-5,5.9,3,ch);rh(-6,T-5,1.5,4,ch);rh(4.5,T-5,1.5,4,mixe(ch,.8));rh(-3,T-7,4,.5,reflet(ch));
  if(p.coif==='ebouriffe'){ovale2(-3,T-7.5,2.5,1.5,ch);ovale2(2.5,T-8,2.5,1.5,ch);rh(-3.5,T-3,2,1,ch);rh(1,T-3,2,1,ch);for(let i=0;i<14;i++)rh(d2(-5+rnd(i)*10),d2(T-8.5+rnd(i+90)*4),.5,1,p.gris)}
  if(p.coif==='tresse'){for(let i=0;i<8;i++)ovale2(-6-(i>1?.6:0),T+4+i*2.4,1.9,1.6,i%2?ch:reflet(ch));seg(5.3,T-3,13,.1,1,ch);seg(6,T-1,9,.25,.5,reflet(ch));seg(-5.6,T-3,10,-.12,1,ch);seg(4.2,T-5,7,.2,.5,ch)}
  if(p.coif==='boucle')[[-5,-5],[-2,-7.5],[2,-7.5],[5,-5],[-6.5,-1],[6.5,-1]].forEach(([a,b],i)=>ovale2(a,T+b,2.6,2.4,i%2?ch:mixe(ch,.9)));
  if(p.coif==='chignon')ovale2(0,T-9,2.6,2.2,ch);
  if(p.coif==='long'||p.coif==='carre'){const l=p.coif==='long'?14:7;rh(-6.8,T-4,2,l,ch);rh(4.8,T-4,2,l,mixe(ch,.85))}}
function drawFace(id,x,y,o={}){const n=id.charCodeAt(0)*7+id.length*31+id.charCodeAt(1)*3,b=(t+n*13)%(190+n%60)<7?1:0,m=speech&&speech.who===id&&speech.n<speech.text.length?(t>>3)%2:0;
  ombre(x,y,10);sprite([id,'f',b,m].join('_'),12,64,24,66,()=>deface(FICHES[id],{b,m}),x,y)}
/* grand manteau d'Yvan, posé devant lui */
function manteau(k){const c='#3c3f4b',l='#5a5e6e',s='#23252e',q=(x,y,w,h,col)=>rh(d2(x*k),d2(y*k),d2(w*k),d2(h*k),col);
  // plié en deux sur le dossier : bord du haut arrondi, pans inégaux, une manche qui pend
  for(let y=0;y<30;y+=.5/k){const g=y<3?15+y:18+Math.sin(y*.4),d=y<3?15+y:18+Math.sin(y*.5+1);if(y<25)q(-g,y,g,.6/k,c);q(0,y,d,.6/k,y<28?c:s)}
  q(-16,0,32,1.5,l);q(-15,1.5,30,.6,s);q(0,3,.8,25,s);q(.8,3,.6,24,l);[[-13,7],[-8,5],[-4,9],[5,6],[14,8]].forEach(([x,y])=>{q(x,y,.8,15,s);q(x+.8,y,.6,13,l)});
  for(let y=0;y<4;y+=.5/k)q(-7+y*.6,y,14-y*1.2,.6/k,'#8c2f3c');q(-2,1.5,4,1.2,'#e8d8b0'); // doublure bordeaux et étiquette
  for(let y=4;y<31;y+=.5/k){const x=7+Math.sin(y*.12)*2.5;q(x-.6,y,7.2,.6/k,s);q(x,y,6,.6/k,'#474a58');q(x,y,1,.6/k,l)}q(9,28,7,1,s);[[-3,10],[-3,16],[-3,22]].forEach(([x,y])=>{q(x,y,1.8,1.8,'#0e0e12');q(x,y,.7,.7,'#a0a2b0')})}
const drawManteau=(x,y,k=1)=>sprite('manteau'+k,Math.ceil(26*k),2,Math.ceil(52*k),Math.ceil(32*k),()=>manteau(k),x,y);
/* Céline assise de dos, tête tournée de profil (vers la gauche) */
function profilAssis(p){dos(p,1.5);const ch=p.ch,cl=reflet(ch),so=mixe(ch,.72),S0=mixe(p.peau,.82);
  rh(-4,6,7,8,S0);rh(-4,6,4,8,p.peau);
  ovale2(-2,.5,6.5,8.5,p.peau);rh(-8.5,-4,3,8,p.peau);rh(-7.5,4,4,4.5,p.peau);rh(-6,8.5,5,1,S0);
  rh(-9,0,1,2.5,p.peau);rh(-10,1.5,1.5,1.5,p.peau);rh(-9.5,3,1.5,.5,S0); // nez
  rh(-8.5,4.5,2.5,1,p.levres);rh(-8,5.5,2,.5,mixe(p.levres,1.15)); // lèvres fermées
  rh(-7.5,-1,2.5,1.5,'#fff');rh(-7.5,-1,1.5,1.5,p.yeux);rh(-7.5,-.5,.5,1,'#0c0808');rh(-8,-1.5,3.5,.5,'#22140f');rh(-8,-3.5,3.5,.5,cl);
  ctx.globalAlpha=.2;ovale2(-4.5,3,2,1.2,'#e8705c');ctx.globalAlpha=1;
  ovale2(2.5,-1.5,6.5,9,so);ovale2(2,-2,6,8.5,ch);ovale2(-1.5,-7,7,3.5,ch);rh(-7.5,-6.5,3,1.5,ch);
  ovale2(-.5,1.5,1.3,2,p.peau);rh(-.5,1,.5,1.5,S0);
  for(let i=0;i<9;i++)rh(d2(-5+i*1.3),d2(-8.5+Math.abs(i-4)*.5),1.5,.5,i%3?cl:so);for(let i=0;i<6;i++)seg(1.5+i,-5+i*.6,6,.15,.5,i%2?cl:so);
  seg(-2.5,-4,11,.05,.5,ch);seg(-1.5,3,9,-.1,1,ch);
  for(let i=0;i<7;i++)ovale2(d2(5+i*.8),d2(7+i*3),2.8-i*.15,2.1,i%2?ch:cl)}
