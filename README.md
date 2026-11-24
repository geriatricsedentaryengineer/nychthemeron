<div align="center">

```
███╗   ██╗██╗   ██╗ ██████╗██╗  ██╗████████╗██╗  ██╗███████╗███╗   ███╗███████╗██████╗  ██████╗ ███╗   ██╗
████╗  ██║╚██╗ ██╔╝██╔════╝██║  ██║╚══██╔══╝██║  ██║██╔════╝████╗ ████║██╔════╝██╔══██╗██╔═══██╗████╗  ██║
██╔██╗ ██║ ╚████╔╝ ██║     ███████║   ██║   ███████║█████╗  ██╔████╔██║█████╗  ██████╔╝██║   ██║██╔██╗ ██║
██║╚██╗██║  ╚██╔╝  ██║     ██╔══██║   ██║   ██╔══██║██╔══╝  ██║╚██╔╝██║██╔══╝  ██╔══██╗██║   ██║██║╚██╗██║
██║ ╚████║   ██║   ╚██████╗██║  ██║   ██║   ██║  ██║███████╗██║ ╚═╝ ██║███████╗██║  ██║╚██████╔╝██║ ╚████║
╚═╝  ╚═══╝   ╚═╝    ╚═════╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
```

**A Deterministic Successor-Function Inference Engine over the Cyclic Weekday Group $\mathbb{Z}/7\mathbb{Z}$**

`build 9.4.1-rc` · `CLASSIFIED` · `NODE 07` · `CONFIDENCE: 100.0000%` · `MARGIN OF ERROR: ±0 DAYS`

</div>

---

> *nych·the·mer·on* (n.) — from Greek νυχθήμερον, *nyx* (night) + *hēmera* (day): one complete 24-hour cycle of night and day.
> Which is, coincidentally, exactly how far into the future this engine is able to see.

---

## 0. Abstract

For centuries humanity has relied on informal heuristics (calendars, phones, "just asking someone") to answer the question *"what day is tomorrow?"*. These methods are unverified, non-reproducible, and run with no cinematic loading screen whatsoever.

**NYCHTHEMERON** fixes this. Given an input weekday $x$, it computes the successor $S(x)$ in **constant time**, then deliberately spends **≈ 33.4 seconds** of wall-clock time showing that it is doing so, using a 12-stage inference pipeline, a 4,096-qubit telemetry readout, a hexadecimal precipitation field, and the advice of one (1) very confident pigeon.

---

## 1. Mathematical Foundations

### 1.1 The Weekday Manifold

Let the weekday set be

$$
\mathcal{D} = \{\text{Mon}, \text{Tue}, \text{Wed}, \text{Thu}, \text{Fri}, \text{Sat}, \text{Sun}\}
$$

with the bijective encoding $\phi : \mathcal{D} \to \mathbb{Z}/7\mathbb{Z}$, $\phi(\text{Mon}) = 0, \dots, \phi(\text{Sun}) = 6$.

These are the hex labels `0x00`–`0x06` shown under each input button (that is, `DAYS.indexOf(d)` in `js/ui/selector.js`).

### 1.2 The Successor Operator

The core algorithm, implemented in `NYX.utils.nextDay`, is the operator

$$
S : \mathcal{D} \to \mathcal{D}, \qquad S(x) = \phi^{-1}\big( (\phi(x) + 1) \bmod 7 \big)
$$

```js
// js/core/utils.js — Decades of research.
const nextDay = day => {
  const D = NYX.config.DAYS;
  return D[(D.indexOf(day) + 1) % D.length];
};
```

### 1.3 Theorem (Correctness of Tomorrow)

> **Theorem 1.** $S$ is a bijection on $\mathcal{D}$, and $\langle S \rangle \cong \mathbb{Z}/7\mathbb{Z}$.
>
> *Proof.* Translation by $1$ in $\mathbb{Z}/7\mathbb{Z}$ is invertible, with inverse $x \mapsto x - 1$ (a "Yesterday Predictor", currently out of scope). Because $\gcd(1, 7) = 1$, the element $1$ generates the whole group, so $S$ has order exactly $7$:
> $$S^7 = \mathrm{id}_{\mathcal{D}}, \qquad S^k \neq \mathrm{id} \;\; \forall\, 0 < k < 7. \qquad \blacksquare$$

