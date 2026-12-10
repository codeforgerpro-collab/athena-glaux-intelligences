/* SFE-SIM engine: the simulation framework of CAIL Monograph 2026-06, "The Subjective Forecast Envelope" (D. Thomakos, Dec 2026),
   chapter 15 ("A Simulation Framework") and appendix B (interval loss bounds). Simulator: ATHENA Glaux Intelligence.
   Everything runs in the reader's browser. Seeded (mulberry32 + Box-Muller) so every run can be reproduced exactly,
   also by the Python script the page offers (same generator, same order of draws). */
(function (root) {
  "use strict";

  var DEFAULTS = {
    N: 200,        // questions per replication
    R: 200,        // Monte Carlo replications
    seed: 2026,
    pi: 0.35,      // base rate: centre of the event probabilities q_j (and the reference forecast, fixed in advance)
    spread: 1.2,   // spread of logit(q_j): how much questions differ (room for discrimination)
    b: 0,          // forecaster bias b_i on the logit scale (+ leans Yes)
    sigma: 0.3,    // idiosyncratic noise sd on the logit scale
    c: 1,          // overconfidence: p(c) = logistic(c * logit p); c > 1 more extreme, c < 1 timid
    w: 0.10,       // interval half-width
    s: 0,          // strategic widening on hard questions (q near one half)
    tau: 0,        // selective participation: answer only when |p - 0.5| >= tau
    phi: 0,        // performative effect of the announcement on the logit of q (+ self-fulfilling, - self-defeating)
    rho: 0.6,      // information arriving before resolution (0 none, 1 the outcome becomes clear)
    K: 10,         // revision steps
    floor: 0.01    // log-score floor and ceiling: p clipped to [floor, 1 - floor] (disclosed, as the monograph asks)
  };
  var LIMITS = {
    N: [20, 1000, 10], R: [20, 1000, 10], seed: [1, 999999, 1], pi: [0.05, 0.95, 0.01], spread: [0, 3, 0.1], b: [-2, 2, 0.05],
    sigma: [0, 2, 0.05], c: [0.3, 3, 0.05], w: [0, 0.5, 0.01], s: [0, 0.5, 0.01], tau: [0, 0.45, 0.01], phi: [-2, 2, 0.05],
    rho: [0, 1, 0.05], K: [2, 30, 1], floor: [0.001, 0.1, 0.001]
  };

  function params(over) {
    var p = {}, k;
    for (k in DEFAULTS) p[k] = DEFAULTS[k];
    if (over) for (k in over) if (k in DEFAULTS && isFinite(+over[k])) {
      var L = LIMITS[k], v = +over[k];
      v = Math.min(L[1], Math.max(L[0], v));
      p[k] = (k === "N" || k === "R" || k === "K" || k === "seed") ? Math.round(v) : v;
    }
    return p;
  }

  function rng(seed) {                                  // mulberry32
    var a = seed >>> 0;
    function u() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function normal() {                                 // Box-Muller, one value per call (two uniforms)
      var u1 = u(), u2 = u();
      if (u1 < 1e-300) u1 = 1e-300;
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    }
    return { u: u, normal: normal };
  }

  function logistic(x) { return 1 / (1 + Math.exp(-x)); }
  function logit(p) { return Math.log(p / (1 - p)); }
  function clip(p, f) { return Math.min(1 - f, Math.max(f, p)); }

  // calibration intercept and slope: logistic regression of Y on logit(p) by Newton-Raphson (two parameters)
  function calib(ps, ys) {
    var n = ps.length, a = 0, bb = 1, it, i;
    if (n < 10) return [NaN, NaN];
    var xs = ps.map(function (p) { return logit(clip(p, 1e-6)); });
    for (it = 0; it < 50; it++) {
      var g0 = 0, g1 = 0, h00 = 0, h01 = 0, h11 = 0;
      for (i = 0; i < n; i++) {
        var m = logistic(a + bb * xs[i]), r = ys[i] - m, v = m * (1 - m);
        g0 += r; g1 += r * xs[i]; h00 += v; h01 += v * xs[i]; h11 += v * xs[i] * xs[i];
      }
      var det = h00 * h11 - h01 * h01;
      if (!(det > 1e-12)) return [NaN, NaN];
      var da = (h11 * g0 - h01 * g1) / det, db = (h00 * g1 - h01 * g0) / det;
      a += da; bb += db;
      if (!isFinite(a) || !isFinite(bb) || Math.abs(a) > 50 || Math.abs(bb) > 50) return [NaN, NaN];
      if (Math.abs(da) + Math.abs(db) < 1e-10) break;
    }
    return [a, bb];
  }

  // discrimination: area under the ROC curve (Mann-Whitney, ties shared)
  function auc(ps, ys) {
    var idx = ps.map(function (p, i) { return i; }).sort(function (i, j) { return ps[i] - ps[j]; });
    var n1 = 0, n0 = 0, rs = 0, k = 0, n = ps.length;
    while (k < n) {
      var j = k;
      while (j + 1 < n && ps[idx[j + 1]] === ps[idx[k]]) j++;
      var rank = (k + j) / 2 + 1;
      for (var t = k; t <= j; t++) if (ys[idx[t]] === 1) rs += rank;
      k = j + 1;
    }
    for (var i = 0; i < n; i++) if (ys[i] === 1) n1++; else n0++;
    if (!n1 || !n0) return NaN;
    return (rs - n1 * (n1 + 1) / 2) / (n1 * n0);
  }

  var BINS = 10;

  // one replication: draws in a fixed order per question (z, e, u), so the Python script reproduces it exactly
  function replicate(p, g) {
    var mu = logit(p.pi), rows = [];
    for (var j = 0; j < p.N; j++) {
      var z = g.normal(), e = g.normal(), u = g.u();
      var q = logistic(mu + p.spread * z);
      var lat = logit(q) + p.b + p.sigma * e;           // logit(q_j) + b_i + eps_ij
      var f = logistic(p.c * lat);                      // overconfidence transform
      var A = f > 0.5 ? 1 : 0;                          // categorical position from the same belief
      var qq = p.phi ? logistic(logit(q) + p.phi * (2 * A - 1)) : q;   // performative announcement
      var Y = u < qq ? 1 : 0;
      var hard = 1 - Math.abs(2 * q - 1);
      var wj = p.w + p.s * hard;                         // strategic widening on hard questions
      rows.push({ q: q, f: f, A: A, Y: Y, lat: lat, lo: Math.max(0, f - wj), hi: Math.min(1, f + wj),
                  ans: Math.abs(f - 0.5) >= p.tau });
    }
    return rows;
  }

  function metrics(rows, p) {
    var R = rows.filter(function (r) { return r.ans; }), n = R.length, out = { n: n, coverage: n / rows.length };
    if (!n) return out;
    var ps = R.map(function (r) { return r.f; }), ys = R.map(function (r) { return r.Y; });
    var bs = 0, bsRef = 0, ls = 0, da = 0, tp = 0, fp = 0, tn = 0, fn = 0, wsum = 0, bmin = 0, bmax = 0, bmid = 0, yrate = 0;
    var bsAll = 0;
    rows.forEach(function (r) { bsAll += (r.f - r.Y) * (r.f - r.Y); });
    R.forEach(function (r) {
      var y = r.Y, f = r.f, fc = clip(f, p.floor);
      bs += (f - y) * (f - y);
      bsRef += (p.pi - y) * (p.pi - y);
      ls += -(y * Math.log(fc) + (1 - y) * Math.log(1 - fc));
      da += r.A === y ? 1 : 0;
      if (r.A === 1 && y === 1) tp++; else if (r.A === 1) fp++; else if (y === 0) tn++; else fn++;
      wsum += r.hi - r.lo;
      if (y === 1) { bmin += (1 - r.hi) * (1 - r.hi); bmax += (1 - r.lo) * (1 - r.lo); }
      else { bmin += r.lo * r.lo; bmax += r.hi * r.hi; }
      var m = (r.lo + r.hi) / 2; bmid += (m - y) * (m - y);
      yrate += y;
    });
    out.brier = bs / n; out.brierRef = bsRef / n; out.bss = 1 - out.brier / out.brierRef; out.ratio = out.brierRef / out.brier;
    out.brierAll = bsAll / rows.length;
    out.logs = ls / n; out.da = da / n; out.yrate = yrate / n;
    out.sens = (tp + fn) ? tp / (tp + fn) : NaN; out.spec = (tn + fp) ? tn / (tn + fp) : NaN;
    out.bacc = (isFinite(out.sens) && isFinite(out.spec)) ? (out.sens + out.spec) / 2 : NaN;
    out.width = wsum / n; out.bsMin = bmin / n; out.bsMax = bmax / n; out.bsMid = bmid / n;
    var cs = calib(ps, ys); out.calA = cs[0]; out.calB = cs[1];
    out.auc = auc(ps, ys);
    out.coin = 0.25;
    // reliability (equal-width bins, as the monograph warns: results depend on binning and sample size)
    out.rel = []; for (var k = 0; k < BINS; k++) out.rel.push([0, 0, 0]);
    R.forEach(function (r) { var k = Math.min(BINS - 1, Math.floor(r.f * BINS)); out.rel[k][0]++; out.rel[k][1] += r.f; out.rel[k][2] += r.Y; });
    // forecast path: a static forecaster keeps the day-one call; a revising one moves towards the evidence as it arrives
    var K = p.K, path = [];
    for (var t = 0; t <= K; t++) path.push(0);
    var tavg = 0, fin = 0;
    R.forEach(function (r) {
      var sum = 0;
      for (var t = 0; t <= K; t++) {
        var lam = p.rho * t / K;
        var pt = logistic((1 - lam) * p.c * r.lat + lam * 3 * (2 * r.Y - 1));
        var l = (pt - r.Y) * (pt - r.Y);
        path[t] += l; sum += l;
        if (t === K) fin += l;
      }
      tavg += sum / (K + 1);
    });
    out.path = path.map(function (x) { return x / n; });
    out.trajAvg = tavg / n; out.trajFinal = fin / n; out.snapshot = out.brier;
    return out;
  }

  function sweep(rows, p) {        // the interval pathology: best- and worst-case Brier as the half-width grows (no strategic term)
    var R = rows.filter(function (r) { return r.ans; }), out = [];
    for (var i = 0; i <= 10; i++) {
      var w = i * 0.05, mn = 0, mx = 0;
      R.forEach(function (r) {
        var lo = Math.max(0, r.f - w), hi = Math.min(1, r.f + w);
        if (r.Y === 1) { mn += (1 - hi) * (1 - hi); mx += (1 - lo) * (1 - lo); } else { mn += lo * lo; mx += hi * hi; }
      });
      out.push({ w: w, min: R.length ? mn / R.length : NaN, max: R.length ? mx / R.length : NaN });
    }
    return out;
  }

  var KEYS = ["n", "coverage", "yrate", "brier", "brierRef", "bss", "ratio", "brierAll", "logs", "da", "sens", "spec", "bacc", "auc",
              "calA", "calB", "width", "bsMin", "bsMax", "bsMid", "snapshot", "trajAvg", "trajFinal"];

  function quantile(sorted, q) {
    if (!sorted.length) return NaN;
    var h = (sorted.length - 1) * q, lo = Math.floor(h), hi = Math.ceil(h);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (h - lo);
  }

  function run(over) {
    var p = params(over), t0 = Date.now(), reps = [], rel = [], path = [], sw = null, k, r;
    for (k = 0; k < BINS; k++) rel.push([0, 0, 0]);
    for (r = 0; r < p.R; r++) {
      var g = rng(p.seed + r);                          // replication r uses seed + r
      var rows = replicate(p, g), m = metrics(rows, p);
      reps.push(m);
      if (m.rel) for (k = 0; k < BINS; k++) { rel[k][0] += m.rel[k][0]; rel[k][1] += m.rel[k][1]; rel[k][2] += m.rel[k][2]; }
      if (m.path) m.path.forEach(function (x, t) { path[t] = (path[t] || 0) + x; });
      if (r === 0) sw = sweep(rows, p);
    }
    var ok = reps.filter(function (m) { return m.n > 0; });
    var sum = {};
    KEYS.forEach(function (key) {
      var v = ok.map(function (m) { return m[key]; }).filter(function (x) { return isFinite(x); }).sort(function (a, b) { return a - b; });
      var mean = v.length ? v.reduce(function (a, b) { return a + b; }, 0) / v.length : NaN;
      sum[key] = { mean: mean, p10: quantile(v, 0.1), p90: quantile(v, 0.9), n: v.length };
    });
    return { params: p, summary: sum, reps: reps, reliability: rel.map(function (b) { return { n: b[0], meanP: b[0] ? b[1] / b[0] : NaN, freq: b[0] ? b[2] / b[0] : NaN }; }),
             path: path.map(function (x) { return x / Math.max(1, ok.length); }), sweep: sw, ms: Date.now() - t0, valid: ok.length };
  }

  root.SFE_ENGINE = { DEFAULTS: DEFAULTS, LIMITS: LIMITS, KEYS: KEYS, params: params, run: run, rng: rng, calib: calib, auc: auc, logistic: logistic, logit: logit };
  if (typeof module !== "undefined" && module.exports) module.exports = root.SFE_ENGINE;
})(typeof window !== "undefined" ? window : this);
