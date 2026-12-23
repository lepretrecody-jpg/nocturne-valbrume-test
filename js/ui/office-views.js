/* NOCTURNE · La minute absente — Vues Bureau, Carrière et Récompenses (1.0.0) */
function freshGame153(){const g=fresh(CAT[0],engines[0]);if(g&&g.prefs)g.prefs.vibe=true;return g}
function office(){
 const c=profile.card,rec=recommend(profile,CAT),{z,kind,k,guard,pin,goal}=rec,r=z.grade,join=!c.joined,list=c.list;
 const freshAwards=Object.keys(z.won).filter(id=>!c.seen.includes(id)).length;
 const action=kind==='choice'?'library94':kind==='master'?'challenge:'+goal.art:k===idx?'start':'open:'+k;
 const label={discover:'Découvrir une affaire',ending:'Reprendre la conclusion',resume:'Reprendre',campaign:join?'Commencer la campagne':z.n?'Affaire suivante':'Ouvrir le dossier',bonus:'Enquêter à la douane',watch:'Commencer la garde',master:'Voir le défi',choice:'Choisir une relecture'}[kind];
 const active17=profile.games[k],n17=k==null?0:layout(k,active17).rooms.length;
 const badge={discover:modeName(k),ending:'Conclusion · '+modeName(k),resume:modeName(k),bonus:'Affaire bonus',watch:'Garde courte',master:goal?.name,choice:z.total===CAT.length?'Toutes les affaires classées':'Archives ouvertes',campaign:k==null?'':tag(k)+' · '+modeName(k).split(' · ').pop()}[kind];
 const advice=kind==='master'?goal:pin?.k===null?goal:pin;
 const q=c.summary,arrived=q&&q.presented&&!c.update11&&!q.returned&&!blocked&&(q.rank||q.earned.length);
 
 const campDone=campaignIds.filter(id=>profile.games[idIndex.get(id)]?.record).length;
 const freeDone=freeKeys.filter(i=>profile.games[i]?.record).length;
 const watchDone=watchIds.filter(id=>profile.games[idIndex.get(id)]?.record).length;
 const soundOn=Boolean(S?.prefs?.sound);
 const soundIco=soundOn?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8L13 5.4v13.2l-4.7-4.1H4.5z" fill="currentColor"/><path d="M16.2 8.7a4.8 4.8 0 0 1 0 6.6M18.6 6.3a8.2 8.2 0 0 1 0 11.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8L13 5.4v13.2l-4.7-4.1H4.5z" fill="currentColor" opacity="0.82"/><path d="M16.2 9.2l4.6 5.6M20.8 9.2l-4.6 5.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
 const soundBtn=btn('toggleSound14',soundIco+'<span class="sound-lbl14">'+(soundOn?'Ambiance : Activée':'Ambiance : Coupée')+'</span>','sound-pill14 office-sound14'+(soundOn?' is-on':''),'aria-pressed="'+(soundOn?'true':'false')+'" aria-label="'+(soundOn?'Ambiance : Activée — couper le son':'Ambiance : Coupée — activer l’ambiance sonore')+'"');

 return `<section class="office salon17 ${list?'asList':''} ${r>=2?'lit':''} ${r>=3?'gilt':''} ${arrived?'arrive stage'+(q.rank||0):''}">
 <div class="view"><header>${btn('roster','Carrières','','aria-label="Changer de carrière locale"')}<h1>NOCTURNE${btn('ville','Plan de Valbrume')}</h1><span class="office-hdr-right14">${soundBtn}${btn('view',list?'Vue bureau':'Vue liste','','aria-label="Basculer entre la vue illustrée du bureau et la vue liste compacte"')}</span></header>
 ${!list&&complete()&&r<5?'<div class="wallclock">'+badgeArt(2)+'</div>':''}
 ${scenery11(r)}
 ${btn('identity',photo({...c,name:typeof getUnifiedPseudo3==='function'?getUnifiedPseudo3():(join?'Inspecteur':c.name)})+'<span><small>'+emblems[c.badge]+' '+(ranks[r][1])+'</small><strong>'+escapeName(typeof getUnifiedPseudo3==='function'?getUnifiedPseudo3():(join?'Inspecteur':c.name))+'</strong><em>'+(c.title>=0&&c.title!==r?ranks[c.title][1]:join?'Personnaliser · facultatif':'Modifier ma carte')+'</em></span>'+(r>=3?'<b class="sealim">'+seals[c.seal]+'</b>':''),'identity')}
 ${c.shelf.some(Boolean)?shelf(c,list,Object.keys(z.won).length):''}
 ${!list&&r>=4?'<span class="letterbox" role="img" aria-label="Coffret d’archives"></span>':''}
 ${door98(z)}
 </div><div class="desk">
 ${btn('career11',path11(z),'progress')}
 <div class="owlinks mainModes">${btn('campaign','<strong>Campagne</strong><small>Histoire · '+campDone+' / '+campaignIds.length+'</small>','mode-tab14')+btn('free','<strong>Jeu libre</strong><small>6×6 à 9×9 · '+freeDone+' / '+freeKeys.length+'</small>','mode-tab14')+btn('watch','<strong>Gardes</strong><small>Courtes · '+watchDone+' / '+watchIds.length+'</small>','mode-tab14')}</div>
 <div class="folder">${btn(action,'<small>'+badge+(kind==='resume'?' · '+active17.hist[active17.at].p.filter(Boolean).length+'/'+n17+' placés':kind==='ending'?' · '+(active17.page+1)+'/5':n17?' · '+n17+' × '+n17:'')+'</small><strong>'+(k==null?'Valbrume':titleAt(k))+'</strong><b>'+label+'　›</b>','papier17')}${advice?btn('award:'+advice.art,'◆ '+pursuit(advice,c),'objective'):pin?btn('award:'+pin.art,pursuit(pin,c),'objective'):''}</div>
 <div class="owlinks subModes14">${btn('archive','<strong>Archives</strong><small>Rejouer & indices</small>','mode-tab14')+btn('cabinet','<strong>Vitrine'+(freshAwards?' · '+freshAwards:'')+'</strong><small>Objets & trophées</small>','mode-tab14'+(freshAwards?' has-fresh14':''))+btn('ledger','<strong>Registre</strong><small>Temps & bilans</small>','mode-tab14')}</div>
 ${chapterDoor()}
 ${z.n===chapterIds.length?wide('cabinet',(Object.keys(rec.goals).length?Object.keys(rec.goals).length+' distinction'+(Object.keys(rec.goals).length>1?'s':'')+' à obtenir':'Vitrine complète')+' · '+(profile.games[12]?.record?'Bonus classé':'Bonus disponible')):''}
 ${complete()&&k!==12?wide('open:12',profile.games[12]?.record?'Clé de cuivre · Scellés':'✉ Affaire bonus · La salle des scellés'):''}
 ${kind!=='master'&&pin?.k===null&&goal?wide('award:'+goal.art,'Autre objectif · '+goal.name):''}
 <div class="footline">${btn('cover3','‹ Couverture','plain cover3-back','aria-label="Retour à l’écran d’ouverture"')}${btn('settings','Réglages','plain')}${btn('storage','Sauvegardes','plain')}<span id="offline">${offline||'Version 1.0.0'}</span></div>
</div></section>`
}
function identity(create=false){
 let c=create?newCard():profile.card,z=create?{grade:0}:summary(profile);
 panel(create?'Nouvelle carrière':'Carte professionnelle',
 '<div class="form93"><label for="alias">Pseudonyme · 1 à 20 caractères</label><input id="alias" autocomplete="off" type="text" value="'+(create?'':escapeName(c.joined?c.name:(typeof getUnifiedPseudo3==='function'?getUnifiedPseudo3():'Inspecteur')))+'" placeholder="Inspecteur"><div role="alert" id="err93"></div>'+
 '<fieldset><legend>Portrait</legend><div class="choices">'+rep(6,i=>'<label><input type="radio" name="face" value="'+i+'" '+(c.face===i?'checked':'')+' aria-label="Portrait '+(i+1)+'">'+photo({face:i})+'</label>')+'</div><label><input type="radio" name="face" value="-1" '+(c.face<0?'checked':'')+'>Mes initiales</label></fieldset>'+
 '<label>Insigne<select id="badge">'+emblems.map((t,i)=>opt(i,c.badge,t+' '+['Étoile','Ancre','Tour'][i])).join('')+'</select></label>'+
 '<label>Titre<select id="title">'+opt(-1,c.title,'Grade actuel')+ranks.slice(0,z.grade+1).map((r,i)=>opt(i,c.title,r[1])).join('')+'</select></label>'+
 (z.grade>=3?'<label>Sceau<select id="seal">'+seals.map((s,i)=>opt(i,c.seal,s+' '+['Diamant','Soleil','Feuille'][i])).join('')+'</select></label>':'')+
 primary('sign:'+Number(create),create?'Créer et activer':'Signer ma carte')+'<p>Sur cet appareil uniquement. Aucun compte requis.</p></div>')
}
let cards=[],placeSlot=-1;
async function roster(){
 if(!db)return storage();
 cards=await localCards();
 panel('Carrières locales','<p class="panel-intro14">Créez plusieurs profils de sauvegarde indépendants sur cet appareil.</p><p>Carte active · '+escapeName(typeof getUnifiedPseudo3==='function'?getUnifiedPseudo3():profile.card.name)+'</p>'+cards.map(([id,x],i)=>wide('switch:'+i,photo(x.card)+escapeName(x.card.name)+'<br>'+ranks[summary(x).grade][1]+' · '+titleAt(x.active),'other')).join('')+primary('newcard','Nouvelle carrière')+wide('storage','Importer ou exporter')+wide('erase','Supprimer la carte active'))
}
function fair(){
 panel('Temps et aides','<p>La progression de grade reste entière avec toutes les aides. Les diagnostics, la vérification d’un plan, une orientation, une explication ou une pose conseillée comptent dès leur révélation, même après annulation.</p><p>Croix, refus mécaniques, guide, zoom, notes, épinglage et inspection restent libres.</p><p>Le temps actif inclut la lecture et les panneaux. Revenez au bureau pour faire une pause. Une interruption non mesurable exclut seulement le record. Recommencer après avoir vu le plan termine la découverte.</p><p>Montre · première découverte sans aide, une accusation. Moins de 4, 6, 9 ou 12 minutes pour 6, 7, 8 ou 9 cases de côté. Barème 2 · '+titleAt(idx)+' · '+fmt(rate(D.id,D.version))+'. Aucun compte à rebours.</p>'+wide('hide',profile.card.hide?'Afficher mes temps':'Masquer mes temps')+primary('close','Compris'))
}
function performanceLine(r){
 const a=r.support||[];
 let help=!r.protocol?'Assistance inconnue':!r.assisted?'Sans aide':!a.length||a.includes('unknown')?'Assistance utilisée':a.length===1&&['diagnostic','verification'].includes(a[0])?'Une vérification utilisée':a.map(k=>supportLabels[k]).join(', ');
 return (profile.card.hide?'':fmt(r.ms)+(r.protocol&&r.reliable?'':' non certifié')+' · ')+help+(r.hints?' · '+r.hints+' aide'+(r.hints>1?'s':''):'')+' · '+r.tries+' accusation'+(r.tries>1?'s':'')
}
function collection(slot=-1){
 placeSlot=slot;
 const c=profile.card,{z,goals}=recommend(profile,CAT);
 panel(slot<0?'Vitrine':'Étagère · place '+(slot+1),(slot<0?'<p class="panel-intro14">Vos distinctions et souvenirs d’enquêtes : exposez jusqu’à trois objets dans votre bureau.</p>':'')+(slot>=0&&c.shelf[slot]?wide('clearSlot','Retirer de l’étagère et garder en vitrine'):'')+['Parcours','Maîtrise'].map(category=>'<h3>'+category+'</h3>'+awards.filter(a=>a.category===category&&(slot<0||z.won[a.id])).map(a=>{
 let w=z.won[a.id],progress=a.target>1?' · '+(z.tally[a.id]||0)+' sur '+a.target:'';
 let info=w?(c.seen.includes(a.id)?'Acquis':'Nouveau')+' · '+a.item:(goals[a.id].k===null&&!goals[a.id].later?goals[a.id].rule:shortRules[a.id])+progress;
 return wide((slot>=0?'put:':'award:')+a.art,badgeArt(a.art,!w)+'<span><b>'+a.name+'</b><br>'+info+'</span>','medal')
 }).join('')).join('')+(slot>=0&&!Object.keys(z.won).length?'<p>Votre premier tampon prendra place ici après une résolution du chapitre.</p>':'')+wide('manage','Organiser l’étagère')+wide('fair','Comprendre les conditions')+primary('close','Continuer'))
}
function detail(i){
 let a=awards[i],{z,goals,goal}=recommend(profile,CAT),w=z.won[a.id],c=profile.card,p=goals[a.id],exposed=c.shelf.indexOf(a.id);
 if(w&&!c.seen.includes(a.id)){c.seen.push(a.id);save();if(home)render()}
 panel(a.name,'<div class="showpiece">'+badgeArt(i,!w)+'<h3>'+a.item+'</h3></div>'+(i>=17&&i<=18&&w?'<article class="letter">'+(i===17?'Trois petits trous dans mon billet. Pour la première fois cet hiver, la cabine est remontée pleine. Je vous confie le poinçon.':'J’ai vu votre lumière depuis le quai. Gardez cette lanterne près de la fenêtre, elle me montrera le chemin du retour.')+'<br>— Rose</article>':'')+(i===16&&w?wide('tramView','Voir en grand'):'')+'<p>'+a.text+'</p>'+
 (w?'<p>'+(w.legacy?'Rétabli depuis les dossiers classés · ordre inconnu':titleAt(w.k)+' · '+whenWon(w.r)+'<br>'+performanceLine(w.r))+'</p>'+(w.old&&i===11&&!c.hide?'<p>Ancien record · '+exactTime(w.old.ms)+'</p>':'')+wide('display:'+i,exposed>=0?'Déplacer · place '+(exposed+1):'Exposer sur l’étagère')+(exposed>=0?wide('removePrize:'+i,'Retirer et garder en vitrine'):''):
 '<p>'+(a.target>1?(z.tally[a.id]||0)+' sur '+a.target+' · ':'')+pursuit(p,c)+'</p>'+
 (p.k!==null?wide('challenge:'+i,p.replay?'Préparer la relecture':'Ouvrir cette affaire'):goal?wide('award:'+goal.art,'Autre objectif · '+goal.name):'')+
 (p.k!==null||c.pin===a.id?wide('pinGoal:'+i,c.pin===a.id?'Retirer l’objectif':'Épingler cet objectif'):''))+
 (i>=6?wide('fair','Temps et aides'):'')+wide('cabinet','Vitrine')+primary('close','Continuer'))
}
function exhibition(i){
 const a=awards[i],c=profile.card,from=c.shelf.indexOf(a.id);
 panel(a.item,'<p>'+ (from<0?'Choisissez une place.':'Objet exposé en place '+(from+1)+'.')+' Les objets retirés restent dans la vitrine.</p>'+c.shelf.map((id,k)=>{
 let item=byID(id);
 return btn('placePrize:'+k+'-'+i,(item?badgeArt(item.art):'<b>＋</b>')+'<span>Place '+(k+1)+' · '+(item?.item||'Libre')+'<br>'+(from===k?'Ici':id?from<0?'Remplacer':'Échanger':'Déposer ici')+'</span>','wide medal',from===k?'disabled':'')
 }).join('')+(from>=0?wide('removePrize:'+i,'Retirer et garder en vitrine'):'')+wide('close','Annuler'))
}
function prepareChallenge(i){
 const a=awards[i],g=recommend(profile,CAT).goals[a.id];
 if(!g||g.k===null)return detail(i);
 if(!g.replay){closePanel();openCase(g.k);return}
 panel(a.name,'<p>'+pursuit(g,profile.card)+'</p><p>Une nouvelle tentative conservera vos résultats et vos souvenirs. Le plan utilisé sera la variante '+CAT[g.k].version+'.</p>'+primary('beginChallenge:'+i,'Confirmer la relecture')+wide('close','Retour'))
}
function ledger(){
 const z=summary(profile);
 panel('Registre','<p class="panel-intro14">Vos statistiques détaillées, meilleurs temps certifiés et historique des affaires.</p>'+totals11(z)+wide('career11','Ma carrière')+wide('post98','Courrier du jour · '+z.letters.size+' / 14')+registry()+wide('fair','Temps et aides')+wide('cabinet','Choisir un objectif')+CAT.map((d,k)=>{
  if(!available(k))return '';
  const g=profile.games[k];
  return '<h3>'+titleAt(k)+'</h3>'+(!g?.results.length?'<p>'+(g?'En cours':'À découvrir')+'</p>':g.results.map((r,j)=>'<p><b>'+(j?'Relecture '+j:'Première résolution')+'</b> · '+(r.variant?'v'+r.variant+' · '+r.width+' × '+r.width:'Variante inconnue')+'<br>'+whenWon(r)+' · '+performanceLine(r)+(z.best[d.id+'/'+r.variant]===r&&!profile.card.hide?'<br>✦ Meilleur temps admissible':'')+'</p>').join(''))+(g?wide('open:'+k,'Ouvrir · '+titleAt(k)):'')
 }).join('')+primary('close','Fermer'))
}
function officeAction(a,b){
 let i=+b,c=profile.card;
 function changed(){started=true;save();closePanel();render()}
 switch(a){
 case 'objet12':objet12(i);break;
 case 'career11':career11();break;
 case 'rewards11':rewards11();break;
 case 'custom11':{
  const k=campaignIds.map(id=>idIndex.get(id)).find(k=>!profile.games[k]?.record);
  panel('Douane',available(customKey)?wide('open:'+customKey,titleAt(customKey)):('<p>Terminez les cinq affaires de campagne pour ouvrir la douane.</p>'+primary('open:'+k,titleAt(k)) )+wide('career11','Ma carrière'));break}
 case 'identity':identity();break;
 case 'newcard':identity(true);break;
 case 'roster':roster();break;
 case 'switch':changeCard(cards[i][0]);break;
 case 'copyCard':changeCard(cardKey(),pending);break;
 case 'erase':panel('Supprimer '+escapeName(c.name)+' ?', '<p>Tous les dossiers et les copies locales de cette carte seront effacés. Exportez-les avant de continuer.</p>'+wide('export','Exporter en JSON')+'<label for="verify">Recopiez le nom exact</label><input type="text" id="verify" autocomplete="off"><p role="alert" id="err93"></p>'+wide('destroy','Supprimer définitivement')+primary('close','Annuler'));break;
 case 'destroy':
 if($('#verify').value!==c.name){$('#err93').textContent='Le nom ne correspond pas.';break}
 if(cards.length)changeCard(cards[0][0],null,true);else changeCard(cardKey(),{schema:5,active:0,games:{0:freshGame153()},card:newCard()},true);break;
 case 'sign':{
 let name=$('#alias').value.normalize('NFC').trim();
 if(!visible(name)){$('#err93').textContent='Choisissez un nom de 1 à 20 caractères, sans symbole spécial.';$('#alias').focus();break}
 let entry={name,joined:true,badge:+$('#badge').value,seal:+($('#seal')?.value||0),title:+$('#title').value,face:+$('input[name=face]:checked').value};
 if(i)changeCard(cardKey(),{schema:5,active:0,games:{0:freshGame153()},card:{...newCard(),...entry}});
 else{Object.assign(c,entry);if(typeof syncProfileFromCard3==='function')syncProfileFromCard3(c);changed()}break}
 case 'view':c.list=!c.list;changed();break;
 case 'mail':letters();break;
 case 'cabinet':collection();break;
 case 'ledger':ledger();break;
 case 'hide':c.hide=!c.hide;changed();fair();break;
 case 'fair':fair();break;
 case 'slot':if(c.shelf[i]==='terminus'){postAction98('tramView');break}if(c.shelf[i]==='harbour'){postAction98('port99');break}if(c.shelf[i])detail(byID(c.shelf[i]).art);else if(!Object.keys(summary(profile).won).length)panel('Classez une affaire pour lancer votre collection','<p>Classez une affaire du volume I pour recevoir votre premier tampon, ou trois affaires libres pour gagner la boussole.</p><p>Dans la vitrine, choisissez votre trophée puis « Exposer sur l’étagère » et sélectionnez une place.</p>'+wide('cabinet','Voir la vitrine')+primary('close','Retour au bureau'));else collection(i);break;
 case 'award':detail(i);break;
 case 'pinGoal':c.pin=c.pin===awards[i].id?null:awards[i].id;changed();break;
 case 'display':exhibition(i);break;
 case 'library94':panel('Choisir une relecture',CAT.map((d,k)=>available(k)?wide('open:'+k,titleAt(k)):'').join(''));break;
 case 'pickPrize':panel('Choisir un objet',notice().earned.map(id=>{const a=byID(id);return wide('display:'+a.art,badgeArt(a.art)+a.item,'medal')}).join('')+wide('close','Retour'));break;
 case 'challenge':prepareChallenge(i);break;
 case 'beginChallenge':{
  const q=recommend(profile,CAT).goals[awards[i].id];
  if(q?.replay&&profile.games[q.k]?.phase==='end'){closePanel();openCase(q.k);act('again')}
  break}
 case 'removePrize':{const k=c.shelf.indexOf(awards[i].id);if(k>=0)c.shelf[k]=null;changed();msg('L’objet reste dans votre vitrine.');break}
 case 'placePrize':[placeSlot,i]=b.split('-').map(Number);
 case 'put':
 if(c.shelf[placeSlot]&&c.shelf[placeSlot]!==awards[i].id){panel('Modifier cette place ?', '<p>'+byID(c.shelf[placeSlot]).item+' laissera sa place à '+awards[i].item+'. Les deux objets restent acquis.</p>'+primary('confirm13:'+placeSlot+'-'+i,'Confirmer')+wide('display:'+i,'Annuler'));break}
 case 'confirm13':{
 if(a==='confirm13')[placeSlot,i]=b.split('-').map(Number);
 if(!summary(profile).won[awards[i]?.id]||![0,1,2].includes(placeSlot))break;
 let id=awards[i].id,old=c.shelf.indexOf(id);
 if(old>=0)c.shelf[old]=c.shelf[placeSlot];c.shelf[placeSlot]=id;changed();break}
 case 'clearSlot':c.shelf[placeSlot]=null;changed();break;
 case 'manage':panel('Étagère',c.shelf.map((id,k)=>wide('alter:'+k,'Place '+(k+1)+' · '+(byID(id)?.item||'Libre'))).join(''));break;
 case 'alter':if(c.shelf[i])exhibition(byID(c.shelf[i]).art);else if(!Object.keys(summary(profile).won).length)panel('Classez une affaire pour lancer votre collection','<p>Classez une affaire du volume I pour recevoir votre premier tampon, ou trois affaires libres pour gagner la boussole.</p><p>Dans la vitrine, choisissez votre trophée puis « Exposer sur l’étagère » et sélectionnez une place.</p>'+wide('cabinet','Voir la vitrine')+primary('close','Retour au bureau'));else collection(i);break;
 default:return false;
 }
 return true
}
function notice(){
 return profile.card.summary?.run===S.run?profile.card.summary:S.notice
}
function afterPaint(){
 if(blocked||busy||switching)return;
 news11();
 const q=home?profile.card.summary:notice();
 if(!q)return;
 if(home&&!q.returned&&!Object.values(profile.games).some(g=>g.run===q.run&&g.phase==='end'&&g.page<4)){q.returned=true;save()}
 if(!home&&S.phase==='end'&&S.page===4&&!q.presented){
  const stamp=!!root.querySelector('.seal95.new');
  q.presented=true;
  if(S.notice)S.notice.presented=true;
  save();if(stamp)gesture('seal')
 }
}
function bilan(){
 const z=summary(profile),rec=notice(),items=rec?rec.earned.map(byID):[],rank=rec?.rank?ranks[rec.rank]:null,first=rec&&!rec.presented&&!blocked;
 const delta=rec&&rec.from!==rec.to?rec.from+' → '+rec.to+(rec.rank?' · '+rankLines[rec.rank]:' affaires classées'):'';
 const promotion=rank?(first?'Vous devenez '+rank[1]+'.':'Promotion obtenue lors de cette affaire · '+rank[1])+'<br>'+rank[2]+' au bureau.':target(z);
 const r=S.results.at(-1),firstRun=S.record?.run===S.run;
 const improved=!firstRun&&r?.protocol&&z.best[S.id+'/'+r.variant]?.run===r.run&&S.results.some(o=>o.run!==r.run&&o.variant===r.variant&&o.protocol&&o.reliable&&!o.assisted&&o.tries===1&&o.ms>r.ms);
 const label=firstRun?'Première résolution':improved?'Rejeu · record amélioré':'Rejeu';
 return '<small>'+titleAt(idx)+' · '+label+'</small><div class="seal95 '+(first?'new':'')+'">'+badgeArt(0)+'</div><h2 class="caseClosed">Affaire classée</h2><div class="duo99">'+face(E.duo(current().p)[0])+' '+names[E.duo(current().p)[0]]+' · '+D.victim+' '+face(N-1)+'</div><div class="report93 '+(first?'debut12':'')+'">'+(delta?'<b class="gain12">'+delta+'</b><br>':'')+'<span class="grade12">'+(blocked?'En mémoire seulement · sauvegarde à réessayer':promotion)+'</span>'+
 (idx===12?'<br>Souvenir de la douane · clé de cuivre.':'')+'</div>'+
 (items.some(a=>a.id==='all')?'<p>Volume I achevé · Une lettre de Rose vous attend.</p>':'')+
 (items.length||rank||D.mode==='courrier'?wide('rewards11','Voir mes récompenses'+(items.length?' · '+items.map(a=>a.name).join(' · '):'')):'')+
 (D.mode?end96(z):(idx<4?primary('open:'+(idx+1),'Affaire suivante · '+titleAt(idx+1)):idx===4?(idIndex.has('valbrume-013')?primary('open:'+idIndex.get('valbrume-013'),'Affaire suivante · '+titleAt(idIndex.get('valbrume-013')))+wide('epilogue','Lire l’épilogue'):primary('epilogue','Lire l’épilogue')):primary('watch','Affaires de garde'))+wide('home','Voir mon bureau'))+
 '<div>'+performanceLine(S.results.at(-1))+'</div>'+wide('replay','Revoir la conclusion')+wide('reset','Rejouer ce dossier')
}