> **Corollary 1.1 (Sunday Wraparound).** $S(\text{Sun}) = \text{Mon}$. The engine correctly handles the dreaded week boundary via the `% D.length` term, preventing an `undefined` day from leaking into spacetime.

> **Corollary 1.2.** Since $7$ is prime, $\mathbb{Z}/7\mathbb{Z}$ is a **field**. NYCHTHEMERON therefore operates over $\mathbb{F}_7$. This is irrelevant, but it sounds incredible.

### 1.4 Computational Complexity

| Quantity | Value |
|---|---|
| Time complexity of $S$ | $\mathcal{O}(1)$ (technically $\mathcal{O}(7)$ for `indexOf`, which is $\mathcal{O}(1)$) |
| Space complexity | $\mathcal{O}(1)$ |
| Wall-clock time per prediction | $\approx 3.34 \times 10^{4}\ \text{ms}$ |
| Artificial delay factor | roughly $10^{8}$ to $10^{10}$ $\times$ the actual work |
| Accuracy | $100\%$ (provably; see Theorem 1) |

---

## 2. The Inference Pipeline

### 2.1 Temporal Schedule

The pipeline runs $n = 12$ stages (`NYX.config.STATUSES`), each held for $\Delta = 2600\ \text{ms}$, then a dramatic hold of $H = 2200\ \text{ms}$:

$$
T_{\text{pipeline}} = n\Delta = 12 \times 2600 = 31\,200\ \text{ms}
$$

$$
T_{\text{total}} = T_{\text{pipeline}} + H = 33\,400\ \text{ms}
$$

Stage $i \in \{0, \dots, 11\}$ starts at $t_i = i\Delta$. Each stage message of length $L_i$ types out at $\tau = 32\ \text{ms/char}$, so its legibility window is

$$
W_i = \Delta - \tau L_i
$$

For the longest stage, *"Outsourcing calculations to a sundial..."* ($L = 40$), that gives $W = 2600 - 1280 = 1320\ \text{ms}$ of pure, uninterrupted reading time.

### 2.2 Progress Function

Progress is **not** linear. Linear progress bars are for amateurs. Let $p = \min(t / T_{\text{pipeline}}, 1)$:

$$
P(t) = \min\!\Big( 99.9 \cdot \big[\,1 - (1 - p)^{\gamma}\,\big],\ 99.9 \Big), \qquad \gamma = 2.2
$$

Properties:
- $P'(0) = 99.9\,\gamma / T_{\text{pipeline}} > 0$: an aggressive start that builds false confidence.
- $P'(T_{\text{pipeline}}) = 0$: it crawls to the finish.
- $\sup P = 99.9$ for the whole $H = 2200\ \text{ms}$ hold, during which the user is psychologically defenseless. $P$ is set to $100.0$ only on completion.

### 2.3 Wavefunction Collapse

At $t = T_{\text{pipeline}}$ the stage counter becomes `STAGE ∞/∞`, the reactor core reports `LOCKING`, and the status reads *"Collapsing wavefunction..."*. No wavefunction is collapsed. The answer was known at $t = 0$.

---

## 3. Telemetry Subsystem (`js/engine/telemetry.js`)

All telemetry is sampled from carefully calibrated uniform distributions:

| Channel | Distribution | Refresh |
|---|---|---|
| `QUBITS` | $4096 + \lfloor U(0, 64) \rfloor \in [4096, 4159]$ | 120 ms |
| `PFLOPS` | $U(880,\ 1220)$, 2 d.p. | 120 ms |
| `ENTROPY` | $U(0, 1)$, 5 d.p. | 120 ms |
| `CORE TEMP` | $U(0.010,\ 0.016)\ \text{K}$ | 120 ms |
| Reactor core flicker | uniform over $\mathcal{D}$ | 90 ms |

