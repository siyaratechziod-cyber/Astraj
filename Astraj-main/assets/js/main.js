/* Astraj redesign: shared behaviour */
(function () {
  var root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("astraj-theme", next);
      } catch (e) {
        /* storage unavailable: theme still changes for this visit */
      }
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menuToggle");
  var navLinks = document.getElementById("navLinks");

  function setMenu(open) {
    if (!menuBtn || !navLinks) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navLinks.classList.toggle("is-open", open);
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });

    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav")) setMenu(false);
    });
  }

  /* ---------- Header border on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* Pause SVG (SMIL) motion for visitors who prefer reduced motion */
(function () {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll("svg.topo").forEach(function (svg) {
    if (svg.pauseAnimations) {
      svg.pauseAnimations();
      svg.setCurrentTime(0);
    }
  });
})();

/* Cursor-follow spotlight on cards */
(function () {
  document.querySelectorAll(".pillar").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
})();

/* Hero grid spotlight that follows the cursor */
(function () {
  var hero = document.querySelector(".hero");
  var bg = hero && hero.querySelector(".hero-bg");
  if (!hero || !bg || !window.matchMedia("(hover: hover)").matches) return;

  hero.addEventListener("pointermove", function (e) {
    var r = hero.getBoundingClientRect();
    bg.style.setProperty("--hx", (e.clientX - r.left) + "px");
    bg.style.setProperty("--hy", (e.clientY - r.top) + "px");
    hero.classList.add("is-lit");
  });

  hero.addEventListener("pointerleave", function () {
    hero.classList.remove("is-lit");
  });
})();
