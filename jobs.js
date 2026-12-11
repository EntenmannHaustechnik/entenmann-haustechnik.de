/* Entenmann Haustechnik — jobs.js (05.12.2026). Nur die Jobs-Seite lädt die Datei; main.js bleibt unberührt.
   „Dein Tag“: klebende Bühne, das Logo füllt sich mit dem Scrollen, je Station läuft der Film dazu.
   Dazu: Leitung der drei Schritte, Bewerbung in drei Klicks, Bewerben-Knopf am Handy. */
(function () {
  'use strict';
  document.documentElement.classList.add('jobs-js');
  const reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const istMobil = () => innerWidth < 861;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const laeufe = [];

  /* ---------- Dein Tag ---------- */
  const tag = document.querySelector('[data-tag]');
  if (tag) {
    const bahn = tag.querySelector('.tag-bahn'), dial = tag.querySelector('.anzeige');
    const clips = [...tag.querySelectorAll('.tag-clip')], zeilen = [...tag.querySelectorAll('.tag-liste li')];
    const zeit = tag.querySelector('[data-tag-zeit]'), nr = tag.querySelector('[data-tag-nr]');
    const namen = zeilen.map(z => z.querySelector('small').textContent);
    const n = clips.length, HALT = 0.9;   // die letzten 10 % hält die Bühne beim Ergebnis
    let aktiv = -1, geladen = false, sichtbar = false;
    const video = (i) => clips[i].querySelector('video');
    // Clips erst bei Bedarf: der aktive sofort, der nächste, sobald der aktive läuft (Codex, 05.12.2026)
    const hole = (i) => {
      const v = clips[i] && video(i); if (!v || v.dataset.da || reduziert) return; v.dataset.da = '1';
      v.addEventListener('playing', () => { v.classList.add('laeuft'); hole(i + 1); }, { once: true });
      v.src = `assets/video/${v.dataset.clip}${istMobil() ? '-m' : ''}.mp4`; v.load();
    };
    const laden = () => { if (geladen || reduziert) return; geladen = true; spielen(); };
    const spielen = () => { if (!geladen) return; hole(Math.max(0, aktiv)); clips.forEach((c, i) => { const v = video(i); if (i === aktiv && sichtbar) v.play().catch(() => {}); else if (v.dataset.da) v.pause(); }); };
    const setze = (k) => {
      if (k === aktiv) return; aktiv = k;
      clips.forEach((c, i) => c.classList.toggle('an', i === k));
      zeilen.forEach((z, i) => { z.classList.toggle('an', i === k); z.classList.toggle('war', i < k); z.querySelector('button').setAttribute('aria-current', i === k ? 'step' : 'false'); });
      zeit.textContent = namen[k]; nr.textContent = '0' + (k + 1);
      spielen();
    };
    new IntersectionObserver(es => es.forEach(x => { sichtbar = x.isIntersecting; if (sichtbar) laden(); spielen(); }), { rootMargin: '300px 0px' }).observe(tag);
    const weg = () => Math.max(1, bahn.offsetHeight - innerHeight);
    laeufe.push(() => {
      const r = bahn.getBoundingClientRect();
      const fuell = clamp(-r.top / weg() / HALT, 0, 1);
      dial.style.setProperty('--ziel', Math.max(0.06, fuell).toFixed(3));
      dial.classList.add('an');
      dial.classList.toggle('passt', fuell >= 0.999);
      setze(Math.min(n - 1, Math.floor(fuell * n)));
    });
    zeilen.forEach((z, i) => z.querySelector('button').addEventListener('click', () => {
      const oben = bahn.getBoundingClientRect().top + scrollY;
      scrollTo({ top: oben + ((i + 0.5) / n) * HALT * weg(), behavior: reduziert ? 'auto' : 'smooth' });
    }));
  }

  /* ---------- Nach der Bewerbung: die Leitung füllt sich, die Schritte leuchten auf ---------- */
  const nachher = document.querySelector('[data-nachher]');
  if (nachher) {
    const linie = nachher.querySelector('.nb-linie'), schritte = [...nachher.querySelectorAll('.nb-schritt')];
    laeufe.push(() => {
      const r = nachher.querySelector('.nb-in').getBoundingClientRect(), h = innerHeight;
      const p = clamp((h * 0.82 - r.top) / (h * 0.4), 0, 1);
      linie.style.setProperty('--p', p.toFixed(3));
      schritte.forEach((s, i) => s.classList.toggle('an', p >= (i + 0.5) / schritte.length));
    });
  }

  /* ---------- Bewerben-Knopf am Handy: nach dem Hero da; weg, sobald ein Stellen-Knopf oder die Bewerbung im Bild ist.
     Der runde Telefonknopf geht dort ebenfalls aus dem Weg (Codex, 05.12.2026: er lag auf Pfeil und E-Mail-Feld). ---------- */
  const cta = document.querySelector('[data-jobs-cta]'), ziel = document.getElementById('bewerbung'), hero = document.querySelector('.hero');
  const stellenKnoepfe = [...document.querySelectorAll('.stelle .knopf')], tel = document.querySelector('.schwebend');
  if (cta && ziel && hero) laeufe.push(() => {
    const z = ziel.getBoundingClientRect(), h = innerHeight;
    const knopfDa = stellenKnoepfe.some(k => { const r = k.getBoundingClientRect(); return r.bottom > h * 0.45 && r.top < h; });
    cta.classList.toggle('an', hero.getBoundingClientRect().bottom < 80 && z.top > h * 0.7 && !knopfDa);   // ab der Bewerbung und im Fuß nicht mehr
    if (tel) tel.classList.toggle('jobs-weg', istMobil() && (knopfDa || (z.top < h * 0.9 && z.bottom > 0)));
  });

  /* ---------- Hero-Film: steht, solange er nicht im Bild ist ---------- */
  const heroFilm = document.querySelector('.hero-video');
  if (heroFilm && hero) new IntersectionObserver(es => es.forEach(x => { if (!heroFilm.src) return; if (x.isIntersecting) heroFilm.play().catch(() => {}); else heroFilm.pause(); }), { threshold: 0.05 }).observe(hero);

  let takt = false;
  const lauf = () => { takt = false; laeufe.forEach(f => f()); };
  const plane = () => { if (!takt) { takt = true; requestAnimationFrame(lauf); } };
  addEventListener('scroll', plane, { passive: true }); addEventListener('resize', plane); addEventListener('load', lauf); lauf();

  /* ---------- Bewerbung: drei Klicks, dann Name und Nummer ---------- */
  const form = document.querySelector('[data-bewerbung]');
  if (form) {
    const box = form.closest('.kurzcheck'), dial = box.querySelector('.anzeige'), wert = dial.querySelector('.a-wert');
    const titel = box.querySelector('[data-bw-titel]'), text = box.querySelector('[data-bw-text]'), hinweis = form.querySelector('[data-f-hinweis]');
    const n = form.querySelectorAll('fieldset').length;
    const stand = (springen) => {
      const w = form.querySelectorAll('fieldset input[type=radio]:checked').length;
      dial.style.setProperty('--ziel', (w / n).toFixed(2)); dial.classList.add('an');
      if (w < n) { dial.classList.remove('passt'); wert.textContent = w + ' / ' + n; return; }
      form.classList.add('bereit'); dial.classList.add('passt'); wert.textContent = 'passt';
      titel.textContent = 'Das reicht schon.'; text.textContent = 'Jetzt noch dein Name und deine Nummer, dann melden wir uns bei dir.';
      const erstes = form.querySelector('.kc-kontakt input[name=vorname]');
      if (springen && erstes && !form.dataset.gesprungen) { form.dataset.gesprungen = '1'; erstes.focus({ preventScroll: true }); erstes.scrollIntoView({ behavior: reduziert ? 'auto' : 'smooth', block: 'center' }); }
    };
    form.addEventListener('change', (e) => { if (e.target.type === 'radio') stand(true); });
    document.querySelectorAll('[data-stelle]').forEach(a => a.addEventListener('click', () => {
      const r = form.querySelector(`input[name=stelle][value="${a.dataset.stelle}"]`);
      if (r) { r.checked = true; stand(false); }
    }));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const daten = new FormData(form);
      hinweis.hidden = false;
      if (form.action.includes('FORMSPREE-ID')) {
        const zeilen = [...daten.entries()].filter(([k]) => k !== 'datenschutz').map(([k, v]) => `${k}: ${v}`).join('\n');
        location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(form.dataset.betreff)}&body=${encodeURIComponent(zeilen)}`;
        hinweis.textContent = 'Dein E-Mail-Programm öffnet sich mit der Bewerbung. Falls nicht: ' + form.dataset.mailto;
        return;
      }
      try {
        const r = await fetch(form.action, { method: 'POST', body: daten, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error();
        hinweis.textContent = 'Danke, deine Bewerbung ist angekommen. Wir melden uns bei dir.'; form.reset(); stand(false);
      } catch { hinweis.textContent = 'Das hat nicht geklappt. Ruf uns an: 0881 – 600 935 0'; }
    });
  }
})();
