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
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      if (!open) return;

      if (e.key === "Escape") {
        var inside = navLinks.contains(document.activeElement);
        setMenu(false);
        if (inside) menuBtn.focus();
        return;
      }

      if (e.key !== "Tab") return;

      // The links sit before the button in the page, so steer Tab through them while the menu is open
      var links = navLinks.querySelectorAll("a");
      var first = links[0];
      var last = links[links.length - 1];
      var el = document.activeElement;

      if (!e.shiftKey && el === menuBtn) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && el === first) {
        e.preventDefault();
        menuBtn.focus();
      } else if (!e.shiftKey && el === last) {
        // Close the menu and carry on to the first control after the header
        e.preventDefault();
        setMenu(false);
        var all = document.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex='-1'])");
        for (var i = 0; i < all.length; i++) {
          if (!all[i].closest(".site-header") && all[i].offsetParent !== null && !all[i].classList.contains("skip-link")) {
            all[i].focus();
            break;
          }
        }
      }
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

/* Programs showcase: tabs with keyboard support and auto-advance */
(function () {
  var root = document.querySelector("[data-showcase]");
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CYCLE = 6000;
  var current = 0;
  var timer = null;
  var autoplay = !reduce;

  function select(i, focus) {
    current = (i + tabs.length) % tabs.length;
    tabs.forEach(function (tab, n) {
      var on = n === current;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      }
    });
    if (focus) tabs[current].focus();
    if (window.matchMedia("(max-width: 960px)").matches) {
      tabs[current].scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
    }
    restartProgress();
  }

  /* Restart the CSS progress line on the active tab */
  function restartProgress() {
    root.classList.remove("is-playing");
    void root.offsetWidth;
    if (autoplay) root.classList.add("is-playing");
  }

  function start() {
    stop();
    if (!autoplay) return;
    root.classList.remove("is-paused");
    timer = setInterval(function () { select(current + 1, false); }, CYCLE);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  tabs.forEach(function (tab, n) {
    tab.addEventListener("click", function () {
      autoplay = false; /* the visitor took control */
      root.classList.remove("is-playing");
      stop();
      select(n, false);
    });

    tab.addEventListener("keydown", function (e) {
      var keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) {
        e.preventDefault();
        autoplay = false;
        stop();
        select(current + keys[e.key], true);
      } else if (e.key === "Home") {
        e.preventDefault(); autoplay = false; stop(); select(0, true);
      } else if (e.key === "End") {
        e.preventDefault(); autoplay = false; stop(); select(tabs.length - 1, true);
      }
    });
  });

  /* Pause while the visitor is reading or interacting */
  root.addEventListener("pointerenter", function () {
    if (!autoplay) return;
    stop();
    root.classList.add("is-paused");
  });
  root.addEventListener("pointerleave", function () {
    if (autoplay) {
      /* resume from the start of the current item */
      restartProgress();
      start();
    }
  });

  /* Only run while the section is on screen */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { restartProgress(); start(); }
        else { stop(); }
      });
    }, { threshold: 0.35 }).observe(root);
  } else {
    restartProgress();
    start();
  }
})();

/* ---------- Day 5: success stories (tabs + gentle autoplay) and CTA spotlight ---------- */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var root = document.querySelector("[data-stories]");
  if (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) {
      return document.getElementById(t.getAttribute("aria-controls"));
    });
    var current = 0;
    var timer = null;
    var stopped = false;
    var DURATION = 7000;

    var select = function (i, focus) {
      current = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, n) {
        var on = n === current;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        panels[n].hidden = !on;
      });
      if (focus) tabs[current].focus();
      restartProgress();
    };

    var restartProgress = function () {
      if (!root.classList.contains("is-playing")) return;
      root.classList.remove("is-playing");
      void root.offsetWidth;
      root.classList.add("is-playing");
    };

    var start = function () {
      if (reduce || stopped || timer) return;
      root.classList.add("is-playing");
      restartProgress();
      timer = window.setInterval(function () {
        select(current + 1);
      }, DURATION);
    };

    var pause = function () {
      window.clearInterval(timer);
      timer = null;
      root.classList.remove("is-playing");
    };

    var stop = function () {
      stopped = true;
      pause();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        stop();
        select(i);
      });

      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = current + 1;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = current - 1;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        stop();
        select(next, true);
      });
    });

    root.addEventListener("pointerenter", pause);
    root.addEventListener("pointerleave", start);
    root.addEventListener("focusin", pause);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) start();
          else pause();
        });
      }, { threshold: 0.35 }).observe(root);
    } else {
      start();
    }
  }

  var band = document.querySelector(".cta-band");
  if (band && window.matchMedia("(hover: hover)").matches) {
    band.addEventListener("pointermove", function (e) {
      var r = band.getBoundingClientRect();
      band.style.setProperty("--mx", e.clientX - r.left + "px");
      band.style.setProperty("--my", e.clientY - r.top + "px");
    });
  }
})();

