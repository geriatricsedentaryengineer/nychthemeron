/* ==========================================================
   NYCHTHEMERON :: ui/controls
   View switching, system indicators, keyboard bindings.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Controls = (() => {
  const { $, hex, pad } = NYX.utils;

  const view = {
    show(id) {
      ['input', 'compute', 'result'].forEach(v => $(v).classList.toggle('hidden', v !== id));
    },
    busy(on) {
      $('shell').classList.toggle('busy', on);
      $('sys').textContent = `${on ? 'Computing' : 'Online'} · ${NYX.config.NODE}`;
    },
  };

  function execute() {
    if (NYX.Predictor.isRunning()) return;
    const day = NYX.Selector.get();
    if (!day) return NYX.Selector.reject();

    NYX.Predictor.run(day, {
      onStart(d) {
        view.busy(true);
        view.show('compute');
        $('tgt').textContent = d.toUpperCase();
      },
      onComplete({ input, output, elapsed }, release) {
        view.busy(false);
        view.show('result');
        $('rIn').textContent = input.toUpperCase();
        $('elapsed').textContent = (elapsed / 1000).toFixed(3) + ' s';
        NYX.Decode.reveal($('answer'), output.toUpperCase(), release);
      },
    });
  }

  function reset() {
    $('status').textContent = '';
    $('fill').style.width = '0';
    view.show('input');
  }

  function startClock() {
    setInterval(() => {
      const t = new Date();
      $('clock').textContent =
        `${pad(t.getHours())}:${pad(t.getMinutes())}:${pad(t.getSeconds())}.${pad(t.getMilliseconds(), 3)}`;
    }, 47);
  }

  function bindKeys() {
    document.addEventListener('keydown', e => {
      if (NYX.Predictor.isRunning()) return;
      const onInput = !$('input').classList.contains('hidden');
      const onResult = !$('result').classList.contains('hidden');
      const n = parseInt(e.key, 10);

      if (onInput && n >= 1 && n <= 7) NYX.Selector.select(NYX.config.DAYS[n - 1]);
      if (onInput && e.key === 'ArrowRight') NYX.Selector.step(1);
      if (onInput && e.key === 'ArrowLeft') NYX.Selector.step(-1);
      if (e.key === 'Enter') {
        e.preventDefault();
        onResult ? reset() : execute();
      }
    });
  }

  function init() {
    $('sess').textContent = 'SESSION 0x' + hex(4).toUpperCase();
    $('run').onclick = execute;
    $('again').onclick = reset;
    startClock();
    bindKeys();
  }

  return { init };
})();
