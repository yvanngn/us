/* Contrechamp : nos places vues de face, Yvan et Bogdan au dernier rang, Céline et sa fille devant */
function siegeFace(x,y){for(let k=0;k<60;k+=.5){const a=k<9?d2(9-Math.sqrt(81-(9-k)*(9-k))):0;rh(x-23+a,y+k,46-2*a,.5,k<1.5?'#d8ac54':'#5e0e18')}
  for(let k=2;k<60;k+=.5){const a=k<9?d2(9-Math.sqrt(81-(9-k)*(9-k))):0;rh(x-21+a,y+k,42-2*a,.5,'#8e1a28')}rh(x-20,y+9,1,50,'#c03a48');rh(x+17,y+9,3,50,'#6a101c');for(let i=0;i<3;i++)for(let j=0;j<5;j++)rh(x-13+j*6.5,y+8+i*9,.5,.5,'#4a0a12')}
function peindrePlaces(){
  bandes2(0,0,W,144,['#3a0c12','#501218','#64181e','#6e1c20','#64181c','#501216','#3c0c12','#2a080c']);
  for(let x=0;x<W;x+=8)for(let y=14;y<90;y+=8){const q=(x/8+y/8|0)%2;rh(x+(q?0:4),y,1,3,'rgba(220,150,80,.13)');rh(x-1+(q?0:4),y+1,3,1,'rgba(220,150,80,.13)')}
  // corniche
  bandes2(0,0,W,9,['#6a4218','#a87830','#c99a45']);for(let x=0;x<W;x+=5){ovale2(x+2.5,5,1.8,1.8,'#e8c470');rh(x+2,4,.5,.5,'#fff4c0')}rh(0,9,W,1,'#f0d080');rh(0,10,W,2,'#4a2210');
  // arcades et pilastres
  [[72,60],[186,62]].forEach(([x,w])=>{arche2(x,16,w,80,24,'#c08a3c');arche2(x+1,17,w-2,80,23,'#6a3c18');arche2(x+3,19,w-6,80,22,'#3a0a10');for(let i=0;i<w-6;i+=4)rh(x+3+i,34,2,60,'#480e16')});
  [[8,14],[142,34],[258,14]].forEach(([x,w])=>{panneau2(x,14,w,90,'#a4483c','#e08a70','#4a1414');panneau2(x+3,20,w-6,80,'#8c3830','#5a1a1a','#c86a58');panneau2(x-2,12,w+4,5,'#c99a45','#fff0b0','#6a4218')});
  // porte et panneau sortie
  panneau2(278,30,34,80,'#2a140c','#6a4426','#120806');bandes2(281,33,28,77,['#6a3a20','#5c3018','#4a2612']);panneau2(284,38,9.5,28,'#5a2e18','#8a5430','#2a1208');panneau2(296.5,38,9.5,28,'#5a2e18','#8a5430','#2a1208');rh(294.5,33,1,77,'#1a0c06');ovale2(292,72,1,1,'#f0cc70');ovale2(298,72,1,1,'#f0cc70');
  panneau2(284,20,22,8,'#0f7a44','#5ae090','#064022');ctx.fillStyle='#eafff0';ctx.font='bold 6px Georgia';ctx.fillText('SORTIE',285,26.2,20);
  [40,159,246].forEach(x=>{rh(x-.5,30,1,8,'#c99a45');rh(x-3,37,6,1,'#f0d080');ovale2(x,28,4.5,4.5,'#d8786a');ovale2(x-.5,27.5,3.8,3.8,'#ffb8a4');ovale2(x-1.5,26,1.5,1.5,'#fff4ea')})}
function drawPlaces(){fond('places',peindrePlaces);ctx.globalCompositeOperation='lighter';[40,159,246].forEach((x,i)=>glow(x,28,34+Math.sin(t/30+i),'rgba(255,130,90,.30)'));glow(295,24,14,'rgba(60,255,140,.12)');ctx.globalCompositeOperation='source-over';
  const qui=speech?speech.who:'',vers=(moi,x)=>{const c={yvan:122,bogdan:182,celine:94,lea:152}[qui];return qui===moi||!c?((t+x*5)%420<70?(x%2?1:-1):0):Math.sign(c-x)};
  [22,70,122,182,234].forEach(x=>siegeFace(x,30));
  drawBuste('voisin',22,50,{g:vers('voisin',22)});{const tel=noirK<.3&&t%780<330||(speech&&speech.who==='mamie'&&false);drawBuste('mamie',70,52,{d:tel,g:tel?0:vers('mamie',70)});if(tel){sprite('tel',8,2,16,18,()=>{ovale2(-5,9,2.5,3,'#dcb498');ovale2(5,9,2.5,3,'#c89c80');rh(-4,0,8,13,'#16161c');rh(-3.5,.5,7,.5,'#4a4a58');ovale2(0,2.5,1,1,'#3a3a48');rh(-5,8,1.5,3,'#efcdb4');rh(3.5,8,1.5,3,'#dcb498')},70,72);ctx.globalCompositeOperation='lighter';glow(70,66,20,'rgba(120,170,255,'+(.30+.04*Math.sin(t/9))+')');ctx.globalCompositeOperation='source-over'}}
  drawBuste('s2',234,49);
  drawBuste('yvan',122,47,{g:vers('yvan',122)});drawBuste('bogdan',182,47+cacheK*11,{g:cacheK?0:vers('bogdan',182)});if(cacheK)drawManteau(182+(t%8<4?.5:0),55,1.15);
  ctx.fillStyle='rgba(20,2,8,.25)';ctx.fillRect(0,96,W,48);
  [40,94,152,210,264].forEach(x=>siegeFace(x,78));
  if(S.f.manteau&&!cacheK)drawManteau(123,74);
  drawBuste('s5',40,97);drawBuste('s4',264,97);
  drawBuste('celine',94,94,{g:vers('celine',94),s:celineTournee});drawBuste('lea',152,96,{g:vers('lea',152)});
  ctx.globalCompositeOperation='lighter';glow(160,150,150,'rgba(255,170,80,.10)');ctx.globalCompositeOperation='source-over';noirSalle(.72)}
