/* NOCTURNE · La minute absente — Rendu écrans, guide et descriptions (1.0.0) */
function syncPersistentRoomLabels() {
  if (typeof document === "undefined" || home || S?.phase !== "play" || !D || !E || !D.labels) return;
  const gameEl = root.querySelector(".game");
  const mapEl = root.querySelector(".game .map");
  const gridEl = root.querySelector(".game .map .grid");
  if (!gridEl) return;

  let layer = gridEl.querySelector(".room-tags13");
  if (!layer) {
    layer = document.createElement("div");
    layer.className = "room-tags13";
    layer.setAttribute("aria-hidden", "true");
    gridEl.appendChild(layer);
  }

  const isUnnamed = Boolean(S.noLabels || gameEl?.classList?.contains("unnamed"));
  layer.hidden = isUnnamed;
  if (isUnnamed) {
    layer.replaceChildren();
    layer.innerHTML = "";
    return;
  }

  const nativeNames = new Set();
  const svgEl = gridEl.querySelector(".plaques14");
  const plateMarkup =
    (mapEl && typeof mapEl._plates === "string" && mapEl._plates) ||
    (svgEl && typeof svgEl.innerHTML === "string" && svgEl.innerHTML) ||
    "";
  if (plateMarkup) {
    const rx = /<g class="nameplate"[^>]*>[\s\S]*?<text[^>]*>([\s\S]*?)<\/text><\/g>/g;
    let m;
    while ((m = rx.exec(plateMarkup)) !== null) {
      nativeNames.add(m[1]);
    }
  }
  if (svgEl && typeof svgEl.querySelectorAll === "function") {
    const textNodes = svgEl.querySelectorAll(".nameplate text");
    for (let t of textNodes) {
      if (t && t.textContent) nativeNames.add(t.textContent);
    }
  }

  const p = current().p;
  const notes = current().notes || {};
  const axes = occupied(p, moving);
  const taken = new Set(p.filter(Boolean));
  const tagNodes = [];

  for (const [r, name] of Object.entries(D.labels)) {
    if (nativeNames.has(name)) continue;
    const roomCells = E.cells.filter((c) => E.room(c) === r);
    if (!roomCells.length) continue;

    const anchor =
      roomCells.find((c) => !taken.has(c) && !E.obj(c) && !notes[c] && !crossed(axes, c)) ||
      roomCells.find((c) => !taken.has(c) && !E.obj(c)) ||
      roomCells.find((c) => !taken.has(c)) ||
      roomCells[0];

    const col = anchor.charCodeAt(0) - 65;
    const row = Number(anchor.slice(1)) - 1;
    let span = 1;
    while (col + span < N) {
      const nextCell = String.fromCharCode(65 + col + span) + (row + 1);
      if (E.room(nextCell) !== r) break;
      span++;
    }
    const maxSpan = Math.max(span, Math.min(2, N - col));
    const leftPct = ((col * 100) / N).toFixed(3);
    const topPct = ((row * 100) / N).toFixed(3);
    const maxWidthPct = ((maxSpan * 100) / N).toFixed(3);
    const styleStr =
      "left:" +
      leftPct +
      "%;top:" +
      topPct +
      "%;max-width:calc(" +
      maxWidthPct +
      "% - 2px)";

    const spanEl = document.createElement("span");
    spanEl.className = "room-tag13" + (taken.has(anchor) ? " on-pawn" : "");
    spanEl.setAttribute("data-room", r);
    spanEl.setAttribute("data-cell", anchor);
    spanEl.setAttribute("style", styleStr);
    spanEl.textContent = name;
    tagNodes.push(spanEl);
  }

  layer.replaceChildren(...tagNodes);
}
function syncToolTip14() {
  if (typeof document === "undefined" || home || S?.phase !== "play") return;
  const panelEl = root.querySelector(".game .panel");
  if (!panelEl) return;

  const doneAll = typeof count === "function" && count() === N;
  const activeName = (typeof names !== "undefined" && names[S.sel]) || "le suspect sélectionné";
  const movingName = moving >= 0 && typeof names !== "undefined" && names[moving] ? names[moving] : activeName;
  let tipText = "";
  let modeClass = "mode-" + S.mode;

  if (doneAll) {
    tipText = "Toutes les personnes sont placées : touchez Reconstituer pour désigner le coupable.";
    modeClass = "ready";
  } else if (S.mode === 0) {
    tipText =
      moving >= 0
        ? "Touchez la nouvelle case pour déplacer " + movingName + "."
        : "Touchez une case libre pour placer " + activeName + ".";
  } else if (S.mode === 1) {
    tipText = "Notez une piste sur une case sans bloquer sa ligne ni sa colonne.";
  } else if (S.mode === 2) {
    tipText = S.all
      ? "Marquez une case comme impossible pour tous."
      : "Marquez une case comme impossible pour " + activeName + ".";
  } else {
    tipText = "Touchez une case de la grille pour inspecter sa pièce et ses meubles.";
  }

  let tipEl = panelEl.querySelector(".tool-tip14");
  if (!tipEl) {
    tipEl = document.createElement("div");
    tipEl.setAttribute("role", "status");
    tipEl.setAttribute("aria-live", "polite");
    panelEl.appendChild(tipEl);
  }
  tipEl.className = "tool-tip14 " + modeClass;
  tipEl.textContent = tipText;

  const accuseBtn = panelEl.querySelector('[data-a="accuse"]');
  if (accuseBtn) {
    if (doneAll) accuseBtn.classList.add("ready14");
    else accuseBtn.classList.remove("ready14");
  }
}
function render() {
  if(ac||S.prefs.sound)sound();
  clearTimeout(timer);
  theme();
  if (!home && S.phase === "play" && !S.hints.length && !nudged)
    timer = setTimeout(() => {
      if (!dlg.open && !document.hidden) {
        nudged = true;
        let el = $('[data-a="hint:1"]');
        if (el) el.classList.add("on");
      }
    }, 55000);
  let focus = document.activeElement?.dataset?.a;
  if (home) {
    let markup;
    if (coverView3 === "cover" && window.NocturneCoverProfile) {
      markup = window.NocturneCoverProfile.renderCover(coverContext3());
    } else if (coverView3 === "profile" && window.NocturneCoverProfile) {
      markup = window.NocturneCoverProfile.renderProfile(coverContext3()) + (window.NocturneDailyChallenge ? window.NocturneDailyChallenge.renderProfileStreakCard() : "");
    } else {
      markup = office();
    }
    const wantSel = coverView3 === "cover" ? ".cover3" : coverView3 === "profile" ? ".profile3" : ".office";
    if(root._office12!==markup||!root.querySelector(wantSel)){root.innerHTML=markup;root._office12=markup}
  } else if (S.phase === "play") {
    root.querySelector(".game .map .grid .room-tags13")?.remove();
    root.querySelector(".game .panel .tool-tip14")?.remove();
    root.querySelector(".game .case-synopsis16")?.remove();
    game();
    syncPersistentRoomLabels();
    syncToolTip14();
    if (typeof syncFreeSynopsisBanner16 === "function") syncFreeSynopsisBanner16();
    if (typeof syncMultiNotes16 === "function") syncMultiNotes16();
  }
  else {
    let i = S.page,
      body = "";
    if (S.phase === "intro") {
      body =
        "<small>" +
        tag(idx) +
        " · " +
        chapters[idx][2] +
        "</small><h2>" +
        titleAt(idx) +
        "</h2>" +
        (i === 0
          ? scene(idx, "recap")
          : i === 1
            ? evidence(idx)
            : '<div class="mini">' + map(true) + "</div>") +
        "<p>" +
        story[i] +
        "</p>" +
        primary(
          "next",
          i === 2 ? "Déplier le plan" : i === 1 ? chapters[idx][5] : "Suite",
        ) +
        btn("skip", "Passer le récit", "plain");
      if (!document.hidden)
        timer = setTimeout(() => {
          if (!dlg.open && !document.hidden) act("next");
        }, 12000);
    } else if (S.phase === "choice")
      body =
        "<small>Avant de commencer</small><h2>À vous d’enquêter</h2><p>Chaque témoignage est vrai. Retrouvez toutes les personnes, puis désignez celle qui était seule avec " +
        D.victim +
        ".</p>" +
        primary("guide", "Me guider") +
        wide("play", "Enquêter seul")+wide("fair","Temps et aides · règles des défis");
    else if (S.phase === "guide") body = guide(i);
    else body = ending(i);
    root.innerHTML =
      '<section class="screen">' +
      (retour16()?wide("retour16","‹ Retour au plan"):"")+body +
      (S.phase==="end"&&S.page===4?"":btn("home", "Accueil", "plain")) +
      "</section>";
  }
  alignTime();
  afterPaint();
  if (focus && !root.querySelector('[data-a="' + focus + '"]') && !dlg.open) {
    let h = root.querySelector("h1,h2,.clue");
    if (h) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
  }
  if (focus)
    root
      .querySelector('[data-a="' + focus + '"]')
      ?.focus({ preventScroll: true });
}
function guide(i) {
  let instructions = [
    "Une personne par ligne et par colonne. Touchez le portrait de Lise pour découvrir son témoignage.",
    "Lise était sur la chaise. Touchez la chaise pour la placer.",
    "Touchez une croix ivoire automatique. La ligne et la colonne de Lise sont interdites, même derrière un mur.",
    "Impossible de placer un second pion sur ces axes. Pour noter un doute ailleurs, touchez « Exclure », puis « Ici ».",
    "La marque personnelle peut être effacée, contrairement aux croix automatiques. Touchez « Annuler » pour retrouver la case.",
    "Seule la pièce de la victime doit contenir exactement un suspect. Qui partage celle du centre, à gauche du mur épais ?",
  ];
  return (
    "<small>Exercice · " +
    (i + 1) +
    " / 6</small><h2>La loge du gardien</h2><p>" +
    instructions[i] +
    "</p>" +
    btn("teach:0", face(0) + "Lise", i ? "on" : "") +
    '<div class="demo">' +
    rep(9, (k) =>
      btn(
        "demo:" + k,
        k === 0
          ? i < 2
            ? "Chaise"
            : "Lise"
          : i === 5 && k === 4
            ? "Victime"
            : k === 8 && i === 5
              ? "Paul"
              : i >= 2 && [1, 2, 3, 6].includes(k)
                ? crossInk
                : k === 7 && i === 4
                  ? "×"
                  : k === 7 && i === 3
                    ? "Ici"
                    : "·",
        i >= 2 && [1, 2, 3, 6].includes(k) ? "axis" : "",
      ),
    ) +
    "</div>" +
    (i === 3
      ? btn("exclude", "Exclure")
      : i === 4
        ? btn("teach:4", "Annuler")
        : i === 5
          ? '<div class="row">' +
            btn("teach:5", "Lise") +
            btn("wrong", "Paul") +
            "</div>"
          : "") +
    '<div class="row">' +
    btn("back", "Retour") +
    btn("play", "Passer") +
    "</div>"
  );
}
function describe(c,a=occupied(current().p,moving),detail=true) {
 const {p,notes}=current(),m=notes[c]||0,o=E.obj(c),j=p.indexOf(c);
 return [c,j>=0?names[j]+(j===moving?" en déplacement":" sur place"):reason(c,a)||(!E.open(c)?"Obstacle":"Axes libres"),
 o?lex14(o.kind)+(o.occupiable?" accessible":" inaccessible"):"sol",D.labels[E.room(c)],
 ...(detail?names.map((n,l)=>m&(1<<l)?"hypothèse "+n:m&(1<<(N+l))?"exclusion "+n:""):[]),
 detail&&m&(1<<(2*N))?"exclusion globale":""].filter(Boolean).join(" · ");
}
