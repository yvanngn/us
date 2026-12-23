/* La salle vue du dernier balcon : l'arrivée dans l'allée, puis la vue depuis nos places */
const GENS=['#2a1c18','#6b4a2c','#c9c4bc','#1c1412','#b98a4a','#8a8680','#4a2c20','#3a2a30'];
function lampe2(x,y,s=2){ovale2(x,y,s+.5,s+.5,'#7a3a34');ovale2(x,y,s,s,'#f2a090');ovale2(x-.5,y-.5,s*.5,s*.5,'#fff0e0');rh(x-.5,y+s,1,1.5,'#b8863a')}
function loges2(g){ // balcons latéraux en perspective, g=1 gauche, -1 droite
  const X=(a,w)=>g>0?a:W-a-w;
  [[26,8],[46,3],[66,-3]].forEach(([y0,pe],n)=>{for(let a=0;a<84;a+=.5){const y=d2(y0+pe*a/84),h=d2(15-a*.045);
      rh(X(a,.5),y-h,.5,h,a%14<1.5?'#c08a3c':(a%14<2?'#6a3a1c':(a>70?'#4a1216':'#5a161a')));rh(X(a,.5),y-h,.5,1.5,'#8a5a28');
      rh(X(a,.5),y,.5,1,'#f0cc78');rh(X(a,.5),y+1,.5,3.5,(a*2|0)%9<4?'#c4923e':'#a87430');rh(X(a,.5),y+4.5,.5,.5,'#6a4218');rh(X(a,.5),y+5,.5,1.5,'#3a1010')}
    for(let i=0;i<6;i++){const a=5+i*13+rnd(i+n*9)*4,y=y0+pe*a/84;ovale2(d2(X(a,0)),d2(y-3.5),1.8,2.2,GENS[(i+n*3)%8]);rh(d2(X(a,0)-2.5),d2(y-1.5),5,1.5,['#3a3440','#6a4a3a','#34485a'][(i+n)%3])}
    [20,62].forEach(a=>lampe2(X(a,0),y0+pe*a/84+6,1.5))})}