/* ---------- About: mission, vision, values fill in on scroll ---------- */
(function () {
  var root = document.querySelector("[data-mvv]");
  if (!root || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  root.classList.add("mvv-anim");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  root.querySelectorAll(".mvv-row").forEach(function (row) {
    io.observe(row);
  });
})();

/* ---------- Scroll reveals for [data-reveal] and [data-reveal-group] ---------- */
(function () {
  var items = document.querySelectorAll("[data-reveal], [data-reveal-group]");
  if (!items.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.documentElement.classList.add("reveal-on");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });

  items.forEach(function (el) {
    io.observe(el);
  });
})();

/* ---------- About: reasons display panel and counting numbers ---------- */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Reasons: the display panel follows the hovered row, or the row at the centre while scrolling */
  var reasons = document.querySelector("[data-reasons]");
  if (reasons) {
    var rows = Array.prototype.slice.call(reasons.querySelectorAll(".reason"));
    var panel = reasons.querySelector(".reasons-display");
    var num = panel.querySelector(".rd-num");
    var fact = panel.querySelector(".rd-fact");
    var caption = panel.querySelector(".rd-caption");
    var bar = panel.querySelector(".rd-bar span");
    var current = 0;
    var swapTimer = null;

    var activate = function (i) {
      if (i === current) return;
      current = i;
      rows.forEach(function (r, n) {
        r.classList.toggle("is-active", n === i);
      });
      bar.style.width = ((i + 1) / rows.length) * 100 + "%";
      num.textContent = ("0" + (i + 1)).slice(-2) + " / " + ("0" + rows.length).slice(-2);

      var swap = function () {
        fact.textContent = rows[i].getAttribute("data-fact");
        caption.textContent = rows[i].getAttribute("data-caption");
        panel.classList.remove("is-swapping");
      };
      window.clearTimeout(swapTimer);
      if (reduce) {
        swap();
      } else {
        panel.classList.add("is-swapping");
        swapTimer = window.setTimeout(swap, 200);
      }
    };

    rows.forEach(function (row, i) {
      row.addEventListener("pointerenter", function () {
        activate(i);
      });
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) activate(rows.indexOf(entry.target));
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      rows.forEach(function (row) {
        io.observe(row);
      });
    }
  }

  /* Numbers: count up once when the row scrolls into view */
  var numbers = document.querySelector("[data-numbers]");
  if (numbers && !reduce && "IntersectionObserver" in window) {
    var counters = Array.prototype.slice.call(numbers.querySelectorAll("[data-count]"));
    var run = function () {
      var start = null;
      var DURATION = 1400;
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / DURATION, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        counters.forEach(function (el) {
          var target = parseFloat(el.getAttribute("data-count"));
          var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
          el.textContent = (target * eased).toFixed(decimals);
        });
        if (p < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };

    var no = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          no.disconnect();
          run();
        }
      });
    }, { threshold: 0.4 });
    no.observe(numbers);
  }
})();

/* ---------- Programs: level filter ---------- */
(function () {
  var bar = document.querySelector("[data-filter]");
  if (!bar) return;

  var buttons = Array.prototype.slice.call(bar.querySelectorAll(".filter-btn"));
  var status = bar.querySelector(".filter-status");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".program-card"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var names = { all: "", beginner: "beginner ", intermediate: "intermediate ", advanced: "advanced " };

  var apply = function (level, updateHash) {
    if (!names.hasOwnProperty(level)) level = "all";
    var shown = 0;

    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-level") === level ? "true" : "false");
    });

    cards.forEach(function (card) {
      var levels = card.getAttribute("data-levels").split(" ");
      var match = level === "all" || levels.indexOf(level) !== -1;
      var wasHidden = card.hidden;
      card.hidden = !match;
      if (match) {
        shown++;
        if (wasHidden && !reduce) {
          card.classList.remove("is-entering");
          void card.offsetWidth;
          card.classList.add("is-entering");
        }
      }
    });

    var word = shown === 1 ? " program" : " programs";
    status.textContent = level === "all"
      ? "Showing all " + shown + word
      : "Showing " + shown + " " + names[level] + word.trim();

    if (updateHash && window.history && history.replaceState) {
      history.replaceState(null, "", level === "all" ? location.pathname : "#" + level);
    }
  };

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      apply(b.getAttribute("data-level"), true);
    });
  });

  /* Open with a level already chosen, e.g. programs.html#beginner */
  var fromHash = location.hash.replace("#", "");
  if (names.hasOwnProperty(fromHash) && fromHash !== "all") apply(fromHash, false);
})();

