/* Sortie de la salle : couloir, grand bar, balcon sur la place */
const enseigne=(x,y,w,txt,c='#2a0a10')=>{panneau2(x,y,w,9,c,'#f0cc78','#6a4218');rh(x+.5,y+.5,w-1,.5,'#f0cc78');ctx.fillStyle='#ffe9b0';ctx.font='bold 7px Georgia';ctx.textAlign='center';ctx.fillText(txt,x+w/2,y+6.8,w-3);ctx.textAlign='left'};
const applique=(x,y)=>{rh(x-.5,y+3,1,7,'#c99a45');rh(x-3,y+8,6,1,'#f0d080');ovale2(x,y,4,4,'#d8786a');ovale2(x-.5,y-.5,3.3,3.3,'#ffc4a8');ovale2(x-1.5,y-1.5,1.3,1.3,'#fff6ea')};
const halo=(L,c,R=30)=>{ctx.globalCompositeOperation='lighter';L.forEach(([x,y],i)=>glow(x,y,R+Math.sin(t/30+i),c));ctx.globalCompositeOperation='source-over'};
function tapis(y,cols){bandes2(0,y,W,H-y,cols);for(let j=0;j<4;j++)for(let x=0;x<W;x+=16){const X=x+(j%2)*8,Y=y+4+j*8;ovale2(X,Y,2,1,'rgba(240,190,90,.28)');rh(X-.5,Y-2,1,4,'rgba(240,190,90,.22)')}}
function lambris(y0,y1){for(let x=0;x<W;x+=26){panneau2(x+2,y0,22,y1-y0,'#e6d2a6','#fff4d0','#a88850');panneau2(x+5,y0+3,16,y1-y0-6,'#efdfb8','#b89a60','#fff8dc')}}
function peindreCouloir(){
  bandes2(0,0,W,112,['#a8864e','#d8bd86','#e6d0a0','#eedcb2','#e6d2a4','#d6bc88']);for(let x=0;x<W;x+=5)ovale2(x+2.5,6,1.8,1.8,'#c99a45');rh(0,9,W,1.5,'#f8e8b8');rh(0,10.5,W,1,'#8a6830');
  for(let x=4;x<W;x+=26)panneau2(x,16,20,62,'#ead8ac','#fff6d6','#b09058');lambris(84,109);rh(0,81,W,2,'#c99a45');rh(0,81,W,.5,'#fff0b0');rh(0,109,W,3,'#6a3a1c');
  tapis(112,['#7a1a26','#8e2230','#80202c','#641620','#48101a']);
  // porte capitonnée de la salle
  panneau2(16,28,48,84,'#8a5a28','#f0cc78','#4a2a10');bandes2(20,32,40,80,['#a02432','#8c1c2a','#741622']);rh(39.5,32,1,80,'#3a0810');for(let i=0;i<8;i++)for(let j=0;j<4;j++){const X=24+j*5+(j>1?6.5:0),Y=38+i*9;rh(X,Y,1,1,'#f0cc78');rh(X-1.5,Y+1.5,4,.5,'#5a0e18')}rh(36,72,1.5,9,'#f0cc78');rh(42.5,72,1.5,9,'#f0cc78');enseigne(24,17,32,'SALLE');
  // toilettes
  panneau2(92,40,28,72,'#6a4426','#c89858','#2a160a');bandes2(95,43,22,69,['#8a5a34','#7a4c2a','#6a4022']);panneau2(98,48,16,24,'#7a4c2a','#b07a48','#4a2a16');panneau2(98,78,16,28,'#7a4c2a','#b07a48','#4a2a16');ovale2(114,77,1.2,1.2,'#f0cc78');enseigne(84,28,44,'TOILETTES');
  // escalier
  arche2(146,32,52,80,20,'#c99a45');arche2(148,34,48,78,19,'#3a1c14');for(let i=0;i<11;i++){rh(150+i*1.2,111-i*6,44-i*2.4,1.5,'#e8d8b0');rh(150+i*1.2,112.5-i*6,44-i*2.4,4.5,i%2?'#8a7a58':'#9c8a64');rh(162+i*.7,111-i*6,20-i*1.4,6,'#8e2230')}for(let i=0;i<9;i++)rh(150+i*1.4,84-i*3.6,1,16,'#c99a45');enseigne(150,20,44,'ESCALIER');
  // grande entrée du bar
  arche2(222,22,86,90,30,'#8a5a28');arche2(224,24,82,88,29,'#f0cc78');arche2(227,27,76,85,27,'#5a2c14');ctx.save();ctx.beginPath();ctx.rect(228,36,74,76);ctx.clip();bandes2(228,36,74,76,['#6a3418','#a05a24','#c87c34','#b06a2c','#7a4420']);rh(228,84,74,3,'#e8c470');rh(228,87,74,25,'#5a2c16');for(let i=0;i<9;i++){rh(232+i*8,62,3,9,['#4a8a5a','#c89a3a','#a03a3a','#e8e0c0'][i%4]);rh(233+i*8,59,1,3,'#e8e0c0')}rh(228,71,74,1,'#f0cc78');[246,284].forEach(x=>ovale2(x,46,4,3,'#fff0b0'));ctx.restore();enseigne(246,13,38,'BAR','#7a1a26');
  // poubelle en laiton
  ovale2(211,114,8,2,'rgba(0,0,0,.35)');rh(204,95,14,19,'#8a6428');rh(204.5,95,2,19,'#e8c470');rh(209,95,4,19,'#b8863a');rh(215,95,3,19,'#5a3c14');[98,109].forEach(y=>rh(204,y,14,1,'#f0cc78'));ovale2(211,94.5,7.5,2,'#f0cc78');ovale2(211,94.5,6,1.3,'#1a0e08');rh(207,91,4,4,'#e8e4dc');rh(212,92,3,3,'#4a5f8a');rh(209,90.5,2,3,'#c8c0b0');
  // cadres
  [[70,46],[204,46]].forEach(([x,y],i)=>{panneau2(x,y,15,20,'#c99a45','#fff0b0','#6a4218');bandes2(x+2,y+2,11,16,i?['#2a3a5a','#4a5a7a']:['#7a2a2a','#a85a3a']);ovale2(x+7.5,y+9,3,4,'#f0d8a0')})}
