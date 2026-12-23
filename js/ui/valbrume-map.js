/* NOCTURNE · La minute absente — Plan gravé de Valbrume (1.0.0) */
const zones16=[["Les Hauts",24,18,"Observatoire"],["Les Coteaux",76,18,"Manoir"],["Vieux Centre",24,50,"Beffroi"],["Les Arcades",76,50,"Théâtre"],["Les Canaux",24,82,"Écluse"],["Vieux Port",76,82,"Phare"]],geo16={"hauts-depart":0,"hauts-jardin":0,"hauts-negatif":0,"hauts-loge":0,"hauts-etoile":0,"rives-casier":0,"rives-givre":0,"rives-poids":0,"atelier-pluie-001":1,"libre-01":1,"libre-06":1,"noir-ormes":1,"noir-cercle":1,"valbrume-002":2,"valbrume-003":2,"valbrume-005":2,"valbrume-009":2,"libre-02":2,"libre-05":2,"tram-halles":2,"tram-kiosque":2,"tram-bains":2,"tram-miroirs":2,"tram-cadrans":2,"valbrume-008":3,"libre-03":3,"tram-cinema":3,"tram-depot":3,"noir-bal":3,"valbrume-004":4,"valbrume-007":4,"libre-04":4,"marees-02":4,"pli-cabine":4,"pli-casiers":4,"rives-lanterne":4,"rives-reflets":4,"rives-ecluse":4,"valbrume-006":5,"valbrume-010":5,"valbrume-011":5,"valbrume-012":5,"douane-001":5,"libre-07":5,"marees-01":5,"marees-03":5,"pli-comptoir":5,"pli-verriere":5,"pli-voiles":5,"pli-cafe":5,"pli-poste":5};
// Plan gravé construit à la demande. Les coordonnées sont des unités du dessin.
const fonds17=new Map()
function gravure16(q=-1){
 if(fonds17.has(q))return fonds17.get(q)

 let seed=1716,rand=()=>((seed=seed*16807%2147483647)/2147483647),ink='#102838',iv='#eed7a1',lit='#ffcb73',water='#092131'
 let paths='',path=(d,s=iv,w=1,f='none',a=1)=>paths+='<path d="'+d+'" stroke="'+s+'" stroke-width="'+w+'" fill="'+f+'" opacity="'+a+'"/>',
 dot=(x,y,r,f,s=iv)=>paths+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'"/>'
 let river='M223 -8 C170 85 275 85 194 168 S225 282 187 347 S274 444 169 552'
 path('M0 0H400V540H0Z','none',0,'#1c4050')
 for(let i=0;i<27;i++)path('M0 '+i*6+'q60 -40 102 -4t108 3t100 -1t120 -8','#73938e',.6,'none',.46)
 for(let i=0;i<480;i++){
  let x=rand()*400,y=rand()*540
  if(y<121||y>420&&x>190){path('M'+x+' '+y+'l3 -8 3 8h-6z','#709185',.5,'#0e333b');continue}
  paths+='<g transform="translate('+x+' '+y+') rotate('+(Math.floor(y/70)%2?18:-20)+')">'
  let w=4+rand()*12;path('M0 0h'+w+'v8H0ZM0 4h'+w,'#93a69c',.48,'#153343');if(rand()<.24)path('M2 6h2',lit,1.3);paths+='</g>'
 }
 for(let i=1;i<9;i++){
  for(let d of ['M-10 '+i*64+'q104 -44 216 0t210 3','M'+i*53+' 0q-50 150 -3 290t0 250']){
   path(d,ink,6);path(d,'#d7cba4',3,'none',.65);path(d,ink,1)
  }
 }
 for(let d of [river,'M0 360Q100 399 188 347','M59 550Q61 425 170 359','M172 519Q282 481 414 462']){
  path(d,'#c7bc91',24);path(d,water,21);path(d,'#438291',14,'none',.32)
 }
 path('M0 516L140 501L152 484L179 493L231 465L244 477L300 473L334 446L400 428V540H0Z',iv,1,water)
 for(let i=0;i<65;i++){let x=rand()*395,y=525-x*.17+rand()*80;path('M'+x+' '+y+'h'+(3+rand()*19),'#5f9da4',.6)}
 for(let [x,y,a] of [[212,50,-8],[203,157,30],[171,225,-20],[200,312,14],[205,406,-28],[81,375,90],[105,409,40],[266,491,75]]){
  paths+='<g transform="translate('+x+' '+y+') rotate('+a+')">';path('M-19 -5H19V5H-19Z M-15 -5v10M15 -5v10',iv,1,ink);path('M-19 0h38',iv,1.4);paths+='</g>'
 }
 let rail='M12 291L38 244L75 216L140 289L177 311L228 309L290 240L380 277'
 path(rail,ink,8);path(rail,'#dea55f',4);path(rail,ink,1.6)
 for(let [x,y] of [[38,244],[75,216],[140,289],[177,311],[228,309],[290,240],[380,277]])dot(x,y,4,ink,lit)
 path('M18 206L146 7',ink,10);path('M18 206L146 7',iv,6);path('M18 206L146 7',ink,4)
 path('M38 157l18 -9v12l-18 9Z',iv,1,ink)
 for(let [i,[name,x,y]] of zones16.entries()){
  paths+='<g transform="translate('+x*4+' '+(y*5.4-19)+')" stroke-linejoin="round">'
  path('M-33 20L-37 -11L-22 -35L5 -42L34 -24L38 8L24 22Z',ink,3,ink,.88)
  if(i===0)for(let j=0;j<4;j++)path('M-85 '+(16-j*7)+'l26 -27 13 9 23 -43','#b8c6ad',.9)
  if(i===1){
   path('M-7 12L-16 46M7 12L16 46','#e5bc7b',3)
   for(let j=0;j<12;j++){let a=j%2?1:-1;dot(a*(34+(j%3)*7),-35+j*6,7,'#1c5145','#99b899')}
  }
  if(i===2){path('M-42 -24H-27V22H27V-24H42V30H-42Z','#f1db9f',1.8,'#38535a');path('M-59 31H65M-49 -26V35M50 -32V38',iv,1.3)}
  if(i===3)for(let a of [-1,1])for(let j=0;j<3;j++)path('M'+(a*(25+j*12))+' 13v-13q'+(a*6)+' -13 '+(a*12)+' 0v13Z',iv,1.4,ink)
  if(i===4)for(let j=0;j<3;j++){path('M-87 '+(j*15-30)+'l51 11M32 '+(j*15-33)+'l55 -16',water,8);path('M-58 -29l-6 33M56 -45l7 37',iv,2)}
  if(i===5){path('M-80 -27h53v15h-38v16h36v12h-52M27 -31h34v42h-30',iv,1.4,water);path('M-5 -18L-92 -45V-25Z','none',0,lit,.4)}
  path('M-29 12H29M-24 16H24',iv,1.6)
  if(i===0){path('M-19 12V-8a19 19 0 0 1 38 0v20ZM-22 -8H22M-4 -26L8 -38l5 4-10 11',iv,1.6,ink);path('M-5 -26q-8 9 -7 18M4 -26q8 9 7 18')}
  if(i===2){path('M-16 12V-8H-9V-22L0 -36L9 -22V-8H16V12ZM-12 -22H12M-15 -8H15',iv,1.5,ink);dot(0,-15,5,iv);path('M0 -19v4l3 2',ink,1.4)}
  if(i===1){path('M-24 12V-12h48v24M-26 -12l7 -10 6 10M13 -12l6 -10 7 10M-7 12V-22l7 -13 7 13v34',iv,1.5,ink);dot(0,-15,4,lit)}
  if(i===3){path('M-24 12V-5L0 -16L24 -5V12M-17 -9Q0 -43 17 -9M0 -25V-33M-25 -5H25M-19 -5V12M19 -5V12',iv,1.7,ink);dot(0,-9,2,lit)}
  if(i===4)path('M-29 4H29M-22 4V-21H-15V4M15 4V-21H22V4M-19 -16L-2 2M19 -16L2 2M-22 9q6 -5 11 0t11 0t11 0t11 0',iv,2,ink)
  if(i===5){path('M-9 12L-5 -20H5L9 12ZM-9 -20H9L0 -31Z',iv,1.6,ink);path('M-5 -9H6M-7 1H7',iv,4);path('M0 -17L29 -23V-11Z','none',0,lit,.38);dot(0,-17,2,lit)}
  if(i<4)for(let j=-2;j<=2;j++)path('M'+(j*7)+' -2v10',j===0?iv:lit,2.7)
  paths+='</g>'
 }
 for(let i=0;i<130;i++){let x=rand()*400,y=rand()*540;path('M'+x.toFixed(1)+' '+y.toFixed(1)+'h.6',iv,.7,'none',.17)}
 const dessin='<svg aria-hidden="true" viewBox="'+(q<0?'0 0 400 540':(zones16[q][1]*4-100)+' '+(zones16[q][2]*5.4-68)+' 200 94')+'" preserveAspectRatio="'+(q<0?'none':'xMidYMid slice')+'" xmlns="http://www.w3.org/2000/svg">'+paths+'</svg>'
 const img='<img alt="" draggable="false" class="carte17" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(dessin)+'">'
 fonds17.set(q,img);return img
}

