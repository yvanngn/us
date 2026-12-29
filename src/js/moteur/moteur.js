/* ---------- moteur ---------- */
const wait=ms=>new Promise(res=>setTimeout(res,ms));
function waitSkip(ms){if(skipAll)return Promise.resolve();return new Promise(res=>{const tm=setTimeout(done,ms);skipFn=done;function done(){clearTimeout(tm);skipFn=null;res()}})}
let speech=null;
function say(who,text){if(!skipAll)SFX.voix(who);queued=null;lastSay={who:arguments[0],text:arguments[1]};if(skipAll)return Promise.resolve();return new Promise(res=>{speech={who,text,n:0};placeSpeech();let tm=null;
  const tick=setInterval(()=>{speech.n=Math.min(text.length,speech.n+2);placeSpeech();if(speech.n>=text.length)fini()},30);
  function fini(){clearInterval(tick);speech.n=text.length;placeSpeech();if(!(HD&&!navigator.webdriver))tm=setTimeout(done,Math.max(1200,text.length*45))}
  skipFn=()=>{if(speech&&speech.n<text.length){fini();return 'fini'}done()};
  function done(){clearInterval(tick);clearTimeout(tm);speech=null;placeSpeech();skipFn=null;setTimeout(res,150)}})}
const echap=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
let lastSp='';
const NOMS={yvan:'Yvan',bogdan:'Bogdan',celine:'La spectatrice séduisante',lea:'La jeune femme',ouvreuse:'L’ouvreuse',mamie:'La dame âgée',barman:'Le barman',voisin:'L’ami de la dame',bb:'Le fan de Big Bang Theory',hm:'Le fan de How I Met',vigile:'La sécurité',narr:''};
const COUL={yvan:'#ff9dbb',bogdan:'#8fc4ff',celine:'#ffe9c4',lea:'#a6e0d2',ouvreuse:'#ffc98a',mamie:'#d8b8f0',barman:'#ffd0a0',voisin:'#c4dc9a',bb:'#9be0a4',hm:'#ffd060',vigile:'#c0c8e0',narr:'#ffd36a'};
/* Dialogue à choix multiples : choose([[texte,valeur],...]) → valeur. V2 : liste en bas ; V1 : même liste, style classique */
const choixEl=$('choix');choixEl.addEventListener('pointerdown',e=>e.stopPropagation());choixEl.addEventListener('click',e=>e.stopPropagation());
function choose(opts){speech=null;placeSpeech();if(typeof TEST_CHOIX!=='undefined'&&TEST_CHOIX.length){const v=TEST_CHOIX.shift();return Promise.resolve(v===undefined?opts[0][1]:v)}
  choixEl.innerHTML='';choixEl.style.display='block';
  return new Promise(r=>opts.forEach(([t,v])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{choixEl.style.display='none';r(v)};choixEl.appendChild(b)}))}
function placeSpeech(){if(!speech){speechEl.style.display='none';lastSp='';return}
  const s=speech,n=s.n,nom=NOMS[s.who];speechEl.style.display='block';speechEl.style.setProperty('--c',COUL[s.who]);
  const h=(nom?'<b>'+nom+'</b>':'')+echap(s.text.slice(0,n))+'<span style="visibility:hidden">'+echap(s.text.slice(n))+'</span>';if(h!==lastSp){lastSp=h;speechEl.innerHTML=h}}
speechEl.addEventListener('click',e=>{e.stopPropagation();if(skipFn)skipFn()});

function walkTo(x,y){if(!ROOMS[S.room].marche)return Promise.resolve();const R=ROOMS[S.room].walk;P.tx=Math.max(R[0],Math.min(R[1],x));P.ty=Math.max(R[2],Math.min(R[3],y));P.walk=true;
  return new Promise(res=>{if(P.res)P.res();P.res=res})}
async function run(fn){busy=true;skipAll=false;const before=JSON.stringify([S.room,S.inv,S.f]);const v=verb;try{await fn()}catch(e){console.error(e)}busy=false;skipAll=false;
  const failed=JSON.stringify([S.room,S.inv,S.f])===before;resetVerb();if(failed&&v&&mode==='play'){verb=v;updVerbs()}if(nextVerb&&mode==='play'){verb=nextVerb;pending=null;renderInv();updVerbs()}nextVerb=null;save();setTimeout(replayQueued,0)}
async function fade(on){fadeEl.style.opacity=on?1:0;await wait(380)}
async function go(room,x,y){SFX.door();await fade(true);S.room=room;hover='';roomMusic();P.x=P.tx=x;P.y=P.ty=y;P.walk=false;save();await fade(false)}