> ⚠️ `CORE TEMP` is in kelvin. Running at ~0.013 K is colder than most dilution refrigerators manage on a good day. We do not explain how.

### 3.1 Kernel Log Stream

A log line is emitted every $110\ \text{ms}$, keeping a sliding window of the last $11$ lines. Each line carries a random 32-bit hex address (`0x` + 8 nibbles, so $16^8 = 4\,294\,967\,296$ possible values) and a status:

$$
\Pr[\texttt{RETRY}] = 0.07, \qquad \Pr[\texttt{OK}] = 0.93
$$

Over a full run that is $\approx \lfloor 33\,400 / 110 \rfloor = 303$ lines, so the expected number of `RETRY`s is

$$
\mathbb{E}[R] \approx 303 \times 0.07 \approx 21.2
$$

None of them affect the result, because nothing does.

---

## 4. Visual Effects Stack (`js/fx/`)

### 4.1 Hexadecimal Precipitation Field (`rain.js`)

The viewport is partitioned into $k = \lceil w / 14 \rceil$ columns. Each tick, each column draws a glyph from $\{0,\dots,9,A,\dots,F\}$ with probability $0.45$, and a glyph is white with probability $0.04$.

| State | Tick interval | Effective glyph rate per column |
|---|---|---|
| Idle | 90 ms | $\approx 5.0\ \text{glyphs/s}$ |
| Computing | 30 ms | $\approx 15.0\ \text{glyphs/s}$, rendered in **red** |

A column resets to the top with probability $0.03$ per tick once it has passed the bottom of the screen, so rainfall is stochastic, eternal and meaningless.

### 4.2 Decode Reveal (`decode.js`)

The final answer of length $L$ is revealed over $F = 40$ frames at $32\ \text{ms}$/frame ($\approx 1.3\ \text{s}$). At frame $f$, the number of locked characters is

$$
\lambda(f) = \left\lfloor \frac{f}{F} \cdot L \right\rfloor
$$

and every unlocked position is drawn uniformly from a 37-glyph alphabet `A–Z # % & @ $ < > / \ 0 1`. For `WEDNESDAY` ($L = 9$), the number of distinct scrambled strings the user might glimpse is bounded by

$$
37^{9} \approx 1.3 \times 10^{14}
$$

which is more possible outcomes than there are days in roughly 360 billion years. Only one is correct. The engine finds it every time.

### 4.3 Chromatic Aberration Glitch (`fx.css`)

