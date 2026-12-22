/* Icônes 24×24 de l'inventaire */
function iconCanvas(id){const c=document.createElement('canvas');c.width=c.height=24;const dst=ctx;ctx=c.getContext('2d');
  if(id==='billets'){rh(5,4,15,9,'#14060a');rh(6,5,13,7,'#c99a45');rh(3,10,18,10,'#14060a');rh(4,11,16,8,'#f3e6c4');rh(4,11,16,1,'#fffaf0');rh(4,18,16,1,'#c8b48a');rh(15,11,1,8,'#b8202c');rh(6,13,7,1,'#8c1c26');rh(6,15,5,1,'#7a6a58');rh(17,13,1,4,'#7a6a58')}
  if(id==='fascicule'){rh(5,3,14,18,'#14060a');rh(6,4,12,16,'#23407c');rh(6,4,1.5,16,'#142850');rh(8,4,10,1,'#4a70b8');rh(17,5,1,15,'#efe8d8');rh(9,7,7,1,'#f2d890');rh(10,9,5,1,'#f2d890');rh(9,12,7,5,'#3a5ca0');rh(11,13,3,3,'#f4e6c0');rh(9,18,7,1,'#c8d4ec')}
  if(id==='pieces')[[9,15],[16,14],[12,8]].forEach(([x,y],i)=>{ovale2(x,y,5,5,'#14060a');ovale2(x,y,4,4,i===2?'#d8dce0':'#e0a838');ovale2(x-.5,y-.5,3,3,i===2?'#f4f6f8':'#f8d868');rh(x-1,y-2,2,4,i===2?'#a8b0b8':'#b87c20')});
  if(id==='boisson'){const k={jus:['#f0962a','#ffc060'],limonade:['#f0e27a','#fffac0'],eau:['#a8d8ec','#e8faff']}[S.f.boisson]||['#a8d8ec','#e8faff'];rh(14,1,2,9,'#d83a44');rh(5,4,14,18,'#14060a');rh(6,5,12,16,'#dfeef2');rh(6,8,12,13,k[0]);rh(7,8,2,12,k[1]);[[12,11],[14,15],[11,17]].forEach(([x,y])=>rh(x,y,1,1,'#fff'));rh(13,3,1.5,8,'#d83a44')}
  ctx=dst;return c}
