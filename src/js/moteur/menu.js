/* ---------- menu ---------- */
function mergeState(d){const s=Object.assign(defState(),d);s.f=Object.assign(defF(),d.f||{});if(s.f.tPlace&&!s.f.tOuvreuse){s.f.tOuvreuse=true;if(!s.inv.includes('fascicule'))s.inv.push('fascicule')}if(s.f.tPlace)s.f.manteau=s.f.soif=true;if(s.f.tBoisson)s.f.envie=true;if(s.f.tBogdan&&!s.f.entracte)s.f.noir=s.f.spectacle=true;return s}
function openMenu(){const jeu=mode==='play',sv=loadSave();
  menuBox.innerHTML=`<h1>Une soirée au Châtelet</h1><div class="btns">${jeu?'<button id="mRes">Reprendre</button><button id="mTuto">Comment jouer</button>':''}${!jeu&&sv?'<button id="mCont">Continuer la partie</button>':''}<button id="mNew">Nouvelle partie</button></div><p class="note">Version __VERSION__. La partie est sauvegardée dans ce navigateur.</p>`;
  menuEl.style.display='flex';if($('mRes'))$('mRes').onclick=closeMenu;if($('mTuto'))$('mTuto').onclick=()=>{closeMenu();tuto()};
  if($('mCont'))$('mCont').onclick=()=>{S=mergeState(sv);reprendre()};
  $('mNew').onclick=()=>{S=defState();renderInv();closeMenu();intro()}}
function reprendre(){const [x,y]=START[S.room];P.x=P.tx=x;P.y=P.ty=y;P.walk=false;B.x=B.tx=x+28;B.but=false;O.x=O.tx=S.f.tOuvreuse?-40:216;O.face=1;assisDos=false;mode='play';closeMenu();renderInv();renderCheck();updSentence();HM.x=172;HM.parti=false;jet=null;pleurs=0;marcheT=0;celineRegard=0;if(S.f.mouille&&!S.f.tBagarre)S.f.tBagarre=true;roomMusic();save();if(S.f.acte2&&!S.f.fin){S.room='vue';S.f.noir=S.f.spectacle=true;run(laFin)}else if(S.f.spectacle&&!S.f.entracte)run(leSpectacle)}
function closeMenu(){menuEl.style.display='none'}
$('menuBtn').onclick=()=>{if(mode==='intro'||busy)return;openMenu()};
document.body.classList.add('hd');renderInv();renderCheck();updVerbs();openMenu();
let _der=0;(function loop(ts){requestAnimationFrame(loop);if(ts-_der<15)return;_der=ts;try{update();render()}catch(e){if(!window._err){window._err=e;console.error(e)}}})(0);
