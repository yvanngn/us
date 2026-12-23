/* Mini-jeu : la descente des marches. Bogdan décrit 7 personnes, Yvan les retrouve dans la foule. Puis la rue, sous la pluie. */
const DESC={on:false,dir:1,n:0,cibles:[],gens:[],err:0,t0:0,indice:false,s:0,fx:[],fini:null,vide:0,change:false};
const cap=c=>({t:'bonnet',c});
/* les 7 personnes à trouver : ok() dit si une fiche correspond à la description, pour qu'aucun figurant ne prête à confusion */
const CIBLES=[
 {f:{ch:'#2a2220',coif:'court',haut:'#4a4a58',chapeau:{t:'haut',c:'#1a1a22'},moustache:1},ok:p=>p.chapeau&&p.chapeau.t==='haut',d:TX('desc.1',"Regarde le monsieur au grand chapeau noir ! On ne voit que lui.")},
 {f:{ch:'#c8541e',coif:'long',haut:'#3f8a4a'},ok:p=>p.ch==='#c8541e'&&p.haut==='#3f8a4a',d:TX('desc.2',"La dame rousse, avec le haut vert. Elle prend toute la marche !")},
 {f:{ch:'#4a3020',coif:'court',haut:'#4a6a9a',chapeau:cap('#f2c832')},ok:p=>p.chapeau&&p.chapeau.c==='#f2c832',d:TX('desc.3',"Et là, le bonnet jaune ! Il s'arrête à chaque marche.")},
 {f:{ch:'#ece8e2',coif:'court',haut:'#35588c',barbe:.95},ok:p=>p.ch==='#ece8e2'&&p.barbe>.9,d:TX('desc.4',"Le monsieur à la barbe blanche. On dirait le père Noël en civil.")},
 {f:{ch:'#5a3a24',coif:'carre',haut:'#6a6a72',echarpe:'#f27ab0'},ok:p=>p.echarpe==='#f27ab0',d:TX('desc.5',"L'écharpe rose, là ! Elle téléphone en descendant.")},
 {f:{ch:'#1c1618',coif:'chignon',haut:'#8a4ab0',lunettes:1},ok:p=>p.coif==='chignon'&&p.haut==='#8a4ab0',d:TX('desc.6',"La dame au chignon, avec un haut violet et des lunettes.")},
 {f:{ch:'#e8c050',coif:'ebouriffe',gris:'#fff0b0',haut:'#e8782a'},ok:p=>p.ch==='#e8c050'&&p.haut==='#e8782a',d:TX('desc.7',"Le blond en orange, cheveux en bataille. Il bloque tout le monde !")}];
const melange=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function creerFoule(){const P1=a=>a[Math.random()*a.length|0],PEAUX=['#f0c8a8','#e4b490','#c89268','#8a5a3c','#f3d0b4'],HAUTS=['#3f8a4a','#4a6a9a','#35588c','#8a4ab0','#e8782a','#6a6a72','#e8e2d6','#2e2c38','#c8a86a','#5a8a90'],CH=['#c8541e','#e8c050','#1c1618','#5a3a24','#ece8e2','#8a8680'],CO=['long','court','carre','chignon','ebouriffe','boucle','court'];
  Object.keys(SPRITES).forEach(k=>{if(k.startsWith('foule'))delete SPRITES[k]});
  const L=CIBLES.map((c,i)=>({...c.f,cible:i}));while(L.length<24){const p={ch:P1(CH),coif:P1(CO),haut:P1(HAUTS)};if(Math.random()<.22)p.lunettes=1;if(Math.random()<.2)p.chapeau=cap(P1(['#3a6ac0','#e8e2d6','#3f8a4a']));if(Math.random()<.2)p.echarpe=P1(['#3f8a4a','#4a6a9a','#e8c050']);if(p.coif==='court'&&Math.random()<.35)p.barbe=.8;if(!CIBLES.some(c=>c.ok(p)))L.push(p)}
  const places=melange([...Array(24).keys()]);
  DESC.gens=L.map((p,i)=>{const k=places[i],l=k%3,c=k/3|0,id='foule'+i;FICHES[id]={peau:P1(PEAUX),yeux:'#2a1c16',bas:P1(['#2c2a34','#3a4660','#4a3a30','#5a5650']),chauss:'#1a1416',style:'',gris:mixe(p.ch,1.3),...p};return{id,cible:p.cible,l,x:76+c*27+l*7+rnd(i+c)*4,ph:Math.random()*8|0,out:0}})}
