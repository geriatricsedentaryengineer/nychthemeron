/* ==========================================================
   NYCHTHEMERON :: main
   Entry point. Brings the chrono-core online.
   ========================================================== */
(() => {
  const { $ } = NYX.utils;

  NYX.Rain.start($('rain'), () => $('shell').classList.contains('busy'));
  NYX.Selector.build();
  NYX.Controls.init();
  NYX.Boot.run($('boot'), $('bootLog'));
})();
