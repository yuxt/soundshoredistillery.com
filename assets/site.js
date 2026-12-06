(function () {
  var doc = document, root = doc.documentElement, body = doc.body;
  var base = body.dataset.root || './';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  /* 21+ prompt: shown once per browser, on every page except Terms */
  var KEY = 'ss-of-age';
  function ofAge() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  if ('gate' in body.dataset && !ofAge()) {
    var d = doc.createElement('dialog');
    d.className = 'gate';
    d.setAttribute('aria-labelledby', 'gate-q');
    d.innerHTML =
      '<div class="gate-in"><img class="gate-logo" src="' + base + 'assets/img/logo-button-large.webp" width="260" height="253" alt="Sound Shore Distillery">' +
      '<div class="gate-bar" style="background-image:linear-gradient(#0f0f2488,#0f0f2488),url(' + base + 'assets/img/gate-bar.webp)">' +
      '<h2 id="gate-q">YOU MUST BE OF LEGAL AGE TO ENTER THIS SITE<br>Are you 21 years or older?</h2>' +
      '<button class="btn yes" type="button">YES</button><a class="btn no" href="' + base + 'terms/">NO</a></div>' +
      '<p class="gate-fine">By entering this site you agree to our <a href="' + base + 'terms/">terms and conditions</a>.<br>' +
      'This site is for personal use by persons who are lawfully permitted to purchase and consume alcoholic beverages in their country of access.<br><b>Enjoy responsibly.</b><br>' +
      'For information on Alcohol Responsibility visit <a href="https://www.responsibledrinking.org/">responsibledrinking.org</a> and <a href="https://www.responsibility.org/">responsibility.org</a></p></div>';
    body.appendChild(d);
    d.addEventListener('cancel', function (e) { e.preventDefault(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') e.preventDefault(); });
    d.querySelector('.yes').addEventListener('click', function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      d.close(); d.remove(); root.style.overflow = '';
    });
    root.style.overflow = 'hidden';
    d.showModal();
  }

  /* menu */
  var burger = doc.querySelector('.burger'), menu = doc.getElementById('nav');
  function toggle(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    root.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { toggle(!menu.classList.contains('open')); });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); burger.focus(); }
  });

  /* sliders */
  doc.querySelectorAll('.slider').forEach(function (s) {
    var track = s.querySelector('.track'), slides = track.children, dots = s.querySelector('.dots');
    function at() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) {
      i = (i + slides.length) % slides.length;
      track.scrollTo({ left: i * track.clientWidth, behavior: still ? 'auto' : 'smooth' });
    }
    Array.prototype.forEach.call(slides, function (_, i) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Slide ' + (i + 1));
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });
    function mark() {
      var n = at();
      Array.prototype.forEach.call(dots.children, function (b, i) {
        if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    }
    track.addEventListener('scroll', mark, { passive: true });
    s.querySelector('.prev').addEventListener('click', function () { go(at() - 1); });
    s.querySelector('.next').addEventListener('click', function () { go(at() + 1); });
    mark();
  });

  /* layered artwork: each layer drifts at its own speed as the page scrolls */
  var layers = [].slice.call(doc.querySelectorAll('.layer')).filter(function (l) { return +l.dataset.speed; });
  if (layers.length && !still) {
    var queued = false;
    var hero = layers[0].closest('.hero');
    var shift = function () {
      queued = false;
      var y = Math.max(0, root.scrollTop - Math.max(0, hero.offsetTop - 105));
      layers.forEach(function (l) { l.style.transform = 'translate3d(0,' + (-y * l.dataset.speed * 0.05).toFixed(1) + 'px,0)'; });
    };
    addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(shift); } }, { passive: true });
  }
})();