const LC=[[134,58],[212,30],[76,30]];
function drawCouloir(){fond('couloir',()=>{peindreCouloir();LC.forEach(([x,y])=>applique(x,y))});halo(LC,'rgba(255,170,90,.28)');halo([[265,72]],'rgba(255,170,70,.30)',52);if(!enEntracte())drawFace('s5',136,128);else{drawFace('bogdan',84,130);drawFace('lea',178,128);drawFace('celine',152,129);drawFace('s4',246,127);drawFace('s3',282,128)}}
ROOMS.couloir={marche:1,walk:[12,308,130,141],draw:drawCouloir,spots:()=>[
  {id:'salle',name:'retourner à nos places',r:[16,16,48,96],w:[40,130],exit:versSalle,ouvrir:versSalle,utiliser:versSalle},
  {id:'toilettes',name:'les toilettes',r:[84,28,44,84],w:[106,130],exit:()=>say('yvan',TX('couloir.toilettes',"Pas besoin pour l'instant.")),ouvrir:()=>say('yvan',TX('couloir.toilettes',"Pas besoin pour l'instant."))},
  {id:'escalier',name:'l’escalier',r:[146,20,52,92],w:[172,130],exit:()=>say('yvan',TX('couloir.escalier',"Je ne vais pas redescendre, le spectacle va commencer.")),utiliser:()=>say('yvan',TX('couloir.escalier',"Je ne vais pas redescendre, le spectacle va commencer."))},
  {id:'poubelle',name:'la poubelle',r:[199,86,23,31],w:[211,130],click:fouillerPoubelle,ouvrir:fouillerPoubelle,prendre:fouillerPoubelle,utiliser:fouillerPoubelle,examiner:()=>say('yvan',TX('poubelle.ex',"Une poubelle en laiton. Même les poubelles sont chics, ici."))},
  {id:'bogdan',name:'Bogdan',vis:enEntracte,r:[73,72,22,59],w:[108,138],examiner:()=>say('yvan',TX('entracte.bogdan',"Bogdan a l'air conquis.")),parler:bogdanChansons},
  {id:'celine',name:'la spectatrice séduisante',vis:enEntracte,r:[140,71,23,59],w:[124,138],examiner:()=>say('yvan',TX('entracte.celine',"C'est elle qui s'est retournée pendant la pièce.")),parler:TIMIDE,utiliser:TIMIDE},
  {id:'lea',name:'la jeune femme',vis:enEntracte,r:[166,70,23,59],w:[204,138],examiner:()=>say('yvan',TX('entracte.leaex',"Elle est venue avec sa mère.")),parler:PLUTOTMERE,utiliser:PLUTOTMERE},
  {id:'bar',name:'le bar',r:[223,12,86,100],w:[265,130],exit:()=>go('bar',34,138),utiliser:()=>go('bar',34,138)}]};
