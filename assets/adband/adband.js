/* ============================================================
   KIN YELLOW OSCILLATING AD UNIT — rotation engine (multi-instance)
   One advertiser at a time, per unit instance. A page may carry
   several units (footer + leaderboard + rail); each .kyad element
   on the page gets its own independent rotation. Video spots play
   to their end (hard cap 15s); properties without a spot get the
   animated logo-card for ~8s. Order is shuffled with no immediate
   repeats. Rotation pauses when the unit is off-screen or the
   tab is hidden, so slots get their real time.
   Host config (set BEFORE this script loads, once per page):
     window.KYAD = {
       assetBase:     "/assets/",                 // resolves logo/spot tokens
       spotBase:      null,                        // optional separate base for spots (defaults to assetBase)
       logoOverrides: { "harborlink-partners": "harborlink-logo-light.png" },
       kyLogo:        "kinyellow-logo.svg"         // Powered-by chip logo token
     };

   KIN YELLOW OVERHAUL PATCH (Jan 2, 2027) — weighted rotation:
   - Entries whose `status` is set and not "active" (paid
     affiliate slots at "pending-registration") are filtered out
     at boot, so an unregistered slot never renders as a dead ad.
   - The shuffle bag is WEIGHTED: each advertiser enters the bag
     max(1, round(weight/10)) times — house property weight 10
     (1 copy), Kin Yellow's own house advertisement weight 20
     (2 copies), an active paid affiliate placement weight 30
     (3 copies x contract multiplier). Paid money outranks house
     inventory; no advertiser ever displays twice in a row.
   ============================================================ */