const solDesc=(x,l)=>72+x*.2+l*17;
const consigneEl=$('consigne');
function afficherConsigne(){const c=DESC.cibles[DESC.n];if(c===undefined||!DESC.on){consigneEl.style.display='none';return}consigneEl.style.display='block';consigneEl.classList.toggle('g',DESC.dir<0);consigneEl.innerHTML='<b>Bogdan</b>'+echap(CIBLES[c].d)+'<i>'+DESC.n+' / 7</i>';SFX.voix('bogdan')}
function jouerDescente(){skipAll=false;creerFoule();Object.assign(DESC,{on:true,dir:1,n:0,cibles:melange([0,1,2,3,4,5,6]),err:0,t0:t,tour:t,indice:false,fx:[],vide:0,change:false});afficherConsigne();return new Promise(f=>DESC.fini=f)}
function posFoule(p){const y=solDesc(p.x,p.l);return[DESC.dir>0?p.x:W-p.x,y-40]}
function posCible(){const p=DESC.gens.find(g=>g.cible===DESC.cibles[DESC.n]);return posFoule(p)}
function clicFoule(e){if(DESC.change||menuEl.style.display==='flex')return;const [px,py]=toScene(e),L=DESC.gens.filter(g=>!g.out).map(g=>{const [x,y]=posFoule(g);return{g,x,y,d:Math.hypot(px-x,(py-y)*.75)}}).sort((a,b)=>a.d-b.d);
  const c=L.find(q=>q.g.cible===DESC.cibles[DESC.n]);
  if(c&&c.d<13&&(c===L[0]||c.d<9)){c.g.out=1;SFX.trouve();DESC.fx.push({x:c.x,y:c.y,t,ok:1});DESC.n++;DESC.err=0;DESC.t0=t;DESC.indice=false;if(DESC.n>=7){DESC.on=false;DESC.vide=t;consigneEl.style.display='none';setTimeout(DESC.fini,1300)}else if(DESC.n%2===0)tournerEscalier();else afficherConsigne();return}
  if(L[0]&&L[0].d<20){SFX.rate();DESC.fx.push({x:L[0].x,y:L[0].y-14,t,txt:['Hé !','Pardon ?','Non !'][Math.random()*3|0]});if(++DESC.err>=4)DESC.indice=true}}
