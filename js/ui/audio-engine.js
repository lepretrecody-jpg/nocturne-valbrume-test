/* NOCTURNE · La minute absente — Moteur audio procédural chaleureux : Pluie douce & Piano feutré (1.0.0) */
// Acoustic cues are keyed by stable location IDs. No positions or results are read.
const locations12={
 'noir-ormes':[0,'verrière des Ormes',.62,'bois',220,'verre'],
 'noir-cercle':[10,'pendules',.52,'horloge',196,'bois'],
 'noir-bal':[2,'galerie de minuit',.56,'velours',293.66,'piano'],
 'rives-casier':[0,'consigne',.60,'bois',220,'papier'],
 'rives-givre':[8,'serre',.54,'verre',329.63,'eau'],
 'rives-poids':[4,'treuil',.56,'bois',196,'papier'],
 'rives-lanterne':[11,'phare',.58,'eau',246.94,'eau'],
 'rives-reflets':[9,'atelier',.54,'verre',329.63,'piano'],
 'rives-ecluse':[10,'sas',.60,'eau',196,'eau'],
 bureau:[-1,'pluie sur vitre',.68,'horloge',220,'bois'],
 'atelier-pluie-001':[0,'verrière humide',.64,'eau',261.63,'bois'],
 'valbrume-002':[1,'quai couvert',.56,'papier',220,'bois'],
 'valbrume-003':[2,'nef',.54,'velours',246.94,'piano'],
 'valbrume-004':[3,'imprimerie',.52,'papier',196,'bois'],
 'valbrume-005':[4,'archives',.56,'feuillets',261.63,'bois'],
 'valbrume-006':[5,'embruns',.58,'eau',220,'eau'],
 'valbrume-007':[6,'moteur du bac',.54,'eau',196,'bois'],
 'valbrume-008':[7,'rideau',.56,'velours',246.94,'piano'],
 'valbrume-009':[8,'four',.52,'verre',293.66,'bois'],
 'valbrume-010':[9,'café',.58,'piano',293.66,'verre'],
 'valbrume-011':[10,'ponton',.56,'eau',220,'bois'],
 'valbrume-012':[11,'vent du phare',.58,'eau',246.94,'bois'],
 'douane-001':[12,'hangar',.54,'papier',220,'bois'],
 'libre-01':[0,'pluie sur fournil',.58,'eau',293.66,'verre'],
 'libre-02':[1,'gare lointaine',.54,'papier',246.94,'bois'],
 'libre-03':[7,'scène ouverte',.56,'velours',220,'piano'],
 'libre-04':[5,'marais',.58,'eau',220,'eau'],
 'libre-05':[3,'reliure',.54,'papier',246.94,'bois'],
 'libre-06':[2,'orangerie',.56,'eau',293.66,'verre'],
 'libre-07':[4,'entrepôt',.54,'bois',196,'papier'],
 'marees-01':[6,'brume',.56,'eau',220,'eau'],
 'marees-02':[8,'bains',.58,'eau',293.66,'verre'],
 'marees-03':[11,'lanterne',.56,'eau',246.94,'bois'],
 'pli-comptoir':[1,'guichet',.54,'papier',220,'bois'],
 'pli-verriere':[8,'halle',.56,'eau',293.66,'verre'],
 'pli-cabine':[6,'cabine',.56,'bois',196,'eau'],
 'pli-casiers':[9,'criée',.54,'eau',220,'bois'],
 'pli-voiles':[3,'voilerie',.52,'velours',220,'eau'],
 'pli-cafe':[7,'salle du môle',.54,'piano',293.66,'verre'],
 'pli-poste':[10,'annexe postale',.54,'papier',220,'bois'],
 'hauts-depart':[3,'gare haute',.54,'bois',246.94,'papier'],
 'hauts-jardin':[0,'toit vitré',.60,'eau',293.66,'verre'],
 'hauts-negatif':[4,'ventilation',.54,'papier',261.63,'verre'],
 'hauts-loge':[2,'plateau vide',.54,'velours',220,'piano'],
 'hauts-etoile':[1,'coupole',.58,'piano',246.94,'bois'],
 'tram-halles':[1,'étals',.52,'velours',220,'bois'],
 'tram-kiosque':[3,'rue',.52,'feuillets',261.63,'papier'],
 'tram-bains':[8,'faïence',.54,'eau',293.66,'verre'],
 'tram-miroirs':[6,'vitrines',.50,'verre',329.63,'velours'],
 'tram-cadrans':[4,'laiton',.52,'horloge',246.94,'bois'],
 'tram-cinema':[2,'velours',.52,'velours',220,'piano'],
 'tram-depot':[0,'verrière',.56,'bois',246.94,'eau'],
 'valbrume-013':[2,'beffroi',.55,'horloge',293.66,'bois'],
 'valbrume-014':[4,'chantier naval',.56,'eau',246.94,'bois'],
 'valbrume-015':[11,'phare de la Passe',.60,'eau',196,'piano']
};
const room12=k=>locations12[k<0?'bureau':CAT[k]?.id]||locations12.bureau;

