
/* Kin Yellow overhaul — directory filter, claim + registration flows (staged, client-side). */
(function () {
  "use strict";
  /* ---------- directory search + category filter ---------- */
  var grid = document.getElementById("dirGrid");
  if (grid) {
    var input = document.getElementById("dirSearch");
    var count = document.getElementById("dirCount");
    var empty = document.getElementById("dirEmpty");
    var chips = Array.prototype.slice.call(document.querySelectorAll("#dirChips .chip"));
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    var activeCat = "all";
    var params = new URLSearchParams(location.search);
    if (params.get("q")) input.value = params.get("q");
    if (params.get("cat")) {
      var want = params.get("cat");
      chips.forEach(function (ch) { if (ch.getAttribute("data-cat") === want) activeCat = want; });
    }
    function apply() {
      var q = (input.value || "").toLowerCase().trim();
      var shown = 0;
      cards.forEach(function (card) {
        var okCat = activeCat === "all" || card.getAttribute("data-category") === activeCat;
        var okQ = !q || card.getAttribute("data-search").indexOf(q) !== -1 || card.textContent.toLowerCase().indexOf(q) !== -1;
        var show = okCat && okQ;
        card.style.display = show ? "" : "none";
        if (show) shown++;
      });
      if (count) count.textContent = shown + " OF " + cards.length + " PROFILES";
      if (empty) empty.style.display = shown ? "none" : "block";
      chips.forEach(function (ch) { ch.setAttribute("aria-pressed", ch.getAttribute("data-cat") === activeCat ? "true" : "false"); });
    }
    input.addEventListener("input", apply);
    chips.forEach(function (ch) { ch.addEventListener("click", function () { activeCat = ch.getAttribute("data-cat"); apply(); }); });
    apply();
  }
  /* ---------- claim form ---------- */
  var claim = document.getElementById("claimForm");
  if (claim) {
    var cp = new URLSearchParams(location.search).get("profile");
    if (cp) { var sel = document.getElementById("cf-profile"); if (sel) sel.value = cp; }
    claim.addEventListener("submit", function (e) {
      e.preventDefault();
      claim.hidden = true;
      document.getElementById("claimDone").hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  /* ---------- registration wizard ---------- */
  var reg = document.getElementById("regForm");
  if (reg) {
    var steps = Array.prototype.slice.call(reg.querySelectorAll("[data-step]"));
    var inds = Array.prototype.slice.call(reg.querySelectorAll("[data-step-ind]"));
    function go(n) {
      steps.forEach(function (s) { s.hidden = s.getAttribute("data-step") !== String(n); });
      inds.forEach(function (i) { i.classList.toggle("on", i.getAttribute("data-step-ind") === String(n)); });
      if (n === 3) summary();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function summary() {
      var biz = document.getElementById("rg-biz").value || "—";
      var path = reg.querySelector('input[name="path"]:checked');
      var tier = reg.querySelector('input[name="tier"]:checked');
      var what = "—";
      if (path && path.value === "claim") {
        var sel = document.getElementById("rg-profile");
        what = "Claim profile: " + (sel && sel.value ? sel.options[sel.selectedIndex].text : "(not selected)");
      } else if (path) {
        what = "New profile: " + (document.getElementById("rg-cat").value || "") + " — " + (document.getElementById("rg-city").value || "");
      }
      var el = document.getElementById("rgSummary");
      if (el) el.textContent = biz + "  ·  " + what + "  ·  Tier: " + (tier ? tier.value : "—");
    }
    reg.querySelectorAll("[data-next]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var n = parseInt(btn.getAttribute("data-next"), 10);
        if (n > 1) {
          var cur = steps.filter(function (s) { return !s.hidden; })[0];
          var bad = false;
          cur.querySelectorAll("[required]").forEach(function (f) { if (!f.value) { bad = true; f.style.borderColor = "#B3261E"; } else { f.style.borderColor = ""; } });
          if (bad) return;
        }
        go(n);
      });
    });
    reg.querySelectorAll('input[name="path"]').forEach(function (r) {
      r.addEventListener("change", function () {
        var isClaim = reg.querySelector('input[name="path"]:checked').value === "claim";
        reg.querySelector("[data-path-claim]").hidden = !isClaim;
        reg.querySelector("[data-path-create]").hidden = isClaim;
      });
    });
    var tierParam = new URLSearchParams(location.search).get("tier");
    if (tierParam) { var t = reg.querySelector('input[name="tier"][value="' + tierParam + '"]'); if (t) t.checked = true; }
    reg.addEventListener("submit", function (e) {
      e.preventDefault();
      reg.hidden = true;
      document.getElementById("regDone").hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  /* radio-card highlight */
  document.querySelectorAll(".radio-card input").forEach(function (r) {
    r.addEventListener("change", function () {
      var group = r.closest(".radio-row");
      if (group) group.querySelectorAll(".radio-card").forEach(function (c) { c.classList.remove("sel"); });
      r.closest(".radio-card").classList.add("sel");
    });
    if (r.checked) r.closest(".radio-card").classList.add("sel");
  });
})();
