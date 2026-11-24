/* ==========================================================
   NYCHTHEMERON :: ui/selector
   Input vector (weekday) selection grid.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Selector = (() => {
  const { $ } = NYX.utils;
  let selected = null;

  function build() {
    NYX.config.DAYS.forEach((d, i) => {
      const b = document.createElement('button');
      b.className = 'day';
      b.dataset.day = d;
      b.innerHTML = `${d.slice(0, 3).toUpperCase()}<small>0x0${i}</small>`;
      b.onclick = () => select(d);
      $('days').appendChild(b);
    });
  }

  function select(d) {
    if (NYX.Predictor.isRunning()) return;
    selected = d;
    document.querySelectorAll('.day').forEach(b => b.classList.toggle('sel', b.dataset.day === d));
    const hint = $('hint');
    hint.className = 'hint';
    hint.textContent = `Vector locked · ${d.toUpperCase()} · 0x0${NYX.config.DAYS.indexOf(d)}`;
  }

  function step(dir) {
    const D = NYX.config.DAYS;
    const i = selected ? D.indexOf(selected) : (dir > 0 ? -1 : 0);
    select(D[(i + dir + D.length) % D.length]);
  }

  function reject() {
    const d = $('days');
    d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
    const hint = $('hint');
    hint.className = 'hint err';
    hint.textContent = 'ERR · NO INPUT VECTOR · SELECT A DAY';
  }

  return { build, select, step, reject, get: () => selected };
})();
