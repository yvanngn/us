/* Outils de dessin au demi-pixel (repris de la V2 de Day in the Life) et cache de sprites */
const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x|0,y|0,w,h)};
const rh=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
const d2=v=>Math.round(v*2)/2;
const rnd=n=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)};
function mixe(c,k){const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1)*1.6:v*k)));return '#'+[n>>16,(n>>8)&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')}
function glow(x,y,rad,col){const g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2)}
function bandes2(x,y,w,h,cols){const n=cols.length,bh=h/n;for(let i=0;i<n;i++){const a=y+d2(i*bh),b=y+d2((i+1)*bh);rh(x,a,w,b-a,cols[i]);if(i<n-1)for(let k=x+((i&1)?.5:0);k<x+w;k+=1)rh(k,b-.5,.5,.5,cols[i+1])}}
function ovale2(cx,cy,rx,ry,c){for(let d=-ry;d<=ry;d+=.5){const w=d2(rx*Math.sqrt(Math.max(0,1-d*d/(ry*ry))));rh(cx-w,cy+d,2*w,.5,c)}}
function panneau2(x,y,w,h,b,cl,cs){rh(x,y,w,h,b);rh(x,y,w,.5,cl);rh(x,y,.5,h,cl);rh(x,y+h-.5,w,.5,cs);rh(x+w-.5,y,.5,h,cs)}
/* rectangle arrondi en haut */
function arche2(x,y,w,h,R,c){for(let k=0;k<h;k+=.5){const a=k<R?R-d2(Math.sqrt(R*R-(R-k)*(R-k))):0;rh(x+a,y+k,w-2*a,.5,c)}}
/* segment épais, en petits carrés ; renvoie son extrémité (angle 0 = vers le bas, positif = vers l'avant) */
function seg(x,y,l,a,w,c){const s=Math.sin(a),k=Math.cos(a);for(let i=0;i<=l;i+=.5)rh(d2(x+s*i-w/2),d2(y+k*i),w,1,c);return[x+s*l,y+k*l]}
/* sprite mis en cache avec contour sombre : f dessine autour de (0,0), boîte (-ox,-oy,w,h) */
const SPRITES={};
function sprite(cle,ox,oy,w,h,f,x,y,flip){let c=SPRITES[cle];
  if(!c){const mk=()=>{const k=document.createElement('canvas');k.width=w*2+4;k.height=h*2+4;return k};
    const a=mk(),g=a.getContext('2d'),dst=ctx;g.setTransform(2,0,0,2,ox*2+2,oy*2+2);ctx=g;try{f()}finally{ctx=dst}
    c=mk();const o=c.getContext('2d');[[1,0],[-1,0],[0,1],[0,-1]].forEach(([i,j])=>o.drawImage(a,i,j));o.globalCompositeOperation='source-in';o.fillStyle='#14060a';o.fillRect(0,0,c.width,c.height);o.globalCompositeOperation='source-over';o.drawImage(a,0,0);
    SPRITES[cle]=c}
  x=d2(x);y=d2(y);
  if(flip){ctx.save();ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(c,-ox-1,y-oy-1,w+2,h+2);ctx.restore()}else ctx.drawImage(c,x-ox-1,y-oy-1,w+2,h+2)}
/* décor fixe mis en cache */
const FONDS={};
function fond(cle,f){let c=FONDS[cle];if(!c){c=document.createElement('canvas');c.width=640;c.height=288;const g=c.getContext('2d'),dst=ctx;g.setTransform(2,0,0,2,0,0);ctx=g;try{f()}finally{ctx=dst}FONDS[cle]=c}ctx.drawImage(c,0,0,W,H)}
function ombre(x,y,w){ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(x,y+.5,w,2.5,0,0,7);ctx.fill()}
let _amb=null;
function ambiance(){if(!_amb){_amb=document.createElement('canvas');_amb.width=W;_amb.height=H;const g=_amb.getContext('2d');
  const l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'rgba(255,190,100,.10)');l.addColorStop(.6,'rgba(255,150,80,0)');l.addColorStop(1,'rgba(40,6,30,.25)');g.fillStyle=l;g.fillRect(0,0,W,H);
  const v=g.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,W*.62);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(14,2,6,.6)');g.fillStyle=v;g.fillRect(0,0,W,H)}
  ctx.imageSmoothingEnabled=true;ctx.drawImage(_amb,0,0);ctx.imageSmoothingEnabled=false}
