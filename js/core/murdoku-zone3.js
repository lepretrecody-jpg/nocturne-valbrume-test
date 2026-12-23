function map(staticView = false, positions = null, overlay=null,live=null) {
  let { p, notes } = current();
  if (positions) p = positions;
  if (staticView) notes = {};
  let axes=occupied(p,moving),codes=codes14(names),[plaques,rail]=overlay||plaques14(p,notes,axes,staticView);
  const old=S.hist[S.at-1]?.p,latest=old?p.findIndex((c,i)=>c&&old[i]!==c):-1;
  if(live){
    if(live._plates!==plaques){live.querySelector('.plaques14').outerHTML=plaques;live._plates=plaques}
  }
  return (
    '<div class="map" style="--n:'+N+'"><div class="grid">' +
    '<div class="skin" data-skin="'+idx+'-'+D.version+'-'+N+'-'+S.clear+'">' +
    ((!staticView && root.querySelector('.game .skin[data-skin="'+idx+'-'+D.version+'-'+N+'-'+S.clear+'"]')) ? '' : plan()) + '</div>' + plaques +
    E.cells
      .map((c, k) => {
        let j = p.indexOf(c),
          m = notes[c] || 0,
          axis = !staticView && j<0 && E.open(c) && crossed(axes,c),
          labels = names
            .map((n, l) =>
              m & (1 << l) ? codes[l] : m & (1 << (N+l)) ? "×" + codes[l] : "",
            )
            .filter(Boolean);
        let content =
          (k < N ? "<i>" + c[0] + "</i>" : "") +
          (k % N ? "" : "<em>" + c[1] + "</em>") +
          (j >= 0
            ? face(j) + (zoomed&&!staticView?"":"<b>" + (names[j].length>5 && N>=7?codes[j]:names[j]) + "</b>")
            : !axis && labels.length
              ? "<strong>" +
                (labels.length > 2 ? "＋"+labels.length : labels.join("<br>")) +
                "</strong>"
              : "");
        if(axis)content+=crossInk;
        if(D.id==='pli-comptoir'&&E.room(c)===E.room('C3'))content+='<span class="quai14" aria-hidden="true">◆</span>';
        if(!staticView&&zoomed)content+='<span class="coord" aria-hidden="true">'+c+'</span>';
        let cls =
          "cell " + (E.obj(c)?.occupiable?"support ":"") +
          (explain.includes(c) ||
          (focusObject && (E.obj(c)?.kind === focusObject||E.room(c)===focusObject)) ||
          (S.mode === 3 && exam === c)
            ? "located "
            : "") +
          (axis && !staticView ? "axis "+(axes.rows[c[1]]!=null?"row14 ":"")+(axes.cols[c[0]]!=null?"col14 ":"")+(owners(axes,c).includes(latest)?"recent14 ":"") : "") +
          (!axis && m & (1<<(2*N)) ? "marked " : "") +
          (mark === c ||
          (!staticView && j >= 0 && j === (moving>=0?moving:S.sel)) ||
          (!explain.length &&
            S.phase === "end" &&
            S.page === 2 &&
            E.room(c) === E.room(p[N-1]))
            ? "target"
            : "");
        if(live){
          const el=live._cells[k],label=describe(c,axes,true)+(S.sel>=0?", sélection "+names[S.sel]:"")
          if(el.className!==cls)el.className=cls
          if(el._body17!==content){if(el._body17!==undefined||el.innerHTML!==content)el.innerHTML=content;el._body17=content}
          if(el.getAttribute("aria-label")!==label)el.setAttribute("aria-label",label)
          return ""
        }
        return staticView
          ? '<div class="' + cls + '">' + content + "</div>"
          : btn(
              "cell:" + c,
              content,
              cls,
              'aria-label="' +
                describe(c,axes,true) +
                (S.sel >= 0 ? ", sélection " + names[S.sel] : "") +
                '"',
            );
      })
      .join("") +
    "</div></div>"+(staticView?rail:"")
  );
}
function game() {
  let codes=codes14(names),i = S.sel,
    m = S.mode,
    p = current().p;
  const lastGrid=root.querySelector(".game .map"),key17=[idx,D.version,N,S.clear,zoomed,S.noLabels].join("/")
  const live=lastGrid&&lastGrid._key17===key17&&lastGrid.querySelector(".plaques14")?lastGrid:null
  const overlay=plaques14(p,current().notes,occupied(p,moving),false),grid14=map(false,null,overlay,live),border14=overlay[1];
  let html = `<section class="game ${D.black?"black15":""} ${D.hill&&!S.clear?"hauteur"+D.hill:""} ${D.mode==='courrier'&&!S.clear?(D.series?'tram':'lieu')+D.day:''} ${S.noLabels?"unnamed":""} ${N>=6?"expanded":""} ${zoomed?"zoomed":""}">${scene(idx,"panorama")}<div class="gameTitle"><small>${tag(idx)} · ${chapters[idx][2]}</small><h2>${titleAt(idx)}</h2></div><header>${retour16()?btn("retour16","‹ Plan","",'aria-label="Retour au plan"'):btn("home", "‹ Accueil","","aria-label=Accueil")}<span>${btn("clear", S.clear ? "Vue normale" : "Vue claire", "view", pressed(S.clear))}</span>${N>=6?btn("zoom",zoomed?"Ensemble":"Agrandir","zoom",pressed(zoomed)):""}${btn("files", "Dossier<br><small>" + count() + "/"+N+" placés</small>")}${zoomed?['Ouest','Nord','Sud','Est'].map((x,j)=>btn('pan:'+j,'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><path transform="rotate('+[-45,45,225,135][j]+' 12 12)" d="M19 19L5 5M5 17V5H17" stroke="#fce5b5" fill="none" stroke-linecap="round" stroke-width="2.5"/></svg>','pan','aria-label="Déplacer la vue vers '+['la gauche','le haut','le bas','la droite'][j]+'"')).join(''):''}</header>${N>=6?'<div class="viewport">'+grid14+'</div>':grid14}<div class="panel">${infoBar(border14)}<div class="clue" aria-live="polite">${notebook()}</div>
 <div class="row faces" style="--faces:${Math.ceil(N/2)}">${names.map((n, j) => btn("pick:" + j, face(j) + "<small class=code14 aria-hidden=true>"+codes[j]+"</small><span>"+n+"</span>", p[j] ? "done" : "", pressed(j === i) + ' style="touch-action:' + (S.prefs.drag ? "none" : "manipulation") + '"')).join("")}</div>
 <div class="row tools">${["Placer", "Crayon", "Exclure", "Examiner"].map((t, j) => (j === 2 && m === 2 ? btn("scope:0", "× " + (names[i] || "Un"), "", pressed(!S.all) + ' aria-label="Exclure pour ' + (names[i] || "une personne") + '"') + btn("scope:1", "× Tous", "", pressed(S.all) + ' aria-label="Exclure pour tous"') : btn("mode:" + j, t, "", pressed(m === j)+' aria-label="'+[t,"Crayon · noter une hypothèse","Exclure · marquer une impossibilité personnelle",t][j]+'"'))).join("")}</div>
 <div class="row tools">${btn("undo", "↶ Annuler", "", S.at ? "" : "disabled") + btn("redo", "↷<small>Rétablir</small>", "redo", 'aria-label="Rétablir" ' + (S.at < S.hist.length - 1 ? "" : "disabled")) + (p[i] ? btn("remove", "Retirer") : "") + btn("hint:1", "Aide") + (count() === N ? btn("accuse", "Reconstituer", "primary") : btn("rules", "Règles"))}</div></div></section>`;
  function index17(){
    const node=root.querySelector(".game .map")
    if(node){node._key17=key17;node._cells=node.querySelectorAll(".cell");node._plates=overlay[0]}
  }
  if (!root.querySelector(".game")) {
    root.innerHTML = html;index17();
    if(!S.clear&&!S.prefs.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      root.querySelector('.scene.panorama')?.animate?.([{opacity:.32},{opacity:1}],{duration:320,easing:'ease-out'});
    return;
  }
  let fragment = document.createElement("template");
  fragment.innerHTML = html;
  const freshMap=fragment.content.querySelector('.map')
  if(live&&freshMap)freshMap._live17=live
  reconcile(root.firstElementChild, fragment.content.firstElementChild);
  if(!live)index17();
}
function reconcile(node, next) {
  if(next._live17===node)return;
  if (node.nodeType===1 && node.dataset?.skin && node.dataset.skin===next.dataset?.skin && !next.childNodes.length) return;
  if (node.isEqualNode(next)) return;
  if (node.nodeType !== 1 || node.nodeName !== next.nodeName) {
    node.replaceWith(next);
    return;
  }
  for (let attr of Array.from(node.attributes))
    if (!next.hasAttribute(attr.name)) node.removeAttribute(attr.name);
  for (let attr of next.attributes)
    if (node.getAttribute(attr.name) !== attr.value)
      node.setAttribute(attr.name, attr.value);
  if (node.childNodes.length !== next.childNodes.length) {
    node.replaceChildren(...next.childNodes);
    return;
  }
  const newNodes = Array.from(next.childNodes);
  for (let j = 0; j < newNodes.length; j++)
    reconcile(node.childNodes[j], newNodes[j]);
}
function push(a) {
  S.hist = S.hist.slice(0, S.at + 1);
  S.hist.push(a);
  if (S.hist.length > 61) S.hist.shift();
  S.at = S.hist.length - 1;
  update();
}
function place(c, force = false) {
  lastCell=c;
  const was=moving, before=current().p;
  let i = S.sel,
    m = S.mode,
    a = structuredClone(current()),
    p = a.p,
    n = a.notes[c] || 0,
    j = p.indexOf(c);
  if (m === 3) {
    exam = c;
    render();
    return;
  }
  if(!m&&j>=0){
    moving=was===j?-1:j; S.sel=j;save();render();return;
  }
  const why=reason(c);
  if(!E.open(c)||j>=0||why){
    stopMove();
    return msg([c,j>=0?names[j]+" sur place":why,!E.open(c)?lex14(E.obj(c).kind)+" · obstacle":""].filter(Boolean).join(" · "));
  }
  if(i<0&&!(m===2&&S.all))return msg("Choisissez un portrait.");
  if(!m){
    if (!force && n & ((1<<(2*N)) | (1 << (N+i))))
      return panel(
        "Exclusion volontaire",
        primary("force:" + c, "Retirer la marque et placer") +
          wide("close", "Annuler"),
      );
    a.notes[c] = n & ~((1<<(2*N)) | (1 << (N+i)));
    p[i] = c;
    var impact="wood";
  } else {
    if (j >= 0) return msg("Cette case est occupée.");
    let bit = m === 1 ? 1 << i : S.all ? 1<<(2*N) : 1<<(N+i);
    a.notes[c] = (n ^ bit) & ~(m === 1 ? 1<<(N+i) : S.all ? 0 : 1 << i);
    impact=n&bit?"erase":m===1?"pencil":"cross";
  }
  moving=-1;
  push(a);
  gesture(impact);seat(c,impact);
  if(!m)spread(before,c);
}
function hint(level) {
  let p = current().p,
    { i, c, bad, why, reserve } = E.step(p, S.sel);
  if(bad!==undefined||i!==undefined||count()===N)reveal(bad!==undefined?"diagnostic":i===undefined?"verification":["","orientation","reason","cell"][level]);
  if (bad !== undefined) {
    let prev = Array(N).fill(null);
    for (let { p: past } of S.hist.slice(0, S.at + 1)) {
      let next = p.map((c, k) => (past[k] === c ? c : null));
      if (!E.solve(next, 1).length) {
        let added = next.findIndex((c, k) => c && c !== prev[k]);
        if (
          added >= 0 &&
          next.filter((c, k) => c && c !== prev[k]).length === 1
        )
          bad = added;
        break;
      }
      prev = next;
    }
    return panel(
      "Une pose à revoir",
      "<p>Aucune disposition ne satisfait tous les témoignages. Revoyez " +
        names[bad] +
        " en " +
        p[bad] +
        ". Vos pions restent en place.</p>" +
        wide("pick:" + bad, "Relire le témoignage"),
    );
  }
  if(D.black&&i!==undefined)return hint15(level);
  if (i === undefined)
    return panel(
      "Vérification",
      count() === N
        ? "Les témoignages concordent. Qui était seul avec " + D.victim + " ?"
        : "Relisez les règles.",
    );
  if (level === 2) {
    S.sel = i;
    S.mode = 0;
    mark = "";
    render();
    save();
  }
  let key = p.join("/") + "-" + i + "-" + level;
  if (!S.hints.includes(key)) {
    S.hints.push(key);
    save();
  }
  let lead = firstLead(i, E.step(p,S.sel).duo);
  let reason =
    i === N-1
      ? "La victime compte elle aussi pour une ligne et une colonne."
      : why.length
        ? why
            .join(". ")
            .replaceAll("de Alma", "d’Alma")
            .replaceAll("de Idris", "d’Idris") + "."
        : "Un seul emplacement répond au témoignage.";
  panel(
    "Aide " + level + " / 3",
    face(i)+"<p><b>"+names[i]+"</b> · " +
      E.people[i].text +
      "</p><p>" +
      lead +
      "</p>" +
      (level >= 2 ? "<p>" + language(reason) + "</p>"+(reserve?reserveDiagram(reserve):"") : "") +
      (level === 3
        ? "<p>Il reste " +
          c +
          " pour " +
          names[i] +
          ".</p>" +
          wide("show:" + i, "Montrer " + c) +
          primary("apply:" + i, "Placer " + names[i])
        : primary(
            "hint:" + (level + 1),
            level === 1 ? "Expliquer" : "Voir la case",
          )) +
      wide("close", "Retour au plan"),
  );
}
function accuse() {
  let options = (l, k) =>
    '<select class="wide" aria-label="' +
    k +
    '"><option value="">' +
    k +
    "</option>" +
    l.map((n, i) => '<option value="' + i + '">' + n + "</option>").join("") +
    "</select>";
  panel(
    "Reconstituer",
    face(N-1)+"<p>Qui était seul avec " +
      D.victim +
      " à " +
      chapters[idx][2] +
      " ? Dans quelle pièce ?</p>" +
      options(names.slice(0, N-1), "Suspect") +
      options(rooms, "Pièce") +
      primary("review", "Relire mon accusation"),
  );
}

function reserveDiagram({j,axis,v,choices}){
 const row=axis===1,area=(row?'ligne ':'colonne ')+v;
 return '<figure class="reserve95"><div aria-hidden="true" style="--cells:'+N+'">'+E.cells.map(c=>'<i class="'+(choices.includes(c)?'possible':c[axis]===v?'strip':'')+'">'+(choices.includes(c)?c:'')+'</i>').join('')+'</div><figcaption>Peu importe la case choisie par '+names[j]+', la '+area+' sera prise. Les autres doivent donc l’éviter. Les points indiquent ses possibilités, sans poser de pion.</figcaption></figure>'
}

// Only the caller performs navigation. No clock reads, random guard, save or mutation.
const watchIds=chapterIds.slice(5), campaignIds=chapterIds.slice(0,5);
const shortRules={oeil:'Classer un dossier noir',ebene:'Classer les trois dossiers noirs',infaillible:'Résoudre en Extrême sans aide',faucon:'Réussir en Extrême sans aide en une accusation',neiges:'Classer les trois affaires du funiculaire',canaux:'Classer les trois affaires des canaux',summit:'Classer les cinq affaires étoilées',tram:'Classer les sept haltes du tram',terminus:'Classer les sept haltes du tram',harbour:'Classer les sept courriers du port',freedom:'Classer trois affaires libres différentes',atlas:'Réunir les trois fragments de la carte',
 first:'Classer une première affaire',thread:'Classer trois affaires',circle:'Terminer la campagne',night:'Classer trois gardes',coast:'Classer les sept gardes',all:'Terminer les douze affaires',
 one:'Une accusation à la première résolution',lynx:'Résoudre sans aide',calm:'Sans aide, une accusation sur trois affaires',speed:'Première découverte rapide, sans aide, une accusation',detail:'Sans aide sur un 8 × 8 ou plus',second:'Gagner 10 % sur son record'
};
function goalsFor(x,catalog,z){
 const open=k=>canPlay(x,k);
 const keys=catalog.map((_,k)=>k).filter(open);
 const firsts=keys.filter(k=>!x.games[k]?.record);
 const out={};
 for(const a of awards){
  if(z.won[a.id])continue;
  const goal={...a,k:null,rule:shortRules[a.id]};
  function choose(test,pool=keys){
   const feasible=pool.filter(k=>test(x.games[k],k,catalog[k]));
   goal.k=feasible.find(k=>{
    const g=x.games[k];
    if(!g||g.phase==='end'||!['perfect','clean','detail','faster'].includes(a.key))return true;
    return !g.clock.assisted&&g.version===catalog[k].version&&(!['perfect','faster'].includes(a.key)||!g.tries)&&(a.key!=='faster'||g.clock.reliable)
   })??feasible[0]??null
  }
  const chapter=(_,k,d)=>chapterIds.includes(d.id);
  switch(a.key){
   case 'hills':choose((g,k,d)=>!!d.hill,firsts);break;
   case 'neiges':case 'canaux':choose((g,k)=>banks14[+(a.key==='canaux')].includes(k),firsts);break;
   case 'oeil':case 'ebene':choose((g,k)=>black15.includes(k),firsts);break;
   case 'infaillible':case 'faucon':choose((g,k)=>black15.includes(k));break;
   case 'tram':choose((g,k)=>tram13.includes(k),firsts);break;
   case 'harbour':choose((g,k)=>port13.includes(k),firsts);break;
   case 'free':choose((g,k,d)=>d.mode==='libre',firsts);break;
   case 'tides':choose((g,k,d)=>d.mode==='marees',firsts);break;
   case 'campaign':choose((g,k,d)=>campaignIds.includes(d.id),firsts);break;
   case 'watch':choose((g,k,d)=>watchIds.includes(d.id),firsts);break;
   case 'count':choose(chapter,firsts);break;
   case 'one':choose(g=>!g?.tries,firsts);break;
   case 'speed':
    choose((g,k)=>!catalog[k].black&&(!g||((!g.clock.first||g.clock.first===g.run)&&!g.tries&&g.ms<rate(g.id,g.version)&&!g.clock.legacy&&!g.clock.assisted&&g.clock.reliable)),firsts);
    if(goal.k!==null)goal.limit=rate(catalog[goal.k].id,x.games[goal.k]?.version||catalog[goal.k].version);
    break;
   case 'detail':choose((g,k,d)=>d.rooms.length>=8);break;
   case 'perfect':choose(g=>!g?.results.some(r=>r.protocol&&!r.assisted&&r.tries===1));break;
   case 'faster':{
    choose((g,k,d)=>{const ms=z.best[d.id+'/'+d.version]?.ms;return !d.black&&ms>=2&&(!g||g.phase==='end'||10*g.ms<=9*ms)});
    if(goal.k===null){choose((g,k,d)=>!d.black&&!z.best[d.id+'/'+d.version]);goal.rule='Établir un temps sans aide en une accusation'}
    else{
     const d=catalog[goal.k],ref=z.best[d.id+'/'+d.version];
     goal.reference=ref.ms;goal.targetMs=Math.floor(ref.ms*9/10)
    }
    break
   }
   default:choose(()=>true);
  }
  if(goal.k===null)goal.rule=['tram','harbour'].includes(a.key)?'Retrouvez les prochains plis dans Courrier du jour':a.key==='tides'?'Terminez les cinq enquêtes de campagne pour ouvrir ce chapitre':a.key==='speed'?'Montre · aucune découverte disponible':a.key==='one'?'Plume · aucune première résolution disponible':'Aucune occasion disponible pour le moment';
  else{
   const g=x.games[goal.k],end=g?.phase==='end',misfit=g&&(g.clock.assisted||g.version!==catalog[goal.k].version||(['perfect','faster'].includes(a.key)&&g.tries>0)||a.key==='faster'&&!g.clock.reliable);
   goal.replay=!!end;
   goal.later=!!(!end&&misfit&&['perfect','clean','detail','faster'].includes(a.key));
   if(goal.later)goal.k=null;
  }
  out[a.id]=goal
 }
 return out
}
function recommend(x,catalog){
 const z=summary(x),goals=goalsFor(x,catalog,z),pin=goals[x.card.pin];
 const recent=Object.keys(x.games).map(Number).sort((a,b)=>(b===x.active)-(a===x.active)||(x.games[b].touch||0)-(x.games[a].touch||0)||b-a);
 const incomplete=recent.find(k=>x.games[k].phase==='end'&&x.games[k].page<4);
 const resume=recent.find(k=>{const g=x.games[k];return g.phase!=='end'&&(g.phase!=='intro'||g.page>0||g.touch||g.hist.length>1)});
 const guard=catalog.findIndex((d,k)=>watchIds.includes(d.id)&&!x.games[k]?.record);
 const main=catalog.findIndex((d,k)=>campaignIds.includes(d.id)&&!x.games[k]?.record&&(k===0||x.games[k-1]?.record));
 const goal=[pin,goals.detail,goals.lynx,goals.calm,goals.second].find(q=>q&&q.k!==null);
 const result=(kind,k)=>({kind,k,goal,goals,guard,z,pin});
 if(incomplete!==undefined)return result('ending',incomplete);
 if(resume!==undefined)return result('resume',resume);
 if(pin&&pin.k!==null)return result('master',pin.k);
 // Never start the personal calendar just to obtain a recommendation.
 const unseen=k=>canPlay(x,k)&&!x.games[k]?.record;
 const previous=recent.find(k=>catalog[k].mode==='libre'&&(x.games[k].record||x.games[k].touch));
 const sibling=previous===undefined?-1:catalog.findIndex((d,k)=>d.mode==='libre'&&d.level===catalog[previous].level&&unseen(k));
 if(sibling>=0)return result('discover',sibling);
 if(main>=0)return result('campaign',main);
 if(customKey!==undefined&&!x.games[customKey]?.record&&canPlay(x,customKey))return result('bonus',customKey);
 if(guard>=0)return result('watch',guard);
 const novelty=catalog.findIndex((d,k)=>unseen(k)&&d.mode==='libre');
 if(novelty>=0)return result('discover',novelty);
 const other=catalog.findIndex((d,k)=>unseen(k));
 if(other>=0)return result('discover',other);
 if(goal)return result('master',goal.k);
 return result('choice',null)
}
function exactTime(ms){
 if(ms<1000)return ms+' ms';
 const secs=Math.floor(ms/1000)%60,mins=Math.floor(ms/60000);
 const fraction=ms%1000?','+String(ms%1000).padStart(3,'0').replace(/0+$/,''):'';
 return (mins?mins+' min ':'')+String(secs).padStart(mins?2:1,'0')+fraction+' s'
}
function pursuit(a,c){
 if(!a)return '';
 const title=a.k===null?'':titleAt(a.k);
 if(a.k===null)return a.later?'Après une nouvelle tentative · '+a.rule:a.rule;
 if(a.targetMs&&!c.hide)return title+' · '+exactTime(a.reference)+' → '+exactTime(a.targetMs)+' maximum';
 return title+' · '+a.rule+(a.limit&&!c.hide?' en moins de '+fmt(a.limit):'')
}

const escapeName=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const emblems=['✦','⚓︎','♜'],seals=['◆','✶','❦'];
const badgeArt=(i,lock=false)=>i>=19?prize15(i,lock):i>=17?prize14(i,lock):i===16?plaque13(lock):i===15?plaque10(lock):i===14?'<i class="prize mapIcon">'+(lock?envelope98(1):panorama98(true))+'</i>':i===12||i===13?'<i class="prize mapIcon '+(lock?'locked':'')+'">'+(i===12?compass():chart(3))+'</i>':'<i aria-hidden="true" class="prize p'+i+(lock?' locked':'')+'" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%">'+(i===2?'<u></u>':'')+'</i>';
const photo=c=>'<i class="agent" aria-hidden="true" style="'+(c.face<0?'background-image:none':'background-position:'+c.face%3*50+'% '+Math.floor(c.face/3)*100+'%')+'">'+(c.face<0?escapeName(c.name.split(/[ -]+/).map(x=>x[0]).join('').slice(0,2).toUpperCase()):'')+'</i>';
const byID=id=>awards.find(a=>a.id===id);
const opt=(v,s,l)=>'<option value="'+v+'" '+(v===s?'selected':'')+'>'+l+'</option>';
const whenWon=r=>r.date?new Date(r.date).toLocaleDateString('fr-FR'):'Date inconnue';
function shelf(c,list,won){
 return '<div class="shelf" aria-label="Étagère">'+(c.shelf.every(id=>!id)?'<strong>'+(won?'Choisissez un objet de la vitrine':'Premier tampon en campagne')+'</strong>':'')+c.shelf.map((id,k)=>{
 let a=byID(id);
 return btn('slot:'+k,(a?badgeArt(a.art):'<b aria-hidden="true">＋</b>')+'<span>'+(a?(list?a.item:a.name):'')+'</span>','','aria-label="Étagère '+(k+1)+' · '+(a?.item||'Place libre')+'"')
 }).join('')+'</div>'
}