// The career is derived from results. Stories retain their own prerequisites.
const rankLines=['La clé tourne dans la serrure.','Votre nom est sur la porte.','Une lampe veille sur le quai.','Votre sceau fait foi.','Les rapports sont à l’abri.','Votre signature fait école.','Le port entre dans le bureau.','Les pages sont reliées.','La ville vous rend hommage.'];
const volumeLetter='<article class="letter"><small>Volume I · Achevé</small><h3>Le dernier feuillet</h3>Les cinq dossiers et les sept gardes sont réunis. Au dos de la couverture, toute la brigade a signé. J’ai gardé le coin du bas pour vous. — Rose</article>';
function count11(z){return z.total+' affaire'+(z.total===1?'':'s')+' classée'+(z.total===1?'':'s')}
function target(z){
 const next=ranks[z.grade+1];
 return next?'Encore '+(next[0]-z.total)+' pour devenir '+next[1]:'Tous les grades obtenus · '+(z.total===CAT.length?'Toutes les affaires classées':(CAT.length-z.total)+' affaires à découvrir')
}
function path11(z){
 const [n]=ranks[z.grade],next=ranks[z.grade+1];
 return '<span class="line11"><b>'+count11(z)+'</b><span>Carrière ›</span></span>'+(next?'<span class="bar"><i style="width:'+100*(z.total-n)/(next[0]-n)+'%"></i></span><span class="line11"><span>'+next[2]+'</span><b>Encore '+(next[0]-z.total)+'</b></span>':'<span class="gold11">✦ '+(z.total===CAT.length?'Toutes les affaires classées':'Tous les grades obtenus · '+z.total+'/'+CAT.length)+'</span>')
}
function scenery11(r){
 if(r<5)return '';
 return badge12(r,true)
}
function totals11(z){
 return '<p>'+count11(z)+' · '+ranks[z.grade][1]+'</p><p>Jeu libre '+z.free.size+'/'+freeKeys.length+' · Volume I '+z.n+'/'+chapterIds.length+'</p>'
}
function career11(){
 const z=summary(profile),next=ranks[z.grade+1],c=profile.card;
 const campDone16=campaignIds.filter(id=>profile.games[idIndex.get(id)]?.record).length;
 const groups=[['campaign','Campagne',campDone16,campaignIds.length],['watch','Gardes',z.watch.size,watchIds.length],['custom11','Douane',+z.credits.has(CAT[customKey].id),1],['free','Jeu libre',z.free.size,freeKeys.length],['tides','Marées',z.tides.size,tideKeys.length],['post98','Courrier',z.letters.size,letters98.length]];
 panel('Ma carrière','<div class="page11">'+totals11(z)+'<div class="next11">'+target(z)+(next?'<br><b>'+next[2]+'</b>':'')+'</div>'+btn('objet12:'+z.grade,badge12(z.grade,false)+'<span>Voir en grand<br><b>'+ranks[z.grade][2]+' ›</b></span>','souvenir12')+wide('mail','Lettres de Rose · Relire')+'<h3>Mes enquêtes</h3><div class="six11">'+groups.map(([a,t,n,m])=>btn(a,'<b>'+t+'</b><span>'+n+'/'+m+' ›</span>')).join('')+'</div><p>Chaque dossier compte une fois, même avec aide. Le volume I réunit la campagne et les gardes.</p><h3>Les grades</h3>'+ranks.map(([n,t,g],i)=>i<=z.grade?btn('objet12:'+i,'<strong>'+n+'</strong><span><b>'+t+'</b><br>'+g+'</span>›','step11 unlocked12 '+(i===z.grade?'here':'')):'<div class="step11"><strong>'+n+'</strong><span><b>'+t+'</b><br>'+g+'</span></div>').join('')+wide('ledger','Ouvrir le registre')+'</div>')
}
function letters(){
 const z=summary(profile);
 panel('Lettres de Rose',wide('career11','Ma carrière')+(z.n===chapterIds.length?volumeLetter:'')+ranks.slice(0,z.grade+1).reverse().map(([n,title,gift,t])=>'<article class="letter"><small>'+title+' · '+n+'</small><h3>'+gift+'</h3>'+t+(n===12?'<br>Signé · '+escapeName(profile.card.name):'')+'</article>').join('')+(profile.games[12]?.record?'<p>Clé de cuivre · Douane</p>':'')+wide('post98','Courrier du jour'))
}
function news11(){
 const c=profile.card;
 if(!home||coverView3!=='office'||busy||blocked||dlg.open||!c.update11||Object.values(profile.games).some(g=>g.phase==='end'&&g.page<4))return;
 const [a,b]=c.update11;
 panel('Votre carrière a été mise à jour','<p>Vos dossiers déjà classés comptent désormais dans toutes les catégories.</p><h3>'+ranks[b][1]+'</h3>'+ranks.slice(a+1,b+1).map(r=>'<p>✦ '+r[2]+'</p>').join('')+primary('close','Continuer')+wide('career11','Ma carrière'));
 delete c.update11;save()
}
function rewards11(){
 const q=notice();
 panel('Mes récompenses',(q?.rank?'<article class="letter"><h3>'+ranks[q.rank][1]+'</h3>'+ranks[q.rank][3]+'</article>':'')+(q?.earned||[]).map(id=>{const a=byID(id);return wide('award:'+a.art,badgeArt(a.art)+a.name,'medal')}).join('')+wide('mail','Lettres de Rose')+wide('cabinet','Ma vitrine')+primary('close','Retour au bilan'))
}