function peindreSalle(){
  bandes2(0,0,W,96,['#6a3a1c','#7e4a20','#8e5826','#844a22','#6e3018','#561c14','#421012','#320a0e']);
  for(let i=0;i<420;i++)rh(d2(rnd(i)*W),d2(rnd(i+500)*60),1,.5,i%2?'rgba(255,210,120,.12)':'rgba(50,10,0,.16)');
  // coupole orange à rayons, cernée d'ampoules
  ovale2(160,-8,142,34,'#5a3412');ovale2(160,-8,140,32.5,'#c9983f');ovale2(160,-8,137,30.5,'#7a4a1c');ovale2(160,-8,134,28.5,'#e8bc5c');ovale2(160,-8,131,27,'#b4481c');
  ovale2(160,-8,118,23,'#c85a22');ovale2(160,-8,90,18,'#d86c2c');ovale2(160,-8,60,13,'#e6823a');
  for(let i=1;i<30;i++){const a=i/30*Math.PI;for(let q=.2;q<1;q+=.012)rh(d2(160+Math.cos(a)*131*q),d2(-8+Math.sin(a)*27*q),1,.5,i%2?'#5a2410':'#7c3414')}
  for(let i=1;i<44;i++){const a=i/44*Math.PI;ovale2(d2(160+Math.cos(a)*135.5),d2(-8+Math.sin(a)*29.5),1.2,1.2,'#fff4c8')}
  loges2(1);loges2(-1);
  // cadre de scène doré
  arche2(80,20,160,72,18,'#4a2a10');arche2(81,21,158,71,17,'#d8ac54');arche2(83,23,154,69,16,'#9a6c2c');for(let i=0;i<90;i++){const k=i/89;rh(d2(84.5+rnd(i)*2),24+k*66,1,1,'#e8c878');rh(d2(233+rnd(i+7)*2),24+k*66,1,1,'#c89c4a')}
  arche2(88,27,144,65,14,'#e8c470');arche2(89,28,142,64,13.5,'#241612');for(let y=29;y<92;y+=2.5)for(let a=0;a<8;a+=2.5){rh(90.5+a,y+(a%2?1:0),1.5,1.5,'#4c3424');rh(220.5+a,y+(a%2?1:0),1.5,1.5,'#4c3424')}
  arche2(99,33,122,59,11,'#c4943e');arche2(100,34,120,58,10.5,'#7a5222');arche2(102,36,116,56,9.5,'#1a0e0a');
  // rideau peint
  ctx.save();ctx.beginPath();ctx.rect(103,37,114,49);ctx.clip();bandes2(103,37,114,49,['#1e120c','#3a2416','#4a2e1a','#5a3a1e','#6a4420','#5c3a1c','#48301a','#2e1e12']);
  for(let i=0;i<240;i++){const x=103+rnd(i)*114,y=37+rnd(i+300)*49;rh(d2(x),d2(y),.5,2+rnd(i+9)*7,i%3?'rgba(24,10,4,.4)':'rgba(220,150,70,.2)')}
  for(let i=0;i<26;i++)ovale2(d2(118+rnd(i+20)*84),d2(56+rnd(i+80)*18),3+rnd(i)*7,1+rnd(i+3)*2,'rgba(214,146,62,.12)');ctx.restore();
  // pont de projecteurs
  rh(98,50,124,.5,'#0c0808');rh(98,52,124,.5,'#0c0808');for(let i=0;i<11;i++){const x=103+i*11;rh(x,50.5,4,3.5,'#100c0e');rh(x+1,54,2,2,'#1c181c');rh(x+1.5,55.5,1,.5,'#8a90a8')}
  rh(112,38,8,5,'#1a1618');rh(200,38,8,5,'#1a1618');
  // surtitres
  rh(145,58.5,30,8,'#060406');for(let l=0;l<4;l++)for(let x=0;x<(l%2?14:22);x+=1)if(rnd(x+l*40)>.2)rh((l%2?153:149)+x,60+l*1.5,.5,.5,l<2?'#f2f4ff':'#b8c0d8');
  // orchestre et parterre
  rh(84,86,152,8,'#0c0608');rh(103,86,114,.5,'#5a3a24');for(let i=0;i<110;i++){const x=70+rnd(i)*180,y=88+rnd(i+30)*5;rh(d2(x),d2(y),2,1.5,GENS[i%8]);if(i%5===0)rh(d2(x),d2(y+1.5),2,.5,'#b0a498')}
  // colonne rose et arc, à droite
  for(let k=0;k<60;k+=.5){const a=d2(Math.pow(1-k/60,2.2)*52);rh(284-a,k,14+a*.25,.5,'#a4483c');rh(284-a,k,1,.5,'#e08a70');rh(287-a*.9,k,.5,.5,'#5e1e1c');rh(294-a*.8,k,.5,.5,'#c86a54');rh(298-a*.75,k,2,.5,'#3a0e10')}
  panneau2(285,58,14,86,'#9a3e38','#e08c78','#4a1414');rh(288,64,1,80,'#c8685a');rh(293,64,2,80,'#6e2424');panneau2(282,54,20,5,'#c99a45','#fff0b0','#6a4218');panneau2(284,59,16,6,'#b08030','#f0d080','#5a3812');[286,290,294].forEach(x=>ovale2(x+1,61.5,1.5,1.5,'#f4d888'))}
function salleVivante(){fond('salle',peindreSalle);
  // lustre : pampilles qui scintillent
  sprite('lustre',22,2,44,46,()=>{rh(-.5,0,1,6,'#8a6428');[[6,16,3],[12,18,6],[20,14,5],[26,10,5],[32,6,4]].forEach(([y,w,h],i)=>{rh(-w,y,2*w,h,'#d8c070');for(let x=-w;x<w;x+=1.5){rh(x,y+.5,1,h-.5,rnd(x+i*30)>.45?'#fff6d0':'#ecd690');rh(x,y+h-.5,1,.5,'#a88438')}rh(-w-1,y-.5,2*w+2,1,'#b07c2c');rh(-w,y-.5,w,.5,'#ffe8a0')});ovale2(0,37,2,2.5,'#fff4c0');[-19,-13,13,19].forEach(x=>{rh(x-1,14,2,5,'#e0b850');ovale2(x,13,1.5,1.5,'#fffbe0')})},160,-3);
  ctx.globalCompositeOperation='lighter';glow(160,16,62+Math.sin(t/40)*2,'rgba(255,190,90,.30)');glow(160,18,24,'rgba(255,236,180,.35)');ctx.globalCompositeOperation='source-over';
  for(let i=0;i<9;i++){const q=(t+i*17)%60;if(q<9)rh(d2(142+rnd(i+(t+i*17)/60|0)*36),d2(4+rnd(i*3+((t+i*17)/60|0))*27),1,1,'#fff')}
  for(let i=1;i<44;i++)if((t/14+i*5|0)%23===0){const a=i/44*Math.PI;glow(160+Math.cos(a)*135.5,-8+Math.sin(a)*29.5,5,'rgba(255,240,180,.8)')}
  ctx.globalCompositeOperation='lighter';[[20,34],[62,38],[258,38],[300,34],[20,52],[62,54],[258,54],[300,52]].forEach(([x,y])=>glow(x,y,8,'rgba(255,120,90,.22)'));ctx.globalCompositeOperation='source-over';
  for(let i=0;i<6;i++)if((t/50+i*3|0)%7===0)rh(d2(86+rnd(i+(t/350|0))*148),89.5,1.5,1,'#bcd4ff')} // écrans de téléphone au parterre
