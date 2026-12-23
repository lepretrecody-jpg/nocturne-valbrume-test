/* NOCTURNE · La minute absente — Logique pure Défi du jour & série (1.0.0)
 *
 * Module sans dépendance DOM/CSS/iOS :
 * - Tirage déterministe 100 % hors ligne à partir de la date locale (YYYY-MM-DD).
 * - Stockage dédié `nocturne_daily_v1` via adaptateur `NocturneLocalStorage` ou `localStorage`.
 * - Maintien strict de l'invariant `streakBest >= streakCurrent`.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'nocturne_daily_v1';
  const MAX_HISTORY = 30;

  function todayLocalKey(dateObj) {
    const d = dateObj && typeof dateObj.getFullYear === 'function' && typeof dateObj.getMonth === 'function' && typeof dateObj.getDate === 'function' ? dateObj : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function prevLocalKey(dateKey) {
    const parts = String(dateKey || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return '';
    const d = new Date(parts[0], parts[1] - 1, parts[2] - 1);
    return todayLocalKey(d);
  }

  function hashDateKey(dateKey) {
    let h = 2166136261 >>> 0;
    const s = String(dateKey || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function defaultState() {
    return {
      version: 1,
      lastDate: '',
      status: 'idle',
      streakCurrent: 0,
      streakBest: 0,
      history: [],
    };
  }

  function loadState(storage) {
    try {
      const store = storage || global.NocturneLocalStorage || global.localStorage;
      const raw = store && typeof store.getItem === 'function' ? store.getItem(STORAGE_KEY) : null;
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaultState();
      const st = defaultState();
      st.lastDate = typeof parsed.lastDate === 'string' ? parsed.lastDate : '';
      st.status =
        parsed.status === 'completed' || parsed.status === 'in_progress' ? parsed.status : 'idle';
      st.streakCurrent = Math.max(0, Number(parsed.streakCurrent) || 0);
      st.streakBest = Math.max(st.streakCurrent, Number(parsed.streakBest) || 0);
      st.history = Array.isArray(parsed.history)
        ? parsed.history
            .filter((x) => x && typeof x.date === 'string')
            .slice(-MAX_HISTORY)
        : [];
      return st;
    } catch (_) {
      return defaultState();
    }
  }

  function saveState(st, storage) {
    try {
      const store = storage || global.NocturneLocalStorage || global.localStorage;
      if (store && typeof store.setItem === 'function') {
        store.setItem(STORAGE_KEY, JSON.stringify(st));
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function reconcileDay(st, todayKey) {
    const copy = {
      version: 1,
      lastDate: st.lastDate,
      status: st.status,
      streakCurrent: st.streakCurrent,
      streakBest: Math.max(st.streakBest, st.streakCurrent),
      history: st.history.slice(),
    };
    if (!copy.lastDate || copy.lastDate === todayKey) {
      return copy;
    }
    const yesterday = prevLocalKey(todayKey);
    if (copy.status !== 'completed' || copy.lastDate !== yesterday) {
      copy.streakCurrent = 0;
    }
    copy.status = 'idle';
    copy.streakBest = Math.max(copy.streakBest, copy.streakCurrent);
    return copy;
  }

  function pickCaseIndex(catalogOrPool, dateKey) {
    if (Array.isArray(catalogOrPool)) {
      const pool = catalogOrPool.filter((x) => Number.isInteger(x) && x >= 0);
      if (!pool.length) return 0;
      return pool[hashDateKey(dateKey) % pool.length];
    }
    const n = Math.max(0, Number(catalogOrPool) || 0);
    if (!n) return 0;
    return hashDateKey(dateKey) % n;
  }

  function getTodayChallenge(catalogLength, dateObj, storage) {
    const dateKey = todayLocalKey(dateObj);
    const state = reconcileDay(loadState(storage), dateKey);
    const caseIndex = pickCaseIndex(catalogLength, dateKey);
    const completedToday = state.lastDate === dateKey && state.status === 'completed';
    return {
      date: dateKey,
      caseIndex,
      completed: completedToday,
      status: state.lastDate === dateKey ? state.status : 'idle',
      streakCurrent: state.streakCurrent,
      streakBest: Math.max(state.streakBest, state.streakCurrent),
      historyCount: state.history.length,
    };
  }

  function markStarted(catalogLength, dateObj, storage) {
    const dateKey = todayLocalKey(dateObj);
    const state = reconcileDay(loadState(storage), dateKey);
    if (state.lastDate === dateKey && state.status === 'completed') {
      return getTodayChallenge(catalogLength, dateObj, storage);
    }
    state.lastDate = dateKey;
    state.status = 'in_progress';
    saveState(state, storage);
    return getTodayChallenge(catalogLength, dateObj, storage);
  }

  function markCompleted(catalogLength, caseId, dateObj, storage) {
    const dateKey = todayLocalKey(dateObj);
    const state = reconcileDay(loadState(storage), dateKey);
    const alreadyDone = state.lastDate === dateKey && state.status === 'completed';

    if (!alreadyDone) {
      const yesterday = prevLocalKey(dateKey);
      const continues = state.lastDate === yesterday && state.streakCurrent > 0;
      state.streakCurrent = continues ? state.streakCurrent + 1 : 1;
      state.streakBest = Math.max(state.streakBest, state.streakCurrent);
      state.lastDate = dateKey;
      state.status = 'completed';
      const filtered = state.history.filter((h) => h.date !== dateKey);
      filtered.push({ date: dateKey, caseId: String(caseId || '') });
      state.history = filtered.slice(-MAX_HISTORY);
      saveState(state, storage);
    }
    return getTodayChallenge(catalogLength, dateObj, storage);
  }

  function getStreakSummary(dateObj, storage) {
    const dateKey = todayLocalKey(dateObj);
    const state = reconcileDay(loadState(storage), dateKey);
    return {
      date: dateKey,
      completedToday: state.lastDate === dateKey && state.status === 'completed',
      streakCurrent: state.streakCurrent,
      streakBest: Math.max(state.streakBest, state.streakCurrent),
      historyCount: state.history.length,
    };
  }

  function buildSummaryText(catalogLength, titleText, dateObj, storage) {
    const info = getTodayChallenge(catalogLength, dateObj, storage);
    const stateLabel = info.completed ? 'Résolu' : 'À résoudre';
    const titlePart = titleText ? ' · ' + String(titleText) : '';
    return (
      'NOCTURNE · Défi du jour (' +
      info.date +
      ')' +
      titlePart +
      ' · ' +
      stateLabel +
      ' · Série ' +
      info.streakCurrent +
      ' j (record ' +
      info.streakBest +
      ' j)'
    );
  }

  const api = Object.freeze({
    STORAGE_KEY,
    MAX_HISTORY,
    todayLocalKey,
    prevLocalKey,
    hashDateKey,
    defaultState,
    loadState,
    saveState,
    reconcileDay,
    pickCaseIndex,
    getTodayChallenge,
    markStarted,
    markCompleted,
    getStreakSummary,
    buildSummaryText,
  });

  global.NocturneDailyCore = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