// Hand-drawn keepsakes. The same geometry is used in the office and the viewer.
function badge12(r,small){
 const id='vitrail'+r+(small?'s':'l');
 const grad=(key,a,b)=>'<linearGradient id="'+id+key+'" x2="0.35" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const c=k=>'url(#'+id+k+')',gold=c('g'),ink='#102431';
 const box=(x,y,w,h,fill,stroke='none',radius=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+radius+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
 const path=(d,f='none',s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const label=(title,size,y,color='#ffe0a4')=>'<text x="150" y="'+y+'" fill="'+color+'" text-anchor="middle" font-family="Georgia,serif" font-size="'+size+'">'+escapeName(title)+'</text>';
 const frame=box(0,0,300,206,'#4e2c1f','#170f0b',6)+box(5,5,290,196,gold,'#e1b870',4)+box(11,11,278,184,'#452e25','#7e4f29')+box(15,15,270,176,c('n'),'#f7d192');
 const sea=box(16,137,268,53,c('w'))+rep(36,i=>path('M'+(22+(i*59)%221)+' '+(140+i*13%45)+'h'+(i%6+1)*5,'none',i%3?'#3e7a89':'#eda35b',i%4?.7:1.6));
 const stars=rep(42,i=>'<circle cx="'+(23+(i*83+i*i*17)%250)+'" cy="'+(22+(i*23+i*i*13)%65)+'" r="'+(i%3?.6:1.2)+'" fill="#ecddbf"/>');
 const moon='<circle cx="221" cy="51" r="20" fill="#fff1cb"/><circle cx="229" cy="45" r="18" fill="#244055"/>';
 const city=stars+moon+path('M16 87Q60 57 115 89T205 86L284 72V139H16Z','#224757')+sea+
 rep(13,i=>{
  let x=17+i*20,y=97+i*37%24;
  return box(x,y,20,137-y,i%2?'#122330':'#182e3b')+path('M'+x+' '+y+'l10 -12 10 12Z','#0a1c29')+
  rep(4,j=>box(x+4+j%2*9,y+3+Math.floor(j/2)*8,4,5,(i+j)%3?'#ecab53':'#334756').replace('<rect','<rect class="window12" style="--i:'+i+'"'))
 })+path('M77 138V68H80L87 29L94 68H97V138Z','#0b1c29')+box(83,73,8,14,'#ffc877')+
 path('M17 154Q80 136 120 151T211 147L284 145V159H16Z','#091723')+
 path('M198 171H251L241 179H204ZM222 171V116L245 164H225Z','#091926')+path('M222 124L204 164H219Z','#ca9d68');
 const chart=box(16,16,268,174,'#e5c28a')+rep(9,i=>path('M'+(26+i*30)+' 16V190M16 '+(17+i*21)+'H284','none','#c99f66'))+
 path('M16 100L58 115L98 85L118 98L82 130L99 142L150 113L135 96L150 88L168 108L204 95Q215 51 185 16H240L232 65L264 105L284 98V190H16Z','#236070','#714831',2)+
 path('M21 127L61 141L84 154L127 155L192 122L241 119L273 139','none','#f0c77e',2).replace('<path','<path stroke-dasharray="6 5"')+
 '<g transform="translate(61 58)">'+rep(8,i=>'<g transform="rotate('+45*i+')">'+path('M0 -34L6 0H-6Z',i%2?'#75422b':'#1c3441')+'</g>')+'</g>'+label('LES QUAIS',14,54,ink);
 let art;
 if(r===8)art=city;
 if(r===7)art='<g transform="translate(72 25) rotate(-5 80 74)">'+box(0,0,155,163,'#351710','#0a141b',7)+box(1,1,153,154,c('b'),'#ad703e',6)+box(27,10,117,136,'none','#eab970',3)+box(32,15,107,126,'none','#b58851')+rep(5,i=>box(1,10+i*32,19,6,gold))+'<text x="85" y="52" text-anchor="middle" font-size="13" fill="#f3cf92">VALBRUME</text>'+path('M85 65L110 90L85 115L60 90Z','none','#edc783',2)+path('M85 74L93 90L85 106L77 90Z',gold)+'</g>';
 if(r===6)art=chart;
 if(r===5)art=path('M150 31L214 49V96Q209 144 150 170Q91 144 86 96V49Z',c('b'),gold,6)+label('V',79,126)+label('✦',17,59);
 if(r===4)art=box(57,66,186,88,'#572b1c',gold,6)+box(58,72,184,30,c('b'),gold,5)+box(132,94,36,33,gold,ink,4)+box(147,104,6,14,ink);
 if(r===3)art='<circle cx="150" cy="104" r="66" fill="'+c('b')+'" stroke="#cd844b" stroke-width="6"/>'+label(seals[profile.card.seal],76,130);
 if(r===2)art=box(145,66,10,92,gold)+path('M91 166L116 151H184L209 166Z',gold)+path('M122 37H178L215 100H85Z',gold,'#f5d490',3)+box(95,99,110,5,'#fff1c1')+'<circle cx="150" cy="107" r="10" fill="#fff6b8"/>';
 if(r===1)art=box(31,60,238,85,gold,ink,5)+box(38,67,224,71,'none','#89582b')+label(profile.card.name,Math.min(26,186/profile.card.name.length),111,ink);
 if(r===0)art='<circle cx="92" cy="103" r="30" fill="none" stroke="'+gold+'" stroke-width="12"/>'+path('M122 103H238M225 103V126M204 103V121','none',gold,12);
 return '<svg class="'+(small?'decor11':'grand12')+'" role="img" aria-label="'+ranks[r][2]+'" viewBox="-3 -3 306 212"><defs>'+grad('g','#fff1ac','#a76825')+grad('n','#091725','#386276')+grad('w','#234e60','#091824')+grad('b','#a34527','#401416')+'</defs>'+frame+art+'</svg>'
}
function objet12(i){
 if(!Number.isInteger(i)||i<0||i>summary(profile).grade)return;
 const [n,t,g,letter]=ranks[i];
 panel(g,'<div class="objet12">'+badge12(i,false)+'</div><article class="letter"><small>'+t+' · '+n+'</small><p>'+letter+'</p></article>'+wide('career11','Retour à ma carrière')+primary('close','Fermer'))
}