function spotsNow(){return ROOMS[S.room].spots().filter(h=>!h.vis||h.vis())}
function hitSpot(px,py){const sp=spotsNow();for(let i=sp.length-1;i>=0;i--){const [x,y,w,h]=sp[i].r;if(px>=x&&px<x+w&&py>=y&&py<y+h)return sp[i]}return null}
function toScene(e){const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]}

let queued=null,lastSay=null;
function replayQueued(){if(!queued||busy||mode!=='play')return;const q=queued;queued=null;if(performance.now()-q.t<1500)(q.right?onRight:onLeft)(q)}
stage.addEventListener('click',e=>onLeft(e));
/* double clic sur une sortie : le héros ne finit pas sa marche, on passe tout de suite au fondu */
let sortie=null;
function onLeft(e){
  if(DESC.on){clicFoule(e);return}
  if(skipFn){skipFn();return}
  if(busy&&sortie&&P.walk&&performance.now()-sortie.t<600){const h=hitSpot(...toScene(e));if(h&&h.id===sortie.id){sortie=null;P.tx=P.x;P.ty=P.y}return}
  if(busy||mode!=='play')return;
  checkEl.style.display='none';
  const [px,py]=toScene(e);const h=hitSpot(px,py);
  if(!h){walkTo(px,py);return}
  sortie=h.exit&&h.id!=='sieges'&&!pending?{id:h.id,t:performance.now()}:null;
  const wt=(pending&&h.wWith)?h.wWith:h.w;run(async()=>{await walkTo(...wt);await act(h)});
}
const curEl=$('cur');let curItem=null;
function updCursor(e,h){const b=stage.getBoundingClientRect();curEl.style.display='block';curEl.style.left=(e.clientX-b.left)+'px';curEl.style.top=(e.clientY-b.top)+'px';
  curEl.classList.toggle('hot',!!h);curEl.classList.toggle('exit',!!(h&&h.exit&&!pending&&!verb));
  const it=mode==='play'?pending:null;if(it!==curItem){curItem=it;const c=curEl.querySelector('canvas');if(c)c.remove();if(it)curEl.appendChild(iconCanvas(it))}}
stage.addEventListener('mousemove',e=>{const [px,py]=toScene(e);const h=mode==='play'?hitSpot(px,py):null;updCursor(e,h)});
stage.addEventListener('mouseleave',()=>{curEl.style.display='none'});
cv.addEventListener('mousemove',e=>{if(mode!=='play')return;const [px,py]=toScene(e);const h=hitSpot(px,py);const n=h?h.name:'';if(n!==hover){hover=n;updSentence()}});
cv.addEventListener('mouseleave',()=>{hover='';updSentence()});
stage.addEventListener('contextmenu',e=>{e.preventDefault();onRight(e)});
function onRight(e){if(skipFn){skipFn();return}if(busy||mode!=='play')return;const [px,py]=toScene(e);const h=hitSpot(px,py);if(!h)return;
  ouvrirRoue(h,e.clientX,e.clientY)}
/* Roue des actions V2 (comme Low Kanta) : clic gauche = action évidente, clic droit (ou appui long) = roue, toutes les actions sur toute cible */
const PERSOS=['bogdan','celine','lea','ouvreuse','mamie','barman','voisin','bb','hm','vigile'];
const ROUE=[['ouvrir','🚪','Ouvrir'],['examiner','👁️','Examiner'],['prendre','✋','Prendre'],['utiliser','⚙️','Utiliser'],['parler','💬','Parler']];
const ROUE_OBJ=ROUE,ROUE_PERSO=ROUE; // tuto
const roueEl=$('roue');let roueFermee=0;
roueEl.addEventListener('pointerdown',e=>e.stopPropagation());roueEl.addEventListener('click',e=>e.stopPropagation());roueEl.addEventListener('contextmenu',e=>{e.preventDefault();e.stopPropagation()});
function roueOuverte(){return roueEl.style.display==='block'}
function fermerRoue(){roueEl.style.display='none';roueEl.innerHTML=''}
function ouvrirRoue(h,cx,cy,cb){const g=stage.getBoundingClientRect(),R=Math.max(40,Math.min(70,g.width*.075)),m=R+26;
  const x=Math.max(m,Math.min(g.width-m,cx-g.left)),y=Math.max(Math.min(m+30,g.height/2),Math.min(g.height-Math.min(m,g.height/2),cy-g.top));
  roueEl.style.left=x+'px';roueEl.style.top=y+'px';roueEl.innerHTML='<div class="rc"></div>';roueEl.firstChild.textContent=h.name;roueEl.firstChild.style.top=(-R-46)+'px'; // nom en haut, comme Un Noël au Vietnam
  ROUE.forEach(([a,ic,lib],k)=>{const ang=-Math.PI/2+k*2*Math.PI/ROUE.length,b=document.createElement('button');
    b.dataset.a=a;b.innerHTML='<span>'+ic+'</span>'+lib;b.style.animationDelay=(k*20)+'ms';
    b.style.left=Math.round(Math.cos(ang)*R)+'px';b.style.top=Math.round(Math.sin(ang)*R)+'px';
    b.addEventListener('click',e=>{e.stopPropagation();fermerRoue();cb?cb(a):choisirRoue(h,a)});roueEl.appendChild(b)});
  roueEl.style.display='block'}
