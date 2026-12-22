// MaC Foundation — "Wheel of Change" behaviour (vanilla JS, no dependencies).
// Used on About and Programs only. The wheel is fully drawn and animated by CSS;
// this file adds four small things:
//   1. fits each ring's text exactly around its circle (whatever font actually loads)
//   2. reveals the wheel the first time it scrolls into view
//   3. pauses the rotation while the wheel is off-screen
//   4. a gentle pointer-driven tilt that gives the layers their depth
(() => {
  'use strict';

  const wheel = document.querySelector('.mac-wheel');
  if (!wheel) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tilt = wheel.querySelector('.mw-tilt');

  /* ---------- 1. fit the circular text ----------
     Each <textPath data-fit="circumference"> gets just enough letter-spacing to
     close the circle with no gap and no overlap. Re-runs when web fonts arrive. */
  const paths = Array.from(wheel.querySelectorAll('textPath[data-fit]'));

  function fitText() {
    paths.forEach((tp) => {
      const circ = parseFloat(tp.getAttribute('data-fit'));
      if (!circ || typeof tp.getComputedTextLength !== 'function') return;
      tp.removeAttribute('textLength');
      tp.style.letterSpacing = '0px';
      for (let pass = 0; pass < 2; pass += 1) {
        const len = tp.getComputedTextLength();
        const count = tp.getNumberOfChars();
        if (!len || !count) return;
        const current = parseFloat(tp.style.letterSpacing) || 0;
        tp.style.letterSpacing = (current + (circ - len) / count).toFixed(3) + 'px';
      }
    });
  }
  fitText();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitText);
    document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', fitText);
  }

  /* ---------- 2 + 3. entrance on scroll, and pause when off-screen ---------- */
  let visible = false;
  let revealed = false;

  const setIdle = () => wheel.classList.toggle('is-idle', !visible || document.hidden);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible && !revealed) {
          revealed = true;
          wheel.classList.add('in');
        }
        setIdle();
        if (visible) startTilt(); else stopTilt();
      });
    }, { threshold: 0.12 });
    io.observe(wheel);
  } else {
    visible = true;
    revealed = true;
    wheel.classList.add('in');
  }
  document.addEventListener('visibilitychange', setIdle);

  /* ---------- 4. pointer tilt (fine pointers only, never with reduced motion) ---------- */
  const canTilt = tilt
    && !reduce.matches
    && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const MAX = 7;                 // degrees
  const target = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  let raf = 0;
  let listening = false;

  const clamp = (n, a, b) => Math.min(Math.max(n, a), b);

  function onMove(e) {
    const r = wheel.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const reach = Math.max(window.innerWidth, 900) * 0.6;
    target.y = clamp((e.clientX - cx) / reach, -1, 1) * MAX;   // rotateY follows x
    target.x = clamp((cy - e.clientY) / reach, -1, 1) * MAX;   // rotateX follows y
    if (!raf) raf = requestAnimationFrame(step);
  }

  function step() {
    now.x += (target.x - now.x) * 0.07;
    now.y += (target.y - now.y) * 0.07;
    tilt.style.setProperty('--rx', now.x.toFixed(2) + 'deg');
    tilt.style.setProperty('--ry', now.y.toFixed(2) + 'deg');
    const settled = Math.abs(target.x - now.x) < 0.01 && Math.abs(target.y - now.y) < 0.01;
    raf = settled ? 0 : requestAnimationFrame(step);
  }

  function startTilt() {
    if (!canTilt || listening) return;
    listening = true;
    window.addEventListener('pointermove', onMove, { passive: true });
  }
  function stopTilt() {
    if (!listening) return;
    listening = false;
    window.removeEventListener('pointermove', onMove);
  }
})();
