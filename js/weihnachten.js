/* Weihnachts-Update (Version 2.5.0): Schneefall, Lichterkette, winterliche Bilder und Grüße.
   Automatisch von 1. Dezember bis 6. Januar aktiv. In den Einstellungen lässt es sich pro Gerät ein- oder ausschalten.
   Zum endgültigen Entfernen: die Zeilen mit weihnachten.css / weihnachten.js aus den HTML-Seiten löschen. */
(function () {
  var KEY = 'ls25_xmas';
  function season() {
    var d = new Date(), m = d.getMonth() + 1, t = d.getDate();
    return m === 12 || (m === 1 && t <= 6);
  }
  function choice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  var on = choice() === 'on' ? true : choice() === 'off' ? false : season();

  window.XMAS_ON = on;
  window.xmasSeason = season;
  /* Bildpfad: im Weihnachtsmodus aus img/winter/, sonst aus img/ */
  window.xmasImg = function (file) { return (on ? 'img/winter/' : 'img/') + file; };
  window.xmasSet = function (v) { try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch (e) {} };
  /* Begrüßung für die Übersicht (null = normal "Willkommen zurück") */
  window.xmasGreeting = function (name) {
    if (!on) return null;
    var d = new Date(), m = d.getMonth() + 1, t = d.getDate();
    if (m === 12 && t >= 24 && t <= 26) return 'Frohe Weihnachten, ' + name + '!';
    if (m === 12 && t >= 27) return 'Einen guten Rutsch, ' + name + '!';
    if (m === 1) return 'Frohes neues Jahr, ' + name + '!';
    return 'Schöne Adventszeit, ' + name + '!';
  };

  if (!on) return;
  document.documentElement.classList.add('xmas');

  /* Schneefall (Canvas): sanft, ohne Klicks zu stören, pausiert im Hintergrund-Tab */
  function snow() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas');
    c.className = 'xmas-snow';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var x = c.getContext('2d'), W = 0, H = 0, flakes = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px';
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, Math.max(28, W / 18)));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function make(anywhere) {
      var z = Math.random();               // 0 = weit weg, 1 = nah
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r: 0.8 + z * 2.6, v: 18 + z * 42, s: Math.random() * Math.PI * 2, a: 0.35 + z * 0.5 };
    }
    var last = 0, run = true;
    function frame(t) {
      if (!run) return;
      var dt = Math.min((t - last) / 1000 || 0, 0.05); last = t;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * dt; f.s += dt * 0.9; f.x += Math.sin(f.s) * 14 * dt;
        if (f.y > H + 6) flakes[i] = make(false);
        x.globalAlpha = f.a; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.2832); x.fillStyle = '#fff'; x.fill();
      }
      requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', function () {
      run = !document.hidden;
      if (run) { last = performance.now(); requestAnimationFrame(frame); }
    });
    window.addEventListener('resize', size);
    size(); requestAnimationFrame(frame);
  }

  /* Weihnachtsszene am Seitenende: Schneemann mit Geschenk und Weihnachtsbäume */
  function scene() {
    var d = document.createElement('div');
    d.className = 'xmas-scene';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<img class="x-man" src="img/winter/deko/snowman.png" alt="">' +
      '<img class="x-tree small" src="img/winter/deko/tree.png" alt="">' +
      '<img class="x-tree" src="img/winter/deko/tree.png" alt="">' +
      '<div class="x-ground"></div>';
    document.body.appendChild(d);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('img[src="img/logo-nav.png"], img[src="img/logo-login.png"]').forEach(function (im) { im.src = im.getAttribute('src').replace('img/', 'img/winter/'); });
    document.querySelectorAll('.hero-divider i').forEach(function (i) { i.className = 'bi bi-snow2'; });
    scene();
    snow();
  });
})();