async function tournerEscalier(){DESC.change=true;consigneEl.style.display='none';SFX.pas();await fade(true);DESC.dir*=-1;DESC.tour=t;DESC.fx=[];await wait(250);await fade(false);DESC.change=false;if(DESC.on)afficherConsigne()}
function peindreMur(){bandes2(0,0,W,H,['#b8945a','#dcc28c','#eedcb2','#ead6a8','#dcc490','#c8aa74','#a88a58','#8a6c44']);for(let x=0;x<W;x+=5)ovale2(x+2.5,4,1.8,1.8,'#c99a45');rh(0,7,W,1.5,'#f8e8b8')}
function drawDescente(){if(DESC.on&&!DESC.change&&t-DESC.tour>2400)tournerEscalier();const marche=t%210<140&&!DESC.change;if(marche)DESC.s+=.28;const s=DESC.s,f=(t/6|0);
  ctx.save();if(DESC.dir<0){ctx.translate(W,0);ctx.scale(-1,1)}fond('mur',peindreMur);
  for(let i=-1;i<4;i++){const o=(s%110),x=i*110+40-o,y=16+x*.2;panneau2(d2(x),d2(y),30,34,'#ead8ac','#fff6d6','#b09058');rh(d2(x+7),d2(y+6),16,20,'#c99a45');bandes2(d2(x+9),d2(y+8),12,16,(i+(s/110|0))%2?['#2a3a5a','#4a5a7a']:['#5a4a2a','#a88a4a']);applique(d2(x+66),d2(y+10));ctx.globalCompositeOperation='lighter';glow(x+66,y+10,28,'rgba(255,170,90,.28)');ctx.globalCompositeOperation='source-over'}
  const ph=s%10,n=s/10|0;for(let i=-1;i<34;i++){const x=i*10-ph,y=64+x*.2;rh(d2(x),d2(y),10.5,H-y,(i+n)%2?'#d6c294':'#ccb688');rh(d2(x),d2(y+5),10.5,48,(i+n)%2?'#a42c3a':'#982634');rh(d2(x+9),d2(y),1,H-y,'rgba(60,20,20,.35)');rh(d2(x),d2(y),1,H-y,'rgba(255,240,200,.35)')}
  for(let i=-1;i<28;i++){const x=i*12-(s%12);rh(d2(x),d2(44+x*.2),1.5,21,'#b8863a')}for(let x=0;x<W;x+=1)rh(x,d2(42+x*.2),1,2.5,'#f0cc78');
  const L=DESC.gens.filter(g=>!g.out||g.out<24).map(g=>({y:solDesc(g.x,g.l)+g.l*.01,g}));
  const regarde=(t%300)<95,cx=300,cy=solDesc(cx,1);L.push({y:solDesc(280,0),fn:()=>drawProfil('leaM',280,solDesc(280,0),marche?f%8:-1,1)},{y:cy,fn:()=>regarde?drawFace('celineM',cx,cy):drawProfil('celineM',cx,cy,marche?(f+3)%8:-1,1)},{y:solDesc(46,1)+4,fn:()=>drawProfil('bogdan',46,solDesc(46,1)+4,marche?(f+2)%8:-1,1)},{y:solDesc(22,2),fn:()=>drawProfil('yvanM',22,solDesc(22,2),marche?f%8:-1,1)});
  L.sort((a,b)=>a.y-b.y).forEach(({g,y,fn})=>{if(fn)return fn();if(g.out){g.out++;ctx.globalAlpha=Math.max(0,1-g.out/24);drawProfil(g.id,g.x+g.out*.6,y-g.out*.8,0,1);ctx.globalAlpha=1;return}
    if(DESC.vide){g.x+=(g.l?1:-1)*.2;ctx.globalAlpha=Math.max(0,1-(t-DESC.vide)/60)}drawProfil(g.id,g.x,d2(y),marche?(f+g.ph)%8:-1,1);ctx.globalAlpha=1});
  ctx.restore();
  if(DESC.on&&(DESC.indice||t-DESC.t0>1500)){const [x,y]=posCible(),a=.5+.5*Math.sin(t/8);ctx.globalAlpha=.4+.6*a;for(let q=0;q<6.3;q+=.12)rh(d2(x+Math.cos(q)*(13+a*2)),d2(y-3+Math.sin(q)*(15+a*2)),1,1,'#ffe14a');ctx.globalAlpha=1}
  DESC.fx=DESC.fx.filter(o=>t-o.t<50);DESC.fx.forEach(o=>{const q=(t-o.t)/50;if(o.ok){for(let i=0;i<14;i++){const a=i/14*6.28;rh(d2(o.x+Math.cos(a)*q*26),d2(o.y+Math.sin(a)*q*26),2,2,i%2?'#ffe14a':'#fff8d0')}}else{ctx.font='bold 9px Georgia';ctx.textAlign='center';ctx.lineWidth=2.5;ctx.strokeStyle='#14060a';ctx.fillStyle='#fff';ctx.strokeText(o.txt,o.x,o.y-q*8);ctx.fillText(o.txt,o.x,o.y-q*8);ctx.textAlign='left'}})}