/* V2 : clic droit sur un objet de l'inventaire = roue aussi ; un clic sur l'inventaire pendant un dialogue fait avancer le dialogue */
function roueInv(id,cx,cy){if(busy||mode!=='play')return;pending=null;verb=null;renderInv();ouvrirRoue({name:ITEMS[id]},cx,cy,a=>{verb=a;updVerbs();clickItem(id);if(a!=='utiliser')verb=null})}
['click','contextmenu'].forEach(n=>invEl.addEventListener(n,e=>{if(speech&&skipFn){e.preventDefault();e.stopPropagation();skipFn()}},true));
/* appui long sur écran tactile = clic droit */
let appui=null,appuiFait=0;
stage.addEventListener('pointerdown',e=>{clearTimeout(appui);if(e.pointerType==='mouse'||!HD)return;const ev={clientX:e.clientX,clientY:e.clientY};appui=setTimeout(()=>{if(busy||mode!=='play')return;const [px,py]=toScene(ev),h=hitSpot(px,py);if(h){ouvrirRoue(h,ev.clientX,ev.clientY);appuiFait=performance.now()}},450)});
['pointerup','pointercancel','pointerleave'].forEach(n=>stage.addEventListener(n,()=>clearTimeout(appui)));
stage.addEventListener('click',e=>{if(appuiFait&&performance.now()-appuiFait<800){appuiFait=0;e.stopImmediatePropagation()}},true);
function choisirRoue(h,a){if(busy||mode!=='play')return;verb=a;pending=null;renderInv();updVerbs();run(async()=>{await walkTo(...h.w);await act(h,true)})}
document.addEventListener('pointerdown',e=>{if(roueOuverte()&&!e.target.closest('#roue')){fermerRoue();e.stopPropagation();roueFermee=performance.now()}},true);
stage.addEventListener('click',e=>{if(performance.now()-roueFermee<400)e.stopImmediatePropagation()},true);
invEl.addEventListener('contextmenu',e=>e.preventDefault());
// pas de menu du navigateur au clic droit, nulle part dans le jeu, sauf dans les champs de saisie (skill interface-jeu)
document.getElementById('app').addEventListener('contextmenu',e=>{ if(!e.target.closest('input,textarea')) e.preventDefault(); });

async function act(h,right){
  if(pending){const f=h.with&&h.with[pending];return f?f():say('yvan',TX('moteur.rate',"Ça ne marche pas."))}
  if(h.exit&&!right)return h.exit();
  if(!verb&&h.click)return h.click();
  if(!verb)verb=PERSOS.includes(h.id)?'parler':'examiner';
  if(S.f.noir&&verb==='parler'&&PERSOS.includes(h.id))return say('yvan',TX('noir.chut',"Chut, la pièce commence."));
  if(h[verb])return h[verb]();
  return say('yvan',verb==='parler'?TX('moteur.parler',"Ça ne répond pas."):no())}

/* Bouton Passer : saute toute la scène en cours (dialogues, intro), comme dans Low Kanta */
const skipBtn=$('skipBtn');
function passer(e){if(e){e.stopPropagation();e.preventDefault()}if(!(busy||mode==='intro'))return;skipAll=true;if(skipFn)skipFn();if(skipFn)skipFn()}
skipBtn.addEventListener('pointerdown',e=>e.stopPropagation());skipBtn.addEventListener('click',passer);
/* V2 (comme Un Noël au Vietnam) : Espace ou Entrée = réplique suivante, Échap = passer la scène */
window.addEventListener('keydown',e=>{if(!speech||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;
  if(e.key===' '||e.key==='Enter'){e.preventDefault();if(skipFn)skipFn()}else if(e.key==='Escape'){e.preventDefault();passer()}},true);
setInterval(()=>{if(speechEl)speechEl.classList.toggle('fin',!!(speech&&speech.n>=speech.text.length));skipBtn.style.display=(mode==='intro'||(busy&&speech))?'block':'none'},150);
