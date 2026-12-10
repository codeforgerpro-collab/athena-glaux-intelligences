/* SIM-HUB-1: field filter on the Simulators page (no data leaves the page). */
(function () {
  var chips = document.querySelectorAll(".sh-chip"), cards = document.querySelectorAll(".sh-card");
  if (!chips.length) return;
  function show(f) {
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute("aria-pressed", chips[i].getAttribute("data-f") === f ? "true" : "false");
    for (var j = 0; j < cards.length; j++) cards[j].hidden = !!f && cards[j].getAttribute("data-field") !== f;
  }
  for (var k = 0; k < chips.length; k++) chips[k].addEventListener("click", function () { show(this.getAttribute("data-f")); });
})();
