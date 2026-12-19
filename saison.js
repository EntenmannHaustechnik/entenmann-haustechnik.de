/* Entenmann Haustechnik — Weihnachten + Betriebsurlaub (Noah, 19.12.2026)
   Friedrich im Telefonat 18.12.2026: „Wir haben jetzt Betriebsurlaub … bis 10. Januar.“
   Läuft von selbst aus: ab Montag, 11.01.2027 (00:00 Uhr deutscher Zeit) passiert hier nichts mehr.
   Farben und Schriften nur aus der CI (styles.css: --gruen, --gruen-dunkel, --orange, --dunkel2, --creme, --display). */
(function () {
  'use strict';
  var ENDE = Date.UTC(2027, 0, 10, 23, 0, 0); // 11.01.2027 00:00 MEZ
  if (Date.now() >= ENDE || /[?&]ohne-saison/.test(location.search)) return;
  var reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var kontakt = (document.body.dataset.seite === 'kontakt') ? '#anfrage' : 'kontakt#anfrage';

  var css = '' +
    '.sz-schnee{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2}' +
    '.sz-schnee i{position:absolute;top:-12px;width:var(--g,5px);height:var(--g,5px);border-radius:50%;background:#fff;opacity:var(--o,.55);filter:blur(.4px);animation:sz-fall var(--d,14s) linear var(--v,0s) infinite}' +
    '@keyframes sz-fall{0%{transform:translate3d(0,0,0)}50%{transform:translate3d(var(--x,18px),50vh,0)}100%{transform:translate3d(0,105vh,0)}}' +
    '.sz-hg{position:fixed;inset:0;z-index:90;background:rgba(10,14,12,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:grid;place-items:center;padding:20px;opacity:0;transition:opacity .35s cubic-bezier(.2,.8,.2,1)}' +
    '.sz-hg.da{opacity:1}' +
    '.sz-karte{position:relative;width:min(100%,520px);background:var(--dunkel2,#161C18);color:#fff;border-radius:28px;padding:44px 36px 32px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45);transform:translateY(14px) scale(.98);transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
    '.sz-hg.da .sz-karte{transform:none}' +
    '.sz-bogen{position:absolute;right:-70px;top:-70px;width:210px;height:210px;border-radius:50%;border:12px solid var(--gruen,#78B84A);border-top-color:transparent;border-right-color:transparent;opacity:.5;transform:rotate(-10deg);pointer-events:none}' +
    '.sz-stern{position:absolute;right:38px;top:34px;color:var(--orange,#F29400)}' +
    '.sz-karte .sz-kicker{display:inline-flex;align-items:center;gap:8px;font:700 13px/1 var(--display,sans-serif);letter-spacing:.14em;text-transform:uppercase;color:var(--orange,#F29400);margin-bottom:16px}' +
    '.sz-karte h2{font:800 clamp(30px,6vw,40px)/1.05 var(--display,sans-serif);letter-spacing:-.02em;margin:0 0 16px;max-width:14ch}' +
    '.sz-karte p{font:400 17px/1.55 var(--schrift,sans-serif);color:rgba(255,255,255,.82);margin:0 0 12px}' +
    '.sz-karte p b{color:#fff;font-weight:600}' +
    '.sz-gruss{border-top:1px solid rgba(255,255,255,.14);margin-top:20px;padding-top:18px;color:var(--gruen-hell,#A6D982)!important;font-weight:600!important}' +
    '.sz-knoepfe{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}' +
    '.sz-k{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:14px 22px;border-radius:999px;font:700 16px/1 var(--display,sans-serif);border:0;cursor:pointer;text-decoration:none}' +
    '.sz-k.voll{background:var(--orange,#F29400);color:var(--tinte,#14181A)}.sz-k.voll:hover{background:#fff}' +
    '.sz-k.leer{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35)}.sz-k.leer:hover{box-shadow:inset 0 0 0 1.5px #fff}' +
    '.sz-zu{position:absolute;left:auto;right:14px;top:14px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#fff;cursor:pointer;display:grid;place-items:center;z-index:1}' +
    '.sz-zu:hover{background:rgba(255,255,255,.18)}' +
    '.sz-pille{position:fixed;left:16px;bottom:16px;z-index:45;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 16px 10px 12px;border-radius:999px;border:0;cursor:pointer;background:var(--dunkel2,#161C18);color:#fff;font:600 14px/1 var(--display,sans-serif);box-shadow:0 10px 30px rgba(0,0,0,.28),inset 0 0 0 1px rgba(255,255,255,.1);transform:translateY(80px);transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
    '.sz-pille.da{transform:none}.sz-pille svg{color:var(--orange,#F29400)}' +
    '@media (max-width:560px){.sz-bogen{width:140px;height:140px;right:-58px;top:-58px;border-width:9px}.sz-karte{padding:40px 22px 24px;border-radius:22px}.sz-stern{right:24px;top:24px}.sz-knoepfe .sz-k{flex:1 1 100%}.sz-pille{left:12px;bottom:12px}}' +
    '@media (prefers-reduced-motion:reduce){.sz-hg,.sz-karte,.sz-pille{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var stern = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 6.4L21 9.3l-5 4.4 1.5 6.6L12 16.9 6.5 20.3 8 13.7 3 9.3l6.4-.9z"/></svg>';
  var sternKlein = stern.replace('width="26" height="26"', 'width="18" height="18"');

  /* Leiser Schneefall nur im Kopfbereich (Hero), nie bei „weniger Bewegung“ */
  var hero = document.querySelector('.hero, .hero-kurz, header + main section, main section');
  if (hero && !reduziert) {
    var cs = getComputedStyle(hero).position;
    if (cs === 'static') hero.style.position = 'relative';
    var s = document.createElement('div'); s.className = 'sz-schnee'; s.setAttribute('aria-hidden', 'true');
    var n = innerWidth < 700 ? 18 : 34, h = '';
    for (var i = 0; i < n; i++) {
      h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;--g:' + (2 + Math.random() * 4).toFixed(1) + 'px;--o:' + (.25 + Math.random() * .45).toFixed(2) +
        ';--d:' + (10 + Math.random() * 12).toFixed(1) + 's;--v:-' + (Math.random() * 20).toFixed(1) + 's;--x:' + (Math.random() * 40 - 20).toFixed(0) + 'px"></i>';
    }
    s.innerHTML = h; hero.appendChild(s);
  }

  /* Hinweis-Pille (bleibt bis 10.01.) + Pop-up (einmal je Sitzung von selbst) */
  var pille = document.createElement('button');
  pille.type = 'button'; pille.className = 'sz-pille';
  pille.innerHTML = sternKlein + '<span>Betriebsurlaub 21.12. – 10.01.</span>';
  document.body.appendChild(pille);

  var hg = null, vorher = null;
  function zu() {
    if (!hg) return;
    hg.classList.remove('da');
    var weg = hg; hg = null;
    setTimeout(function () { weg.remove(); }, reduziert ? 0 : 350);
    document.removeEventListener('keydown', taste);
    pille.classList.add('da');
    if (vorher && vorher.focus) vorher.focus({ preventScroll: true });
  }
  function taste(e) {
    if (e.key === 'Escape') zu();
    if (e.key === 'Tab' && hg) {
      var f = hg.querySelectorAll('button,a'); var a = f[0], b = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
      else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
    }
  }
  function auf() {
    if (hg) return;
    vorher = document.activeElement;
    hg = document.createElement('div'); hg.className = 'sz-hg';
    hg.innerHTML =
      '<div class="sz-karte" role="dialog" aria-modal="true" aria-labelledby="sz-titel">' +
        '<span class="sz-bogen" aria-hidden="true"></span>' +
        '<button type="button" class="sz-zu" aria-label="Hinweis schließen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        '<p class="sz-kicker">' + sternKlein + 'Frohe Weihnachten</p>' +
        '<h2 id="sz-titel">' + (Date.now() < Date.UTC(2026, 11, 20, 23, 0, 0) ? 'Bald im Betriebsurlaub.' : 'Wir sind im Betriebsurlaub.') + '</h2>' +
        '<p>Vom <b>21.&nbsp;Dezember bis 10.&nbsp;Januar</b> ist unser Betrieb geschlossen. Ab <b>Montag, 11.&nbsp;Januar</b> sind wir wieder für Sie da.</p>' +
        '<p>Ihre Anfrage können Sie uns trotzdem jederzeit über das Formular schicken. Wir melden uns nach dem Urlaub bei Ihnen.</p>' +
        '<p class="sz-gruss">Wir wünschen Ihnen frohe Weihnachten und einen guten Rutsch ins neue Jahr!</p>' +
        '<div class="sz-knoepfe"><button type="button" class="sz-k voll" data-sz-ok>Alles klar</button><a class="sz-k leer" href="' + kontakt + '">Anfrage schreiben</a></div>' +
      '</div>';
    document.body.appendChild(hg);
    pille.classList.remove('da');
    hg.addEventListener('click', function (e) { if (e.target === hg || e.target.closest('.sz-zu,[data-sz-ok]')) zu(); if (e.target.closest('a.sz-k')) zu(); });
    document.addEventListener('keydown', taste);
    requestAnimationFrame(function () { hg && hg.classList.add('da'); var ok = hg && hg.querySelector('[data-sz-ok]'); if (ok) ok.focus({ preventScroll: true }); });
  }
  pille.addEventListener('click', auf);

  var schonGesehen = false;
  try { schonGesehen = sessionStorage.getItem('sz-urlaub') === '1'; sessionStorage.setItem('sz-urlaub', '1'); } catch (e) {}
  if (schonGesehen) { requestAnimationFrame(function () { pille.classList.add('da'); }); }
  else {
    var warten = document.querySelector('.intro') ? 2600 : 900;
    setTimeout(auf, warten);
  }
})();
