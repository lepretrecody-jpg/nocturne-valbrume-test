/* NOCTURNE · La minute absente — Interface Défi du jour & presse-papiers (1.0.0)
 *
 * Couche UI consommant `NocturneDailyCore` et exposant l'API rétrocompatible
 * `window.NocturneDailyChallenge`.
 */
(function (global) {
  'use strict';

  function getCore() {
    if (global.NocturneDailyCore) return global.NocturneDailyCore;
    if (typeof require === 'function') {
      try {
        return require('../core/daily-core.js');
      } catch (_) {}
    }
    throw Error('NocturneDailyCore manquant');
  }

  function renderCoverButton(catalogLength, dateObj, caseTitle) {
    const info = getCore().getTodayChallenge(catalogLength, dateObj);
    const label = info.completed ? 'Défi du jour · Résolu' : 'Défi du jour';
    const titlePart = caseTitle ? String(caseTitle) + ' · ' : '';
    const meta = info.completed
      ? 'Enquête quotidienne · ' + info.date + ' · Série ' + info.streakCurrent + ' j'
      : 'Enquête quotidienne · ' + titlePart + info.date + (info.streakCurrent > 0 ? ' · Série ' + info.streakCurrent + ' j' : ' · À résoudre');
    return (
      '<button type="button" data-a="dailyChallenge3" class="cover3-daily-btn' +
      (info.completed ? ' is-done' : '') +
      '" aria-label="' +
      label +
      ' (' +
      meta +
      ')">' +
      '<span class="cover3-daily-ico" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 9.5h17M8 3.2v3.2M16 3.2v3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="14.6" r="2.1" fill="currentColor"/></svg>' +
      '</span>' +
      '<span class="cover3-profile-txt"><strong>' +
      label +
      '</strong><span class="cover3-meta">' +
      meta +
      '</span></span><span class="cover3-card-arrow15" aria-hidden="true">›</span></button>'
    );
  }

  function renderProfileStreakCard(dateObj) {
    const s = getCore().getStreakSummary(dateObj);
    if (!s.streakCurrent && !s.streakBest && !s.historyCount) {
      return (
        '<div class="profile3-daily-summary" aria-label="Série du défi du jour">' +
        '<span>Défi du jour : <strong>0</strong></span>' +
        '<span>Meilleure série : <strong>0</strong></span>' +
        '</div>'
      );
    }
    return (
      '<div class="profile3-daily-summary" aria-label="Série du défi du jour">' +
      '<span>Série en cours : <strong>' +
      s.streakCurrent +
      ' j</strong></span>' +
      '<span>Meilleure série : <strong>' +
      s.streakBest +
      ' j</strong></span>' +
      '<span>État : <strong>' +
      (s.completedToday ? 'Résolu' : 'À résoudre') +
      '</strong></span>' +
      '</div>'
    );
  }

  function fallbackCopy(payload) {
    try {
      const doc = global.document;
      const ta = doc && typeof doc.createElement === 'function' ? doc.createElement('textarea') : null;
      if (!ta || !doc.body) return false;
      ta.value = payload;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      doc.body.appendChild(ta);
      ta.select();
      const ok = typeof doc.execCommand === 'function' && doc.execCommand('copy');
      doc.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  function copySummary(text) {
    const payload = String(text || '');
    if (!payload) return Promise.resolve(false);
    try {
      if (
        global.navigator &&
        global.navigator.clipboard &&
        typeof global.navigator.clipboard.writeText === 'function'
      ) {
        return global.navigator.clipboard
          .writeText(payload)
          .then(() => true)
          .catch(() => fallbackCopy(payload));
      }
    } catch (_) {}
    return Promise.resolve(fallbackCopy(payload));
  }

  function renderSummaryButton() {
    return (
      '<button type="button" data-a="dailyCopySummary3" class="wide cover3-copy-btn" aria-label="Copier le résumé du défi du jour">' +
      'Copier le résumé' +
      '</button>'
    );
  }

  const core = getCore();
  const api = Object.freeze({
    STORAGE_KEY: core.STORAGE_KEY,
    todayLocalKey: core.todayLocalKey,
    prevLocalKey: core.prevLocalKey,
    pickCaseIndex: core.pickCaseIndex,
    loadState: core.loadState,
    getTodayChallenge: core.getTodayChallenge,
    markStarted: core.markStarted,
    markCompleted: core.markCompleted,
    getStreakSummary: core.getStreakSummary,
    renderCoverButton,
    renderProfileStreakCard,
    buildSummaryText: core.buildSummaryText,
    copySummary,
    renderSummaryButton,
  });

  global.NocturneDailyChallenge = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
