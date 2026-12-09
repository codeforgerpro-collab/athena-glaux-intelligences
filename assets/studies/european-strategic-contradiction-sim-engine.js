/* The European Strategic Contradiction - a finite-horizon stochastic dynamic game.
   JavaScript port of the model in CAIL Working Paper 2026-12 (D. Thomakos), line for line from the author's Python:
   same state grid (3^7 = 2,187 states), transitions, payoffs, damped logit-response equilibrium at every state,
   backward induction and Monte Carlo paths. Parameters are illustrative, not empirical estimates; a research
   simulation, not a forecast. The Monte Carlo uses its own seeded generator, so single paths differ from numpy's;
   the dynamic-programming solution is identical. */
(function (root) {
  "use strict";

  var DEFAULTS = {
    horizon: 20, discount: 0.96, equilibrium_iterations: 40, equilibrium_tolerance: 1e-7, damping: 0.35, logit_temperature: 0.12,
    capability_persistence: 0.985, consent_persistence: 0.92, history_persistence: 0.96, lockin_persistence: 0.97,
    confrontation_persistence: 0.82,
    investment_effect: 0.045, defensive_effect: 0.025, escalation_effect: 0.035, capability_wear: 0.025,
    consent_diplomacy_effect: 0.025, consent_defence_effect: 0.008, consent_escalation_cost: 0.035, consent_burden_cost: 0.035,
    consent_security_effect: 0.012,
    history_confrontation_effect: 0.045, history_rhetoric_effect: 0.025,
    lockin_commitment_effect: 0.045, lockin_restraint_effect: 0.025,
    confrontation_escalation_effect: 0.095, confrontation_defence_effect: 0.018, confrontation_diplomacy_effect: 0.055,
    confrontation_history_effect: 0.035, confrontation_lockin_effect: 0.025,
    E_security_weight: 1.0, E_relative_power_weight: 0.30, E_consent_weight: 0.40, E_cost_weight: 0.35, E_escalation_weight: 0.90,
    E_lockin_weight: 0.20,
    R_security_weight: 1.0, R_relative_power_weight: 0.30, R_consent_weight: 0.40, R_cost_weight: 0.35, R_escalation_weight: 0.90,
    R_lockin_weight: 0.20,
    capability_shock_sd: 0.012, consent_shock_sd: 0.018, history_shock_sd: 0.012, confrontation_shock_sd: 0.025,
    simulations: 500, seed: 20261209
  };

  // The author's scenario set (section 13 of the code)
  var SCENARIOS = {
    "Baseline": {},
    "Higher historical activation": { history_persistence: 0.99, history_confrontation_effect: 0.075 },
    "Higher institutional lock-in": { lockin_persistence: 0.995, lockin_commitment_effect: 0.075 },
    "Lower European domestic consent": { E_consent_weight: 0.65, consent_escalation_cost: 0.055 },
    "Higher escalation costs": { E_escalation_weight: 1.30, R_escalation_weight: 1.30 },
    "Greater value of restraint": { confrontation_diplomacy_effect: 0.085, lockin_restraint_effect: 0.045 }
  };

  var INITIAL = [0.65, 0.70, 0.65, 0.65, 0.50, 0.50, 0.40];
  var STATE_NAMES = ["cE", "cR", "dE", "dR", "h", "ell", "q"];
  var ACTION_NAMES = ["Restraint / diplomacy", "Defensive adjustment", "Coercive pressure / escalation"];
  var GRID = [0.0, 0.5, 1.0], D = 7, NA = 3, NS = 2187;
  var ACTION_COST = [0.0, 0.035, 0.085];

  // itertools.product(GRID, repeat=7): the last variable changes fastest
  var STATE_GRID = new Float64Array(NS * D);
  for (var s = 0; s < NS; s++) {
    var r = s;
    for (var k = D - 1; k >= 0; k--) { STATE_GRID[s * D + k] = GRID[r % 3]; r = Math.floor(r / 3); }
  }

  function params(over) {
    var p = {}, k;
    for (k in DEFAULTS) p[k] = DEFAULTS[k];
    if (over) for (k in over) if (Object.prototype.hasOwnProperty.call(DEFAULTS, k)) p[k] = Number(over[k]);
    p.horizon = Math.max(1, Math.round(p.horizon));
    p.equilibrium_iterations = Math.max(1, Math.round(p.equilibrium_iterations));
    p.simulations = Math.max(1, Math.round(p.simulations));
    p.seed = Math.round(p.seed) >>> 0;
    return p;
  }

  // np.argmin of the squared distance to every grid state. Each variable is independent, so the nearest grid point is
  // found per variable; on an exact tie argmin keeps the first (lower) grid point, as numpy does.
  function nearestIndex(x) {
    var idx = 0;
    for (var k = 0; k < D; k++) {
      var v = x[k], best = 0, bd = Infinity;
      for (var g = 0; g < 3; g++) { var d = (v - GRID[g]) * (v - GRID[g]); if (d < bd) { bd = d; best = g; } }
      idx = idx * 3 + best;
    }
    return idx;
  }

  function clip01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

  // 3. state transition (conditional expectation; shocks are added in the Monte Carlo)
  function transition(st, aE, aR, p, out) {
    var cE = st[0], cR = st[1], dE = st[2], dR = st[3], h = st[4], ell = st[5], q = st[6];
    var eE = aE / 2.0, eR = aR / 2.0;
    var E1 = aE === 1 ? 1 : 0, E2 = aE === 2 ? 1 : 0, E0 = aE === 0 ? 1 : 0;
    var R1 = aR === 1 ? 1 : 0, R2 = aR === 2 ? 1 : 0, R0 = aR === 0 ? 1 : 0;
    var cE_n = p.capability_persistence * cE + p.investment_effect * E1 + p.escalation_effect * E2 - p.capability_wear * q;
    var cR_n = p.capability_persistence * cR + p.investment_effect * R1 + p.escalation_effect * R2 - p.capability_wear * q;
    var burdenE = 0.35 * q + 0.35 * eE + 0.15 * eR;
    var burdenR = 0.35 * q + 0.35 * eR + 0.15 * eE;
    var dE_n = p.consent_persistence * dE + p.consent_diplomacy_effect * E0 + p.consent_defence_effect * E1
      - p.consent_escalation_cost * E2 - p.consent_burden_cost * burdenE + p.consent_security_effect * (1.0 - q);
    var dR_n = p.consent_persistence * dR + p.consent_diplomacy_effect * R0 + p.consent_defence_effect * R1
      - p.consent_escalation_cost * R2 - p.consent_burden_cost * burdenR + p.consent_security_effect * (1.0 - q);
    var h_n = p.history_persistence * h + (p.history_confrontation_effect * q + p.history_rhetoric_effect * (eE + eR));
    var commitment = 0.5 * (eE + eR), restraint = 0.5 * (E0 + R0);
    var ell_n = p.lockin_persistence * ell + p.lockin_commitment_effect * commitment - p.lockin_restraint_effect * restraint;
    var esc = 0.5 * (E2 + R2), def = 0.5 * (E1 + R1), dip = 0.5 * (E0 + R0);
    var q_n = p.confrontation_persistence * q + p.confrontation_escalation_effect * esc + p.confrontation_defence_effect * def
      - p.confrontation_diplomacy_effect * dip + p.confrontation_history_effect * h + p.confrontation_lockin_effect * ell;
    out[0] = clip01(cE_n); out[1] = clip01(cR_n); out[2] = clip01(dE_n); out[3] = clip01(dR_n);
    out[4] = clip01(h_n); out[5] = clip01(ell_n); out[6] = clip01(q_n);
    return out;
  }

  // 4. one-period payoffs
  function payoffE(st, aE, aR, p) {
    var q = st[6];
    return p.E_security_weight * (1.0 - q) + p.E_relative_power_weight * (st[0] - st[1]) + p.E_consent_weight * st[2]
      - p.E_cost_weight * (ACTION_COST[aE] + 0.30 * q) - p.E_escalation_weight * q * q - p.E_lockin_weight * st[5];
  }
  function payoffR(st, aE, aR, p) {
    var q = st[6];
    return p.R_security_weight * (1.0 - q) + p.R_relative_power_weight * (st[1] - st[0]) + p.R_consent_weight * st[3]
      - p.R_cost_weight * (ACTION_COST[aR] + 0.30 * q) - p.R_escalation_weight * q * q - p.R_lockin_weight * st[5];
  }

  // 5. transitions and payoffs for every state and action pair
  function precompute(p) {
    var next = new Int32Array(NS * 9), rE = new Float64Array(NS * 9), rR = new Float64Array(NS * 9);
    var st = new Float64Array(D), ns = new Float64Array(D);
    for (var s = 0; s < NS; s++) {
      for (var k = 0; k < D; k++) st[k] = STATE_GRID[s * D + k];
      for (var aE = 0; aE < 3; aE++) for (var aR = 0; aR < 3; aR++) {
        var j = s * 9 + aE * 3 + aR;
        next[j] = nearestIndex(transition(st, aE, aR, p, ns));
        rE[j] = payoffE(st, aE, aR, p); rR[j] = payoffR(st, aE, aR, p);
      }
    }
    return { next: next, rE: rE, rR: rR };
  }

  function softmax3(v0, v1, v2, temp, out, o) {
    var t = Math.max(temp, 1e-8), a = v0 / t, b = v1 / t, c = v2 / t, m = Math.max(a, b, c);
    a = Math.exp(a - m); b = Math.exp(b - m); c = Math.exp(c - m);
    var z = a + b + c;
    out[o] = a / z; out[o + 1] = b / z; out[o + 2] = c / z;
  }

  // 6. damped logit-response (quantal-response) equilibrium at every state
  function solveLogit(QE, QR, p) {
    var piE = new Float64Array(NS * 3).fill(1 / 3), piR = new Float64Array(NS * 3).fill(1 / 3);
    var oldE = new Float64Array(NS * 3), oldR = new Float64Array(NS * 3), bE = new Float64Array(3), bR = new Float64Array(3);
    var it, diff = 0;
    for (it = 0; it < p.equilibrium_iterations; it++) {
      oldE.set(piE); oldR.set(piR);
      for (var s = 0; s < NS; s++) {
        var q = s * 9, o = s * 3;
        var eE = [0, 0, 0], eR = [0, 0, 0];
        for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) {
          eE[a] += QE[q + a * 3 + b] * piR[o + b];
          eR[b] += QR[q + a * 3 + b] * piE[o + a];
        }
        softmax3(eE[0], eE[1], eE[2], p.logit_temperature, bE, 0);
        softmax3(eR[0], eR[1], eR[2], p.logit_temperature, bR, 0);
        for (var c = 0; c < 3; c++) {
          piE[o + c] = p.damping * bE[c] + (1.0 - p.damping) * oldE[o + c];
          piR[o + c] = p.damping * bR[c] + (1.0 - p.damping) * oldR[o + c];
        }
      }
      diff = 0;
      for (var i = 0; i < NS * 3; i++) {
        var d1 = Math.abs(piE[i] - oldE[i]), d2 = Math.abs(piR[i] - oldR[i]);
        if (d1 > diff) diff = d1;
        if (d2 > diff) diff = d2;
      }
      if (diff < p.equilibrium_tolerance) break;
    }
    return { piE: piE, piR: piR, iterations: Math.min(it + 1, p.equilibrium_iterations), residual: diff };
  }

  // 7. finite-horizon dynamic programming (backward induction)
  function solve(p) {
    var pre = precompute(p), T = p.horizon;
    var VE = new Float64Array(NS), VR = new Float64Array(NS);       // V at t+1 (terminal value 0)
    var polE = new Array(T), polR = new Array(T), diag = [], V0E = null, V0R = null;
    var QE = new Float64Array(NS * 9), QR = new Float64Array(NS * 9);
    for (var t = T - 1; t >= 0; t--) {
      for (var j = 0; j < NS * 9; j++) {
        QE[j] = pre.rE[j] + p.discount * VE[pre.next[j]];
        QR[j] = pre.rR[j] + p.discount * VR[pre.next[j]];
      }
      var eq = solveLogit(QE, QR, p);
      polE[t] = eq.piE; polR[t] = eq.piR;
      var nVE = new Float64Array(NS), nVR = new Float64Array(NS);
      for (var s = 0; s < NS; s++) {
        var se = 0, sr = 0;
        for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) {
          var w = eq.piE[s * 3 + a] * eq.piR[s * 3 + b];
          se += w * QE[s * 9 + a * 3 + b]; sr += w * QR[s * 9 + a * 3 + b];
        }
        nVE[s] = se; nVR[s] = sr;
      }
      VE = nVE; VR = nVR;
      diag.push({ period: t, iterations: eq.iterations, residual: eq.residual });
    }
    return { policyE: polE, policyR: polR, VE0: VE, VR0: VR, diagnostics: diag, next: pre.next, rE: pre.rE, rR: pre.rR };
  }

  // seeded generator (mulberry32) and standard normal (Box-Muller)
  function rng(seed) {
    var a = seed >>> 0, spare = null;
    function u() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function normal(sd) {
      if (spare !== null) { var z = spare; spare = null; return z * sd; }
      var u1 = 0, u2 = 0;
      while (u1 <= 1e-300) u1 = u();
      u2 = u();
      var rr = Math.sqrt(-2 * Math.log(u1)), th = 2 * Math.PI * u2;
      spare = rr * Math.sin(th);
      return rr * Math.cos(th) * sd;
    }
    return { u: u, normal: normal };
  }

  function draw(pr, o, g) {
    var x = g.u();
    if (x < pr[o]) return 0;
    if (x < pr[o] + pr[o + 1]) return 1;
    return 2;
  }

  // 8-9. Monte Carlo paths: actions drawn from the equilibrium policy at the nearest grid state, then a stochastic transition
  function simulate(sol, p, init) {
    var g = rng(p.seed), T = p.horizon, S = p.simulations;
    var st0 = (init || INITIAL).map(Number);
    if (st0.length !== D) throw new Error("Initial state must contain seven values.");
    var states = new Float64Array(S * T * D), aEs = new Uint8Array(S * T), aRs = new Uint8Array(S * T);
    var payE = new Float64Array(S * T), payR = new Float64Array(S * T);
    var st = new Float64Array(D), ex = new Float64Array(D);
    var sd = [p.capability_shock_sd, p.capability_shock_sd, p.consent_shock_sd, p.consent_shock_sd, p.history_shock_sd, 0, p.confrontation_shock_sd];
    for (var n = 0; n < S; n++) {
      for (var k = 0; k < D; k++) st[k] = st0[k];
      for (var t = 0; t < T; t++) {
        var s = nearestIndex(st), i = n * T + t;
        var aE = draw(sol.policyE[t], s * 3, g), aR = draw(sol.policyR[t], s * 3, g);
        payE[i] = payoffE(st, aE, aR, p); payR[i] = payoffR(st, aE, aR, p);
        aEs[i] = aE; aRs[i] = aR;
        for (k = 0; k < D; k++) states[i * D + k] = st[k];
        transition(st, aE, aR, p, ex);
        for (k = 0; k < D; k++) st[k] = clip01(ex[k] + (sd[k] ? g.normal(sd[k]) : 0));
      }
    }
    return { S: S, T: T, states: states, aE: aEs, aR: aRs, payE: payE, payR: payR };
  }

  function quantile(sorted, q) {
    var pos = (sorted.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
  }

  // 10. per-period summaries (mean, as the author's code, plus a 10-90% band) and action frequencies
  function summarise(sim) {
    var out = [], S = sim.S, T = sim.T;
    for (var t = 0; t < T; t++) {
      var row = { period: t };
      for (var k = 0; k < D; k++) {
        var v = new Float64Array(S), m = 0;
        for (var n = 0; n < S; n++) { v[n] = sim.states[(n * T + t) * D + k]; m += v[n]; }
        v.sort();
        row[STATE_NAMES[k]] = m / S;
        row[STATE_NAMES[k] + "_p10"] = quantile(v, 0.1); row[STATE_NAMES[k] + "_p90"] = quantile(v, 0.9);
      }
      var pe = 0, pr = 0, fe = [0, 0, 0], fr = [0, 0, 0];
      for (n = 0; n < S; n++) { var i = n * T + t; pe += sim.payE[i]; pr += sim.payR[i]; fe[sim.aE[i]]++; fr[sim.aR[i]]++; }
      row.payoff_E = pe / S; row.payoff_R = pr / S;
      row.actE = fe.map(function (x) { return x / S; }); row.actR = fr.map(function (x) { return x / S; });
      out.push(row);
    }
    return out;
  }

  function actionFrequencies(sim) {
    var N = sim.S * sim.T, fe = [0, 0, 0], fr = [0, 0, 0];
    for (var i = 0; i < N; i++) { fe[sim.aE[i]]++; fr[sim.aR[i]]++; }
    var rows = [];
    for (var a = 0; a < 3; a++) rows.push({ actor: "Europe", action: a, action_name: ACTION_NAMES[a], frequency: fe[a] / N });
    for (a = 0; a < 3; a++) rows.push({ actor: "Russia", action: a, action_name: ACTION_NAMES[a], frequency: fr[a] / N });
    return rows;
  }

  function finalValues(sim, key) {
    var k = STATE_NAMES.indexOf(key), T = sim.T, out = new Float64Array(sim.S);
    for (var n = 0; n < sim.S; n++) out[n] = sim.states[(n * T + T - 1) * D + k];
    return out;
  }

  function run(over, init) {
    var p = params(over), sol = solve(p), sim = simulate(sol, p, init);
    return { params: p, solution: sol, sim: sim, summary: summarise(sim), actions: actionFrequencies(sim) };
  }

  var API = { DEFAULTS: DEFAULTS, SCENARIOS: SCENARIOS, INITIAL: INITIAL, STATE_NAMES: STATE_NAMES, ACTION_NAMES: ACTION_NAMES,
    N_STATES: NS, params: params, nearestIndex: nearestIndex, transition: transition, payoffE: payoffE, payoffR: payoffR,
    precompute: precompute, solve: solve, simulate: simulate, summarise: summarise, actionFrequencies: actionFrequencies,
    finalValues: finalValues, run: run, rng: rng };
  if (typeof module === "object" && module.exports) module.exports = API;
  else root.ESCModel = API;
})(typeof self !== "undefined" ? self : this);