function peindreBar(){
  bandes2(0,0,W,112,['#5a2014','#7a2e1c','#8e3a22','#96422a','#843a24','#6a2c1c']);for(let x=6;x<W;x+=12)for(let y=18;y<84;y+=12)rh(x+((y/12|0)%2)*6,y,1.5,3,'rgba(255,200,110,.16)');
  bandes2(0,0,W,10,['#8a6028','#c99a45','#e8c470']);for(let x=0;x<W;x+=6)rh(x+2,4,3,3,'#fff0b0');rh(0,10,W,1.5,'#5a3214');
  // passage vers le couloir
  arche2(4,34,36,80,16,'#f0cc78');arche2(6,36,32,78,15,'#d8bd86');rh(6,92,32,22,'#c0a068');rh(6,104,32,10,'#8e2230');enseigne(2,22,42,'COULOIR');
  // grand miroir et étagères de bouteilles
  arche2(66,18,168,68,16,'#8a5a28');arche2(68,20,164,66,15,'#f0cc78');arche2(71,23,158,63,13,'#4a3a3c');bandes2(76,30,148,54,['#6a5450','#8a6a58','#a07a5c','#7a5a4a']);for(let i=0;i<7;i++){ctx.globalAlpha=.13;seg(84+i*18,30,54,.35,4,'#fff');ctx.globalAlpha=1}
  [48,64,80].forEach((y,j)=>{rh(74,y,152,1.5,'#c99a45');rh(74,y,152,.5,'#fff0b0');for(let i=0;i<24;i++){if(rnd(i+j*30)<.12)continue;const x=77+i*6.2,h=8+rnd(i*3+j)*3,c=['#3f7a4a','#b8862c','#8c2c34','#d8d0b8','#3a5a8a','#c8642c'][(i*5+j*2)%6];rh(x,y-h,3,h,c);rh(x,y-h,.5,h,mixe(c,1.4));rh(x+1,y-h-3,1,3,c);rh(x+.5,y-h*.6,2,2.5,'#f4ead0')}});
  // portes-fenêtres du balcon : la nuit dehors
  arche2(254,22,62,92,24,'#f0cc78');arche2(256,24,58,90,23,'#7a5222');arche2(259,27,52,87,21,'#0e1020');ctx.save();ctx.beginPath();ctx.rect(259,34,52,80);ctx.clip();for(let i=0;i<8;i++){rh(258+i*7,72-rnd(i)*9,6.5,40,'#1c1a28');rh(260+i*7,76,1.5,2,'#f0c870')}rh(272,66,26,30,'#b49a60');rh(276,60,18,6,'#5c564a');for(let i=0;i<4;i++)rh(274+i*6,74,3.5,8,'#fff0b8');rh(259,96,52,18,'#2a2420');for(let i=0;i<13;i++)rh(260+i*4,92+Math.sin(i)*2,1,1,'#fff6d0');rh(259,101,52,2,'#c8b890');for(let i=0;i<9;i++)rh(261+i*6,103,3,11,'#a89870');ctx.restore();rh(284,27,2,87,'#7a5222');[52,78].forEach(y=>rh(259,y,52,1,'#7a5222'));rh(281,76,1.5,7,'#f0cc78');rh(287.5,76,1.5,7,'#f0cc78');enseigne(262,12,46,'BALCON');
  // parquet
  bandes2(0,112,W,32,['#a8703a','#9a6432','#8a582a','#744822']);for(let j=0;j<5;j++)for(let x=-10;x<W;x+=22){rh(x+(j%2)*11,113+j*6.4,21,.5,'#6a3e1c');rh(x+(j%2)*11,113+j*6.4,.5,6.4,'#6a3e1c')}}
