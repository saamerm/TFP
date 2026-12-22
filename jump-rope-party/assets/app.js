/* Rope Jump Party landing page behaviour. Progressive enhancement only: the page is fully readable without it. */
(function () {
  'use strict';

  // ── Set this when the game is live on the App Store. Leave empty to show "Coming soon". ──
  var APP_STORE_URL = '';

  // CTA buttons
  document.querySelectorAll('.js-store').forEach(function (a) {
    if (!APP_STORE_URL) return;
    a.href = APP_STORE_URL; a.target = '_blank'; a.rel = 'noopener';
    a.removeAttribute('aria-disabled');
    var label = a.querySelector('.label'); if (label) label.textContent = 'Download on the App Store';
  });

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.reveal, .tile');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Count-up numbers
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce || target === 0) { el.textContent = target; return; }
    var start = performance.now(), dur = 1200;
    (function tick(now) {
      var t = Math.min((now - start) / dur, 1), eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else { counters.forEach(countUp); }

  // Video: click-to-play overlay (the file only downloads when asked)
  var video = document.getElementById('demo'), play = document.getElementById('play');
  if (video && play) {
    play.addEventListener('click', function () { video.preload = 'auto'; video.play(); });
    video.addEventListener('play', function () { play.classList.add('hide'); });
    video.addEventListener('pause', function () { if (video.currentTime === 0 || video.ended) play.classList.remove('hide'); });
    video.addEventListener('ended', function () { play.classList.remove('hide'); });
  }
})();
