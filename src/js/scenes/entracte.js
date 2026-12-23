/* La pièce, l'entracte, la bagarre du balcon, la fin et la descente des marches */
let celineRegard=0,marcheT=0,jet=null,pleurs=0;const HM={x:172,parti:false};
async function carton(txt,ms=3000){fadeEl.style.opacity=1;await wait(400);titleEl.classList.add('carton');titleEl.innerHTML='<span class="t">'+txt+'</span>';titleEl.style.opacity=1;await waitSkip(ms);titleEl.style.opacity=0;await wait(skipAll?100:700);titleEl.classList.remove('carton')}
async function seRetourne(ms){celineRegard=1;await waitSkip(ms);celineRegard=0;await waitSkip(900)}
async function leSpectacle(){skipAll=false;if(S.room!=='vue')await go('vue',160,140);rideauK=noirK=1;await waitSkip(1200);await seRetourne(1900);await say('yvan',TX('piece.1',"(La spectatrice séduisante s'est retournée...)"));await waitSkip(1200);await seRetourne(2300);await say('yvan',TX('piece.2',"(Encore ? C'est moi qu'elle regarde ?)"));await waitSkip(900);await seRetourne(1500);await entracte()}
async function entracte(){skipAll=false;stopMusic();await carton('Une heure et demie plus tard');SFX.bravo();await carton('Entracte',2200);
  S.f.entracte=true;S.f.noir=S.f.spectacle=false;noirK=rideauK=0;S.room='couloir';P.x=P.tx=112;P.y=P.ty=138;P.walk=false;roomMusic();save();await fade(false);await bogdanChansons()}
async function bogdanChansons(){await say('bogdan',TX('entracte.1',"Je trouve les chansons très belles."));await say('bogdan',TX('entracte.2',"J'avais lu la pièce quand j'étais plus jeune."))}
const TIMIDE=()=>say('yvan',TX('entracte.timide',"Je n'ose pas lui parler. Je suis trop timide..."));
const PLUTOTMERE=()=>say('yvan',TX('entracte.lea',"C'est plutôt à sa mère que j'aurais aimé parler."));
const enEntracte=()=>S.f.entracte&&!S.f.acte2;
/* porte de la salle dans le couloir */
function versSalle(){if(!S.f.entracte)return go('places',122,60);if(S.f.tBagarre)return finPiece();return say('yvan',TX('entracte.ferme',"On ne nous laisse pas rentrer. Il paraît qu'il y a une bagarre sur le balcon."))}
/* ---- la bagarre ---- */
async function decouvrirBagarre(){if(S.f.vuBagarre)return;await waitSkip(500);SFX.coup();await say('bb',TX('bagarre.1',"The Big Bang Theory, c'est la meilleure série !"));SFX.coup();await say('hm',TX('bagarre.2',"N'importe quoi ! La meilleure, c'est How I Met Your Mother !"));await say('vigile',TX('bagarre.3',"Euh... messieurs... s'il vous plaît..."));S.f.vuBagarre=true;renderCheck()}
const JETER_BB=()=>say('yvan',TX('bagarre.bb',"Je ne peux pas faire ça. C'est dégoûtant."));
async function jeterHM(){P.face=-1;await say('yvan',TX('bagarre.jet',"Désolé... mais c'est pour la bonne cause."));S.inv=S.inv.filter(x=>x!=='pleine');renderInv();
  SFX.lancer();const t0=t;jet={x0:P.x-8,y0:P.y-34,x1:HM.x,y1:92,t0};await waitSkip(750);jet={plouf:t};SFX.plouf();S.f.mouille=true;await waitSkip(900);await say('hm',TX('bagarre.beurk',"Beurk ! Mais... c'est de la PISSE ?!"));
  pleurs=1;SFX.pleurs();jet=null;HM.parti=true;await waitSkip(2600);HM.x=400;pleurs=0;check('tBagarre');roomMusic();await say('vigile',TX('bagarre.merci',"Euh... merci, monsieur. Vous pouvez tous retourner à vos places."))}
