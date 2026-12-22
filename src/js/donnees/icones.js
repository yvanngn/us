/* Icônes 24×24 de l'inventaire */
function iconCanvas(id){const c=document.createElement('canvas');c.width=c.height=24;const dst=ctx;ctx=c.getContext('2d');
  if(id==='billets'){rh(5,4,15,9,'#14060a');rh(6,5,13,7,'#c99a45');rh(3,10,18,10,'#14060a');rh(4,11,16,8,'#f3e6c4');rh(4,11,16,1,'#fffaf0');rh(4,18,16,1,'#c8b48a');rh(15,11,1,8,'#b8202c');rh(6,13,7,1,'#8c1c26');rh(6,15,5,1,'#7a6a58');rh(17,13,1,4,'#7a6a58')}
  ctx=dst;return c}
