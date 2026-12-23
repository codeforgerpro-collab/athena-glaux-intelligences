/* LIB-2: Research Library - search, subject filter and order. Works on the page only; nothing is sent anywhere. */
(function () {
  var root = document.getElementById("papers"); if (!root) return;
  var ctl = root.querySelector(".ss-ctl"), q = document.getElementById("ss-q"), sel = document.getElementById("ss-sort"),
      out = document.getElementById("ss-count"), chips = root.querySelectorAll(".ss-cats a"), secs = root.querySelectorAll(".ss-cat");
  if (!ctl || !q || !sel) return;
  ctl.hidden = false;
  var cat = "";
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function apply() {
    var words = norm(q.value).split(/\s+/).filter(Boolean), shown = 0;
    for (var i = 0; i < secs.length; i++) {
      var sec = secs[i], grid = sec.querySelector(".ss-grid"), tiles = Array.prototype.slice.call(grid.children), n = 0;
      tiles.sort(function (a, b) {
        if (sel.value === "title") return a.dataset.t.localeCompare(b.dataset.t);
        if (sel.value === "no") return b.dataset.no.localeCompare(a.dataset.no);
        return (+b.dataset.ts) - (+a.dataset.ts);
      });
      for (var j = 0; j < tiles.length; j++) {
        var t = tiles[j], hay = norm(t.dataset.q), ok = (!cat || t.dataset.c === cat);
        for (var k = 0; ok && k < words.length; k++) ok = hay.indexOf(words[k]) >= 0;
        t.hidden = !ok; if (ok) n++; grid.appendChild(t);
      }
      sec.hidden = n === 0; shown += n;
    }
    out.textContent = shown === 0 ? out.dataset.none : shown === 1 ? out.dataset.one : out.dataset.many.replace("%d", shown);
  }
  for (var c = 0; c < chips.length; c++) chips[c].addEventListener("click", function (ev) {
    ev.preventDefault(); cat = this.dataset.c || "";
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute("aria-current", chips[i] === this ? "true" : "false");
    apply();
  });
  q.addEventListener("input", apply); sel.addEventListener("change", apply); apply();
})();
