/* ---------- musique (synthétisée) ---------- */
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function midi(n){const m=n.match(/^([A-G])([#b]?)(-?\d)$/);return 12*(+m[3]+1)+NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)}
function seq(str,start=0){const out=[];let st=start;str.trim().split(/\s+/).forEach(tok=>{if(tok==='|')return;const [n,d]=tok.split(':');const du=+(d||1);if(n!=='-')out.push([st,midi(n),du]);st+=du});return out}
function mf(m){return 440*Math.pow(2,(m-69)/12)}
function inst(kind,m,t0,d,out){const x=AC;const g=x.createGain();g.connect(out);const f=mf(m);
  if(kind==='cordes'||kind==='choeur'){const lp=x.createBiquadFilter();lp.type='lowpass';lp.frequency.value=kind==='choeur'?1100:1900;g.disconnect();g.connect(lp).connect(out);[-5,0,6].forEach(dt=>{const o=x.createOscillator();o.type=kind==='choeur'?'triangle':'sawtooth';o.frequency.value=f;o.detune.value=dt*(kind==='choeur'?2:1.4);const k=x.createGain();k.gain.value=.33;o.connect(k).connect(g);o.start(t0);o.stop(t0+d+.6)});const v=kind==='choeur'?.34:.16;g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+Math.min(.18,d*.4));g.gain.setValueAtTime(v,t0+d*.85);g.gain.linearRampToValueAtTime(.0001,t0+d+.35);return}
  if(kind==='timbale'){const o=x.createOscillator();o.frequency.setValueAtTime(f*1.5,t0);o.frequency.exponentialRampToValueAtTime(f,t0+.08);o.connect(g);g.gain.setValueAtTime(.7,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.7);o.start(t0);o.stop(t0+.8);return}
  const osc=(type,fr,v)=>{const o=x.createOscillator();o.type=type;o.frequency.value=fr;const gg=x.createGain();gg.gain.value=v;o.connect(gg).connect(g);o.start(t0);o.stop(t0+d+1.2)};
  if(kind==='box'){osc('sine',f,1);osc('sine',f*2,.35);osc('sine',f*4,.08);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.5,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+d+1)}
  else if(kind==='ep'){osc('sine',f,1);osc('triangle',f*2,.12);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.35,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.4)}
  else if(kind==='flute'){osc('triangle',f,1);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.3,t0+.08);g.gain.setValueAtTime(.3,t0+d*.8);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.15)}
  else if(kind==='bass'){osc('triangle',f,1);osc('sine',f*2,.2);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.55,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.1)}
  else if(kind==='horn'){const lp=x.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;lp.connect(out);g.disconnect();g.connect(lp);osc('sawtooth',f,1);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.18,t0+.05);g.gain.setValueAtTime(.18,t0+d*.7);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.1)}
  else if(kind==='harp'){const lp=x.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;lp.connect(out);g.disconnect();g.connect(lp);osc('sawtooth',f,.6);osc('square',f*2,.15);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.3,t0+.005);g.gain.exponentialRampToValueAtTime(.0001,t0+Math.min(d,.5)+.25)}
  else if(kind==='brush'){const s=x.createBufferSource();s.buffer=noiseBuf(x,.2);const hp=x.createBiquadFilter();hp.type='highpass';hp.frequency.value=5000;s.connect(hp).connect(g);g.gain.setValueAtTime(.25,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.15);s.start(t0);s.stop(t0+.2)}}
