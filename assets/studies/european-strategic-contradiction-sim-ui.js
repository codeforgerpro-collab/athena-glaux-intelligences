/* The European Strategic Contradiction - interactive simulator (ATHENA Strategic Studies, CAIL Working Paper 2026-12).
   Needs engine.js (window.ESCModel). Everything runs in the reader's browser; nothing is sent anywhere. */
(function () {
  "use strict";
  var M = window.ESCModel, root = document.getElementById("escsim");
  if (!M || !root) return;
  var $ = function (s, el) { return (el || root).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var f3 = function (x) { return (Math.round(x * 1000) / 1000).toFixed(3); };
  var pct = function (x) { return Math.round(x * 100) + "%"; };

  var LABEL = {
    cE: "European military capability", cR: "Russian military capability", dE: "European domestic consent",
    dR: "Russian domestic consent", h: "Activation of historical memory", ell: "Institutional lock-in", q: "Confrontation intensity"
  };
  var SHORT = { cE: "Europe capability", cR: "Russia capability", dE: "Europe consent", dR: "Russia consent", h: "Historical memory", ell: "Lock-in", q: "Confrontation" };
  // The author's parameter groups (section 1 of the code), with the step used by the inputs
  var GROUPS = [
    ["Dynamic programming", [["horizon", "Horizon (periods)", 1], ["discount", "Discount factor", 0.01], ["equilibrium_iterations", "Equilibrium iterations (max)", 1],
      ["equilibrium_tolerance", "Equilibrium tolerance", 1e-8], ["damping", "Damping", 0.01], ["logit_temperature", "Logit temperature", 0.01]]],
    ["State persistence", [["capability_persistence", "Capability", 0.001], ["consent_persistence", "Domestic consent", 0.001],
      ["history_persistence", "Historical memory", 0.001], ["lockin_persistence", "Institutional lock-in", 0.001], ["confrontation_persistence", "Confrontation", 0.001]]],
    ["Capability dynamics", [["investment_effect", "Investment effect (defensive adjustment)", 0.001], ["defensive_effect", "Defensive effect (declared; not used in the transition)", 0.001],
      ["escalation_effect", "Escalation effect", 0.001], ["capability_wear", "Wear from confrontation", 0.001]]],
    ["Domestic consent dynamics", [["consent_diplomacy_effect", "Gain from diplomacy", 0.001], ["consent_defence_effect", "Gain from defence", 0.001],
      ["consent_escalation_cost", "Cost of escalation", 0.001], ["consent_burden_cost", "Cost of the burden", 0.001], ["consent_security_effect", "Gain from security", 0.001]]],
    ["Historical memory", [["history_confrontation_effect", "Activation by confrontation", 0.001], ["history_rhetoric_effect", "Activation by rhetoric", 0.001]]],
    ["Institutional lock-in", [["lockin_commitment_effect", "Commitment effect", 0.001], ["lockin_restraint_effect", "Restraint effect", 0.001]]],
    ["Confrontation dynamics", [["confrontation_escalation_effect", "Escalation", 0.001], ["confrontation_defence_effect", "Defence", 0.001],
      ["confrontation_diplomacy_effect", "Diplomacy (reduces)", 0.001], ["confrontation_history_effect", "Historical memory", 0.001], ["confrontation_lockin_effect", "Lock-in", 0.001]]],
    ["Payoff weights: Europe", [["E_security_weight", "Security", 0.01], ["E_relative_power_weight", "Relative power", 0.01], ["E_consent_weight", "Domestic consent", 0.01],
      ["E_cost_weight", "Economic and social cost", 0.01], ["E_escalation_weight", "Escalation exposure", 0.01], ["E_lockin_weight", "Institutional cost", 0.01]]],
    ["Payoff weights: Russia", [["R_security_weight", "Security", 0.01], ["R_relative_power_weight", "Relative power", 0.01], ["R_consent_weight", "Domestic consent", 0.01],
      ["R_cost_weight", "Economic and social cost", 0.01], ["R_escalation_weight", "Escalation exposure", 0.01], ["R_lockin_weight", "Institutional cost", 0.01]]],
    ["Random shocks (standard deviations)", [["capability_shock_sd", "Capability", 0.001], ["consent_shock_sd", "Domestic consent", 0.001],
      ["history_shock_sd", "Historical memory", 0.001], ["confrontation_shock_sd", "Confrontation", 0.001]]],
    ["Monte Carlo", [["simulations", "Simulated paths", 1], ["seed", "Random seed", 1]]]
  ];
  var LIMITS = { horizon: [1, 60], equilibrium_iterations: [1, 400], simulations: [10, 5000], seed: [0, 4294967295] };

  // ---------------------------------------------------------------- the form
  function buildForm() {
    var sc = $("#es-scn");
    Object.keys(M.SCENARIOS).forEach(function (n) { var o = document.createElement("option"); o.value = n; o.textContent = n; sc.appendChild(o); });
    var st = $("#es-start");
    M.STATE_NAMES.forEach(function (k, i) {
      var id = "es-s-" + k;
      st.insertAdjacentHTML("beforeend", '<div class="es-sl"><label for="' + id + '">' + esc(LABEL[k]) + ' <span class="es-var">' + esc(k) + '</span></label>'
        + '<input type="range" id="' + id + '" min="0" max="1" step="0.01" value="' + M.INITIAL[i] + '" data-s="' + i + '">'
        + '<output for="' + id + '" id="' + id + '-o">' + M.INITIAL[i].toFixed(2) + '</output></div>');
    });
    var pw = $("#es-params");
    GROUPS.forEach(function (g) {
      var rows = g[1].map(function (f) {
        var k = f[0], id = "es-p-" + k, d = M.DEFAULTS[k];
        return '<div class="es-pr"><label for="' + id + '">' + esc(f[1]) + '<span class="es-var">' + esc(k) + '</span></label>'
          + '<input type="number" id="' + id + '" data-p="' + k + '" step="' + f[2] + '" value="' + d + '"'
          + (LIMITS[k] ? ' min="' + LIMITS[k][0] + '" max="' + LIMITS[k][1] + '"' : "") + '>'
          + '<span class="es-def" aria-label="author\'s value">' + d + '</span></div>';
      }).join("");
      pw.insertAdjacentHTML("beforeend", '<details class="es-grp"><summary>' + esc(g[0]) + '<span class="es-chg" hidden></span></summary><div class="es-prs">' + rows + '</div></details>');
    });
    root.addEventListener("input", function (ev) {
      var t = ev.target;
      if (t.dataset.s !== undefined) { $("#" + t.id + "-o").textContent = Number(t.value).toFixed(2); }
      if (t.dataset.p !== undefined || t.dataset.s !== undefined) { mark(); $("#es-scn").value = "custom"; }
    });
  }

  function readParams() {
    var o = {};
    root.querySelectorAll("[data-p]").forEach(function (el) {
      var v = Number(el.value);
      if (el.value === "" || !isFinite(v)) v = M.DEFAULTS[el.dataset.p];
      var L = LIMITS[el.dataset.p];
      if (L) v = Math.min(L[1], Math.max(L[0], v));
      o[el.dataset.p] = v;
    });
    return o;
  }
  function readStart() {
    var s = [];
    root.querySelectorAll("[data-s]").forEach(function (el) { s[Number(el.dataset.s)] = Number(el.value); });
    return s;
  }
  function setParams(over) {
    root.querySelectorAll("[data-p]").forEach(function (el) {
      var k = el.dataset.p;
      el.value = over && over[k] !== undefined ? over[k] : M.DEFAULTS[k];
    });
    mark();
  }
  function setStart(s) {
    root.querySelectorAll("[data-s]").forEach(function (el) {
      var i = Number(el.dataset.s); el.value = s[i]; $("#" + el.id + "-o").textContent = Number(s[i]).toFixed(2);
    });
  }
  function changed() {
    var p = readParams(), out = {};
    Object.keys(p).forEach(function (k) { if (Math.abs(p[k] - M.DEFAULTS[k]) > 1e-12) out[k] = p[k]; });
    return out;
  }
  function mark() {
    var ch = changed();
    root.querySelectorAll(".es-grp").forEach(function (g) {
      var n = 0;
      g.querySelectorAll("[data-p]").forEach(function (el) { var on = el.dataset.p in ch; el.classList.toggle("es-on", on); if (on) n++; });
      var b = g.querySelector(".es-chg"); b.hidden = !n; b.textContent = n + " changed";
    });
  }

  // ---------------------------------------------------------------- shareable address (#p=...&s=...)
  function writeHash() {
    var ch = changed(), s = readStart(), parts = [];
    Object.keys(ch).forEach(function (k) { parts.push(k + ":" + ch[k]); });
    var h = (parts.length ? "p=" + parts.join(",") : "") + (s.join(",") !== M.INITIAL.join(",") ? (parts.length ? "&" : "") + "s=" + s.join(",") : "");
    try { history.replaceState(null, "", h ? "#" + h : location.pathname + location.search); } catch (e) { /* file:// or sandbox */ }
  }
  function readHash() {
    var h = (location.hash || "").replace(/^#/, ""), over = {}, s = null;
    h.split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 0) return;
      var k = kv.slice(0, i), v = decodeURIComponent(kv.slice(i + 1));
      if (k === "p") v.split(",").forEach(function (x) { var j = x.indexOf(":"), n = x.slice(0, j); if (n in M.DEFAULTS && isFinite(Number(x.slice(j + 1)))) over[n] = Number(x.slice(j + 1)); });
      if (k === "s") { var a = v.split(",").map(Number); if (a.length === 7 && a.every(function (x) { return isFinite(x) && x >= 0 && x <= 1; })) s = a; }
    });
    return { over: over, s: s };
  }

  // ---------------------------------------------------------------- charts (plain SVG)
  var W = 300, H = 170, P = { l: 34, r: 8, t: 10, b: 24 };
  function svg(inner, label, w, h) {
    return '<svg viewBox="0 0 ' + (w || W) + ' ' + (h || H) + '" role="img" aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid meet">' + inner + "</svg>";
  }
  function axes(T, y0, y1, ylabel) {
    var g = "", x = function (t) { return P.l + (W - P.l - P.r) * t / Math.max(1, T - 1); }, y = function (v) { return H - P.b - (H - P.t - P.b) * (v - y0) / (y1 - y0); };
    for (var i = 0; i <= 4; i++) {
      var v = y0 + (y1 - y0) * i / 4;
      g += '<line class="es-grid" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>'
        + '<text class="es-tk" x="' + (P.l - 4) + '" y="' + (y(v) + 3) + '" text-anchor="end">' + (Math.round(v * 100) / 100) + "</text>";
    }
    var step = T > 30 ? 10 : (T > 12 ? 5 : 2);
    for (var t = 0; t < T; t += step) g += '<text class="es-tk" x="' + x(t) + '" y="' + (H - 8) + '" text-anchor="middle">' + t + "</text>";
    return { g: g, x: x, y: y };
  }
  function lineChart(summ, keys, cls, y0, y1, title, band) {
    var T = summ.length, a = axes(T, y0, y1), g = a.g;
    keys.forEach(function (k, j) {
      if (band) {
        var up = summ.map(function (r, t) { return a.x(t) + "," + a.y(r[k + "_p90"]); }).join(" ");
        var dn = summ.slice().reverse().map(function (r, i) { return a.x(T - 1 - i) + "," + a.y(r[k + "_p10"]); }).join(" ");
        g += '<polygon class="es-band ' + cls[j] + '" points="' + up + " " + dn + '"/>';
      }
      g += '<polyline class="es-ln ' + cls[j] + '" points="' + summ.map(function (r, t) { return a.x(t) + "," + a.y(r[k]); }).join(" ") + '"/>';
    });
    var last = summ[T - 1];
    var desc = title + ": " + keys.map(function (k) { return SHORT[k] || k; }).join(" and ") + " from " + keys.map(function (k) { return f3(summ[0][k]); }).join("/")
      + " at period 0 to " + keys.map(function (k) { return f3(last[k]); }).join("/") + " at period " + (T - 1) + " (mean of the simulated paths).";
    return svg(g, desc);
  }
  function actionChart(summ, who) {
    var T = summ.length, a = axes(T, 0, 1), g = a.g, bw = Math.max(2, (W - P.l - P.r) / T - 2), key = who === "E" ? "actE" : "actR";
    summ.forEach(function (r, t) {
      var y = 0, cx = P.l + (W - P.l - P.r) * (t + 0.5) / T - bw / 2;
      [0, 1, 2].forEach(function (k) {
        var h = r[key][k];
        g += '<rect class="es-a' + k + '" x="' + cx + '" y="' + a.y(y + h) + '" width="' + bw + '" height="' + Math.max(0, a.y(y) - a.y(y + h)) + '"/>';
        y += h;
      });
    });
    return svg(g, (who === "E" ? "Europe" : "Russia") + ": share of each action by period");
  }
  function histChart(vals) {
    var n = 25, cnt = new Array(n).fill(0);
    for (var i = 0; i < vals.length; i++) cnt[Math.min(n - 1, Math.floor(vals[i] * n))]++;
    var mx = Math.max.apply(null, cnt) || 1, g = "", bw = (W - P.l - P.r) / n;
    var y = function (v) { return H - P.b - (H - P.t - P.b) * v / mx; };
    for (var j = 0; j <= 4; j++) { var v = mx * j / 4; g += '<line class="es-grid" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="es-tk" x="' + (P.l - 4) + '" y="' + (y(v) + 3) + '" text-anchor="end">' + Math.round(v) + "</text>"; }
    for (j = 0; j <= 4; j++) g += '<text class="es-tk" x="' + (P.l + (W - P.l - P.r) * j / 4) + '" y="' + (H - 8) + '" text-anchor="middle">' + (j / 4) + "</text>";
    cnt.forEach(function (c, k) { g += '<rect class="es-hist" x="' + (P.l + k * bw + 0.5) + '" y="' + y(c) + '" width="' + (bw - 1) + '" height="' + (H - P.b - y(c)) + '"/>'; });
    return svg(g, "Distribution of confrontation intensity in the final period across the simulated paths");
  }

  // ---------------------------------------------------------------- run and show
  var last = null;
  function show(res, ms) {
    last = res;
    var S = res.summary, T = S.length, f = S[T - 1], s0 = S[0], d = res.solution.diagnostics;
    var maxRes = Math.max.apply(null, d.map(function (x) { return x.residual; })), conv = maxRes < res.params.equilibrium_tolerance;
    var maxIt = Math.max.apply(null, d.map(function (x) { return x.iterations; }));
    $("#es-status").innerHTML = "Solved " + M.N_STATES.toLocaleString("en") + " states × 9 action pairs × " + T + " periods and simulated "
      + res.params.simulations.toLocaleString("en") + " paths in " + (ms / 1000).toFixed(2) + " s. "
      + (conv ? "The equilibrium converged in every period (at most " + maxIt + " iterations; largest residual " + maxRes.toExponential(1) + ")."
        : '<b>The equilibrium did not fully converge in every period</b> (largest residual ' + maxRes.toExponential(1) + " after " + maxIt + " iterations): read these results with care.");
    $("#es-kpi").innerHTML = ["q", "dE", "dR", "h", "ell"].map(function (k) {
      var dlt = f[k] - s0[k];
      return '<div class="es-k"><p class="es-kl">' + esc(LABEL[k]) + '</p><p class="es-kv">' + f3(f[k]) + '</p><p class="es-ks">period ' + (T - 1)
        + ' · 80% of paths ' + f3(f[k + "_p10"]) + "–" + f3(f[k + "_p90"]) + '<br>' + (dlt >= 0 ? "▲ " : "▼ ") + f3(Math.abs(dlt)) + " from period 0</p></div>";
    }).join("");
    var charts = [["q", ["q"], ["es-c1"], "Confrontation intensity"], ["h", ["h"], ["es-c3"], "Historical memory activation"],
      ["ell", ["ell"], ["es-c4"], "Institutional lock-in"], ["c", ["cE", "cR"], ["es-cE", "es-cR"], "Military capability"],
      ["d", ["dE", "dR"], ["es-cE", "es-cR"], "Domestic consent"]];
    $("#es-charts").innerHTML = charts.map(function (c) {
      return '<figure class="es-fig"><figcaption>' + esc(c[3]) + (c[1].length > 1 ? ' <span class="es-leg"><i class="es-cE"></i>Europe <i class="es-cR"></i>Russia</span>' : "")
        + "</figcaption>" + lineChart(S, c[1], c[2], 0, 1, c[3], true) + "</figure>";
    }).join("") + (function () {
      var lo = Math.min.apply(null, S.map(function (r) { return Math.min(r.payoff_E, r.payoff_R); })), hi = Math.max.apply(null, S.map(function (r) { return Math.max(r.payoff_E, r.payoff_R); }));
      var pad = (hi - lo) * 0.1 || 0.1;
      return '<figure class="es-fig"><figcaption>One-period payoff <span class="es-leg"><i class="es-cE"></i>Europe <i class="es-cR"></i>Russia</span></figcaption>'
        + lineChart(S, ["payoff_E", "payoff_R"], ["es-cE", "es-cR"], Math.floor((lo - pad) * 10) / 10, Math.ceil((hi + pad) * 10) / 10, "One-period payoff", false) + "</figure>";
    })();
    var A = res.actions;
    $("#es-acts").innerHTML = '<figure class="es-fig"><figcaption>Europe: actions by period</figcaption>' + actionChart(S, "E") + "</figure>"
      + '<figure class="es-fig"><figcaption>Russia: actions by period</figcaption>' + actionChart(S, "R") + "</figure>"
      + '<figure class="es-fig"><figcaption>Confrontation in the final period</figcaption>' + histChart(M.finalValues(res.sim, "q")) + "</figure>"
      + '<div class="es-tw"><table class="es-t"><caption>Share of all periods and paths</caption><thead><tr><th scope="col">Action</th><th scope="col">Europe</th><th scope="col">Russia</th></tr></thead><tbody>'
      + [0, 1, 2].map(function (k) { return '<tr><th scope="row"><i class="es-sw es-a' + k + '"></i>' + esc(M.ACTION_NAMES[k]) + "</th><td>" + pct(A[k].frequency) + "</td><td>" + pct(A[3 + k].frequency) + "</td></tr>"; }).join("")
      + "</tbody></table></div>";
    $("#es-diag").innerHTML = '<table class="es-t"><thead><tr><th scope="col">Period</th><th scope="col">Iterations</th><th scope="col">Residual</th></tr></thead><tbody>'
      + d.slice().sort(function (a, b) { return a.period - b.period; }).map(function (x) { return "<tr><td>" + x.period + "</td><td>" + x.iterations + "</td><td>" + x.residual.toExponential(2) + "</td></tr>"; }).join("") + "</tbody></table>";
    $("#es-out").hidden = false;
    $("#es-py").textContent = pyCode();
  }

  function busy(on, msg) {
    root.querySelectorAll("button").forEach(function (b) { b.disabled = on; });
    $("#es-busy").textContent = on ? (msg || "Computing…") : "";
  }
  function runNow() {
    busy(true);
    setTimeout(function () {
      try {
        var t0 = performance.now(), res = M.run(readParams(), readStart());
        show(res, performance.now() - t0); writeHash();
      } catch (e) { $("#es-status").textContent = "The model could not run: " + e.message; }
      busy(false);
    }, 30);
  }

  function compare() {
    var names = Object.keys(M.SCENARIOS), out = [], i = 0, start = readStart(), base = { simulations: readParams().simulations, seed: readParams().seed };
    busy(true, "Scenario 1 of " + names.length + "…");
    (function step() {
      if (i >= names.length) { drawCompare(out); busy(false); return; }
      var n = names[i], res = M.run(Object.assign({}, M.SCENARIOS[n], base), start);
      out.push({ name: n, summary: res.summary });
      i++; $("#es-busy").textContent = i < names.length ? "Scenario " + (i + 1) + " of " + names.length + "…" : "Drawing…";
      setTimeout(step, 20);
    })();
  }
  function drawCompare(rows) {
    var T = rows[0].summary.length, W0 = W, H0 = H;
    W = 640; H = 220;                                                    // the comparison chart is wide: its own proportions
    var a = axes(T, 0, 0.6), g = a.g;
    rows.forEach(function (r, j) { g += '<polyline class="es-ln es-s' + j + '" points="' + r.summary.map(function (x, t) { return a.x(t) + "," + a.y(x.q); }).join(" ") + '"/>'; });
    var pic = svg(g, "Confrontation intensity over time for each of the author's six scenarios", W, H);
    W = W0; H = H0;
    $("#es-cmp").innerHTML = '<figure class="es-fig es-wide"><figcaption>Confrontation intensity by scenario (mean of the paths)</figcaption>'
      + pic
      + '<p class="es-leg es-legw">' + rows.map(function (r, j) { return '<span><i class="es-s' + j + '"></i>' + esc(r.name) + "</span>"; }).join("") + "</p></figure>"
      + '<div class="es-tw"><table class="es-t"><caption>Final period, as in the author\'s scenario comparison</caption><thead><tr><th scope="col">Scenario</th>'
      + ["q", "h", "ell", "dE", "dR"].map(function (k) { return '<th scope="col" title="' + esc(LABEL[k]) + '">' + esc(SHORT[k]) + "</th>"; }).join("") + "</tr></thead><tbody>"
      + rows.map(function (r) { var f = r.summary[T - 1]; return '<tr><th scope="row">' + esc(r.name) + "</th>" + ["q", "h", "ell", "dE", "dR"].map(function (k) { return "<td>" + f3(f[k]) + "</td>"; }).join("") + "</tr>"; }).join("")
      + "</tbody></table></div><p class=\"es-note\">Each scenario starts from the starting point set above and changes only the author's parameters for it; the Monte Carlo settings are the ones in the form. In the author's model two scenarios leave every equilibrium strategy unchanged (checked against the author's Python), most likely because the three-point grid is too coarse for their changes to alter any choice: <i>Higher escalation costs</i> therefore gives exactly the baseline paths, and <i>Lower European domestic consent</i> differs only through its direct effect on consent; confrontation, memory and lock-in are the same as the baseline.</p>";
    $("#es-cmpw").hidden = false;
  }

  // ---------------------------------------------------------------- downloads
  function download(name, text, type) {
    var b = new Blob([text], { type: type || "text/csv;charset=utf-8" }), u = URL.createObjectURL(b), a = document.createElement("a");
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 2000);
  }
  function csv(rows, cols) { return cols.join(",") + "\n" + rows.map(function (r) { return cols.map(function (c) { return r[c]; }).join(","); }).join("\n") + "\n"; }
  function pyCode() {
    var ch = changed(), s = readStart(), lines = ["# Reproduce this run with the author's Python code (European_Strategic_Contradiction.py)",
      "from European_Strategic_Contradiction import Parameters, solve_dynamic_game, simulate_paths, summarise_simulations", "import numpy as np", "", "p = Parameters()"];
    Object.keys(ch).forEach(function (k) { lines.push("p." + k + " = " + ch[k]); });
    lines.push("solution = solve_dynamic_game(p)", "results = simulate_paths(solution, p, initial_state=np.array([" + s.join(", ") + "]))",
      "print(summarise_simulations(results).round(3).to_string(index=False))",
      "# The dynamic-programming solution is identical; the random paths use numpy's generator, so averages agree within sampling error.");
    return lines.join("\n");
  }
  function wireDownloads() {
    root.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-dl]"); if (!b || !last) return;
      var k = b.dataset.dl, S = last.summary;
      if (k === "summary") download("esc_summary.csv", csv(S.map(function (r) { var o = Object.assign({}, r); delete o.actE; delete o.actR; return o; }),
        ["period"].concat(M.STATE_NAMES.reduce(function (a, n) { return a.concat([n, n + "_p10", n + "_p90"]); }, []), ["payoff_E", "payoff_R"])));
      if (k === "actions") download("esc_action_frequencies.csv", csv(last.actions, ["actor", "action", "action_name", "frequency"]));
      if (k === "diag") download("esc_equilibrium_diagnostics.csv", csv(last.solution.diagnostics, ["period", "iterations", "residual"]));
      if (k === "paths") {
        var sim = last.sim, out = ["simulation,period,action_E,action_R,payoff_E,payoff_R," + M.STATE_NAMES.join(",")];
        for (var n = 0; n < sim.S; n++) for (var t = 0; t < sim.T; t++) {
          var i = n * sim.T + t, st = [];
          for (var j = 0; j < 7; j++) st.push(sim.states[i * 7 + j]);
          out.push([n, t, sim.aE[i], sim.aR[i], sim.payE[i], sim.payR[i]].concat(st).join(","));
        }
        download("esc_paths.csv", out.join("\n") + "\n");
      }
      if (k === "py") download("esc_reproduce.py", pyCode() + "\n", "text/x-python;charset=utf-8");
    });
  }

  // ---------------------------------------------------------------- start
  buildForm(); wireDownloads();
  $(".es-ctl").addEventListener("submit", function (ev) { ev.preventDefault(); runNow(); });   // Enter in a field runs the model
  var hs = readHash();
  if (Object.keys(hs.over).length) setParams(hs.over);
  if (hs.s) setStart(hs.s);
  $("#es-scn").value = (Object.keys(hs.over).length || hs.s) ? "custom" : "Baseline";
  $("#es-scn").addEventListener("change", function () { if (this.value !== "custom") { setParams(M.SCENARIOS[this.value]); } });
  $("#es-run").addEventListener("click", runNow);
  $("#es-reset").addEventListener("click", function () { setParams({}); setStart(M.INITIAL); $("#es-scn").value = "Baseline"; runNow(); });
  $("#es-compare").addEventListener("click", compare);
  root.classList.add("es-ready");
  runNow();
})();