function poussiere(){for(let i=0;i<26;i++){const y=(rnd(i+40)*110+t*.05*(1+rnd(i)))%110,x=70+rnd(i)*180+Math.sin(t/90+i)*5;ctx.globalAlpha=.12+.25*Math.abs(Math.sin(t/60+i));rh(d2(x),d2(y),.5,.5,'#ffe6b0')}ctx.globalAlpha=1}
function garde2(){for(let x=0;x<W;x+=40)rh(x+18,92,1,14,'#6a1c1a');[[93,1.5],[98,1],[103,1]].forEach(([y,h])=>{rh(0,y,W,h,'#7e2420');rh(0,y,W,.5,'#d06a54')});rh(0,106,W,5,'#6a2420');rh(0,106,W,.5,'#c8685a')}
function siege2(x,y,w,h){for(let k=0;k<h;k+=.5){const a=k<4?d2(4-Math.sqrt(16-(4-k)*(4-k))):0;rh(x+a,y+k,w-2*a,.5,k<1?'#c8983e':'#7a1420')}
  rh(x+1.5,y+3,w-3,h-3,'#8e1a28');rh(x+1.5,y+3,1,h-3,'#b83040');rh(x+w-3,y+3,1.5,h-3,'#560c16');rh(x+w/2-3,y+5,6,2.5,'#c99a45');rh(x+w/2-2,y+5.5,4,1.5,'#5a3812')}
/* rangs de l'arrivée : Céline et sa fille au rang de devant, nos deux sièges au dernier rang */
const RANG0=[[34,'s3'],[70,'s4'],[106,'s1'],[142,'lea'],[178,'celine'],[214,'s2'],[250,'s5'],[286,'s3']],RANG1=[[16,'s1'],[52,'s2'],[88,'s3'],[124,'s5'],[160,'s4'],[196,'s1'],[232,'s4'],[268,'s2']],RANG2=[[34,'s4'],[70,'voisin'],[106,'mamie'],[286,'s3']]; // Yvan 142, Bogdan 178, personne à côté de Bogdan
const PL_BOGDAN=178,PL_YVAN=142;
function drawArrivee(){salleVivante();garde2();rh(0,101,W,43,'#2a0a0e');
  RANG0.forEach(([x,id],i)=>drawDos(id,x,91+(Math.sin(t/55+i*3)>.7?.5:0)));for(let x=-20;x<W;x+=36)siege2(x+1,99,34,14);
  RANG1.forEach(([x,id],i)=>drawDos(id,x,102+(Math.sin(t/50+i*2)>.7?.5:0)));for(let x=-2;x<W;x+=36)siege2(x+1,110,34,16);
  RANG2.forEach(([x,id])=>drawDos(id,x,114));if(assisDos){drawDos('bogdan',PL_BOGDAN,114);drawDos('yvan',PL_YVAN,114)}
  for(let x=16;x<W;x+=36)siege2(x+1,122,34,16);
  if(S.f.tOuvreuse&&!assisDos&&mode==='play'&&!busy){ctx.globalAlpha=.35+.3*Math.sin(t/14);[PL_BOGDAN,PL_YVAN].forEach(x=>{rh(x-1.5,116+Math.sin(t/14),3,1,'#ffe08a');rh(x-1,117+Math.sin(t/14),2,1,'#ffe08a');rh(x-.5,118+Math.sin(t/14),1,1,'#ffe08a')});ctx.globalAlpha=1}
  bandes2(0,137,W,7,['#4a1018','#3c0c14','#2c080e']);for(let x=0;x<W;x+=8)rh(x+((x/8)%2?3:0),140,1.5,.5,'#8a5a2c');
  poussiere()}
