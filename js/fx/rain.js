/* ==========================================================
   NYCHTHEMERON :: fx/rain
   Hex rain backdrop. Accelerates + turns red while computing.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Rain = (() => {
  const F = 14;
  const GLYPHS = '0123456789ABCDEF';
  let ctx, canvas, cols = [], w = 0, h = 0, last = 0, isBusy = () => false;

  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    cols = Array.from({ length: Math.ceil(w / F) }, () => Math.random() * -h / F);
  }

  function draw(now) {
    const fast = isBusy();
    if (now - last > (fast ? 30 : 90)) {
      last = now;
      ctx.fillStyle = 'rgba(4,5,6,0.12)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${F - 2}px JetBrains Mono, monospace`;
      cols.forEach((y, i) => {
        if (Math.random() > 0.55) return;
        ctx.fillStyle = Math.random() < 0.04 ? '#e6ebef' : (fast ? '#ff5c7a' : '#5cffc8');
        ctx.fillText(GLYPHS[Math.random() * 16 | 0], i * F, y * F);
        cols[i] = (y * F > h && Math.random() > 0.97) ? 0 : y + 1;
      });
    }
    requestAnimationFrame(draw);
  }

  function start(el, busyFn) {
    canvas = el;
    ctx = canvas.getContext('2d');
    isBusy = busyFn;
    resize();
    addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  return { start };
})();