// Progressions nocturnes douces (piano feutré · Ré mineur / Fa majeur / Sol mineur)
const NOCTURNE_CHORDS=[
 {notes:[146.83,220.00,261.63,329.63],mel:[440.00,392.00,329.63]},
 {notes:[116.54,174.61,220.00,293.66],mel:[349.23,329.63,293.66]},
 {notes:[196.00,233.08,293.66,349.23],mel:[440.00,392.00,293.66]},
 {notes:[110.00,164.81,220.00,261.63],mel:[329.63,293.66,261.63]},
 {notes:[174.61,220.00,261.63,329.63],mel:[392.00,440.00,329.63]},
 {notes:[130.81,196.00,246.94,329.63],mel:[392.00,329.63,293.66]}
];
let chordCursor156=0;

// Valbrume • all signals generated locally. A soundScene owns every voice and timer.
let unlocked12=false;
function unlock12(){unlocked12=true;if(S.prefs.sound)sound()}
function initAudioUnlock(){
 if(typeof document==="undefined")return;
 for(const evt of ["pointerdown","touchend","keydown","click"])document.addEventListener(evt,unlock12,{once:true,capture:true,passive:true});
}
let ac,bg,music,fx,storyBus,master,masterLP,masterOut,reverbNode,bgFilter,musicFilter,fxFilter,storyFilter,soundScene=null,serial=0,audioSleep=false;
const acBank=new Map(),voices=new Set(),pendingAudio=new Set();
const meter={started:0,peak:0,errors:0,shots:{},stale:0,loops:0,motifs:0};

function later(ms,fn){
 const s=soundScene;if(!s)return;
 const id=setTimeout(()=>{pendingAudio.delete(id);if(soundScene!==s||document.hidden||audioSleep||!S.prefs.sound)return;try{fn()}catch{meter.errors++}},ms);
 pendingAudio.add(id)
}
function release(v,instant=false){
 const t=ac.currentTime;
 const level=Number.isFinite(v.env.gain.value)?v.env.gain.value:0;
 const fadeDur=instant?.025:.32;
 v.env.gain.cancelScheduledValues(t);
 v.env.gain.setValueAtTime(Math.max(0.0001,level),t);
 v.env.gain.linearRampToValueAtTime(0.0001,t+fadeDur);
 v.env.gain.setTargetAtTime(0,t+fadeDur,.012);
 try{v.node.stop(t+fadeDur+.06)}catch{}
 voices.delete(v)
}
function exitSound(instant=false){
 for(const id of pendingAudio)clearTimeout(id);
 pendingAudio.clear();
 for(const v of voices){
  try{release(v,instant||v.bus!==bg||!v.node.loop)}catch{voices.delete(v);meter.errors++}
 }
 soundScene=null
}
function voice(node,bus,level,d,delay=0,attack=.024){
 const t=ac.currentTime+delay,env=ac.createGain(),v={node,env,bus};
 const safeLevel=Math.max(0.0001,level);
 env.gain.value=0;
 env.gain.setValueAtTime(0.0001,t);
 env.gain.linearRampToValueAtTime(safeLevel,t+Math.max(.004,attack));
 if(d&&node.frequency){
  env.gain.exponentialRampToValueAtTime(0.00008,t+Math.max(attack+.02,d));
 }
 node.connect(env);env.connect(bus);
 const cap=bus===fx?4:bus===music?16:bus===storyBus?12:10;
 const group=[...voices].filter(x=>x.bus===bus);
 if(group.length>=cap)release(group[0]);
 node.onended=()=>{voices.delete(v);try{node.disconnect();env.disconnect()}catch{}};
 node.start(t);if(d)node.stop(t+d+.04);
 voices.add(v);meter.started++;meter.peak=Math.max(meter.peak,voices.size)
}

