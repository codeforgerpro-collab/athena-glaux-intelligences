/* i18n for the simulator - concatenated in front of ui.js at build time (see build_sim.py). */
var ESC_I18N = {
  en: {
    kick: "Interactive simulator · CAIL Working Paper 2026-12", crumb: "Simulator",
    desc: "Run the dynamic game of European–Russian confrontation from CAIL Working Paper 2026-12 in your browser: pick a scenario, change assumptions, read the paths.",
    h1: "The European Strategic Contradiction: the simulator",
    lead: "Explore the dynamic game from Professor Dimitrios Thomakos's working paper. Europe and Russia choose, period after period, between restraint, defensive adjustment and coercive pressure; their choices move capability, domestic consent, historical memory, institutional lock-in and the intensity of confrontation. Pick a scenario, change the assumptions and see where the paths lead.",
    f_states: "states solved at every step", f_acts: "choices for each side, every period", f_priv_b: "Private", f_priv: "runs entirely in your browser; nothing you enter is sent anywhere",
    read: "Read the working paper", how: "How it works", share: "Copy link to this run", copied: "Link copied. Anyone who opens it sees this run.", copyfail: "Copy the address from your browser's address bar.",
    warn_b: "A research simulation, not a forecast.", warn: "In the author's words, the parameters are illustrative, not empirical estimates. The simulator shows what the model implies under the assumptions you set; it does not predict events.",
    st1: "Choose a scenario", st2: "Adjust the assumptions (optional)", st3: "Read the results",
    s1: "Choose a scenario", s1h: "The author's six scenarios. Choosing one runs it at once; you can then change any assumption.",
    s2: "Adjust", start: "Starting point (period 0)", starth: "Where the story begins. Each variable runs from 0 (lowest) to 1 (highest).",
    expert: "Expert settings: the author's parameters", experth: "The author's values are shown on the right; values you change are highlighted and the scenario becomes “Your settings”.",
    run: "Run the model", reset: "Back to the author's baseline", custom: "Your settings", customd: "Your own mix of assumptions.", changed: "changed",
    s3: "Results", loading: "Loading the model…", computing: "Computing…",
    t_sum: "Summary", t_time: "Over time", t_act: "Choices", t_cmp: "Compare scenarios", t_data: "Data and reproduce",
    what: "What this run shows", endsat: "Where the paths end (period {T})",
    k_range: "8 in 10 paths: {a}–{b}", k_from: "{s} from {v} at the start",
    n_q: "Confrontation intensity moves from {a} to {b} by period {T} on average; in 8 of 10 simulated paths it ends between {lo} and {hi}.",
    n_act: "Europe most often chooses {ae} ({pe} of all periods); Russia most often chooses {ar} ({pr}).",
    n_consent: "European domestic consent ends at {e} and Russian consent at {r}.",
    n_mem: "Historical memory ends at {h} and institutional lock-in at {l}.",
    n_base_same: "This is the author's baseline.",
    n_base: "Compared with the author's baseline, confrontation ends {dir} ({d}).", higher: "higher", lower: "lower", same: "at the same level",
    n_conv_ok: "The equilibrium converged in every period.", n_conv_bad: "The equilibrium did not fully converge in every period: read these results with care.",
    status: "Solved {n} states × 9 action pairs × {T} periods and simulated {S} paths in {s} s.",
    conv_ok: "The equilibrium converged in every period (at most {it} iterations; largest residual {r}).",
    conv_bad: "The equilibrium did not fully converge in every period (largest residual {r} after {it} iterations): read these results with care.",
    failed: "The model could not run: ",
    time_h: "The state over time", time_hint: "Lines are the average of the simulated paths; the shaded band holds the middle 80% of them. Move the pointer over a chart to read the values.",
    act_h: "What the actors choose", act_hint: "The share of simulated paths in which each action is chosen, period by period.",
    europe: "Europe", russia: "Russia", period: "Period", paths: "paths", mean: "average",
    c_q: "Confrontation intensity", c_h: "Historical memory activation", c_l: "Institutional lock-in", c_c: "Military capability", c_d: "Domestic consent", c_p: "One-period payoff",
    c_ae: "Europe: actions by period", c_ar: "Russia: actions by period", c_hist: "Confrontation in the final period, across the paths",
    tbl_share: "Share of all periods and paths", tbl_action: "Action",
    cmp_h: "The author's scenarios compared", cmp_hint: "All six scenarios run from your starting point with your simulation settings. It takes a few seconds.", cmp_run: "Run the comparison",
    cmp_fig: "Confrontation intensity by scenario (average of the paths)", cmp_tbl: "Final period, as in the author's scenario comparison", cmp_scn: "Scenario",
    cmp_of: "Scenario {i} of {n}…", drawing: "Drawing…",
    cmp_note: "Each scenario changes only the author's parameters for it. In the author's model two scenarios leave every equilibrium strategy unchanged (checked against the author's Python), most likely because the three-point grid is too coarse for their changes to alter any choice: Higher escalation costs therefore gives exactly the baseline paths, and Lower European domestic consent differs only through its direct effect on consent.",
    data_h: "Download and reproduce", data_hint: "Every number on this page can be downloaded and checked. The Python file reproduces this run with the author's own code.",
    dl_sum: "Summary by period (CSV)", dl_paths: "Every simulated path (CSV)", dl_act: "Action frequencies (CSV)", dl_diag: "Equilibrium diagnostics (CSV)", dl_py: "This run in the author's Python",
    py_h: "The same run in the author's Python code", diag_h: "Equilibrium diagnostics by period", d_period: "Period", d_it: "Iterations", d_res: "Residual",
    nojs: "The simulator runs in your browser and needs JavaScript.",
    A: ["Restraint / diplomacy", "Defensive adjustment", "Coercive pressure / escalation"],
    SCN: {
      "Baseline": ["Baseline", "The author's reference settings."],
      "Higher historical activation": ["Higher historical activation", "Historical memory lasts longer and is stirred more easily by confrontation."],
      "Higher institutional lock-in": ["Higher institutional lock-in", "Commitments, once made, are harder to unwind."],
      "Lower European domestic consent": ["Lower European domestic consent", "European governments weigh public consent more, and escalation erodes it faster."],
      "Higher escalation costs": ["Higher escalation costs", "Escalation weighs more heavily on both sides."],
      "Greater value of restraint": ["Greater value of restraint", "Diplomacy cools confrontation more, and restraint loosens lock-in faster."]
    },
    LABEL: { cE: "European military capability", cR: "Russian military capability", dE: "European domestic consent", dR: "Russian domestic consent",
      h: "Activation of historical memory", ell: "Institutional lock-in", q: "Confrontation intensity" },
    SHORT: { cE: "Europe capability", cR: "Russia capability", dE: "Europe consent", dR: "Russia consent", h: "Historical memory", ell: "Lock-in", q: "Confrontation" },
    G: ["Dynamic programming", "State persistence", "Capability dynamics", "Domestic consent dynamics", "Historical memory", "Institutional lock-in",
      "Confrontation dynamics", "Payoff weights: Europe", "Payoff weights: Russia", "Random shocks (standard deviations)", "Monte Carlo"],
    P: { horizon: "Horizon (periods)", discount: "Discount factor", equilibrium_iterations: "Equilibrium iterations (max)", equilibrium_tolerance: "Equilibrium tolerance",
      damping: "Damping", logit_temperature: "Logit temperature", capability_persistence: "Capability", consent_persistence: "Domestic consent",
      history_persistence: "Historical memory", lockin_persistence: "Institutional lock-in", confrontation_persistence: "Confrontation",
      investment_effect: "Investment effect (defensive adjustment)", defensive_effect: "Defensive effect (declared; not used in the transition)",
      escalation_effect: "Escalation effect", capability_wear: "Wear from confrontation", consent_diplomacy_effect: "Gain from diplomacy",
      consent_defence_effect: "Gain from defence", consent_escalation_cost: "Cost of escalation", consent_burden_cost: "Cost of the burden",
      consent_security_effect: "Gain from security", history_confrontation_effect: "Activation by confrontation", history_rhetoric_effect: "Activation by rhetoric",
      lockin_commitment_effect: "Commitment effect", lockin_restraint_effect: "Restraint effect", confrontation_escalation_effect: "Escalation",
      confrontation_defence_effect: "Defence", confrontation_diplomacy_effect: "Diplomacy (reduces)", confrontation_history_effect: "Historical memory",
      confrontation_lockin_effect: "Lock-in", W_security_weight: "Security", W_relative_power_weight: "Relative power", W_consent_weight: "Domestic consent",
      W_cost_weight: "Economic and social cost", W_escalation_weight: "Escalation exposure", W_lockin_weight: "Institutional cost",
      capability_shock_sd: "Capability", consent_shock_sd: "Domestic consent", history_shock_sd: "Historical memory", confrontation_shock_sd: "Confrontation",
      simulations: "Simulated paths", seed: "Random seed" },
    m_h: "How the simulator works",
    method: '<p><b>The model.</b> The state has seven variables, each normalised to 0–1: military capability of each actor (cE, cR), domestic consent of each (dE, dR), the activation of historical memory (h), institutional lock-in (ell) and confrontation intensity (q). Each variable takes three grid values (0, 0.5, 1), giving 3<sup>7</sup> = 2,187 states. In every period each actor chooses one of three actions: restraint or diplomacy, defensive adjustment, or coercive pressure and escalation.</p>'
      + '<p><b>The solution.</b> Working backwards from the last period, the simulator computes for every state and every pair of actions the one-period payoff plus the discounted value of the state that follows. At every state it then solves an approximate logit-response (quantal-response) equilibrium: each actor plays a logit best response to the other\'s mixed strategy, iterated with damping until the strategies stop changing. This is finite-horizon dynamic programming, exactly as in the author\'s code.</p>'
      + '<p><b>The paths.</b> Starting from the point you set, each simulated path draws both actors\' actions from the equilibrium strategies at the nearest grid state, moves the state by the model\'s transition equations and adds random shocks. The charts summarise all paths.</p>'
      + '<p><b>Faithful to the author\'s code.</b> The simulator is a line-by-line port of the author\'s Python program. Checked against it, the dynamic-programming solution is identical: every next-state index and payoff matches, and values and strategies agree to within 10<sup>−13</sup>, which is floating-point rounding. The random paths use the browser\'s own seeded generator, not numpy\'s, so individual paths differ; across 30 random seeds the averages and action shares agree with the author\'s run within normal sampling error. With the same settings and seed, the simulator always gives the same result.</p>'
      + '<p><b>Limits.</b> The model is a deliberately small implementation of the framework in the paper\'s appendix: it uses capability, consent, historical activation, lock-in and confrontation, with a single historical-memory and a single lock-in variable shared by both actors where the appendix allows one for each, and it leaves economic burden, external conditions and the irreversibility and ambivalence terms for later work. A coarse three-point grid means the equilibrium strategy is read at the nearest grid state. In the author\'s code the parameter <code>defensive_effect</code> is declared but does not enter the transitions, so changing it has no effect. In two of the author\'s scenarios, <i>Higher escalation costs</i> and <i>Lower European domestic consent</i>, the equilibrium strategies are identical to the baseline (checked against the author\'s Python): their changes never move a next state into a different grid cell. The first therefore reproduces the baseline paths exactly; the second differs only through its direct effect on domestic consent. A finer grid would be needed to see how these changes alter the actors\' choices. Results depend entirely on the assumed parameters.</p>'
      + '<p class="es-small">Everything runs in your browser; nothing you enter is sent anywhere. Model and parameters: Dimitrios Thomakos, CAIL Working Paper 2026-12 (December 2026). Simulator: ATHENA Glaux Intelligence.</p>'
  },

  el: {
    kick: "Διαδραστικός προσομοιωτής · CAIL Working Paper 2026-12", crumb: "Προσομοιωτής",
    desc: "Το δυναμικό παίγνιο Ευρώπης–Ρωσίας του CAIL Working Paper 2026-12 στον browser σας: διαλέξτε σενάριο, αλλάξτε τις υποθέσεις, δείτε τις διαδρομές.",
    h1: "Η ευρωπαϊκή στρατηγική αντίφαση: ο προσομοιωτής",
    lead: "Εξερευνήστε το δυναμικό παίγνιο της μελέτης του Καθηγητή Δημητρίου Θωμάκου. Η Ευρώπη και η Ρωσία επιλέγουν, σε κάθε περίοδο, ανάμεσα στην αυτοσυγκράτηση, την αμυντική προσαρμογή και την καταναγκαστική πίεση· οι επιλογές τους μετακινούν τη στρατιωτική ικανότητα, την εσωτερική συναίνεση, την ιστορική μνήμη, τη θεσμική εγκλώβιση και την ένταση της αντιπαράθεσης. Διαλέξτε ένα σενάριο, αλλάξτε τις υποθέσεις και δείτε πού οδηγούν οι διαδρομές.",
    f_states: "καταστάσεις λύνονται σε κάθε βήμα", f_acts: "επιλογές για κάθε πλευρά, σε κάθε περίοδο", f_priv_b: "Ιδιωτικό", f_priv: "τρέχει εξ ολοκλήρου στον browser σας· τίποτα από όσα εισάγετε δεν αποστέλλεται",
    read: "Διαβάστε τη μελέτη", how: "Πώς λειτουργεί", share: "Αντιγραφή συνδέσμου για αυτή την εκτέλεση", copied: "Ο σύνδεσμος αντιγράφηκε. Όποιος τον ανοίξει βλέπει αυτή την εκτέλεση.", copyfail: "Αντιγράψτε τη διεύθυνση από τη γραμμή διευθύνσεων του browser.",
    warn_b: "Ερευνητική προσομοίωση, όχι πρόβλεψη.", warn: "Κατά τον συγγραφέα, οι παράμετροι είναι ενδεικτικές και όχι εμπειρικές εκτιμήσεις. Ο προσομοιωτής δείχνει τι συνεπάγεται το μοντέλο με τις υποθέσεις που ορίζετε· δεν προβλέπει γεγονότα.",
    st1: "Διαλέξτε σενάριο", st2: "Αλλάξτε τις υποθέσεις (προαιρετικά)", st3: "Διαβάστε τα αποτελέσματα",
    s1: "Διαλέξτε σενάριο", s1h: "Τα έξι σενάρια του συγγραφέα. Με την επιλογή, το σενάριο τρέχει αμέσως· μετά μπορείτε να αλλάξετε οποιαδήποτε υπόθεση.",
    s2: "Ρυθμίσεις", start: "Σημείο εκκίνησης (περίοδος 0)", starth: "Από πού ξεκινά η ιστορία. Κάθε μεταβλητή κινείται από 0 (χαμηλότερο) έως 1 (υψηλότερο).",
    expert: "Ρυθμίσεις για ειδικούς: οι παράμετροι του συγγραφέα", experth: "Δεξιά φαίνονται οι τιμές του συγγραφέα· όσες αλλάζετε επισημαίνονται και το σενάριο γίνεται «Οι δικές σας ρυθμίσεις».",
    run: "Τρέξτε το μοντέλο", reset: "Επιστροφή στο σενάριο αναφοράς", custom: "Οι δικές σας ρυθμίσεις", customd: "Ο δικός σας συνδυασμός υποθέσεων.", changed: "αλλαγές",
    s3: "Αποτελέσματα", loading: "Φόρτωση του μοντέλου…", computing: "Υπολογισμός…",
    t_sum: "Σύνοψη", t_time: "Στον χρόνο", t_act: "Επιλογές", t_cmp: "Σύγκριση σεναρίων", t_data: "Δεδομένα και αναπαραγωγή",
    what: "Τι δείχνει αυτή η εκτέλεση", endsat: "Πού καταλήγουν οι διαδρομές (περίοδος {T})",
    k_range: "8 στις 10 διαδρομές: {a}–{b}", k_from: "{s} από {v} στην αρχή",
    n_q: "Η ένταση της αντιπαράθεσης κινείται κατά μέσο όρο από {a} σε {b} έως την περίοδο {T}· σε 8 από τις 10 προσομοιωμένες διαδρομές καταλήγει μεταξύ {lo} και {hi}.",
    n_act: "Η Ευρώπη επιλέγει συχνότερα «{ae}» ({pe} όλων των περιόδων)· η Ρωσία επιλέγει συχνότερα «{ar}» ({pr}).",
    n_consent: "Η ευρωπαϊκή εσωτερική συναίνεση καταλήγει στο {e} και η ρωσική στο {r}.",
    n_mem: "Η ιστορική μνήμη καταλήγει στο {h} και η θεσμική εγκλώβιση στο {l}.",
    n_base_same: "Αυτό είναι το σενάριο αναφοράς του συγγραφέα.",
    n_base: "Σε σύγκριση με το σενάριο αναφοράς του συγγραφέα, η αντιπαράθεση καταλήγει {dir} ({d}).", higher: "υψηλότερα", lower: "χαμηλότερα", same: "στο ίδιο επίπεδο",
    n_conv_ok: "Η ισορροπία συνέκλινε σε κάθε περίοδο.", n_conv_bad: "Η ισορροπία δεν συνέκλινε πλήρως σε κάθε περίοδο: διαβάστε τα αποτελέσματα με προσοχή.",
    status: "Λύθηκαν {n} καταστάσεις × 9 ζεύγη ενεργειών × {T} περίοδοι και προσομοιώθηκαν {S} διαδρομές σε {s} δευτ.",
    conv_ok: "Η ισορροπία συνέκλινε σε κάθε περίοδο (έως {it} επαναλήψεις· μέγιστο υπόλοιπο {r}).",
    conv_bad: "Η ισορροπία δεν συνέκλινε πλήρως σε κάθε περίοδο (μέγιστο υπόλοιπο {r} μετά από {it} επαναλήψεις): διαβάστε τα αποτελέσματα με προσοχή.",
    failed: "Το μοντέλο δεν μπόρεσε να τρέξει: ",
    time_h: "Η κατάσταση στον χρόνο", time_hint: "Οι γραμμές είναι ο μέσος όρος των προσομοιωμένων διαδρομών· η σκιασμένη ζώνη περιέχει το μεσαίο 80% τους. Περάστε τον δείκτη πάνω από ένα διάγραμμα για να δείτε τις τιμές.",
    act_h: "Τι επιλέγουν οι δύο πλευρές", act_hint: "Το ποσοστό των προσομοιωμένων διαδρομών στις οποίες επιλέγεται κάθε ενέργεια, ανά περίοδο.",
    europe: "Ευρώπη", russia: "Ρωσία", period: "Περίοδος", paths: "διαδρομές", mean: "μέσος όρος",
    c_q: "Ένταση αντιπαράθεσης", c_h: "Ενεργοποίηση ιστορικής μνήμης", c_l: "Θεσμική εγκλώβιση", c_c: "Στρατιωτική ικανότητα", c_d: "Εσωτερική συναίνεση", c_p: "Απολαβή περιόδου",
    c_ae: "Ευρώπη: ενέργειες ανά περίοδο", c_ar: "Ρωσία: ενέργειες ανά περίοδο", c_hist: "Η αντιπαράθεση στην τελευταία περίοδο, σε όλες τις διαδρομές",
    tbl_share: "Μερίδιο όλων των περιόδων και διαδρομών", tbl_action: "Ενέργεια",
    cmp_h: "Τα σενάρια του συγγραφέα σε σύγκριση", cmp_hint: "Και τα έξι σενάρια τρέχουν από το δικό σας σημείο εκκίνησης με τις δικές σας ρυθμίσεις προσομοίωσης. Χρειάζονται λίγα δευτερόλεπτα.", cmp_run: "Τρέξτε τη σύγκριση",
    cmp_fig: "Ένταση αντιπαράθεσης ανά σενάριο (μέσος όρος των διαδρομών)", cmp_tbl: "Τελευταία περίοδος, όπως στη σύγκριση σεναρίων του συγγραφέα", cmp_scn: "Σενάριο",
    cmp_of: "Σενάριο {i} από {n}…", drawing: "Σχεδίαση…",
    cmp_note: "Κάθε σενάριο αλλάζει μόνο τις παραμέτρους που όρισε ο συγγραφέας γι' αυτό. Στο μοντέλο του συγγραφέα δύο σενάρια αφήνουν αμετάβλητες όλες τις στρατηγικές ισορροπίας (ελέγχθηκε με τον κώδικα Python του συγγραφέα), πιθανότατα επειδή το πλέγμα τριών σημείων είναι πολύ αραιό για να αλλάξουν κάποια επιλογή: το «Υψηλότερο κόστος κλιμάκωσης» δίνει ακριβώς τις διαδρομές του σεναρίου αναφοράς, και η «Χαμηλότερη ευρωπαϊκή εσωτερική συναίνεση» διαφέρει μόνο μέσω της άμεσης επίδρασης στη συναίνεση.",
    data_h: "Λήψη και αναπαραγωγή", data_hint: "Κάθε αριθμός αυτής της σελίδας μπορεί να ληφθεί και να ελεγχθεί. Το αρχείο Python αναπαράγει αυτή την εκτέλεση με τον κώδικα του ίδιου του συγγραφέα.",
    dl_sum: "Σύνοψη ανά περίοδο (CSV)", dl_paths: "Όλες οι προσομοιωμένες διαδρομές (CSV)", dl_act: "Συχνότητες ενεργειών (CSV)", dl_diag: "Διαγνωστικά ισορροπίας (CSV)", dl_py: "Αυτή η εκτέλεση στον κώδικα Python του συγγραφέα",
    py_h: "Η ίδια εκτέλεση στον κώδικα Python του συγγραφέα", diag_h: "Διαγνωστικά ισορροπίας ανά περίοδο", d_period: "Περίοδος", d_it: "Επαναλήψεις", d_res: "Υπόλοιπο",
    nojs: "Ο προσομοιωτής τρέχει στον browser σας και χρειάζεται JavaScript.",
    A: ["Αυτοσυγκράτηση / διπλωματία", "Αμυντική προσαρμογή", "Καταναγκαστική πίεση / κλιμάκωση"],
    SCN: {
      "Baseline": ["Σενάριο αναφοράς", "Οι βασικές ρυθμίσεις του συγγραφέα."],
      "Higher historical activation": ["Ισχυρότερη ιστορική μνήμη", "Η ιστορική μνήμη διαρκεί περισσότερο και αναζωπυρώνεται ευκολότερα από την αντιπαράθεση."],
      "Higher institutional lock-in": ["Ισχυρότερη θεσμική εγκλώβιση", "Οι δεσμεύσεις, μόλις αναληφθούν, αναιρούνται δυσκολότερα."],
      "Lower European domestic consent": ["Χαμηλότερη ευρωπαϊκή εσωτερική συναίνεση", "Οι ευρωπαϊκές κυβερνήσεις σταθμίζουν περισσότερο τη συναίνεση των πολιτών, και η κλιμάκωση τη φθείρει ταχύτερα."],
      "Higher escalation costs": ["Υψηλότερο κόστος κλιμάκωσης", "Η κλιμάκωση βαραίνει περισσότερο και τις δύο πλευρές."],
      "Greater value of restraint": ["Μεγαλύτερη αξία της αυτοσυγκράτησης", "Η διπλωματία αποκλιμακώνει περισσότερο, και η αυτοσυγκράτηση χαλαρώνει ταχύτερα την εγκλώβιση."]
    },
    LABEL: { cE: "Ευρωπαϊκή στρατιωτική ικανότητα", cR: "Ρωσική στρατιωτική ικανότητα", dE: "Ευρωπαϊκή εσωτερική συναίνεση", dR: "Ρωσική εσωτερική συναίνεση",
      h: "Ενεργοποίηση ιστορικής μνήμης", ell: "Θεσμική εγκλώβιση", q: "Ένταση αντιπαράθεσης" },
    SHORT: { cE: "Ικανότητα Ευρώπης", cR: "Ικανότητα Ρωσίας", dE: "Συναίνεση Ευρώπης", dR: "Συναίνεση Ρωσίας", h: "Ιστορική μνήμη", ell: "Εγκλώβιση", q: "Αντιπαράθεση" },
    G: ["Δυναμικός προγραμματισμός", "Επιμονή της κατάστασης", "Δυναμική της ικανότητας", "Δυναμική της εσωτερικής συναίνεσης", "Ιστορική μνήμη", "Θεσμική εγκλώβιση",
      "Δυναμική της αντιπαράθεσης", "Βάρη απολαβών: Ευρώπη", "Βάρη απολαβών: Ρωσία", "Τυχαίες διαταραχές (τυπικές αποκλίσεις)", "Monte Carlo"],
    P: { horizon: "Ορίζοντας (περίοδοι)", discount: "Συντελεστής προεξόφλησης", equilibrium_iterations: "Επαναλήψεις ισορροπίας (μέγιστο)", equilibrium_tolerance: "Ανοχή ισορροπίας",
      damping: "Απόσβεση", logit_temperature: "Θερμοκρασία logit", capability_persistence: "Ικανότητα", consent_persistence: "Εσωτερική συναίνεση",
      history_persistence: "Ιστορική μνήμη", lockin_persistence: "Θεσμική εγκλώβιση", confrontation_persistence: "Αντιπαράθεση",
      investment_effect: "Επίδραση επένδυσης (αμυντική προσαρμογή)", defensive_effect: "Αμυντική επίδραση (δηλώνεται· δεν χρησιμοποιείται στη μετάβαση)",
      escalation_effect: "Επίδραση κλιμάκωσης", capability_wear: "Φθορά από την αντιπαράθεση", consent_diplomacy_effect: "Κέρδος από τη διπλωματία",
      consent_defence_effect: "Κέρδος από την άμυνα", consent_escalation_cost: "Κόστος κλιμάκωσης", consent_burden_cost: "Κόστος του βάρους",
      consent_security_effect: "Κέρδος από την ασφάλεια", history_confrontation_effect: "Ενεργοποίηση από την αντιπαράθεση", history_rhetoric_effect: "Ενεργοποίηση από τη ρητορική",
      lockin_commitment_effect: "Επίδραση δέσμευσης", lockin_restraint_effect: "Επίδραση αυτοσυγκράτησης", confrontation_escalation_effect: "Κλιμάκωση",
      confrontation_defence_effect: "Άμυνα", confrontation_diplomacy_effect: "Διπλωματία (μειώνει)", confrontation_history_effect: "Ιστορική μνήμη",
      confrontation_lockin_effect: "Εγκλώβιση", W_security_weight: "Ασφάλεια", W_relative_power_weight: "Σχετική ισχύς", W_consent_weight: "Εσωτερική συναίνεση",
      W_cost_weight: "Οικονομικό και κοινωνικό κόστος", W_escalation_weight: "Έκθεση στην κλιμάκωση", W_lockin_weight: "Θεσμικό κόστος",
      capability_shock_sd: "Ικανότητα", consent_shock_sd: "Εσωτερική συναίνεση", history_shock_sd: "Ιστορική μνήμη", confrontation_shock_sd: "Αντιπαράθεση",
      simulations: "Προσομοιωμένες διαδρομές", seed: "Σπόρος τυχαιότητας" },
    m_h: "Πώς λειτουργεί ο προσομοιωτής",
    method: '<p><b>Το μοντέλο.</b> Η κατάσταση έχει επτά μεταβλητές, κανονικοποιημένες στο διάστημα 0–1: τη στρατιωτική ικανότητα κάθε πλευράς (cE, cR), την εσωτερική συναίνεση κάθε πλευράς (dE, dR), την ενεργοποίηση της ιστορικής μνήμης (h), τη θεσμική εγκλώβιση (ell) και την ένταση της αντιπαράθεσης (q). Κάθε μεταβλητή παίρνει τρεις τιμές πλέγματος (0, 0,5, 1), άρα υπάρχουν 3<sup>7</sup> = 2.187 καταστάσεις. Σε κάθε περίοδο κάθε πλευρά επιλέγει μία από τρεις ενέργειες: αυτοσυγκράτηση ή διπλωματία, αμυντική προσαρμογή, ή καταναγκαστική πίεση και κλιμάκωση.</p>'
      + '<p><b>Η λύση.</b> Ξεκινώντας από την τελευταία περίοδο και πηγαίνοντας προς τα πίσω, ο προσομοιωτής υπολογίζει για κάθε κατάσταση και κάθε ζεύγος ενεργειών την απολαβή της περιόδου συν την προεξοφλημένη αξία της κατάστασης που ακολουθεί. Σε κάθε κατάσταση λύνει στη συνέχεια μια προσεγγιστική ισορροπία λογιστικής απόκρισης (quantal response): κάθε πλευρά παίζει την καλύτερη απόκριση logit στη μικτή στρατηγική της άλλης, με επαναλήψεις και απόσβεση, μέχρι οι στρατηγικές να σταθεροποιηθούν. Πρόκειται για δυναμικό προγραμματισμό πεπερασμένου ορίζοντα, ακριβώς όπως στον κώδικα του συγγραφέα.</p>'
      + '<p><b>Οι διαδρομές.</b> Από το σημείο εκκίνησης που ορίζετε, κάθε προσομοιωμένη διαδρομή επιλέγει τις ενέργειες των δύο πλευρών από τις στρατηγικές ισορροπίας στην πλησιέστερη κατάσταση του πλέγματος, μετακινεί την κατάσταση με τις εξισώσεις μετάβασης του μοντέλου και προσθέτει τυχαίες διαταραχές. Τα διαγράμματα συνοψίζουν όλες τις διαδρομές.</p>'
      + '<p><b>Πιστό στον κώδικα του συγγραφέα.</b> Ο προσομοιωτής είναι μεταφορά, γραμμή προς γραμμή, του προγράμματος Python του συγγραφέα. Σε έλεγχο απέναντι σε αυτό, η λύση του δυναμικού προγραμματισμού είναι ίδια: κάθε δείκτης επόμενης κατάστασης και κάθε απολαβή συμπίπτουν, και οι αξίες και οι στρατηγικές συμφωνούν σε ακρίβεια 10<sup>−13</sup>, δηλαδή στο επίπεδο της στρογγυλοποίησης. Οι τυχαίες διαδρομές χρησιμοποιούν τη γεννήτρια του browser και όχι του numpy, οπότε οι μεμονωμένες διαδρομές διαφέρουν· σε 30 διαφορετικούς σπόρους οι μέσοι όροι και τα μερίδια ενεργειών συμφωνούν με την εκτέλεση του συγγραφέα εντός του κανονικού δειγματικού σφάλματος. Με τις ίδιες ρυθμίσεις και τον ίδιο σπόρο, ο προσομοιωτής δίνει πάντα το ίδιο αποτέλεσμα.</p>'
      + '<p><b>Όρια.</b> Το μοντέλο είναι μια σκόπιμα μικρή εφαρμογή του πλαισίου του παραρτήματος της μελέτης: χρησιμοποιεί ικανότητα, συναίνεση, ιστορική ενεργοποίηση, εγκλώβιση και αντιπαράθεση, με μία κοινή μεταβλητή ιστορικής μνήμης και μία κοινή μεταβλητή εγκλώβισης για τις δύο πλευρές, εκεί όπου το παράρτημα επιτρέπει χωριστή για καθεμία, και αφήνει για μελλοντική εργασία το οικονομικό βάρος, τις εξωτερικές συνθήκες και τους όρους μη αναστρεψιμότητας και αμφιθυμίας. Το αραιό πλέγμα τριών σημείων σημαίνει ότι η στρατηγική ισορροπίας διαβάζεται στην πλησιέστερη κατάσταση του πλέγματος. Στον κώδικα του συγγραφέα η παράμετρος <code>defensive_effect</code> δηλώνεται αλλά δεν μπαίνει στις μεταβάσεις, οπότε η αλλαγή της δεν έχει επίδραση. Σε δύο σενάρια του συγγραφέα, το <i>Υψηλότερο κόστος κλιμάκωσης</i> και τη <i>Χαμηλότερη ευρωπαϊκή εσωτερική συναίνεση</i>, οι στρατηγικές ισορροπίας είναι ίδιες με του σεναρίου αναφοράς (ελέγχθηκε με τον κώδικα Python του συγγραφέα): οι αλλαγές τους δεν μετακινούν ποτέ μια επόμενη κατάσταση σε άλλο κελί του πλέγματος. Το πρώτο λοιπόν αναπαράγει ακριβώς τις διαδρομές του σεναρίου αναφοράς· το δεύτερο διαφέρει μόνο μέσω της άμεσης επίδρασής του στην εσωτερική συναίνεση. Χρειάζεται πυκνότερο πλέγμα για να φανεί πώς αυτές οι αλλαγές επηρεάζουν τις επιλογές. Τα αποτελέσματα εξαρτώνται εξ ολοκλήρου από τις παραμέτρους που υποτίθενται.</p>'
      + '<p class="es-small">Όλα τρέχουν στον browser σας· τίποτα από όσα εισάγετε δεν αποστέλλεται. Μοντέλο και παράμετροι: Δημήτριος Θωμάκος, CAIL Working Paper 2026-12 (Δεκέμβριος 2026). Προσομοιωτής: ATHENA Glaux Intelligence.</p>'
  },

  fr: {
    kick: "Simulateur interactif · CAIL Working Paper 2026-12", crumb: "Simulateur",
    desc: "Le jeu dynamique Europe–Russie du CAIL Working Paper 2026-12 dans votre navigateur : choisissez un scénario, modifiez les hypothèses, lisez les trajectoires.",
    h1: "La contradiction stratégique européenne : le simulateur",
    lead: "Explorez le jeu dynamique du document de travail du professeur Dimitrios Thomakos. L'Europe et la Russie choisissent, période après période, entre la retenue, l'ajustement défensif et la pression coercitive ; leurs choix font évoluer la capacité militaire, le consentement intérieur, la mémoire historique, l'enfermement institutionnel et l'intensité de la confrontation. Choisissez un scénario, modifiez les hypothèses et voyez où mènent les trajectoires.",
    f_states: "états résolus à chaque étape", f_acts: "choix pour chaque camp, à chaque période", f_priv_b: "Privé", f_priv: "s'exécute entièrement dans votre navigateur ; rien de ce que vous saisissez n'est envoyé",
    read: "Lire le document de travail", how: "Comment ça marche", share: "Copier le lien de cette simulation", copied: "Lien copié. Quiconque l'ouvre voit cette simulation.", copyfail: "Copiez l'adresse depuis la barre d'adresse de votre navigateur.",
    warn_b: "Une simulation de recherche, pas une prévision.", warn: "Selon l'auteur, les paramètres sont illustratifs et ne sont pas des estimations empiriques. Le simulateur montre ce qu'implique le modèle sous les hypothèses que vous fixez ; il ne prédit pas les événements.",
    st1: "Choisir un scénario", st2: "Modifier les hypothèses (facultatif)", st3: "Lire les résultats",
    s1: "Choisir un scénario", s1h: "Les six scénarios de l'auteur. Un clic lance le scénario ; vous pouvez ensuite modifier n'importe quelle hypothèse.",
    s2: "Réglages", start: "Point de départ (période 0)", starth: "Où commence l'histoire. Chaque variable va de 0 (le plus bas) à 1 (le plus haut).",
    expert: "Réglages experts : les paramètres de l'auteur", experth: "Les valeurs de l'auteur figurent à droite ; celles que vous modifiez sont mises en évidence et le scénario devient « Vos réglages ».",
    run: "Lancer le modèle", reset: "Revenir au scénario de référence", custom: "Vos réglages", customd: "Votre propre combinaison d'hypothèses.", changed: "modifiés",
    s3: "Résultats", loading: "Chargement du modèle…", computing: "Calcul en cours…",
    t_sum: "Synthèse", t_time: "Dans le temps", t_act: "Choix", t_cmp: "Comparer les scénarios", t_data: "Données et reproduction",
    what: "Ce que montre cette simulation", endsat: "Où aboutissent les trajectoires (période {T})",
    k_range: "8 trajectoires sur 10 : {a}–{b}", k_from: "{s} depuis {v} au départ",
    n_q: "L'intensité de la confrontation passe en moyenne de {a} à {b} à la période {T} ; dans 8 trajectoires simulées sur 10, elle finit entre {lo} et {hi}.",
    n_act: "L'Europe choisit le plus souvent « {ae} » ({pe} de toutes les périodes) ; la Russie choisit le plus souvent « {ar} » ({pr}).",
    n_consent: "Le consentement intérieur européen finit à {e} et le consentement russe à {r}.",
    n_mem: "La mémoire historique finit à {h} et l'enfermement institutionnel à {l}.",
    n_base_same: "C'est le scénario de référence de l'auteur.",
    n_base: "Par rapport au scénario de référence de l'auteur, la confrontation finit {dir} ({d}).", higher: "plus haut", lower: "plus bas", same: "au même niveau",
    n_conv_ok: "L'équilibre a convergé à chaque période.", n_conv_bad: "L'équilibre n'a pas entièrement convergé à chaque période : lisez ces résultats avec prudence.",
    status: "{n} états × 9 paires d'actions × {T} périodes résolus et {S} trajectoires simulées en {s} s.",
    conv_ok: "L'équilibre a convergé à chaque période (au plus {it} itérations ; plus grand résidu {r}).",
    conv_bad: "L'équilibre n'a pas entièrement convergé à chaque période (plus grand résidu {r} après {it} itérations) : lisez ces résultats avec prudence.",
    failed: "Le modèle n'a pas pu s'exécuter : ",
    time_h: "L'état dans le temps", time_hint: "Les lignes sont la moyenne des trajectoires simulées ; la bande ombrée contient les 80 % du milieu. Passez le pointeur sur un graphique pour lire les valeurs.",
    act_h: "Ce que choisissent les acteurs", act_hint: "La part des trajectoires simulées dans lesquelles chaque action est choisie, période par période.",
    europe: "Europe", russia: "Russie", period: "Période", paths: "trajectoires", mean: "moyenne",
    c_q: "Intensité de la confrontation", c_h: "Activation de la mémoire historique", c_l: "Enfermement institutionnel", c_c: "Capacité militaire", c_d: "Consentement intérieur", c_p: "Gain de la période",
    c_ae: "Europe : actions par période", c_ar: "Russie : actions par période", c_hist: "La confrontation à la dernière période, sur l'ensemble des trajectoires",
    tbl_share: "Part de toutes les périodes et trajectoires", tbl_action: "Action",
    cmp_h: "Les scénarios de l'auteur comparés", cmp_hint: "Les six scénarios partent de votre point de départ avec vos réglages de simulation. Cela prend quelques secondes.", cmp_run: "Lancer la comparaison",
    cmp_fig: "Intensité de la confrontation par scénario (moyenne des trajectoires)", cmp_tbl: "Dernière période, comme dans la comparaison des scénarios de l'auteur", cmp_scn: "Scénario",
    cmp_of: "Scénario {i} sur {n}…", drawing: "Tracé…",
    cmp_note: "Chaque scénario ne modifie que les paramètres fixés par l'auteur. Dans le modèle de l'auteur, deux scénarios laissent toutes les stratégies d'équilibre inchangées (vérifié avec le code Python de l'auteur), très probablement parce que la grille à trois points est trop grossière pour que leurs changements modifient un choix : « Coûts d'escalade plus élevés » donne donc exactement les trajectoires de référence, et « Consentement intérieur européen plus faible » ne diffère que par son effet direct sur le consentement.",
    data_h: "Télécharger et reproduire", data_hint: "Chaque chiffre de cette page peut être téléchargé et vérifié. Le fichier Python reproduit cette simulation avec le code de l'auteur lui-même.",
    dl_sum: "Synthèse par période (CSV)", dl_paths: "Toutes les trajectoires simulées (CSV)", dl_act: "Fréquences des actions (CSV)", dl_diag: "Diagnostics d'équilibre (CSV)", dl_py: "Cette simulation dans le code Python de l'auteur",
    py_h: "La même simulation dans le code Python de l'auteur", diag_h: "Diagnostics d'équilibre par période", d_period: "Période", d_it: "Itérations", d_res: "Résidu",
    nojs: "Le simulateur s'exécute dans votre navigateur et nécessite JavaScript.",
    A: ["Retenue / diplomatie", "Ajustement défensif", "Pression coercitive / escalade"],
    SCN: {
      "Baseline": ["Scénario de référence", "Les réglages de référence de l'auteur."],
      "Higher historical activation": ["Mémoire historique plus forte", "La mémoire historique dure plus longtemps et se ravive plus facilement sous l'effet de la confrontation."],
      "Higher institutional lock-in": ["Enfermement institutionnel plus fort", "Les engagements, une fois pris, sont plus difficiles à défaire."],
      "Lower European domestic consent": ["Consentement intérieur européen plus faible", "Les gouvernements européens accordent plus de poids au consentement de l'opinion, et l'escalade l'érode plus vite."],
      "Higher escalation costs": ["Coûts d'escalade plus élevés", "L'escalade pèse plus lourd pour les deux camps."],
      "Greater value of restraint": ["Valeur accrue de la retenue", "La diplomatie apaise davantage la confrontation, et la retenue desserre plus vite l'enfermement."]
    },
    LABEL: { cE: "Capacité militaire européenne", cR: "Capacité militaire russe", dE: "Consentement intérieur européen", dR: "Consentement intérieur russe",
      h: "Activation de la mémoire historique", ell: "Enfermement institutionnel", q: "Intensité de la confrontation" },
    SHORT: { cE: "Capacité Europe", cR: "Capacité Russie", dE: "Consentement Europe", dR: "Consentement Russie", h: "Mémoire historique", ell: "Enfermement", q: "Confrontation" },
    G: ["Programmation dynamique", "Persistance de l'état", "Dynamique de la capacité", "Dynamique du consentement intérieur", "Mémoire historique", "Enfermement institutionnel",
      "Dynamique de la confrontation", "Poids des gains : Europe", "Poids des gains : Russie", "Chocs aléatoires (écarts-types)", "Monte Carlo"],
    P: { horizon: "Horizon (périodes)", discount: "Facteur d'actualisation", equilibrium_iterations: "Itérations de l'équilibre (max.)", equilibrium_tolerance: "Tolérance de l'équilibre",
      damping: "Amortissement", logit_temperature: "Température logit", capability_persistence: "Capacité", consent_persistence: "Consentement intérieur",
      history_persistence: "Mémoire historique", lockin_persistence: "Enfermement institutionnel", confrontation_persistence: "Confrontation",
      investment_effect: "Effet de l'investissement (ajustement défensif)", defensive_effect: "Effet défensif (déclaré ; non utilisé dans la transition)",
      escalation_effect: "Effet de l'escalade", capability_wear: "Usure due à la confrontation", consent_diplomacy_effect: "Gain de la diplomatie",
      consent_defence_effect: "Gain de la défense", consent_escalation_cost: "Coût de l'escalade", consent_burden_cost: "Coût du fardeau",
      consent_security_effect: "Gain de sécurité", history_confrontation_effect: "Activation par la confrontation", history_rhetoric_effect: "Activation par la rhétorique",
      lockin_commitment_effect: "Effet d'engagement", lockin_restraint_effect: "Effet de retenue", confrontation_escalation_effect: "Escalade",
      confrontation_defence_effect: "Défense", confrontation_diplomacy_effect: "Diplomatie (réduit)", confrontation_history_effect: "Mémoire historique",
      confrontation_lockin_effect: "Enfermement", W_security_weight: "Sécurité", W_relative_power_weight: "Puissance relative", W_consent_weight: "Consentement intérieur",
      W_cost_weight: "Coût économique et social", W_escalation_weight: "Exposition à l'escalade", W_lockin_weight: "Coût institutionnel",
      capability_shock_sd: "Capacité", consent_shock_sd: "Consentement intérieur", history_shock_sd: "Mémoire historique", confrontation_shock_sd: "Confrontation",
      simulations: "Trajectoires simulées", seed: "Graine aléatoire" },
    m_h: "Comment fonctionne le simulateur",
    method: '<p><b>Le modèle.</b> L\'état comporte sept variables, chacune normalisée entre 0 et 1 : la capacité militaire de chaque acteur (cE, cR), le consentement intérieur de chacun (dE, dR), l\'activation de la mémoire historique (h), l\'enfermement institutionnel (ell) et l\'intensité de la confrontation (q). Chaque variable prend trois valeurs de grille (0 ; 0,5 ; 1), soit 3<sup>7</sup> = 2 187 états. À chaque période, chaque acteur choisit l\'une de trois actions : retenue ou diplomatie, ajustement défensif, ou pression coercitive et escalade.</p>'
      + '<p><b>La résolution.</b> En remontant depuis la dernière période, le simulateur calcule pour chaque état et chaque paire d\'actions le gain de la période plus la valeur actualisée de l\'état qui suit. Pour chaque état, il résout ensuite un équilibre approché de réponse logit (quantal response) : chaque acteur joue une meilleure réponse logit à la stratégie mixte de l\'autre, itérée avec amortissement jusqu\'à ce que les stratégies se stabilisent. C\'est de la programmation dynamique à horizon fini, exactement comme dans le code de l\'auteur.</p>'
      + '<p><b>Les trajectoires.</b> À partir du point que vous fixez, chaque trajectoire simulée tire les actions des deux acteurs selon les stratégies d\'équilibre à l\'état de grille le plus proche, fait évoluer l\'état selon les équations de transition du modèle et ajoute des chocs aléatoires. Les graphiques résument toutes les trajectoires.</p>'
      + '<p><b>Fidèle au code de l\'auteur.</b> Le simulateur est une transcription, ligne à ligne, du programme Python de l\'auteur. Vérifiée par rapport à celui-ci, la solution de programmation dynamique est identique : chaque indice d\'état suivant et chaque gain concordent, et les valeurs et stratégies s\'accordent à 10<sup>−13</sup> près, soit l\'arrondi en virgule flottante. Les trajectoires aléatoires utilisent le générateur du navigateur et non celui de numpy, de sorte que les trajectoires individuelles diffèrent ; sur 30 graines aléatoires, les moyennes et les parts d\'actions concordent avec la simulation de l\'auteur dans les limites de l\'erreur d\'échantillonnage. Avec les mêmes réglages et la même graine, le simulateur donne toujours le même résultat.</p>'
      + '<p><b>Limites.</b> Le modèle est une mise en œuvre volontairement réduite du cadre présenté en annexe du document : il retient la capacité, le consentement, l\'activation historique, l\'enfermement et la confrontation, avec une seule variable de mémoire historique et une seule variable d\'enfermement communes aux deux acteurs là où l\'annexe en prévoit une pour chacun, et laisse à des travaux ultérieurs le fardeau économique, les conditions extérieures et les termes d\'irréversibilité et d\'ambivalence. Une grille grossière à trois points signifie que la stratégie d\'équilibre est lue à l\'état de grille le plus proche. Dans le code de l\'auteur, le paramètre <code>defensive_effect</code> est déclaré mais n\'entre pas dans les transitions ; le modifier est donc sans effet. Dans deux scénarios de l\'auteur, <i>Coûts d\'escalade plus élevés</i> et <i>Consentement intérieur européen plus faible</i>, les stratégies d\'équilibre sont identiques à celles du scénario de référence (vérifié avec le code Python de l\'auteur) : leurs changements ne déplacent jamais un état suivant vers une autre cellule de la grille. Le premier reproduit donc exactement les trajectoires de référence ; le second ne diffère que par son effet direct sur le consentement intérieur. Une grille plus fine serait nécessaire pour voir comment ces changements modifient les choix des acteurs. Les résultats dépendent entièrement des paramètres supposés.</p>'
      + '<p class="es-small">Tout s\'exécute dans votre navigateur ; rien de ce que vous saisissez n\'est envoyé. Modèle et paramètres : Dimitrios Thomakos, CAIL Working Paper 2026-12 (décembre 2026). Simulateur : ATHENA Glaux Intelligence.</p>'
  }
};
/* The European Strategic Contradiction - interactive simulator (ATHENA Strategic Studies, CAIL Working Paper 2026-12).
   Needs engine.js (window.ESCModel). Everything runs in the reader's browser; nothing is sent anywhere.
   SS-9 (9 Dec 2026): reader-first layout - scenario cards, a plain-language summary, tabs, chart read-outs,
   a shareable link - in English, Greek and French (the page's language). The model itself is unchanged. */
