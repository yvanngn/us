/* ---------- inventaire, liste, aide ---------- */
const ITEMEX={fascicule:()=>TX('item.fascicule',"Le fascicule du spectacle : Les Misérables."),billets:()=>TX('item.billets',"Nos billets : Théâtre du Châtelet, dernier rang, tout en haut.")};
const VL={ouvrir:'Ouvrir',examiner:'Examiner',prendre:'Prendre',utiliser:'Utiliser',parler:'Parler à'};
function renderInv(){invEl.innerHTML='';for(let i=0;i<6;i++){const d=document.createElement('div');d.className='slot';const id=S.inv[i];
  if(id){d.classList.add('has');d.appendChild(iconCanvas(id));d.title=ITEMS[id];if(pending===id)d.classList.add('sel');d.onclick=()=>clickItem(id);d.oncontextmenu=e=>{e.preventDefault();roueInv(id,e.clientX,e.clientY)};d.onmouseenter=()=>{hover=ITEMS[id];updSentence()};d.onmouseleave=()=>{hover='';updSentence()}}invEl.appendChild(d)}}
function clickItem(id){if(busy||mode!=='play')return;if(pending===id){resetVerb();return}
  if(!verb||verb==='utiliser'){verb='utiliser';pending=id;renderInv();updSentence();return}
  if(verb==='examiner')return run(()=>say('yvan',ITEMEX[id]()));run(()=>say('yvan',no()))}
function renderCheck(){const n=TASKS.filter(([k])=>S.f[k]).length;$('checkBtn').textContent=`Liste (${n}/${TASKS.length})`;checkEl.innerHTML='<h3>À faire</h3>'+TASKS.map(([k,l])=>`<div class="${S.f[k]?'ok':''}">${S.f[k]?'✓':'○'} ${l}</div>`).join('')}
$('checkBtn').onclick=()=>{if(mode!=='play')return;renderCheck();checkEl.style.display=checkEl.style.display==='block'?'none':'block'};
checkEl.addEventListener('click',e=>{e.stopPropagation();checkEl.style.display='none'});
function check(k){if(!S.f[k]){S.f[k]=true;renderCheck();SFX.pick()}}
function updVerbs(){updSentence()}
function updSentence(){let s=verb&&pending?VL[verb]+' '+ITEMS[pending]+' avec '+(hover||'…'):hover;sentEl.textContent=mode==='play'&&s?s.charAt(0).toUpperCase()+s.slice(1):'\u00a0'}
function resetVerb(){verb=null;pending=null;renderInv();updVerbs()}
const pick=a=>a[Math.random()*a.length|0],no=()=>pick(TX('commun.non',["Je ne peux pas faire ça.","Ça ne mène à rien.","Hmm, non."]));
$('aideBtn').onclick=()=>{if(busy||mode!=='play')return;run(()=>{if(S.f.tPlace)return say('narr',S.room==='vue'?TX('aide.vue',"Touche le bas de l'écran pour revenir aux places."):TX('aide.places',"Touche les personnages pour leur parler, ou le bas de l'écran pour regarder la scène."));
  if(!S.f.tOuvreuse){const n=S.f.aide.ouvreuse||0;S.f.aide.ouvreuse=n+1;return say('narr',n?TX('aide.o2',"Touche l'ouvreuse, ou donne-lui les billets."):TX('aide.o1',"Quelqu'un peut vous placer."))}
  const n=S.f.aide.place||0;S.f.aide.place=n+1;return say('narr',n?TX('aide.p',"Touche les deux sièges vides du dernier rang, au milieu."):TX('aide.v',"Il reste deux sièges libres quelque part."))})};
