/* Canvas, état du jeu, sauvegarde, tâches */
const cv=document.getElementById('cv');let ctx=cv.getContext('2d');ctx.setTransform(2,0,0,2,0,0);ctx.imageSmoothingEnabled=false;
const W=320,H=144,KEY='chatelet_save_v1',HD=true;
const $=id=>document.getElementById(id);
const stage=$('stage'),speechEl=$('speech'),titleEl=$('title'),fadeEl=$('fade'),sentEl=$('sentence'),invEl=$('inv'),menuEl=$('menu'),menuBox=$('menuBox'),checkEl=$('check');
const TX=(cle,defaut)=>defaut; // même écriture que Day in the Life : une clé par texte
function defF(){return{tOuvreuse:false,tPlace:false,tBoisson:false,manteau:false,soif:false,envie:false,sansProg:false,poubelle:false,programmeDonne:false,tBogdan:false,entracte:false,vuBagarre:false,mouille:false,tBagarre:false,acte2:false,dehors:false,fin:false,noir:false,spectacle:false,fouille:false,sansSous:false,boisson:'',used:{},aide:{}}}
function defState(){return{room:'arrivee',x:262,y:140,inv:['billets'],started:false,f:defF()}}
let S=defState();
function addItem(id){if(!S.inv.includes(id)){S.inv.push(id);SFX.pick()}renderInv()}
function save(){S.x=Math.round(P.x);S.y=Math.round(P.y);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function loadSave(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.started&&ROOMS[d.room])return d}catch(e){}return null}
const ITEMS={billets:'billets',fascicule:'fascicule',pieces:'pièces',boisson:'boisson',programme:'programme froissé',bouteille:'bouteille vide',pleine:'bouteille... pleine'};
const TASKS=[['tOuvreuse','Montrer nos billets à l’ouvreuse'],['tPlace','S’installer à nos places avec Bogdan'],['tBoisson','Rapporter une boisson à Bogdan','soif'],['tBogdan','Aider Bogdan à se soulager sans gêner personne','envie'],['tBagarre','Arrêter la bagarre du balcon','vuBagarre']];
const START={arrivee:[262,140],places:[122,60],vue:[160,140],couloir:[40,132],bar:[34,138],balcon:[262,141],regard:[160,140],marches:[160,140],descente:[160,140],rue:[160,140]};
let mode='menu',busy=false,verb=null,pending=null,hover='',skipFn=null,skipAll=false,nextVerb=null,t=0;
const P={face:-1,x:262,y:140,tx:262,ty:140,walk:false,res:null};
/* Bogdan suit Yvan dans l'allée */
const B={face:-1,x:290,y:140,tx:290,walk:false};
/* l'ouvreuse attend dans l'allée, puis guide jusqu'aux places */
const O={x:216,tx:216,y:139,face:1,walk:false};
let assisDos=false,regard=0,celineTournee=false;
const ROOMS={};
