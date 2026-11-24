/* ==========================================================
   NYCHTHEMERON :: fx/typewriter
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Typewriter = (() => {
  let timer = null;

  function type(el, text, speed = NYX.config.TIMING.TYPE_MS) {
    clearInterval(timer);
    let i = 0;
    el.textContent = '';
    timer = setInterval(() => {
      el.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(timer);
    }, speed);
  }

  function stop() { clearInterval(timer); }

  return { type, stop };
})();