let ville16=null,origine16=null,token16=0
function retour16(){return origine16?.p===profile&&origine16.k===idx}
function etat16(k){return ville16?.states?.[k]??statut17(k)}
function statut17(k){
 let g=profile.games[k]
 return !available(k)?3:state96(k)==='Classé'?2:g&&(g.touch||g.phase!=='intro'||g.page||g.at||g.record)?1:0
}
const mots16=['◇ À découvrir','◐ En cours','✓ Classée','▣ Accès à venir']
function lot16(q){return ville16.groups[q]??=CAT.flatMap((d,k)=>geo16[d.id]===q&&(!ville16.only||etat16(k)===1)?[k]:[]).sort((a,b)=>ville16.priority[b]-ville16.priority[a]||ville16.touch[b]-ville16.touch[a])}
function acces16(k){
 let d=CAT[k]
 if(d.mode==='courrier'){
  if(!profile.mail)return ['Ouvrir le courrier du port','post98']
  if(d.series&&!profile.tram)return eligible13()?['Voir le billet du tram · ouvrir le premier pli lance la série','tram']:['Tram dès le '+plus98(profile.mail.start,7).split('-').reverse().join('/')+' · Voir le courrier','post98']
  return ['Pli du '+plus98(profile[route13(k).calendar].start,d.day-1).split('-').reverse().join('/')+' · Voir l’album','album98:'+route13(k).order]
 }
 const j=idIndex.get(d.prereq)??(k===12?4:k-1)
 const isTidePrereq=d.mode==='marees';
 return ['Classer « '+titleAt(j)+' » · '+(isTidePrereq?'Voir les Marées':'Voir la campagne'),isTidePrereq?'tides':'campaign']
}
function bouton16(a,t,extra=''){return '<button type="button" data-ville="'+a+'" '+extra+'>'+t+'</button>'}
function ligne16(k){
 const d=CAT[k],g=profile.games[k],s=etat16(k),sealed=s===3&&d.mode==='courrier',n=layout(k,g).rooms.length
 let action=s===3?acces16(k)[0]:s===2?'Relire':s===1?g.phase==='end'?'Reprendre la conclusion':'Reprendre':'Commencer'
 return '<article class="cas16 '+(d.black?'noir16':'')+'">'+bouton16('go'+k,'<small>'+mots16[s]+(d.mode==='courrier'?(s===3?' · Pli fermé':g?.record?' · Timbre gagné':' · Pli disponible'):'')+'</small><strong>'+(sealed?'Courrier sous pli · J'+d.day:titleAt(k))+'</strong><span>'+modeName(k)+(sealed?'':' · '+n+' × '+n)+'</span><b>'+action+' ›</b>')+(s===2?bouton16('re'+k,'Rejouer'):'')+'</article>'
}
function rue16(q){
 const ks=lot16(q),groups=new Map()
 for(const k of ks){
  let a=etat16(k)===3&&letters98.includes(k)?'Adresses sous pli':chapters[k][1]
  if(!groups.has(a))groups.set(a,[])
  groups.get(a).push(k)
 }
 return [...groups].map(([a,ids])=>'<section><h3>'+a+'</h3>'+ids.map(ligne16).join('')+'</section>').join('')
}
function garde16(){
 const v=ville16;if(!v)return
 v[v.q<0?'cityY':'sheetY']=v.el.querySelector('.scroll16')?.scrollTop||0
}
function peint16(focus){
 const v=ville16;if(!v)return
 const {q,el,only,list}=v,inside=q>=0
 v.states=CAT.map((_,k)=>statut17(k));v.groups=[]
 // Conserver l’ordre de lecture jusqu’à la fermeture du parcours.
 v.priority??=v.states.map(s=>Number(s===1))
 v.touch??=CAT.map((_,k)=>profile.games[k]?.touch||0)
 let title=inside?zones16[q][0]:'Valbrume',art=''
 if(inside||!list)try{art=gravure16(q)}catch{v.list=true}
 const labels=inside||v.list?'':zones16.map(([name,x,y],j)=>{
  const ks=lot16(j),n=s=>ks.filter(k=>etat16(k)===s).length
  if(!ks.length)return ''
  let count=n(1)?'◐ '+n(1)+' en cours':n(2)+'/'+ks.length+' classées'+(n(3)?' · ▣ '+n(3):'')
  return bouton16('z'+j,'<strong>'+name+'</strong><small>'+count+'</small>',v.list?'':'aria-label="'+name+' · '+n(2)+' classées sur '+ks.length+', '+n(1)+' en cours, '+n(3)+' à venir" style="left:'+x+'%;top:'+(y+7)+'%"')
 }).join('')
 let content=inside?'<div class="detail16">'+art+'</div>'+rue16(q):v.list?zones16.map(([name],j)=>lot16(j).length?'<h2>'+name+'</h2>'+rue16(j):'').join(''):labels?'<div class="plan16">'+art+labels+'</div>':''
 if(!inside&&v.list&&!only)content='<details><summary>Ligne 17 · sept haltes</summary><ol>'+tram13.map(k=>'<li>'+(available(k)?chapters[k][1]:'Halte sous pli · J'+CAT[k].day)+'</li>').join('')+'</ol></details>'+content
 if(inside&&!lot16(q).length||!content)content='<p>Aucune affaire en cours ici.</p>'+bouton16('reset','Tout afficher')
 el.className='ville16'+(inside&&!v.big?' fiche16':'')
 if(inside){const a=lot16(q);title+='<small>'+a.filter(k=>etat16(k)===2).length+' classées sur '+a.length+(only?' · filtre actif':'')+'</small>'}
 el.innerHTML='<div class="titre16"><h2 aria-live="polite">'+title+'</h2>'+bouton16(inside?'big':'list',inside?v.big?'Réduire':'Agrandir':v.list?'Plan':'Liste')+'</div>'+
 (!inside?'<div class="filtres16">'+bouton16('all','Tout afficher','aria-pressed="'+!only+'"')+bouton16('only','Mes affaires en cours','aria-pressed="'+only+'"')+'</div>':'')+
 '<div class="scroll16" tabindex="0">'+content+'</div>'+
 (!inside?'<div class="leg16">'+mots16.map(m=>'<span>'+m+'</span>').join('')+'</div>':'')+
 '<div class="pied16">'+(inside?bouton16('back','‹ '+(list?'Liste':'Ville')):'')+bouton16('close','Fermer le plan')+'</div>'
 const image=el.querySelector('.carte17')
 if(image)image.onerror=()=>{if(ville16!==v||!image.isConnected)return;if(inside)image.parentElement.remove();else{v.list=true;peint16('list')}}
 if(!el.open)el.showModal()
 const t=el.querySelector('.scroll16');t.scrollTop=inside?v.sheetY:v.cityY
 const node=focus&&el.querySelector('[data-ville="'+focus+'"]');(node||t).focus({preventScroll:true})
 if(node&&node.closest('.scroll16')&&(node.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom||node.getBoundingClientRect().top<t.getBoundingClientRect().top))node.scrollIntoView({block:'nearest'})
}
function pousse16(){try{history.pushState({valbrume:ville16.token,q:ville16.q},'');ville16.depth++}catch{}}
function ferme16(back=true){
 const v=ville16;if(!v)return
 garde16();v.el.close();v.el.remove();ville16=null
 if(back&&v.depth)history.go(-v.depth)
 root.querySelector('[data-a=ville]')?.focus({preventScroll:true})
}
function ouvre16(old){
 if(!home||ville16||dlg.open)return
 const el=document.createElement('dialog');el.setAttribute('aria-label','Plan de Valbrume');document.body.append(el)
 const v=ville16={q:-1,only:false,list:false,big:false,sheetY:0,cityY:0,...old,el,token:++token16,depth:0}
 let pos=null,moved=false
 el.onpointerdown=e=>{pos=[e.clientX,e.clientY];moved=false}
 el.onpointermove=e=>{if(pos&&Math.hypot(e.clientX-pos[0],e.clientY-pos[1])>9)moved=true}
 el.onpointercancel=()=>{moved=true}
 el.oncancel=e=>{e.preventDefault();sortir16()}
 el.onclick=e=>{
  e.stopPropagation()
  let a=e.target.closest('button')?.dataset.ville
  if(!a||e.detail&&moved||ville16!==v)return
  garde16()
  if(a==='close')return ferme16()
  if(a==='back')return sortir16()
  if(a==='big')v.big=!v.big
  if(a==='list'){v.list=!v.list;v.cityY=0}
  if(['only','all','reset'].includes(a)){v.only=a==='only';v.cityY=v.sheetY=0}
  if(a[0]==='z'){v.q=+a.slice(1);v.sheetY=0;v.big=false;pousse16();return peint16()}
  if(/^(go|re)[0-9]+$/.test(a)){
   let k=+a.slice(2),re=a.startsWith('re')
   if(busy||switching||blocked){ferme16();return storage()}
   if(!available(k)){
    let path=acces16(k)[1];ferme16()
    if(path==='tram'){trail13=[];letter98(tram13[0])}else act(path)
    return
   }
   if(re&&(etat16(k)!==2||!confirm('Rejouer « '+titleAt(k)+' » ? Vos résultats et vos distinctions seront conservés.')))return
   origine16={p:profile,k,old:{priority:v.priority,touch:v.touch,q:v.q,list:v.list,big:v.big,only:v.only,sheetY:v.sheetY,cityY:v.cityY,focus:a}}
   ferme16();openCase(k);if(re)act('again');return
  }
  peint16(a)
 }
 let q=v.q;v.q=-1;pousse16();v.q=q;if(q>=0)pousse16()
 peint16(v.focus)
}
function sortir16(){
 const v=ville16;if(!v)return
 if(v.q<0)return ferme16()
 if(v.depth>1)return history.back()
 let q=v.q;v.q=-1;peint16('z'+q)
}
function initValbrumeMap(){
 if(typeof addEventListener!=='function')return;
 addEventListener('popstate',e=>{
 const v=ville16;if(!v)return
 if(e.state?.valbrume!==v.token)return ferme16(false)
 const q=v.q;v.q=e.state.q;v.depth=v.q<0?1:2;peint16('z'+q)
})
}
function rentre16(){if(!retour16())return;const old=origine16.old;act('home');ouvre16(old)}