function drawBagarre(){if(!enEntracte())return;const on=!S.f.mouille,b=Math.sin(t/7),c=Math.sin(t/11);drawFace('vigile',88,139);if(!on){}else{const k=(t>>2)%6/6;ctx.globalAlpha=.5;for(let i=0;i<5;i++)ovale2(d2(157+Math.sin(i*2+t/9)*13),d2(136-i*2.5),4+k*2,2.5,'#9a8e78');ctx.globalAlpha=1}
  if(on)drawPoings('bb',143+b*2.5,139,(t>>3)%4,1);else drawFace('bb',138,139);
  if(!S.f.tBagarre){if(HM.parti){HM.x+=1.5;drawProfil('hm',HM.x,140,(t/4|0)%MARCHE_N,1)}else if(on)drawPoings('hm',HM.x+c*2.5,139,((t>>3)+2)%4,-1);else drawFace('hm',HM.x,139);
    if(S.f.mouille&&HM.x<330){for(let i=0;i<9;i++){const q=(t*.7+i*13)%46;rh(d2(HM.x-7+rnd(i)*14),d2(88+q),1,2,'#f4d850')}}
    if(pleurs)for(let i=0;i<6;i++){const q=(t*1.4+i*9)%30;rh(d2(HM.x+3-(i%2?q*.5:-q*.3)),d2(92+q*.6),1.5,1.5,'#8fd0ff')}}
  if(on&&t%46<9){const x=157+rnd(t/46|0)*10-5;[0,1,2,3].forEach(i=>{const a=i*Math.PI/4+.3;for(let q=-6;q<=6;q+=.5)rh(d2(x+Math.cos(a)*q),d2(100+Math.sin(a)*q),1,1,q*q<9?'#fff6c0':'#ffc83a')})}
  if(jet&&jet.t0!==undefined){const q=Math.min(1,(t-jet.t0)/40),x=jet.x0+(jet.x1-jet.x0)*q,y=jet.y0+(jet.y1-jet.y0)*q-Math.sin(q*Math.PI)*34;ctx.save();ctx.translate(d2(x),d2(y));ctx.rotate(q*9);rh(-2.5,-5,5,10,'#14060a');rh(-2,-4.5,4,9,'#f0c83a');rh(-1,-7,2,2.5,'#3a78d0');rh(-2,-1,4,3,'#3a78d0');ctx.restore()}
  if(jet&&jet.plouf!==undefined){const q=(t-jet.plouf)/30;if(q<1)for(let i=0;i<26;i++){const a=rnd(i)*6.3,v=10+rnd(i+9)*16;rh(d2(HM.x+Math.cos(a)*v*q),d2(92+Math.sin(a)*v*q+q*q*22),2,2,i%3?'#f4d850':'#fff4a8')}}}
function drawPoings(id,x,y,f,face){ombre(x,y,10);sprite(id+'_q'+f,18,62,38,64,()=>profil(FICHES[id],-1,f),x,y,face<0)}
/* ---- fin de la pièce ---- */
async function finPiece(){S.f.acte2=true;await fade(true);S.room='vue';S.f.noir=S.f.spectacle=true;noirK=rideauK=1;roomMusic();save();await fade(false);await laFin()}
async function laFin(){skipAll=false;noirK=rideauK=1;await waitSkip(1500);await seRetourne(2200);await say('yvan',TX('fin2.1',"(Elle se retourne encore...)"));await waitSkip(1000);
  stopMusic();await carton('La fin de la pièce',2200);S.f.spectacle=false;S.f.noir=false;rideauK=0;SFX.bravo();await fade(false);await waitSkip(3200);
  await say('bogdan',TX('fin2.2',"Bravo ! C'était magnifique."));await fade(true);skipAll=false;S.room='regard';regardK=0;P.walk=false;playMusic('nuit');await fade(false);await waitSkip(1600);
  await say('narr',TX('fin2.3',"En sortant, la spectatrice séduisante jette un regard insistant à Yvan."));regardK=1;await waitSkip(1500);await say('narr',TX('fin2.4',"Un sourire se dessine sur ses lèvres."));regardK=2;await waitSkip(1200);await say('narr',TX('fin2.5',"Yvan rougit."));await waitSkip(1200);
  await fade(true);await laDescente()}
let regardK=0;
function drawRegard(){fond('regard',()=>{peindreCouloir();ctx.fillStyle='rgba(30,6,14,.55)';ctx.fillRect(0,0,W,H)});halo([[134,58],[212,30],[76,30]],'rgba(255,170,90,.25)',40);
  ctx.save();ctx.translate(88,64);ctx.scale(2.1,2.1);drawBuste('celine',0,0,{g:1,s:regardK>0,n:regardK<1});ctx.restore();
  ctx.save();ctx.translate(236,64);ctx.scale(2.1,2.1);drawBuste('yvan',0,0,{g:-1,r:regardK>1,s:regardK>1});ctx.restore();
  ctx.fillStyle='#14060a';for(let y=0;y<H;y+=.5)ctx.fillRect(164-y*.06,y,2,.5);ctx.fillStyle='#d8a94e';for(let y=0;y<H;y+=.5)ctx.fillRect(164.5-y*.06,y,1,.5)}
