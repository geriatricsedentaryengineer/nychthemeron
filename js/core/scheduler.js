/* ==========================================================
   NYCHTHEMERON :: core/scheduler
   Tracks every timer / frame so a run can be torn down cleanly.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.Scheduler = class Scheduler {
  constructor() {
    this.timeouts = [];
    this.intervals = [];
    this.frames = new Set();
  }

  later(fn, ms) {
    this.timeouts.push(setTimeout(fn, ms));
  }

  every(fn, ms) {
    this.intervals.push(setInterval(fn, ms));
  }

  loop(fn) {
    const step = now => {
      this.frames.delete(id);
      if (fn(now) !== false) {
        id = requestAnimationFrame(step);
        this.frames.add(id);
      }
    };
    let id = requestAnimationFrame(step);
    this.frames.add(id);
  }

  clear() {
    this.timeouts.forEach(clearTimeout);
    this.intervals.forEach(clearInterval);
    this.frames.forEach(cancelAnimationFrame);
    this.timeouts = [];
    this.intervals = [];
    this.frames.clear();
  }
};