ROOMS.descente={walk:[0,320,0,144],draw:drawDescente,spots:()=>[]};
/* ---- la rue sous la pluie ---- */
let triste=0,yRue=70,yDir=0;
function peindreRue(){bandes2(0,0,W,92,['#080812','#0e0f1e','#141628','#1c1d30','#262436','#2e2a38']);
  for(let i=0;i<9;i++){const x=128+i*24,h=22+rnd(i)*20;rh(x,92-h,23,h,'#161522');for(let k=0;k<8;k++)if(rnd(i*9+k)>.5)rh(x+3+(k%4)*5,96-h+(k>3?8:0),2,3,'#d8a858')}
  // colonne au loin, théâtre d'en face
  bandes2(214,58,78,34,['#8a7850','#7a6844','#6a5a3a']);rh(212,56,82,2,'#a8946a');for(let i=0;i<9;i++)rh(219+i*8,62,4,6,'#ffe8a8');for(let i=0;i<5;i++)arche2(221+i*14,73,9,17,4.5,'#241f2a');panneau2(188,38,7,56,'#8a7c5e','#b8a880','#4a4030');rh(189.5,28,3,10,'#c89a34');rh(186,30,10,1.5,'#c89a34');
  // façade du théâtre à gauche
  bandes2(0,0,124,104,['#6a5a40','#7e6c4c','#94805a','#a89066','#9c845a','#84704c']);for(let y=4;y<104;y+=9)rh(0,y,124,.5,'rgba(40,26,14,.35)');rh(120,0,4,104,'#4a3c28');
  [[8,34],[48,34],[88,30]].forEach(([x,w])=>{arche2(x,34,w,70,15,'#c8b080');arche2(x+2.5,36.5,w-5,68,13,'#5a2c14');ctx.save();ctx.beginPath();ctx.rect(x+4,44,w-8,60);ctx.clip();bandes2(x+4,44,w-8,60,['#ffd890','#f4b85c','#d88e3a','#a8602a']);rh(x+w/2-.5,44,1,60,'#5a2c14');rh(x+4,70,w-8,1,'#5a2c14');ctx.restore()});
  panneau2(6,18,112,12,'#5a1420','#f0cc78','#2a080e');ctx.fillStyle='#ffe3a0';ctx.font='bold 8px Georgia';ctx.textAlign='center';ctx.fillText('THÉÂTRE DU CHÂTELET',62,27,104);ctx.textAlign='left';for(let i=0;i<22;i++)ovale2(9+i*5,32,1,1,'#fff0b0');
  // sol mouillé
  bandes2(0,102,W,42,['#2c2a38','#262534','#20202e','#1a1a28']);rh(0,102,W,1,'#5a5668');for(let i=0;i<150;i++)rh(d2(rnd(i)*W),d2(104+rnd(i+70)*39),6+rnd(i)*8,.5,'rgba(130,140,180,.12)');
  [[25,14],[65,14],[103,12]].forEach(([x,w])=>{for(let y=104;y<144;y+=1.5)rh(d2(x-w+Math.sin(y)*2),y,w*2,.8,'rgba(255,180,90,'+(.34*(1-(y-104)/44))+')')});
  [[152,136],[262,132]].forEach(([x,y])=>{rh(x-.5,y-68,2,68,'#0e0c12');rh(x-5,y-69,11,1.5,'#0e0c12');[-5,0,5].forEach(d=>{rh(x+d-1.5,y-77,4,7,'#ffeeb0');rh(x+d-2,y-78.5,5,1.5,'#0e0c12')});for(let k=0;k<14;k++)rh(x-3+Math.sin(k)*2,y+k*.8,7,.5,'rgba(255,230,150,'+(.35-k*.02)+')')})}
