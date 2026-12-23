/* ---------- inventaire, liste, aide ---------- */
const ITEMEX={programme:()=>TX('item.programme',"Un programme sorti de la poubelle. Il fera l'affaire."),bouteille:()=>TX('item.bouteille',"Une bouteille vide."),pleine:()=>TX('item.pleine',"Surtout, ne pas se tromper de bouteille."),pieces:()=>TX('item.pieces',"Quelques pièces. De quoi payer une boisson."),boisson:()=>TX('item.boisson',"La boisson de Bogdan. Je n'y touche pas."),fascicule:()=>TX('item.fascicule',"Le fascicule du spectacle : Les Misérables."),billets:()=>TX('item.billets',"Nos billets : Théâtre du Châtelet, dernier rang, tout en haut.")};
const VL={ouvrir:'Ouvrir',examiner:'Examiner',prendre:'Prendre',utiliser:'Utiliser',parler:'Parler à'};
function renderInv(){invEl.innerHTML='';for(let i=0;i<6;i++){const d=document.createElement('div');d.className='slot';const id=S.inv[i];
  if(id){d.classList.add('has');d.appendChild(iconCanvas(id));d.title=ITEMS[id];if(pending===id)d.classList.add('sel');d.onclick=()=>clickItem(id);d.oncontextmenu=e=>{e.preventDefault();roueInv(id,e.clientX,e.clientY)};d.onmouseenter=()=>{hover=ITEMS[id];updSentence()};d.onmouseleave=()=>{hover='';updSentence()}}invEl.appendChild(d)}}
function clickItem(id){if(busy||mode!=='play')return;if(pending===id){resetVerb();return}
  if(!verb||verb==='utiliser'){verb='utiliser';pending=id;renderInv();updSentence();return}
  if(verb==='examiner')return run(()=>say('yvan',ITEMEX[id]()));run(()=>say('yvan',no()))}
function renderCheck(){const L=TASKS.filter(([k,,si])=>!si||S.f[si]),n=L.filter(([k])=>S.f[k]).length;$('checkBtn').textContent=`Liste (${n}/${L.length})`;checkEl.innerHTML='<h3>À faire</h3>'+L.map(([k,l])=>`<div class="${S.f[k]?'ok':''}">${S.f[k]?'✓':'○'} ${l}</div>`).join('')}
$('checkBtn').onclick=()=>{if(mode!=='play')return;renderCheck();checkEl.style.display=checkEl.style.display==='block'?'none':'block'};
checkEl.addEventListener('click',e=>{e.stopPropagation();checkEl.style.display='none'});
function check(k){if(!S.f[k]){S.f[k]=true;renderCheck();SFX.pick()}}
function updVerbs(){updSentence()}
function updSentence(){let s=verb&&pending?VL[verb]+' '+ITEMS[pending]+' avec '+(hover||'…'):hover;sentEl.textContent=mode==='play'&&s?s.charAt(0).toUpperCase()+s.slice(1):'\u00a0'}
function resetVerb(){verb=null;pending=null;renderInv();updVerbs()}
const pick=a=>a[Math.random()*a.length|0],no=()=>pick(TX('commun.non',["Je ne peux pas faire ça.","Ça ne mène à rien.","Hmm, non."]));
$('aideBtn').onclick=()=>{if(DESC.on){DESC.indice=true;return}if(busy||mode!=='play')return;run(()=>{if(S.f.soif&&!S.f.tBoisson){const e=S.inv.includes('boisson')?2:S.inv.includes('pieces')?1:0,c='b'+e,n=S.f.aide[c]||0;S.f.aide[c]=n+1;
   return say('narr',[[TX('aide.b0v',"Une boisson, ça se paie. Où sont les sous d'Yvan ?"),TX('aide.b0p',"À vos places, fouille le grand manteau posé devant Yvan.")],[TX('aide.b1v',"Bogdan a soif, et Yvan a de quoi payer."),TX('aide.b1p',"Sors de la salle, traverse le couloir, entre au bar et parle au barman.")],[TX('aide.b2v',"Bogdan attend sa boisson."),TX('aide.b2p',"Retourne à vos places et parle à Bogdan, ou donne-lui la boisson.")]][e][Math.min(n,1)])}
  if(S.f.fin)return SUITE();
  if(S.f.entracte){const e=S.f.tBagarre?2:S.f.vuBagarre?1:0,c='e'+e,n=S.f.aide[c]||0;S.f.aide[c]=n+1;
   return say('narr',[[TX('aide.e0v',"On entend du bruit dehors."),TX('aide.e0p',"Passe par le bar et sors sur le balcon.")],[TX('aide.e1v',"Yvan a gardé quelque chose de très dissuasif."),TX('aide.e1p',"Prends la bouteille pleine et utilise-la sur le fan de How I Met.")],[TX('aide.e2v',"La voie est libre."),TX('aide.e2p',"Retourne dans la salle par la porte rouge du couloir.")]][e][Math.min(n,1)])}
  if(S.f.noir)return say('narr',TX('aide.noir',"La pièce a commencé. Profite du spectacle !"));
  if(S.f.envie&&!S.f.tBogdan){const e=S.inv.includes('bouteille')?3:S.inv.includes('programme')?2:S.f.sansProg?1:0,c='c'+e,n=S.f.aide[c]||0;S.f.aide[c]=n+1;
   return say('narr',[[TX('aide.c0v',"Un spectateur de votre rang a l'air embêté."),TX('aide.c0p',"Parle à l'ami de la dame âgée, assis à côté d'elle.")],[TX('aide.c1v',"Quelqu'un a sûrement jeté un programme."),TX('aide.c1p',"Fouille la poubelle du couloir.")],[TX('aide.c2v',"Ce programme ferait un heureux."),TX('aide.c2p',"Donne le programme froissé à l'ami de la dame âgée.")],[TX('aide.c3v',"Une bouteille vide... Bogdan est pressé."),TX('aide.c3p',"Donne la bouteille vide à Bogdan.")]][e][Math.min(n,1)])}
  if(S.f.tPlace)return say('narr',S.room==='vue'?TX('aide.vue',"Touche le bas de l'écran pour revenir aux places."):TX('aide.places',"Touche les personnages pour leur parler, ou le bas de l'écran pour regarder la scène."));
  if(!S.f.tOuvreuse){const n=S.f.aide.ouvreuse||0;S.f.aide.ouvreuse=n+1;return say('narr',n?TX('aide.o2',"Touche l'ouvreuse, ou donne-lui les billets."):TX('aide.o1',"Quelqu'un peut vous placer."))}
  const n=S.f.aide.place||0;S.f.aide.place=n+1;return say('narr',n?TX('aide.p',"Touche les deux sièges vides du dernier rang, au milieu."):TX('aide.v',"Il reste deux sièges libres quelque part."))})};
