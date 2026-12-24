/* NOCTURNE · La minute absente — Écran d'ouverture & Profil local enrichi (1.0.0)
 *
 * Couche isolée du moteur Murdoku et des sauvegardes IndexedDB du jeu :
 * - Stocke le profil dans localStorage (`nocturne_profile_v1` : version, pseudo, badge optionnel rétrocompatible, createdAt).
 * - Miroir natif dédié via `NocturneIOS.mirrorProfileSave` / `mirrorProfileRestore` / `mirrorProfileDelete`
 *   (fichier `Documents/nocturne-backups/nocturne-profile.json`, séparé d'IndexedDB et de `selection.json`).
 * - Encapsule toute lecture/écriture localStorage dans try/catch (compatibilité WKWebView / navigation privée).
 * - Organise le Dossier d'enquêteur en 3 onglets accessibles ARIA (Résumé, Progression, Distinctions)
 *   alimentés exclusivement par les métriques réelles fournies par `coverContext3()`.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'nocturne_profile_v1';
  const DEFAULT_PSEUDO = 'Inspecteur';
  const DEFAULT_BADGE = 'seal';
  const MAX_PSEUDO = 20;

  const TIERS = [
    { min: 0, title: 'Recrue de Valbrume' },
    { min: 1, title: 'Détective' },
    { min: 3, title: 'Limier' },
    { min: 5, title: 'Inspecteur' },
    { min: 8, title: 'Enquêteur principal' },
    { min: 12, title: 'Maître de Valbrume' },
    { min: 18, title: 'Commissaire des quais' },
    { min: 25, title: 'Gardien des archives' },
    { min: 35, title: 'Légende de Valbrume' },
  ];

  const CARD_BADGE_IDS = ['seal', 'anchor', 'tower'];

  const TABS = [
    { id: 'summary', label: 'Résumé' },
    { id: 'progress', label: 'Progression' },
    { id: 'awards', label: 'Distinctions' },
  ];

  const BADGES = [
    {
      id: 'seal',
      label: 'Étoile',
      emblem: '✦',
      cardIndex: 0,
      desc: 'Sceau étoilé de Valbrume',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="6.8" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.7"/><path d="M12 5.4l1.55 4.45L18 11.4l-4.45 1.55L12 17.4l-1.55-4.45L6 11.4l4.45-1.55z" fill="currentColor"/></svg>',
    },
    {
      id: 'anchor',
      label: 'Ancre',
      emblem: '⚓︎',
      cardIndex: 1,
      desc: 'Quartier du port',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.5" r="2.1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.6v11.4M8.4 10.6h7.2M5.6 14.3a6.4 6.4 0 0 0 12.8 0M4.5 14.8l1.6-1.4 1.3 1.8M19.5 14.8l-1.6-1.4-1.3 1.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    {
      id: 'tower',
      label: 'Tour',
      emblem: '♜',
      cardIndex: 2,
      desc: 'Beffroi & remparts',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5.5v3h2.2V6.8h2.2v1.7h2.2V6.8h2.2v1.7h2.2v-3M7.5 8.5v9.8h9V8.5M5.8 18.3h12.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 18.3v-3.8a1.5 1.5 0 0 1 3 0v3.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    },
    {
      id: 'lantern',
      label: 'Lanterne',
      desc: 'Veille sous la pluie',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.2a2.5 2.5 0 0 1 5 0M7.5 7.6h9M8.4 7.6l-.8 9.2h8.8l-.8-9.2M6.8 19h10.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 10.3c1.1 1.4 1.5 2.3 1.5 3.1a1.5 1.5 0 0 1-3 0c0-.8.4-1.7 1.5-3.1z" fill="currentColor"/></svg>',
    },
    {
      id: 'compass',
      label: 'Boussole',
      desc: 'Cap sur les preuves',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="15.7,8.3 13.4,13.4 8.3,15.7 10.6,10.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><polygon points="15.7,8.3 13.4,13.4 10.6,10.6" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="#10212b"/></svg>',
    },
    {
      id: 'key',
      label: 'Clef',
      desc: 'Accès aux archives',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.2" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M11.8 12h8.2M16.4 12v3.1M19.4 12v2.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    },
    {
      id: 'clock',
      label: 'Horloge',
      desc: 'La minute absente',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 5.1v1.4M12 17.5v1.4M5.1 12h1.4M17.5 12h1.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M12 12L8.4 9.5M12 12l4.4-1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
    },
  ];

  const BADGE_MAP = Object.create(null);
  for (let i = 0; i < BADGES.length; i++) {
    BADGE_MAP[BADGES[i].id] = BADGES[i];
  }

  let memoryProfile = null;
  let statusFlash = '';
  let activeTab = 'summary';
  let hadStoredAtBoot = false;
  let userMutated = false;
  let mirrorRestorePending = false;
  let hydrationPromise = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function sanitizePseudo(raw) {
    if (typeof raw !== 'string') return '';
    const normalized = raw
      .normalize('NFC')
      .replace(/[\x00-\x1f\x7f<>]/g, '')
      .replace(/[^\p{L}\p{M}0-9 ’'\-]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!normalized || !/[\p{L}0-9]/u.test(normalized)) return '';
    let clipped;
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      clipped = [...new Intl.Segmenter('fr').segment(normalized)]
        .slice(0, MAX_PSEUDO)
        .map((s) => s.segment)
        .join('')
        .trim();
    } else {
      clipped = Array.from(normalized).slice(0, MAX_PSEUDO).join('').trim();
    }
    return clipped && /[\p{L}0-9]/u.test(clipped) ? clipped : '';
  }

  function sanitizeBadge(raw) {
    const id = typeof raw === 'string' ? raw.trim() : '';
    return Object.hasOwn(BADGE_MAP, id) ? id : DEFAULT_BADGE;
  }

  function getBadgeMeta(id) {
    return BADGE_MAP[sanitizeBadge(id)] || BADGES[0];
  }

  function badgeFromCardIndex(cardBadge) {
    const idx = Number(cardBadge);
    if (Number.isInteger(idx) && idx >= 0 && idx < CARD_BADGE_IDS.length) {
      return CARD_BADGE_IDS[idx];
    }
    return DEFAULT_BADGE;
  }

  function badgeToCardIndex(badgeId) {
    const clean = sanitizeBadge(badgeId);
    const meta = BADGE_MAP[clean];
    if (meta && Number.isInteger(meta.cardIndex)) return meta.cardIndex;
    if (clean === 'anchor') return 1;
    if (clean === 'tower' || clean === 'lantern' || clean === 'key') return 2;
    return 0;
  }

  function defaultRecord() {
    return {
      version: 1,
      pseudo: DEFAULT_PSEUDO,
      badge: DEFAULT_BADGE,
      createdAt: new Date().toISOString(),
    };
  }

  function normalizeRecord(obj) {
    if (!obj || typeof obj !== 'object') return null;
    const pseudo = sanitizePseudo(obj.pseudo);
    if (!pseudo) return null;
    const badge = sanitizeBadge(obj.badge);
    const createdAt =
      typeof obj.createdAt === 'string' && !Number.isNaN(Date.parse(obj.createdAt))
        ? obj.createdAt
        : new Date().toISOString();
    return { version: 1, pseudo, badge, createdAt };
  }

  function syncMirror(record) {
    try {
      const bridge = global.NocturneIOS;
      if (bridge && bridge.isNative && typeof bridge.mirrorProfileSave === 'function') {
        bridge.mirrorProfileSave(JSON.stringify(record));
      }
    } catch (_) {
      // Le miroir natif reste non bloquant.
    }
  }

  function clearNativeMirror(freshRecord) {
    try {
      const bridge = global.NocturneIOS;
      if (!bridge || !bridge.isNative) return;
      const fallbackJson = JSON.stringify(freshRecord);
      if (typeof bridge.mirrorProfileDelete === 'function') {
        bridge.mirrorProfileDelete(fallbackJson);
      } else if (typeof bridge.mirrorProfileSave === 'function') {
        bridge.mirrorProfileSave(fallbackJson);
      }
    } catch (_) {
      // Ne jamais bloquer la réinitialisation locale.
    }
  }

  function readLocalStorageRecord() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return normalizeRecord(parsed);
    } catch (_) {
      return null;
    }
  }

  function persistLocalProfile(record, mirrorToo) {
    const clean = normalizeRecord(record) || defaultRecord();
    memoryProfile = clean;
    let storedOk = false;
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
        storedOk = true;
      }
    } catch (_) {
      storedOk = false;
    }
    if (mirrorToo) {
      syncMirror(clean);
    }
    return storedOk;
  }

  function notifyProfileRestored(record) {
    try {
      if (global.document && typeof global.CustomEvent === 'function') {
        global.document.dispatchEvent(
          new global.CustomEvent('nocturne:profile-restored', {
            detail: { pseudo: record.pseudo, badge: record.badge },
          })
        );
      }
    } catch (_) {
      // Ignorer si CustomEvent indisponible.
    }
  }

  function hydrateFromNativeMirror() {
    if (hydrationPromise) return hydrationPromise;
    const bridge = global.NocturneIOS;
    if (
      hadStoredAtBoot ||
      !bridge ||
      !bridge.isNative ||
      typeof bridge.mirrorProfileRestore !== 'function'
    ) {
      return Promise.resolve(memoryProfile);
    }
    mirrorRestorePending = true;
    hydrationPromise = Promise.resolve()
      .then(() => bridge.mirrorProfileRestore())
      .then((restored) => {
        mirrorRestorePending = false;
        if (userMutated) return memoryProfile;
        const clean = normalizeRecord(restored);
        if (clean) {
          hadStoredAtBoot = true;
          persistLocalProfile(clean, false);
          notifyProfileRestored(clean);
          return clean;
        }
        if (memoryProfile) {
          persistLocalProfile(memoryProfile, false);
        }
        return memoryProfile;
      })
      .catch(() => {
        mirrorRestorePending = false;
        return memoryProfile;
      });
    return hydrationPromise;
  }

  // Initialisation synchrone immédiate (ne bloque jamais le premier rendu).
  (function bootProfile() {
    const existing = readLocalStorageRecord();
    if (existing) {
      hadStoredAtBoot = true;
      memoryProfile = existing;
      // Aligne silencieusement le miroir natif si un profil personnalisé existe déjà.
      if (existing.pseudo !== DEFAULT_PSEUDO || existing.badge !== DEFAULT_BADGE) {
        syncMirror(existing);
      }
    } else {
      hadStoredAtBoot = false;
      const bridge = global.NocturneIOS;
      if (bridge && bridge.isNative && typeof bridge.mirrorProfileRestore === 'function') {
        hydrateFromNativeMirror();
      }
    }
  })();

  function loadLocalProfile() {
    if (!hadStoredAtBoot && !userMutated) {
      const existing = readLocalStorageRecord();
      if (existing) {
        hadStoredAtBoot = true;
        memoryProfile = existing;
        return memoryProfile;
      }
    }
    if (memoryProfile) return memoryProfile;
    memoryProfile = defaultRecord();
    // Pendant une lecture asynchrone du miroir natif, ne pas écrire la valeur par défaut en localStorage.
    if (!mirrorRestorePending) {
      persistLocalProfile(memoryProfile, false);
    }
    return memoryProfile;
  }

  function savePseudo(rawInput) {
    const clean = sanitizePseudo(rawInput);
    if (!clean) {
      return { ok: false, error: 'Choisissez un nom de 1 à 20 caractères, sans symbole spécial.' };
    }
    userMutated = true;
    mirrorRestorePending = false;
    const current = loadLocalProfile();
    const persisted = persistLocalProfile(
      {
        version: 1,
        pseudo: clean,
        badge: current.badge,
        createdAt: current.createdAt,
      },
      true
    );
    hadStoredAtBoot = persisted || hadStoredAtBoot;
    statusFlash = persisted
      ? 'Pseudo enregistré sur cet appareil.'
      : 'Pseudo mis à jour pour cette session (stockage local restreint).';
    return { ok: true, profile: memoryProfile };
  }

  function setBadge(rawBadgeId) {
    if (typeof rawBadgeId !== 'string' || !Object.hasOwn(BADGE_MAP, rawBadgeId.trim())) {
      return { ok: false, error: 'Insigne non reconnu.' };
    }
    const badgeId = rawBadgeId.trim();
    userMutated = true;
    mirrorRestorePending = false;
    const current = loadLocalProfile();
    const persisted = persistLocalProfile(
      {
        version: 1,
        pseudo: current.pseudo,
        badge: badgeId,
        createdAt: current.createdAt,
      },
      true
    );
    hadStoredAtBoot = persisted || hadStoredAtBoot;
    const meta = getBadgeMeta(badgeId);
    statusFlash = persisted
      ? 'Insigne « ' + meta.label + ' » enregistré.'
      : 'Insigne « ' + meta.label + ' » appliqué pour cette session.';
    return { ok: true, profile: memoryProfile };
  }

  function setTab(tabId) {
    if (TABS.some((t) => t.id === tabId)) {
      activeTab = tabId;
    }
    return activeTab;
  }

  function getTab() {
    return activeTab;
  }

  function resetLocalProfile() {
    userMutated = true;
    mirrorRestorePending = false;
    const fresh = defaultRecord();
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {
      // Ignorer les restrictions éventuelles.
    }
    // Remet à zéro localStorage sans réécrire l'ancien état, puis supprime le miroir natif.
    const persisted = persistLocalProfile(fresh, false);
    clearNativeMirror(fresh);
    hadStoredAtBoot = persisted || hadStoredAtBoot;
    statusFlash =
      'Profil réinitialisé (' +
      DEFAULT_PSEUDO +
      ' · ' +
      getBadgeMeta(DEFAULT_BADGE).label +
      '). Votre progression de jeu est intacte.';
    return memoryProfile;
  }

  function syncFromCard(card) {
    if (!card || typeof card !== 'object') return loadLocalProfile();
    const current = loadLocalProfile();
    const rawName =
      card.joined && typeof card.name === 'string'
        ? card.name
        : typeof card.name === 'string' && card.name !== 'Minuit'
          ? card.name
          : current.pseudo || DEFAULT_PSEUDO;
    const nextPseudo = sanitizePseudo(rawName) || DEFAULT_PSEUDO;
    const nextBadge =
      Number.isInteger(card.badge) && card.badge >= 0 && card.badge < CARD_BADGE_IDS.length
        ? badgeFromCardIndex(card.badge)
        : current.badge;
    if (current.pseudo === nextPseudo && current.badge === nextBadge) {
      return current;
    }
    userMutated = true;
    mirrorRestorePending = false;
    persistLocalProfile(
      {
        version: 1,
        pseudo: nextPseudo,
        badge: nextBadge,
        createdAt: current.createdAt,
      },
      true
    );
    return memoryProfile;
  }

  function resolveUnifiedPseudo(p3, ctx) {
    if (ctx && ctx.card && ctx.card.joined && typeof ctx.card.name === 'string' && ctx.card.name.trim()) {
      return ctx.card.name.trim();
    }
    if (p3 && typeof p3.pseudo === 'string' && p3.pseudo.trim()) {
      return p3.pseudo.trim();
    }
    return DEFAULT_PSEUDO;
  }

  function computeGrade(solvedTotal, ranksList) {
    const count = Math.max(0, Number(solvedTotal) || 0);
    const list =
      Array.isArray(ranksList) && ranksList.length
        ? ranksList.map((r) => (Array.isArray(r) ? { min: r[0], title: r[1] } : r))
        : TIERS;
    let idx = 0;
    for (let i = 0; i < list.length; i++) {
      if (count >= list[i].min) idx = i;
    }
    const current = list[idx];
    const next = list[idx + 1] || null;
    const pct = next
      ? Math.max(0, Math.min(100, Math.round(((count - current.min) / (next.min - current.min)) * 100)))
      : 100;
    return {
      index: idx,
      title: current.title,
      min: current.min,
      next,
      remaining: next ? Math.max(0, next.min - count) : 0,
      pct,
    };
  }

  function plural(n, singular, pluralWord) {
    return n + ' ' + (n > 1 ? pluralWord : singular);
  }

  function pctOf(value, total) {
    if (!total || total <= 0) return 0;
    return Math.max(0, Math.min(100, Math.round((value / total) * 100)));
  }

  function formatDateFR(iso) {
    try {
      return new Date(iso).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch (_) {
      return '';
    }
  }

  function collectStats(ctx) {
    const z = ctx.summary;
    const games = ctx.games || {};
    const events = Array.isArray(ctx.events) ? ctx.events : [];
    const cleanIds = new Set();
    for (const ev of events) {
      if (ev && ev.r && ctx.isClean(ev.id, ev.r)) {
        cleanIds.add(ev.id);
      }
    }
    let totalMs = 0;
    for (const g of Object.values(games)) {
      if (g && Number.isFinite(g.ms) && g.ms > 0) totalMs += g.ms;
    }
    let bestMs = null;
    if (z && z.best) {
      for (const r of Object.values(z.best)) {
        if (r && Number.isFinite(r.ms) && r.ms > 0 && (bestMs === null || r.ms < bestMs)) {
          bestMs = r.ms;
        }
      }
    }
    return {
      totalSolved: z.total,
      totalCatalog: ctx.totalCatalog,
      campaignSolved: z.campaign.size,
      campaignTotal: ctx.campaignTotal,
      freeSolved: z.free.size,
      freeTotal: ctx.freeTotal,
      watchSolved: z.watch.size,
      watchTotal: ctx.watchTotal,
      lettersSolved: z.letters.size,
      lettersTotal: ctx.lettersTotal,
      tidesSolved: z.tides.size,
      tidesTotal: ctx.tidesTotal,
      hasBonus: Boolean(ctx.hasBonus),
      extraSolved: z.tides.size + (ctx.hasBonus ? 1 : 0),
      extraTotal: ctx.tidesTotal + 1,
      cleanSolved: cleanIds.size,
      perfectSolved: z.tally.perfect || 0,
      awardsWon: Object.keys(z.won).length,
      awardsTotal: ctx.awardsTotal,
      wonMap: z.won || {},
      tallyMap: z.tally || {},
      totalMs,
      bestMs,
      hideTime: Boolean(ctx.hideTime),
    };
  }

  function rainSvgMarkup() {
    const farDrops = [
      [18, 6, 9, 44], [52, 26, 43, 64], [86, 10, 77, 48], [122, 32, 113, 70],
      [158, 14, 149, 52], [194, 28, 185, 66], [228, 8, 219, 46], [34, 88, 25, 126],
      [70, 108, 61, 146], [106, 82, 97, 120], [144, 102, 135, 140], [180, 90, 171, 128],
      [214, 112, 205, 150], [20, 164, 11, 202], [58, 182, 49, 220], [96, 168, 87, 206],
      [134, 188, 125, 226], [172, 170, 163, 208], [210, 186, 201, 224], [244, 162, 235, 200],
    ];
    const nearDrops = [
      [26, 4, 12, 62], [74, 22, 60, 80], [128, 8, 114, 66], [176, 30, 162, 88],
      [224, 12, 210, 70], [46, 96, 32, 154], [98, 114, 84, 172], [150, 92, 136, 150],
      [202, 108, 188, 166], [16, 172, 2, 230], [68, 190, 54, 248], [120, 174, 106, 232],
      [168, 192, 154, 250], [218, 176, 204, 234],
    ];
    const toLines = (arr) =>
      arr
        .map(([x1, y1, x2, y2]) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>')
        .join('');
    return (
      '<div class="cover3-rain15" aria-hidden="true">' +
      '<svg class="cover3-rain-layer15 cover3-rain-far15" viewBox="0 0 260 260" preserveAspectRatio="none">' +
      '<defs><linearGradient id="rainFar15" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#cfe9f5" stop-opacity="0"/>' +
      '<stop offset="65%" stop-color="#d7eef8" stop-opacity="0.58"/>' +
      '<stop offset="100%" stop-color="#fff4db" stop-opacity="0.06"/>' +
      '</linearGradient></defs>' +
      '<g stroke="url(#rainFar15)" stroke-width="0.9" stroke-linecap="round">' +
      toLines(farDrops) +
      '</g></svg>' +
      '<svg class="cover3-rain-layer15 cover3-rain-near15" viewBox="0 0 260 260" preserveAspectRatio="none">' +
      '<defs><linearGradient id="rainNear15" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#e3f4fc" stop-opacity="0"/>' +
      '<stop offset="72%" stop-color="#eef8fc" stop-opacity="0.82"/>' +
      '<stop offset="100%" stop-color="#f7dfb0" stop-opacity="0.12"/>' +
      '</linearGradient></defs>' +
      '<g stroke="url(#rainNear15)" stroke-width="1.2" stroke-linecap="round">' +
      toLines(nearDrops) +
      '</g></svg>' +
      '</div>'
    );
  }

  function decoFrameMarkup() {
    const cornerSvg =
      '<svg viewBox="0 0 28 28" aria-hidden="true">' +
      '<path d="M2 26V6a4 4 0 0 1 4-4h20M7 26V10a3 3 0 0 1 3-3h16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>' +
      '<path d="M11 11l3-3 3 3-3 3z" fill="currentColor" opacity="0.72"/>' +
      '</svg>';
    return (
      '<div class="cover3-frame15" aria-hidden="true">' +
      '<span class="cover3-corner15 tl">' + cornerSvg + '</span>' +
      '<span class="cover3-corner15 tr">' + cornerSvg + '</span>' +
      '<span class="cover3-corner15 bl">' + cornerSvg + '</span>' +
      '<span class="cover3-corner15 br">' + cornerSvg + '</span>' +
      '</div>'
    );
  }

  function beaconGlintsMarkup21() {
    return (
      '<div class="cover3-beacon21" aria-hidden="true"></div>' +
      '<div class="cover3-glints21" aria-hidden="true">' +
      '<span class="cover3-glint21 g1"></span>' +
      '<span class="cover3-glint21 g2"></span>' +
      '<span class="cover3-glint21 g3"></span>' +
      '<span class="cover3-glint21 g4"></span>' +
      '<span class="cover3-glint21 g5"></span>' +
      '</div>'
    );
  }

  function clockMedallionMarkup() {
    const ticks = [];
    for (let i = 0; i < 12; i++) {
      const angle = i * 30;
      const major = i % 3 === 0;
      ticks.push(
        '<line x1="50" y1="' +
          (major ? '7' : '9.5') +
          '" x2="50" y2="' +
          (major ? '14.5' : '13.2') +
          '" stroke="currentColor" stroke-width="' +
          (major ? '1.85' : '1.0') +
          '" stroke-linecap="round" opacity="' +
          (major ? '0.96' : '0.62') +
          '" transform="rotate(' +
          angle +
          ' 50 50)"/>',
      );
    }
    return (
      '<div class="cover3-clock15" aria-hidden="true">' +
      '<svg class="cover3-clock-svg15" viewBox="0 0 100 100">' +
      '<defs>' +
      '<radialGradient id="coverDial21" cx="42%" cy="34%" r="65%">' +
      '<stop offset="0%" stop-color="#193a4b" stop-opacity="0.72"/>' +
      '<stop offset="72%" stop-color="#081a26" stop-opacity="0.88"/>' +
      '<stop offset="100%" stop-color="#041018" stop-opacity="0.96"/>' +
      '</radialGradient>' +
      '</defs>' +
      '<circle cx="50" cy="50" r="47.5" fill="url(#coverDial21)" stroke="currentColor" stroke-width="1.45" opacity="0.95"/>' +
      '<circle cx="50" cy="50" r="43.2" fill="none" stroke="currentColor" stroke-width="0.65" opacity="0.54"/>' +
      '<circle cx="50" cy="50" r="34.5" fill="none" stroke="currentColor" stroke-width="0.65" stroke-dasharray="1.4 2.6" opacity="0.46"/>' +
      '<polygon points="50,3.2 52.3,5.5 50,7.8 47.7,5.5" fill="#f7dfa8" opacity="0.92"/>' +
      '<g class="cover3-clock-ticks15">' +
      ticks.join('') +
      '</g>' +
      '<line class="cover3-hour-hand15" x1="50" y1="50" x2="50" y2="22.5" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" transform="rotate(-0.5 50 50)"/>' +
      '<line class="cover3-minute-hand15" x1="50" y1="50" x2="50" y2="14" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" transform="rotate(-6 50 50)"/>' +
      '<g class="cover3-second-hand15">' +
      '<line x1="50" y1="57" x2="50" y2="11.5" stroke="#fae4b2" stroke-width="0.95" stroke-linecap="round"/>' +
      '<circle cx="50" cy="11.5" r="1.5" fill="#fae4b2"/>' +
      '</g>' +
      '</svg>' +
      '<span class="cover3-seal">N</span>' +
      '</div>'
    );
  }

  function coverRulesIconSvg() {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M5 4.8A2.8 2.8 0 0 1 7.8 2H19v17.2H7.8A2.8 2.8 0 0 0 5 22z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/>' +
      '<path d="M5 19.2V4.8M10.2 8.2a2.1 2.1 0 1 1 2.9 1.9c-.8.4-1.1.8-1.1 1.6v.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>' +
      '<circle cx="12" cy="15.2" r="1.05" fill="currentColor"/>' +
      '</svg>'
    );
  }

  function coverSettingsIconSvg() {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.65"/>' +
      '<path d="M12 3.2v2.3M12 18.5v2.3M4.4 7.6l2 1.2M17.6 15.2l2 1.2M4.4 16.4l2-1.2M17.6 8.8l2-1.2" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function soundIconSvg(isOn) {
    if (isOn) {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8L13 5.4v13.2l-4.7-4.1H4.5z" fill="currentColor"/><path d="M16.2 8.7a4.8 4.8 0 0 1 0 6.6M18.6 6.3a8.2 8.2 0 0 1 0 11.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h3.8L13 5.4v13.2l-4.7-4.1H4.5z" fill="currentColor" opacity="0.82"/><path d="M16.2 9.2l4.6 5.6M20.8 9.2l-4.6 5.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  }

  function renderSoundPill(isOn) {
    const label = isOn ? 'Ambiance : Activée' : 'Ambiance : Coupée';
    return (
      '<button type="button" data-a="toggleSound14" class="sound-pill14' +
      (isOn ? ' is-on' : '') +
      '" aria-pressed="' +
      (isOn ? 'true' : 'false') +
      '" aria-label="' +
      label +
      ' — basculer l’ambiance sonore de Valbrume">' +
      soundIconSvg(isOn) +
      '<span>' +
      label +
      '</span></button>'
    );
  }

  function renderCover(ctx) {
    const p3 = loadLocalProfile();
    const badgeId =
      ctx && ctx.card && Number.isInteger(ctx.card.badge)
        ? badgeFromCardIndex(ctx.card.badge)
        : p3.badge;
    const badgeMeta = getBadgeMeta(badgeId);
    const solved = ctx.summary.total;
    const grade = computeGrade(solved, ctx.ranks);
    const displayPseudo = resolveUnifiedPseudo(p3, ctx);
    const displayTitle = (ctx && ctx.displayTitle) || grade.title;
    const emblemText = (ctx && ctx.emblem) || badgeMeta.emblem || '';
    const avatarMarkup =
      ctx && ctx.card && ctx.card.face >= 0 && ctx.photoHtml ? ctx.photoHtml : badgeMeta.svg;
    const hasResume = Boolean(ctx.resumeTitle);
    const playLabel = hasResume ? 'Reprendre · ' + escapeHtml(ctx.resumeTitle) : 'Jouer';
    const playMeta = hasResume
      ? '<span class="cover3-meta">Reprendre votre enquête en cours</span>'
      : '<span class="cover3-meta">Ouvrir le bureau des enquêtes</span>';
    const soundOn = Boolean(ctx && ctx.soundOn);
    const dailyBtnMarkup =
      (ctx && ctx.dailyButtonHtml) ||
      (global.NocturneDailyChallenge && ctx && (ctx.dailyPool || ctx.totalCatalog)
        ? global.NocturneDailyChallenge.renderCoverButton(ctx.dailyPool || ctx.totalCatalog, undefined, ctx.dailyCaseTitle)
        : '');
    const profileMeta =
      escapeHtml(displayPseudo) +
      ' · ' +
      (emblemText ? escapeHtml(emblemText) + ' ' : '') +
      escapeHtml(displayTitle) +
      ' · ' +
      plural(solved, 'affaire classée', 'affaires classées');

    return (
      '<section class="cover3 cover3-poster15" aria-labelledby="cover3-title">' +
      '<div class="cover3-backdrop15" role="img" aria-label="Port de Valbrume sous la pluie"></div>' +
      '<div class="cover3-mist15" aria-hidden="true"></div>' +
      beaconGlintsMarkup21() +
      rainSvgMarkup() +
      decoFrameMarkup() +
      '<div class="cover3-topbar">' +
      '<span class="cover3-locale15" aria-label="Port de Valbrume, 23 heures 59">' +
      '<i class="cover3-dot15" aria-hidden="true"></i>' +
      '<span>Port de Valbrume · 23 h 59</span>' +
      '</span>' +
      renderSoundPill(soundOn) +
      '</div>' +
      '<header class="cover3-hero15 cover3-head">' +
      '<div class="cover3-crest15" aria-hidden="true">' +
      '<span class="cover3-rule15"></span>' +
      clockMedallionMarkup() +
      '<span class="cover3-rule15"></span>' +
      '</div>' +
      '<small class="kicker">Valbrume · Dossiers de nuit</small>' +
      '<h1 id="cover3-title">NOCTURNE</h1>' +
      '<p class="cover3-sub">La minute absente</p>' +
      '<div class="cover3-divider15" aria-hidden="true">' +
      '<svg viewBox="0 0 180 14"><line x1="4" y1="7" x2="76" y2="7" stroke="currentColor" stroke-width="0.9" opacity="0.55"/><polygon points="90,2 96,7 90,12 84,7" fill="currentColor"/><line x1="104" y1="7" x2="176" y2="7" stroke="currentColor" stroke-width="0.9" opacity="0.55"/></svg>' +
      '</div>' +
      '<p class="cover3-tagline15">Chaque témoignage est vrai. Une minute manque au registre.</p>' +
      '</header>' +
      '<div class="cover3-dock15">' +
      '<div class="cover3-status21" aria-label="Catalogue hors-ligne : 2 chapitres et ' +
      ((ctx && ctx.totalCatalog) || 69) +
      ' affaires">' +
      '<span>Chapitres I &amp; II</span>' +
      '<i aria-hidden="true">◆</i>' +
      '<span>' +
      ((ctx && ctx.totalCatalog) || 69) +
      ' enquêtes</span>' +
      '<i aria-hidden="true">◆</i>' +
      '<span>' +
      plural(solved, 'classée', 'classées') +
      '</span>' +
      '</div>' +
      '<div class="cover3-actions">' +
      '<button type="button" data-a="enterHub3" class="primary cover3-play" aria-label="' +
      (hasResume ? 'Reprendre l’enquête en cours : ' + escapeHtml(ctx.resumeTitle) : 'Jouer — ouvrir le bureau des enquêtes') +
      '"><span class="cover3-play-copy"><strong>' +
      playLabel +
      '</strong>' +
      playMeta +
      '</span><span class="cover3-chevron15" aria-hidden="true">›</span></button>' +
      dailyBtnMarkup +
      '<button type="button" data-a="openProfile3" class="cover3-profile-btn" aria-label="Ouvrir la carte professionnelle (' +
      escapeHtml(badgeMeta.label) +
      ') : ' +
      profileMeta +
      '">' +
      '<span class="cover3-profile-row">' +
      '<span class="cover3-badge-ico' +
      (ctx && ctx.card && ctx.card.face >= 0 ? ' has-photo' : '') +
      '" aria-hidden="true">' +
      avatarMarkup +
      '</span>' +
      '<span class="cover3-profile-txt"><strong>Carte professionnelle</strong><span class="cover3-meta">' +
      profileMeta +
      '</span></span>' +
      '<span class="cover3-card-arrow15" aria-hidden="true">›</span>' +
      '</span></button>' +
      '</div>' +
      '<div class="cover3-foot15" role="group" aria-label="Aide et préférences">' +
      '<button type="button" data-a="coverRules15" class="cover3-foot-btn15" aria-label="Comment jouer — lire les règles d’enquête">' +
      coverRulesIconSvg() +
      '<span>Comment jouer</span></button>' +
      '<button type="button" data-a="settings" class="cover3-foot-btn15" aria-label="Ouvrir les réglages">' +
      coverSettingsIconSvg() +
      '<span>Réglages</span></button>' +
      '</div>' +
      '<div class="cover3-colophon15" aria-hidden="true">Édition 1.0.0 · Enquêtes hors-ligne</div>' +
      '</div>' +
      '</section>'
    );
  }

  function renderModeBar(label, value, total) {
    const pct = pctOf(value, total);
    return (
      '<div class="profile3-mode-item">' +
      '<div class="profile3-mode-head">' +
      '<span>' +
      escapeHtml(label) +
      '</span>' +
      '<strong>' +
      value +
      ' / ' +
      total +
      '</strong>' +
      '</div>' +
      '<div class="profile3-bar profile3-bar-sm" role="progressbar" aria-label="' +
      escapeHtml(label) +
      '" aria-valuemin="0" aria-valuemax="' +
      total +
      '" aria-valuenow="' +
      value +
      '"><span class="profile3-bar-fill" style="width:' +
      pct +
      '%"></span></div>' +
      '</div>'
    );
  }

  function awardIconSvg(unlocked) {
    if (unlocked) {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9.6 9.6l1.7 1.7 3.3-3.4M8.8 14.4L7.4 21l4.6-2.2L16.6 21l-1.4-6.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  }

  function renderAwardsPanel(ctx, stats, grade) {
    const list = Array.isArray(ctx.awardsList) ? ctx.awardsList : [];
    const wonPct = pctOf(stats.awardsWon, stats.awardsTotal);

    if (!list.length) {
      const milestones = [
        {
          name: 'Sans aide logique',
          detail: plural(stats.cleanSolved, 'affaire résolue', 'affaires résolues') + ' sans assistance',
          unlocked: stats.cleanSolved > 0,
        },
        {
          name: 'Sans erreur (1 accusation)',
          detail: plural(stats.perfectSolved, 'affaire parfaite', 'affaires parfaites'),
          unlocked: stats.perfectSolved > 0,
        },
        {
          name: 'Dossier de la Douane',
          detail: stats.hasBonus ? 'Affaire classée' : 'Débloqué après la campagne',
          unlocked: stats.hasBonus,
        },
      ];
      const rows = milestones
        .map(
          (m) =>
            '<li class="profile3-award ' +
            (m.unlocked ? 'unlocked' : 'locked') +
            '"><span class="profile3-award-ico">' +
            awardIconSvg(m.unlocked) +
            '</span><div class="profile3-award-body"><strong>' +
            escapeHtml(m.name) +
            '</strong><small>' +
            escapeHtml(m.detail) +
            '</small></div></li>'
        )
        .join('');
      return (
        '<div class="profile3-card">' +
        '<h3 class="profile3-section-title">Vitrine des distinctions</h3>' +
        '<p class="profile3-rank-next">' +
        stats.awardsWon +
        ' / ' +
        stats.awardsTotal +
        ' distinctions obtenues · Grade « ' +
        escapeHtml(grade.title) +
        ' »</p>' +
        '<ul class="profile3-awards-list">' +
        rows +
        '</ul></div>'
      );
    }

    const categories = ['Parcours', 'Maîtrise'];
    const sectionsMarkup = categories
      .map((cat) => {
        const items = list.filter((a) => (a.category || 'Parcours') === cat);
        if (!items.length) return '';
        const unlockedCount = items.filter((a) => Boolean(stats.wonMap[a.id])).length;
        const cards = items
          .map((a) => {
            const unlocked = Boolean(stats.wonMap[a.id]);
            const cur = Math.min(a.target || 1, Math.max(0, Number(stats.tallyMap[a.id]) || 0));
            const progLabel = unlocked
              ? 'Obtenue · ' + escapeHtml(a.item || 'Distinction')
              : 'Objectif · ' + cur + ' / ' + (a.target || 1);
            return (
              '<li class="profile3-award ' +
              (unlocked ? 'unlocked' : 'locked') +
              '">' +
              '<span class="profile3-award-ico">' +
              awardIconSvg(unlocked) +
              '</span>' +
              '<div class="profile3-award-body">' +
              '<div class="profile3-award-head">' +
              '<strong>' +
              escapeHtml(a.name) +
              '</strong>' +
              '<span class="profile3-award-state">' +
              progLabel +
              '</span>' +
              '</div>' +
              '<p>' +
              escapeHtml(a.text) +
              '</p>' +
              '</div>' +
              '</li>'
            );
          })
          .join('');
        return (
          '<div class="profile3-card">' +
          '<div class="profile3-rank-head">' +
          '<h3 class="profile3-section-title">' +
          escapeHtml(cat) +
          '</h3>' +
          '<span class="profile3-rank-next">' +
          unlockedCount +
          ' / ' +
          items.length +
          '</span>' +
          '</div>' +
          '<ul class="profile3-awards-list">' +
          cards +
          '</ul>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="profile3-card">' +
      '<div class="profile3-rank-head">' +
      '<h3 class="profile3-section-title">Vitrine des distinctions</h3>' +
      '<span class="profile3-rank-next">' +
      stats.awardsWon +
      ' / ' +
      stats.awardsTotal +
      ' obtenues</span>' +
      '</div>' +
      '<div class="profile3-bar" role="progressbar" aria-label="Distinctions obtenues" aria-valuemin="0" aria-valuemax="' +
      stats.awardsTotal +
      '" aria-valuenow="' +
      stats.awardsWon +
      '"><span class="profile3-bar-fill" style="width:' +
      wonPct +
      '%"></span></div>' +
      '<p class="profile3-hint">Grade actuel : <strong>' +
      escapeHtml(grade.title) +
      '</strong> · ' +
      (stats.hasBonus ? 'Douane classée' : 'Douane à ouvrir après la campagne') +
      ' · ' +
      plural(stats.cleanSolved, 'affaire sans aide', 'affaires sans aide') +
      '.</p>' +
      '</div>' +
      sectionsMarkup
    );
  }

  function renderProfile(ctx) {
    const p3 = loadLocalProfile();
    const activeBadgeId =
      ctx && ctx.card && Number.isInteger(ctx.card.badge)
        ? badgeFromCardIndex(ctx.card.badge)
        : p3.badge;
    const badgeMeta = getBadgeMeta(activeBadgeId);
    const stats = collectStats(ctx);
    const rankList =
      Array.isArray(ctx && ctx.ranks) && ctx.ranks.length
        ? ctx.ranks.map((r) => (Array.isArray(r) ? { min: r[0], title: r[1] } : r))
        : TIERS;
    const grade = computeGrade(stats.totalSolved, rankList);
    const displayPseudo = resolveUnifiedPseudo(p3, ctx);
    const displayTitle = (ctx && ctx.displayTitle) || grade.title;
    const emblemText = (ctx && ctx.emblem) || badgeMeta.emblem || '';
    const sealText =
      ctx && ctx.card && grade.index >= 3 && ctx.seal
        ? '<span class="profile3-seal" aria-label="Sceau">' + escapeHtml(ctx.seal) + '</span>'
        : '';
    const avatarMarkup =
      ctx && ctx.card && ctx.card.face >= 0 && ctx.photoHtml ? ctx.photoHtml : badgeMeta.svg;
    const since = formatDateFR(p3.createdAt);
    const statusText = statusFlash;
    statusFlash = '';

    const gradeCounterText = grade.next
      ? stats.totalSolved + ' / ' + grade.next.min + ' affaires classées · Prochain : « ' + escapeHtml(grade.next.title) + ' »'
      : 'Grade maximal atteint · ' + stats.totalSolved + ' / ' + stats.totalCatalog + ' affaires classées';

    const gradeShortRatio = grade.next
      ? stats.totalSolved + ' / ' + grade.next.min + ' affaires classées'
      : stats.totalSolved + ' / ' + stats.totalCatalog + ' affaires classées';

    const tiersMarkup = rankList.map((t, i) => {
      const cls = i === grade.index ? 'current' : i < grade.index ? 'reached' : '';
      return (
        '<li class="' +
        cls +
        '">' +
        escapeHtml(t.title) +
        '<small>' +
        (t.min === 0 ? 'Départ' : t.min + '+ affaires') +
        '</small></li>'
      );
    }).join('');

    const timeVal = stats.hideTime
      ? 'Masqué'
      : stats.totalMs > 0
        ? ctx.formatTime(stats.totalMs)
        : '0 s';

    const bestCard =
      !stats.hideTime && stats.bestMs !== null
        ? '<div class="profile3-stat profile3-stat-wide">' +
          '<span class="profile3-stat-val">' +
          escapeHtml(ctx.formatTime(stats.bestMs)) +
          '</span><span class="profile3-stat-lbl">Meilleur temps certifié (sans aide, 1 accusation)</span></div>'
        : '';

    const primaryBadges = BADGES.slice(0, 3);
    const badgesMarkup = primaryBadges.map((b) => {
      const selected = b.id === activeBadgeId;
      return (
        '<button type="button" role="radio" aria-checked="' +
        (selected ? 'true' : 'false') +
        '" data-a="setBadge3:' +
        b.id +
        '" class="profile3-badge-opt' +
        (selected ? ' selected' : '') +
        '" aria-label="Insigne ' +
        escapeHtml(b.label) +
        ' — ' +
        escapeHtml(b.desc) +
        '">' +
        '<span class="profile3-badge-svg">' +
        b.svg +
        '</span>' +
        '<span>' +
        escapeHtml(b.label) +
        '</span>' +
        '</button>'
      );
    }).join('');

    const tabsMarkup = TABS.map((t) => {
      const sel = t.id === activeTab;
      return (
        '<button type="button" role="tab" id="p3-tab-' +
        t.id +
        '" aria-selected="' +
        (sel ? 'true' : 'false') +
        '" aria-controls="p3-panel-' +
        t.id +
        '" tabindex="' +
        (sel ? '0' : '-1') +
        '" data-a="profileTab3:' +
        t.id +
        '" class="profile3-tab' +
        (sel ? ' active' : '') +
        '">' +
        escapeHtml(t.label) +
        '</button>'
      );
    }).join('');

    let tabPanelHtml = '';
    if (activeTab === 'summary') {
      tabPanelHtml =
        '<div id="p3-panel-summary" class="profile3-tabpanel" role="tabpanel" aria-labelledby="p3-tab-summary">' +
        '<div class="profile3-card">' +
        '<div class="profile3-id-head">' +
        '<span class="profile3-monogram' +
        (ctx && ctx.card && ctx.card.face >= 0 ? ' has-photo' : '') +
        '" aria-hidden="true">' +
        avatarMarkup +
        '</span>' +
        '<div class="profile3-id-meta">' +
        '<strong>' +
        escapeHtml(displayPseudo) +
        '</strong>' +
        '<small>' +
        (emblemText ? escapeHtml(emblemText) + ' ' : '') +
        escapeHtml(displayTitle) +
        ' · Insigne ' +
        escapeHtml(badgeMeta.label) +
        '</small>' +
        (since ? '<p class="profile3-since">Carte locale ouverte le ' + escapeHtml(since) + '</p>' : '') +
        '</div>' +
        sealText +
        '</div>' +
        '<form id="p3-form" class="profile3-form" novalidate>' +
        '<label for="p3-pseudo">Nom sur la carte (1 à 20 caractères · local uniquement)</label>' +
        '<div class="profile3-form-row">' +
        '<input id="p3-pseudo" name="pseudo" type="text" maxlength="' +
        MAX_PSEUDO +
        '" autocomplete="off" spellcheck="false" value="' +
        escapeHtml(displayPseudo) +
        '" placeholder="' +
        DEFAULT_PSEUDO +
        '">' +
        '<button type="submit" class="primary profile3-save">Enregistrer</button>' +
        '</div>' +
        '<div id="p3-status" class="profile3-status" role="status" aria-live="polite">' +
        escapeHtml(statusText) +
        '</div>' +
        '</form>' +
        (Array.isArray(ctx && ctx.faceChoices) && ctx.faceChoices.length
          ? '<div class="profile3-badge-block">' +
            '<span id="p3-face-lbl" class="profile3-badge-lbl">Portrait de carte</span>' +
            '<div class="profile3-faces" role="radiogroup" aria-labelledby="p3-face-lbl">' +
            ctx.faceChoices
              .map((fc) => {
                const selected = ctx.card && ctx.card.face === fc.value;
                return (
                  '<button type="button" role="radio" aria-checked="' +
                  (selected ? 'true' : 'false') +
                  '" data-a="setFace3:' +
                  fc.value +
                  '" class="profile3-face-opt' +
                  (selected ? ' selected' : '') +
                  '" aria-label="' +
                  escapeHtml(fc.label) +
                  '">' +
                  fc.html +
                  '</button>'
                );
              })
              .join('') +
            '</div></div>'
          : '') +
        '<div class="profile3-badge-block">' +
        '<span id="p3-badge-lbl" class="profile3-badge-lbl">Insigne de carte</span>' +
        '<div class="profile3-badges" role="radiogroup" aria-labelledby="p3-badge-lbl">' +
        badgesMarkup +
        '</div></div>' +
        '</div>' +

        '<div class="profile3-card">' +
        '<div class="profile3-rank-head">' +
        '<span class="profile3-rank-name">' +
        escapeHtml(grade.title) +
        '</span>' +
        '<span class="profile3-rank-next">' +
        gradeShortRatio +
        '</span></div>' +
        '<div class="profile3-bar" role="progressbar" aria-label="Progression vers le grade suivant" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
        grade.pct +
        '"><span class="profile3-bar-fill" style="width:' +
        grade.pct +
        '%"></span></div>' +
        '<div class="profile3-stats">' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        stats.totalSolved +
        ' / ' +
        stats.totalCatalog +
        '</span><span class="profile3-stat-lbl">Affaires classées</span></div>' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        stats.awardsWon +
        ' / ' +
        stats.awardsTotal +
        '</span><span class="profile3-stat-lbl">Distinctions</span></div>' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        stats.cleanSolved +
        '</span><span class="profile3-stat-lbl">Sans aide logique</span></div>' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        escapeHtml(timeVal) +
        '</span><span class="profile3-stat-lbl">Temps en enquête</span></div>' +
        '</div></div>' +
        '</div>';
    } else if (activeTab === 'progress') {
      tabPanelHtml =
        '<div id="p3-panel-progress" class="profile3-tabpanel" role="tabpanel" aria-labelledby="p3-tab-progress">' +
        '<div class="profile3-card" aria-labelledby="p3-rank-title">' +
        '<h3 id="p3-rank-title" class="profile3-section-title">Grade de Valbrume</h3>' +
        '<div class="profile3-rank-head">' +
        '<span class="profile3-rank-name">' +
        escapeHtml(grade.title) +
        '</span>' +
        '<span class="profile3-rank-next">' +
        gradeCounterText +
        '</span></div>' +
        '<div class="profile3-bar" role="progressbar" aria-label="Progression vers le grade suivant" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
        grade.pct +
        '"><span class="profile3-bar-fill" style="width:' +
        grade.pct +
        '%"></span></div>' +
        '<ol class="profile3-tiers">' +
        tiersMarkup +
        '</ol></div>' +

        '<div class="profile3-card" aria-labelledby="p3-modes-title">' +
        '<h3 id="p3-modes-title" class="profile3-section-title">Avancement par mode</h3>' +
        '<div class="profile3-modes">' +
        renderModeBar('Campagne', stats.campaignSolved, stats.campaignTotal) +
        renderModeBar('Jeu libre', stats.freeSolved, stats.freeTotal) +
        renderModeBar('Affaires de garde', stats.watchSolved, stats.watchTotal) +
        renderModeBar('Courrier du jour', stats.lettersSolved, stats.lettersTotal) +
        renderModeBar('Chambre des marées', stats.tidesSolved, stats.tidesTotal) +
        renderModeBar('Douane (dossier bonus)', stats.hasBonus ? 1 : 0, 1) +
        '</div></div>' +

        '<div class="profile3-card" aria-labelledby="p3-stats-title">' +
        '<h3 id="p3-stats-title" class="profile3-section-title">Maîtrise & temps</h3>' +
        '<div class="profile3-stats">' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        stats.cleanSolved +
        '</span><span class="profile3-stat-lbl">Sans aide logique</span></div>' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        stats.perfectSolved +
        '</span><span class="profile3-stat-lbl">Sans erreur (1 acc.)</span></div>' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        stats.awardsWon +
        ' / ' +
        stats.awardsTotal +
        '</span><span class="profile3-stat-lbl">Distinctions</span></div>' +
        '<div class="profile3-stat"><span class="profile3-stat-val">' +
        escapeHtml(timeVal) +
        '</span><span class="profile3-stat-lbl">Temps en enquête</span></div>' +
        bestCard +
        '</div></div>' +
        '</div>';
    } else {
      tabPanelHtml =
        '<div id="p3-panel-awards" class="profile3-tabpanel" role="tabpanel" aria-labelledby="p3-tab-awards">' +
        renderAwardsPanel(ctx, stats, grade) +
        '</div>';
    }

    return (
      '<section class="profile3" aria-labelledby="p3-title">' +
      '<div class="profile3-top">' +
      '<button type="button" data-a="cover3" class="profile3-back" aria-label="Retour à l’écran d’ouverture">‹ Retour</button>' +
      '<h2 id="p3-title">Carte professionnelle</h2>' +
      '<span class="profile3-spacer" aria-hidden="true"></span>' +
      '</div>' +
      '<div class="profile3-tabs" role="tablist" aria-label="Sections de la carte professionnelle">' +
      tabsMarkup +
      '</div>' +
      (stats.totalSolved === 0
        ? '<p class="profile3-onboard14">Classez votre première affaire en Campagne pour débloquer votre premier grade et enrichir votre carte.</p>'
        : '') +
      tabPanelHtml +
      '<div class="profile3-actions">' +
      '<button type="button" data-a="identity" class="wide">Modifier ma carte professionnelle</button>' +
      '<button type="button" data-a="roster" class="wide">Carrières locales</button>' +
      '<button type="button" data-a="settings" class="wide">Réglages & Accessibilité</button>' +
      '<button type="button" data-a="storage" class="wide">Sauvegardes & Progression</button>' +
      '<button type="button" data-a="resetProfile3Step1" class="wide profile3-reset-btn">Réinitialiser ma carte locale</button>' +
      '<button type="button" data-a="cover3" class="wide">Retour à l’ouverture</button>' +
      '</div>' +
      '</section>'
    );
  }

  // Navigation clavier ARIA pour les onglets du Profil (Flèches gauche/droite, Début, Fin)
  let kbBound = false;
  function initKeyboardNav() {
    if (kbBound || !global.document || typeof global.document.addEventListener !== 'function') return;
    kbBound = true;
    global.document.addEventListener('keydown', (e) => {
      const tab = e.target && e.target.closest ? e.target.closest('.profile3 [role="tab"]') : null;
      if (!tab) return;
      const curIdx = TABS.findIndex((t) => 'p3-tab-' + t.id === tab.id);
      if (curIdx < 0) return;
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (curIdx + 1) % TABS.length;
      else if (e.key === 'ArrowLeft') nextIdx = (curIdx - 1 + TABS.length) % TABS.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = TABS.length - 1;
      if (nextIdx < 0) return;
      e.preventDefault();
      const targetBtn = global.document.getElementById('p3-tab-' + TABS[nextIdx].id);
      if (targetBtn) {
        targetBtn.click();
        const refreshed = global.document.getElementById('p3-tab-' + TABS[nextIdx].id);
        if (refreshed) refreshed.focus();
      }
    });
  }

  global.NocturneCoverProfile = Object.freeze({
    STORAGE_KEY,
    DEFAULT_PSEUDO,
    DEFAULT_BADGE,
    MAX_PSEUDO,
    TIERS,
    TABS,
    BADGES,
    escapeHtml,
    sanitizePseudo,
    sanitizeBadge,
    getBadgeMeta,
    badgeFromCardIndex,
    badgeToCardIndex,
    syncFromCard,
    loadLocalProfile,
    savePseudo,
    setBadge,
    setTab,
    getTab,
    resetLocalProfile,
    hydrateFromNativeMirror,
    computeGrade,
    renderSoundPill,
    renderCover,
    renderProfile,
    initKeyboardNav,
  });
  if (!global.__NOCTURNE_NO_AUTO_INIT__ && global.document) {
    initKeyboardNav();
  }
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) { module.exports = (typeof window !== 'undefined' ? window : globalThis).NocturneCoverProfile; }
