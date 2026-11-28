/* Premier Hospital & ICU control-free welcome and shared icon-only loading states. */
(function () {
  'use strict';
  var scriptURL = document.currentScript && document.currentScript.src;
  var baseURL = scriptURL ? new URL('.', scriptURL) : new URL('assets/intro/', document.baseURI);
  var mode = new URLSearchParams(location.search).get('intro');
  var preview = mode === 'preview';
  var started = false;
  var releaseBoot = window.premierBootDone || function () {};
  function loadingLabel() {
    return document.documentElement.lang === 'gu' ? 'લોડ થઈ રહ્યું છે' : 'Loading';
  }
  function makeLoader() {
    var el = document.createElement('div');
    el.className = 'premier-loader';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-label', loadingLabel());
    el.innerHTML = '<span class="premier-loader__mark" aria-hidden="true"></span>';
    return el;
  }
  function installLoadingStates(root) {
    var entries = new Map();
    function clear(target) {
      var entry = entries.get(target);
      if (!entry) return;
      clearTimeout(entry.timer);
      entry.loader.remove();
      if (entry.busy === null) target.removeAttribute('aria-busy');
      else target.setAttribute('aria-busy', entry.busy);
      if (!entry.hadClass) target.classList.remove('premier-loading-host');
      entries.delete(target);
    }
    function busy(target) {
      if (!target || !root.contains(target) || target === root || target.tagName === 'BODY') return;
      if (entries.has(target)) return;
      var loader = makeLoader();
      var entry = { loader: loader, busy: target.getAttribute('aria-busy'), hadClass: target.classList.contains('premier-loading-host') };
      entries.set(target, entry);
      target.classList.add('premier-loading-host');
      target.setAttribute('aria-busy', 'true');
      target.appendChild(loader);
      entry.timer = setTimeout(function () { clear(target); }, 8000);
    }
    var attached = new WeakSet();
    function attach(media) {
      if (attached.has(media) || !media.parentElement) return;
      attached.add(media);
      var host = media.parentElement;
      if (media.tagName === 'VIDEO') {
        ['loadstart', 'waiting', 'stalled', 'seeking'].forEach(function (name) {
          media.addEventListener(name, function () { if (!media.paused || media.autoplay) busy(host); });
        });
        ['playing', 'canplay', 'seeked', 'ended', 'error', 'pause', 'emptied'].forEach(function (name) {
          media.addEventListener(name, function () { clear(host); });
        });
        if (media.autoplay && media.readyState < 3) busy(host);
      } else {
        media.addEventListener('load', function () { clear(host); });
        media.addEventListener('error', function () { clear(host); });
        if (window.IntersectionObserver) {
          var io = new IntersectionObserver(function (items) {
            if (items.some(function (item) { return item.isIntersecting; })) { busy(host); io.disconnect(); }
          });
          io.observe(media);
          media.addEventListener('load', function () { io.disconnect(); }, { once: true });
        }
      }
    }
    function scan() {
      root.querySelectorAll('video, iframe').forEach(attach);
      entries.forEach(function (_, target) { if (!target.isConnected) clear(target); });
    }
    scan();
    new MutationObserver(scan).observe(root, { childList: true, subtree: true });
    document.addEventListener('premier:loading', function (event) {
      var data = event.detail || {};
      if (data.busy) busy(data.target); else clear(data.target);
    });
    window.addEventListener('pagehide', function () { entries.forEach(function (_, target) { clear(target); }); });
  }
  function start() {
    if (started) return;
    started = true;
    var root = document.getElementById('root');
    if (!root) { releaseBoot(); return; }
    installLoadingStates(root);
    if (!window.matchMedia || !('inert' in root)) { releaseBoot(); return; }
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var portrait = window.matchMedia('(orientation: portrait)');
    var network = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    if (mode === 'off' || motion.matches || document.hidden ||
        (!preview && (location.hash || window.scrollY > 10 || (nav && nav.type === 'back_forward'))) ||
        (network && (network.saveData || /(^|-)2g$/.test(network.effectiveType || '')))) { releaseBoot(); return; }
    if (document.activeElement && document.activeElement !== document.body && document.activeElement !== document.documentElement) { releaseBoot(); return; }

    var layer = document.createElement('div');
    layer.className = 'premier-intro';
    layer.setAttribute('aria-label', document.documentElement.lang === 'gu' ? 'પ્રીમિયર હોસ્પિટલ & આઈ.સી.યુ.' : 'Premier Hospital & ICU');
    layer.setAttribute('role', 'region');
    layer.innerHTML = '<video class="premier-intro__video" muted playsinline preload="auto" tabindex="-1" aria-hidden="true" disablepictureinpicture disableremoteplayback></video>';
    var loader = makeLoader();
    layer.appendChild(loader);
    document.body.appendChild(layer);
    if (getComputedStyle(layer).position !== 'fixed') { layer.remove(); releaseBoot(); return; }
    var video = layer.querySelector('video');
    var closed = false;
    var savedOverflow = document.body.style.overflow;
    var savedInert = root.inert;
    var loadTimer, playTimer, stallTimer;
    var disposers = [];
    function listen(target, name, handler, options) {
      target.addEventListener(name, handler, options);
      disposers.push(function () { target.removeEventListener(name, handler, options); });
    }
    function finish() {
      if (closed) return;
      closed = true;
      clearTimeout(loadTimer); clearTimeout(playTimer); clearTimeout(stallTimer);
      disposers.forEach(function (dispose) { dispose(); });
      root.inert = savedInert;
      document.body.style.overflow = savedOverflow;
      releaseBoot();
      video.pause();
      video.removeAttribute('src');
      video.load();
      layer.remove();
    }
    function onPlaying() {
      if (closed) return;
      clearTimeout(loadTimer); clearTimeout(stallTimer);
      loader.hidden = true;
      video.classList.add('is-playing');
      if (!playTimer) playTimer = setTimeout(finish, portrait.matches ? 5100 : 6200);
    }
    function buffering(event) {
      if (closed) return;
      if (event && event.type === 'stalled' && video.readyState >= 2) return;
      if (video.classList.contains('is-playing') && video.readyState >= 3) return;
      loader.hidden = false;
      clearTimeout(stallTimer);
      stallTimer = setTimeout(finish, 2500);
    }
    listen(video, 'playing', onPlaying);
    listen(video, 'canplay', function () {
      if (!closed && video.readyState >= 3) { clearTimeout(stallTimer); loader.hidden = true; }
    });
    listen(video, 'timeupdate', function () {
      if (!closed && video.currentTime > 0.05) {
        clearTimeout(loadTimer); clearTimeout(stallTimer);
        loader.hidden = true;
        video.classList.add('is-playing');
      }
    });
    listen(video, 'waiting', buffering);
    listen(video, 'stalled', buffering);
    listen(video, 'ended', finish);
    listen(video, 'error', finish);
    listen(document, 'keydown', function (event) {
      if (event.key === 'Escape' || event.key === 'Tab') finish();
    }, true);
    listen(window, 'pagehide', finish);
    listen(window, 'hashchange', finish);
    listen(window, 'beforeprint', finish);
    listen(document, 'visibilitychange', function () { if (document.hidden) finish(); });
    [motion, portrait].forEach(function (query) {
      if (query.addEventListener) listen(query, 'change', finish);
      else if (query.addListener) { query.addListener(finish); disposers.push(function () { query.removeListener(finish); }); }
    });
    if (network && network.addEventListener) listen(network, 'change', function () { if (network.saveData) finish(); });
    root.inert = true;
    document.body.style.overflow = 'hidden';
    releaseBoot();
    video.muted = true; video.defaultMuted = true; video.playsInline = true;
    video.disablePictureInPicture = true; video.disableRemotePlayback = true;
    video.src = new URL(portrait.matches ? 'logo-mobile.mp4' : 'logo-desktop.mp4', baseURL).href;
    loadTimer = setTimeout(finish, 6000);
    try { var request = video.play(); if (request && request.catch) request.catch(finish); }
    catch (_) { finish(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}());
