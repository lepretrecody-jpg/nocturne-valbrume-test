/* NOCTURNE · La minute absente — Mode « Top chrono » (30 min, paliers Bronze/Argent/Or) · Jalon 20.1 (Version 1.0.0)
 *
 * - Session chronométrée de 30 minutes (décompte en direct basé sur Date.now()).
 * - Objectif : résoudre un maximum d'enquêtes avant 00:00 sans altérer les sauvegardes normales.
 * - Trophées par palier : Bronze (3 enquêtes), Argent (5 enquêtes), Or (8 enquêtes).
 * - Stockage isolé dans localStorage ('nocturne.topchrono.v1') pour préserver le schéma 5 de checked().
 * - Isolation stricte de save() pendant toute session active (zéro écriture IndexedDB parasite).
 */
(function (global) {
  'use strict';

  const STORAGE_KEY20 = 'nocturne.topchrono.v1';
  const DURATION_MS20 = 30 * 60 * 1000;
  const TIERS20 = Object.freeze([
    Object.freeze({ id: 'bronze', label: 'Bronze', target: 3, color: '#cd8850', accent: '#f0be8d' }),
    Object.freeze({ id: 'silver', label: 'Argent', target: 5, color: '#c4d2df', accent: '#eef5fc' }),
    Object.freeze({ id: 'gold',   label: 'Or',     target: 8, color: '#e6b84c', accent: '#fff0b3' }),
  ]);

  let session20 = null;
  let intervalId20 = null;

  function tierForSolved20(count) {
    const n = Number(count) || 0;
    if (n >= 8) return TIERS20[2];
    if (n >= 5) return TIERS20[1];
    if (n >= 3) return TIERS20[0];
    return null;
  }

  function nextTierForSolved20(count) {
    const n = Number(count) || 0;
    for (const t of TIERS20) {
      if (n < t.target) return t;
    }
    return null;
  }

  function fmtCountdown20(ms) {
    const clamped = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    const mm = Math.floor(clamped / 60);
    const ss = clamped % 60;
    return String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }

  function trophySvg20(tierId, locked) {
    const t = TIERS20.find((x) => x.id === tierId) || TIERS20[0];
    const fill = locked ? '#253947' : t.color;
    const rim = locked ? '#587182' : t.accent;
    const stroke = locked ? '#11202b' : '#1b140d';
    const star = locked ? '#4a6272' : '#ffffff';
    return (
      '<svg class="tc20-trophy-svg' +
      (locked ? ' is-locked20' : ' is-won20') +
      '" viewBox="0 0 64 64" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="30" fill="#102533" stroke="' + rim + '" stroke-width="2"/>' +
      '<path d="M20 17h24v12c0 7-5 12-12 12s-12-5-12-12Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M20 20h-6c0 7 3 10 7 10M44 20h6c0 7-3 10-7 10" fill="none" stroke="' + rim + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M28 41h8v6h-8Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
      '<rect x="21" y="47" width="22" height="5" rx="2" fill="' + rim + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
      '<path d="M32 21l2.1 4.2 4.6.7-3.3 3.2.8 4.6-4.2-2.2-4.2 2.2.8-4.6-3.3-3.2 4.6-.7Z" fill="' + star + '"/>' +
      '</svg>'
    );
  }

  function defaultRecord20() {
    return {
      bestSolved: 0,
      bestTier: null,
      runs: 0,
      unlocked: { bronze: false, silver: false, gold: false },
      lastRunAt: null,
    };
  }

  function loadRecord20() {
    const base = defaultRecord20();
    try {
      const ls = global.localStorage;
      if (!ls || typeof ls.getItem !== 'function') return base;
      const raw = ls.getItem(STORAGE_KEY20);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      const bestSolved = Math.max(0, Math.floor(Number(parsed.bestSolved) || 0));
      const bestTierObj = tierForSolved20(bestSolved);
      return {
        bestSolved,
        bestTier: bestTierObj ? bestTierObj.id : null,
        runs: Math.max(0, Math.floor(Number(parsed.runs) || 0)),
        unlocked: {
          bronze: Boolean(parsed.unlocked?.bronze) || bestSolved >= 3,
          silver: Boolean(parsed.unlocked?.silver) || bestSolved >= 5,
          gold: Boolean(parsed.unlocked?.gold) || bestSolved >= 8,
        },
        lastRunAt: parsed.lastRunAt || null,
      };
    } catch (_) {
      return base;
    }
  }

  function saveRecord20(rec) {
    try {
      const ls = global.localStorage;
      if (ls && typeof ls.setItem === 'function') {
        ls.setItem(STORAGE_KEY20, JSON.stringify(rec));
      }
    } catch (_) {}
  }

  function bankProgress20(solvedCount, incrementRuns) {
    const rec = loadRecord20();
    const prevTier = rec.bestTier;
    if (solvedCount > rec.bestSolved) rec.bestSolved = solvedCount;
    if (solvedCount >= 3) rec.unlocked.bronze = true;
    if (solvedCount >= 5) rec.unlocked.silver = true;
    if (solvedCount >= 8) rec.unlocked.gold = true;
    const tObj = tierForSolved20(rec.bestSolved);
    rec.bestTier = tObj ? tObj.id : null;
    if (incrementRuns) rec.runs += 1;
    rec.lastRunAt = Date.now();
    saveRecord20(rec);
    return { rec, prevTier };
  }

  function buildTopChronoPool20() {
    if (typeof CAT === 'undefined' || !Array.isArray(CAT)) return [];
    const buckets = { 6: [], 7: [], 8: [], 9: [] };
    for (let k = 0; k < CAT.length; k++) {
      const d = CAT[k];
      if (!d || !d.rooms) continue;
      const isUnlocked = typeof available === 'function' ? available(k) : true;
      const isSafeFree = d.mode === 'libre' || d.mode === 'marees' || d.mode === 'courrier' || d.mode === 'garde';
      if (!isUnlocked && !isSafeFree) continue;
      const sz = d.rooms.length;
      if (buckets[sz]) buckets[sz].push(k);
    }
    const shuffle = (arr) => {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    };
    return [
      ...shuffle(buckets[6]),
      ...shuffle(buckets[7]),
      ...shuffle(buckets[8]),
      ...shuffle(buckets[9]),
    ];
  }

  function clearTicker20() {
    if (intervalId20 !== null) {
      clearInterval(intervalId20);
      intervalId20 = null;
    }
  }

  function remainingMs20() {
    if (!session20 || !session20.active) return 0;
    return Math.max(0, session20.endAt - Date.now());
  }

  function restoreNormalSaves20(sess) {
    if (!sess) return;
    try {
      if (typeof profile !== 'undefined' && profile && profile.games && sess.savedGames) {
        for (const [kStr, saved] of Object.entries(sess.savedGames)) {
          const k = Number(kStr);
          if (saved === undefined) delete profile.games[k];
          else profile.games[k] = saved;
        }
      }
      if (typeof bind === 'function' && sess.prevIdx != null && typeof CAT !== 'undefined' && CAT[sess.prevIdx]) {
        bind(sess.prevIdx);
        if (typeof profile !== 'undefined' && profile && profile.games) {
          S = profile.games[sess.prevIdx] || (typeof fresh === 'function' ? fresh() : S);
        }
      }
    } catch (_) {}
  }

  function buildBarMarkup20() {
    const rem = remainingMs20();
    const solved = session20.solved;
    const wonTier = tierForSolved20(solved);
    const nxtTier = nextTierForSolved20(solved);
    const tierText = wonTier
      ? wonTier.label + (nxtTier ? ' · Cap ' + nxtTier.label + ' (' + nxtTier.target + ')' : ' · Palier max !')
      : 'Cap ' + nxtTier.label + ' (' + solved + '/' + nxtTier.target + ')';
    const urgentCls = rem <= 60000 ? ' is-urgent20' : rem <= 5 * 60000 ? ' is-warn20' : '';
    const actionBtn = session20.awaitingNext
      ? (typeof btn === 'function'
          ? btn('topChronoNext20', 'Suivante ›', 'tc20-next', 'aria-label="Passer à l’enquête suivante"')
          : '<button type="button" data-a="topChronoNext20" class="tc20-next">Suivante ›</button>')
      : (typeof btn === 'function'
          ? btn('topChronoStop20', 'Terminer', 'tc20-stop', 'aria-label="Terminer la session Top chrono"')
          : '<button type="button" data-a="topChronoStop20" class="tc20-stop">Terminer</button>');
    return {
      remText: fmtCountdown20(rem),
      scoreText: solved + ' classée' + (solved > 1 ? 's' : ''),
      tierText,
      urgentCls,
      awaitingNext: Boolean(session20.awaitingNext),
      html:
        '<span class="tc20-clock' + urgentCls + '">⏱ <strong id="tc20-clock">' + fmtCountdown20(rem) + '</strong></span>' +
        '<span class="tc20-meta"><b id="tc20-score">' + solved + ' classée' + (solved > 1 ? 's' : '') + '</b><small id="tc20-tier">' + tierText + '</small></span>' +
        actionBtn,
    };
  }

  function syncTopChronoHud20() {
    if (typeof document === 'undefined' || typeof root === 'undefined' || !root) return;
    if (typeof home !== 'undefined' && home) return;
    const gameEl = root.querySelector('.game');
    if (!gameEl) return;
    const existing = gameEl.querySelector('.topchrono-bar20');
    if (!session20 || !session20.active) {
      if (existing) existing.remove();
      gameEl.classList.remove('game-topchrono20');
      return;
    }

    const data = buildBarMarkup20();
    gameEl.classList.add('game-topchrono20');

    // Mise à jour en place sans détruire le bouton Terminer/Suivante (évite les clics avalés sur iPhone Safari)
    if (existing && existing.dataset && existing.dataset.awaiting === String(data.awaitingNext)) {
      const clockNode = typeof document.getElementById === 'function' ? document.getElementById('tc20-clock') : null;
      const scoreNode = typeof document.getElementById === 'function' ? document.getElementById('tc20-score') : null;
      const tierNode = typeof document.getElementById === 'function' ? document.getElementById('tc20-tier') : null;
      if (clockNode && scoreNode && tierNode) {
        clockNode.textContent = data.remText;
        scoreNode.textContent = data.scoreText;
        tierNode.textContent = data.tierText;
        const clockWrap = clockNode.parentElement;
        if (clockWrap && clockWrap.classList) {
          clockWrap.classList.remove('is-warn20', 'is-urgent20');
          if (data.urgentCls) clockWrap.classList.add(data.urgentCls.trim());
        }
        return;
      }
      // Fallback pour shims sans enfants parsés (ex. dom-shim Node.js)
      existing.innerHTML = data.html;
      return;
    }

    if (existing) existing.remove();
    const bar = document.createElement('div');
    bar.className = 'topchrono-bar20';
    bar.setAttribute('role', 'status');
    bar.setAttribute('aria-label', 'Chronomètre Top chrono');
    if (bar.dataset) bar.dataset.awaiting = String(data.awaitingNext);
    bar.innerHTML = data.html;
    gameEl.appendChild(bar);
  }

  function openTopChronoCase20(k) {
    if (!session20 || !session20.active) return;
    if (typeof CAT === 'undefined' || !CAT[k]) return;
    const prefs = typeof S !== 'undefined' && S && S.prefs ? structuredClone(S.prefs) : null;

    if (typeof profile !== 'undefined' && profile && profile.games) {
      if (!Object.prototype.hasOwnProperty.call(session20.savedGames, k)) {
        session20.savedGames[k] = profile.games[k] ? structuredClone(profile.games[k]) : undefined;
      }
    }

    session20.currentCaseIndex = k;
    session20.awaitingNext = false;

    if (typeof origine16 !== 'undefined') origine16 = null;
    if (typeof fold !== 'undefined') fold = false;
    if (typeof brief !== 'undefined') brief = false;
    if (typeof focusObject !== 'undefined') focusObject = '';
    if (typeof bind === 'function') bind(k, null);
    if (typeof fresh === 'function') S = fresh();
    if (prefs && S) S.prefs = prefs;
    if (typeof restoreZoom15 === 'function') restoreZoom15();
    if (typeof lastCell !== 'undefined') lastCell = '';
    if (typeof contextOpen !== 'undefined') contextOpen = false;
    if (S) S.phase = 'play';
    home = false;
    if (typeof mark !== 'undefined') mark = '';
    if (typeof exam !== 'undefined') exam = '';
    if (typeof answer !== 'undefined') answer = [];
    if (typeof nudged !== 'undefined') nudged = false;
    if (typeof last !== 'undefined') last = performance.now();
    if (typeof sound === 'function') sound();
    if (typeof motif === 'function') motif();
    if (typeof update === 'function') update();
    syncTopChronoHud20();
  }

  function startTicker20() {
    clearTicker20();
    intervalId20 = setInterval(() => {
      if (!session20 || !session20.active) {
        clearTicker20();
        return;
      }
      const rem = remainingMs20();
      if (rem <= 0) {
        finishTopChrono20(true);
        return;
      }
      if (typeof home !== 'undefined' && home) {
        const officeClock = typeof document !== 'undefined' && document.getElementById
          ? document.getElementById('tc20-office-clock')
          : null;
        if (officeClock) officeClock.textContent = fmtCountdown20(rem);
        return;
      }
      syncTopChronoHud20();
    }, 500);
  }

  function startTopChrono20(customDurationMs) {
    if (session20 && session20.active) {
      clearTicker20();
      restoreNormalSaves20(session20);
    }
    const pool = buildTopChronoPool20();
    if (!pool.length) return false;
    const dur = Math.max(1000, Number(customDurationMs) || DURATION_MS20);
    const now = Date.now();
    session20 = {
      active: true,
      startedAt: now,
      endAt: now + dur,
      durationMs: dur,
      pool,
      cursor: 0,
      currentCaseIndex: pool[0],
      solved: 0,
      history: [],
      prevIdx: typeof idx !== 'undefined' ? idx : 0,
      prevHome: typeof home !== 'undefined' ? home : true,
      savedGames: {},
      awaitingNext: false,
      pausedGameState: null,
    };
    if (typeof closePanel === 'function') closePanel();
    openTopChronoCase20(pool[0]);
    startTicker20();
    return true;
  }

  function nextTopChronoCase20() {
    if (!session20 || !session20.active) return;
    if (remainingMs20() <= 0) {
      finishTopChrono20(true);
      return;
    }
    session20.awaitingNext = false;
    session20.cursor = (session20.cursor + 1) % session20.pool.length;
    if (typeof closePanel === 'function') closePanel();
    openTopChronoCase20(session20.pool[session20.cursor]);
  }

  function finishTopChrono20(timedOut) {
    if (!session20) return;
    const sess = session20;
    sess.active = false;
    session20 = null;
    clearTicker20();

    const { rec } = bankProgress20(sess.solved, true);
    const elapsedMs = Math.min(sess.durationMs, Math.max(0, Date.now() - sess.startedAt));
    const wonTier = tierForSolved20(sess.solved);
    restoreNormalSaves20(sess);

    home = true;
    if (typeof coverView3 !== 'undefined') coverView3 = 'office';
    if (typeof render === 'function') render();

    const tiersRow =
      '<div class="tc20-tiers">' +
      TIERS20.map((t) => {
        const ok = sess.solved >= t.target;
        return (
          '<div class="tc20-tier-card' + (ok ? ' is-won20' : '') + '">' +
          trophySvg20(t.id, !ok) +
          '<strong>' + t.label + '</strong><small>' + t.target + ' enquêtes</small></div>'
        );
      }).join('') +
      '</div>';

    const listHtml = sess.history.length
      ? '<ol class="tc20-log">' +
        sess.history
          .map((h) => '<li><b>' + h.title + '</b> · ' + h.culprit + ' (' + h.room + ')</li>')
          .join('') +
        '</ol>'
      : '<p>Aucune enquête n’a encore été classée sur cette manche. Relancez une session pour décrocher le Bronze dès 3 affaires !</p>';

    const headline = wonTier
      ? 'Trophée ' + wonTier.label + ' remporté !'
      : timedOut
        ? 'Temps écoulé !'
        : 'Session Top chrono terminée';

    if (typeof panel === 'function') {
      panel(
        'Bilan · Top chrono',
        '<div class="tc20-summary">' +
          '<p class="tc20-kicker">' + headline + '</p>' +
          '<p class="tc20-bigscore"><strong>' + sess.solved + '</strong> enquête' + (sess.solved > 1 ? 's' : '') + ' classée' + (sess.solved > 1 ? 's' : '') + ' en ' + fmtCountdown20(elapsedMs) + '</p>' +
          '<p class="tc20-bestline">Record personnel : <b>' + rec.bestSolved + '</b> enquête' + (rec.bestSolved > 1 ? 's' : '') + (rec.bestTier ? ' · Meilleur trophée : <b>' + (TIERS20.find((x) => x.id === rec.bestTier)?.label || '') + '</b>' : '') + '</p>' +
          tiersRow +
          listHtml +
          (typeof primary === 'function' ? primary('topChronoStart20', 'Rejouer · 30 minutes') : '') +
          (typeof wide === 'function' ? wide('topChronoExit20', 'Retour au bureau') : '') +
          '</div>',
      );
    }
  }

  function abortTopChronoSilently20() {
    if (!session20) return;
    const sess = session20;
    sess.active = false;
    session20 = null;
    clearTicker20();
    bankProgress20(sess.solved, sess.solved > 0);
    restoreNormalSaves20(sess);
  }

  function openLeaveTopChronoConfirm20() {
    if (!session20 || !session20.active) return;
    if (typeof panel === 'function') {
      panel(
        'Top chrono en cours',
        '<div class="tc20-intro">' +
          '<p class="panel-intro14">Il reste <strong>' + fmtCountdown20(remainingMs20()) + '</strong> (' +
          session20.solved + ' enquête' + (session20.solved > 1 ? 's' : '') + ' classée' + (session20.solved > 1 ? 's' : '') + '). Le chrono continue de tourner si vous passez par le bureau.</p>' +
          (typeof primary === 'function' ? primary('close', 'Continuer la manche') : '') +
          (typeof wide === 'function' ? wide('topChronoOffice20', 'Aller au bureau (chrono actif)') : '') +
          (typeof wide === 'function' ? wide('topChronoStop20', 'Terminer et voir le bilan') : '') +
          '</div>',
      );
    }
  }

  function openTopChronoMenu20() {
    const rec = loadRecord20();
    const isRunning = Boolean(session20 && session20.active);
    const tiersRow =
      '<div class="tc20-tiers">' +
      TIERS20.map((t) => {
        const unlocked = Boolean(rec.unlocked[t.id]);
        return (
          '<div class="tc20-tier-card' + (unlocked ? ' is-won20' : '') + '">' +
          trophySvg20(t.id, !unlocked) +
          '<strong>' + t.label + '</strong><small>' + t.target + ' enquêtes</small></div>'
        );
      }).join('') +
      '</div>';

    if (typeof panel === 'function') {
      panel(
        'Top chrono · 30 minutes',
        '<div class="tc20-intro">' +
          '<p class="panel-intro14">Enchaînez un maximum d’enquêtes en <strong>30 minutes</strong> chrono. Vos sauvegardes de campagne et de jeu libre restent intactes.</p>' +
          tiersRow +
          '<p class="tc20-bestline">' +
          (rec.bestSolved > 0
            ? 'Record personnel : <b>' + rec.bestSolved + '</b> enquête' + (rec.bestSolved > 1 ? 's' : '') + ' · ' + rec.runs + ' tentative' + (rec.runs > 1 ? 's' : '')
            : 'Aucun record enregistré. Classez 3 enquêtes pour débloquer le trophée Bronze !') +
          '</p>' +
          (isRunning && typeof primary === 'function'
            ? primary('topChronoResume20', 'Reprendre la session (' + fmtCountdown20(remainingMs20()) + ')') +
              wide('topChronoStop20', 'Terminer et voir le bilan')
            : typeof primary === 'function'
              ? primary('topChronoStart20', 'Lancer le Top chrono (30 min)')
              : '') +
          (typeof wide === 'function' ? wide('close', 'Fermer') : '') +
          '</div>',
      );
    }
  }

  function handleTopChronoConfirm20() {
    if (!session20 || !session20.active) return false;
    if (remainingMs20() <= 0) {
      finishTopChrono20(true);
      return true;
    }
    // Empêche toute double validation sur une grille déjà classée (anti-exploit)
    if (session20.awaitingNext) {
      nextTopChronoCase20();
      return true;
    }
    if (typeof answer === 'undefined' || answer.length !== 2 || !S || S.phase !== 'play') return true;
    if (typeof tick === 'function') tick();
    S.tries++;
    const p = typeof current === 'function' ? current().p : [];
    const ok =
      typeof E !== 'undefined' &&
      E.valid(p) &&
      E.duo(p)[0] === +answer[0] &&
      D.labels[E.room(p[N - 1])] === rooms[answer[1]];
    const culpritIdx = +answer[0];
    const roomLabel = rooms[answer[1]];
    answer = [];

    if (!ok) {
      if (typeof panel === 'function') {
        panel(
          'Dossier encore ouvert',
          '<p>Le plan et l’accusation ne concordent pas avec tous les faits. Vos poses sont conservées et le chrono continue.</p>' +
            (typeof primary === 'function' ? primary('close', 'Revoir le plan') : '') +
            (typeof wide === 'function' ? wide('hint:1', 'Vérifier mon raisonnement') : ''),
        );
      }
      return true;
    }

    const prevTier = tierForSolved20(session20.solved);
    session20.solved += 1;
    session20.awaitingNext = true;
    session20.history.push({
      id: D.id,
      title: typeof titleAt === 'function' ? titleAt(idx) : D.id,
      culprit: typeof names !== 'undefined' ? names[culpritIdx] : '',
      room: roomLabel,
    });
    const newTier = tierForSolved20(session20.solved);
    const justUnlocked = newTier && (!prevTier || newTier.id !== prevTier.id) ? newTier : null;
    bankProgress20(session20.solved, false);
    if (typeof motif === 'function') motif();
    syncTopChronoHud20();

    const nxtTier = nextTierForSolved20(session20.solved);
    const remStr = fmtCountdown20(remainingMs20());
    const unlockBanner = justUnlocked
      ? '<div class="tc20-unlock">' +
        trophySvg20(justUnlocked.id, false) +
        '<div><strong>Trophée ' + justUnlocked.label + ' débloqué !</strong><small>' +
        justUnlocked.target + ' enquêtes classées en Top chrono</small></div></div>'
      : '';

    if (typeof panel === 'function') {
      panel(
        'Enquête classée · ' + session20.solved,
        '<div class="tc20-step-win">' +
          '<p><strong>' + (typeof names !== 'undefined' ? names[culpritIdx] : '') + '</strong> était seul avec ' + D.victim + ' (' + roomLabel + ').</p>' +
          unlockBanner +
          '<p class="tc20-bestline">⏱ Temps restant : <b>' + remStr + '</b>' +
          (nxtTier ? ' · Prochain palier : <b>' + nxtTier.label + ' (' + nxtTier.target + ')</b>' : ' · <b>Palier Or atteint !</b>') +
          '</p>' +
          (typeof primary === 'function' ? primary('topChronoNext20', 'Enquête suivante ›') : '') +
          (typeof wide === 'function' ? wide('topChronoStop20', 'Terminer et voir le bilan') : '') +
          '</div>',
      );
    }
    return true;
  }

  function renderOfficeCard20() {
    const rec = loadRecord20();
    const tObj = rec.bestTier ? TIERS20.find((x) => x.id === rec.bestTier) : null;
    const isRunning = Boolean(session20 && session20.active);
    const badgeHtml = tObj
      ? '<span class="tc20-pill is-' + tObj.id + '">' + tObj.label + ' · Record ' + rec.bestSolved + '</span>'
      : '<span class="tc20-pill">3 Bronze · 5 Argent · 8 Or</span>';
    const label = isRunning
      ? '⏱ Top chrono en cours · <span id="tc20-office-clock">' + fmtCountdown20(remainingMs20()) + '</span>'
      : '⏱ Top chrono · 30 min';
    const sub = isRunning
      ? session20.solved + ' classée' + (session20.solved > 1 ? 's' : '') + ' · Reprendre'
      : 'Résolvez un maximum d’enquêtes pour gagner le trophée';
    return (
      '<div class="topchrono-wrap20">' +
      (typeof btn === 'function'
        ? btn(
            isRunning ? 'topChronoResume20' : 'topChronoMenu20',
            '<span class="tc20-card-left"><strong>' + label + '</strong><small>' + sub + '</small></span>' + badgeHtml,
            'topchrono-card20' + (tObj ? ' has-' + tObj.id : ''),
            'aria-label="Ouvrir le mode Top chrono 30 minutes"',
          )
        : '') +
      '</div>'
    );
  }

  function renderVitrineSection20() {
    const rec = loadRecord20();
    return (
      '<h3>Top chrono · 30 minutes</h3>' +
      '<div class="tc20-vitrine-box">' +
      '<p class="tc20-bestline">' +
      (rec.bestSolved > 0
        ? 'Record : <b>' + rec.bestSolved + '</b> enquête' + (rec.bestSolved > 1 ? 's' : '') + ' en 30 min'
        : 'Classez 3, 5 ou 8 enquêtes en 30 minutes pour remporter les trophées.') +
      '</p>' +
      '<div class="tc20-tiers">' +
      TIERS20.map((t) => {
        const won = Boolean(rec.unlocked[t.id]);
        return (
          '<div class="tc20-tier-card' + (won ? ' is-won20' : '') + '">' +
          trophySvg20(t.id, !won) +
          '<strong>' + t.label + '</strong><small>' + (won ? 'Acquis · ' : '') + t.target + ' enquêtes</small></div>'
        );
      }).join('') +
      '</div>' +
      (typeof wide === 'function' ? wide('topChronoMenu20', 'Ouvrir Top chrono') : '') +
      '</div>'
    );
  }

  function installTopChronoHooks20() {
    // Isolation stricte des sauvegardes IndexedDB pendant toute session Top chrono active
    if (typeof global.save === 'function') {
      const prevSave = global.save;
      global.save = function save20() {
        if (session20 && session20.active) return;
        return prevSave.apply(this, arguments);
      };
    }

    if (typeof global.office === 'function') {
      const prevOffice = global.office;
      global.office = function office20() {
        const html = prevOffice.apply(this, arguments);
        const marker = '<div class="owlinks subModes14">';
        if (typeof html === 'string' && html.includes(marker) && !html.includes('topchrono-card20')) {
          return html.replace(marker, renderOfficeCard20() + '\n ' + marker);
        }
        return html;
      };
    }

    if (typeof global.collection === 'function') {
      const prevCollection = global.collection;
      global.collection = function collection20(slot = -1) {
        const out = prevCollection.apply(this, arguments);
        if (slot < 0 && typeof dlg !== 'undefined' && dlg && typeof dlg.innerHTML === 'string') {
          const marker = '<h3>Parcours</h3>';
          if (dlg.innerHTML.includes(marker) && !dlg.innerHTML.includes('tc20-vitrine-box')) {
            dlg.innerHTML = dlg.innerHTML.replace(marker, renderVitrineSection20() + marker);
          }
        }
        return out;
      };
    }

    if (typeof global.render === 'function') {
      const prevRender = global.render;
      global.render = function render20() {
        // Retire proprement .topchrono-bar20 avant reconcile() pour éviter tout décalage DOM
        if (typeof root !== 'undefined' && root && typeof root.querySelector === 'function') {
          root.querySelector('.game .topchrono-bar20')?.remove();
        }
        const out = prevRender.apply(this, arguments);
        syncTopChronoHud20();
        return out;
      };
    }

    if (typeof global.act === 'function') {
      const prevAct = global.act;
      global.act = function act20(action) {
        const [a] = String(action || '').split(':');

        if (a === 'topChronoMenu20') {
          openTopChronoMenu20();
          return;
        }
        if (a === 'topChronoStart20') {
          startTopChrono20();
          return;
        }
        if (a === 'topChronoOffice20') {
          if (typeof closePanel === 'function') closePanel();
          if (session20 && session20.active) {
            session20.pausedGameState = S ? structuredClone(S) : null;
            home = true;
            if (typeof coverView3 !== 'undefined') coverView3 = 'office';
            if (typeof render === 'function') render();
          }
          return;
        }
        if (a === 'topChronoResume20') {
          if (typeof closePanel === 'function') closePanel();
          if (session20 && session20.active) {
            if (remainingMs20() <= 0) {
              finishTopChrono20(true);
              return;
            }
            if (typeof bind === 'function' && session20.currentCaseIndex != null) {
              bind(session20.currentCaseIndex, null);
              if (session20.pausedGameState) {
                S = session20.pausedGameState;
                session20.pausedGameState = null;
              }
            }
            home = false;
            if (typeof render === 'function') render();
          } else {
            openTopChronoMenu20();
          }
          return;
        }
        if (a === 'topChronoNext20') {
          nextTopChronoCase20();
          return;
        }
        if (a === 'topChronoStop20') {
          if (session20 && session20.active) {
            finishTopChrono20(false);
          } else if (typeof closePanel === 'function') {
            closePanel();
          }
          return;
        }
        if (a === 'topChronoExit20') {
          if (typeof closePanel === 'function') closePanel();
          home = true;
          if (typeof coverView3 !== 'undefined') coverView3 = 'office';
          if (typeof render === 'function') render();
          return;
        }

        if (session20 && session20.active) {
          if (a === 'confirm') {
            if (handleTopChronoConfirm20()) return;
          }
          if (a === 'accuse' && session20.awaitingNext) {
            nextTopChronoCase20();
            return;
          }
          if (a === 'again' && !home) {
            openTopChronoCase20(session20.pool[session20.cursor]);
            return;
          }
          if (a === 'home' && !home) {
            openLeaveTopChronoConfirm20();
            return;
          }
          if (['open', 'freestart', 'dailyStart3', 'start', 'cover3'].includes(a)) {
            abortTopChronoSilently20();
          }
        }
        return prevAct.apply(this, arguments);
      };
    }
  }

  installTopChronoHooks20();

  const api = Object.freeze({
    STORAGE_KEY20,
    DURATION_MS20,
    TIERS20,
    tierForSolved20,
    nextTierForSolved20,
    fmtCountdown20,
    loadRecord20,
    buildTopChronoPool20,
    start: startTopChrono20,
    next: nextTopChronoCase20,
    stop: () => finishTopChrono20(false),
    abort: abortTopChronoSilently20,
    isActive: () => Boolean(session20 && session20.active),
    getSession: () => (session20 ? { ...session20, remainingMs: remainingMs20() } : null),
  });

  global.NocturneTopChrono = api;
  global.NocturneJalon20 = api;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
