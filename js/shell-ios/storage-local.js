/* NOCTURNE · La minute absente — Adaptateur localStorage isolé (1.0.0)
 *
 * Encapsule la lecture/écriture sécurisée des clés `nocturne_profile_v1` et `nocturne_daily_v1`.
 * Aucun effet de bord à l'import (compatible Node.js et WKWebView).
 */
(function (global) {
  'use strict';

  function getItem(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(String(key)) : null;
    } catch (_) {
      return null;
    }
  }

  function setItem(key, value) {
    try {
      if (!global.localStorage) return false;
      global.localStorage.setItem(String(key), String(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function removeItem(key) {
    try {
      if (!global.localStorage) return false;
      global.localStorage.removeItem(String(key));
      return true;
    } catch (_) {
      return false;
    }
  }

  function readJson(key, fallback) {
    const raw = getItem(key);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, obj) {
    try {
      return setItem(key, JSON.stringify(obj));
    } catch (_) {
      return false;
    }
  }

  const api = Object.freeze({
    PROFILE_KEY: 'nocturne_profile_v1',
    DAILY_KEY: 'nocturne_daily_v1',
    ONBOARDING_KEY: 'nocturne_onboarding_v1_done',
    getItem,
    setItem,
    removeItem,
    readJson,
    writeJson,
  });

  global.NocturneLocalStorage = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
