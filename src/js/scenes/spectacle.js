/* Fin du chapitre 1 : Bogdan a une envie pressante, puis la pièce commence */
let noirK=0,rideauK=0,cacheK=0;
function majNoir(){const v=(a,b,p)=>a<b?Math.min(b,a+p):Math.max(b,a-p);noirK=v(noirK,S.f.noir?1:0,skipAll?1:.009);rideauK=v(rideauK,S.f.spectacle?1:0,skipAll?1:.005)}
async function enviePressante(){SFX.verser();await waitSkip(1000);await say('bogdan',TX('envie.1',"Ah, ça fait du bien."));await waitSkip(500);await say('bogdan',TX('envie.2',"Euh... Yvan ? Maintenant, il faut que j'aille aux toilettes."));
  SFX.sonnerie();await say('narr',TX('envie.3',"« Mesdames et messieurs, le spectacle va commencer. »"));await say('yvan',TX('envie.4',"C'est trop tard, tu vas gêner tout le monde. Il faut trouver un autre moyen."));S.f.envie=true;renderCheck()}
async function parlerVoisin(){
  if(S.f.programmeDonne)return say('voisin',TX('voisin.fin',"Encore merci pour le programme !"));
  if(S.inv.includes('programme'))return donnerProgramme();
  await say('yvan',TX('voisin.1',"Bonsoir. Tout va bien ?"));await say('voisin',TX('voisin.2',"Pas vraiment. Je n'ai pas eu le programme."));S.f.sansProg=true;
  await say('yvan',TX('voisin.3',"(Je ne vais pas lui donner le mien : je ne connais pas l'histoire, et je veux le garder en souvenir.)"))}
const garderMien=()=>say('yvan',TX('voisin.mien',"Non, celui-là, je le garde. Je veux lire l'histoire, et ça me fera un souvenir."));
async function donnerProgramme(){await say('yvan',TX('voisin.4',"Tenez, j'en ai trouvé un."));S.inv=S.inv.filter(x=>x!=='programme');S.f.programmeDonne=true;renderInv();SFX.papier();await say('voisin',TX('voisin.5',"Oh, merci ! C'est très gentil."));await say('voisin',TX('voisin.6',"Je n'ai qu'une bouteille vide à vous offrir. Prenez-la !"));addItem('bouteille');await say('yvan',TX('voisin.7',"Merci. Ça pourrait bien servir."))}
async function fouillerPoubelle(){if(S.f.poubelle)return say('yvan',TX('poubelle.vide',"J'ai déjà fouillé. Ça suffit."));
  if(!S.f.sansProg)return say('yvan',TX('poubelle.non',"Je ne vais pas fouiller dans une poubelle sans raison."));
  SFX.papier();await waitSkip(500);SFX.papier();await say('yvan',TX('poubelle.1',"Un mouchoir... un ticket... beurk..."));SFX.papier();S.f.poubelle=true;addItem('programme');await say('yvan',TX('poubelle.2',"Un programme ! À peine froissé."))}
async function donnerBouteille(){if(!S.f.envie)return say('yvan',TX('bouteille.tot',"Il n'en a pas besoin."));
  await say('yvan',TX('fin.1',"Tiens. C'est tout ce que j'ai trouvé."));await say('bogdan',TX('fin.2',"Une bouteille ? Bon... cache-moi avec ton manteau."));
  S.inv=S.inv.filter(x=>x!=='bouteille');renderInv();SFX.tissu();cacheK=1;await waitSkip(900);SFX.filet();await waitSkip(2600);await say('bogdan',TX('fin.3',"Ouf..."));SFX.tissu();cacheK=0;await waitSkip(500);
  await say('bogdan',TX('fin.4',"Tiens, je te la rends."));addItem('pleine');await say('yvan',TX('fin.5',"Euh... merci."));
  await say('yvan',TX('fin.6',"Tu sais, tu aurais eu le temps d'aller aux toilettes."));await say('bogdan',TX('fin.7',"C'est vrai."));check('tBogdan');await leverDeRideau()}
async function leverDeRideau(){S.f.noir=true;stopMusic();water(false);await waitSkip(2300);await go('vue',160,140);SFX.coups();await waitSkip(2700);S.f.spectacle=true;roomMusic();save();await waitSkip(4200);
  titleEl.innerHTML='<span class="t">La pièce commence</span>';titleEl.style.opacity=1;await waitSkip(3600);titleEl.style.opacity=0;await waitSkip(600);await leSpectacle()}