function buildReverbIR(){
 const key='reverbIR156';if(acBank.has(key))return acBank.get(key);
 const hz=ac.sampleRate||24000,dur=2.4,len=Math.floor(hz*dur),pre=Math.floor(hz*.018);
 const buf=ac.createBuffer(2,len,hz);
 for(let ch=0;ch<2;ch++){
  const d=buf.getChannelData(ch);
  let lp=0,lp2=0;
  for(let i=pre;i<len;i++){
   const u=(i-pre)/(len-pre);
   const x=Math.random()*2-1;
   lp+=.18*(x-lp);
   lp2+=.08*(lp-lp2);
   const env=Math.pow(1-u,2.75)*Math.min(1,(i-pre)/(hz*.035));
   d[i]=(lp*.55+lp2*.45)*env*.52;
  }
 }
 acBank.set(key,buf);return buf
}

// Note de piano feutré (fondamentale douce + léger désaccord chaleureux + 2e harmonique rapide)
function feltNote(freq,delay,dur,vel,bus=music){
 if(!soundScene||!S.prefs.sound||document.hidden||audioSleep)return;
 if(!ac||!bus||!freq||freq<45)return;
 try{
  const f=Math.min(1180,Math.max(65,freq));
  const atk=Math.min(.048,Math.max(.022,dur*.025));
  const v=Math.min(.11,Math.max(.004,vel));
  const o1=ac.createOscillator();o1.type='sine';o1.frequency.value=f;
  voice(o1,bus,v,dur,delay,atk);
  const o2=ac.createOscillator();o2.type='sine';o2.frequency.value=f*1.0016;
  voice(o2,bus,v*.36,dur*.88,delay,atk*1.3);
  if(f<620){
   const o3=ac.createOscillator();o3.type='sine';o3.frequency.value=f*2;
   voice(o3,bus,v*.13,Math.min(dur*.42,1.1),delay,atk*.85);
  }
 }catch{meter.errors++}
}

function playNocturnePhrase(softMode=false){
 if(!soundScene||!S.prefs.sound||!S.prefs.music||document.hidden||audioSleep)return;
 const chord=NOCTURNE_CHORDS[chordCursor156%NOCTURNE_CHORDS.length];
 chordCursor156++;
 const scale=softMode?.68:1;
 const baseVel=.042*scale;
 chord.notes.forEach((f,i)=>{
  const roll=i*(.19+Math.random()*.07);
  const v=baseVel*(i===0?1.08:1-i*.08);
  feltNote(f,roll,4.2-i*.25,v,music);
 });
 if(Math.random()<(softMode?.55:.82)){
  const mFreq=chord.mel[Math.floor(Math.random()*chord.mel.length)];
  feltNote(mFreq,1.35+Math.random()*.45,3.4,baseVel*.85,music);
 }
}

function foley12(kind,h){
 if(!soundScene||!S.prefs.rain||document.hidden||audioSleep)return;
 const dust=(color,delay,level,rate)=>{
  try{
   const src=ac.createBufferSource();src.buffer=grain(color,Math.floor(Math.random()*4));
   src.playbackRate.value=rate;
   voice(src,bg,level,src.buffer.duration/rate,delay,.035);
  }catch{meter.errors++}
 };
 switch(kind){
 case 'horloge':
  dust('wood',0,.055,.78);
  dust('wood',.78,.042,.72);
  break;
 case 'eau':case 'bassin':case 'gouttière':case 'verre':case 'faïence':case 'vitre':case 'tasse':case 'lentille':case 'plaque': {
  const f=Math.min(440,Math.max(220,(h||293.66)*(.98+.04*Math.random())));
  feltNote(f,0,1.45,.018,bg);
  break;
 }
 case 'papier':case 'pli':case 'affiche':case 'feuillets':case 'velours':case 'toile':case 'cuir':case 'roseaux':case 'soufflet':case 'ressac':
  dust('paper',0,.058,.68+Math.random()*.12);
  break;
 case 'piano': {
  const f=Math.min(440,Math.max(196,h||293.66));
  feltNote(f,0,2.8,.024,music);
  break;
 }
 default:
  dust('wood',0,.048,.66+Math.random()*.1);
 }
}