const RIDEAU=()=>S.f.spectacle?say('yvan',TX('vue.piece',"Ça commence. Quel décor !")):say('yvan',TX('salle.rideau',"Le rideau est encore baissé."));
const SURT=()=>S.f.spectacle?RIDEAU():say('narr',TX('salle.surtitres',"« Bienvenue au Théâtre du Châtelet ! Bon spectacle ! »"));
const LUSTRE=()=>say('yvan',TX('salle.lustre',"D'ici, on est presque à la hauteur du lustre."));
ROOMS.arrivee={marche:1,walk:[14,306,139,142],draw:drawArrivee,spots:()=>[
  {id:'lustre',name:'le lustre',r:[136,0,48,36],w:[P.x,140],examiner:LUSTRE},
  {id:'rideau',name:'le rideau',r:[100,37,120,48],w:[P.x,140],examiner:RIDEAU},
  {id:'surtitres',name:'les surtitres',r:[143,57,34,11],w:[P.x,140],examiner:SURT},
  {id:'celine',name:'une spectatrice séduisante',r:[167,82,22,20],w:[178,140],examiner:()=>say('yvan',TX('arrivee.celine',"Une spectatrice séduisante, deux rangs devant. Je ne la connais pas.")),parler:()=>say('yvan',TX('arrivee.asseoir',"On s'installe d'abord."))},
  {id:'lea',name:'une jeune femme',r:[131,82,22,20],w:[142,140],examiner:()=>say('yvan',TX('arrivee.lea',"Une jeune femme. Elle regarde la salle.")),parler:()=>say('yvan',TX('arrivee.asseoir',"On s'installe d'abord."))},
  {id:'sieges',name:'nos places',r:[124,113,72,26],w:[PL_YVAN,140],exit:sInstaller,utiliser:sInstaller,prendre:sInstaller,examiner:()=>say('yvan',TX('arrivee.sieges',"Deux sièges libres au dernier rang. Ce sont les nôtres.")),with:{billets:async()=>{await say('yvan',TX('arrivee.billets',"Dernier rang, tout en haut. C'est bien là."));return sInstaller()}}},
  {id:'ouvreuse',name:'l’ouvreuse',vis:()=>!S.f.tOuvreuse,r:[O.x-10,82,20,58],w:[O.x+26,140],examiner:()=>say('yvan',TX('arrivee.ouvreuse',"L'ouvreuse. Elle place les spectateurs.")),parler:placer,utiliser:placer,with:{billets:placer}},
  {id:'bogdan',name:'Bogdan',r:[B.x-9,B.y-58,18,S.f.tOuvreuse?31:58],w:[P.x,140],examiner:()=>say('narr',TX('arrivee.bogdan',"Bogdan, l'ami d'Yvan.")),parler:async()=>{await say('bogdan',TX('arrivee.bogdan1',"On est vraiment tout en haut !"));await say('yvan',TX('arrivee.bogdan2',"Au moins, on voit toute la salle."))}}]};
async function placer(){P.face=-1;O.face=1;
  await say('ouvreuse',TX('ouvreuse.1',"Bonsoir messieurs. Vos billets, s'il vous plaît."));await say('yvan',TX('ouvreuse.2',"Les voici."));
  await say('ouvreuse',TX('ouvreuse.3',"Merci. Suivez-moi."));O.tx=PL_YVAN-32;await walkTo(PL_YVAN,140);await attendre(()=>!O.walk);O.x=O.tx;O.face=1;
  await say('ouvreuse',TX('ouvreuse.4',"C'est ici, deux rangs derrière ces dames."));await say('ouvreuse',TX('ouvreuse.5',"Et voici le fascicule. Bonne soirée !"));addItem('fascicule');await say('yvan',TX('ouvreuse.6',"Merci, bonne soirée."));
  check('tOuvreuse');O.tx=-40;if(skipAll)O.x=-40}
