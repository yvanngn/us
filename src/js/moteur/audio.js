/* ---------- sons (synthétisés) ---------- */
let AC=null,muted=false; // son toujours ON au lancement
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(AC.state==='suspended')AC.resume();return AC}
/* volumes séparés musique / bruitages, réglés dans le menu et mémorisés */
const VOL={mus:.7,sfx:.8,musOn:true,sfxOn:true};try{Object.assign(VOL,JSON.parse(localStorage.getItem('chatelet_vol')||'{}'))}catch(e){}
const BUS={};function bus(x,k){if(!BUS[k]){BUS[k]=x.createGain();BUS[k].gain.value=VOL[k+'On']?VOL[k]*1.4:0;BUS[k].connect(x.destination)}return BUS[k]}
function reglerVolumes(){if(AC)['mus','sfx'].forEach(k=>bus(AC,k).gain.setTargetAtTime(VOL[k+'On']?VOL[k]*1.4:0,AC.currentTime,.04));try{localStorage.setItem('chatelet_vol',JSON.stringify(VOL))}catch(e){}}
const NBUF={};
function noiseBuf(a,d){const k=Math.round(d*100);if(NBUF[k])return NBUF[k];return NBUF[k]=mkNoise(a,d)}
function mkNoise(a,d){const b=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;return b}
function noise(d,{type='lowpass',f=1000,q=1,vol=.3,at=0,a=.01,f2}={}){const x=ac();if(!x||muted)return;const t0=x.currentTime+at;const s=x.createBufferSource();s.buffer=noiseBuf(x,d);const fl=x.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t0);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t0+d);fl.Q.value=q;const g=x.createGain();g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+a);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);s.connect(fl).connect(g).connect(bus(x,'sfx'));s.start(t0);s.stop(t0+d+.05)}
function tone(f,d,{type='square',vol=.12,at=0,f2,a=.01}={}){const x=ac();if(!x||muted)return;const t0=x.currentTime+at;const o=x.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);const g=x.createGain();g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+a);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g).connect(bus(x,'sfx'));o.start(t0);o.stop(t0+d+.05)}
let waterSrc=null;
function water(on){const x=ac();if(!x)return;if(on){if(muted||waterSrc)return;const s=x.createBufferSource();s.buffer=noiseBuf(x,2);s.loop=true;const fl=x.createBiquadFilter();fl.type='bandpass';fl.frequency.value=420;fl.Q.value=.9;const g=x.createGain();g.gain.value=.035;s.connect(fl).connect(g).connect(bus(x,'sfx'));s.start();waterSrc={s,g}}
  else if(waterSrc){const w=waterSrc;waterSrc=null;w.g.gain.setTargetAtTime(0.0001,x.currentTime,.3);w.s.stop(x.currentTime+1.5)}}
let pluieSrc=null;
function sonPluie(on){const x=ac();if(!x)return;if(on){if(muted||pluieSrc)return;const s=x.createBufferSource();s.buffer=noiseBuf(x,2);s.loop=true;const f=x.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=.35;const g=x.createGain();g.gain.value=.07;s.connect(f).connect(g).connect(bus(x,'sfx'));s.start();pluieSrc={s,g}}
  else if(pluieSrc){const w=pluieSrc;pluieSrc=null;w.g.gain.setTargetAtTime(.0001,x.currentTime,.3);w.s.stop(x.currentTime+1.5)}}
const VOIX={yvan:150,bogdan:115,celine:250,lea:320,ouvreuse:275,mamie:210,barman:125,voisin:165,bb:190,hm:205,vigile:105,narr:0};
const SFX={
 pick:()=>{tone(660,.08,{type:'triangle',vol:.08});tone(990,.14,{type:'triangle',vol:.08,at:.07})},
 door:()=>noise(.3,{f:500,f2:200,vol:.12,a:.08}),
 pas:()=>noise(.07,{f:260,vol:.12}),
 pieces:()=>{for(let i=0;i<5;i++)tone(2100+Math.random()*1500,.09,{type:'triangle',vol:.07,at:i*.07})},
 tissu:()=>noise(.45,{type:'bandpass',f:1400,f2:600,q:.7,vol:.2,a:.08}),
 verser:()=>{for(let i=0;i<9;i++)tone(380+i*45,.08,{type:'sine',vol:.09,at:i*.08,f2:520+i*50})},
 papier:()=>{for(let i=0;i<4;i++)noise(.09,{type:'highpass',f:2400,vol:.12,at:i*.1})},
 sonnerie:()=>{[784,988,1175,784].forEach((f,i)=>tone(f,.6,{type:'sine',vol:.09,at:i*.28}))},
 filet:()=>noise(2.2,{type:'bandpass',f:1500,f2:2600,q:2.5,vol:.07,a:.2}),
 coups:()=>{for(let i=0;i<3;i++){noise(.16,{f:260,vol:.5,at:i*.8});tone(82,.22,{type:'triangle',f2:48,vol:.35,at:i*.8})}},
 bravo:()=>{for(let i=0;i<70;i++)noise(.05,{type:'bandpass',f:900+Math.random()*1500,vol:.05+Math.random()*.09,at:Math.random()*3.4})},
 coup:()=>{noise(.12,{f:420,vol:.4});tone(130,.1,{type:'triangle',f2:60,vol:.25})},
 lancer:()=>noise(.5,{type:'bandpass',f:500,f2:1800,vol:.18,a:.1}),
 plouf:()=>{noise(.6,{f:2200,f2:300,vol:.45});tone(300,.25,{type:'sine',f2:90,vol:.2})},
 pleurs:()=>{for(let i=0;i<5;i++)tone(520,.38,{type:'triangle',f2:330,vol:.1,at:i*.45})},
 trouve:()=>[784,988,1319].forEach((f,i)=>tone(f,.16,{type:'triangle',vol:.12,at:i*.07})),
 rate:()=>{tone(210,.16,{type:'triangle',f2:140,vol:.14})},
 siege:()=>{noise(.35,{f:380,f2:160,vol:.3,a:.03});tone(170,.12,{type:'triangle',f2:90,vol:.12,at:.05})},
 voix:w=>{const f=VOIX[w];if(f)for(let i=0;i<4;i++)tone(f*(1+Math.random()*.25),.06,{type:'triangle',vol:.05,at:i*.085})}
};
document.addEventListener('pointerdown',()=>ac());
function updSnd(){document.getElementById('sndBtn').textContent='Son : '+(muted?'OFF':'ON')}
document.getElementById('sndBtn').onclick=()=>{muted=!muted;if(muted){water(false);sonPluie(false);stopMusic()}else roomMusic();try{localStorage.setItem('chatelet_mute',muted?'1':'0')}catch(e){}updSnd()};updSnd();

