/* ==========================================================
   NYCHTHEMERON :: core/utils
   ========================================================== */
window.NYX = window.NYX || {};

NYX.utils = (() => {
  const HEX = '0123456789abcdef';

  const $ = id => document.getElementById(id);
  const hex = n => Array.from({ length: n }, () => HEX[Math.random() * 16 | 0]).join('');
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  const pick = arr => arr[Math.random() * arr.length | 0];
  const rand = (min, max) => min + Math.random() * (max - min);

  // The core algorithm. Decades of research.
  const nextDay = day => {
    const D = NYX.config.DAYS;
    return D[(D.indexOf(day) + 1) % D.length];
  };

  return { $, hex, pad, pick, rand, nextDay };
})();