function pluie(n,v,a){for(let i=0;i<n;i++){const q=(rnd(i)*160+t*v*(1+rnd(i+5)*.4))%160,x=(rnd(i+300)*360-q*.18+400)%340;rh(d2(x),d2(q-10),.5,3+rnd(i)*4,'rgba(190,205,240,'+a+')')}}
const PASSANTS=[['s2',.32,1,'#2a2a3a'],['s5',.24,-1,'#5a3a6a'],['s3',.4,1,'#2f5a5a'],['s4',.28,-1,'#3a3a44']];
function parapluie(x,y,c){for(let k=0;k<9;k+=.5){const w=d2(15*Math.sqrt(1-Math.pow(1-k/9,2)));rh(x-w,y-70+k,2*w,.5,k<3?mixe(c,1.2):c)}[-14,-5,4,13].forEach(a=>rh(x+a,y-61,1.5,1,'#0e0c12'));rh(x-.5,y-72,1,2,'#0e0c12');rh(x+3,y-61,1,24,'#0e0c12')}
function drawRue(){fond('rue',peindreRue);halo([[152,63],[262,59]],'rgba(255,220,140,.32)',38);halo([[25,78],[65,78],[103,78]],'rgba(255,170,80,.22)',34);
  PASSANTS.forEach(([id,v,d,c],i)=>{const x=d>0?(t*v+i*130)%400-40:360-(t*v+i*130)%400,y=116+i*1.5;drawProfil(id,x,y,(t/6|0)%8,d);parapluie(d2(x),y,c)});
  if(yDir)drawProfil('yvanM',yRue,136,yMarche?(t/6|0)%8:-1,yDir);else drawFace('yvanM',yRue,136);
  ctx.save();ctx.globalAlpha=.16;ctx.translate(0,274);ctx.scale(1,-1);drawFace('yvanM',yRue,138);ctx.restore();ctx.globalAlpha=1;
  pluie(150,3.2,.38);for(let i=0;i<34;i++){const q=(t+i*7)%22,k=((t+i*7)/22|0)*3+i;if(q<8){const x=rnd(k)*W,y=106+rnd(k+50)*36;rh(d2(x-q*.4),d2(y),d2(1+q*.8),.5,'rgba(200,215,250,.5)');if(q<3)rh(d2(x),d2(y-2),.5,1.5,'rgba(220,230,255,.6)')}}
  ctx.fillStyle='rgba(20,30,70,.16)';ctx.fillRect(0,0,W,H);
  if(triste>0){ctx.globalAlpha=triste;ctx.fillStyle='rgba(8,10,26,.72)';ctx.fillRect(0,0,W,H);ctx.save();ctx.translate(160,66);ctx.scale(2.1,2.1);drawBuste('yvanM',0,0,{t:1});ctx.restore();ctx.globalAlpha=1;pluie(90,4.6,.5*triste)}}
let yMarche=false;
async function marcherRue(x,ms){yDir=x>yRue?1:-1;yMarche=true;const x0=yRue,t0=performance.now();while(!skipAll&&performance.now()-t0<ms){yRue=x0+(x-x0)*(performance.now()-t0)/ms;await wait(30)}yRue=x;yMarche=false}
ROOMS.rue={walk:[0,320,0,144],draw:drawRue,spots:()=>[{id:'suite',name:'la rue',r:[0,0,320,144],w:[0,0],click:()=>SUITE(),examiner:()=>SUITE()}]};
/* enchaînement : foule, bas des marches, rue, fin du chapitre */
async function laDescente(){skipAll=false;S.f.fin=false;S.f.noir=S.f.spectacle=false;noirK=rideauK=0;S.f.dehors=true;S.room='descente';creerFoule();DESC.on=false;DESC.vide=0;DESC.dir=1;roomMusic();save();await fade(false);
  await waitSkip(900);await say('yvan',TX('desc.intro1',"Regarde, elle se retourne encore ! Mais il y a trop de monde."));await say('bogdan',TX('desc.intro2',"Je te dis qui nous bloque, et toi tu les trouves. Il y en a sept."));await jouerDescente();
  await fade(true);S.room='marches';enBas=1;xBas=40;await fade(false);const t0=performance.now();while(!skipAll&&performance.now()-t0<4600){xBas=40+218*(performance.now()-t0)/4600;await wait(30)}xBas=258;enBas=2;
  await say('yvan',TX('rue.1',"Où est-elle passée ?"));await fade(true);skipAll=false;enBas=0;S.room='rue';triste=0;yRue=66;yDir=0;roomMusic();await fade(false);await waitSkip(900);await marcherRue(172,3400);yDir=-1;await waitSkip(1100);yDir=1;await waitSkip(1100);yDir=-1;await waitSkip(800);yDir=0;
  await say('yvan',TX('rue.2',"Je ne vois plus son manteau rouge..."));for(let i=0;i<=20&&!skipAll;i++){triste=i/20;await wait(45)}triste=1;await waitSkip(3200);S.f.fin=true;save();await carton('Fin du chapitre 1',4200);triste=0;await fade(false)}
let enBas=0,xBas=40;