/* Day 10: Programs details index (scrollspy and progress bar) */
(function () {
  var root = document.querySelector("[data-details]");
  if (!root || !("IntersectionObserver" in window)) return;

  var links = Array.prototype.slice.call(root.querySelectorAll(".details-index a"));
  var blocks = links.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  });

  function setActive(i) {
    links.forEach(function (a, n) {
      var on = n === i;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
      if (blocks[n]) blocks[n].classList.toggle("is-current", on);
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) setActive(blocks.indexOf(e.target));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  blocks.forEach(function (b) { if (b) io.observe(b); });
  setActive(0);
})();

/* Day 11: Programs comparison (differences toggle and column highlight) */
(function () {
  var root = document.querySelector("[data-compare]");
  if (!root) return;

  var toggle = root.querySelector("[data-compare-diff]");
  var table = root.querySelector(".cmp-table");

  if (toggle) {
    toggle.addEventListener("change", function () {
      root.classList.toggle("is-diff", toggle.checked);
    });
  }

  if (table) {
    table.addEventListener("pointerover", function (e) {
      var cell = e.target.closest("td, th");
      if (!cell || !table.contains(cell)) return;
      var i = cell.cellIndex;
      var spans = cell.colSpan > 1;
      if (i > 0 && !spans) table.setAttribute("data-col", i);
      else table.removeAttribute("data-col");
    });
    table.addEventListener("pointerleave", function () {
      table.removeAttribute("data-col");
    });
  }
})();

/* Day 12: Programs enrolment picker (updates the enrol link and admissions email) */
(function () {
  var root = document.querySelector("[data-enrol]");
  if (!root) return;

  var go = root.querySelector("[data-enrol-go]");
  var name = root.querySelector("[data-enrol-name]");
  var mail = root.querySelector("[data-enrol-mail]");

  function update(input) {
    var label = input.getAttribute("data-name");
    if (go) {
      go.href = "contact.html?program=" + encodeURIComponent(input.value);
      go.classList.remove("is-swap");
      void go.offsetWidth;
      go.classList.add("is-swap");
    }
    if (name) name.textContent = label;
    if (mail) mail.href = "mailto:admissions@astraj.com?subject=" + encodeURIComponent("Enrolment: " + label);
  }

  root.addEventListener("change", function (e) {
    if (e.target.name === "enrol-program") update(e.target);
  });

  /* Coming from a program's "Ask about this program" or a #program link: preselect it */
  var hash = location.hash.replace("#", "").replace("-details", "");
  var match = hash && root.querySelector('input[value="' + hash + '"]');
  if (match) {
    match.checked = true;
    update(match);
  }
})();

/* Day 12: "Ask about this program" links jump to enrolment with that program selected */
(function () {
  document.addEventListener("click", function (e) {
    var link = e.target.closest("[data-enrol-pick]");
    if (!link) return;
    var input = document.querySelector('[data-enrol] input[value="' + link.getAttribute("data-enrol-pick") + '"]');
    if (!input) return;
    input.checked = true;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
})();

/* Day 13: Products, Business Management Suite module preview (tabs with gentle autoplay) */
(function () {
  document.querySelectorAll("[data-suite]").forEach(function (root) {

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
  var STEP = 4500;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 0;
  var timer = null;
  var visible = false;
  var userPicked = false;

  root.style.setProperty("--suite-step", STEP / 1000 + "s");

  function show(i, focus) {
    current = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, n) {
      var on = n === current;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      panels[n].hidden = !on;
      panels[n].classList.toggle("is-active", on);
    });
    if (focus) tabs[current].focus();
    restartTimerLine();
  }

  function restartTimerLine() {
    if (!root.classList.contains("is-playing")) return;
    root.classList.remove("is-playing");
    void root.offsetWidth;
    root.classList.add("is-playing");
  }

  function play() {
    if (reduce || timer || !visible || userPicked) return;
    root.classList.add("is-playing");
    timer = setInterval(function () { show(current + 1); }, STEP);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
    root.classList.remove("is-playing");
  }

  tabs.forEach(function (t, n) {
    t.addEventListener("click", function () { userPicked = true; stop(); show(n); });
    t.addEventListener("keydown", function (e) {
      var k = e.key;
      if (k === "ArrowRight" || k === "ArrowLeft" || k === "Home" || k === "End") {
        e.preventDefault();
        userPicked = true;
        stop();
        if (k === "ArrowRight") show(current + 1, true);
        else if (k === "ArrowLeft") show(current - 1, true);
        else if (k === "Home") show(0, true);
        else show(tabs.length - 1, true);
      }
    });
  });

  /* Pause while the pointer is over the preview; only play while it is on screen */
  root.addEventListener("pointerenter", stop);
  root.addEventListener("pointerleave", play);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) play(); else stop();
    }, { threshold: 0.4 }).observe(root);
  }
  });
})();

