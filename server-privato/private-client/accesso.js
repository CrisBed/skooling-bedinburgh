/* Variante privata di Skooling: la pagina si apre soltanto dopo una sessione verificata dal server. */
(function () {
  var root = document.documentElement;
  var entry = document.currentScript && document.currentScript.dataset.entry;
  var started = false;
  root.classList.add('chiuso');

  var style = document.createElement('style');
  style.textContent = 'html.chiuso body{visibility:hidden!important}';
  document.head.appendChild(style);

  async function retireOldWorker() {
    if ('serviceWorker' in navigator) {
      var registrations = await navigator.serviceWorker.getRegistrations().catch(function () { return []; });
      await Promise.all(registrations.filter(function (registration) {
        try { return new URL(registration.scope).origin === location.origin; } catch (error) { return false; }
      }).map(function (registration) { return registration.unregister(); }));
    }
    if ('caches' in window) {
      var keys = await caches.keys().catch(function () { return []; });
      await Promise.all(keys.filter(function (key) { return key.indexOf('skooling-') === 0; }).map(function (key) { return caches.delete(key); }));
    }
  }

  function login() {
    var back = location.pathname + location.search + location.hash;
    location.replace('/accesso?ritorno=' + encodeURIComponent(back));
  }

  async function start() {
    await retireOldWorker();
    try {
      var response = await fetch('/api/skooling/sessione', { credentials: 'same-origin', cache: 'no-store' });
      if (!response.ok) return login();
      var profile = await response.json();
      try { localStorage.setItem('skooling-owner', profile.utente); } catch (error) {}
      root.classList.remove('chiuso');
      if (window.Scintille) window.Scintille.sincronizza();
      if (entry && !started) {
        started = true;
        await import(entry);
      }
    } catch (error) {
      login();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  document.addEventListener('skooling:auth-expired', login);
})();