function attendre(ok){return new Promise(f=>{const i=setInterval(()=>{if(ok()||skipAll){clearInterval(i);f()}},40)})}
async function sInstaller(){if(!S.f.tOuvreuse)return say('yvan',TX('arrivee.attendre',"L'ouvreuse va nous placer."));await walkTo(PL_YVAN,140);await attendreBogdan(PL_BOGDAN);P.face=B.face=0;await waitSkip(250);SFX.siege();assisDos=true;await waitSkip(1100);check('tPlace');await go('places',122,60);assisDos=false;
  await say('bogdan',TX('places.arrivee1',"Voilà, on est installés."));await say('yvan',TX('places.arrivee2',"Et juste à temps."));
  await poserManteau()}
async function poserManteau(){SFX.tissu();S.f.manteau=true;await waitSkip(500);await say('yvan',TX('places.manteau',"Je pose mon manteau devant moi."));
  await say('bogdan',TX('places.soif1',"Dis, j'ai soif. Tu pourrais aller me chercher une boisson ?"));await say('yvan',TX('places.soif2',"D'accord, j'y vais avant que ça commence."));S.f.soif=true;renderCheck()}
function attendreBogdan(x){B.tx=x;B.but=true;return new Promise(f=>{const i=setInterval(()=>{if(Math.abs(B.x-x)<1||skipAll){B.x=x;B.but=false;B.walk=false;clearInterval(i);f()}},40)})}
/* vue depuis nos places : Céline et sa fille deux rangs devant */
function drawVue(){salleVivante();drawPlateau();garde2();rh(0,101,W,43,'#2a0a0e');
  const regard=celineRegard||(S.f.spectacle&&!busy&&t%900<150);
  [[16,'s2'],[64,'s4'],[112,'lea'],[208,'s3'],[256,'s1'],[304,'s5']].forEach(([x,id])=>drawDos(id,x,94,1.5));
  if(regard){ctx.save();ctx.translate(160,95);ctx.scale(.7,.7);drawBuste('celine',0,0,{g:0,s:celineRegard});ctx.restore()}else drawDos('celine',160,94,1.5);
  for(let x=-8;x<W;x+=48)siege2(x+1,111,46,20);
  [[52,'s5'],[124,'s1'],[196,'s2'],[268,'s4']].forEach(([x,id])=>drawDos(id,x,117,2.1));
  for(let x=-56;x<W;x+=72)siege2(x+3+36,137,66,20);if(S.f.manteau)drawManteau(160,126,1.1);if(noirK<.5)poussiere();noirSalle(.5)}
ROOMS.vue={walk:[0,320,0,144],draw:drawVue,spots:()=>[
  {id:'lustre',name:'le lustre',r:[136,0,48,36],w:[0,0],examiner:LUSTRE},{id:'rideau',name:S.f.spectacle?'la pièce':'le rideau',r:[100,37,120,48],w:[0,0],examiner:RIDEAU},{id:'surtitres',name:S.f.spectacle?'la pièce':'les surtitres',r:[143,57,34,11],w:[0,0],examiner:SURT},
  {id:'loges',name:'les balcons',r:[0,14,80,62],w:[0,0],examiner:()=>say('yvan',TX('vue.balcons',"Les balcons se remplissent."))},
  {id:'colonne',name:'la colonne',r:[282,54,20,58],w:[0,0],examiner:()=>say('yvan',TX('vue.colonne',"Heureusement qu'on n'est pas assis derrière la colonne."))},
  {id:'lea',name:'la jeune femme',r:[99,82,26,26],w:[0,0],examiner:()=>say('yvan',TX('places.lea',"Elle ressemble à la dame d'à côté. Sa fille, peut-être.")),parler:()=>say('narr',TX('places.lea2',"Elle regarde la salle."))},
  {id:'celine',name:'la spectatrice séduisante',r:[146,80,28,30],w:[0,0],examiner:()=>say('yvan',TX('vue.celine',"La spectatrice séduisante, deux rangs devant.")),parler:async()=>{celineRegard=1;SFX.pick();await say('narr',TX('places.celine2',"La spectatrice se retourne et sourit."));celineRegard=0}},
  {id:'retour',name:'revenir à nos places',r:[0,134,320,10],w:[0,0],exit:()=>go('places',122,60),utiliser:()=>go('places',122,60)}]};
