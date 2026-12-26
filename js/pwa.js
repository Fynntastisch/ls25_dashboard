/* App-Installation (PWA): Service Worker anmelden und Button "App installieren" steuern */
let deferredInstall = null;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}

/* Die installierte App bittet den Browser, Anmeldung und Einstellungen nicht automatisch zu löschen */
if (IS_APP && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

function toggleInstall(show) {
  document.querySelectorAll('[data-install]').forEach(b => b.classList.toggle('d-none', !show));
}

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstall = e;
  if (!IS_APP) toggleInstall(true);
});

window.addEventListener('appinstalled', () => {
  deferredInstall = null;
  toggleInstall(false);
  if (typeof showToast === 'function') showToast('App installiert.');
});

async function installApp() {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  try { await deferredInstall.userChoice; } catch (e) {}
  deferredInstall = null;
  toggleInstall(false);
}

/* Benachrichtigungen: hält die Geräte-Adresse aktuell und verbindet das Gerät neu, falls sich der Schlüssel geändert hat
   (sonst lehnt der Push-Dienst Nachrichten stillschweigend ab). Nur für Geräte, die dieser Account selbst eingeschaltet hat. */
function pushKeyBytes(s) {
  const r = atob((s + '='.repeat((4 - s.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(r, c => c.charCodeAt(0));
}
async function syncPush() {
  try {
    if (typeof VAPID_PUBLIC_KEY === 'undefined' || !VAPID_PUBLIC_KEY || typeof ME === 'undefined' || !ME) return;
    if (!('PushManager' in window) || !('Notification' in window) || Notification.permission !== 'granted') return;
    if (localStorage.getItem('ls25_push_user') !== ME.id) return;
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    const key = pushKeyBytes(VAPID_PUBLIC_KEY);
    /* Verbindung vom Browser verworfen, obwohl eingeschaltet: neu verbinden */
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    const cur = sub.options && sub.options.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : null;
    if (!cur || cur.length !== key.length || cur.some((v, i) => v !== key[i])) {
      await sub.unsubscribe();
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    }
    const j = sub.toJSON();
    await sb.rpc('register_push', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_ua: navigator.userAgent });
  } catch (e) {}
}