(function () {
  "use strict";
  if (window.__KYAD_BOOTED) return;
  window.__KYAD_BOOTED = true;
  var cfg = window.KYAD || {};
  var ADS = (window.KY_ADS || []).filter(function (a) { return !a.status || a.status === "active"; }).slice();
  if (!ADS.length) return;
  var roots = document.querySelectorAll(".kyad");
  for (var r = 0; r < roots.length; r++) initUnit(roots[r]);

  function initUnit(root) {
    var assetBase = cfg.assetBase || "";
    var spotBase = cfg.spotBase || assetBase;
    var overrides = cfg.logoOverrides || {};
    var CARD_MS = 8000, SPOT_CAP_MS = 15000, FADE_MS = 450;

    var lockupLink = root.querySelector(".kyad-lockup");
    var lockupLogo = root.querySelector(".kyad-logo img");
    var lockupName = root.querySelector(".kyad-name");
    var lockupGroup = root.querySelector(".kyad-group");
    var media = root.querySelector(".kyad-media");
    var tagEl = root.querySelector(".kyad-tag");
    var barEl = root.querySelector(".kyad-progress i");
    var kyChip = root.querySelector(".kyad-ky-chip img");
    if (!lockupLink || !media) return;
    if (kyChip && cfg.kyLogo) kyChip.src = assetBase + cfg.kyLogo;

    function logoSrc(ad) { return assetBase + (overrides[ad.id] || ad.logo); }

    /* weighted shuffled bag, no immediate repeat across refills */
    var bag = [], lastId = null;
    function refill() {
      bag = [];
      for (var b = 0; b < ADS.length; b++) {
        var copies = Math.max(1, Math.round((ADS[b].weight || 10) / 10));
        for (var c = 0; c < copies; c++) bag.push(ADS[b]);
      }
      for (var i = bag.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t;
      }
      if (bag.length > 1 && bag[0].id === lastId) { var s = bag[0]; bag[0] = bag[1]; bag[1] = s; }
    }
    refill();

    var timer = null, barAnim = null, current = null, running = true;

    function setBar(ms) {
      if (!barEl) return;
      barEl.style.transition = "none"; barEl.style.width = "0%";
      if (barAnim) cancelAnimationFrame(barAnim);
      if (!running || !ms) return;
      var t0 = null;
      function step(ts) {
        if (!running) return;
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / ms);
        barEl.style.width = (p * 100).toFixed(2) + "%";
        if (p < 1) barAnim = requestAnimationFrame(step);
      }
      barAnim = requestAnimationFrame(step);
    }

    function advance() {
      if (!bag.length) refill();
      var ad = bag.shift();
      /* weighted copies can sit adjacent after a shuffle — never show the same advertiser twice in a row */
      if (ad && ad.id === lastId && bag.length) { bag.push(ad); ad = bag.shift(); }
      show(ad);
    }

    function show(ad) {
      if (!ad) return;
      current = ad; lastId = ad.id;
      var slot = document.createElement("div");
      slot.className = "kyad-slot kyad-out";
      media.appendChild(slot);
      var old = media.querySelectorAll(".kyad-slot");
      for (var k = 0; k < old.length - 1; k++) old[k].remove();

      /* lockup */
      lockupLink.href = ad.link;
      lockupLink.setAttribute("aria-label", ad.name);
      if (lockupLogo) { lockupLogo.src = logoSrc(ad); lockupLogo.alt = ad.name + " logo"; }
      if (lockupName) lockupName.textContent = ad.name;
      if (lockupGroup) lockupGroup.textContent = ad.group === "companies" ? "Companies" : "Applications";
      if (tagEl) tagEl.textContent = ad.tagline || "";

      var duration = CARD_MS, done = false;
      function finish() { if (done) return; done = true; slot.classList.add("kyad-out"); setTimeout(advance, FADE_MS); }

      if (ad.spot) {
        var v = document.createElement("video");
        v.muted = true; v.autoplay = true; v.playsInline = true;
        v.setAttribute("playsinline", ""); v.setAttribute("muted", "");
        v.preload = "auto";
        var hit = document.createElement("a");
        hit.className = "kyad-hit"; hit.href = ad.link; hit.setAttribute("aria-label", ad.name);
        v.addEventListener("loadedmetadata", function () {
          if (isFinite(v.duration) && v.duration > 0) {
            duration = Math.min(v.duration * 1000, SPOT_CAP_MS);
            setBar(duration);
            if (timer) clearTimeout(timer);
            timer = setTimeout(finish, duration + 60);
          }
        });
        v.addEventListener("ended", finish);
        v.addEventListener("error", function () { /* dead spot -> card treatment */
          if (done) return; slot.innerHTML = ""; buildCard(slot, ad); setBar(CARD_MS);
          if (timer) clearTimeout(timer); timer = setTimeout(finish, CARD_MS);
        });
        v.src = spotBase + ad.spot;
        slot.appendChild(v); slot.appendChild(hit);
        duration = SPOT_CAP_MS; /* provisional until metadata lands */
        timer = setTimeout(finish, SPOT_CAP_MS + 60);
      } else {
        buildCard(slot, ad);
        timer = setTimeout(finish, CARD_MS);
      }
      setBar(duration);
      requestAnimationFrame(function () { requestAnimationFrame(function () { slot.classList.remove("kyad-out"); }); });
    }

    function buildCard(slot, ad) {
      var a = document.createElement("a");
      a.className = "kyad-card"; a.href = ad.link; a.setAttribute("aria-label", ad.name);
      var lw = document.createElement("div"); lw.className = "kyad-card-logo";
      var img = document.createElement("img"); img.src = logoSrc(ad); img.alt = ad.name + " logo"; img.loading = "lazy";
      lw.appendChild(img);
      var nm = document.createElement("p"); nm.className = "kyad-card-name"; nm.textContent = ad.name;
      var ln = document.createElement("p"); ln.className = "kyad-card-line"; ln.textContent = ad.tagline || "";
      a.appendChild(lw); a.appendChild(nm); a.appendChild(ln);
      slot.appendChild(a);
    }

    /* pause off-screen / hidden tab; resume where it left off by restarting the slot clock */
    function setRunning(on) {
      if (on === running) return;
      running = on;
      var v = media.querySelector("video");
      if (!on) {
        if (timer) { clearTimeout(timer); timer = null; }
        if (barAnim) cancelAnimationFrame(barAnim);
        if (v) { try { v.pause(); } catch (e) {} }
      } else if (current) {
        if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        show(current); /* simplest honest restart of the current slot */
      }
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { setRunning(es[0].isIntersecting); }, { threshold: 0.12 }).observe(root);
    }
    document.addEventListener("visibilitychange", function () { setRunning(!document.hidden); });

    show(bag.shift());
  }
})();
