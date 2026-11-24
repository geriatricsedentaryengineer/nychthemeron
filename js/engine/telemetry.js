/* ==========================================================
   NYCHTHEMERON :: engine/telemetry
   Live metrics, reactor-core flicker and kernel log stream.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Telemetry = (() => {
  const { $, hex, pick, rand } = NYX.utils;
  const MAX_LINES = 11;
  let lines = [];

  function pushLog() {
    const t = performance.now().toFixed(0).padStart(7, '0');
    const res = Math.random() < 0.07 ? '<span class="w">RETRY</span>' : '<span class="ok">OK</span>';
    const op = pick(NYX.config.OPS).padEnd(26, ' ');
    lines.push(`[${t}] ${op} 0x${hex(8)}  ${res}`);
    if (lines.length > MAX_LINES) lines.shift();
    $('log').innerHTML = lines.join('\n');
  }

  function updateMetrics() {
    $('m1').textContent = (4096 + (Math.random() * 64 | 0)).toLocaleString();
    $('m2').textContent = rand(880, 1220).toFixed(2);
    $('m3').textContent = Math.random().toFixed(5);
    $('m4').textContent = rand(0.010, 0.016).toFixed(4) + ' K';
  }

  function flickerCore() {
    $('cycler').textContent = pick(NYX.config.DAYS).slice(0, 3).toUpperCase();
  }

  function start(sched) {
    const T = NYX.config.TIMING;
    lines = [];
    $('log').innerHTML = '';
    updateMetrics();
    sched.every(updateMetrics, T.METRICS_MS);
    sched.every(flickerCore, T.CYCLER_MS);
    sched.every(pushLog, T.LOG_MS);
  }

  return { start };
})();
