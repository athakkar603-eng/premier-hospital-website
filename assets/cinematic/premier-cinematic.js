/* Premier Hospital & ICU silent looping film; reacts cleanly to intro lifecycle. */
(function () {
  'use strict';
  var current = document.currentScript;
  var base = current ? new URL('.', current.src) : new URL('assets/cinematic/', document.baseURI);
  var copy = {
    en: {
      eyebrow: 'Inside Premier',
      title: 'A look inside Premier Hospital & ICU',
      description: 'Explore our intensive care units, nursing station, patient rooms and diagnostic spaces before your visit.',
      video: 'Premier Hospital & ICU — building and interior film'
    },
    gu: {
      eyebrow: 'હોસ્પિટલની ઝલક',
      title: 'પ્રીમિયર હોસ્પિટલની એક ઝલક',
      description: 'મુલાકાત પહેલાં અમારા આઈ.સી.યુ., નર્સિંગ સ્ટેશન, દર્દીઓના રૂમ અને તપાસ સુવિધાઓ જુઓ.',
      video: 'પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ. — બિલ્ડિંગ અને અંદરની જગ્યાઓનો વિડિયો'
    }
  };
  function start() {
    var root = document.getElementById('root');
    if (!root) return;
    var section, video, frame, deadline;
    var visible = false, suspended = false, printing = false, failedPlayback = false;
    var pending = false, generation = 0;
    var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var network = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    function localize() {
      if (!section) return;
      var text = copy[document.documentElement.lang === 'gu' ? 'gu' : 'en'];
      section.querySelectorAll('[data-cinematic-copy]').forEach(function (el) {
        var value = text[el.getAttribute('data-cinematic-copy')];
        if (el.textContent !== value) el.textContent = value;
      });
      video.setAttribute('aria-label', text.video);
    }
    function setBusy(busy) {
      document.dispatchEvent(new CustomEvent('premier:loading', { detail: { target: frame, busy: busy } }));
    }
    function clearWait() { clearTimeout(deadline); setBusy(false); }
    function allowed() {
      return video && section.isConnected && visible && !suspended && !printing &&
        !document.hidden && !failedPlayback && !(motion && motion.matches) &&
        !(network && (network.saveData || /(^|-)2g$/.test(network.effectiveType || ''))) &&
        !document.documentElement.classList.contains('premier-booting') &&
        !root.inert && !document.querySelector('.premier-intro');
    }
    function pause() {
      if (!video) return;
      generation++; pending = false;
      video.autoplay = false;
      video.pause();
      clearWait();
    }
    function failed() {
      if (failedPlayback) return;
      failedPlayback = true;
      pause();
      video.removeAttribute('src');
      video.load();
    }
    function armWait() {
      clearTimeout(deadline);
      setBusy(true);
      deadline = setTimeout(failed, 15000);
    }
    function sync() {
      if (!video) return;
      if (!allowed()) { pause(); return; }
      if (pending || !video.paused) return;
      var attempt = ++generation;
      pending = true;
      video.controls = false;
      video.muted = true; video.defaultMuted = true;
      video.loop = true; video.autoplay = true;
      if (!video.getAttribute('src')) video.src = new URL('hospital-interior.mp4', base).href;
      armWait();
      try {
        var request = video.play();
        if (request && request.then) request.then(function () {
          if (attempt !== generation) return;
          pending = false;
          if (!allowed()) pause();
        }, function () {
          if (attempt !== generation) return;
          pending = false;
          if (allowed()) failed(); else pause();
        });
        else pending = false;
      } catch (_) { pending = false; failed(); }
    }
    function build() {
      section = document.createElement('section');
      section.id = 'hospital-film';
      section.className = 'premier-cinematic section-pad';
      section.setAttribute('aria-labelledby', 'premier-cinematic-title');
      section.innerHTML = '<div class="premier-cinematic__inner">' +
        '<div class="premier-cinematic__heading"><div><span class="premier-cinematic__eyebrow" data-cinematic-copy="eyebrow"></span>' +
        '<h2 id="premier-cinematic-title" data-cinematic-copy="title"></h2></div><p data-cinematic-copy="description"></p></div>' +
        '<figure class="premier-cinematic__figure"><div class="premier-cinematic__frame">' +
        '<video class="premier-cinematic__video" playsinline webkit-playsinline muted loop preload="none" tabindex="-1" disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback"></video>' +
        '</div></figure></div>';
      video = section.querySelector('video');
      frame = section.querySelector('.premier-cinematic__frame');
      video.poster = new URL('hospital-interior-poster.jpg', base).href;
      video.muted = true; video.defaultMuted = true; video.playsInline = true;
      video.loop = true; video.controls = false;
      video.disablePictureInPicture = true; video.disableRemotePlayback = true;
      frame.addEventListener('contextmenu', function (event) { event.preventDefault(); });
      video.addEventListener('error', failed);
      video.addEventListener('playing', function () {
        pending = false;
        if (!allowed()) pause(); else clearWait();
      });
      ['pause', 'emptied', 'ended'].forEach(function (name) { video.addEventListener(name, clearWait); });
      ['waiting', 'stalled', 'seeking'].forEach(function (name) {
        video.addEventListener(name, function () { if (allowed() && (!video.paused || pending)) armWait(); });
      });
      localize();
      if (window.IntersectionObserver) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.target === frame) visible = entry.isIntersecting && entry.intersectionRatio > 0;
          });
          sync();
        }, { threshold: [0, 0.01] }).observe(frame);
      } else {
        var queued = false;
        function measure() {
          queued = false;
          var rect = frame.getBoundingClientRect();
          visible = rect.width > 0 && rect.height > 0 && rect.bottom > 0 &&
            rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
          sync();
        }
        function schedule() {
          if (!queued) { queued = true; window.requestAnimationFrame(measure); }
        }
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule, { passive: true });
        schedule();
      }
      document.addEventListener('visibilitychange', sync);
      window.addEventListener('pagehide', function () { suspended = true; pause(); });
      window.addEventListener('pageshow', function () { suspended = false; sync(); });
      window.addEventListener('beforeprint', function () { printing = true; pause(); });
      window.addEventListener('afterprint', function () { printing = false; sync(); });
      if (motion) {
        if (motion.addEventListener) motion.addEventListener('change', sync);
        else if (motion.addListener) motion.addListener(sync);
      }
      if (network && network.addEventListener) network.addEventListener('change', sync);
      new MutationObserver(sync).observe(document.body, { childList: true });
      new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['inert'] });
    }
    function mount() {
      var anchor = root.querySelector('main > .hospital-section');
      if (!anchor) { if (video && !section.isConnected) pause(); return; }
      if (!section) build();
      if (section.parentNode !== anchor.parentNode || anchor.nextElementSibling !== section) {
        anchor.insertAdjacentElement('afterend', section);
      }
    }
    new MutationObserver(mount).observe(root, { childList: true, subtree: true });
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    mount();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}());
