/* ==========================================================
   NYCHTHEMERON :: engine/predictor
   Orchestrates the (extremely necessary) inference pipeline.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Predictor = (() => {
  const { $, pad, nextDay } = NYX.utils;
  const sched = new NYX.Scheduler();
  let running = false;

  function setProgress(v) {
    $('pct').textContent = v.toFixed(1) + '%';
    $('fill').style.width = v + '%';
  }

  function run(day, { onStart, onComplete }) {
    if (running) return;
    running = true;

    const { STATUSES, FINAL_STATUS, TIMING } = NYX.config;
    const total = STATUSES.length * TIMING.STEP_MS;
    const n = STATUSES.length;
    const t0 = performance.now();

    onStart && onStart(day);
    $('phase').textContent = 'SCANNING';
    setProgress(0);

    // status pipeline
    STATUSES.forEach((s, i) => sched.later(() => {
      $('stageNo').textContent = `STAGE ${pad(i + 1)}/${pad(n)}`;
      NYX.Typewriter.type($('status'), s);
    }, i * TIMING.STEP_MS));

    // eased progress, capped at 99.9 for suspense
    sched.loop(now => {
      const p = Math.min((now - t0) / total, 1);
      const eased = 1 - Math.pow(1 - p, 2.2);
      setProgress(Math.min(eased * 99.9, 99.9));
      return p < 1;
    });

    NYX.Telemetry.start(sched);

    // final lock-in
    sched.later(() => {
      $('stageNo').textContent = 'STAGE ∞/∞';
      $('phase').textContent = 'LOCKING';
      NYX.Typewriter.type($('status'), FINAL_STATUS);
    }, total);

    sched.later(() => {
      sched.clear();
      NYX.Typewriter.stop();
      setProgress(100);
      const elapsed = performance.now() - t0;
      onComplete && onComplete({ input: day, output: nextDay(day), elapsed }, () => { running = false; });
    }, total + TIMING.HOLD_MS);
  }

  return { run, isRunning: () => running };
})();