(function () {
  "use strict";
  var M = window.ESCModel, root = document.getElementById("escsim");
  if (!M || !root) return;
  var LANG = (root.getAttribute("data-lang") || "en").slice(0, 2);
  var T = ESC_I18N[LANG] || ESC_I18N.en, EN = ESC_I18N.en;
  var tr = function (k) { return T[k] !== undefined ? T[k] : EN[k]; };
  var fill = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] !== undefined ? o[k] : ""; }); };
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || root).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var LOC = { en: "en-GB", el: "el-GR", fr: "fr-FR" }[LANG] || "en-GB";
  var nf2 = new Intl.NumberFormat(LOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var nf3 = new Intl.NumberFormat(LOC, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  var f2 = function (x) { return nf2.format(x); }, f3 = function (x) { return nf3.format(x); };
  var pct = function (x) { return new Intl.NumberFormat(LOC, { style: "percent", maximumFractionDigits: 0 }).format(x); };
  var int = function (x) { return new Intl.NumberFormat(LOC).format(x); };
  var LABEL = tr("LABEL"), SHORT = tr("SHORT"), ACT = tr("A"), SCN = tr("SCN");
  var scnName = function (k) { return (SCN[k] || [k])[0]; };
  var pLabel = function (k) { var P = tr("P"); return P[k] || P["W_" + k.slice(2)] || EN.P[k] || k; };

  // ---------------------------------------------------------------- static text in the page's language
  $$("[data-t]").forEach(function (el) { var v = tr(el.getAttribute("data-t")); if (typeof v === "string") el.textContent = v; });
  $$("[data-th]", document).forEach(function (el) { var v = tr(el.getAttribute("data-th")); if (typeof v === "string") el.innerHTML = v; });
  var mh = $("#es-method h2"); if (mh) mh.textContent = tr("m_h");
  $$(".es-facts b").forEach(function (b, i) { if (i === 0) b.textContent = int(M.N_STATES); });

  // The author's parameter groups (section 1 of the code), with the step used by the inputs
  var GROUPS = [
    ["horizon", 1, "discount", 0.01, "equilibrium_iterations", 1, "equilibrium_tolerance", 1e-8, "damping", 0.01, "logit_temperature", 0.01],
    ["capability_persistence", 0.001, "consent_persistence", 0.001, "history_persistence", 0.001, "lockin_persistence", 0.001, "confrontation_persistence", 0.001],
    ["investment_effect", 0.001, "defensive_effect", 0.001, "escalation_effect", 0.001, "capability_wear", 0.001],
    ["consent_diplomacy_effect", 0.001, "consent_defence_effect", 0.001, "consent_escalation_cost", 0.001, "consent_burden_cost", 0.001, "consent_security_effect", 0.001],
    ["history_confrontation_effect", 0.001, "history_rhetoric_effect", 0.001],
    ["lockin_commitment_effect", 0.001, "lockin_restraint_effect", 0.001],
    ["confrontation_escalation_effect", 0.001, "confrontation_defence_effect", 0.001, "confrontation_diplomacy_effect", 0.001, "confrontation_history_effect", 0.001, "confrontation_lockin_effect", 0.001],
    ["E_security_weight", 0.01, "E_relative_power_weight", 0.01, "E_consent_weight", 0.01, "E_cost_weight", 0.01, "E_escalation_weight", 0.01, "E_lockin_weight", 0.01],
    ["R_security_weight", 0.01, "R_relative_power_weight", 0.01, "R_consent_weight", 0.01, "R_cost_weight", 0.01, "R_escalation_weight", 0.01, "R_lockin_weight", 0.01],
    ["capability_shock_sd", 0.001, "consent_shock_sd", 0.001, "history_shock_sd", 0.001, "confrontation_shock_sd", 0.001],
    ["simulations", 1, "seed", 1]
  ];
  var LIMITS = { horizon: [1, 60], equilibrium_iterations: [1, 400], simulations: [10, 5000], seed: [0, 4294967295] };
  var SCN_KEYS = Object.keys(M.SCENARIOS);

  // ---------------------------------------------------------------- the form
  function buildForm() {
    $("#es-cards").innerHTML = SCN_KEYS.concat(["custom"]).map(function (k) {
      var nm = k === "custom" ? tr("custom") : scnName(k), ds = k === "custom" ? tr("customd") : (SCN[k] || ["", ""])[1];
      return '<button type="button" class="es-card' + (k === "custom" ? " es-card-c" : "") + '" role="radio" aria-checked="false" data-scn="' + esc(k) + '" tabindex="-1">'
        + '<span class="es-card-h">' + esc(nm) + '</span><span class="es-card-d">' + esc(ds) + "</span></button>";
    }).join("");
    var st = $("#es-start");
    M.STATE_NAMES.forEach(function (k, i) {
      var id = "es-s-" + k;
      st.insertAdjacentHTML("beforeend", '<div class="es-sl"><label for="' + id + '">' + esc(LABEL[k]) + "</label>"
        + '<input type="range" id="' + id + '" min="0" max="1" step="0.01" value="' + M.INITIAL[i] + '" data-s="' + i + '">'
        + '<output for="' + id + '" id="' + id + '-o">' + f2(M.INITIAL[i]) + "</output></div>");
    });
    var G = tr("G");
    $("#es-params").innerHTML = GROUPS.map(function (g, gi) {
      var rows = "";
      for (var j = 0; j < g.length; j += 2) {
        var k = g[j], id = "es-p-" + k, d = M.DEFAULTS[k];
        rows += '<div class="es-pr"><label for="' + id + '">' + esc(pLabel(k)) + '<span class="es-var">' + esc(k) + "</span></label>"
          + '<input type="number" inputmode="decimal" id="' + id + '" data-p="' + k + '" step="' + g[j + 1] + '" value="' + d + '"'
          + (LIMITS[k] ? ' min="' + LIMITS[k][0] + '" max="' + LIMITS[k][1] + '"' : "") + ">"
          + '<span class="es-def" title="' + esc(EN.SCN.Baseline[0]) + '">' + d + "</span></div>";
      }
      return '<details class="es-grp"><summary>' + esc(G[gi] || EN.G[gi]) + '<span class="es-chg" hidden></span></summary><div class="es-prs">' + rows + "</div></details>";
    }).join("");
    root.addEventListener("input", function (ev) {
      var t = ev.target;
      if (t.dataset.s !== undefined) $("#" + t.id + "-o").textContent = f2(Number(t.value));
      if (t.dataset.p !== undefined || t.dataset.s !== undefined) { mark(); pick("custom"); }
    });
  }

  function pick(k) {
    $$(".es-card").forEach(function (c) {
      var on = c.dataset.scn === k;
      c.setAttribute("aria-checked", on ? "true" : "false"); c.tabIndex = on ? 0 : -1; c.classList.toggle("es-on", on);
    });
    root.dataset.scn = k;
  }
  function wireCards() {
    var cards = $("#es-cards");
    cards.addEventListener("click", function (ev) {
      var c = ev.target.closest(".es-card"); if (!c) return;
      var k = c.dataset.scn;
      if (k !== "custom") { setParams(M.SCENARIOS[k]); pick(k); runNow(); } else { pick("custom"); var ex = $(".es-exp"); ex.open = true; ex.scrollIntoView({ block: "nearest" }); }
    });
    cards.addEventListener("keydown", function (ev) {                 // radiogroup: arrows move, Enter / Space select
      var list = $$(".es-card"), i = list.indexOf(document.activeElement); if (i < 0) return;
      var n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
      if (n) { ev.preventDefault(); var j = (i + n + list.length) % list.length; list.forEach(function (c, x) { c.tabIndex = x === j ? 0 : -1; }); list[j].focus(); }
    });
  }

  function readParams() {
    var o = {};
    $$("[data-p]").forEach(function (el) {
      var v = Number(el.value);
      if (el.value === "" || !isFinite(v)) v = M.DEFAULTS[el.dataset.p];
      var L = LIMITS[el.dataset.p];
      if (L) v = Math.min(L[1], Math.max(L[0], v));
      o[el.dataset.p] = v;
    });
    return o;
  }
  function readStart() { var s = []; $$("[data-s]").forEach(function (el) { s[Number(el.dataset.s)] = Number(el.value); }); return s; }
  function setParams(over) { $$("[data-p]").forEach(function (el) { var k = el.dataset.p; el.value = over && over[k] !== undefined ? over[k] : M.DEFAULTS[k]; }); mark(); }
  function setStart(s) { $$("[data-s]").forEach(function (el) { var i = Number(el.dataset.s); el.value = s[i]; $("#" + el.id + "-o").textContent = f2(Number(s[i])); }); }
  function changed() {
    var p = readParams(), out = {};
    Object.keys(p).forEach(function (k) { if (Math.abs(p[k] - M.DEFAULTS[k]) > 1e-12) out[k] = p[k]; });
    return out;
  }
  function mark() {
    var ch = changed(), tot = 0;
    $$(".es-grp").forEach(function (g) {
      var n = 0;
      g.querySelectorAll("[data-p]").forEach(function (el) { var on = el.dataset.p in ch; el.classList.toggle("es-on", on); if (on) n++; });
      var b = g.querySelector(".es-chg"); b.hidden = !n; b.textContent = n + " " + tr("changed"); tot += n;
    });
    var nb = $("#es-nchg"); nb.hidden = !tot; nb.textContent = tot + " " + tr("changed");
  }
  function sameAs(over) {                                              // do the form's parameters equal a scenario's?
    var p = readParams();
    return Object.keys(M.DEFAULTS).every(function (k) { var v = over[k] !== undefined ? over[k] : M.DEFAULTS[k]; return Math.abs(p[k] - v) < 1e-12; });
  }
  function whichScenario() {
    if (readStart().join(",") !== M.INITIAL.join(",")) return "custom";
    for (var i = 0; i < SCN_KEYS.length; i++) if (sameAs(M.SCENARIOS[SCN_KEYS[i]])) return SCN_KEYS[i];
    return "custom";
  }

  // ---------------------------------------------------------------- shareable address (#p=...&s=...&tab=...)
  function writeHash() {
    var ch = changed(), s = readStart(), parts = [];
    Object.keys(ch).forEach(function (k) { parts.push(k + ":" + ch[k]); });
    var q = [];
    if (parts.length) q.push("p=" + parts.join(","));
    if (s.join(",") !== M.INITIAL.join(",")) q.push("s=" + s.join(","));
    if (tab !== "sum") q.push("tab=" + tab);
    try { history.replaceState(null, "", q.length ? "#" + q.join("&") : location.pathname + location.search); } catch (e) { /* file:// or sandbox */ }
  }
  function readHash() {
    var h = (location.hash || "").replace(/^#/, ""), over = {}, s = null, tb = null;
    h.split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 0) return;
      var k = kv.slice(0, i), v = decodeURIComponent(kv.slice(i + 1));
      if (k === "p") v.split(",").forEach(function (x) { var j = x.indexOf(":"), n = x.slice(0, j); if (n in M.DEFAULTS && isFinite(Number(x.slice(j + 1)))) over[n] = Number(x.slice(j + 1)); });
      if (k === "s") { var a = v.split(",").map(Number); if (a.length === 7 && a.every(function (x) { return isFinite(x) && x >= 0 && x <= 1; })) s = a; }
      if (k === "tab" && /^(sum|time|act|cmp|data)$/.test(v)) tb = v;
    });
    return { over: over, s: s, tab: tb };
  }

  // ---------------------------------------------------------------- tabs
  var tab = "sum";
  function showTab(k, focus) {
    tab = k;
    $$("[role=tab]").forEach(function (b) {
      var on = b.id === "es-tab-" + k;
      b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus();
    });
    $$(".es-panel").forEach(function (p) { p.hidden = p.id !== "es-p-" + k; });
    writeHash();
  }
  function wireTabs() {
    var tl = $(".es-tabs"), ids = $$("[role=tab]").map(function (b) { return b.id.slice(7); });
    tl.addEventListener("click", function (ev) { var b = ev.target.closest("[role=tab]"); if (b) showTab(b.id.slice(7)); });
    tl.addEventListener("keydown", function (ev) {
      var i = ids.indexOf(tab), n = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (n) { ev.preventDefault(); showTab(ids[(i + n + ids.length) % ids.length], true); }
      if (ev.key === "Home") { ev.preventDefault(); showTab(ids[0], true); }
      if (ev.key === "End") { ev.preventDefault(); showTab(ids[ids.length - 1], true); }
    });
  }

  // ---------------------------------------------------------------- charts (plain SVG, with a read-out on hover)
  var W = 320, H = 180, P = { l: 36, r: 10, t: 12, b: 30 };
  function svg(inner, label, w, h, data) {
    return '<svg viewBox="0 0 ' + (w || W) + " " + (h || H) + '" role="img" aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid meet"'
      + (data ? ' data-ch="' + data + '"' : "") + ">" + inner + '<g class="es-hov" aria-hidden="true"></g></svg>';
  }
  function axes(Tn, y0, y1, fmt) {
    var g = "", x = function (t) { return P.l + (W - P.l - P.r) * t / Math.max(1, Tn - 1); }, y = function (v) { return H - P.b - (H - P.t - P.b) * (v - y0) / (y1 - y0); };
    for (var i = 0; i <= 4; i++) {
      var v = y0 + (y1 - y0) * i / 4;
      g += '<line class="es-gl" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>'
        + '<text class="es-tk" x="' + (P.l - 5) + '" y="' + (y(v) + 3) + '" text-anchor="end">' + (fmt ? fmt(v) : f2(v)) + "</text>";
    }
    var step = Tn > 30 ? 10 : (Tn > 12 ? 5 : 2);
    for (var t = 0; t < Tn; t += step) g += '<text class="es-tk" x="' + x(t) + '" y="' + (H - 16) + '" text-anchor="middle">' + t + "</text>";
    g += '<text class="es-tk es-ax" x="' + ((P.l + W - P.r) / 2) + '" y="' + (H - 3) + '" text-anchor="middle">' + esc(tr("period")) + "</text>";
    return { g: g, x: x, y: y };
  }
  var CH = {}, chN = 0;                                                 // data behind each chart, for the read-out
  function lineChart(summ, keys, cls, y0, y1, title, band, names) {
    var Tn = summ.length, a = axes(Tn, y0, y1), g = a.g;
    keys.forEach(function (k, j) {
      if (band) {
        var up = summ.map(function (r, t) { return a.x(t) + "," + a.y(r[k + "_p90"]); }).join(" ");
        var dn = summ.slice().reverse().map(function (r, i) { return a.x(Tn - 1 - i) + "," + a.y(r[k + "_p10"]); }).join(" ");
        g += '<polygon class="es-band ' + cls[j] + '" points="' + up + " " + dn + '"/>';
      }
      g += '<polyline class="es-ln ' + cls[j] + '" points="' + summ.map(function (r, t) { return a.x(t) + "," + a.y(r[k]); }).join(" ") + '"/>';
    });
    var id = "c" + (chN++), lst = summ[Tn - 1];
    CH[id] = { T: Tn, W: W, H: H, y0: y0, y1: y1, series: keys.map(function (k, j) { return { name: names ? names[j] : (SHORT[k] || k), cls: cls[j], v: summ.map(function (r) { return r[k]; }) }; }) };
    var desc = title + ": " + keys.map(function (k, j) { return (names ? names[j] : SHORT[k] || k) + " " + f2(summ[0][k]) + " → " + f2(lst[k]); }).join("; ")
      + " (" + tr("period") + " 0 → " + (Tn - 1) + ", " + tr("mean") + ").";
    return svg(g, desc, W, H, id);
  }
  function hover(ev) {
    var s = ev.target.closest && ev.target.closest("svg[data-ch]"); if (!s) return;
    var d = CH[s.getAttribute("data-ch")]; if (!d) return;
    var pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    var p = pt.matrixTransform(s.getScreenCTM().inverse());
    var W = d.W, H = d.H;
    var t = Math.round((p.x - P.l) / (W - P.l - P.r) * (d.T - 1)); t = Math.max(0, Math.min(d.T - 1, t));
    var x = P.l + (W - P.l - P.r) * t / Math.max(1, d.T - 1), yv = function (v) { return H - P.b - (H - P.t - P.b) * (v - d.y0) / (d.y1 - d.y0); };
    var g = '<line class="es-hl" x1="' + x + '" x2="' + x + '" y1="' + P.t + '" y2="' + (H - P.b) + '"/>';
    var lines = [tr("period") + " " + t].concat(d.series.map(function (sr) { return sr.name + ": " + f2(sr.v[t]); }));
    d.series.forEach(function (sr) { g += '<circle class="' + sr.cls + '" cx="' + x + '" cy="' + yv(sr.v[t]) + '" r="3"/>'; });
    var bw = Math.max.apply(null, lines.map(function (l) { return l.length; })) * 5.6 + 12, bh = lines.length * 12 + 6;
    var bx = x + 8 + bw > W - P.r ? x - 8 - bw : x + 8;
    g += '<rect class="es-tip" x="' + bx + '" y="' + P.t + '" width="' + bw + '" height="' + bh + '" rx="4"/>';
    lines.forEach(function (l, i) { g += '<text class="es-tipt' + (i ? "" : " es-tipb") + '" x="' + (bx + 6) + '" y="' + (P.t + 13 + i * 12) + '">' + esc(l) + "</text>"; });
    s.querySelector(".es-hov").innerHTML = g;
  }
  function unhover(ev) { var s = ev.target.closest && ev.target.closest("svg[data-ch]"); if (s) s.querySelector(".es-hov").innerHTML = ""; }
  function actionChart(summ, who) {
    var Tn = summ.length, a = axes(Tn, 0, 1, pct), g = a.g, bw = Math.max(2, (W - P.l - P.r) / Tn - 2), key = who === "E" ? "actE" : "actR";
    summ.forEach(function (r, t) {
      var y = 0, cx = P.l + (W - P.l - P.r) * (t + 0.5) / Tn - bw / 2;
      [0, 1, 2].forEach(function (k) {
        var h = r[key][k];
        g += '<rect class="es-a' + k + '" x="' + cx + '" y="' + a.y(y + h) + '" width="' + bw + '" height="' + Math.max(0, a.y(y) - a.y(y + h)) + '"><title>'
          + esc(tr("period") + " " + t + " · " + ACT[k] + ": " + pct(h)) + "</title></rect>";
        y += h;
      });
    });
    return svg(g, (who === "E" ? tr("c_ae") : tr("c_ar")));
  }
  function histChart(vals) {
    var n = 25, cnt = new Array(n).fill(0);
    for (var i = 0; i < vals.length; i++) cnt[Math.min(n - 1, Math.floor(vals[i] * n))]++;
    var mx = Math.max.apply(null, cnt) || 1, g = "", bw = (W - P.l - P.r) / n;
    var y = function (v) { return H - P.b - (H - P.t - P.b) * v / mx; };
    for (var j = 0; j <= 4; j++) { var v = mx * j / 4; g += '<line class="es-gl" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="es-tk" x="' + (P.l - 5) + '" y="' + (y(v) + 3) + '" text-anchor="end">' + Math.round(v) + "</text>"; }
    for (j = 0; j <= 4; j++) g += '<text class="es-tk" x="' + (P.l + (W - P.l - P.r) * j / 4) + '" y="' + (H - 16) + '" text-anchor="middle">' + f2(j / 4) + "</text>";
    g += '<text class="es-tk es-ax" x="' + ((P.l + W - P.r) / 2) + '" y="' + (H - 3) + '" text-anchor="middle">' + esc(LABEL.q) + "</text>";
    cnt.forEach(function (c, k) { g += '<rect class="es-hist" x="' + (P.l + k * bw + 0.5) + '" y="' + y(c) + '" width="' + (bw - 1) + '" height="' + (H - P.b - y(c)) + '"><title>' + c + " " + esc(tr("paths")) + "</title></rect>"; });
    return svg(g, tr("c_hist"));
  }

  // ---------------------------------------------------------------- run and show
  var last = null, baseCache = null;
  function baseline(start, mc) {                                       // the author's baseline from the same start, for the summary
    var key = start.join(",") + "|" + mc.simulations + "|" + mc.seed;
    if (!baseCache || baseCache.key !== key) baseCache = { key: key, res: M.run({ simulations: mc.simulations, seed: mc.seed }, start) };
    return baseCache.res;
  }
  function top(A, off) { var b = 0; for (var k = 1; k < 3; k++) if (A[off + k].frequency > A[off + b].frequency) b = k; return b; }
  function story(res) {
    var S = res.summary, Tn = S.length, f = S[Tn - 1], s0 = S[0], A = res.actions, out = [];
    out.push(fill(tr("n_q"), { a: f2(s0.q), b: f2(f.q), T: Tn - 1, lo: f2(f.q_p10), hi: f2(f.q_p90) }));
    var ae = top(A, 0), ar = top(A, 3);
    var low = function (s) { return LANG === "en" ? s.charAt(0).toLowerCase() + s.slice(1) : s; };
    out.push(fill(tr("n_act"), { ae: low(ACT[ae]), pe: pct(A[ae].frequency), ar: low(ACT[ar]), pr: pct(A[3 + ar].frequency) }));
    out.push(fill(tr("n_consent"), { e: f2(f.dE), r: f2(f.dR) }));
    out.push(fill(tr("n_mem"), { h: f2(f.h), l: f2(f.ell) }));
    if (root.dataset.scn === "Baseline" && !Object.keys(changed()).length) out.push(tr("n_base_same"));
    else {
      var p = readParams(), bq = baseline(readStart(), p).summary, bf = bq[bq.length - 1], d = f.q - bf.q;
      if (bq.length === Tn) out.push(fill(tr("n_base"), { dir: Math.abs(d) < 0.005 ? tr("same") : (d > 0 ? tr("higher") : tr("lower")), d: (d > 0 ? "+" : d < 0 ? "−" : "±") + f2(Math.abs(d)) }));
    }
    return out;
  }
  function show(res, ms) {
    last = res; CH = {}; chN = 0;
    var S = res.summary, Tn = S.length, f = S[Tn - 1], s0 = S[0], d = res.solution.diagnostics;
    var maxRes = Math.max.apply(null, d.map(function (x) { return x.residual; })), conv = maxRes < res.params.equilibrium_tolerance;
    var maxIt = Math.max.apply(null, d.map(function (x) { return x.iterations; }));
    $("#es-status").innerHTML = esc(fill(tr("status"), { n: int(M.N_STATES), T: Tn, S: int(res.params.simulations), s: nf2.format(ms / 1000) })) + " "
      + (conv ? esc(fill(tr("conv_ok"), { it: maxIt, r: maxRes.toExponential(1) })) : "<b>" + esc(fill(tr("conv_bad"), { it: maxIt, r: maxRes.toExponential(1) })) + "</b>");
    $("#es-status").classList.toggle("es-bad", !conv);
    var st = story(res); st.push(conv ? tr("n_conv_ok") : tr("n_conv_bad"));
    $("#es-story").innerHTML = st.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    $("#es-endsat").textContent = fill(tr("endsat"), { T: Tn - 1 });
    $("#es-kpi").innerHTML = ["q", "dE", "dR", "h", "ell"].map(function (k) {
      var dlt = f[k] - s0[k], up = dlt >= 0.005, dn = dlt <= -0.005;
      return '<div class="es-k es-k-' + k + '"><p class="es-kl">' + esc(LABEL[k]) + '</p><p class="es-kv">' + f2(f[k]) + '</p><p class="es-ks"><span class="es-d ' + (up ? "es-up" : dn ? "es-dn" : "") + '">'
        + (up ? "▲" : dn ? "▼" : "■") + " " + esc(fill(tr("k_from"), { s: f2(Math.abs(dlt)), v: f2(s0[k]) })) + "</span><br>" + esc(fill(tr("k_range"), { a: f2(f[k + "_p10"]), b: f2(f[k + "_p90"]) })) + "</p></div>";
    }).join("");
    var E = tr("europe"), R = tr("russia");
    var charts = [["q", ["q"], ["es-c1"], tr("c_q")], ["h", ["h"], ["es-c3"], tr("c_h")], ["ell", ["ell"], ["es-c4"], tr("c_l")],
      ["c", ["cE", "cR"], ["es-cE", "es-cR"], tr("c_c"), [E, R]], ["d", ["dE", "dR"], ["es-cE", "es-cR"], tr("c_d"), [E, R]]];
    var leg = ' <span class="es-leg"><i class="es-cE"></i>' + esc(E) + ' <i class="es-cR"></i>' + esc(R) + "</span>";
    $("#es-charts").innerHTML = charts.map(function (c) {
      return '<figure class="es-fig"><figcaption>' + esc(c[3]) + (c[1].length > 1 ? leg : "") + "</figcaption>" + lineChart(S, c[1], c[2], 0, 1, c[3], true, c[4]) + "</figure>";
    }).join("") + (function () {
      var lo = Math.min.apply(null, S.map(function (r) { return Math.min(r.payoff_E, r.payoff_R); })), hi = Math.max.apply(null, S.map(function (r) { return Math.max(r.payoff_E, r.payoff_R); }));
      var pad = (hi - lo) * 0.1 || 0.1;
      return '<figure class="es-fig"><figcaption>' + esc(tr("c_p")) + leg + "</figcaption>"
        + lineChart(S, ["payoff_E", "payoff_R"], ["es-cE", "es-cR"], Math.floor((lo - pad) * 10) / 10, Math.ceil((hi + pad) * 10) / 10, tr("c_p"), false, [E, R]) + "</figure>";
    })();
    var A = res.actions;
    $("#es-alegend").innerHTML = [0, 1, 2].map(function (k) { return '<span><i class="es-a' + k + '"></i>' + esc(ACT[k]) + "</span>"; }).join("");
    $("#es-acts").innerHTML = '<figure class="es-fig"><figcaption>' + esc(tr("c_ae")) + "</figcaption>" + actionChart(S, "E") + "</figure>"
      + '<figure class="es-fig"><figcaption>' + esc(tr("c_ar")) + "</figcaption>" + actionChart(S, "R") + "</figure>"
      + '<figure class="es-fig"><figcaption>' + esc(tr("c_hist")) + "</figcaption>" + histChart(M.finalValues(res.sim, "q")) + "</figure>"
      + '<div class="es-tw"><table class="es-t"><caption>' + esc(tr("tbl_share")) + '</caption><thead><tr><th scope="col">' + esc(tr("tbl_action")) + '</th><th scope="col">' + esc(E) + '</th><th scope="col">' + esc(R) + "</th></tr></thead><tbody>"
      + [0, 1, 2].map(function (k) { return '<tr><th scope="row"><i class="es-sw es-a' + k + '"></i>' + esc(ACT[k]) + "</th><td>" + pct(A[k].frequency) + "</td><td>" + pct(A[3 + k].frequency) + "</td></tr>"; }).join("")
      + "</tbody></table></div>";
    $("#es-diag").innerHTML = '<table class="es-t"><thead><tr><th scope="col">' + esc(tr("d_period")) + '</th><th scope="col">' + esc(tr("d_it")) + '</th><th scope="col">' + esc(tr("d_res")) + "</th></tr></thead><tbody>"
      + d.slice().sort(function (a, b) { return a.period - b.period; }).map(function (x) { return "<tr><td>" + x.period + "</td><td>" + x.iterations + "</td><td>" + x.residual.toExponential(2) + "</td></tr>"; }).join("") + "</tbody></table>";
    $("#es-out").hidden = false;
    $("#es-py").textContent = pyCode();
    $("#es-cmp").innerHTML = "";                                         // a comparison belongs to the settings it was run with
  }

  function busy(on, msg) {
    $$("button").forEach(function (b) { b.disabled = on; });
    root.classList.toggle("es-working", on);
    $("#es-busy").textContent = on ? (msg || tr("computing")) : "";
  }
  function runNow() {
    busy(true);
    setTimeout(function () {
      try {
        var t0 = performance.now(), res = M.run(readParams(), readStart());
        show(res, performance.now() - t0); writeHash();
      } catch (e) { $("#es-status").textContent = tr("failed") + e.message; }
      busy(false);
    }, 30);
  }

  function compare() {
    var names = SCN_KEYS, out = [], i = 0, start = readStart(), base = { simulations: readParams().simulations, seed: readParams().seed };
    busy(true, fill(tr("cmp_of"), { i: 1, n: names.length }));
    (function step() {
      if (i >= names.length) { drawCompare(out); busy(false); return; }
      var n = names[i], res = M.run(Object.assign({}, M.SCENARIOS[n], base), start);
      out.push({ name: n, summary: res.summary });
      i++; $("#es-busy").textContent = i < names.length ? fill(tr("cmp_of"), { i: i + 1, n: names.length }) : tr("drawing");
      setTimeout(step, 20);
    })();
  }
  function drawCompare(rows) {
    var Tn = rows[0].summary.length, W0 = W, H0 = H, hi = 0;
    rows.forEach(function (r) { r.summary.forEach(function (x) { hi = Math.max(hi, x.q); }); });
    hi = Math.min(1, Math.ceil((hi + 0.05) * 10) / 10);
    W = 680; H = 240;                                                    // the comparison chart is wide: its own proportions
    var a = axes(Tn, 0, hi), g = a.g;
    rows.forEach(function (r, j) { g += '<polyline class="es-ln es-s' + j + '" points="' + r.summary.map(function (x, t) { return a.x(t) + "," + a.y(x.q); }).join(" ") + '"/>'; });
    var id = "c" + (chN++);
    CH[id] = { T: Tn, W: 680, H: 240, y0: 0, y1: hi, series: rows.map(function (r, j) { return { name: scnName(r.name), cls: "es-s" + j, v: r.summary.map(function (x) { return x.q; }) }; }) };
    var pic = svg(g, tr("cmp_fig"), W, H, id);
    W = W0; H = H0;
    var cols = ["q", "h", "ell", "dE", "dR"];
    $("#es-cmp").innerHTML = '<figure class="es-fig es-wide"><figcaption>' + esc(tr("cmp_fig")) + "</figcaption>" + pic
      + '<p class="es-legw">' + rows.map(function (r, j) { return '<span><i class="es-s' + j + '"></i>' + esc(scnName(r.name)) + "</span>"; }).join("") + "</p></figure>"
      + '<div class="es-tw"><table class="es-t"><caption>' + esc(tr("cmp_tbl")) + '</caption><thead><tr><th scope="col">' + esc(tr("cmp_scn")) + "</th>"
      + cols.map(function (k) { return '<th scope="col" title="' + esc(LABEL[k]) + '">' + esc(SHORT[k]) + "</th>"; }).join("") + "</tr></thead><tbody>"
      + rows.map(function (r) { var f = r.summary[Tn - 1]; return '<tr><th scope="row">' + esc(scnName(r.name)) + "</th>" + cols.map(function (k) { return "<td>" + f3(f[k]) + "</td>"; }).join("") + "</tr>"; }).join("")
      + '</tbody></table></div><p class="es-note">' + esc(tr("cmp_note")) + "</p>";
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
  function wireShare() {
    var b = $("#es-share"), m = $("#es-share-msg");
    b.addEventListener("click", function () {
      writeHash();
      var done = function () { m.textContent = tr("copied"); setTimeout(function () { m.textContent = ""; }, 4000); };
      try { navigator.clipboard.writeText(location.href).then(done, function () { m.textContent = tr("copyfail"); }); } catch (e) { m.textContent = tr("copyfail"); }
    });
  }

  // ---------------------------------------------------------------- start
  buildForm(); wireCards(); wireTabs(); wireDownloads(); wireShare();
  root.addEventListener("pointermove", function (ev) {
    if (ev.target.closest && ev.target.closest("svg[data-ch]")) hover(ev); else $$(".es-hov").forEach(function (g) { if (g.innerHTML) g.innerHTML = ""; });
  });
  root.addEventListener("pointerleave", function () { $$(".es-hov").forEach(function (g) { g.innerHTML = ""; }); });
  root.addEventListener("focusin", unhover);
  $(".es-ctl").addEventListener("submit", function (ev) { ev.preventDefault(); pick(whichScenario()); runNow(); });
  var hs = readHash();
  if (Object.keys(hs.over).length) setParams(hs.over);
  if (hs.s) setStart(hs.s);
  pick(whichScenario());
  $("#es-reset").addEventListener("click", function () { setParams({}); setStart(M.INITIAL); pick("Baseline"); runNow(); });
  $("#es-compare").addEventListener("click", compare);
  if (hs.tab) showTab(hs.tab);
  root.classList.add("es-ready");
  runNow();
})();