function chordVoice(chords,len,pattern,kind,oct=0){const n=[];chords.forEach((c,ci)=>pattern.forEach(([st,idx,du])=>n.push([ci*len+st,c[idx%c.length]+oct,du])));return{kind,notes:n}}
const TRACKS={ // mélodies originales
 nuit:{spb:.34,len:48,vol:.8,voices:[
  {kind:'box',notes:seq("A4:3 C5:3 E5:4 D5:2 C5:3 B4:3 A4:6 F4:3 A4:3 C5:4 B4:2 G#4:3 B4:3 A4:6")},
  {kind:'ep',notes:seq("A2:3 E3:3 A2:3 E3:3 F2:3 C3:3 A2:3 E3:3 D3:3 A2:3 F2:3 C3:3 E2:3 B2:3 A2:3 E3:3")}]},
 foyer:{spb:.27,len:48,vol:.5,voices:[
  {kind:'flute',notes:seq("G4:2 B4:1 D5:2 E5:1 D5:3 -:3 C5:2 A4:1 F#4:2 A4:1 G4:3 -:3 E4:2 G4:1 C5:2 B4:1 A4:3 -:3 F#4:2 A4:1 D5:2 C5:1 B4:3 G4:3")},
  {kind:'harp',notes:seq("G2:1 D3:1 B3:1 G2:1 D3:1 B3:1 G2:1 D3:1 B3:1 G2:1 D3:1 B3:1 D3:1 A3:1 C4:1 D3:1 A3:1 C4:1 G2:1 D3:1 B3:1 G2:1 D3:1 B3:1 C3:1 G3:1 E4:1 C3:1 G3:1 E4:1 A2:1 E3:1 C4:1 A2:1 E3:1 C4:1 D3:1 A3:1 C4:1 D3:1 A3:1 C4:1 G2:1 D3:1 B3:1 G2:1 D3:1 B3:1")}]}};
TRACKS.bar={spb:.21,len:64,vol:.5,swing:.05,voices:[
  {kind:'ep',notes:seq("E4:3 G4:1 A4:2 B4:2 D5:4 B4:4 C5:3 A4:1 F#4:2 A4:2 G4:8 E4:3 G4:1 B4:2 D5:2 E5:4 C5:4 B4:3 G4:1 A4:2 F#4:2 G4:8")},
  {kind:'bass',notes:seq("E2:4 G2:4 A2:4 B2:4 C3:4 D3:4 G2:4 D2:4 E2:4 B2:4 C3:4 A2:4 D3:4 D2:4 G2:4 G2:4")}]};
/* la pièce : thème original dans l'esprit d'un grand spectacle musical (cordes, chœur, timbales) */
TRACKS.piece={spb:.29,len:128,vol:1,voices:[
  {kind:'cordes',notes:seq("D4:6 E4:2 F4:4 A4:4 G4:6 F4:2 E4:8 F4:6 G4:2 A4:4 C5:4 Bb4:6 A4:2 G4:8 A4:4 D5:4 C5:4 A4:4 Bb4:6 G4:2 F4:8 G4:4 Bb4:4 A4:4 E4:4 F4:4 E4:4 D4:8")},
  {kind:'choeur',notes:seq("-:64 D5:8 F5:8 D5:8 C5:8 Bb4:8 C#5:8 D5:16")},
  {kind:'cordes',notes:seq("D3:8 F3:8 C3:8 A2:8 F3:8 A3:8 G3:8 C3:8 D3:8 F3:8 G3:8 F3:8 E3:8 A2:8 Bb2:4 A2:4 D3:8")},
  {kind:'harp',notes:seq(Array(4).fill("D3:1 A3:1 D4:1 F4:1 A4:1 F4:1 D4:1 A3:1 F3:1 A3:1 C4:1 F4:1 A4:1 F4:1 C4:1 A3:1 C3:1 G3:1 C4:1 E4:1 G4:1 E4:1 C4:1 G3:1 A2:1 E3:1 A3:1 C4:1 E4:1 C4:1 A3:1 E3:1").slice(0,2).join(' '))},
  {kind:'timbale',notes:seq("-:32 D2:2 D2:2 -:4 A2:2 A2:2 -:4 G2:2 G2:2 -:4 C2:2 C2:2 -:4 D2:4 D2:2 D2:2 F2:4 F2:2 F2:2 G2:4 G2:2 G2:2 F2:4 F2:2 F2:2 E2:4 E2:4 A2:2 A2:2 A2:2 A2:2 Bb2:4 A2:4 D2:4 D2:4")}]};
