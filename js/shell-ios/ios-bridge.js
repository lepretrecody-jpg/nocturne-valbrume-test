/* NOCTURNE · La minute absente — Pont natif Capacitor iOS (1.0.0)
 *
 * Isolé du moteur Murdoku :
 * - Détecte l'exécution native Capacitor (`window.Capacitor.isNativePlatform()`).
 * - Neutralise et désenregistre tout Service Worker en contexte natif WKWebView
 *   (prévention des conflits de cache lors des mises à jour App Store).
 * - Utilise les plugins officiels exposés sur `window.Capacitor.Plugins` sans bundler requis.
 * - Fournit un miroir natif isolé pour `nocturne_profile_v1` dans Documents/nocturne-backups/nocturne-profile.json
 *   (lecture, écriture et suppression/réinitialisation sérialisées sur une file dédiée)
 *   sans jamais toucher à IndexedDB ni à selection.json.
 * - Dégrade proprement vers le comportement Web standard sur Safari / Chrome.
 */
(function (global) {
  'use strict';

  const cap = global.Capacitor;
  const isNative = Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
  const platform = cap && typeof cap.getPlatform === 'function' ? cap.getPlatform() : 'web';
  const plugins = (cap && cap.Plugins) || {};

  const MIRROR_DIR = 'nocturne-backups';
  const SELECTION_FILE = MIRROR_DIR + '/selection.json';
  const PROFILE_MIRROR_FILE = MIRROR_DIR + '/nocturne-profile.json';
  let mirrorChain = Promise.resolve();
  let profileMirrorChain = Promise.resolve();
  let lifecycleBound = false;

  if (isNative && platform === 'ios') {
    const markBody = () => {
      if (global.document && global.document.body) {
        global.document.body.classList.add('ios-native');
      }
    };
    if (global.document && global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', markBody, { once: true });
    } else {
      markBody();
    }
  }

  /**
   * Neutralise tout Service Worker et purge d'éventuels caches PWA obsolètes
   * lorsque l'application tourne dans le conteneur natif Capacitor (WKWebView).
   */
  function disableServiceWorker() {
    if (!isNative) return Promise.resolve(false);
    const tasks = [];
    try {
      if (global.navigator && 'serviceWorker' in global.navigator && typeof global.navigator.serviceWorker.getRegistrations === 'function') {
        tasks.push(
          global.navigator.serviceWorker
            .getRegistrations()
            .then((regs) => Promise.all(regs.map((r) => r.unregister().catch(() => false))))
            .catch(() => [])
        );
      }
      if ('caches' in global && global.caches && typeof global.caches.keys === 'function') {
        tasks.push(
          global.caches
            .keys()
            .then((keys) =>
              Promise.all(
                keys
                  .filter((k) => k.startsWith('nocturne-valbrume-'))
                  .map((k) => global.caches.delete(k).catch(() => false))
              )
            )
            .catch(() => [])
        );
      }
    } catch (_) {
      // Silencieux : ne doit jamais perturber le démarrage de la WKWebView.
    }
    return Promise.all(tasks).then(() => true).catch(() => false);
  }

  /**
   * Initialise les paramètres natifs d'interface iOS (barre de statut sombre + overlay).
   */
  function initNativeChrome() {
    if (!isNative || platform !== 'ios') return;
    try {
      if (plugins.StatusBar) {
        if (typeof plugins.StatusBar.setOverlaysWebView === 'function') {
          plugins.StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {});
        }
        if (typeof plugins.StatusBar.setStyle === 'function') {
          plugins.StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
        }
      }
    } catch (_) {
      // Silencieux : ne doit jamais bloquer le démarrage du jeu.
    }
  }

  /**
   * Retour haptique : Taptic Engine iOS via @capacitor/haptics en natif,
   * repli navigator.vibrate sur Web.
   */
  function haptic(kind) {
    try {
      if (isNative && plugins.Haptics && typeof plugins.Haptics.impact === 'function') {
        const style = kind === 'seal' ? 'MEDIUM' : 'LIGHT';
        plugins.Haptics.impact({ style }).catch(() => {});
        return;
      }
      if (global.navigator && typeof global.navigator.vibrate === 'function') {
        global.navigator.vibrate(kind === 'seal' ? 18 : 7);
      }
    } catch (_) {
      // Ignorer si l'appareil ne supporte pas les vibrations.
    }
  }

  /**
   * Export JSON : feuille de partage iOS (@capacitor/filesystem + @capacitor/share) en natif,
   * téléchargement Blob classique sur Web.
   */
  async function exportJson(filename, jsonString) {
    const safeFile = String(filename || 'Nocturne-partie.json').replace(/[^A-Za-z0-9._-]/g, '_');
    const payload = typeof jsonString === 'string' ? jsonString : String(jsonString ?? '');

    if (
      isNative &&
      plugins.Filesystem &&
      plugins.Share &&
      typeof plugins.Filesystem.writeFile === 'function' &&
      typeof plugins.Filesystem.getUri === 'function' &&
      typeof plugins.Share.share === 'function'
    ) {
      try {
        await plugins.Filesystem.writeFile({
          path: safeFile,
          data: payload,
          directory: 'CACHE',
          encoding: 'utf8',
          recursive: true,
        });
        const uriResult = await plugins.Filesystem.getUri({
          path: safeFile,
          directory: 'CACHE',
        });
        await plugins.Share.share({
          title: 'NOCTURNE · Sauvegarde',
          url: uriResult.uri,
          dialogTitle: 'Exporter la sauvegarde JSON',
        });
        return true;
      } catch (err) {
        // Annulation volontaire de la feuille de partage iOS : ne pas afficher d'erreur parasite.
        if (err && (err.code === 'CANCELED' || /cancel|dismiss/i.test(String(err.message || err)))) {
          return false;
        }
        throw err;
      }
    }

    // Repli Web standard (Safari / Chrome)
    const el = global.document.createElement('a');
    el.href = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));
    el.download = safeFile;
    el.click();
    global.setTimeout(() => URL.revokeObjectURL(el.href), 5000);
    return true;
  }

  function safeKeyFile(id) {
    return MIRROR_DIR + '/' + encodeURIComponent(String(id || 'default')) + '.json';
  }

  /**
   * Miroir de sauvegarde natif dans Documents/ (protégé contre la purge IndexedDB d'iOS).
   * S'exécute en file séquentielle asynchrone sans jamais bloquer le thread UI ni IndexedDB.
   */
  function mirrorSave(id, rawEnvelope, selection) {
    if (!isNative || !plugins.Filesystem || typeof plugins.Filesystem.writeFile !== 'function') {
      return;
    }
    if (typeof rawEnvelope !== 'string' || !rawEnvelope) return;

    mirrorChain = mirrorChain
      .then(async () => {
        await plugins.Filesystem.writeFile({
          path: safeKeyFile(id),
          data: rawEnvelope,
          directory: 'DOCUMENTS',
          encoding: 'utf8',
          recursive: true,
        });
        if (selection && typeof selection.id === 'string') {
          await plugins.Filesystem.writeFile({
            path: SELECTION_FILE,
            data: JSON.stringify({
              id: selection.id,
              epoch: Number.isInteger(selection.epoch) ? selection.epoch : 0,
            }),
            directory: 'DOCUMENTS',
            encoding: 'utf8',
            recursive: true,
          });
        }
      })
      .catch(() => {
        // Le miroir natif est une ceinture de sécurité : un échec I/O ne bloque jamais le jeu.
      });
  }

  /**
   * Tente de relire le miroir natif uniquement si IndexedDB a été purgé par iOS.
   * Retourne l'enveloppe brute { rev, head, copies, selection } pour validation stricte
   * par le validateur interne du jeu (`good()` / `unpack()` / `checked()`).
   */
  async function mirrorRestore(fallbackId) {
    if (!isNative || !plugins.Filesystem || typeof plugins.Filesystem.readFile !== 'function') {
      return null;
    }

    let selection = null;
    try {
      const selRes = await plugins.Filesystem.readFile({
        path: SELECTION_FILE,
        directory: 'DOCUMENTS',
        encoding: 'utf8',
      });
      if (selRes && typeof selRes.data === 'string') {
        const parsedSel = JSON.parse(selRes.data);
        if (parsedSel && typeof parsedSel.id === 'string') {
          selection = {
            id: parsedSel.id,
            epoch: Number.isInteger(parsedSel.epoch) ? parsedSel.epoch : 0,
          };
        }
      }
    } catch (_) {
      selection = null;
    }

    const candidates = [];
    if (selection && selection.id) candidates.push(selection.id);
    if (fallbackId && !candidates.includes(fallbackId)) candidates.push(fallbackId);

    for (const candidateId of candidates) {
      try {
        const res = await plugins.Filesystem.readFile({
          path: safeKeyFile(candidateId),
          directory: 'DOCUMENTS',
          encoding: 'utf8',
        });
        if (res && typeof res.data === 'string') {
          const env = JSON.parse(res.data);
          if (env && env.head && typeof env.head.body === 'string') {
            return {
              rev: env.rev,
              head: env.head,
              copies: env.copies,
              selection: selection || { id: candidateId, epoch: 0 },
            };
          }
        }
      } catch (_) {
        // Essayer le candidat suivant.
      }
    }
    return null;
  }

  /**
   * Miroir natif dédié et isolé pour le profil local (`nocturne_profile_v1`).
   * File asynchrone séparée de `mirrorChain` : n'interfère ni avec IndexedDB ni avec `selection.json`.
   */
  function mirrorProfileSave(rawJson) {
    if (!isNative || !plugins.Filesystem || typeof plugins.Filesystem.writeFile !== 'function') {
      return Promise.resolve(false);
    }
    if (typeof rawJson !== 'string' || !rawJson) {
      return Promise.resolve(false);
    }
    profileMirrorChain = profileMirrorChain
      .then(async () => {
        await plugins.Filesystem.writeFile({
          path: PROFILE_MIRROR_FILE,
          data: rawJson,
          directory: 'DOCUMENTS',
          encoding: 'utf8',
          recursive: true,
        });
        return true;
      })
      .catch(() => false);
    return profileMirrorChain;
  }

  /**
   * Supprime (ou remet à zéro en repli) le miroir natif du profil local lors d'une réinitialisation
   * confirmée, sérialisé sur `profileMirrorChain` afin qu'aucune écriture antérieure ne puisse réapparaître.
   */
  function mirrorProfileDelete(fallbackResetJson) {
    if (!isNative || !plugins.Filesystem) {
      return Promise.resolve(false);
    }
    profileMirrorChain = profileMirrorChain
      .then(async () => {
        if (typeof plugins.Filesystem.deleteFile === 'function') {
          try {
            await plugins.Filesystem.deleteFile({
              path: PROFILE_MIRROR_FILE,
              directory: 'DOCUMENTS',
            });
            return true;
          } catch (_) {
            // Fichier absent ou suppression impossible : repli vers écrasement par le profil vierge.
          }
        }
        if (
          typeof fallbackResetJson === 'string' &&
          fallbackResetJson &&
          typeof plugins.Filesystem.writeFile === 'function'
        ) {
          await plugins.Filesystem.writeFile({
            path: PROFILE_MIRROR_FILE,
            data: fallbackResetJson,
            directory: 'DOCUMENTS',
            encoding: 'utf8',
            recursive: true,
          });
          return true;
        }
        return false;
      })
      .catch(() => false);
    return profileMirrorChain;
  }

  /**
   * Relit le miroir natif du profil local si `localStorage` a été purgé par iOS.
   * Valide strictement `{ version: 1, pseudo, createdAt }` et conserve le champ optionnel `badge`
   * (rétrocompatible avec les sauvegardes antérieures sans `badge`).
   */
  async function mirrorProfileRestore() {
    if (!isNative || !plugins.Filesystem || typeof plugins.Filesystem.readFile !== 'function') {
      return null;
    }
    try {
      const res = await plugins.Filesystem.readFile({
        path: PROFILE_MIRROR_FILE,
        directory: 'DOCUMENTS',
        encoding: 'utf8',
      });
      if (!res || typeof res.data !== 'string') return null;
      const parsed = JSON.parse(res.data);
      if (
        parsed &&
        typeof parsed === 'object' &&
        parsed.version === 1 &&
        typeof parsed.pseudo === 'string' &&
        typeof parsed.createdAt === 'string' &&
        !Number.isNaN(Date.parse(parsed.createdAt))
      ) {
        const out = {
          version: 1,
          pseudo: parsed.pseudo,
          createdAt: parsed.createdAt,
        };
        if (typeof parsed.badge === 'string' && parsed.badge) {
          out.badge = parsed.badge;
        }
        return out;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  /**
   * Branche les événements de cycle de vie natif iOS (@capacitor/app) sur l'horloge et l'audio.
   */
  function registerLifecycle(handlers) {
    if (lifecycleBound || !isNative || !plugins.App || typeof plugins.App.addListener !== 'function') {
      return;
    }
    lifecycleBound = true;
    try {
      plugins.App.addListener('appStateChange', (state) => {
        if (state && state.isActive) {
          if (handlers && typeof handlers.onResume === 'function') handlers.onResume();
        } else {
          if (handlers && typeof handlers.onPause === 'function') handlers.onPause();
        }
      });
    } catch (_) {
      lifecycleBound = false;
    }
  }

  if (isNative && !global.__NOCTURNE_NO_AUTO_INIT__) {
    disableServiceWorker();
    initNativeChrome();
  }

  global.NocturneIOS = Object.freeze({
    isNative,
    platform,
    disableServiceWorker,
    haptic,
    exportJson,
    mirrorSave,
    mirrorRestore,
    mirrorProfileSave,
    mirrorProfileDelete,
    mirrorProfileRestore,
    registerLifecycle,
  });
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) { module.exports = (typeof window !== 'undefined' ? window : globalThis).NocturneIOS; }