/* ---- le grand escalier ---- */
const solMarche=x=>x<40?66:x>=256?138:66+Math.floor((x-40)/9)*3;
function peindreMarches(){bandes2(0,0,W,H,['#a8864e','#d8bd86','#eedcb2','#ead6a8','#dcc490','#c8aa74','#a88a58','#7a5f3c']);for(let x=0;x<W;x+=5)ovale2(x+2.5,5,1.8,1.8,'#c99a45');rh(0,8,W,1.5,'#f8e8b8');for(let x=8;x<W;x+=34)panneau2(x,16,26,80,'#ead8ac','#fff6d6','#b09058');
  arche2(98,16,54,50,22,'#c99a45');arche2(101,19,48,47,20,'#8a7a88');for(let i=0;i<4;i++){ctx.globalAlpha=.2;seg(110+i*9,24,38,.4,3,'#fff');ctx.globalAlpha=1}
  // portes vers la rue
  panneau2(262,44,56,94,'#6a4426','#f0cc78','#2a160a');[[266,24],[292,23]].forEach(([x,w])=>{bandes2(x,48,w,86,['#0e1024','#181a30','#242238','#2e2630']);for(let i=0;i<5;i++)rh(x+3+(i*7)%w*.8,88+(i%3)*6,1.5,2,'#f0c870');rh(x,110,w,24,'#2a2420');for(let i=0;i<6;i++)rh(x+i*4,104+Math.sin(i)*2,1,1,'#fff6d0');rh(x,90,w,1,'#c99a45')});enseigne(272,31,36,'SORTIE','#0f7a44');
  // rampe du fond
  for(let x=0;x<256;x+=6){const y=solMarche(x);rh(x+2,y-24,1.5,24,'#b8863a')}for(let x=0;x<256;x+=.5){const y=x<40?42:42+(x-40)/3;rh(x,d2(y),.5,2.5,'#f0cc78');rh(x,d2(y)+2,.5,.5,'#7a5222')}
  // marches et tapis
  for(let x=0;x<W;x+=.5){const y=solMarche(x);rh(x,y,.5,H-y,'#cdb88c')}for(let i=0;i<25;i++){const x=40+i*9,y=66+i*3;if(x<256){rh(x,y,9,1,'#fff4d4');rh(x,y+1,9,2.5,'#a02a38');rh(x+8,y,1,3.5,'#6a1420')}}rh(0,66,40,1,'#fff4d4');rh(0,67,40,3,'#a02a38');rh(256,138,64,6,'#8e2230');
  for(let i=0;i<9;i++){const x=10+i*27,y=solMarche(x+20)+10;if(H-y>10)panneau2(x,y,22,H-y-4,'#dcc898','#fff0c8','#9a8050')}}
const DESCENTE=['lea','celine','s2','mamie','yvan','bogdan','voisin','s3','s5','s4'];
function drawMarches(){fond('marches',peindreMarches);halo([[60,24],[180,24],[240,24]],'rgba(255,200,110,.3)',44);if(enBas){drawFace('s5',22,67);drawProfil('bogdan',Math.max(10,xBas-26),solMarche(Math.max(10,xBas-26))+1.5,enBas===1?(t/4|0)%8:-1,1);if(enBas===2)drawFace('yvanM',xBas,solMarche(xBas)+1.5);else drawProfil('yvanM',xBas,solMarche(xBas)+1.5,(t/4|0)%8,1);return}
  marcheT+=.55;
  [...DESCENTE].map((id,i)=>[id,132-i*30-(i>3?14:0)+marcheT]).reverse().forEach(([id,x])=>{if(x<-16||x>338)return;const y=solMarche(x)+1.5;if(id==='celine'&&marcheT>40&&marcheT<78)drawFace(id,x,y,{});else drawProfil(id,x,y,(t/5|0)%MARCHE_N,1)})}
const SUITE=()=>say('narr',TX('fin2.suite',"À suivre..."));
ROOMS.regard={walk:[0,320,0,144],draw:drawRegard,spots:()=>[]};
ROOMS.marches={walk:[0,320,0,144],draw:drawMarches,spots:()=>[{id:'suite',name:'le grand escalier',r:[0,0,320,144],w:[0,0],click:SUITE,examiner:SUITE}]};
