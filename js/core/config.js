/* ==========================================================
   NYCHTHEMERON :: core/config
   Static parameters for the temporal inference pipeline.
   ========================================================== */
window.NYX = window.NYX || {};

NYX.config = Object.freeze({
  VERSION: '9.4.1-rc',
  NODE: 'Node 07',

  // 7-state cyclic weekday manifold
  DAYS: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],

  // Pipeline stages shown to the operator (one per STEP_MS)
  STATUSES: [
    'Analyzing calendar...',
    'Synchronizing with atomic clocks...',
    'Defragmenting temporal data...',
    'Consulting ancient prophecies...',
    'Querying quantum foam...',
    'Consulting a very confident pigeon...',
    'Outsourcing calculations to a sundial...',
    'Calculating solar flare impact...',
    'Anyone who is still waiting is GAY',
    'Hacking NASA for data...',
    'Reticulating splines...',
    'Finalizing chroniton particle scan...',
  ],

  FINAL_STATUS: 'Collapsing wavefunction...',

  // Kernel ops streamed into the log
  OPS: [
    'ALLOC  qbit_reg[4096]', 'SYNC   ntp://atomic.clk', 'MOUNT  /dev/calendar0', 'FFT    sundial.phase',
    'DECRYPT prophecy.blk', 'HANDSHAKE pigeon@coo.net', 'GRAD   chroniton.field', 'SOLVE  f(x) = x + 1',
    'PATCH  spacetime.c:1337', 'VERIFY weekday.cyclic', 'TRACE  solar_flare.evt', 'COMPILE tomorrow.so',
    'INJECT nasa.gov/api', 'ROUTE  wormhole:7', 'FLUSH  yesterday.cache', 'CHECK  leap_second',
  ],

  BOOT_LINES: [
    'NYCHTHEMERON BIOS v9.4.1 (c) Temporal Dynamics Div.',
    '',
    'Initializing chrono-core ............. <span class="ok">[ OK ]</span>',
    'Mounting /dev/calendar0 .............. <span class="ok">[ OK ]</span>',
    'Entangling 4096 qubits ............... <span class="ok">[ OK ]</span>',
    'Bribing the pigeon ................... <span class="ok">[ OK ]</span>',
    'Bypassing NASA firewall .............. <span class="ok">[ OK ]</span>',
    'Loading 7-state weekday manifold ..... <span class="ok">[ OK ]</span>',
    '',
    '> ACCESS GRANTED_',
  ],

  // Timing (ms)
  TIMING: Object.freeze({
    STEP_MS: 2600,      // how long each status stays on screen
    TYPE_MS: 32,        // per-character typing speed
    HOLD_MS: 2200,      // dramatic stall at 99.9%
    LOG_MS: 110,        // log line rate
    METRICS_MS: 120,    // telemetry refresh
    CYCLER_MS: 90,      // day flicker in reactor core
    BOOT_LINE_MS: 120,
    DECODE_FRAMES: 40,
    DECODE_FRAME_MS: 32,
  }),
});