/* Day 14: Products tech stack, highlight a product column on hover */
(function () {
  var stack = document.querySelector("[data-stack]");
  if (!stack) return;
  stack.addEventListener("pointerover", function (e) {
    var cell = e.target.closest("[data-col]");
    if (cell) stack.setAttribute("data-col", cell.getAttribute("data-col"));
    else stack.removeAttribute("data-col");
  });
  stack.addEventListener("pointerleave", function () {
    stack.removeAttribute("data-col");
  });
})();

/* Day 16: Careers timeline, the line fills and steps light up while scrolling */
(function () {
  var path = document.querySelector("[data-path]");
  if (!path) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var steps = Array.prototype.slice.call(path.querySelectorAll(".path-step"));
  var queued = false;

  function update() {
    queued = false;
    var mark = window.innerHeight * 0.6;
    /* Read every position first, then write, so the page lays out only once */
    var boxes = steps.map(function (s) { return s.getBoundingClientRect(); });
    steps.forEach(function (s, i) {
      var p = (mark - boxes[i].top) / boxes[i].height;
      s.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(3));
      s.classList.toggle("is-reached", p >= 0);
    });
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  path.classList.add("is-live");
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  update();
})();

/* Day 17: Careers success stories carousel (buttons, counter, progress, arrow keys) */
(function () {
  var root = document.querySelector("[data-carousel]");
  if (!root) return;

  var track = root.querySelector(".cs-track");
  var slides = Array.prototype.slice.call(track.querySelectorAll(".cs-slide"));
  var prev = root.querySelector("[data-cs-prev]");
  var next = root.querySelector("[data-cs-next]");
  var now = root.querySelector("[data-cs-now]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var current = -1;
  var queued = false;

  function maxScroll() {
    return track.scrollWidth - track.clientWidth;
  }

  /* Where the track rests for each story (the last one lines up with the right edge) */
  function restAt(i) {
    return Math.min(slides[i].offsetLeft - slides[0].offsetLeft, maxScroll());
  }

  function update() {
    queued = false;
    var x = track.scrollLeft;
    var best = 0;
    slides.forEach(function (s, i) {
      if (Math.abs(restAt(i) - x) < Math.abs(restAt(best) - x)) best = i;
    });
    root.style.setProperty("--pos", maxScroll() > 0 ? (x / maxScroll()).toFixed(3) : 0);
    if (best === current) return;

    current = best;
    slides.forEach(function (s, i) {
      s.classList.toggle("is-current", i === current);
    });
    now.textContent = current + 1;

    /* A disabled button drops keyboard focus, so hand it to the other one first */
    var atStart = current === 0;
    var atEnd = current === slides.length - 1;
    var focused = document.activeElement;
    prev.disabled = atStart;
    next.disabled = atEnd;
    if (atStart && focused === prev) next.focus({ preventScroll: true });
    if (atEnd && focused === next) prev.focus({ preventScroll: true });
  }

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: restAt(i), behavior: reduce.matches ? "auto" : "smooth" });
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  prev.addEventListener("click", function () { go(current - 1); });
  next.addEventListener("click", function () { go(current + 1); });

  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") go(current + 1);
    else if (e.key === "ArrowLeft") go(current - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(slides.length - 1);
    else return;
    e.preventDefault();
  });

  /* Clicking the story that peeks in at the side brings it into view */
  slides.forEach(function (s, i) {
    s.addEventListener("click", function (e) {
      if (i === current) return;
      e.preventDefault();
      go(i);
    });
  });

  track.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  root.querySelector(".cs-controls").hidden = false;
  root.classList.add("is-ready");
  update();
})();

