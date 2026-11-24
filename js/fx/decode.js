/* ==========================================================
   NYCHTHEMERON :: fx/decode
   Scramble → resolve reveal, locking characters left to right.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Decode = (() => {
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$<>/\\01';

  function reveal(el, target, onDone) {
    const { DECODE_FRAMES, DECODE_FRAME_MS } = NYX.config.TIMING;
    el.classList.remove('done');
    let frame = 0;
    const iv = setInterval(() => {
      const locked = Math.floor((frame / DECODE_FRAMES) * target.length);
      el.textContent = target.split('').map((c, i) =>
        i < locked ? c : GLYPHS[Math.random() * GLYPHS.length | 0]
      ).join('');
      if (++frame > DECODE_FRAMES) {
        clearInterval(iv);
        el.textContent = target;
        el.classList.add('done');
        onDone && onDone();
      }
    }, DECODE_FRAME_MS);
  }

  return { reveal };
})();
