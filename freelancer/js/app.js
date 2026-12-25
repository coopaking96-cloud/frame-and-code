/* =========================================================================
   김서연 · 브랜드 전략가 / 강사 — 05-freelancer-profile 앱 스크립트
   (Vanilla JS · 외부 라이브러리 없음)
   -------------------------------------------------------------------------
   js/config.js 의 값을 읽어 화면을 채우고, 프로젝트 필터 · 상세 모달 ·
   FAQ 아코디언 · 이메일 복사 · 모바일 메뉴 같은 인터랙션을 담당합니다.
   일반적으로 이 파일은 수정하지 않아도 됩니다. (내용은 config.js 에서!)
   ========================================================================= */
(function () {
  "use strict";

  var cfg = window.PROFILE_CONFIG;
  if (!cfg) { console.error("[PROFILE] js/config.js 를 먼저 불러와 주세요."); return; }

  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function get(path) {
    return path.split(".").reduce(function (o, k) { return (o == null ? undefined : o[k]); }, cfg);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  /* ── 0. 테마 색상 적용 ─────────────────────────────────────────────── */
  function applyTheme() {
    var t = cfg.theme || {};
    var map = {
      primary: "--c-primary", primaryDeep: "--c-primary-deep", accent: "--c-accent",
      accentSoft: "--c-accent-soft", bg: "--c-bg", surface: "--c-surface",
      ink: "--c-ink", muted: "--c-muted", line: "--c-line",
    };
    Object.keys(map).forEach(function (k) {
      if (t[k]) document.documentElement.style.setProperty(map[k], t[k]);
    });
    // 브라우저 탭 제목 · 검색 설명 · 테마 색
    var m = cfg.meta || {};
    if (m.title) document.title = m.title;
    if (m.description) {
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", m.description);
    }
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc && t.bg) tc.setAttribute("content", t.bg);
  }

  /* ── 1. data-bind 텍스트 ────────────────────────────────────────────── */
  function bindText() {
    $$("[data-bind]").forEach(function (el) {
      var v = get(el.getAttribute("data-bind"));
      if (v != null) el.textContent = v;
    });
  }

  /* ── 2. 상단 · 하단 메뉴 ────────────────────────────────────────────── */
  function renderNav() {
    var html = (cfg.nav || []).map(function (n) {
      return '<a href="#' + esc(n.id) + '" data-nav>' + esc(n.label) + "</a>";
    }).join("");
    var nav = $("#primary-nav");
    if (nav) nav.innerHTML = html;
    var fnav = $("#footer-nav");
    if (fnav) fnav.innerHTML = html;
  }

  /* ── 3. 히어로 ──────────────────────────────────────────────────────── */
  function renderHero() {
    var h = cfg.hero || {};
    var img = $("#hero-image");
    if (img && h.image) { img.src = h.image; img.alt = h.imageAlt || ""; }
    var tags = $("#hero-tags");
    if (tags) tags.innerHTML = (h.tags || []).map(function (t) { return '<li class="chip">' + esc(t) + "</li>"; }).join("");
    var stats = $("#hero-stats");
    if (stats) {
      stats.innerHTML = (h.stats || []).map(function (s) {
        return '<div class="stat"><dt class="stat-value">' + esc(s.value) + '</dt><dd class="stat-label">' + esc(s.label) + "</dd></div>";
      }).join("");
    }
  }

  /* ── 4. 핵심 역량 / 서비스 카드 ─────────────────────────────────────── */
  function renderServices() {
    var el = $("#service-grid");
    if (!el) return;
    var s = cfg.services || {};
    el.innerHTML = (s.items || []).map(function (it) {
      return '<article class="service-card">' +
        '<div class="service-top">' +
          '<span class="service-index">' + esc(it.index || "") + "</span>" +
          '<span class="service-icon">' + icon(it.icon || "compass") + "</span>" +
        "</div>" +
        '<h3 class="service-title">' + esc(it.title) + "</h3>" +
        '<p class="service-en">' + esc(it.en || "") + "</p>" +
        '<p class="service-desc">' + esc(it.desc || "") + "</p>" +
        '<ul class="service-points">' + (it.points || []).map(function (p) {
          return "<li>" + icon("check") + "<span>" + esc(p) + "</span></li>";
        }).join("") + "</ul>" +
        '<p class="service-for"><span>' + esc(s.forLabel || "이런 분께 추천") + "</span>" + esc(it.for || "") + "</p>" +
      "</article>";
    }).join("");
  }

  /* ── 5. 경력 · 강의 이력 타임라인 ───────────────────────────────────── */
  function renderTimeline() {
    var el = $("#timeline");
    if (!el) return;
    el.innerHTML = ((cfg.experience && cfg.experience.items) || []).map(function (it) {
      var kind = it.type === "강의" ? "lecture" : "career";
      return '<li class="timeline-item">' +
        '<div class="tl-side"><span class="tl-year">' + esc(it.year) + '</span></div>' +
        '<span class="tl-dot" aria-hidden="true"></span>' +
        '<div class="tl-body">' +
          '<span class="tl-type tl-type-' + kind + '">' + esc(it.type || "경력") + "</span>" +
          '<h3 class="tl-title">' + esc(it.title) + "</h3>" +
          (it.org ? '<p class="tl-org">' + esc(it.org) + "</p>" : "") +
          '<p class="tl-desc">' + esc(it.desc || "") + "</p>" +
        "</div>" +
      "</li>";
    }).join("");
  }

  /* ── 6. 프로젝트 필터 + 카드 + 상세 모달 ────────────────────────────── */
  var projectFilter = "all";
  var pmList = [], pmIndex = 0, pmLastFocus = null;

  function projectCatLabel(id) {
    var f = ((cfg.projects && cfg.projects.filters) || []).filter(function (x) { return x.id === id; })[0];
    return f ? f.label : id;
  }
  function filteredProjects() {
    var items = (cfg.projects && cfg.projects.items) || [];
    return projectFilter === "all" ? items.slice() : items.filter(function (it) { return it.category === projectFilter; });
  }

  function renderProjectFilters() {
    var el = $("#project-filters");
    if (!el) return;
    var items = (cfg.projects && cfg.projects.items) || [];
    var filters = (cfg.projects && cfg.projects.filters) || [];
    el.innerHTML = filters.map(function (f) {
      var count = f.id === "all" ? items.length : items.filter(function (it) { return it.category === f.id; }).length;
      var on = f.id === projectFilter;
      return '<button type="button" class="filter-btn' + (on ? " is-active" : "") + '" data-filter="' + esc(f.id) + '"' +
        ' aria-pressed="' + on + '">' + esc(f.label) + '<span class="filter-count">' + count + "</span></button>";
    }).join("");
    $$(".filter-btn", el).forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (projectFilter === btn.getAttribute("data-filter")) return;
        projectFilter = btn.getAttribute("data-filter");
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    var el = $("#project-grid");
    if (!el) return;
    var list = filteredProjects();
    var countEl = $("#project-count");
    if (countEl) countEl.textContent = list.length + ((cfg.projects && cfg.projects.countUnit) || "개 프로젝트");

    el.innerHTML = list.map(function (p, i) {
      return '<article class="project-card" style="--i:' + i + '">' +
        '<div class="project-media">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' 프로젝트 커버" width="1000" height="719" loading="lazy">' +
          '<span class="project-cat">' + esc(projectCatLabel(p.category)) + "</span>" +
        "</div>" +
        '<div class="project-body">' +
          '<p class="project-meta"><span>' + esc(p.year || "") + "</span><span>" + esc(p.client || "") + "</span></p>" +
          '<h3 class="project-title">' + esc(p.title) + "</h3>" +
          '<p class="project-summary">' + esc(p.summary || "") + "</p>" +
          '<span class="project-more">자세히 보기' + icon("arrow") + "</span>" +
        "</div>" +
        '<button type="button" class="project-stretch" data-project="' + esc(p.id) + '" aria-label="' + esc(p.title) + ' 프로젝트 자세히 보기"></button>' +
      "</article>";
    }).join("");

    $$(".project-stretch", el).forEach(function (btn) {
      btn.addEventListener("click", function () { openProject(btn.getAttribute("data-project"), btn); });
    });
  }

  function showProject(i) {
    if (!pmList.length) return;
    pmIndex = (i + pmList.length) % pmList.length;
    var p = pmList[pmIndex];
    var img = $("#pm-image");
    img.src = p.image; img.alt = p.title + " 프로젝트 이미지";
    $("#pm-cat").textContent = projectCatLabel(p.category);
    $("#pm-count").textContent = (pmIndex + 1) + " / " + pmList.length;
    $("#pm-title").textContent = p.title;
    $("#pm-client").textContent = p.client || "";
    $("#pm-period").textContent = p.period || p.year || "-";
    $("#pm-role").textContent = p.role || "-";
    $("#pm-summary").textContent = p.summary || "";
    $("#pm-desc").textContent = p.desc || "";
    $("#pm-deliverables").innerHTML = (p.deliverables || []).map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");
    $("#pm-results").innerHTML = (p.results || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");
    $("#pm-tags").innerHTML = (p.tags || []).map(function (t) { return '<li class="chip">' + esc(t) + "</li>"; }).join("");
  }

  function openProject(id, trigger) {
    var modal = $("#project-modal");
    if (!modal) return;
    var all = (cfg.projects && cfg.projects.items) || [];
    var list = filteredProjects();
    var idx = list.map(function (p) { return p.id; }).indexOf(id);
    if (idx === -1) { list = all; idx = all.map(function (p) { return p.id; }).indexOf(id); }
    if (idx === -1) { list = all; idx = 0; }
    pmList = list;
    pmLastFocus = trigger || document.activeElement;
    showProject(idx);
    modal.hidden = false;
    document.body.classList.add("is-locked");
    var closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeProject() {
    var modal = $("#project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    if (pmLastFocus && typeof pmLastFocus.focus === "function") pmLastFocus.focus();
  }

  function initProjectModal() {
    var modal = $("#project-modal");
    if (!modal) return;
    $$("[data-pm-close]", modal).forEach(function (el) { el.addEventListener("click", closeProject); });
    $("#pm-prev").addEventListener("click", function () { showProject(pmIndex - 1); });
    $("#pm-next").addEventListener("click", function () { showProject(pmIndex + 1); });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeProject(); }
      if (e.key === "ArrowLeft")  showProject(pmIndex - 1);
      if (e.key === "ArrowRight") showProject(pmIndex + 1);
      if (e.key === "Tab") {
        var focusable = $$('button, [href], [tabindex]:not([tabindex="-1"])', modal).filter(function (el) {
          return !el.disabled && el.offsetParent !== null;
        });
        if (!focusable.length) return;
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ── 7. FAQ 아코디언 ────────────────────────────────────────────────── */
  function initFaq() {
    var el = $("#faq-list");
    if (!el) return;
    var items = (cfg.faq && cfg.faq.items) || [];
    el.innerHTML = items.map(function (it, i) {
      return '<div class="faq-item">' +
        '<h3 class="faq-q-wrap"><button type="button" class="faq-q" id="faq-q-' + i + '" aria-expanded="false" aria-controls="faq-a-' + i + '">' +
          '<span class="faq-mark" aria-hidden="true">Q</span><span class="faq-q-text">' + esc(it.q) + "</span>" + icon("plus", "faq-icon") +
        "</button></h3>" +
        '<div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '" hidden>' +
          '<p>' + esc(it.a) + "</p>" +
        "</div>" +
      "</div>";
    }).join("");

    var buttons = $$(".faq-q", el);
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var panel = item.querySelector(".faq-a");
        var isOpen = btn.getAttribute("aria-expanded") === "true";
        // 한 번에 하나만 열리는 아코디언
        buttons.forEach(function (b) {
          if (b === btn) return;
          b.setAttribute("aria-expanded", "false");
          var otherItem = b.closest(".faq-item");
          otherItem.classList.remove("is-open");
          var otherPanel = otherItem.querySelector(".faq-a");
          if (otherPanel) otherPanel.hidden = true;
        });
        btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
        item.classList.toggle("is-open", !isOpen);
        panel.hidden = isOpen;
      });
    });

    var faqMore = $("#faq-more-btn");
    if (faqMore && cfg.faq && cfg.faq.moreHref) faqMore.href = cfg.faq.moreHref;
  }

  /* ── 8. 토스트 · 이메일 복사 ────────────────────────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2600);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copyEmail() {
    var c = cfg.contact || {};
    var text = c.email || "";
    function done(ok) { toast(ok ? (c.copiedMessage || "복사되었습니다.") : (c.copyFailMessage || "복사에 실패했습니다.")); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }

  function renderContact() {
    var c = cfg.contact || {};
    var mail = $("#contact-email");
    if (mail) mail.textContent = c.email || "";
    var mailLink = $("#mail-link");
    if (mailLink) {
      mailLink.href = "mailto:" + String(c.email || "") + (c.mailSubject ? "?subject=" + encodeURIComponent(c.mailSubject) : "");
    }
    var links = $("#contact-links");
    if (links) {
      links.innerHTML = (c.links || []).map(function (l) {
        var hasUrl = !!l.url;
        return '<a class="contact-link" data-id="' + esc(l.id) + '" href="' + (hasUrl ? esc(l.url) : "#") + '"' +
          (hasUrl ? ' target="_blank" rel="noopener"' : "") + ">" +
          '<span class="contact-link-icon">' + icon(l.icon || "external") + "</span>" +
          '<span class="contact-link-text"><strong>' + esc(l.label) + "</strong><small>" + esc(l.sub || "") + "</small></span>" +
          '<span class="contact-link-arrow">' + icon("arrow") + "</span>" +
        "</a>";
      }).join("");
      $$(".contact-link", links).forEach(function (a) {
        a.addEventListener("click", function (e) {
          var id = a.getAttribute("data-id");
          var item = (c.links || []).filter(function (x) { return x.id === id; })[0];
          if (item && !item.url) { e.preventDefault(); toast(c.demoToast || "가상 데모 버튼입니다."); }
        });
      });
    }
  }

  /* ── 9. 헤더 · 모바일 메뉴 · 스크롤 표시 ───────────────────────────── */
  function initNavBehavior() {
    var header = $("#site-header");
    var toggle = $("#nav-toggle");
    var nav = $("#primary-nav");

    function setOpen(open) {
      if (!nav || !toggle) return;
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }

    if (toggle && nav) {
      toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
      nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
      window.addEventListener("resize", function () { if (window.innerWidth > 940) setOpen(false); });
    }

    var ids = (cfg.nav || []).map(function (n) { return n.id; });
    function onScroll() {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 6);
      var current = "";
      ids.forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= 150) current = id;
      });
      $$("[data-nav]").forEach(function (a) {
        a.classList.toggle("is-current", a.getAttribute("href") === "#" + current);
      });
      var top = $("#to-top");
      if (top) top.classList.toggle("is-visible", window.scrollY > 540);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var toTop = $("#to-top");
    if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ── 10. 스크롤 등장 애니메이션 ─────────────────────────────────────── */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    var targets = $$(".section-head, .service-grid, .timeline, .filter-row, .project-grid, .faq-grid, .contact-card, .demo-banner-card");
    targets.forEach(function (t) { t.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ── 시작 ───────────────────────────────────────────────────────────── */
  applyTheme();
  bindText();
  renderNav();
  renderHero();
  renderServices();
  renderTimeline();
  renderProjectFilters();
  renderProjects();
  initProjectModal();
  initFaq();
  renderContact();
  initNavBehavior();
  initReveal();

  ["#copy-email", "#copy-email-2"].forEach(function (sel) {
    var btn = $(sel);
    if (btn) btn.addEventListener("click", copyEmail);
  });

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