/* le plateau : une vieille rue la nuit, décor inventé */
function peindrePlateau(){bandes2(103,37,114,49,['#101a3a','#1a2a54','#28406c','#3c5a80','#58708a']);for(let i=0;i<26;i++)rh(d2(104+rnd(i)*112),d2(38+rnd(i+9)*18),.5,.5,'#dfe8ff');ovale2(188,47,5,5,'#f6eecb');ovale2(186.5,46,3.5,3.5,'#fffbe6');
  for(let i=0;i<13;i++){const x=102+i*9,h=12+rnd(i)*9;rh(x,76-h,8.5,h+4,'#223050');for(let k=0;k<4;k+=.5)rh(x+k,76-h-k,8.5-2*k,.5,'#1a2442');rh(x+6,71-h,1.5,4,'#1a2442');if(i%3===0)rh(x+3,79-h,1.5,2,'#f0c468')}
  [[103,24,30],[193,24,34]].forEach(([x,w,h],j)=>{panneau2(x,82-h,w,h,'#4a3428','#7a5a40','#2a1a14');for(let k=0;k<7;k+=.5)rh(x-1+k,82-h-k,w+2-2*k,.5,'#33221c');for(let i=0;i<4;i++){const X=x+3+(i%2)*11,Y=86-h+(i>>1)*11;panneau2(X,Y,6,7,(i+j)%3?'#1c1620':'#f2b850','#8a6a4a','#1a100c');rh(X+3,Y,.5,7,'#2a1a14')}});
  bandes2(103,79,114,7,['#6a5a50','#54463e','#3e322c']);for(let i=0;i<34;i++)rh(d2(104+rnd(i)*111),d2(79.5+rnd(i+20)*6),2,.5,'#7e6c5e');rh(159,62,1,18,'#1a1210');rh(157,58,5,5,'#1a1210');rh(158,59,3,3,'#ffe08a')}
function drawPlateau(){if(noirK<=0)return;ctx.fillStyle='rgba(5,2,16,'+.8*noirK+')';ctx.fillRect(0,0,W,H);if(rideauK<=0)return;
  const e=rideauK*rideauK*(3-2*rideauK);ctx.save();ctx.beginPath();ctx.rect(103,37,114,49);ctx.clip();fond('plateau',peindrePlateau);
  // comédiens : une silhouette à la lanterne traverse la rue, trois passants attendent
  const ac=(x,c,c2,p)=>{const b=p&&(t>>3)%2;rh(x-1.5,70,3,2.5,'#d8a884');rh(x-2,69,4,1.5,c2);rh(x-2.5,72.5,5,6,c);rh(x-2,78.5,1.5,4-(b?.5:0),'#1c1418');rh(x+.5,78.5,1.5,b?4:3.5,'#1c1418')};
  ac(131,'#6a4a5a','#e0d8c8');ac(137,'#4a5a4a','#3a2a20');ac(184,'#7a3a34','#2a2020');const m=110+(Math.sin(t/260)*.5+.5)*66;ac(m,'#3a4a6a','#2a1c16',1);rh(m+3,75,1.5,2,'#ffe08a');
  ctx.globalCompositeOperation='lighter';glow(m+4,76,12,'rgba(255,200,100,.5)');glow(159,60,20,'rgba(255,200,100,.4)');for(let k=0;k<46;k+=.5){rh(160-2-k*.35,38+k,4+k*.7,.5,'rgba(150,180,255,.05)')}ctx.globalCompositeOperation='source-over';
  // le rideau peint remonte
  const h=49*(1-e);if(h>0){ctx.drawImage(FONDS.salle,206,(37+49-h)*2,228,h*2,103,37,114,h);ctx.fillStyle='rgba(5,2,16,.45)';ctx.fillRect(103,37,114,h);rh(103,37+h-1,114,1,'#c99a45')}ctx.restore();
  ctx.globalCompositeOperation='lighter';glow(160,78,110,'rgba(110,140,220,'+.2*e+')');ctx.globalCompositeOperation='source-over'}
function noirSalle(f){if(noirK<=0)return;ctx.fillStyle='rgba(6,3,20,'+f*noirK+')';ctx.fillRect(0,0,W,H);if(rideauK>0){ctx.globalCompositeOperation='lighter';glow(160,S.room==='places'?160:92,130,'rgba(110,140,230,'+(.2+.03*Math.sin(t/50))*rideauK+')');ctx.globalCompositeOperation='source-over'}}