function comptoir(){for(let k=0;k<3;k+=.5)rh(58-k,87+k,188+k*2,.5,k<1?'#fff0c0':'#c99a45');rh(56,90,192,1.5,'#5a3214');bandes2(60,91.5,184,31,['#7a3a1e','#6a3018','#5a2612','#461c0c']);for(let i=0;i<8;i++)panneau2(63+i*22.6,95,19,22,'#7e3e20','#b4683a','#3a1608');rh(60,121,184,2,'#c99a45');rh(60,123,184,2,'rgba(0,0,0,.4)');
  // pompe, verres, carafe
  rh(84,76,8,11,'#c99a45');rh(85,76,2,11,'#fff0b0');rh(82,75,12,2,'#e8c470');rh(92,78,3,1.5,'#c99a45');[104,110,116].forEach(x=>{rh(x,81,4,6,'#c8dce0');rh(x,81,1,6,'#fff')});rh(206,77,6,10,'#e8963a');rh(206,75,6,3,'#dfeaec');rh(207,78,1,8,'#ffc070');ovale2(222,84,6,3,'#f0ead8');[218,222,226].forEach(x=>ovale2(x,82,2,2,'#f0a030'))}
const LB=[[52,40],[245,40]];
function drawBar(){fond('bar',()=>{peindreBar();LB.forEach(([x,y])=>applique(x,y))});
  drawFace('barman',156,121,{s:1});fond('comptoir',comptoir);
  sprite('susp',12,2,24,26,()=>{rh(-.5,0,1,9,'#c99a45');[[9,10,4],[14,7,4],[19,4,3]].forEach(([y,w,h])=>{for(let x=-w;x<w;x+=1.5)rh(x,y,1,h,rnd(x+y)>.4?'#fff6d0':'#ecd690');rh(-w-.5,y-.5,2*w+1,1,'#b07c2c')})},112,0);SPRITES.susp&&sprite('susp',12,2,24,26,null,200,0);
  halo([[112,16],[200,16]],'rgba(255,200,100,.35)',40);halo(LB,'rgba(255,150,90,.28)');halo([[285,80]],'rgba(90,120,220,.12)',36);
  drawFace('s2',82,131);drawFace('s3',226,132)}
async function commander(){await say('barman',TX('bar.1',"Bonsoir ! Qu'est-ce que je vous sers ?"));
  if(S.f.boisson)return say('yvan',TX('bar.deja',"Rien d'autre, merci."));
  const c=await choose([["Une eau pétillante.",'eau'],["Un jus d'orange.",'jus'],["Une limonade.",'limonade'],["Rien, merci.",0]]);
  if(!c)return say('yvan',TX('bar.rien',"Rien, merci."));
  await say('yvan',c==='eau'?TX('bar.eau',"Une eau pétillante, s'il vous plaît."):c==='jus'?TX('bar.jus',"Un jus d'orange, s'il vous plaît."):TX('bar.limonade',"Une limonade, s'il vous plaît."));
  if(!S.inv.includes('pieces')){S.f.sansSous=true;await say('yvan',TX('bar.sous1',"Ah... je n'ai pas de sous sur moi."));return say('barman',TX('bar.sous2',"Revenez quand vous en aurez."))}
  SFX.pieces();S.inv=S.inv.filter(x=>x!=='pieces');renderInv();await waitSkip(500);SFX.verser();await waitSkip(900);S.f.boisson=c;addItem('boisson');await say('barman',TX('bar.voila',"Et voilà. Bon spectacle !"))}
ROOMS.bar={marche:1,walk:[16,306,134,142],draw:drawBar,spots:()=>[
  {id:'couloir',name:'le couloir',r:[0,22,44,92],w:[22,134],exit:()=>go('couloir',265,132),utiliser:()=>go('couloir',265,132)},
  {id:'bouteilles',name:'les bouteilles',r:[72,34,152,48],w:[120,138],examiner:()=>say('yvan',TX('bar.bouteilles',"Il y a du choix."))},
  {id:'comptoir',name:'le comptoir',r:[58,84,188,40],w:[184,138],examiner:()=>say('yvan',TX('bar.comptoir',"Un grand comptoir en bois et en laiton.")),utiliser:commander},
  {id:'barman',name:'le barman',r:[142,64,28,30],w:[184,138],examiner:()=>say('yvan',TX('bar.barman',"Le barman. On peut lui commander une boisson.")),parler:commander,utiliser:commander,with:{pieces:commander}},
  {id:'balcon',name:'sortir sur le balcon',r:[254,12,62,102],w:[285,134],exit:versBalcon,ouvrir:versBalcon,utiliser:versBalcon}]};