/* Day 18: Contact form, validation and a ready-made email (front end only, nothing is stored) */
(function () {
  var form = document.querySelector("[data-contact]");
  if (!form) return;

  var done = document.querySelector("[data-cf-done]");
  var status = form.querySelector(".cf-status");
  var toLink = form.querySelector("[data-cf-to]");
  var count = form.querySelector("[data-count-now]");
  var f = {
    name: form.elements.name,
    email: form.elements.email,
    phone: form.elements.phone,
    interest: form.elements.interest,
    message: form.elements.message
  };

  /* Each topic goes to the inbox that handles it */
  var inboxFor = function (topic) {
    if (/^(web|mobile|data|ui)/.test(topic)) return "admissions@astraj.com";
    if (topic === "internship" || topic === "job-placement") return "careers@astraj.com";
    return "info@astraj.com";
  };

  var rules = {
    name: function (v) {
      if (!v) return "Please enter your name.";
      if (v.length < 2) return "Please enter your full name.";
    },
    email: function (v) {
      if (!v) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please enter an email like name@example.com.";
    },
    phone: function (v) {
      if (!v) return;
      var digits = v.replace(/\D/g, "");
      if (!/^\+?[\d\s()-]+$/.test(v) || digits.length < 10 || digits.length > 15) {
        return "Please enter a phone number with 10 to 15 digits, or leave it empty.";
      }
    },
    interest: function (v) {
      if (!v) return "Please choose what you're interested in.";
    },
    message: function (v) {
      if (!v) return "Please write a message.";
      if (v.length < 10) return "Please add a little more detail (at least 10 characters).";
    }
  };

  function check(key) {
    var el = f[key];
    var msg = rules[key](el.value.trim()) || "";
    var err = document.getElementById(el.id + "-err");
    err.textContent = msg;
    if (msg) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
    if (!form.querySelector("[aria-invalid]")) status.textContent = "";
    return !msg;
  }

  /* Check a field when the visitor leaves it, and again as they fix it */
  Object.keys(f).forEach(function (key) {
    var el = f[key];
    el.addEventListener("blur", function () {
      if (el.value.trim() || el.hasAttribute("aria-invalid")) check(key);
    });
    el.addEventListener(key === "interest" ? "change" : "input", function () {
      if (el.hasAttribute("aria-invalid")) check(key);
    });
  });

  function updateInbox() {
    var to = inboxFor(f.interest.value);
    toLink.textContent = to;
    toLink.href = "mailto:" + to;
  }
  f.interest.addEventListener("change", updateInbox);

  function updateCount() {
    var n = f.message.value.length;
    count.textContent = n;
    count.parentNode.classList.toggle("is-near", n > 900);
  }
  f.message.addEventListener("input", updateCount);

  /* Arriving from "Ask about this product", "Apply", etc.: preselect that topic */
  var params = new URLSearchParams(location.search);
  var pre = params.get("program") || params.get("product") || params.get("career");
  if (pre && f.interest.querySelector('option[value="' + pre.replace(/[^a-z-]/g, "") + '"]')) {
    f.interest.value = pre;
  }
  updateInbox();
  updateCount();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = Object.keys(f).filter(function (key) { return !check(key); });
    if (bad.length) {
      status.textContent = bad.length === 1
        ? "Please fix the highlighted field."
        : "Please fix the " + bad.length + " highlighted fields.";
      f[bad[0]].focus();
      return;
    }
    status.textContent = "";

    var topic = f.interest.options[f.interest.selectedIndex].text;
    var to = inboxFor(f.interest.value);
    var body = [
      f.message.value.trim(),
      "",
      "Name: " + f.name.value.trim(),
      "Email: " + f.email.value.trim(),
      f.phone.value.trim() ? "Phone: " + f.phone.value.trim() : "",
      "Interested in: " + topic
    ].filter(function (line, i) { return line || i === 1; }).join("\n");

    window.location.href = "mailto:" + to +
      "?subject=" + encodeURIComponent("Website enquiry: " + topic) +
      "&body=" + encodeURIComponent(body);

    done.querySelector("[data-cf-done-to]").textContent = to;
    var link = done.querySelector("[data-cf-done-link]");
    link.textContent = to;
    link.href = "mailto:" + to;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });

  done.querySelector("[data-cf-again]").addEventListener("click", function () {
    done.hidden = true;
    form.hidden = false;
    f.message.focus();
  });
})();
