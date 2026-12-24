/* Health Options United — site behaviour (vanilla, no dependencies). */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header state on scroll ---------- */
  var header = $(".site-header");
  var onScrollHeader = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = $(".menu-toggle");
  var menu = $("#mobile-menu");
  if (toggle && menu) {
    var main = $("main");
    var footer = $(".site-footer");
    var setOpen = function (open, returnFocus) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      [main, footer].forEach(function (el) { if (el) { if (open) el.setAttribute("inert", ""); else el.removeAttribute("inert"); } });
      if (open) {
        var first = menu.querySelector("a");
        if (first) setTimeout(function () { first.focus(); }, 60);
      } else if (returnFocus) {
        toggle.focus();
      }
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true", true);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false, false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) setOpen(false, true);
      // keep focus inside header + menu while open
      if (e.key === "Tab" && menu.classList.contains("is-open")) {
        var items = [toggle].concat($$("a, button", menu));
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && menu.classList.contains("is-open")) setOpen(false, false);
    });
  }

  /* ---------- Branded Ask Emily chat launcher ---------- */
  var configureChatLauncher = function () {
    var widget = $("chat-widget");
    var shadow = widget && widget.shadowRoot;
    if (!shadow) return false;

    if (!shadow.querySelector("style[data-hou-chat-launcher]")) {
      var style = document.createElement("style");
      style.setAttribute("data-hou-chat-launcher", "");
      style.textContent = [
        "#lc_text-widget--btn { display:flex!important; align-items:center!important; justify-content:space-between!important; gap:10px!important; box-sizing:border-box!important; width:auto!important; height:50px!important; padding:4px 5px 4px 16px!important; border:1px solid rgba(255,255,255,.75)!important; border-radius:25px!important; background:rgba(255,255,255,.6)!important; -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px); box-shadow:0 6px 16px rgba(0,0,0,.18)!important; }",
        "#lc_text-widget--btn[aria-label='Select to open the chat widget'] { transform-origin:50% -14px; animation:hou-chat-dangle 3.6s ease-in-out infinite; }",
        "#lc_text-widget--btn .icon.active { position:static!important; order:2; display:flex!important; flex:0 0 38px!important; align-items:center!important; justify-content:center!important; width:38px!important; height:38px!important; margin:0!important; border-radius:50%!important; background:#527d25!important; }",
        "#lc_text-widget--btn .icon.active svg { display:none!important; }",
        "#lc_text-widget--btn .icon.active::after { content:''; display:block; width:20px; height:20px; background:center/contain no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 8V4m-2 0h4'/%3E%3Crect x='4' y='8' width='16' height='12' rx='2'/%3E%3Cpath d='M2 12h2m16 0h2M9 13h.01M15 13h.01M9 17h6'/%3E%3C/svg%3E\"); }",
        ".hou-chat-label { order:1; color:#1b3606; font:600 13px/1.2 Arial,sans-serif; white-space:nowrap; }",
        "#lc_text-widget--btn[aria-label='Select to close the chat widget'] .icon.active::after { background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E\"); }",
        "#lc_text-widget--btn[aria-label='Select to open the chat widget'] .hou-chat-label__close, #lc_text-widget--btn[aria-label='Select to close the chat widget'] .hou-chat-label__open { display:none; }",
        "#lc_text-widget--btn:focus-visible { outline:3px solid #002c52!important; outline-offset:3px!important; }",
        "@keyframes hou-chat-dangle { 0%,100% { transform:rotate(-3deg); } 50% { transform:rotate(3deg); } }",
        "#lc_text-widget--btn[aria-label='Select to open the chat widget']:hover, #lc_text-widget--btn[aria-label='Select to open the chat widget']:focus-visible { animation-play-state:paused; }",
        "@media (prefers-reduced-motion: reduce) { #lc_text-widget--btn[aria-label='Select to open the chat widget'] { animation:none; } }"
      ].join("\n");
      shadow.appendChild(style);
    }

    var decorateButton = function () {
      var button = shadow.querySelector("#lc_text-widget--btn");
      if (!button) return false;
      if (!button.querySelector(".hou-chat-label")) {
        var label = document.createElement("span");
        label.className = "hou-chat-label";
        label.innerHTML = '<span class="hou-chat-label__open">Hey There!</span><span class="hou-chat-label__close">Close</span>';
        label.setAttribute("aria-hidden", "true");
        button.appendChild(label);
      }
      return true;
    };

    if (!decorateButton()) {
      var shadowObserver = new MutationObserver(function () {
        if (decorateButton()) shadowObserver.disconnect();
      });
      shadowObserver.observe(shadow, { childList: true, subtree: true });
    }
    return true;
  };
  if (!configureChatLauncher()) {
    var chatWidgetObserver = new MutationObserver(function () {
      if (configureChatLauncher()) chatWidgetObserver.disconnect();
    });
    chatWidgetObserver.observe(document.documentElement, { childList: true, subtree: true });
  }

  /* ---------- Persistent quote survey dialog ---------- */
  var quoteDialog = $("#quote");
  if (quoteDialog && typeof quoteDialog.showModal === "function") {
    var quoteFrame = $("#mLT99RzR4zJM2e0s0R0w", quoteDialog);
    var quoteClose = $("[data-quote-close]", quoteDialog);
    var quoteReturnFocus = null;
    var quoteTriggers = $$('[data-quote-open], a[href="#quote"]');

    var openQuoteDialog = function (trigger) {
      if (quoteDialog.open) return;
      if (menu && menu.classList.contains("is-open") && toggle) toggle.click();
      quoteReturnFocus = trigger && menu && menu.contains(trigger) ? toggle : trigger;
      quoteDialog.showModal();
      document.body.classList.add("quote-dialog-open");
      window.requestAnimationFrame(function () {
        if (quoteFrame) quoteFrame.focus();
        else if (quoteClose) quoteClose.focus();
      });
    };

    quoteTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        openQuoteDialog(trigger);
      });
    });

    if (quoteClose) quoteClose.addEventListener("click", function () { quoteDialog.close(); });
    quoteDialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      quoteDialog.close();
    });
    quoteDialog.addEventListener("click", function (event) {
      if (event.target === quoteDialog) quoteDialog.close();
    });
    quoteDialog.addEventListener("close", function () {
      document.body.classList.remove("quote-dialog-open");
      if (quoteReturnFocus && quoteReturnFocus.isConnected) quoteReturnFocus.focus();
      quoteReturnFocus = null;
    });
    quoteDialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        quoteDialog.close();
        return;
      }
      if (event.key !== "Tab") return;
      var items = $$('button:not([disabled]), a[href], iframe[tabindex="0"]', quoteDialog)
        .filter(function (el) { return el.getClientRects().length > 0; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    var openQuoteFromHash = function () {
      if (window.location.hash === "#quote") openQuoteDialog(null);
    };
    openQuoteFromHash();
    window.addEventListener("hashchange", openQuoteFromHash);
    window.addEventListener("load", openQuoteFromHash, { once: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if (reveals.length && "IntersectionObserver" in window && !reduceMotion) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); ro.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Scroll-spy (home nav + document TOC) ---------- */
  function spy(links, attr) {
    var map = links.map(function (a) {
      var id = decodeURIComponent((a.getAttribute("href") || "").split("#")[1] || "");
      return { a: a, el: id ? document.getElementById(id) : null };
    }).filter(function (m) { return m.el; });
    if (!map.length) return;
    var update = function () {
      var y = window.scrollY + window.innerHeight * 0.3;
      var current = null;
      map.forEach(function (m) { if (m.el.getBoundingClientRect().top + window.scrollY <= y) current = m; });
      map.forEach(function (m) {
        if (m === current) m.a.setAttribute("aria-current", attr); else m.a.removeAttribute("aria-current");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }
  spy($$('.primary-nav a[href*="#"]'), "location");
  spy($$(".toc a"), "true");

  /* ---------- Reading progress ---------- */
  var progress = $(".progress");
  var article = $(".prose");
  if (progress && article) {
    var setRead = function () {
      var r = article.getBoundingClientRect();
      var total = r.height - window.innerHeight * 0.6;
      var p = Math.min(1, Math.max(0, -r.top / (total > 0 ? total : 1)));
      progress.style.setProperty("--read", p.toFixed(4));
    };
    setRead();
    window.addEventListener("scroll", setRead, { passive: true });
    window.addEventListener("resize", setRead);
  }

  /* ---------- FAQ accordion ---------- */
  $$(".acc-trigger").forEach(function (btn) {
    var item = btn.closest(".acc-item");
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    var set = function (open) {
      btn.setAttribute("aria-expanded", String(open));
      item.classList.toggle("is-open", open);
      if (panel) { if (open) panel.removeAttribute("hidden"); }
    };
    // Closed panels carry [hidden] so screen readers skip them.
    if (panel && btn.getAttribute("aria-expanded") === "false") panel.setAttribute("hidden", "");
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      if (open && panel) {
        panel.removeAttribute("hidden");
        void panel.offsetHeight; // force reflow so the collapsed state is registered before animating open
        set(true);
      } else {
        set(false);
        if (panel) setTimeout(function () {
          if (btn.getAttribute("aria-expanded") === "false") panel.setAttribute("hidden", "");
        }, reduceMotion ? 0 : 520);
      }
    });
  });

  /* ---------- Carrier marquee pause / play (WCAG 2.2.2) ---------- */
  var marquee = $(".marquee");
  var mToggle = $(".marquee__toggle");
  if (marquee && mToggle) {
    mToggle.addEventListener("click", function () {
      var paused = marquee.classList.toggle("is-paused");
      mToggle.setAttribute("aria-pressed", String(paused));
      $(".label", mToggle).textContent = paused ? "Play logos" : "Pause logos";
      $(".i-pause", mToggle).style.display = paused ? "none" : "";
      $(".i-play", mToggle).style.display = paused ? "" : "none";
    });
  }

  /* ---------- How-it-works: line draws with scroll ---------- */
  var steps = $(".steps");
  if (steps && !reduceMotion) {
    var drawLine = function () {
      var r = steps.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      steps.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    drawLine();
    window.addEventListener("scroll", drawLine, { passive: true });
    window.addEventListener("resize", drawLine);
  }

  /* ---------- Office hours: live open / closed (America/New_York) ---------- */
  // Hours from the site: Mon to Sat, 10:00am to 8:00pm ET. Closed on Sunday.
  var statusEls = $$("[data-open-status]");
  if (statusEls.length && window.Intl && Intl.DateTimeFormat) {
    var renderStatus = function () {
      var parts;
      try {
        parts = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23"
        }).formatToParts(new Date());
      } catch (e) { return; }
      var get = function (t) { var p = parts.filter(function (x) { return x.type === t; })[0]; return p ? p.value : ""; };
      var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      var names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      var d = days.indexOf(get("weekday"));
      var mins = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
      var open = d >= 1 && d <= 6 && mins >= 600 && mins < 1200;
      var text;
      if (open) {
        text = "Open now · until 8:00pm ET";
      } else {
        var next = d;
        if (d >= 1 && d <= 6 && mins < 600) next = d; // later today
        else { next = (d + 1) % 7; if (next === 0) next = 1; }
        text = "Closed now · opens " + (next === d ? "today" : names[next]) + " at 10:00am ET";
      }
      statusEls.forEach(function (el) {
        el.textContent = text;
        el.classList.toggle("is-open", open);
        el.classList.toggle("is-closed", !open);
        el.hidden = false;
      });
    };
    renderStatus();
    setInterval(renderStatus, 60000);
  }

  /* ---------- Mobile action bar ---------- */
  var bar = $(".action-bar");
  if (bar) {
    document.body.classList.add("has-action-bar");
    var quote = $("#quote");
    var quoteVisible = false;
    if (quote && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { quoteVisible = en[0].isIntersecting; updateBar(); }, { threshold: 0.15 }).observe(quote);
    }
    var updateBar = function () {
      bar.classList.toggle("is-visible", window.scrollY > 420 && !quoteVisible);
    };
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
  }
})();