function landscape12(k){
 const [,base,level,sign,h,rare]=room12(k);
 const scene=soundScene;
 later(18,()=>{
  const loop=ac.createBufferSource();loop.buffer=bed(room12(k)[0]);loop.loop=true;
  loop.playbackRate.value=.992+Math.random()*.016;
  voice(loop,bg,level,0,0,.65);meter.loops++
 });
 if(!home&&S.phase==='end')return;
 function event(){
  if(scene!==soundScene){meter.stale++;return}
  foley12(Math.random()<.6?sign:rare,h);
  later(22000+Math.random()*20000,event)
 }
 later(4200+Math.random()*2400,()=>foley12(sign,h));
 later(20000+Math.random()*16000,event)
}

function bed(k){
 // Stereo Paul Kellet pink + brown cozy rain / room bed with soft windowpane drops & 1.2s cosine crossfade.
 const key='room156_'+k;if(acBank.has(key))return acBank.get(key);
 const hz=24000,fade=Math.floor(hz*1.2),L=hz*12+fade;
 const b=ac.createBuffer(2,L-fade,hz);
 // [pinkAir, brownBass, softDrops] — doux, feutré, sans sifflement ni statique
 const profiles=[
  [.38,.44,28], // -1 bureau (pluie douce derrière la vitre)
  [.34,.40,24], //  0 verrière / atelier
  [.24,.36,10], //  1 quai couvert / gare
  [.20,.34, 6], //  2 galerie / nef / velours
  [.22,.32, 4], //  3 imprimerie / reliure
  [.20,.34, 6], //  4 archives / entrepôt
  [.32,.48,14], //  5 embruns / marais
  [.28,.50,12], //  6 brume / cabine / bac
  [.20,.34, 6], //  7 théâtre / café
  [.26,.34,14], //  8 serre / bains
  [.22,.34, 8], //  9 café / atelier
  [.30,.46,16], // 10 ponton / écluse
  [.34,.50,18], // 11 phare / lanterne
  [.24,.38,10]  // 12 douane
 ];
 const [air,bass,drops]=profiles[k+1]||profiles[0];
 const chData=[new Float32Array(L),new Float32Array(L)];
 for(let c=0;c<2;c++){
  const a=chData[c];
  let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,brown=0;
  const phaseShift=c*1.7+k*.4;
  for(let i=0;i<L;i++){
   const t=i/hz,w=Math.random()*2-1;
   b0=.99886*b0+w*.0555179;
   b1=.99332*b1+w*.0750759;
   b2=.96900*b2+w*.1538520;
   b3=.86650*b3+w*.3104856;
   b4=.55000*b4+w*.5329522;
   b5=-.7616*b5-w*.0168980;
   const pink=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.042;
   b6=w*.115926;
   brown+=.018*(w-brown);
   const swell=.88+.08*Math.sin(.523599*t+phaseShift)+.04*Math.cos(1.047198*t+c);
   const env=Math.min(1,i/1200,(L-i)/1200);
   a[i]=(pink*air+brown*bass*1.45)*swell*env;
  }
 }
 // Gouttes douces et feutrées sur les carreaux (bruit filtré doux + petit thud boisé, sans pic métallique)
 for(let n=0;n<drops;n++){
  const start=Math.floor(Math.random()*(L-2200));
  const pan=Math.random();
  const gainL=.45+(1-pan)*.55,gainR=.45+pan*.55;
  const f=175+Math.random()*145;
  const v=(.013+Math.random()*.011);
  let lp=0;
  for(let i=0;i<900;i++){
   lp+=.14*((Math.random()*2-1)-lp);
   const env=Math.exp(-i/210)*Math.min(1,i/26);
   const tap=v*(lp*.78+Math.sin(i*f*6.283185/hz)*.22)*env;
   chData[0][start+i]+=tap*gainL;
   chData[1][start+i]+=tap*gainR;
  }
 }
 for(let c=0;c<2;c++){
  const a=chData[c],dest=b.getChannelData(c);
  dest.set(a.subarray(fade));
  for(let j=0;j<fade;j++){
   const theta=j*Math.PI/(2*fade);
   dest[dest.length-fade+j]=a[L-fade+j]*Math.cos(theta)+a[j]*Math.sin(theta);
  }
 }
 acBank.set(key,b);return b
}

