/* ---------- boucle ---------- */
function update(){t++;
  if(P.walk){const dx=P.tx-P.x,dy=P.ty-P.y,d=Math.hypot(dx,dy);if(d<1.2||skipAll){P.x=P.tx;P.y=P.ty;P.walk=false;if(P.res){const f=P.res;P.res=null;f()}}else{P.x+=dx/d*Math.min(d,1.25);P.y+=dy/d*Math.min(d,1.25);if(Math.abs(dx)>.5)P.face=dx>0?1:-1;if(t%20===0)SFX.pas()}}
  if(S.room==='arrivee'){if(!B.but){const e=P.x-B.x;if(Math.abs(e)>34)B.tx=P.x-Math.sign(e)*26}
    const d=B.tx-B.x;B.walk=Math.abs(d)>1;if(B.walk){B.x+=Math.sign(d)*Math.min(Math.abs(d),1.25);B.face=Math.sign(d)}}
  const od=O.tx-O.x;O.walk=Math.abs(od)>1;if(O.walk){O.x+=Math.sign(od)*Math.min(Math.abs(od),1.25);O.face=Math.sign(od)}
  if(speech)placeSpeech()}
function render(){r(0,0,W,H,'#000');
  if(mode==='menu'||mode==='intro'){drawPlace();ambiance();return}
  const R=ROOMS[S.room];if(!R)return;R.draw();
  if(S.room==='arrivee'&&!assisDos){const f=(t/5|0)%MARCHE_N,b=()=>drawProfil('bogdan',B.x,B.y-1,B.walk?f:-1,B.face||1),y=()=>drawProfil('yvan',P.x,P.y,P.walk?f:-1,P.face||1);if(O.x>-20)drawProfil('ouvreuse',O.x,O.y,O.walk?f:-1,O.face);b();y()}
  ambiance()}
