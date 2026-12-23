/* HISIM Ecosystem site behaviour. Vanilla JS; every feature is optional, the pages work without it. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Theme toggle, remembered per browser. */
  var themeBtn = doc.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* Mobile navigation. */
  var navBtn = doc.getElementById('nav-toggle'), nav = doc.getElementById('nav');
  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', String(open));
      navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  /* Header shadow after scrolling. */
  var header = doc.getElementById('site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* "On this page" menu built from the page's section headings, with the current one highlighted. */
  var toc = doc.getElementById('toc'), layout = doc.querySelector('.page-layout');
  if (toc && layout) {
    var heads = [].slice.call(layout.querySelectorAll('.prose > h2[id]'));
    if (heads.length >= 2) {
      var list = toc.querySelector('ol');
      heads.forEach(function (h) {
        var li = doc.createElement('li'), a = doc.createElement('a');
        a.href = '#' + h.id; a.textContent = h.textContent;
        li.appendChild(a); list.appendChild(li);
      });
      toc.hidden = false; layout.classList.add('has-toc');
      var links = [].slice.call(list.querySelectorAll('a'));
      if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
          });
        }, { rootMargin: '-15% 0px -70% 0px' });
        heads.forEach(function (h) { spy.observe(h); });
      }
    }
  }

  /* Fade-in on scroll for every block of page content. */
  var blocks = [].slice.call(doc.querySelectorAll('.prose > *'));
  blocks.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    blocks.forEach(function (el) { io.observe(el); });
  } else {
    blocks.forEach(function (el) { el.classList.add('in'); });
  }

  /* Copy button on code blocks. */
  function copyText(text, btn) {
    function done() { var old = btn.innerHTML; btn.textContent = 'Copied'; setTimeout(function () { btn.innerHTML = old; }, 1400); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    } else {
      var ta = doc.createElement('textarea'); ta.value = text; doc.body.appendChild(ta); ta.select();
      try { doc.execCommand('copy'); done(); } catch (e) {}
      doc.body.removeChild(ta);
    }
  }
  [].forEach.call(doc.querySelectorAll('.prose div.highlighter-rouge'), function (block) {
    var pre = block.querySelector('pre');
    if (!pre) return;
    var wrap = doc.createElement('div'); wrap.className = 'codewrap';
    block.parentNode.insertBefore(wrap, block); wrap.appendChild(block);
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'copy-btn';
    b.innerHTML = '<svg width="14" height="14" aria-hidden="true"><use href="#i-copy"/></svg> Copy';
    b.setAttribute('aria-label', 'Copy code');
    b.addEventListener('click', function () { copyText(pre.innerText, b); });
    wrap.appendChild(b);
  });
})();