function sound(){
 try{
  const p=S.prefs;
  if(!p.sound||document.hidden||audioSleep){
   if(ac&&bg&&music&&fx&&storyBus){
    const now=ac.currentTime;
    for(const b of [bg,music,fx,storyBus]){b.gain.cancelScheduledValues(now);b.gain.setTargetAtTime(0,now,.022)}
   }
   exitSound(true);
   if(ac&&ac.state!=='suspended'){
    const ctxRef=ac;
    setTimeout(()=>{if((!S.prefs.sound||document.hidden||audioSleep)&&ctxRef.state!=='suspended')ctxRef.suspend().catch(()=>{})},90)
   }
   return
  }
  if(!unlocked12)return;
  if(!ac){
   ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
   ac.addEventListener('statechange',()=>{if(ac.state==='interrupted'&&!document.hidden&&!audioSleep&&S.prefs.sound)ac.resume().catch(()=>{})});

   masterLP=ac.createBiquadFilter();masterLP.type='lowpass';masterLP.frequency.value=3800;masterLP.Q.value=.55;
   master=ac.createDynamicsCompressor();master.threshold.value=-18;master.knee.value=20;master.ratio.value=3;master.attack.value=.02;master.release.value=.28;
   masterOut=ac.createGain();masterOut.gain.value=.88;
   masterLP.connect(master);master.connect(masterOut);masterOut.connect(ac.destination);

   reverbNode=ac.createConvolver();reverbNode.buffer=buildReverbIR();
   const revLP=ac.createBiquadFilter();revLP.type='lowpass';revLP.frequency.value=2100;revLP.Q.value=.5;
   const revRet=ac.createGain();revRet.gain.value=.44;
   reverbNode.connect(revLP);revLP.connect(revRet);revRet.connect(masterLP);

   bg=ac.createGain();bg.gain.value=0;
   bgFilter=ac.createBiquadFilter();bgFilter.type='lowpass';bgFilter.frequency.value=1150;bgFilter.Q.value=.5;
   bg.connect(bgFilter);bgFilter.connect(masterLP);

   music=ac.createGain();music.gain.value=0;
   musicFilter=ac.createBiquadFilter();musicFilter.type='lowpass';musicFilter.frequency.value=2400;musicFilter.Q.value=.55;
   const musicSend=ac.createGain();musicSend.gain.value=.58;
   music.connect(musicFilter);musicFilter.connect(masterLP);musicFilter.connect(musicSend);musicSend.connect(reverbNode);

   storyBus=ac.createGain();storyBus.gain.value=0;
   storyFilter=ac.createBiquadFilter();storyFilter.type='lowpass';storyFilter.frequency.value=2600;storyFilter.Q.value=.55;
   const storySend=ac.createGain();storySend.gain.value=.46;
   storyBus.connect(storyFilter);storyFilter.connect(masterLP);storyFilter.connect(storySend);storySend.connect(reverbNode);

   fx=ac.createGain();fx.gain.value=0;
   fxFilter=ac.createBiquadFilter();fxFilter.type='lowpass';fxFilter.frequency.value=2800;fxFilter.Q.value=.5;
   fx.connect(fxFilter);fxFilter.connect(masterLP);
  }
  if(ac.state!=='running')ac.resume().catch(()=>{});
  const t=ac.currentTime,k=home?-1:idx,key=[owner,lease,k,home?'office':S.phase,home?'':S.run].join('/');
  const mix=p.rain+'/'+p.music+'/'+p.fx;
  if(soundScene?.key===key&&soundScene.mix===mix)return;
  const targets=[
   [bg,(p.rain/100)*.46],
   [music,(p.music/100)*1.15],
   [fx,(p.fx/100)*.52],
   [storyBus,(p.fx/100)*.58]
  ];
  for(const [bus,v] of targets){bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(v,t,.075)}
  if(soundScene?.key===key){soundScene.mix=mix;return}
  exitSound();soundScene={key,mix,id:++serial,k};
  landscape12(k);
  const scene=soundScene;
  function air(){
   if(scene!==soundScene)return;
   const inPlay=!home&&S.phase==='play';
   if(home||S.phase==='intro'||inPlay)playNocturnePhrase(inPlay);
   later((inPlay?13500:8200)+Math.random()*(inPlay?9000:5200),air);
  }
  later(home||S.phase==='intro'?2400:7200,air);
 }catch{meter.errors++;exitSound(true)}
}

