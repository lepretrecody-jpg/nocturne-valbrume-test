/* NOCTURNE · La minute absente — Vues Jeu libre, Marées et Courrier/Tram (1.0.0) */
let lastCell='',contextOpen=false;
const freeSet=l=>freeKeys.filter(k=>CAT[k].level===l);
const state96=k=>{const g=profile.games[k];return !g?'À découvrir':g.phase==='end'&&g.page===4?'Classé':'En cours'};
function nextFree(l){
 const ks=freeSet(l),unfinished=ks.filter(k=>state96(k)==='En cours').sort((a,b)=>(profile.games[b].touch||0)-(profile.games[a].touch||0));
 return unfinished[0]??ks.find(k=>!profile.games[k])??ks.filter(k=>k!==idx).sort((a,b)=>profile.games[a].touch-profile.games[b].touch)[0]??ks[0]
}
function levels(){
 panel('Jeu libre','<p class="panel-intro14">Choisissez librement votre difficulté, des grilles 6×6 aux Dossiers noirs 9×9.</p><div class="routes">'+freeLevels.map(l=>{const desc=l===4?'Aucun placement évident. À vous de croiser les témoignages.':'';
  const ks=freeSet(l),k=nextFree(l),s=state96(k);
  const synMarkup=typeof renderFreeSynopsisCard16==='function'?renderFreeSynopsisCard16(k,true):'';
  return btn('level:'+l,(l===4?seal15():'')+'<span class="routeHead"><b>'+levelNames[l]+'</b><span>'+(l===4?'Dossiers noirs · ':'')+ks.filter(j=>profile.games[j]?.record).length+' / '+ks.length+' classés</span></span>'+(desc?'<span>'+desc+'</span>':'')+synMarkup+'<strong>'+(s==='En cours'?'Reprendre':s==='Classé'?'Rejouer':'Commencer')+' · '+titleAt(k)+' ›</strong>','route r'+l)
 }).join('')+'</div>'+wide('browse','Choisir un dossier')+banks14.map((ks,i)=>'<p class="caption10">'+chapters[ks[0]][1]+' · '+ks.filter(k=>profile.games[k]?.record).length+' / '+ks.length+'</p>').join(''))
}
function launchFree(k){
 if(!freeKeys.includes(k))return;
 if(state96(k)==='Classé')return panel(titleAt(k),'<p>Ce dossier est déjà classé. Une relecture conserve vos résultats et vos distinctions.</p>'+primary('replayFree:'+k,'Rejouer')+wide('open:'+k,'Revoir le bilan')+wide('browse','Choisir un dossier')+banks14.map((ks,i)=>'<p class="caption10">'+chapters[ks[0]][1]+' · '+ks.filter(k=>profile.games[k]?.record).length+' / '+ks.length+'</p>').join(''));
 closePanel();openCase(k)
}
function registry(){
 const group=ks=>ks.filter(k=>profile.games[k]?.record).length+' / '+ks.length;
 return '<div class="registry">'+[['Campagne',campaignIds.map(id=>idIndex.get(id))],['Gardes',chapterIds.slice(5).map(id=>idIndex.get(id))],['Hors-série',[customKey]],['Marées',tideKeys],...freeLevels.map(i=>['Libre · '+levelNames[i],freeSet(i)])].map(([label,keys])=>'<div>'+label+' <b>'+group(keys)+'</b></div>').join('')+'</div>'
}
function compass(){
 return '<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25" fill="#163340" stroke="#f4cb82" stroke-width="3"/><g stroke="#c69d63">'+rep(24,j=>'<path transform="rotate('+j*15+' 28 28)" d="M28 5v4"/>')+'</g><g transform="rotate(32 28 28)"><path fill="#f3ddb0" d="M28 7L34 28L28 49L22 28Z"/><path fill="#bd5534" d="M28 7L34 28H22Z"/></g><circle cx="28" cy="28" r="3" fill="#fbe6b2"/></svg>'
}
function chart(n){
 const coastline='M-10 34Q57 14 84 54T155 66L191 92L209 66L269 43L296 72L380 46';
 return '<svg class="nautical" viewBox="0 0 360 176" role="img" aria-label="Carte marine · '+n+' fragments sur trois"><rect width="360" height="176" fill="#e6c997"/><path d="'+coastline+'V180H-10Z" fill="#71a4a2"/>'+rep(12,i=>'<path d="M'+(i*30)+' 0v176M0 '+i*18+'h360" stroke="#473c2e" opacity=".14"/>')+rep(5,i=>'<path d="'+coastline+'" transform="translate(0 '+(i*5)+')" stroke="#315555" fill="none" opacity=".6"/>')+'<g stroke="#42565c" opacity=".65">'+rep(12,j=>'<path transform="rotate('+j*15+' 276 120)" d="M-120 120H660"/>')+'</g><circle cx="276" cy="120" r="29" stroke="#2b4747" fill="#d2c49c"/><path d="M276 86L282 114L309 120L282 126L276 153L270 126L243 120L270 114Z" fill="#2a4850"/><path d="M42 35L175 81L301 70" fill="none" stroke="#933f2d" stroke-width="2.5" stroke-dasharray="6 3"/>'+[[42,35,'Cloche'],[175,81,'Bains'],[301,70,'Phare']].map(([x,y,name])=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#973421"/><text x="'+(x-18)+'" y="'+(y-10)+'" font-size="14" font-weight="bold" fill="#172f35">'+name+'</text>').join('')+'<text x="20" y="146" font-size="17" font-style="italic" fill="#133b44">Rade de Valbrume</text>'+rep(2,i=>'<path d="M'+(118+120*i)+' 0l6 36 -6 22 7 28 -9 36 4 54" stroke="#6e5231" opacity=".45" fill="none"/>')+(n<3?'<path d="M'+(118*n)+' 0l6 36 -6 22 7 28 -9 36 4 54H360V0Z" fill="#183640"/>':'')+'</svg>'
}
const fragmentCount=()=>tideKeys.filter(k=>profile.games[k]?.record).length;
function saltLetter(){
 if(!complete()){const k=campaignIds.map(id=>idIndex.get(id)).find(k=>!profile.games[k]?.record);return panel('La chambre des marées','<p>Terminez les cinq affaires de campagne pour ouvrir les marées.</p>'+primary('open:'+k,titleAt(k))+wide('career11','Ma carrière'))}
 const n=fragmentCount(),next=tideKeys[n];
 panel('La chambre des marées',chart(n)+'<p>'+['Le sel a laissé un cercle blanc sur le papier. Un bord de carte dépasse de la lettre. « Quand sonnera la cloche sans battant, venez au poste. »','Le premier fragment porte une heure barrée et un numéro. La cabine 17 donne sur la mer.','La ligne de sonde de la cabine rejoint le phare. Il manque le point qui fixe l’échelle.','Les trois feuilles se rejoignent. Le port a retrouvé sa rive.'][n]+'</p>'+(n===3?primary('lastLetter','Lire la lettre finale')+wide('display:13','Exposer la carte'):primary('open:'+next,(profile.games[next]?'Reprendre · ':'Ouvrir · ')+titleAt(next)))+tideKeys.slice(0,n).map(k=>wide('open:'+k,'Relire · '+titleAt(k))+wide('exhibit:'+k,chapters[k][3])).join('')+wide('close','Fermer'))
}
function finalLetter(){
 if(fragmentCount()!==3)return;
 panel('La cale commune',chart(3)+'<article class="letter"><small>À votre bureau · 18 h 10</small><p>Vous avez laissé la fenêtre ouverte. On entend les enfants qui descendent les marches de la cale. Hier encore, une grille les en empêchait.</p><p>Superposez les trois feuillets. La cloche fixe l’heure du passage de la barge. La cabine indique où les actes ont changé de main. Avec la lentille pour repère, le tracé du phare prouve que la limite du port avait glissé de dix-sept mètres. Juste assez pour soustraire la cale aux habitants.</p><p>Ce matin, le conseil a fait retirer la grille. Gardez cette carte. Nous avons retrouvé le chemin.</p><i>Rose, pour les gens de la Darse</i></article>'+primary('display:13','Exposer la carte')+wide('home','Bureau'))
}
function chapterDoor(){
 if(!complete())return '';
 const n=fragmentCount();
 return btn('tides','<span class="saltRing" aria-hidden="true"></span><span><b>La chambre des marées</b><br>'+(n===3?'Carte assemblée · Lettre finale':(n?n+' / 3 · ':'Enveloppe salée · ')+titleAt(tideKeys[n]))+'</span><b>›</b>','saltDoor')
}
function end96(z){
 if(D.mode==="courrier")return end98(z);
 if(D.mode==='campagne'){
  const pos=campaignIds.indexOf(D.id),nextId=pos>=0?campaignIds[pos+1]:null,nextK=nextId?idIndex.get(nextId):null;
  return (nextK!=null?primary('open:'+nextK,'Affaire suivante · '+titleAt(nextK)):primary('epilogue','Lire l’épilogue'))+wide('campaign','La campagne')+wide('home','Voir mon bureau');
 }
 if(D.mode==='libre')return primary('level:'+D.level,'Même difficulté · '+levelNames[D.level])+wide('free','Changer de niveau')+wide('home','Bureau');
 if(D.mode==='marees')return '<div class="chartPanel">'+chart(fragmentCount())+'<b>Carte marine · '+fragmentCount()+' / 3 fragments</b></div>'+(fragmentCount()===3?primary('lastLetter','Lire la lettre finale'):primary('tides','Assembler les fragments'))+wide('home','Bureau')
}
function border96(d,L){
 const pattern=d.mode==='campagne'?['l5 4 5 -4','h8v4h-8Z','q5 7 10 0'][(d.campaignOrder||6)-6]||'l5 4 5 -4':d.black?['l4 4 4 -4','h7v4h-7Z','q5 7 10 0'][d.black-1]:d.bank14?(d.bank14<4?'v5h5v-5':'q5 7 10 0'):['l4 4 4 -4','v5m4 -5v5','q4 8 8 0','l4 5 4 -5','h10v3h-10Z','q3 6 6 0','h4v4h4','q3 5 6 0t6 0','l4 4 4 -4 4 4','l5 4 5 -4'][Math.max(0,d.mode==="courrier"?d.day-1:[...freeKeys,...tideKeys].indexOf(idIndex.get(d.id)))%10];
 const trim=d.mode!=='marees'?'':rep(d.rooms.length,i=>{
  let x=i*60;
  if(d.level===1)return '<g transform="translate('+x+' '+(L-8)+')"><path d="M0 3H60" stroke="#96592b" stroke-width="7"/><path d="M0 3H60" stroke="#eec586" stroke-width="5" stroke-dasharray="5 2"/><circle cx="30" cy="3" r="5" fill="#79502f" stroke="#ffe8a6"/></g>';
  if(d.level===2)return rep(4,j=>'<path transform="translate('+(x+j*15)+' '+(L-9)+')" d="M0 0h14v8H0Z" fill="'+(j%2?'#2d7a88':'#faf2d1')+'" stroke="#2b4a57"/>');
  return '<g transform="translate('+x+' '+(L-10)+')"><path d="M0 9L10 0H50L60 9Z" fill="'+['#d45939','#ffdc78','#38b9ad'][i%3]+'" stroke="#302a29" stroke-width="2"/><path d="M20 3h20" stroke="#fff4cd" stroke-width="2"/></g>'
 });
 return trim+'<g stroke="#f6ce89" fill="none" stroke-width="1.6">'+rep(d.rooms.length*3,i=>'<path d="M'+(i*20+5)+' 3'+pattern+'"/>')+'</g>'
}
function extraAction(a,b){
 switch(a){
  case 'spot15':spot15(b);break;
  case 'review15':hint15(1,+b);break;
  case 'free':if(retour10?.card!==owner){retour10=null;rayon10=0}levels();break;
  case 'browse':browse(rayon10,retour10?.scroll||0);break;
  case 'rayon':rayon10=+b;retour10={card:owner,scroll:0};browse(+b);break;
  case 'retour10':browse(rayon10,retour10?.scroll||0);break;
  case 'level':retour10={card:owner,scroll:0};rayon10=+b;launchFree(nextFree(+b));break;
  case 'freestart':rayon10=CAT[+b].level;retour10={card:owner,k:+b,scroll:dlg.scrollTop};launchFree(+b);break;
  case 'replayFree':if(freeKeys.includes(+b)&&state96(+b)==='Classé'){closePanel();openCase(+b);act('again')}break;
  case 'tides':saltLetter();break;
  case 'lastLetter':finalLetter();break;
  case 'caption':S.noLabels=!S.noLabels;closePanel();save();render();break;
  case 'notes14':showNotes14();break;
  case 'context':if(D.black&&!lastCell&&S.sel<0){act('files');break}contextOpen=!contextOpen;render();break;
  default:return false;
 }
 return true
}
function infoLabel(){
 if(!lastCell&&S.mode===1)return (names[S.sel]||'Crayon')+' · Hypothèse au crayon';
 if(!lastCell&&S.mode===2)return S.all?'Hachures · Exclure pour tous':(names[S.sel]||'Exclusion')+' · Initiale barrée';
 if(D.black&&!lastCell&&S.sel<0)return 'Lire le dossier · '+chapters[idx][3];
 if(!lastCell||!E.cells.includes(lastCell))return (S.sel>=0?names[S.sel]:titleAt(idx))+' · '+chapters[idx][1];
 const c=lastCell,o=E.obj(c),j=current().p.indexOf(c);
 const note=current().notes[c]||0;
 if(j<0&&note&&!reason(c)){
  let text=note&(1<<(2*N))?'Exclusion pour tous':names.flatMap((name,i)=>note&(1<<i)?['Hypothèse · '+name]:note&(1<<(N+i))?['Exclusion · '+name]:[]).join(' / ');
  return c+' · '+D.labels[E.room(c)]+' · '+text
 }
 return c+' · '+D.labels[E.room(c)]+' · '+(j>=0?names[j]+' · ':'')+(!E.open(c)?lex14(o.kind)+' · obstacle':j<0&&reason(c)?reason(c):o?lex14(o.kind)+' accessible':'sol accessible')
}
function updateInfo(){const label=document.getElementById('at96');if(label)label.textContent=infoLabel()}
function infoBar(rail=""){
 return '<div class="brief96">'+rail+btn(lastCell&&current().notes[lastCell]?'notes14':'context','<span id="at96" aria-live="polite">'+infoLabel()+'</span><b>'+(contextOpen?'−':'+')+'</b>','ribbon','aria-expanded="'+contextOpen+'"')+(contextOpen?'<div class="story96"><b>'+modeName(idx)+' · '+titleAt(idx)+'</b><p>'+story[0]+'</p>'+wide('notes14','Mes annotations')+wide('files','Récit et déclarations')+wide('caption',S.noLabels?'Afficher les noms des pièces':'Masquer les noms des pièces')+wide('context','Replier')+'</div>':'')+'</div>'
}

let rayon10=0,retour10=null;
function browse(level,offset=0){
 rayon10=level;
 const z=summary(profile),links=freeSet(level).map(k=>{
  const d=CAT[k],n=d.rooms.length;
  const syn=typeof getFreeSynopsis16==='function'?getFreeSynopsis16(k):null;
  const esc=typeof escapeName==='function'?escapeName:s=>String(s);
  return btn('freestart:'+k,(d.black?scene(k,'tile15'):d.hill?'<i class="cobalt10" aria-label="Les hauteurs">★</i>':'')+'<span><b>'+titleAt(k)+'</b><small>'+(syn?esc(syn.placeTime):chapters[k][1])+' · '+n+' × '+n+' · '+state96(k)+'</small>'+(syn?'<em class="free-syn-row16">'+esc(syn.short)+'</em>':'')+'</span><i aria-hidden="true">›</i>','row10 has-syn16')
 }).join('');
 panel('Choisir un dossier','<div class="tabs10">'+freeLevels.map(i=>btn('rayon:'+i,levelNames[i],'',pressed(i===level))).join('')+'</div><div class="group10">'+links+'</div><p class="caption10">★ Les hauteurs · '+z.hills.size+' / 5 classés<br>Jeu libre · '+z.free.size+' / '+freeKeys.length+' classés</p>'+wide('free','Retour aux niveaux'));
 dlg.scrollTop=offset
 if(retour10?.k!=null)dlg.querySelector('[data-a="freestart:'+retour10.k+'"]')?.focus({preventScroll:true})
}
function plaque10(lock=false){
 return '<i class="prize mapIcon '+(lock?'locked':'')+'"><svg viewBox="0 0 90 76" aria-hidden="true"><rect x="3" y="4" width="84" height="68" rx="14" fill="#123d91" stroke="#f6c875" stroke-width="4"/><path d="M11 53L77 13M11 65L78 25" stroke="#b2834b" stroke-width="2"/><path d="M24 39L54 21L67 30V50L35 62L24 55Z" fill="#bc4727" stroke="#fff1ce" stroke-width="2"/><path d="M29 40L42 33V43L29 50ZM46 31L54 26V38L46 42ZM57 27L63 32V42L57 38Z" fill="#ffdd91"/><path d="M18 10l2 5 6 1-4 4 1 6-5-3-6 3 2-6-5-4 6-1Z" fill="#ffdf91"/></svg></i>'
}
function trim10(day,L){
 const metal=['#e9b568','#315f59','#9b362e','#73273d','#b37648'][day-1];
 return '<rect width="'+L+'" height="'+L+'" fill="none" stroke="'+metal+'" stroke-width="12"/><rect x="4" y="4" width="'+(L-8)+'" height="'+(L-8)+'" fill="none" stroke="#ffe0a2" stroke-width="1"/>'+rep(4,a=>'<g transform="rotate('+a*90+' '+L/2+' '+L/2+')">'+rep(L/20,i=>'<circle cx="'+(10+i*20)+'" cy="3" r="'+(day===4?2.6:1.15)+'" fill="'+(day===4?'#fff5b0':'#edc78d')+'"/>')+'</g>')
}

// One local series per card. No server, URL or elapsed-time dependency.
const ink98=['#b5583d','#287875','#525987','#9a602b','#335f86','#a24955','#2d6157'];
function quay98(){
 const water=rep(45,i=>'<path d="M'+(i*97%685)+' '+(140+i*13%56)+'h'+(7+i*19%36)+'" stroke="'+(i%4?'#759c9f':'#e6b67a')+'" stroke-width="2" opacity=".62"/>');
 const town=rep(24,i=>{
  let y=71+(i*19)%34;
  return '<g transform="translate('+i*30+' '+y+')"><path d="M0 64V0L15 -13L30 0V64Z" fill="'+['#254755','#16334a','#2e5361'][i%3]+'"/>'+rep(6,j=>'<path d="M'+(5+j%3*8)+' '+(6+Math.floor(j/3)*14)+'v7" stroke="'+((i+j)%3?'#718581':'#f9ce87')+'" stroke-width="4"/>')+'</g>'
 });
 return '<rect width="700" height="200" fill="#326782"/>'+rep(24,i=>'<rect y="'+(5*i)+'" width="700" height="6" fill="#ffb775" opacity="'+(i/26)+'"/>')+
 '<circle cx="553" cy="51" r="29" fill="#fff1bc"/><path d="M0 94L86 44L169 90L318 53L424 88L566 71L700 39V131H0Z" fill="#687c81"/>'+town+
 '<path d="M0 127H700V200H0Z" fill="#204655"/>'+water+
 '<path d="M0 134H700M25 92V22L93 62H25M31 33V118M88 60V93" fill="none" stroke="#132c3b" stroke-width="5"/>'+
 '<path d="M76 147h105l-14 14H92Z M123 63v85h-3V63Z" fill="#101f31"/><path d="M116 71v69H81Z M129 98v42h35Z" fill="#f3cfa3"/>'+
 '<path d="M204 126V73L242 48L281 73V126Z" fill="#7a4338" stroke="#253442" stroke-width="5"/><path d="M212 117V85h57v32" fill="#f1af61"/>'+
 '<path d="M315 127V72H382V127M337 72V35H361V72" fill="#142d40"/><path d="M329 36l20-23 20 23Z" fill="#752e32"/><circle cx="349" cy="50" r="8" fill="#ffe5ae"/><path d="M349 44v6h6" stroke="#122d42" fill="none" stroke-width="2"/>'+
 '<path d="M409 149h85l-13 18h-62Z M424 149v-21h48v21M451 128v-24h11v24" fill="#142437"/><path d="M431 137h32" stroke="#fdd182" stroke-width="6" stroke-dasharray="6 3"/>'+
 '<path d="M612 114L646 41L323 90Z" fill="#fff3bd" opacity=".16"/><path d="M619 130L632 53H654L665 130Z" fill="#ffdfaa"/><path d="M625 104h36l-3-15h-31Z M631 67h24l-2-14h-21Z" fill="#983d31"/><path d="M621 53h44l-22-21Z" fill="#17283c"/><path d="M642 52v-8" stroke="#ffdf8a" stroke-width="13"/>'+
 rep(11,i=>'<path d="M'+(68+i*53)+' '+(15+i*29%36)+'q5-4 9 2q2-6 10-6" stroke="#183848" stroke-width="2" fill="none"/>')
}
const quayArt98=quay98();
function envelope98(n){
 return '<svg aria-hidden="true" viewBox="0 0 88 58"><rect x="2" y="5" width="80" height="49" rx="4" fill="#1e415b" stroke="#e1bc7f" stroke-width="2"/><path d="M3 52L42 20L81 52M3 7L42 35L81 7" fill="#183048" stroke="#c5a06f" stroke-width="2"/><circle cx="42" cy="35" r="9" fill="#9c4938" stroke="#efbd79"/><g transform="rotate(9 70 14)"><rect x="58" y="1" width="26" height="28" fill="'+ink98[n-1]+'" stroke="#fae5bc" stroke-width="4" stroke-dasharray="3 1"/><svg x="59" y="2" width="24" height="26" viewBox="'+((n-1)*100)+' 0 100 200" preserveAspectRatio="xMidYMid slice">'+quayArt98+'</svg></g></svg>'
}
function panorama98(full=false){
 let mask=full?'':port13.map((k,i)=>profile.games[k]?.record?'':'<g transform="translate('+i*100+' 0)"><rect width="100" height="200" fill="#17344a" stroke="#67727b" stroke-dasharray="5 6"/><text x="50" y="112" font-size="31" fill="#c6a579" text-anchor="middle">'+(i+1)+'</text></g>').join('');
 return '<svg class="harbour98" role="img" aria-label="Panorama des quais" viewBox="0 0 700 200">'+quayArt98+mask+'</svg>'
}
function stamp98(k){
 const n=CAT[k].day,w=profile.games[k]?.record;
 const date=plus98(profile[route13(k).calendar].start,n-1).split('-').reverse().join('.');
 return '<div class="stamp98" style="--post:'+ink98[n-1]+'"><svg viewBox="'+((n-1)*100)+' 0 100 200" aria-hidden="true">'+(dTram13(k)?car13((n-1)*100,50):quayArt98)+'</svg><strong>VALBRUME · '+n+'</strong><span>'+date+'</span>'+(w?'<b>CLASSÉ</b>':'')+'</div>'
}
const dTram13=k=>tram13.includes(k),eligible13=()=>!!profile.mail&&(profile.tramReady||profile.tram||civil98()>=plus98(profile.mail.start,7));
const stops13=['Halles','Kiosque','Bains','Miroirs','Cadrans','Cinéma','Dépôt'];
function car13(x,y){
 return '<g transform="translate('+x+' '+y+')"><path d="M25 14L64 -14H10" fill="none" stroke="#f4d18c" stroke-width="4"/><rect x="7" y="12" width="86" height="72" rx="9" fill="#ad4532" stroke="#e9b55f" stroke-width="4"/>'+rep(3,i=>'<rect x="'+(14+25*i)+'" y="22" width="21" height="28" rx="3" fill="#ffe2a0"/>')+'<path d="M9 59H90M23 84v8m54 -8v8" stroke="#ffda91" stroke-width="7"/><circle cx="50" cy="70" r="7" fill="#fff5c3"/></g>'
}
function plan13(){
 const coords=[[46,109],[151,109],[249,109],[331,191],[432,191],[521,102],[637,102]];
 return '<svg class="harbour98" role="img" aria-label="Plan de la ligne 17" viewBox="0 0 700 292"><rect width="700" height="292" fill="#102f39"/>'+rep(23,i=>'<path d="M'+(i*38-110)+' 0l124 292" stroke="#284751" stroke-width="18"/>')+'<path d="M-20 174Q105 240 198 220T365 63T745 56" stroke="#316a77" stroke-width="46" fill="none"/><text x="24" y="39" fill="#f3ce88" font-size="26" letter-spacing="4">VALBRUME   /   17</text><path d="M46 109H249L331 191H432L521 102H637" fill="none" stroke="#d4ae6b" stroke-width="11"/><path d="M46 109H249L331 191H432L521 102H637" fill="none" stroke="#583729" stroke-width="3"/>'+coords.map(([x,y],i)=>{
 const won=profile.games[tram13[i]]?.record;
 return '<g transform="translate('+x+' '+y+')" text-anchor="middle"><circle r="23" fill="'+(won?'#aa442d':'#173644')+'" stroke="'+(won?'#ffdf95':'#99b3ae')+'" stroke-width="4"/><text y="9" fill="#fff2c9" font-size="26">'+(won?'✓':i+1)+'</text>'+(won?'<text y="'+(i===2?-35:54)+'" fill="#ffe0a2" font-size="24">'+stops13[i]+'</text>':'')+'</g>'
 }).join('')+'<g transform="translate(561 173) scale(.93)">'+car13(0,0)+'</g></svg>'
}
function plaque13(lock=false){
 return '<span class="prize mapIcon '+(lock?'locked':'')+'"><svg viewBox="0 0 300 108"><rect x="4" y="4" width="292" height="100" rx="16" fill="#153b40" stroke="#d0a15b" stroke-width="7"/><rect x="13" y="13" width="274" height="82" rx="9" fill="none" stroke="#f3d9a1"/><text x="150" y="39" fill="#edc989" font-size="17" text-anchor="middle" letter-spacing="4">LIGNE 17</text><text x="150" y="75" fill="#fff2cd" text-anchor="middle" font-family="Georgia" font-size="31">DÉPÔT DE NUIT</text></svg></span>'
}
function ticket13(full){
 return '<article class="ticket13"><b>VALBRUME　·　17　 /　 N° 0431</b><p>'+(full?'Vous avez rallumé les sept haltes. J’ai pris le dernier tram pour vous rejoindre. Gardez la plaque, je garde la place près de la vitre.':'Trois trous dans le carton. Petite, je regardais par ces fenêtres minuscules pour découper la ville en souvenirs.')+'<br>— Rose</p></article>'
}
function renew98(open=false){
 const key=civil98();
 if(!profile.mail&&!open)return false;
 let change=false;
 if(!profile.mail){profile.mail={id:mailSeries,start:key,open:1};change=true}
 for(const r of routes13){
  const m=profile[r.calendar];if(!m)continue;
  const n=day98(m,key);if(n>m.open){m.open=n;change=true}
 }
 if(!profile.tramReady&&eligible13()){profile.tramReady=true;change=true}
 if(change){started=true;save()}return change
}
function proposal13(){
 const r=routes13[eligible13()?1:0],m=profile[r.calendar],n=m?day98(m,civil98()):1;
 const keys=r.keys.slice(0,n).reverse();
 return keys.find(k=>!profile.games[k]?.record)??keys[0]
}
function door98(z=summary(profile)){
 const k=proposal13(),d=CAT[k],tram=dTram13(k);
 const label=tram&&!profile.tram?'Billet du tram · J1':z.letters.size===14?'Deux albums complets':(tram?'Tram':'Port')+' · J'+d.day+' / 7';
 return btn('post98',(tram?'<svg viewBox="0 0 100 110" aria-hidden="true">'+car13(0,15)+'</svg>':envelope98(d.day))+'<span><b>Courrier du jour</b><small>'+label+'</small></span><i>'+civil98().slice(5).split('-').reverse().join('/')+'</i>','nameplate mail98')
}
let trail13=[],view13;
function push13(){
 if(view13&&dlg.open)trail13.push({...view13,scroll:dlg.scrollTop,focus:document.activeElement?.dataset.a})
}
function back13(){
 const q=trail13.pop();if(!q||q.card!==owner)return closePanel();
 if(q.kind==='albums')albums13();else if(q.kind==='letter')letter98(q.k);else album98(q.k);
 if(q.focus)Array.from(dlg.querySelectorAll('[data-a]')).find(el=>el.dataset.a===q.focus)?.focus({preventScroll:true});
 dlg.scrollTop=q.scroll
}
const return13=()=>trail13.length?wide('back13','Retour'):'';
function letter98(k){
 const r=route13(k),d=CAT[k],g=profile.games[k],n=d.day,done=g?.phase==='end'&&g.page===4;
 const preview=k===tram13[0]&&eligible13()&&!profile.tram;
 if(!letters98.includes(k)||!preview&&!available(k))return;
 view13={kind:'letter',k,card:owner};
 const title=preview?'Ouvrir le premier pli':!g?'Ouvrir ce courrier':g.phase==='end'?(done?'Voir mon album':'Reprendre la conclusion'):'Reprendre · '+g.hist[g.at].p.filter(Boolean).length+'/'+d.rooms.length+' placés';
 panel(preview?r.title:titleAt(k),'<p class="panel-intro14">Courrier du jour : feuilleton illustré de 7 jours (Les quais &amp; Le dernier tram), distinct du Défi du jour.</p>'+(preview?'<div class="ticketScene13"></div>':'')+'<div class="postBody98">'+(preview?'<svg class="car13" viewBox="0 0 100 110">'+car13(0,15)+'</svg>':stamp98(k))+'<small>'+r.title+' · J'+n+' / 7<br>'+levelNames[d.level]+' · '+d.rooms.length+' personnages</small><p>'+(preview?'Un billet a glissé sous la porte. Ouvrir ce premier pli lance la semaine du tram, puis une lettre arrive chaque jour et reste disponible.':d.chapter[6])+'</p></div>'+
 (done?primary('album98:'+r.order,title)+wide('open:'+k,'Relire le bilan')+wide('again98:'+k,'Rejouer ce dossier'):primary(preview?'startTram':'go98:'+k,title))+
 wide('albums13','Mes albums')+return13()+(profile.mail.open>1&&!trail13.length?wide('back98:'+r.order,'Courriers précédents'):'')+wide('free','Autre difficulté · Jeu libre'))
 Object.assign(dlg.querySelector('.postBody98').dataset,{letter:d.id,card:owner})
}
function counts13(r){
 const n=profile[r.calendar]?.open||0,z=r.keys.filter(k=>profile.games[k]?.record).length;
 return '✉ '+n+' pli'+(n===1?' disponible':'s disponibles')+' · ✓ '+z+' timbre'+(z===1?' gagné':'s gagnés')
}
function albums13(){
 view13={kind:'albums',card:owner};
 panel('Mes albums',routes13.map(r=>btn('album98:'+r.order,'<b>'+r.title+'</b>'+(r.order?plan13():panorama98())+'<span>'+counts13(r)+'</span>','cover13')).join('')+return13())
}
function album98(i=0){
 const r=routes13[i],m=profile[r.calendar],z=r.keys.filter(k=>profile.games[k]?.record).length;
 view13={kind:'album',k:i,card:owner};
 let body='<p class="panel-intro14">Courrier du jour : feuilleton illustré de 7 jours (Les quais &amp; Le dernier tram), distinct du Défi du jour.</p><p><b>◆ Album ouvert · '+r.title+'</b><br>'+counts13(r)+'</p>'+(i?plan13():panorama98());
 if(!m)body+=eligible13()?primary('letter98:'+tram13[0],'Découvrir le billet'): '<p>Premier billet le '+plus98(profile.mail.start,7).split('-').reverse().join('/')+', même si les quais restent à explorer.</p>';
 if(i&&z>=3)body+=ticket13(z===7);
 if(!i&&z>=3)body+='<article class="card98">Vous avez déjà trois morceaux du quai. Si vous les posez contre la vitre, vous verrez les lampes se répondre. Je laisse la mienne allumée.<br>— Rose, à la veille des départs</article>';
 if(!i&&z===7)body+='<p>La grande horloge est arrêtée à minuit. Sous son cadran, on reconnaît la lucarne du bureau des pilotes. C’est de là que les sept lettres sont parties, à bord du premier bac.</p>';
 if(z===7)body+=primary(i?'tramView':'port99','Voir en grand')+wide('display:'+(i?16:14),i?'Exposer la plaque':'Exposer le panorama');
 else if(m)body+='<p>'+(i?'Trois haltes pour le billet de Rose, sept pour la plaque.':'Trois timbres ouvrent une carte postale. Sept forment le panorama du port.')+'</p>';
 if(m)body+=r.keys.slice(0,m.open).reverse().map(k=>wide('letter98:'+k,'J'+CAT[k].day+' · '+titleAt(k)+'<br><small>'+levelNames[CAT[k].level]+' · '+state96(k)+'</small>')).join('');
 panel(r.title,body+return13()+wide('albums13','Mes albums'))
}
function postAction98(a,b){
 switch(a){
  case 'post98':trail13=[];gesture('paper',false);later(210,()=>gesture('paper',false));renew98(true);if(home)render();letter98(proposal13());break;
  case 'startTram':if(!eligible13()||profile.tram||view13?.card!==owner||!dlg.open||view13.k!==tram13[0])break;
   profile.tram={id:tramSeries,start:civil98(),open:1};started=true;save();closePanel();openCase(tram13[0]);break;
  case 'myLetter':trail13=[];if(letters98.includes(idx))letter98(idx);break;
  case 'back13':back13();break;
  case 'albums13':push13();albums13();break;
  case 'album98':case 'back98':if(profile.mail){if(dlg.open)push13();else trail13=[];album98(b===undefined?route13(idx).order:+b)}break;
  case 'letter98':push13();letter98(+b);break;
  case 'port99':case 'tramView':{
   const i=+(a==='tramView');if(!summary(profile).won[routes13[i].prize])break;
   if(dlg.open)push13();else trail13=[];
   panel(i?'Le dernier tram':'Le port de Valbrume',(i?'<div class="plate13">'+plaque13()+'</div>'+ticket13(true):'')+'<div class="port99" tabindex="0">'+(i?plan13():panorama98(true))+'</div>'+primary('album98:'+i,'Relire la correspondance')+wide('home','Retour au bureau'));break}
  case 'go98':if(letters98.includes(+b)&&available(+b)){closePanel();openCase(+b)}break;
  case 'again98':if(letters98.includes(+b)&&state96(+b)==='Classé')panel('Rejouer ce courrier ?', '<p>Votre timbre et vos résultats resteront dans l’album.</p>'+primary('repeat98:'+b,'Rejouer')+wide('close','Annuler'));break;
  case 'repeat98':if(letters98.includes(+b)&&state96(+b)==='Classé'){closePanel();openCase(+b);act('again')}break;
  default:return false;
 }
 return true
}
function end98(report=summary(profile)){
 const first=S.record.run===S.run,i=route13(idx).order,z=(i?report.tram:report.port).size;
 const join=first&&!S.notice?.presented&&!blocked;
 return '<div class="reward98'+(join?' join99':'')+'">'+stamp98(idx)+'<span>'+(first?(i?'Halte révélée':'Timbre obtenu'):'Déjà classé')+' · '+titleAt(idx)+'<br>'+z+' / 7'+(first&&z===3?(i?' · Billet de Rose':' · Carte postale disponible'):'')+'</span></div>'+primary('album98:'+i,'Voir mon album')+wide('home','Bureau')
}
let rollover98;
function schedule98(){
 clearTimeout(rollover98);
 const now=new Date(),tomorrow=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
 rollover98=setTimeout(()=>{refresh98();schedule98()},Math.max(1,tomorrow-now+1))
}
let pending99;
function refresh98(){
 clearTimeout(pending99);
 if(document.hidden||blocked)return;
 if(busy||switching||writes13){pending99=setTimeout(refresh98,80);return}
 const changed=renew98();
 if(ville16&&changed){garde16();peint16(document.activeElement?.dataset.ville)}
 if(home){
  const door=root.querySelector('.mail98');
  if(door){
   const tmp=document.createElement('template');tmp.innerHTML=door98();
   if(tmp.content.firstChild.innerHTML!==door.innerHTML)door.innerHTML=tmp.content.firstChild.innerHTML
  }
 }
}
