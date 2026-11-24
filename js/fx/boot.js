/* ==========================================================
   NYCHTHEMERON :: fx/boot
   BIOS-style boot sequence overlay.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Boot = (() => {
  function run(overlay, logEl, onDone) {
    const { BOOT_LINES, TIMING } = NYX.config;
    let i = 0;
    const iv = setInterval(() => {
      logEl.innerHTML = BOOT_LINES.slice(0, ++i).join('\n');
      if (i >= BOOT_LINES.length) {
        clearInterval(iv);
        setTimeout(() => {
          overlay.classList.add('gone');
          setTimeout(() => { overlay.remove(); onDone && onDone(); }, 600);
        }, 450);
      }
    }, TIMING.BOOT_LINE_MS);
  }

  return { run };
})();
