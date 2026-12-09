(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---- Header: état au scroll ---- */
  var header = document.querySelector(".entete");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Menu mobile ---- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
  }

  /* ---- Ouvert / fermé (heure de Paris) ---- */
  // Horaires : tous les jours 11:00–14:00 et 18:00–22:00
  var SLOTS = [[11 * 60, 14 * 60], [18 * 60, 22 * 60]];
  function parisNow() {
    try {
      var parts = new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23"
      }).formatToParts(new Date());
      var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
      var days = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
      return { minutes: parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10), day: days.indexOf(get("weekday")) };
    } catch (e) {
      var d = new Date();
      return { minutes: d.getHours() * 60 + d.getMinutes(), day: d.getDay() };
    }
  }
  function fmt(m) { var h = Math.floor(m / 60), mm = m % 60; return h + "h" + (mm ? String(mm).padStart(2, "0") : ""); }

  var now = parisNow();
  var status = { open: false, text: "" };
  for (var i = 0; i < SLOTS.length; i++) {
    if (now.minutes >= SLOTS[i][0] && now.minutes < SLOTS[i][1]) {
      status = { open: true, text: "Ouvert · jusqu'à " + fmt(SLOTS[i][1]) };
      break;
    }
  }
  if (!status.open) {
    var next = SLOTS.find(function (s) { return now.minutes < s[0]; });
    status.text = next ? "Fermé · ouvre à " + fmt(next[0]) : "Fermé · ouvre demain à " + fmt(SLOTS[0][0]);
  }
  document.querySelectorAll("[data-open-status]").forEach(function (el) {
    el.textContent = status.text;
    el.classList.add(status.open ? "is-open" : "is-closed");
  });
  var todayRow = document.querySelector('tr[data-day="' + now.day + '"]');
  if (todayRow) {
    todayRow.classList.add("is-today");
    var th = todayRow.querySelector("th");
    if (th) th.insertAdjacentHTML("beforeend", ' <span class="sr-only">(aujourd\'hui)</span>');
  }

  /* ---- Apparition au scroll ---- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el, idx) {
      el.style.transitionDelay = (Math.min(idx % 4, 3) * 70) + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Photo Chez Jannah : léger parallaxe ---- */
  var px = document.querySelector("[data-parallax]");
  if (px && !reduce) {
    var pxImg = px.querySelector("img"), ticking = false;
    var movePx = function () {
      ticking = false;
      var r = px.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      pxImg.style.setProperty("--px", (p * -5).toFixed(2) + "%");
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(movePx); } }, { passive: true });
    movePx();
  }

  /* ---- Bouton flottant : masqué quand la cible est visible ---- */
  var fab = document.querySelector(".appel-mobile");
  var fabHideTarget = document.querySelector("[data-fab-hide]");
  if (fab && fabHideTarget && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      fab.classList.toggle("is-hidden", entries[0].isIntersecting);
    }).observe(fabHideTarget);
  }

  /* ---- Page carte : catégorie active ---- */
  var catLinks = document.querySelectorAll(".rubriques a");
  if (catLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    catLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var setActive = function (id) {
      catLinks.forEach(function (a) {
        var on = a === byId[id];
        a.classList.toggle("is-active", on);
        if (on) {
          a.setAttribute("aria-current", "true");
          var list = a.closest("ul");
          if (list) list.scrollTo({ left: a.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
        } else {
          a.removeAttribute("aria-current");
        }
      });
    };
    var secIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) secIo.observe(sec);
    });
  }

  /* ---- Images : repli élégant si une photo ne charge pas ---- */
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    img.addEventListener("error", function () { img.style.visibility = "hidden"; }, { once: true });
  });

  /* ---- Carte : chargée seulement après consentement ---- */
  var MAP_KEY = "jannah-consent-carte";
  var mapBox = document.querySelector("[data-map]");
  if (mapBox) {
    var placeholderHTML = mapBox.innerHTML;
    var revokeWrap = document.querySelector("[data-map-revoke-wrap]");
    var store = {
      get: function () { try { return localStorage.getItem(MAP_KEY); } catch (e) { return null; } },
      set: function (v) { try { v ? localStorage.setItem(MAP_KEY, v) : localStorage.removeItem(MAP_KEY); } catch (e) {} }
    };
    var showMap = function (focus) {
      var frame = document.createElement("iframe");
      frame.src = mapBox.getAttribute("data-map-src");
      frame.title = mapBox.getAttribute("data-map-title");
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer";
      mapBox.innerHTML = "";
      mapBox.appendChild(frame);
      if (revokeWrap) revokeWrap.hidden = false;
      if (focus) frame.focus();
    };
    var showPlaceholder = function () {
      mapBox.innerHTML = placeholderHTML;
      if (revokeWrap) revokeWrap.hidden = true;
      var btn = mapBox.querySelector("[data-map-accept]");
      if (btn) btn.focus();
    };
    mapBox.addEventListener("click", function (e) {
      if (e.target.closest("[data-map-accept]")) { store.set("accepte"); showMap(true); }
    });
    var revokeBtn = document.querySelector("[data-map-revoke]");
    if (revokeBtn) revokeBtn.addEventListener("click", function () { store.set(null); showPlaceholder(); });
    if (store.get() === "accepte") showMap(false);
  }

  /* ---- Année du footer ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