function chimeSound14(){
 if(!S?.prefs?.sound||document.hidden||audioSleep)return;
 try{
  if(!ac||!soundScene)sound();
  if(!ac||!soundScene)return;
  feltNote(293.66,.02,2.1,.045,music);
  feltNote(440.00,.14,2.4,.038,music);
  feltNote(659.25,.28,2.6,.028,music);
 }catch{meter.errors++}
}

function note(h,delay,d,v,type='sine',pitch=h,bus=storyBus){
 if(!soundScene||!S.prefs.sound||document.hidden||audioSleep)return;
 try{
  const safeF=Math.min(1100,Math.max(70,h));
  const safeEnd=Math.min(1100,Math.max(70,pitch));
  const safeV=Math.min(.09,Math.max(.004,v*.65));
  if(Math.abs(safeF-safeEnd)<1){
   feltNote(safeF,delay,Math.max(.35,d),safeV,bus);
   return;
  }
  const o=ac.createOscillator();
  o.type=type==='sawtooth'||type==='square'?'sine':type;
  o.frequency.value=safeF;
  o.frequency.setValueAtTime(safeF,ac.currentTime+delay);
  o.frequency.exponentialRampToValueAtTime(safeEnd,ac.currentTime+delay+Math.max(.04,d));
  voice(o,bus,safeV,d,delay,Math.min(.04,d*.18));
 }catch{meter.errors++}
}

function tone(h,d,bus=fx){
 if(!h)return gesture('paper',false);
 feltNote(h,0,Math.max(.55,d),bus===music?.044:.038,bus)
}

function grain(kind,variant){
 const key='g156_'+kind+variant;if(acBank.has(key))return acBank.get(key);
 const hz=24000,len=Math.floor(hz*({wood:.12,lift:.11,paper:.19,pencil:.15,cross:.17,erase:.22,undo:.12,redo:.12,seal:.36,punch:.14,lock:.18}[kind]||.15));
 const b=ac.createBuffer(1,len,hz),a=b.getChannelData(0),f=1+variant*.025;
 let lp=0,slow=0;
 for(let i=0;i<len;i++){
  const t=i/hz,u=i/len,x=Math.random()*2-1;
  lp+=.24*(x-lp);slow+=.07*(lp-slow);
  const soft=lp-slow*.45;
  const osc=h=>Math.sin(6.283185*h*f*t);
  const pulse=(start,width)=>Math.exp(-(((u-start)/width)**2));
  const env=Math.min(1,i/72,(len-i)/260);
  let y=0;
  if(kind==='wood'||kind==='seal'||kind==='lift'){
   const h=kind==='seal'?98:kind==='wood'?188:254;
   y=.19*osc(h)*Math.exp(-30*t)+.09*osc(h*1.98)*Math.exp(-58*t)+.13*osc(h*.58)*Math.exp(-36*t)+.22*lp*Math.exp(-110*t);
   if(kind==='seal')y+=.28*slow*pulse(.22,.20)+.15*osc(73.42)*Math.exp(-13*t);
   if(kind==='lift')y*=.52;
  }else if(kind==='pencil'||kind==='cross'){
   y=(.16*soft+.08*slow)*(kind==='cross'?pulse(.24,.15)+pulse(.66,.16):pulse(.48,.30));
  }else if(kind==='erase'){
   y=(.26*slow+.08*lp)*(pulse(.25,.18)+pulse(.66,.22));
  }else if(kind==='paper'){
   y=(.14*soft+.22*slow)*(pulse(.28,.16)+.58*pulse(.62,.22));
  }else if(kind==='punch'||kind==='lock'){
   y=(.15*osc(kind==='lock'?196:262)+.18*lp)*(pulse(.14,.07)+.45*pulse(.58,.08));
  }else{
   y=.11*osc(kind==='undo'?330-75*u:262+75*u)*pulse(.36,.24)+.04*slow*pulse(.3,.18);
  }
  a[i]=env*y;
 }
 acBank.set(key,b);return b
}