ROOMS.places={walk:[0,320,0,144],draw:drawPlaces,spots:()=>[
  {id:'sortie',name:'sortir de la salle',r:[262,18,58,64],w:[0,0],exit:sortirSalle,ouvrir:sortirSalle,utiliser:sortirSalle},
  {id:'voisin',name:'le voisin de la dame',r:[2,30,42,50],w:[0,0],examiner:()=>say('yvan',S.f.programmeDonne?TX('voisin.ex2',"Il lit son programme. Il a l'air content."):TX('voisin.ex',"Le voisin de ma voisine. Il a l'air embêté.")),parler:parlerVoisin,with:{fascicule:garderMien,programme:donnerProgramme}},
  {id:'mamie',name:'la dame âgée',r:[54,34,32,46],w:[0,0],examiner:()=>say('yvan',TX('places.mamie',"Ma voisine. Elle regarde son téléphone de temps en temps.")),parler:async()=>{await say('yvan',TX('places.mamie1',"Bonsoir."));await say('mamie',TX('places.mamie2',"Bonsoir, jeune homme."))}},
  {id:'yvan',name:'Yvan',r:[108,28,28,38],w:[0,0],examiner:()=>say('yvan',TX('places.yvan',"C'est moi. Bien assis.")),parler:()=>say('yvan',TX('places.yvan2',"Je ne vais pas parler tout seul."))},
  {id:'manteau',name:'le grand manteau',vis:()=>S.f.manteau,r:[102,70,42,34],w:[0,0],click:fouiller,ouvrir:fouiller,prendre:fouiller,utiliser:fouiller,examiner:()=>say('yvan',S.f.fouille?TX('manteau.vide',"Mon grand manteau. Les poches sont vides."):TX('manteau.ex',"Mon grand manteau. Mes sous sont dans une poche."))},
  {id:'bogdan',name:'Bogdan',r:[168,28,30,60],w:[0,0],examiner:()=>say('narr',TX('arrivee.bogdan',"Bogdan, l'ami d'Yvan.")),with:{boisson:donnerBoisson,bouteille:donnerBouteille},parler:async()=>{if(S.inv.includes('boisson'))return donnerBoisson();if(S.f.envie&&S.inv.includes('bouteille'))return donnerBouteille();
    if(S.f.envie&&!S.f.tBogdan){await say('yvan',TX('envie.ca1',"Ça va, tu tiens ?"));return say('bogdan',TX('envie.ca2',"Pas longtemps. Dépêche-toi !"))}const c=await choose([["Tu vois bien d'ici ?",1],["Ça commence bientôt.",2],...(S.f.soif&&!S.f.tBoisson?[["Tu voulais une boisson ?",3]]:[]),["Rien, laisse.",0]]);if(c===3){await say('yvan',TX('places.b5',"Tu voulais une boisson ?"));return say('bogdan',TX('places.b6',"Oui, j'ai soif. Ce que tu veux."))}
    if(c===1){await say('yvan',TX('places.b1',"Tu vois bien d'ici ?"));return say('bogdan',TX('places.b2',"Très bien. Et toi ?"))}if(c===2){await say('yvan',TX('places.b3',"Ça commence bientôt."));return say('bogdan',TX('places.b4',"Alors on éteint les téléphones."))}}},
  {id:'lea',name:'la jeune femme',r:[137,76,30,66],w:[0,0],examiner:()=>say('yvan',TX('places.lea',"Elle ressemble à la dame d'à côté. Sa fille, peut-être.")),parler:()=>say('narr',TX('places.lea2',"Elle attend que le rideau se lève."))},
  {id:'celine',name:'la dame à la tresse',r:[79,74,30,68],w:[0,0],examiner:()=>say('yvan',TX('places.celine',"Une dame brune, une tresse sur l'épaule.")),parler:async()=>{celineTournee=true;SFX.pick();await say('narr',TX('places.celine2',"La dame se retourne et sourit."));celineTournee=false}},
  {id:'scene',name:'regarder la scène',r:[0,130,320,14],w:[0,0],exit:()=>go('vue',160,140),examiner:()=>go('vue',160,140),utiliser:()=>go('vue',160,140)}]};
async function fouiller(){if(S.f.fouille)return say('yvan',TX('manteau.vide2',"Il n'y a plus rien dans les poches."));
  SFX.tissu();await waitSkip(600);await say('yvan',TX('manteau.1',"Voyons, dans quelle poche..."));SFX.tissu();await waitSkip(500);SFX.pieces();S.f.fouille=true;addItem('pieces');await say('yvan',TX('manteau.2',"Ah, voilà des pièces !"))}
async function donnerBoisson(){S.inv=S.inv.filter(x=>x!=='boisson');renderInv();await say('yvan',TX('places.don1',"Tiens, ta boisson."));check('tBoisson');await say('bogdan',TX('places.don2',"Merci ! J'avais vraiment soif."));await enviePressante()}
const sortirSalle=()=>S.f.noir?say('yvan',TX('noir.sortir',"La pièce commence, je reste.")):go('couloir',40,132);
