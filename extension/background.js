// adaptive-reading extension (MIT). Opens the reading panel on the current tab when the toolbar button
// (or Alt+Shift+L) is used. No network requests, no analytics. Preferences live in storage.local.
// Classic script (not a module) so it runs as a Firefox event page and as a Chromium service worker.
const api = typeof browser !== "undefined" ? browser : chrome;
const PREFS_KEY = "ar-prefs-v2";

async function toggle(tab) {
  if (!tab || tab.id == null) return;
  const target = { tabId: tab.id };
  try {
    const loaded = (await api.scripting.executeScript({ target, func: () => !!window.AdaptiveReading }))[0];
    if (loaded && loaded.result) {
      await api.scripting.executeScript({
        target,
        func: () => {
          const p = document.getElementById("ar-panel");
          if (p && !p.hidden) window.AdaptiveReading.close(); else window.AdaptiveReading.open();
        }
      });
      return;
    }
    const stored = await api.storage.local.get(PREFS_KEY);
    await api.scripting.executeScript({
      target,
      args: [stored[PREFS_KEY] || null, PREFS_KEY],
      func: (initial, key) => {
        // The panel reads preferences synchronously, so hand it a cache that is written through to storage.local.
        let cache = initial;
        const a = typeof browser !== "undefined" ? browser : chrome;
        window.ADAPTIVE_READING_CONFIG = {
          storage: {
            get: () => cache,
            set: (k, v) => { cache = v; a.storage.local.set({ [key]: v }); },
            remove: () => { cache = null; a.storage.local.remove(key); }
          }
        };
      }
    });
    await api.scripting.insertCSS({ target, files: ["panel.css"] }); // exempt from the page's CSP
    await api.scripting.executeScript({ target, files: ["panel.js"] });
    await api.scripting.executeScript({ target, func: () => window.AdaptiveReading && window.AdaptiveReading.open() });
  } catch (e) {
    // Pages where extensions cannot run (browser pages, add-on stores, PDF viewer…).
    try {
      await api.action.setBadgeText({ tabId: tab.id, text: "!" });
      await api.action.setTitle({ tabId: tab.id, title: "No disponible en esta página · Not available on this page" });
    } catch (_) { /* ignore */ }
  }
}

api.action.onClicked.addListener(toggle);
