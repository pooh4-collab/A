/* AI Infra & Semiconductor Weekly — interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var body = document.body;
  var BASE = body.getAttribute("data-base") || "";
  var CURRENT_DATE = body.getAttribute("data-date") || "";

  /* ---------- 1. Issue archive (dropdown) ---------- */
  var FALLBACK_ISSUES = window.__ISSUES__ || [];
  var select = document.getElementById("issueSelect");

  function renderIssues(list) {
    if (!select || !Array.isArray(list) || !list.length) return;
    var sorted = list.slice().sort(function (a, b) {
      return String(b.date).localeCompare(String(a.date));
    });
    select.innerHTML = "";
    sorted.forEach(function (it) {
      var opt = document.createElement("option");
      opt.value = it.path || ("issues/" + it.date + ".html");
      var label = it.date + " · " + (it.period || "");
      opt.textContent = label;
      if (it.date === CURRENT_DATE) opt.selected = true;
      select.appendChild(opt);
    });
    select.disabled = false;
  }

  if (select) {
    select.disabled = true;
    renderIssues(FALLBACK_ISSUES);
    if (window.fetch) {
      fetch(BASE + "issues/index.json", { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (data) { renderIssues(data); })
        .catch(function () { /* fallback already rendered */ });
    }
    select.addEventListener("change", function () {
      var target = select.value;
      if (!target) return;
      // On an archive page, sibling issues live in the same folder.
      var here = body.getAttribute("data-page") || "index";
      if (here === "archive" && target.indexOf("issues/") === 0) {
        window.location.href = target.slice("issues/".length);
        return;
      }
      window.location.href = BASE + target;
    });
  }

  /* ---------- 2. News tag filter ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".filter-chip[data-filter]"));
  var newsCards = Array.prototype.slice.call(document.querySelectorAll(".news-card"));
  var countEl = document.getElementById("newsCount");
  var emptyEl = document.getElementById("newsEmpty");

  function applyFilter(filter) {
    var shown = 0;
    newsCards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      var match = filter === "all" || tags.indexOf(filter) !== -1;
      card.hidden = !match;
      if (match) shown++;
    });
    chips.forEach(function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-filter") === filter ? "true" : "false");
    });
    if (countEl) countEl.textContent = shown + " / " + newsCards.length + "건";
    if (emptyEl) emptyEl.classList.toggle("show", shown === 0);
    try {
      var url = new URL(window.location.href);
      if (filter === "all") url.searchParams.delete("tag");
      else url.searchParams.set("tag", filter);
      window.history.replaceState(null, "", url.toString());
    } catch (e) { /* ignore */ }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      applyFilter(chip.getAttribute("data-filter"));
    });
  });

  if (chips.length) {
    var initial = "all";
    try {
      var q = new URLSearchParams(window.location.search).get("tag");
      var valid = chips.some(function (c) { return c.getAttribute("data-filter") === q; });
      if (q && valid) initial = q;
    } catch (e) { /* ignore */ }
    applyFilter(initial);
  }

  /* ---------- 3. Copy buttons ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (err) { reject(err); }
    });
  }

  function flash(btn, ok) {
    var label = btn.querySelector(".copy-label");
    var original = btn.getAttribute("data-original-label") || (label ? label.textContent : "");
    btn.setAttribute("data-original-label", original);
    btn.classList.toggle("copied", !!ok);
    if (label) label.textContent = ok ? "복사됨 ✓" : "복사 실패";
    clearTimeout(btn._t);
    btn._t = setTimeout(function () {
      btn.classList.remove("copied");
      if (label) label.textContent = original;
    }, 1600);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy-target]"), function (btn) {
    btn.addEventListener("click", function () {
      var sel = btn.getAttribute("data-copy-target");
      var mode = btn.getAttribute("data-copy-mode") || "text";
      var text = "";
      if (mode === "lines") {
        var els = document.querySelectorAll(sel);
        text = Array.prototype.map.call(els, function (el) {
          return el.innerText.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim();
        }).join("\n");
        if (btn.hasAttribute("data-copy-prefix")) {
          text = Array.prototype.map.call(els, function (el, i) {
            return (i + 1) + ". " + el.innerText.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim();
          }).join("\n");
        }
      } else {
        var node = document.querySelector(sel);
        if (!node) return;
        text = (node.innerText || node.textContent || "").trim();
      }
      copyText(text).then(function () { flash(btn, true); }, function () { flash(btn, false); });
    });
  });

  /* ---------- 4. Quick-nav scroll-spy ---------- */
  var qlinks = Array.prototype.slice.call(document.querySelectorAll(".qnav-link"));
  var sections = qlinks.map(function (l) {
    var id = l.getAttribute("href").slice(1);
    return document.getElementById(id);
  }).filter(Boolean);

  function setActive(id) {
    qlinks.forEach(function (l) {
      l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { setActive(sections[i].id); return; }
      }
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
    setActive(sections[0].id);
  }

  /* ---------- 5. Back to top ---------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle("show", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 6. Print helper: expand <details> ---------- */
  var openedForPrint = [];
  window.addEventListener("beforeprint", function () {
    openedForPrint = [];
    Array.prototype.forEach.call(document.querySelectorAll("details"), function (d) {
      if (!d.open) { d.open = true; openedForPrint.push(d); }
    });
  });
  window.addEventListener("afterprint", function () {
    openedForPrint.forEach(function (d) { d.open = false; });
    openedForPrint = [];
  });

  var printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }
})();
