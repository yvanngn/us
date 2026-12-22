/* ---------- ouverture ---------- */
async function intro(){mode='intro';busy=true;playMusic('nuit');updSentence();fadeEl.style.opacity=0;
  await waitSkip(700);titleEl.innerHTML='<span class="t">Une soirée au Châtelet</span>';titleEl.style.opacity=1;await waitSkip(4200);titleEl.style.opacity=0;await waitSkip(900);
  fadeEl.style.opacity=1;await wait(400);skipAll=false;mode='play';S.started=true;S.room='arrivee';noirK=rideauK=cacheK=0;O.x=O.tx=216;O.face=1;P.x=P.tx=338;P.y=P.ty=140;B.x=B.tx=364;B.but=false;P.walk=false;assisDos=false;roomMusic();renderCheck();await fade(false);
  await run(async()=>{await walkTo(262,140);await say('bogdan',TX('intro.1',"Tu sais où on est assis ?"));await say('yvan',TX('intro.2',"Au dernier rang. On va demander à l'ouvreuse."));await tuto()})}
const TUTO=[['Toucher ou cliquer','Yvan fait l’action évidente : marcher, regarder, parler, s’asseoir.'],['Appui long ou clic droit','La roue des actions s’ouvre : ouvrir, examiner, prendre, utiliser, parler.'],['Inventaire','Touche un objet pour le prendre en main, puis touche ce avec quoi l’utiliser.']];
function tuto(){if(window.SANS_TUTO)return Promise.resolve();return new Promise(res=>{let i=0;const d=$('tuto'),show=()=>{d.innerHTML='<div class="tbox"><p class="tt">'+TUTO[i][0]+'</p><p>'+TUTO[i][1]+'</p><p class="tp">'+(i+1)+'/'+TUTO.length+' · '+(i<TUTO.length-1?'Continuer':'C’est parti !')+'</p></div>'};
  d.style.display='flex';show();d.onpointerdown=e=>e.stopPropagation();d.onclick=e=>{e.stopPropagation();if(++i<TUTO.length)return show();d.style.display='none';d.onclick=null;res()}})}