The title splits into red ($\#ff5c7a$) and cyan ($\#4cc3ff$) channels for a few frames of every $4.5\ \text{s}$ cycle. The resolved answer does something similar every $2.8\ \text{s}$. This has no function. It looks like it has a function.

### 4.4 BIOS Boot Sequence (`boot.js`)

$10$ lines at $120\ \text{ms}$ each, then a fade, for $\approx 2.25\ \text{s}$ total. It includes the step `Bribing the pigeon ... [ OK ]`, which is load-bearing.

---

## 5. Architecture

```
nychthemeron/
├── index.html                 ── mounting point for the chrono-core
├── css/
│   ├── base.css               ── design tokens, shell, panels, buttons
│   ├── fx.css                 ── grid, scanlines, rain canvas, boot overlay, glitch
│   ├── input.css              ── input-vector selection grid
│   ├── compute.css            ── progress, status, reactor core, telemetry, log
│   └── result.css             ── output readout + answer glitch
└── js/
    ├── core/
    │   ├── config.js          ── frozen constants: DAYS, STATUSES, OPS, TIMING
    │   ├── utils.js           ── $, hex, pad, pick, rand, and The Algorithm™
    │   └── scheduler.js       ── tracked timeouts / intervals / rAF loops
    ├── fx/
    │   ├── rain.js            ── hexadecimal precipitation field
    │   ├── boot.js            ── BIOS sequence
    │   ├── typewriter.js      ── per-character status rendering
    │   └── decode.js          ── scramble → resolve reveal
    ├── engine/
    │   ├── telemetry.js       ── metrics, core flicker, kernel log
    │   └── predictor.js       ── pipeline orchestration
    ├── ui/
    │   ├── selector.js        ── input vector state
    │   └── controls.js        ── views, keyboard, clock, session ID
    └── main.js                ── ignition
```

**Ratio of code that computes the answer to code that pretends to:**

$$
\rho = \frac{1\ \text{line}}{\text{everything else}} \approx 0
$$

### 5.1 Data Flow

```
 [ Operator ] ──1–7 / ←→ / click──▶ Selector ──Enter──▶ Controls.execute()
                                                            │
                                                            ▼
                                        Predictor.run(day) ─┬─▶ Typewriter (12 stages)
                                                            ├─▶ Telemetry  (metrics · log · core)
                                                            ├─▶ P(t) progress loop
                                                            └─▶ t = 33.4 s ─▶ S(x) ─▶ Decode ─▶ 🖥️
```

Note that $S(x)$ is evaluated at the **end** of the pipeline, purely out of respect for the process.

---

## 6. Installation & Deployment

### 6.1 Requirements

- A browser manufactured after the invention of `requestAnimationFrame`
- Patience $\geq 33.4\ \text{s}$
- Optional: internet access, for the JetBrains Mono font. Without it the engine falls back to your system monospace font, with no loss of predictive accuracy.

### 6.2 Launch

```bash
# unzip, then:
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

No build step. No server. No `node_modules`. Plain `<script>` tags under a single global namespace (`window.NYX`), so it runs straight from `file://`.

### 6.3 Operator Controls

| Input | Action |
|---|---|
| `1`–`7` | Select input vector $x \in \mathcal{D}$ |
| `←` / `→` | Apply $S^{-1}$ / $S$ to the *selection* (yes, the selector also computes tomorrow; we don't talk about it) |
| `Enter` | Execute prediction / run again |
| Click | Also works, for the non-technical |

---

## 7. Configuration (`js/core/config.js`)

| Key | Default | Effect |
|---|---|---|
| `TIMING.STEP_MS` | `2600` | Time per stage, $\Delta$ |
| `TIMING.TYPE_MS` | `32` | Typing speed, $\tau$ |
| `TIMING.HOLD_MS` | `2200` | Suspense hold at 99.9%, $H$ |
| `TIMING.LOG_MS` | `110` | Kernel log emission period |
| `TIMING.METRICS_MS` | `120` | Telemetry refresh period |
| `TIMING.CYCLER_MS` | `90` | Reactor core flicker period |
| `TIMING.DECODE_FRAMES` | `40` | Reveal frames, $F$ |
| `STATUSES` | 12 entries | Pipeline stages ($n$ auto-scales $T_{\text{total}}$) |
| `OPS` | 16 entries | Kernel operations shown in the log |

To make predictions faster, lower `STEP_MS`. To make them more *credible*, raise it.

---

## 8. Known Limitations

1. **Prediction horizon is fixed at $+1$.** Multi-day forecasting ($S^k$) is left as an exercise to the reader, who may simply press Enter $k$ times.
2. **No timezone awareness.** NYCHTHEMERON operates in a timezone-invariant abstract weekday space, which is mathematically elegant and practically indistinguishable from "it doesn't check the date".
3. **The pigeon is not real.** We regret to inform you.
4. **Telemetry is decorative.** No qubits were entangled in the making of this software.

---

## 9. FAQ

**Q: Is the answer ever wrong?**
A: No. See Theorem 1. The confidence readout is hardcoded to `100.0000%` because computing it would have been insulting.

**Q: Why does it take 33 seconds?**
A: Trust is earned.

**Q: Can I see the actual algorithm?**
A: `js/core/utils.js`, line 15. Viewer discretion is advised.

**Q: What does "nychthemeron" mean?**
A: One full night-and-day cycle. Precisely the distance between your input and our output.

---

<div align="center">

`SESSION TERMINATED` · `NYX // TEMPORAL DYNAMICS DIV.` · `S⁷ = id`

</div>