TRACKS.descente={spb:.17,len:64,vol:.6,voices:[
  {kind:'harp',notes:seq("C5:2 E5:1 -:1 G5:2 E5:1 -:1 D5:2 F5:1 -:1 A5:2 F5:2 E5:2 G5:1 -:1 C6:2 G5:2 A5:1 G5:1 F5:1 E5:1 D5:4 E5:2 C5:1 -:1 A4:2 C5:2 F5:2 D5:1 -:1 B4:2 D5:2 G5:2 F5:2 E5:2 D5:2 C5:4 -:4")},
  {kind:'bass',notes:seq("C3:2 G2:2 C3:2 G2:2 D3:2 A2:2 D3:2 A2:2 C3:2 G2:2 E3:2 C3:2 F3:2 D3:2 G2:4 A2:2 E3:2 A2:2 E3:2 D3:2 A2:2 G2:2 D3:2 G2:2 B2:2 C3:2 G2:2 C3:4 -:4")}]};
TRACKS.bagarre={spb:.14,len:32,vol:.6,voices:[
  {kind:'horn',notes:seq("E3:2 E3:1 G3:1 A3:2 G3:2 E3:2 D3:2 E3:4 E3:2 E3:1 G3:1 A3:2 Bb3:2 B3:4 E3:4")},{kind:'bass',notes:seq("E2:2 E2:2 E2:2 E2:2 A2:2 A2:2 G2:2 G2:2 E2:2 E2:2 E2:2 E2:2 C3:2 C3:2 B2:2 B2:2")}]};
TRACKS.pluie={spb:.42,len:64,vol:.9,voices:[
  {kind:'ep',notes:seq("E5:3 D5:1 C5:4 B4:3 A4:1 E4:4 F4:3 A4:1 C5:4 B4:8 E5:3 D5:1 C5:4 A4:3 G4:1 E4:4 D4:3 F4:1 B4:4 A4:8")},
  {kind:'cordes',notes:seq("A3:8 E3:8 F3:8 E3:8 A3:8 C3:8 D3:4 E3:4 A2:8")},{kind:'ep',notes:seq("A2:2 E3:2 A3:2 E3:2 E2:2 B2:2 E3:2 B2:2 F2:2 C3:2 F3:2 C3:2 E2:2 B2:2 E3:2 B2:2 A2:2 E3:2 A3:2 E3:2 C3:2 G3:2 C4:2 G3:2 D3:2 A3:2 E3:2 B3:2 A2:2 E3:2 A3:4")}]};
let MUS={name:null,out:null,timer:null,next:0,loop:0};
function playMusic(name){if(MUS.name===name&&MUS.out)return;stopMusic();if(muted||!name)return;const x=ac();if(!x)return;const tr=TRACKS[name];
  const out=x.createGain();out.gain.value=0;out.gain.linearRampToValueAtTime(.16*tr.vol,x.currentTime+1);out.connect(bus(x,'mus'));
  MUS={name,out,next:x.currentTime+.15,timer:null};const dur=tr.len*tr.spb;
  const sched=()=>{if(MUS.out!==out)return;while(MUS.next<x.currentTime+.6){const base=MUS.next;
     tr.voices.forEach(v=>v.notes.forEach(([st,m,du])=>{let tt=base+st*tr.spb;if(tr.swing&&st%2===1)tt+=tr.swing;inst(v.kind,m,tt,du*tr.spb,out)}));MUS.next+=dur}};
  sched();MUS.timer=setInterval(sched,200)}
function stopMusic(){if(MUS.timer)clearInterval(MUS.timer);if(MUS.out&&AC){const o=MUS.out;o.gain.cancelScheduledValues(AC.currentTime);o.gain.setTargetAtTime(0,AC.currentTime,.25);setTimeout(()=>o.disconnect(),1500)}MUS={name:null,out:null,timer:null}}
function roomMusic(){sonPluie(mode==='play'&&S.room==='rue');if(mode!=='play')return playMusic('nuit');if(S.f.noir){water(false);return S.f.spectacle?playMusic('piece'):stopMusic()}
  water(!['balcon','rue'].includes(S.room));playMusic(S.room==='balcon'&&enEntracte()&&!S.f.tBagarre?'bagarre':{bar:'bar',balcon:'nuit',regard:'nuit',descente:'descente',marches:'descente',rue:'pluie'}[S.room]||'foyer')}