function balustrade(){rh(0,117,W,3.5,'#cdbb92');rh(0,117,W,.5,'#fff0c8');rh(0,120,W,1,'#6a5a3c');for(let x=4;x<W;x+=9){ovale2(x+2,128,2.6,4.5,'#a89468');rh(x+.5,121,3,2.5,'#c4b284');rh(x+.5,133,3,2,'#c4b284');rh(x+.3,124,.7,8,'#e8d8a8')}for(let x=70;x<280;x+=70)panneau2(x,116,10,20,'#bca87c','#f0e0b4','#6a5a3c');rh(0,135,W,2,'#b4a278');bandes2(0,137,W,7,['#6a5e4a','#544a3a','#3e362a']);
  panneau2(292,20,28,124,'#8a7448','#e8d6a0','#4a3a20');bandes2(297,28,23,116,['#ffd890','#f0b458','#d08a38','#a8642a']);rh(308,28,1,116,'#7a5222');[60,92].forEach(y=>rh(297,y,23,1,'#7a5222'));rh(305,84,1.5,7,'#fff0b0')}
function drawBalcon(){drawPlace();fond('balustrade',balustrade);drawBagarre();halo([[308,90]],'rgba(255,190,90,.25)',48)}
const VOIR=(id,name,r,cle,txt)=>({id,name,r,w:[r[0]+r[2]/2,141],examiner:()=>say('yvan',txt)});
ROOMS.balcon={marche:1,walk:[12,284,140,142],draw:drawBalcon,spots:()=>[
  VOIR('theatre','le théâtre d’en face',[102,34,116,62],'balcon.theatre',TX('balcon.theatre',"Un autre théâtre, juste en face.")),
  VOIR('immeubles','les immeubles',[218,50,72,44],'balcon.immeubles',TX('balcon.immeubles',"Des fenêtres allumées partout. J'aime bien Paris la nuit.")),
  VOIR('tour','la tour',[0,16,20,80],'balcon.tour',TX('balcon.tour',"La tour Saint-Jacques.")),
  VOIR('bus','le bus',[20,84,42,20],'balcon.bus',TX('balcon.bus',"Un bus qui passe.")),
  VOIR('colonne','la colonne',[146,18,28,92],'balcon.colonne',TX('balcon.colonne',"La colonne de la place du Châtelet, avec sa statue dorée.")),
  VOIR('guirlandes','les guirlandes',[62,98,82,16],'balcon.guirlandes',TX('balcon.guirlandes',"Les guirlandes de Noël. C'est joli d'ici.")),
  {id:'vigile',name:'l’agent de sécurité',vis:enEntracte,r:[76,80,24,60],w:[112,141],examiner:()=>say('yvan',TX('bagarre.vex',"Il a l'air très gêné.")),parler:()=>say('vigile',S.f.tBagarre?TX('bagarre.v2',"Encore merci. Mais... c'était quoi, dans la bouteille ?"):TX('bagarre.v1',"Je ne sais plus quoi faire. Personne ne rentre tant que ça dure.")),with:{pleine:()=>say('yvan',TX('bagarre.vnon',"Non, le pauvre, il n'a rien fait."))}},
  {id:'bb',name:'le fan de Big Bang Theory',vis:enEntracte,r:[126,80,29,60],w:[226,141],examiner:()=>say('yvan',S.f.tBagarre?TX('bagarre.bb3',"Il est calmé."):TX('bagarre.bbex',"Lui, il défend The Big Bang Theory.")),parler:()=>say('bb',S.f.tBagarre?TX('bagarre.bb2',"Bazinga."):TX('bagarre.1',"The Big Bang Theory, c'est la meilleure série !")),with:{pleine:JETER_BB}},
  {id:'hm',name:'le fan de How I Met',vis:()=>enEntracte()&&!S.f.tBagarre,r:[158,80,30,60],w:[236,141],examiner:()=>say('yvan',TX('bagarre.hmex',"Lui, il défend How I Met Your Mother.")),parler:()=>say('hm',TX('bagarre.2',"N'importe quoi ! La meilleure, c'est How I Met Your Mother !")),with:{pleine:jeterHM}},
  {id:'rentrer',name:'rentrer au bar',r:[290,18,30,126],w:[282,141],exit:()=>go('bar',285,136),ouvrir:()=>go('bar',285,136),utiliser:()=>go('bar',285,136)}]};
async function versBalcon(){await go('balcon',262,141);if(S.f.entracte)await decouvrirBagarre()}