function gesture(kind,haptic=true){
 try{
  if(haptic&&S.prefs.vibe){
   if(window.NocturneIOS)window.NocturneIOS.haptic(kind);
   else if(navigator.vibrate)navigator.vibrate(kind==='seal'?18:7);
  }
 }catch{}
 if(!soundScene||!S.prefs.sound||document.hidden||audioSleep||!S.prefs.fx)return;
 try{
  const node=ac.createBufferSource(),variant=(meter.shots[kind]||0)%4;
  node.buffer=grain(kind,variant);node.playbackRate.value=.97+Math.random()*.06;
  const lvl=kind==='paper'?.34:kind==='pencil'?.30:kind==='cross'?.36:kind==='seal'?.56:.44;
  voice(node,fx,lvl,node.buffer.duration*1.1,0,.004);
  meter.shots[kind]=(meter.shots[kind]||0)+1;
 }catch{meter.errors++}
}

function motif(){
 if(!soundScene||soundScene.motif||home||S.phase!=='intro')return;
 soundScene.motif=true;openingSound();meter.motifs++;
 const n=CAT[idx].soundscape??idx;
 const motifs=[
  [293.66,349.23,440.00],
  [220.00,261.63,329.63,392.00],
  [196.00,246.94,293.66,392.00],
  [174.61,220.00,261.63,329.63],
  [293.66,261.63,220.00,196.00],
  [196.00,233.08,293.66],
  [164.81,246.94,329.63],
  [261.63,329.63,392.00,440.00],
  [293.66,329.63,440.00],
  [220.00,261.63,329.63,392.00],
  [293.66,220.00,174.61],
  [246.94,293.66,369.99],
  [146.83,220.00,261.63,329.63]
 ];
 const notes=motifs[n]||motifs[0];
 notes.forEach((f,i)=>later(i*420,()=>{
  feltNote(f,0,2.8,.042,music);
 }));
}

function openingSound(){
 if(home||idx>=23&&!D.black||!soundScene||!D.chime||soundScene.marked)return;
 soundScene.marked=true;
 if(D.black===1){feltNote(220,0,3.2,.042,storyBus);feltNote(329.63,.18,2.8,.032,storyBus);return}
 if(D.black===2){feltNote(146.83,0,3.0,.045,storyBus);feltNote(220,.22,2.6,.032,storyBus);return}
 if(D.black===3){[293.66,349.23,440].forEach((h,i)=>feltNote(h,.18*i,2.6,.036,storyBus));return}
 const base=Math.min(440,Math.max(196,D.chime*.75));
 feltNote(base,0,2.1,.040,storyBus);
 feltNote(base*1.5,.16,2.2,.028,storyBus);
}

function signature(n){
 if(CAT[n]?.mode){openingSound();n=CAT[n].soundscape}
 if(!soundScene||soundScene.signature)return;
 soundScene.signature=true;
 const chords=[
  [293.66,349.23,440.00],
  [220.00,261.63,329.63],
  [196.00,246.94,293.66,392.00],
  [174.61,220.00,261.63],
  [220.00,293.66,329.63],
  [196.00,233.08,293.66],
  [146.83,220.00,293.66],
  [261.63,329.63,392.00],
  [293.66,349.23,523.25],
  [220.00,261.63,392.00],
  [196.00,293.66,329.63],
  [246.94,329.63,392.00],
  [146.83,220.00,261.63]
 ];
 const notes=chords[n]||chords[0];
 notes.forEach((f,i)=>feltNote(f,i*.16,2.4,.036,storyBus));
}
