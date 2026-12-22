/* Carton d'ouverture : la place du Châtelet la nuit, avec la colonne et les guirlandes */
const GUIRL=[];(()=>{const p=[[-6,112],[44,104],[92,108],[138,100],[184,101],[232,99],[270,110],[326,118]];for(let i=0;i<p.length-1;i++)for(let k=0;k<1;k+=.09){const [a,b]=p[i],[c,d]=p[i+1];GUIRL.push([a+(c-a)*k,b+(d-b)*k+Math.sin(k*Math.PI)*6])}})();
function arbre2(x,y,h,s){const br=(x,y,l,a,w,n)=>{const e=seg(x,y,l,Math.PI-a,w,n>2?'#4a3a28':'#2e241a');if(n)for(let i=0;i<2;i++)br(e[0],e[1],l*.72,a+(i?1:-1)*(.3+rnd(s+n*7+i+l)*.35),Math.max(.5,w*.62),n-1)};br(x,y,h,0,2.5,5)}
function peindrePlace(){bandes2(0,0,W,84,['#07070f','#0c0c18','#121220','#1a1824','#241e28','#30262a']);for(let i=0;i<40;i++)rh(d2(rnd(i)*W),d2(rnd(i+9)*40),.5,.5,'#6a6a80');
  for(let i=0;i<14;i++){const x=i*24-4,h=16+rnd(i)*12;rh(x,78-h,23,h+14,'#14121a');rh(x,78-h,23,.5,'#2e2a34');for(let k=0;k<7;k++)if(rnd(i*9+k)>.5)rh(x+3+(k%4)*5,82-h+(k>3?6:0),1.5,2.5,'#f0c870')}
  // théâtre d'en face
  arche2(124,36,72,14,12,'#4c4840');rh(157,32,6,4,'#5c564a');rh(158,33,4,2,'#ffe49a');bandes2(122,46,76,12,['#a89468','#9a8658']);for(let i=0;i<7;i++)ovale2(130+i*10,52,2,2,'#2c241c');
  bandes2(104,58,112,42,['#d8bc7c','#ccae6c','#bc9c5c','#a4844a']);rh(102,57,116,1.5,'#efd898');rh(102,70,116,1,'#efd898');rh(104,72,112,.5,'#7a6034');
  for(let i=0;i<10;i++)rh(125+i*7+(i>>1)*.8,61,5,7,'#fff4c8');for(let i=0;i<5;i++){arche2(125+i*15,75,11,18,5.5,'#efd898');arche2(126+i*15,76,9,17,4.5,'#3a3440');rh(130+i*15,77,.5,16,'#8a7a5a')}
  [110,206].forEach(x=>{panneau2(x,77,6,13,'#4a4038','#efd898','#6a5430');ovale2(x+3,64,3,3,'#a88c54')});
  rh(98,95,124,5,'#d88a28');for(let i=0;i<30;i++)rh(100+i*4,96,2,3,i%3?'#ffd070':'#a8341c');
  // tour Saint-Jacques
  bandes2(0,24,17,76,['#4c463c','#5a5244','#665c4a','#554c3e']);[0,5,10,15].forEach(x=>{rh(x,20,2,80,'#7a6e58');rh(x,16,1.5,5,'#8a7c62')});[34,56,78].forEach(y=>rh(0,y,18,1.5,'#9a8c6e'));[38,60].forEach(y=>{arche2(2.5,y,2.5,14,1,'#1c1a20');arche2(7.5,y,2.5,14,1,'#1c1a20');arche2(12.5,y,2.5,14,1,'#1c1a20')});ovale2(15,14,1.5,3,'#8a7c62');rh(17,24,1,76,'#2a2620');
  // sol et bassin
  bandes2(0,100,W,44,['#2a2420','#3a322a','#463c30','#3e342a','#2e2620','#1c1614']);for(let i=0;i<120;i++)rh(d2(rnd(i)*W),d2(101+rnd(i+60)*42),3,.5,'rgba(255,220,150,.07)');
  ovale2(160,124,54,11,'#6a5a44');ovale2(160,123,52,10,'#a08a64');ovale2(160,123,48,8.5,'#2a2c34');ovale2(160,121,26,6,'#8a7654');ovale2(160,120,23,5,'#b8a274');
  // colonne et Victoire dorée
  panneau2(150,98,20,22,'#a08a62','#dcc894','#5a4a32');panneau2(147,95,26,4,'#b8a274','#efdcaa','#6a583a');bandes2(155,40,10,56,['#c4ae80','#a89268','#94805a']);rh(155,40,2,56,'#dcc898');rh(162,40,3,56,'#6e5c40');for(let y=46;y<94;y+=8){rh(154,y,12,1.5,'#8a7650');rh(154,y,12,.5,'#e8d6a4')}panneau2(153,36,14,4,'#c4ae80','#f4e4b4','#6a583a');
  rh(158,25,4,11,'#e8b43a');rh(158,25,1,11,'#fff0a0');ovale2(160,23,1.8,2,'#f4cc5a');seg(158,27,8,Math.PI+.9,1.5,'#e8b43a');seg(162,27,8,Math.PI-.9,1.5,'#d09a2c');seg(158,28,6,-.9,1.5,'#d09a2c');
  // bus
  rh(22,88,38,12,'#d8dcd4');rh(22,88,38,2,'#58b090');rh(24,91,34,5,'#1a2430');for(let i=0;i<5;i++)rh(25+i*7,91.5,5,4,'#7ab0d8');ovale2(30,100,2.5,2.5,'#101014');ovale2(52,100,2.5,2.5,'#101014');rh(59,95,1.5,2,'#fff6c0');
  [[20,140,14,3],[72,128,12,8],[104,136,13,5],[222,136,13,12],[256,128,12,4],[300,140,14,9]].forEach(a=>arbre2(...a));
  [[54,132],[282,132]].forEach(([x,y])=>{rh(x-.5,y-34,1.5,34,'#181410');rh(x-5,y-34,11,1,'#181410');[-5,0,5].forEach(d=>{rh(x+d-1,y-40,3,5,'#fff0b0');rh(x+d-1.5,y-41,4,1,'#181410')})})}
function drawPlace(){fond('place',peindrePlace);ctx.globalCompositeOperation='lighter';[[54,95],[282,95]].forEach(([x,y])=>glow(x,y,26,'rgba(255,200,100,.35)'));glow(160,76,80,'rgba(255,190,90,.10)');
  GUIRL.forEach(([x,y],i)=>{const a=.35+.3*Math.sin(t/16+i*1.7);glow(x,y,4,'rgba(255,236,180,'+a+')')});ctx.globalCompositeOperation='source-over';GUIRL.forEach(([x,y])=>rh(d2(x),d2(y),1,1,'#fffbe0'))}
