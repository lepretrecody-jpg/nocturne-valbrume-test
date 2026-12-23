/* NOCTURNE · La minute absente — Réglages, Sauvegardes UI et Contrôleur d'actions (1.0.0) */
function settings() {
  const groups = [
    {
      title: "Audio & Ambiance",
      items: [
        ["sound", "Ambiance sonore de Valbrume"],
        ["music", "Musique"],
        ["rain", "Pluie et lieux"],
        ["fx", "Bruitages"],
      ],
    },
    {
      title: "Confort de jeu",
      items: [
        ["vibe", "Retours tactiles (vibrations)"],
        ["drag", "Glisser les portraits sur la grille"],
      ],
    },
    {
      title: "Accessibilité",
      items: [
        ["contrast", "Contraste renforcé"],
        ["large", "Texte agrandi"],
        ["motion", "Mouvement réduit"],
      ],
    },
  ];
  const renderRow = ([k, t]) =>
    "<label>" +
    t +
    '<input data-pref="' +
    k +
    '" ' +
    (typeof S.prefs[k] === "boolean"
      ? 'type="checkbox" ' + (S.prefs[k] ? "checked" : "")
      : 'type="range" min="0" max="100" value="' + S.prefs[k] + '"') +
    "></label>";
  panel(
    "Réglages",
    groups
      .map(
        (g) =>
          '<section class="settings-group152"><h3>' +
          g.title +
          "</h3>" +
          g.items.map(renderRow).join("") +
          "</section>",
      )
      .join("") +
      '<div class="settings-foot152">' +
      wide("fair", "Temps et aides") +
      wide("storage", "Sauvegardes") +
      primary("close", "Terminé") +
      "</div>",
  );
}
let coverView3 = "cover";
function getUnifiedPseudo3() {
  if (typeof profile !== "undefined" && profile?.card?.joined && typeof profile.card.name === "string" && profile.card.name.trim()) {
    return profile.card.name.trim();
  }
  if (window.NocturneCoverProfile) {
    const p3 = window.NocturneCoverProfile.loadLocalProfile();
    if (p3 && typeof p3.pseudo === "string" && p3.pseudo.trim()) return p3.pseudo.trim();
  }
  if (typeof profile !== "undefined" && profile?.card?.name && profile.card.name !== "Minuit") {
    return profile.card.name;
  }
  return "Inspecteur";
}
function syncProfileFromCard3(card = profile?.card) {
  if (!window.NocturneCoverProfile || !card) return;
  if (typeof window.NocturneCoverProfile.syncFromCard === "function") {
    window.NocturneCoverProfile.syncFromCard(card);
  }
}
function syncCardFromProfile3() {
  if (!window.NocturneCoverProfile || typeof profile === "undefined" || !profile?.card) return;
  const p3 = window.NocturneCoverProfile.loadLocalProfile();
  if (!p3) return;
  if (
    p3.pseudo &&
    p3.pseudo !== window.NocturneCoverProfile.DEFAULT_PSEUDO &&
    typeof visible === "function" &&
    visible(p3.pseudo) &&
    (!profile.card.joined || profile.card.name === "Minuit")
  ) {
    profile.card.name = p3.pseudo;
    profile.card.joined = true;
  }
  if (typeof window.NocturneCoverProfile.badgeToCardIndex === "function" && !profile.card.joined) {
    profile.card.badge = window.NocturneCoverProfile.badgeToCardIndex(p3.badge);
  }
}
function applyUnifiedPseudo3(rawPseudo) {
  if (!window.NocturneCoverProfile) return { ok: false, error: "Profil indisponible." };
  const res = window.NocturneCoverProfile.savePseudo(rawPseudo);
  if (!res.ok) return res;
  if (typeof profile !== "undefined" && profile?.card) {
    const clean = res.profile.pseudo;
    if (typeof visible !== "function" || visible(clean)) {
      profile.card.name = clean;
      profile.card.joined = true;
      started = true;
      save();
    }
  }
  return res;
}
function coverContext3() {
  const rec = recommend(profile, CAT);
  const events = historyOf(profile);
  const resumeTitle = (rec.kind === "resume" || rec.kind === "ending") && rec.k != null ? titleAt(rec.k) : "";
  const c = profile.card;
  const unifiedName = getUnifiedPseudo3();
  const gradeIdx = rec.z.grade;
  const displayTitle =
    c.title >= 0 && ranks[c.title] ? ranks[c.title][1] : ranks[gradeIdx][1];
  const cardForPhoto = { ...c, name: unifiedName };
  const faceChoices = [
    { value: -1, label: "Mes initiales", html: photo({ face: -1, name: unifiedName }) },
    ...Array.from({ length: 6 }, (_, k) => ({
      value: k,
      label: "Portrait " + (k + 1),
      html: photo({ face: k, name: unifiedName }),
    })),
  ];
  return {
    summary: rec.z,
    games: profile.games,
    events,
    resumeTitle,
    totalCatalog: CAT.length,
    campaignTotal: campaignIds.length,
    freeTotal: freeKeys.length,
    watchTotal: watchIds.length,
    lettersTotal: letters98.length,
    tidesTotal: tideKeys.length,
    hasBonus: rec.z.credits.has(CAT[customKey].id),
    awardsTotal: awards.length,
    awardsList: awards.map((a) => ({ id: a.id, name: a.name, item: a.item, text: a.text, target: a.target, category: a.category })),
    hideTime: c.hide,
    isClean: (id, r) => rateOK(id, r) && !r.assisted && !r.hints,
    formatTime: exactTime,
    ranks: ranks.map((r) => ({ min: r[0], title: r[1], keepsake: r[2] })),
    grade: gradeIdx,
    card: c,
    photoHtml: photo(cardForPhoto),
    emblem: emblems[c.badge] || emblems[0],
    emblems,
    seal: seals[c.seal] || seals[0],
    seals,
    displayTitle,
    officialGradeTitle: ranks[gradeIdx][1],
    faceChoices,
    soundOn: Boolean(S?.prefs?.sound),
    dailyPool: getDailyPool152(),
    dailyCaseTitle: window.NocturneDailyChallenge
      ? getDailyTitle3(window.NocturneDailyChallenge.getTodayChallenge(getDailyPool152()).caseIndex)
      : "",
    dailyButtonHtml: window.NocturneDailyChallenge
      ? window.NocturneDailyChallenge.renderCoverButton(
          getDailyPool152(),
          undefined,
          getDailyTitle3(window.NocturneDailyChallenge.getTodayChallenge(getDailyPool152()).caseIndex),
        )
      : "",
  };
}
function safeProfileSnapshot14() {
  if (typeof available === "function" && !available(idx)) {
    return structuredClone(profile);
  }
  return snapshot();
}
function setDialogIntro14(text, replaceFirst = true) {
  if (!dlg) return;
  const firstP = dlg.querySelector("p");
  if (replaceFirst && firstP) {
    firstP.textContent = text;
    firstP.className = "panel-intro14";
    return;
  }
  const p = document.createElement("p");
  p.className = "panel-intro14";
  p.textContent = text;
  if (typeof dlg.innerHTML === "string" && dlg.innerHTML.includes("</header>")) {
    dlg.innerHTML = dlg.innerHTML.replace(
      "</header>",
      '</header><p class="panel-intro14">' + escapeName(text) + "</p>",
    );
  }
}
let recovered=null;
function storage() {
  recovered=blocked.includes(noticeError)?recoverNotices(JSON.parse(JSON.parse(rawHead).head.body)):null;

  panel(
    "Sauvegardes",
    '<p class="panel-intro14">' +
      (blocked || "Sauvegarde locale active sur cet appareil (version " + rev + "). Exportez votre dossier si vous changez d’appareil.") +
      "</p>" +
      (blocked.includes("endommagée") ?
        "<p>L’original est conservé. Exportez-le puis choisissez une copie saine ou importez une sauvegarde complète. Une campagne doit être résolue dans l’ordre.</p>"+wide("original","Télécharger l’original") : wide("export", "Exporter en JSON")) +
      (recovered?wide("repair","Récupérer les résultats sans rejouer les gains"):"")+wide("import", "Importer un fichier JSON") +
      '<input type="file" accept=".json" hidden id="upload">' +
      (blocked
        ? wide("reload", "Recharger la version enregistrée") +
          (!blocked.includes("onglet") && !blocked.includes("endommagée")
            ? wide("retry", "Réessayer l’écriture")
            : "")
        : "") +
      "<h3>Copies de secours</h3>" +
      backups
        .map((x, i) =>
          wide(
            "restore:" + i,
            new Date(x.date).toLocaleString("fr-FR") +
              " · " +
              titleAt(unpack(x).active),
          ),
        )
        .join("") +
      wide("openOnboarding16", "Revoir la démo des règles (3 étapes)") +
      wide("close", "Fermer"),
  );
}
let pending;
function preview(s,external=false) {
  pending = s;
  s = s.games[s.active] || Object.values(s.games || {})[0];
  const placedTxt = s && s.hist && s.hist[s.at]
    ? s.hist[s.at].p.filter(Boolean).length + "/" + s.ids.length
    : "0/0";
  const timeTxt = pending.card.hide ? "Temps masqué" : fmt(s ? s.ms : 0);
  panel(
    external?"Importer une carte":"Restaurer la partie ?",
    "<p>Source · "+escapeName(pending.card.name)+"<br>Destination · "+escapeName(profile.card.name)+"</p>"+(external?primary("copyCard","Importer dans une nouvelle carte"):"")+
    "<p>" +
      titleAt(pending.active) +
      " · " +
      placedTxt + " · " +
      timeTxt +
      (external?". La nouvelle carte garde vos autres parties intactes. Le remplacement efface les dossiers et réglages de la carte active.</p>":". Tous les dossiers et réglages actuels seront remplacés.</p>") +
      wide("replace", external?"Remplacer ma carte actuelle":"Restaurer") +
      wide("storage", "Annuler"),
  );
}
function initActionsController() {
  if (typeof document === 'undefined') return;
document.addEventListener("change", async (e) => {
  let input = e.target,
    k = input.dataset.pref;
  if (k) {
    S.prefs[k] = input.type === "checkbox" ? input.checked : +input.value;
    sound();
    theme();
    save();
    render();
    return;
  }
  if (input.id === "upload" && input.files.length) {
    try {
      let f = input.files[0];
      if (f.size > 16000000) throw Error();
      let s = checked(JSON.parse(await f.text()));
      if (dlg.contains(input)) preview(s,true);
    } catch(error) {
      if(!dlg.contains(input))return;
      const file=input.files[0]; const known=knownImportErrors;
      recovered=error.message===noticeError?recoverNotices(JSON.parse(await file.text())):null;
      if(!dlg.contains(input))return;
      panel(
        "Import refusé",
        "<p>"+(known.includes(error.message)?error.message:"Fichier trop volumineux, incomplet ou incompatible")+". Votre partie et ses copies restent intactes. Le fichier est écarté.</p>"+(recovered?wide("repairImport","Réparer le bilan dans une copie"):"")+wide("storage","Choisir une autre copie")+'<a id="rawRejected" download="Nocturne-original.json">Conserver l’original</a>', 
      );
      const link=$('#rawRejected');link.href=URL.createObjectURL(file);
      if(window.NocturneIOS?.isNative)link.onclick=async ev=>{ev.preventDefault();try{await window.NocturneIOS.exportJson("Nocturne-original.json",await file.text())}catch{msg("Export indisponible")}};
      dlg.addEventListener('close',()=>URL.revokeObjectURL(link.href),{once:true});
    }
  }
});
}
function getDailyPool152() {
  const pool = [];
  const storyIds = typeof chapterIds !== "undefined" ? new Set(chapterIds.slice(0, 5)) : new Set();
  for (let k = 0; k < CAT.length; k++) {
    const d = CAT[k];
    if (!d || d.black || d.level === 4 || d.prereq || d.id === "douane-001") continue;
    if (d.mode === "courrier" || d.mode === "marees" || d.mode === "campagne") continue;
    if (!d.mode && storyIds.has(d.id)) continue;
    pool.push(k);
  }
  return pool.length ? pool : [0];
}
function getDailyTitle3(caseIndex) {
  return (
    (typeof titleAt === "function" ? titleAt(caseIndex) : "") ||
    CAT[caseIndex]?.chapter?.[0] ||
    "Dossier #" + (caseIndex + 1)
  );
}
function openDailyCase3(k) {
  if (!CAT[k]) return;
  if (typeof available === "function" && available(k)) {
    openCase(k);
    if (S && S.phase === "end") {
      bind(idx, null);
      const oldClock = S.clock;
      S = { ...fresh(), prefs: S.prefs, record: S.record, results: S.results };
      if (oldClock) {
        S.clock.first = oldClock.first;
        S.clock.legacy = oldClock.legacy;
      }
      lastCell = "";
      contextOpen = false;
      phase("play");
      if (["libre", "courrier"].includes(D.mode)) openingSound();
    }
    return;
  }
  if (typeof origine16 !== "undefined" && origine16?.k !== k) origine16 = null;
  tick();
  const prefs = S.prefs;
  fold = false;
  brief = false;
  focusObject = "";
  bind(k, null);
  S = fresh();
  S.prefs = prefs;
  if (typeof restoreZoom15 === "function") restoreZoom15();
  lastCell = "";
  contextOpen = false;
  if (["libre", "courrier"].includes(D.mode) && S.phase === "intro" && !S.returnTo) S.phase = "play";
  home = false;
  mark = "";
  exam = "";
  answer = [];
  nudged = false;
  last = performance.now();
  sound();
  motif();
  if (["libre", "courrier"].includes(D.mode)) openingSound();
  update();
}
function restoreUnlockedActiveIfNeeded() {
  if (typeof available === "function" && !available(idx)) {
    const fallbackIdx =
      typeof profile !== "undefined" &&
      Number.isInteger(profile.active) &&
      available(profile.active)
        ? profile.active
        : 0;
    bind(fallbackIdx, profile.games[fallbackIdx]);
    S = profile.games[fallbackIdx] || fresh();
  }
}
function act(action) {
  let [a, b] = action.split(":"),
    i = +b,
    j = S.page;
  if (busy) return;
  if(['home','level','freestart','free','storage'].includes(a))remember15();
  if (
    blocked?.includes("onglet") &&
    !["storage", "export", "reload", "close"].includes(a)
  )
    return storage();
  if(a==="ville")return ouvre16();if(a==="retour16")return rentre16();
  if(postAction98(a,b)||extraAction(a,b)||officeAction(a,b))return;
  const wasModalOpenBeforeAct17 = Boolean(dlg && dlg.open);
  if (
    dlg.open &&
    !["review", "restore", "import", "export", "replace", "retry", "resetProfile3Step2", "onboardStep16"].includes(a)
  )
    closePanel();
  if(moving>=0&&!["cell","force","pick","zoom","pan"].includes(a)){stopMove();if(a==="cancelMove"||a==="undo")return}
  switch (a) {
    case "repair":
    case "repairImport":
      if(recovered)preview(recovered,a==="repairImport");
      return;
    case "campaign":
      library();
      setDialogIntro14("Huit enquêtes progressives liées par un registre disparu, à résoudre dans l’ordre.", true);
      return;
    case "watch":
      library(true);
      setDialogIntro14("Sept enquêtes courtes et indépendantes ; une sélection du jour renouvelée chaque nuit.", true);
      return;
    case "open":
      return openCase(i);
    case "archive":
      archive();
      setDialogIntro14("Retrouvez et relisez toutes vos pièces à conviction et enquêtes classées.", false);
      return;
    case "credits":
      return panel(
        "Générique",
        "<small>NOCTURNE 1.0.0 · Valbrume sous la pluie</small><p>Direction du projet · Cody</p><p>Écriture, programmation, plans originaux, portraits et illustrations créés pour Valbrume. Musique procédurale et bruitages Web Audio.</p><p>Merci aux enquêteurs qui prennent le temps de douter.</p>" +
          primary("home", "Retour à Valbrume"),
      );
    case "epilogue":
      if (complete())
        panel(
          "Le jardin public",
          scene(12, "epilogue") +
            "<p>" +
            epilogueText +
            "</p>" +
            primary("credits", "Générique") +
            wide("watch", "Affaires de garde"),
        );
      return;
    case "exhibit":
      if (profile.games[i]?.record) {
        let g = profile.games[i],
          q = engine(layout(i,{version:g.record.variant||g.version})),
          p = q.solve(undefined, 1)[0];
        panel(
          titleAt(i),
          evidence(i) +
            "<p>" +
            (layout(i,{version:g.record.variant||g.version}).chapter||chapters[i])[9].replace("{n}", q.people[q.duo(p)[0]].name) +
            "</p><h3>Historique</h3>" +
            g.results
              .map(
                (z) =>
                  "<p>" +
                  (g.id==="hauts-loge"?(z.variant===1?"Originale · ":"Révisée · "):"")+(profile.card.hide?"":fmt(z.ms)) +
                  " · " +
                  z.hints +
                  " aide(s) · " +
                  z.tries +
                  " tentative(s)</p>",
              )
              .join("") +
            wide("archive", "Archives"),
        );
      }
      return;
    case "share": {
      let text = D.id + " · " + titleAt(idx);
      if (navigator.share) navigator.share({ text }).catch(() => {});
      else
        panel(
          "Invitation",
          "<p>Copiez ce numéro et ce titre pour proposer la même enquête.</p><p>" +
            text +
            "</p>",
        );
      return;
    }
    case "training":
      if(S.phase==="guide")return;
      S.returnTo = S.phase;
      S.returnPage = S.page;
      return phase("guide");
    case "pan":{
      const box=root.querySelector('.viewport');
      if(!box||!zoomed)return;
      // Anchor every stop to the grid, with at least one full cell shared by adjacent views.
      const horizontal=i===0||i===3,coord=horizontal?'scrollLeft':'scrollTop';
      const size=horizontal?box.clientWidth:box.clientHeight;
      const limit=(horizontal?box.scrollWidth:box.scrollHeight)-size;
      const grid=box.querySelector('.grid').getBoundingClientRect(),frame=box.getBoundingClientRect();
      const unit=(horizontal?grid.width:grid.height)/N;
      const offset=box[coord]+(horizontal?grid.left-frame.left:grid.top-frame.top);
      const step=Math.max(1,Math.floor((size-offset)/unit)-1);
      const stops=[0];
      for(let n=step;n<N;n+=step)if(n*unit<limit-1)stops.push(Math.round(n*unit));
      stops.push(limit);
      const pos=box[coord];
      box[coord]=i<2?(stops.reverse().find(x=>x<pos-1)??0):(stops.find(x=>x>pos+1)??limit);
      remember15();
      return;
    }
    case "zoom":
      zoomed=!zoomed;render();
      if(!zoomed){root.querySelector(".viewport")?.scrollTo(0,0)}else{
       const c=current().p[S.sel];
       if(c)root.querySelector('[data-a="cell:'+c+'"]').scrollIntoView({block:'nearest',inline:'nearest'});
      }
      return;
    case "clear":
      S.clear = !S.clear;
      save();
      render();
      return;
    case "read97":{
      let text=j=>'<article class="reading97">'+face(j)+'<h3>'+names[j]+'</h3><p>'+E.people[j].text+'</p></article>';
      panel("Témoignages",text(S.sel)+(S.pin>=0&&S.pin!==S.sel?'<small>Épinglé</small>'+text(S.pin):'')+wide("pin",S.pin===S.sel?"Détacher":"Épingler · "+names[S.sel])+primary("close","Retour au plan"));return}
    case "brief":
      brief = !brief;
      render();
      return;
    case "pin":
      S.pin = S.pin === S.sel ? -1 : S.sel;
      fold = false;
      save();
      render();
      return;
    case "fold":
      fold = !fold;
      render();
      return;
    case "locate": {
      let r = termRule(E.people[i].rule);
      if (!r || !["room", "beside", "on"].includes(r[0])) return;
      focusObject = focusObject === r[1] ? "" : r[1];
      render();
      if (focusObject)
        msg(
          r[0]==="room"?"Pièce · "+D.labels[r[1]]:r[0] === "beside"
            ? "À côté · bord commun dans la même pièce, sans diagonale."
            : "Sur · une case couverte par cet objet.",
        );
      return;
    }
    case "resume":
      S.mode = S.before;
      exam = "";
      update();
      return;
    case "why":
      if (S.phase === "end") proof(i);
      return;

    case "close":
      return;
    case "cover3":
      restoreUnlockedActiveIfNeeded();
      coverView3 = "cover";
      home = true;
      alignTime();
      sound();
      render();
      return;
    case "enterHub3": {
      if (dlg && dlg.open) closePanel();
      restoreUnlockedActiveIfNeeded();
      coverView3 = "office";
      home = true;
      alignTime();
      sound();
      render();
      news11();
      if (!wasModalOpenBeforeAct17 && typeof maybeStartOnboarding16 === "function") {
        maybeStartOnboarding16();
      }
      return;
    }
    case "openOnboarding16":
      if (typeof openOnboarding16 === "function") openOnboarding16(0);
      return;
    case "onboardStep16":
      if (typeof openOnboarding16 === "function") openOnboarding16(i || 0);
      return;
    case "onboardSkip16":
    case "onboardFinish16":
      if (typeof markOnboardingDone16 === "function") markOnboardingDone16();
      closePanel();
      return;
    case "coverRules15":
      panel(
        "Les règles",
        '<p class="panel-intro14">Chaque témoignage est vrai : croisez les indices pour retrouver l’emplacement exact de chaque personne.</p>' +
          '<ol class="rules-cards14">' +
          '<li class="rule-card14"><span class="rule-num14" aria-hidden="true">1</span><div><strong>Une personne par ligne et par colonne</strong><p>Victime comprise : les murs ne bloquent jamais ces axes.</p></div></li>' +
          '<li class="rule-card14"><span class="rule-num14" aria-hidden="true">2</span><div><strong>Le coupable est seul avec la victime</strong><p>Dans sa pièce, exactement un suspect partage la salle ; les autres pièces peuvent rester vides ou contenir plusieurs personnes.</p></div></li>' +
          '<li class="rule-card14"><span class="rule-num14" aria-hidden="true">3</span><div><strong>« À côté » = bord commun sans mur</strong><p>Haut, bas, gauche ou droite dans la même pièce ; jamais en diagonale.</p></div></li>' +
          '</ol>' +
          '<p>Le sol est toujours accessible ; certains meubles sont accessibles et d’autres font obstacle. Les croix ivoire signalent les axes occupés.</p>' +
          wide("openOnboarding16", "Revoir la démo illustrée (3 étapes)") +
          wide("enterHub3", "Ouvrir le bureau") +
          primary("close", "Compris"),
      );
      return;
    case "dailyChallenge3": {
      if (!window.NocturneDailyChallenge) return;
      const pool = getDailyPool152();
      const info = window.NocturneDailyChallenge.getTodayChallenge(pool);
      const titleText = getDailyTitle3(info.caseIndex);
      const safeTitle = typeof escapeName === "function" ? escapeName(titleText) : titleText;
      const modeLabel = typeof modeName === "function" ? escapeName(modeName(info.caseIndex)) : "Enquête indépendante";
      panel(
        "Défi du jour · " + info.date,
        '<p class="panel-intro14">Une enquête indépendante sélectionnée pour aujourd’hui, sans divulgâcher la campagne et avec sauvegarde automatique.</p>' +
          '<div class="daily-meta152">' +
          "<strong>" + safeTitle + "</strong>" +
          "<span>" + modeLabel + "</span>" +
          "<span>État : <b>" + (info.completed ? "Résolu ✓" : "À résoudre") + "</b> · Série : <b>" + info.streakCurrent + " j</b> (record " + info.streakBest + " j)</span>" +
          "</div>" +
          primary("dailyStart3", info.completed ? "Rejouer le défi du jour" : "Lancer le défi du jour") +
          (window.NocturneDailyChallenge ? window.NocturneDailyChallenge.renderSummaryButton() : "") +
          wide("close", "Fermer"),
      );
      return;
    }
    case "dailyStart3": {
      if (!window.NocturneDailyChallenge) return;
      const pool = getDailyPool152();
      const info = window.NocturneDailyChallenge.markStarted(pool);
      closePanel();
      openDailyCase3(info.caseIndex);
      return;
    }
    case "dailyCopySummary3": {
      if (!window.NocturneDailyChallenge) return;
      const pool = getDailyPool152();
      const info = window.NocturneDailyChallenge.getTodayChallenge(pool);
      const titleText = getDailyTitle3(info.caseIndex);
      const summary = window.NocturneDailyChallenge.buildSummaryText(pool, titleText);
      window.NocturneDailyChallenge.copySummary(summary).then((ok) => {
        if (typeof msg === "function") msg(ok ? "Résumé copié." : "Copie indisponible.");
      });
      return;
    }
    case "toggleSound14": {
      S.prefs.sound = !S.prefs.sound;
      if (typeof unlock12 === "function") unlock12();
      if (typeof sound === "function") sound();
      if (S.prefs.sound && typeof chimeSound14 === "function") chimeSound14();
      started = true;
      save();
      if (typeof msg === "function") {
        msg(S.prefs.sound ? "Ambiance sonore de Valbrume activée." : "Ambiance sonore coupée.");
      }
      render();
      return;
    }
    case "openProfile3":
      restoreUnlockedActiveIfNeeded();
      coverView3 = "profile";
      home = true;
      alignTime();
      sound();
      render();
      return;
    case "setPseudo3": {
      const rawPseudo = action.slice(a.length + 1);
      const res = applyUnifiedPseudo3(rawPseudo);
      if (!res.ok) {
        const st = $("#p3-status");
        if (st) st.textContent = res.error;
        return;
      }
      render();
      return;
    }
    case "setFace3": {
      const faceVal = Number(b);
      if (Number.isInteger(faceVal) && faceVal >= -1 && faceVal <= 5) {
        profile.card.face = faceVal;
        profile.card.joined = true;
        if (profile.card.name === "Minuit") profile.card.name = getUnifiedPseudo3();
        started = true;
        save();
      }
      render();
      $('[data-a="setFace3:' + b + '"]')?.focus();
      return;
    }
    case "setBadge3":
      if (window.NocturneCoverProfile) {
        const res = window.NocturneCoverProfile.setBadge(b);
        if (res && res.ok && typeof window.NocturneCoverProfile.badgeToCardIndex === "function") {
          profile.card.badge = window.NocturneCoverProfile.badgeToCardIndex(b);
          profile.card.joined = true;
          if (profile.card.name === "Minuit") profile.card.name = getUnifiedPseudo3();
          started = true;
          save();
        }
      }
      render();
      $('[data-a="setBadge3:' + b + '"]')?.focus();
      return;
    case "profileTab3":
      if (window.NocturneCoverProfile) window.NocturneCoverProfile.setTab(b);
      render();
      $('[data-a="profileTab3:' + b + '"]')?.focus();
      return;
    case "resetProfile3Step1":
      panel(
        "Réinitialiser la carte locale ?",
        "<p>Cette action rétablit uniquement votre nom (« Inspecteur »), votre portrait et votre insigne par défaut (« Étoile »). Votre progression et vos affaires classées restent intactes.</p>" +
          wide("resetProfile3Step2", "Continuer vers la confirmation") +
          primary("close", "Annuler"),
      );
      return;
    case "resetProfile3Step2":
      panel(
        "Confirmer la réinitialisation",
        "<p>Confirmez-vous la réinitialisation de votre nom, portrait et insigne locaux ? Vous pourrez les personnaliser à nouveau à tout moment.</p>" +
          wide("resetProfile3Confirm", "Oui, réinitialiser ma carte") +
          primary("close", "Annuler"),
      );
      return;
    case "resetProfile3Confirm":
      if (window.NocturneCoverProfile) window.NocturneCoverProfile.resetLocalProfile();
      profile.card.name = "Inspecteur";
      profile.card.face = -1;
      profile.card.badge = 0;
      profile.card.title = -1;
      profile.card.joined = false;
      save();
      closePanel();
      render();
      return;
    case "home":
      restoreUnlockedActiveIfNeeded();
      lastCell="";contextOpen=false;home = true;coverView3 = "office";alignTime();if(started)save();
      sound();
      render();
      return;
    case "start":
      restoreZoom15();
      profile.card.joined=true;
      home = false;
      sound();
      motif();
      if (S.phase === "play" && historyText())
        msg("Dernier geste · " + historyText());
      update();
      return;
    case "files":
      panel(
        titleAt(idx),
        (D.black?scene(idx,"story15"):"")+"<small>" +
          chapters[idx][1] +
          " · " +
          chapters[idx][2] +
          "</small><p>" +
          story.join(" ") +
          "</p>" + (S.phase==="play"&&!home?wide("notes14","Mes annotations"):"") +
          E.people
            .map((p, i) =>
              S.phase === "play" && !home
                ? wide("pick:" + i, (p.job?"<small>"+p.job+"</small><br>":"")+p.text)
                : "<p>" + p.text + "</p>",
            )
            .join("") +
          (S.record
            ? "<p>Première résolution · " +
              (profile.card.hide?"":fmt(S.record.ms)) +
              " · " +
              S.record.hints +
              " aide(s) · " +
              S.record.tries +
              " tentative(s)</p>"
            : "") +
          wide("caption",S.noLabels?"Afficher les noms des pièces":"Masquer les noms des pièces")+wide("rules", "Règles et légende") +
          wide("share", "Partager le titre et le numéro") +
          wide("fair","Temps et aides")+wide("training", "Refaire le guide") +
          wide("free","Jeu libre")+wide("campaign", "Campagne") +
          wide("settings", "Réglages") +
          wide("fair","Temps et aides")+wide("storage", "Sauvegardes") +
          (D.mode==="courrier"?wide("myLetter","Retour au pli · "+route13(idx).title):"")+
          (D.mode==="libre"?wide("retour10","Retour aux dossiers · "+levelNames[D.level]):"")+wide("reset", "Recommencer"),
      );
      return;
    case "rules":
      panel(
        "Les règles",
        '<p class="panel-intro14">Chaque témoignage est vrai : croisez les indices pour retrouver l’emplacement exact de chaque personne.</p>' +
          '<ol class="rules-cards14">' +
          '<li class="rule-card14"><span class="rule-num14" aria-hidden="true">1</span><div><strong>Une personne par ligne et par colonne</strong><p>Victime comprise : les murs ne bloquent jamais ces axes.</p></div></li>' +
          '<li class="rule-card14"><span class="rule-num14" aria-hidden="true">2</span><div><strong>Le coupable est seul avec la victime</strong><p>Dans sa pièce, exactement un suspect partage la salle ; les autres pièces peuvent rester vides ou contenir plusieurs personnes.</p></div></li>' +
          '<li class="rule-card14"><span class="rule-num14" aria-hidden="true">3</span><div><strong>« À côté » = bord commun sans mur</strong><p>Haut, bas, gauche ou droite dans la même pièce ; jamais en diagonale.</p></div></li>' +
          '</ol>' +
          '<h3>Légende des meubles</h3><p>Le sol est toujours libre. Les meubles occupent toutes les cases indiquées :</p>' +
          '<div class="rules-legend14">' +
          D.objects
            .map(
              (o) =>
                '<div class="row legend-row14">' +
                sprite(o, true) +
                '<span><b>' +
                lex14(o.kind) +
                '</b> ' +
                (o.occupiable
                  ? '<span class="pill-ok14">✓ Accessible</span>'
                  : '<span class="pill-no14">× Obstacle</span>') +
                ' · ' +
                o.cells.join(", ") +
                "</span></div>",
            )
            .join("") +
          "</div>" +
          "<p>Les croix ivoire signalent les axes occupés sans valider vos déductions. Retouchez un pion pour le déplacer sur son axe.</p>" +
          wide("openOnboarding16", "Revoir la démo illustrée (3 étapes)") +
          wide("guide", "Ouvrir l’exercice guidé") +
          (!home && S.phase === "play" ? wide("list", "Plan en liste") : "") +
          primary("close", "Compris"),
      );
      return;
    case "list":
      panel(
        "Plan par ligne",
        E.cells.map((c) => wide("cell:" + c, describe(c))).join(""),
      );
      return;
    case "settings":
      settings();
      return;
    case "storage":
      queue.then(storage);
      return;
    case "original":
    case "export": {
      const payload = a === "original" ? rawHead : JSON.stringify(safeProfileSnapshot14());
      if (window.NocturneIOS) {
        window.NocturneIOS
          .exportJson("Nocturne-partie.json", payload)
          .catch(() => msg("Export indisponible"));
        return;
      }
      let el = document.createElement("a");
      el.href = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
      el.download = "Nocturne-partie.json";
      el.click();
      setTimeout(() => URL.revokeObjectURL(el.href), 5000);
      return;
    }
    case "import":
      $("#upload").click();
      return;
    case "restore":
      preview(unpack(backups[i]));
      return;
    case "retry":
      preview(safeProfileSnapshot14());
      return;
    case "replace":
      busy = true;
      replace(pending).finally(() => {
        busy = false;
        started = true;
        if (blocked) storage();
      });
      return;
    case "reload":
      location.reload();
      return;
    case "reset":
      panel(
        "Recommencer ?",
        (D.version!==CAT[idx].version?"<p>La nouvelle variante "+CAT[idx].rooms.length+" × "+CAT[idx].rooms.length+" remplacera cette tentative.</p>":"")+"<p>Les poses, notes et statistiques de la tentative seront effacées. Le premier résultat restera archivé.</p>" +
          primary("again", "Recommencer") +
          wide("close", "Annuler"),
      );
      return;
    case "again":
      bind(idx,null);
      const oldClock=S.clock;
      S = { ...fresh(), prefs: S.prefs, record: S.record, results: S.results };
      S.clock.first=oldClock.first;S.clock.legacy=oldClock.legacy;
      lastCell="";contextOpen=false;phase(["libre","courrier"].includes(D.mode)?"play":"intro");if(["libre","courrier"].includes(D.mode))openingSound();
      return;
    case "next":
      if (j === 0) motif();
      else tone(0, 0.26);
      if (S.phase === "intro")
        phase(j === 2 ? "choice" : "intro", j === 2 ? 0 : j + 1);
      else if (S.phase === "end") phase("end", Math.min(4, j + 1));
      return;
    case "skip":
      phase("choice");
      return;
    case "guide":
      if (dlg.open) closePanel();
      phase("guide");
      return;
    case "play":
      phase("play");
      return;
    case "back":
      phase(j ? "guide" : "choice", Math.max(0, j - 1));
      return;
    case "teach":
      if (i === j) phase(i === 5 ? "play" : "guide", i === 5 ? 0 : i + 1);
      return;
    case "wrong":
      msg("Paul est de l’autre côté du mur.");
      return;
    case "exclude":
      $('[data-a="exclude"]').classList.add("on");
      return;
    case "demo":
      if (
        (j === 1 && i === 0) ||
        (j === 2 && [1, 2, 3, 6].includes(i)) ||
        (j === 3 && i === 7 && $(".demo + .on"))
      )
        phase("guide", j + 1);
      else msg("Suivez le geste indiqué au-dessus du plan.");
      return;
    case "pick":
      lastCell=current().p[i]||"";
      moving=S.mode===0&&current().p[i]&&moving!==i?i:-1;
      S.sel = i;
      if (S.mode === 3) S.mode = S.before;
      update();
      return;
    case "mode":
      if (i === 3) {
        if (S.mode === 3) return act("resume");
        S.before = S.mode;
        S.mode = 3;
        exam = "";
        focusObject = "";
        render();
        return;
      }
      if(i===1||i===2)lastCell="";
      
      S.mode = i;
      S.all = false;
      update();
      return;
    case "scope":
      S.all = !!i;
      update();
      return;
    case "cell":
    case "force":
      lastCell=b;contextOpen=false;place(b, a === "force");updateInfo();
      return;
    case "remove": {
      let q = structuredClone(current());
      q.p[S.sel] = null;
      gesture("lift");
      push(q);
      return;
    }
    case "undo":
    case "redo": {
      const previousState=current();
      S.at = Math.max(
        0,
        Math.min(S.hist.length - 1, S.at + (a === "undo" ? -1 : 1)),
      );
      const nextState=current();
      const changedCell=E.cells.find(c=>previousState.notes[c]!==nextState.notes[c]||previousState.p.indexOf(c)!==nextState.p.indexOf(c));
      update();
      if(changedCell){root.querySelectorAll('.cell').forEach(el=>el.getAnimations?.({subtree:true}).forEach(v=>v.cancel()));gesture(a);seat(changedCell,"erase")}
      return;
    }
    case "hint":
      if (S.mode === 3) {
        S.mode = S.before;
        exam = "";
        render();
      }
      hint(i);
      return;
    case "apply":
    case "show": {
      let step = E.step(current().p, i);
      if (step.i !== i) return;
      reveal(a==="show"?"highlight":"placement");
      S.sel = i;
      S.mode = 0;
      update();
      if (a === "show") {
        mark = step.c;
        render();
      } else place(step.c);
      return;
    }
    case "accuse":
      answer = [];
      accuse();
      return;
    case "review":
      answer = [...dlg.querySelectorAll("select")].map((x) => x.value);
      if (answer.includes("")) {
        dlg.querySelector("select:invalid, select").focus();
        dlg.querySelector("p").textContent =
          "Choisissez un suspect et une pièce.";
        return;
      }
      panel(
        "Confirmer ?",
        face(+answer[0])+"<p>Vous accusez " +
          names[answer[0]] +
          ". Lieu retenu — " +
          rooms[answer[1]] +
          ".</p>" +
          primary("confirm", "Confirmer mon accusation") +
          wide("accuse", "Modifier"),
      );
      return;
    case "confirm": {
      if (answer.length !== 2 || S.phase !== "play") return;
      tick();
      S.tries++;
      let p = current().p,
        ok =
          E.valid(p) &&
          E.duo(p)[0] === +answer[0] &&
          D.labels[E.room(p[N-1])] === rooms[answer[1]];
      answer = [];
      if (!ok) {
        save();
        panel(
          "Dossier encore ouvert",
          "<p>Le plan et l’accusation ne concordent pas avec tous les faits. Vos poses sont conservées.</p>" +
            primary("close", "Revoir le plan") +
            wide("hint:1", "Vérifier mon raisonnement"),
        );
        return;
      }
      S.clock.open=false;running=null;
      if (typeof available === "function" && available(idx)) {
        finalise(snapshot(),S,Date.now());
      } else {
        const m = S.clock;
        const r = {
          run: S.run,
          ms: S.ms,
          hints: S.hints.length,
          tries: S.tries,
          protocol: 2,
          support: [...m.support],
          variant: S.version,
          width: S.ids.length,
          scale: 2,
          limit: rate(S.id, S.version),
          date: Date.now(),
          assisted: m.assisted || !!S.hints.length,
          reliable: m.reliable,
          discovery: m.first === S.run && !m.legacy,
          order: 1,
        };
        S.record ??= { ...r };
        if (!S.results.some((x) => x.run === S.run)) S.results.push(r);
      }
      if (window.NocturneDailyChallenge) {
        const dailyPool = getDailyPool152();
        const dailyInfo = window.NocturneDailyChallenge.getTodayChallenge(dailyPool);
        if (dailyInfo && idx === dailyInfo.caseIndex) {
          window.NocturneDailyChallenge.markCompleted(dailyPool, CAT[idx]?.id || String(idx));
        }
      }
      busy=true;S.phase="end";S.page=0;save();
      queue.then(()=>{busy=false;render()});
      return;
    }
    case "finish":
      phase("end", 4);
      return;
    case "replay":
      phase("end");
      return;
  }
}
