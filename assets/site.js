/* Sound Shore Distillery: menus, slideshows, parallax, entrance animations, 21+ prompt. */
(function () {
  var doc = document, root = doc.documentElement, body = doc.body;
  var mobile = root.classList.contains('m');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var view = doc.querySelector(mobile ? '.vm' : '.vd');
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  var skip = doc.querySelector('.skip');
  if (skip && mobile) skip.setAttribute('href', '#main-m');

  /* ---------- 21+ prompt, once per visit ---------- */
  var gate = doc.querySelector(mobile ? '.vmg' : '.vdg');
  if (gate && 'gate' in body.dataset && !store.get('ss-of-age')) {
    gate.hidden = false;
    root.classList.add('gated');
    var yes = gate.querySelector('.yes');
    if (yes) {
      yes.addEventListener('click', function () {
        store.set('ss-of-age', '1');
        gate.hidden = true;
        root.classList.remove('gated');
      });
      gate.tabIndex = -1;
      setTimeout(function () { gate.focus({ preventScroll: true }); }, 50);
    }
  }

  /* ---------- menu ---------- */
  var menu = doc.getElementById('menu');
  var opener = null;
  if (menu) {
    var tgm = doc.createElement('button');
    tgm.className = 'tg tgm';
    tgm.type = 'button';
    tgm.setAttribute('aria-label', 'Close menu');
    tgm.innerHTML = '<i></i><i></i><i></i>';
    var hdTg = view.querySelector('.tg');
    if (hdTg) tgm.style.top = '17px';
    menu.appendChild(tgm);
    var openMenu = function (btn) {
      opener = btn;
      menu.hidden = false;
      void menu.offsetWidth;
      menu.classList.add('open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      root.style.overflow = 'hidden';
      var first = menu.querySelector(mobile ? '.tgm' : '.mx');
      if (first) first.focus({ preventScroll: true });
    };
    var closeMenu = function () {
      menu.classList.remove('open');
      menu.hidden = true;
      root.style.overflow = '';
      if (opener) { opener.setAttribute('aria-expanded', 'false'); opener.focus({ preventScroll: true }); }
    };
    view.querySelectorAll('.burger,.tg').forEach(function (b) { b.addEventListener('click', function () { openMenu(b); }); });
    menu.querySelector('.mx').addEventListener('click', closeMenu);
    tgm.addEventListener('click', closeMenu);
    menu.querySelector('.mo').addEventListener('click', closeMenu);
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) closeMenu(); });
  }

  /* ---------- header fades out while scrolling down (desktop) ---------- */
  var hd = view.querySelector('.hd');
  if (!mobile && hd) {
    var lastY = scrollY, hTick = false;
    addEventListener('scroll', function () {
      if (hTick) return; hTick = true;
      requestAnimationFrame(function () {
        hTick = false;
        var y = scrollY;
        if (y > hd.offsetHeight && y > lastY + 2) hd.classList.add('hide');
        else if (y < lastY - 2 || y <= hd.offsetHeight) hd.classList.remove('hide');
        lastY = y;
      });
    }, { passive: true });
  }

  /* ---------- lazy backgrounds ---------- */
  var setBg = function (el) { if (el.dataset.bg && !el.dataset.on) { el.dataset.on = '1'; if (!/url\(/.test(el.getAttribute('style') || '')) el.style.backgroundImage = 'url(' + el.dataset.bg + ')'; } };
  var lazy = [].slice.call(view.querySelectorAll('.bg[data-bg]'));
  if ('IntersectionObserver' in window) {
    var lio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { setBg(e.target); lio.unobserve(e.target); } }); }, { rootMargin: '900px 0px' });
    lazy.forEach(function (el) { lio.observe(el); });
  } else lazy.forEach(setBg);

  /* ---------- entrance animations ---------- */
  var anim = [].slice.call(view.querySelectorAll('[data-anim]'));
  if (anim.length) {
    if (still || !('IntersectionObserver' in window)) anim.forEach(function (el) { el.style.animation = 'none'; });
    else {
      var aio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.style.animationPlayState = 'running'; aio.unobserve(e.target); } });
      }, { threshold: 0.15 });
      anim.forEach(function (el) { aio.observe(el); });
    }
  }

  /* ---------- slideshows ---------- */
  view.querySelectorAll('.ss').forEach(function (ss) {
    var slides = [].slice.call(ss.querySelectorAll('.sl'));
    var n = slides.length, cur = 0, busy = false, timer = null;
    var dur = +ss.dataset.dur || 1600, wait = +ss.dataset.interval || 5000, fade = ss.dataset.fx === 'CrossFade';
    var auto = ss.dataset.auto === '1' && !still;
    var ease = 'cubic-bezier(.645,.045,.355,1)';
    var dots = ss.querySelector('.dots'), cnt = ss.querySelector('.cnt');
    if (!n) return;
    slides[0].classList.add('on');
    setBg(slides[0]);
    if (n > 1) setBg(slides[1]);
    var mark = function () {
      if (dots) [].forEach.call(dots.children, function (b, i) { if (i === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      if (cnt) cnt.textContent = (cur + 1) + '/' + n;
    };
    var schedule = function () { clearTimeout(timer); if (auto && !doc.hidden) timer = setTimeout(function () { go(cur + 1, 1); }, wait); };
    var go = function (to, dir) {
      to = (to + n) % n;
      if (busy || to === cur) return;
      var a = slides[cur], b = slides[to];
      setBg(b); setBg(slides[(to + 1) % n]);
      clearTimeout(timer);
      cur = to; mark();
      if (still) { a.classList.remove('on'); b.classList.add('on'); schedule(); return; }
      busy = true;
      b.classList.add('go');
      var done = function () { a.classList.remove('on'); b.classList.remove('go'); b.classList.add('on'); a.style.transform = b.style.transform = ''; a.style.opacity = b.style.opacity = ''; busy = false; schedule(); };
      var anB;
      if (fade) {
        b.style.zIndex = 2; a.style.zIndex = 1;
        anB = b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur, easing: ease });
      } else {
        a.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + (-dir * 100) + '%)' }], { duration: dur, easing: ease, fill: 'forwards' });
        anB = b.animate([{ transform: 'translateX(' + (dir * 100) + '%)' }, { transform: 'translateX(0)' }], { duration: dur, easing: ease });
      }
      anB.onfinish = function () { a.getAnimations().forEach(function (x) { x.cancel(); }); a.style.zIndex = b.style.zIndex = ''; done(); };
    };
    if (dots) slides.forEach(function (_, i) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Slide ' + (i + 1));
      b.addEventListener('click', function () { go(i, i > cur ? 1 : -1); });
      dots.appendChild(b);
    });
    var pv = ss.querySelector('.pv'), nx = ss.querySelector('.nx');
    if (pv) pv.addEventListener('click', function () { go(cur - 1, -1); });
    if (nx) nx.addEventListener('click', function () { go(cur + 1, 1); });
    var sx = null;
    ss.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    ss.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, { passive: true });
    ss.tabIndex = 0;
    ss.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(cur + 1, 1);
      if (e.key === 'ArrowLeft') go(cur - 1, -1);
    });
    doc.addEventListener('visibilitychange', schedule);
    mark(); schedule();
  });

  /* ---------- layered parallax hero (same formula as the original's Rellax) ---------- */
  view.querySelectorAll('.plx').forEach(function (box) {
    if (still) return;
    var layers = [].slice.call(box.querySelectorAll('.ply')).filter(function (l) { return +l.dataset.speed; });
    if (!layers.length) return;
    var base = null, tick = false;
    var calc = function () {
      var top = box.getBoundingClientRect().top + scrollY, h = box.offsetHeight, vh = innerHeight;
      var p = (scrollY - top + vh) / (h + vh);
      return layers.map(function (l) { return Math.round(+l.dataset.speed * (100 * (1 - p))); });
    };
    base = calc();
    var update = function () {
      tick = false;
      var v = calc();
      layers.forEach(function (l, i) { l.style.transform = 'translate3d(0,' + (v[i] - base[i]) + 'px,0)'; });
    };
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', function () { base = null; base = calc(); update(); });
  });

  /* ---------- page change fade ---------- */
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.protocol.indexOf('http') !== 0) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (still) return;
    e.preventDefault();
    store.set('ss-nav', '1');
    root.classList.add('leaving');
    setTimeout(function () { location.href = url.href; }, 350);
  });
  addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('leaving'); });
})();
