/* =========================================================================
   아뜰리에 봄 — 03-beauty-salon 앱 스크립트 (Vanilla JS · 외부 라이브러리 없음)
   -------------------------------------------------------------------------
   js/config.js 의 값을 읽어 화면을 채우고, 시술 탭 · 갤러리 라이트박스 ·
   영업 상태 · 주소 복사 · 모바일 메뉴 같은 인터랙션을 담당합니다.
   일반적으로 이 파일은 수정하지 않아도 됩니다. (내용은 config.js 에서!)
   ========================================================================= */
(function () {
  "use strict";

  var cfg = window.SALON_CONFIG;
  if (!cfg) { console.error("[SALON] js/config.js 를 먼저 불러와 주세요."); return; }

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
  function won(n) { return Number(n).toLocaleString("ko-KR") + "원"; }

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
    var stats = $("#hero-stats");
    if (stats) {
      stats.innerHTML = (h.stats || []).map(function (s) {
        return '<div class="stat"><dt class="stat-value">' + esc(s.value) + '</dt><dd class="stat-label">' + esc(s.label) + "</dd></div>";
      }).join("");
    }
    var p = $("#hero-cta-primary"), s = $("#hero-cta-secondary");
    if (p && h.ctaPrimary && h.ctaPrimary.href) p.href = h.ctaPrimary.href;
    if (s && h.ctaSecondary && h.ctaSecondary.href) s.href = h.ctaSecondary.href;
  }

  /* ── 4. 약속 3가지 ──────────────────────────────────────────────────── */
  function renderHighlights() {
    var el = $("#highlights");
    if (!el) return;
    el.innerHTML = (cfg.highlights || []).map(function (h) {
      return '<li class="promise-item">' +
        '<span class="promise-icon">' + icon(h.icon || "sparkle") + "</span>" +
        '<div class="promise-text"><h3>' + esc(h.title) + "</h3><p>" + esc(h.text) + "</p></div>" +
      "</li>";
    }).join("");
  }

  /* ── 5. 시술 탭 + 가격표 ────────────────────────────────────────────── */
  var activeCategory = "";

  function renderServiceTabs() {
    var el = $("#service-tabs");
    if (!el) return;
    var s = cfg.services || {};
    var cats = s.categories || [];
    var items = s.items || [];
    if (!activeCategory && cats.length) activeCategory = cats[0].id;

    el.innerHTML = cats.map(function (c) {
      var count = items.filter(function (it) { return it.category === c.id; }).length;
      var on = c.id === activeCategory;
      return '<button type="button" class="tab' + (on ? " is-active" : "") + '" role="tab" id="tab-' + esc(c.id) + '"' +
        ' aria-selected="' + on + '" aria-controls="service-panel" tabindex="' + (on ? "0" : "-1") + '"' +
        ' data-category="' + esc(c.id) + '">' + esc(c.label) + '<span class="tab-count">' + count + "</span></button>";
    }).join("");

    var tabs = $$(".tab", el);
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectCategory(btn.getAttribute("data-category"));
      });
      btn.addEventListener("keydown", function (e) {
        var i = tabs.indexOf(btn);
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft")  next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End")  next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); selectCategory(next.getAttribute("data-category")); $(".tab.is-active", el).focus(); }
      });
    });
  }

  function selectCategory(id) {
    activeCategory = id;
    renderServiceTabs();
    renderServiceList();
  }

  function renderServiceList() {
    var el = $("#service-list");
    if (!el) return;
    var s = cfg.services || {};
    var panel = $("#service-panel");
    var items = (s.items || []).filter(function (it) { return it.category === activeCategory; });

    if (panel) panel.setAttribute("aria-labelledby", "tab-" + activeCategory);

    el.innerHTML = items.map(function (it, i) {
      var badge = it.badge && it.badge.label
        ? '<span class="badge badge-' + esc(it.badge.type || "recommended") + '">' + esc(it.badge.label) + "</span>"
        : "";
      var price = Number(it.price) > 0 ? won(it.price) + (it.priceFrom ? (s.fromSuffix || "~") : "") : (s.priceOnRequest || "상담 후 안내");
      return '<article class="price-item" style="--i:' + i + '">' +
        '<div class="price-main">' +
          '<div class="price-name-row"><h3 class="price-name">' + esc(it.name) + "</h3>" + badge + "</div>" +
          '<p class="price-desc">' + esc(it.desc || "") + "</p>" +
          (it.duration ? '<p class="price-time">' + icon("clock") + "<span>" + esc(it.duration) + "</span></p>" : "") +
        "</div>" +
        '<p class="price-value">' + esc(price) + "</p>" +
      "</article>";
    }).join("");
  }

  /* ── 6. 갤러리 + 라이트박스 ─────────────────────────────────────────── */
  function renderGallery() {
    var el = $("#gallery-grid");
    if (!el) return;
    el.innerHTML = (cfg.gallery.items || []).map(function (g, i) {
      return '<button type="button" class="gallery-card" data-index="' + i + '" aria-label="' + esc(g.title) + " 크게 보기\">" +
        '<img src="' + esc(g.image) + '" alt="' + esc(g.title) + " — " + esc(g.subtitle || "") + '" width="800" height="1000" loading="lazy">' +
        '<span class="tag-chip">' + esc(g.tag || "") + "</span>" +
        '<span class="gallery-zoom">' + icon("sparkle") + "</span>" +
        '<span class="gallery-overlay"><strong>' + esc(g.title) + "</strong><small>" + esc(g.subtitle || "") + "</small></span>" +
      "</button>";
    }).join("");

    $$(".gallery-card", el).forEach(function (card) {
      card.addEventListener("click", function () { openLightbox(Number(card.getAttribute("data-index")), card); });
    });
  }

  var lbIndex = 0, lbLastFocus = null;
  var lightbox = $("#lightbox");

  function showLightboxSlide(i) {
    var items = cfg.gallery.items || [];
    if (!items.length) return;
    lbIndex = (i + items.length) % items.length;
    var g = items[lbIndex];
    var img = $("#lightbox-image");
    img.src = g.image; img.alt = g.title + " — " + (g.subtitle || "");
    $("#lightbox-tag").textContent = g.tag || "";
    $("#lightbox-count").textContent = (lbIndex + 1) + " / " + items.length;
    $("#lightbox-title").textContent = g.title;
    $("#lightbox-sub").textContent = g.subtitle || "";
    $("#lightbox-desc").textContent = g.desc || "";
    $("#lightbox-tags").innerHTML = (g.tags || []).map(function (t) { return '<li class="chip">' + esc(t) + "</li>"; }).join("");
  }

  function openLightbox(i, trigger) {
    if (!lightbox) return;
    lbLastFocus = trigger || document.activeElement;
    showLightboxSlide(i);
    lightbox.hidden = false;
    document.body.classList.add("is-locked");
    var closeBtn = $(".lightbox-close", lightbox);
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("is-locked");
    if (lbLastFocus && typeof lbLastFocus.focus === "function") lbLastFocus.focus();
  }

  function initLightbox() {
    if (!lightbox) return;
    $$("[data-lightbox-close]", lightbox).forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    $("#lightbox-prev").addEventListener("click", function () { showLightboxSlide(lbIndex - 1); });
    $("#lightbox-next").addEventListener("click", function () { showLightboxSlide(lbIndex + 1); });

    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
      if (e.key === "ArrowLeft")  showLightboxSlide(lbIndex - 1);
      if (e.key === "ArrowRight") showLightboxSlide(lbIndex + 1);
      if (e.key === "Tab") {
        var focusable = $$('button, [href], [tabindex]:not([tabindex="-1"])', lightbox).filter(function (el) {
          return el.offsetParent !== null;
        });
        if (!focusable.length) return;
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ── 7. 디자이너 ────────────────────────────────────────────────────── */
  function renderDesigners() {
    var el = $("#designer-grid");
    if (!el) return;
    el.innerHTML = (cfg.designers.items || []).map(function (d) {
      return '<article class="designer-card">' +
        '<div class="designer-media"><img src="' + esc(d.image) + '" alt="' + esc(d.name) + " " + esc(d.role) + ' 프로필 사진" width="720" height="810" loading="lazy"></div>' +
        '<div class="designer-body">' +
          "<h3 class=\"designer-name\">" + esc(d.name) + "</h3>" +
          '<p class="designer-role">' + esc(d.role) + "</p>" +
          '<p class="designer-intro">' + esc(d.intro) + "</p>" +
          '<ul class="chip-list">' + (d.specialty || []).map(function (t) { return '<li class="chip">' + esc(t) + "</li>"; }).join("") + "</ul>" +
          '<p class="designer-career">' + esc(d.career) + "</p>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  /* ── 8. 예약 & 채널 버튼 ────────────────────────────────────────────── */
  function renderBooking() {
    var el = $("#booking-buttons");
    if (!el) return;
    var b = cfg.booking || {};
    el.innerHTML = (b.buttons || []).map(function (btn) {
      var hasUrl = !!btn.url;
      return '<a class="booking-btn" data-id="' + esc(btn.id) + '" href="' + (hasUrl ? esc(btn.url) : "#") + '"' +
        (hasUrl ? ' target="_blank" rel="noopener"' : "") + ">" +
        '<span class="booking-btn-icon">' + icon(btn.icon || "external") + "</span>" +
        '<span class="booking-btn-text"><strong>' + esc(btn.label) + "</strong>" +
        (btn.sub ? "<small>" + esc(btn.sub) + "</small>" : "") + "</span>" +
        '<span class="booking-btn-arrow">' + icon("arrow") + "</span>" +
      "</a>";
    }).join("");

    $$(".booking-btn", el).forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("data-id");
        var item = (b.buttons || []).filter(function (x) { return x.id === id; })[0];
        if (item && !item.url) {
          e.preventDefault();
          toast(b.demoToast || "가상 데모 버튼입니다.");
        }
      });
    });
  }

  /* ── 9. 영업시간 · 상태 · 방문 정보 ─────────────────────────────────── */
  function toMin(hhmm) {
    var p = String(hhmm).split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  function computeStatus(now) {
    var L = cfg.labels || {};
    var names = L.weekdayNames || ["일", "월", "화", "수", "목", "금", "토"];
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var today = cfg.hours ? cfg.hours[day] : null;

    function nextOpen() {
      for (var i = 1; i <= 7; i++) {
        var d = (day + i) % 7;
        var s = cfg.hours ? cfg.hours[d] : null;
        if (s) return { name: (i === 1 && L.tomorrow) ? L.tomorrow : names[d], open: s.open };
      }
      return null;
    }
    function fill(tpl, o) {
      return String(tpl || "").replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; });
    }

    if (!today) {
      var n1 = nextOpen();
      return { state: "closed", label: L.closedToday || "오늘 휴무",
        detail: n1 ? fill(L.closedNext || "{day} {open} 오픈", { day: n1.name, open: n1.open }) : "" };
    }
    var open = toMin(today.open), close = toMin(today.close);
    if (mins < open) {
      return { state: "before", label: L.before || "오픈 준비 중",
        detail: fill(L.opensAt || "오늘 {open} – {close}", { open: today.open, close: today.close }) };
    }
    if (mins < close) {
      return { state: "open", label: L.open || "영업 중",
        detail: fill(L.untilClose || "{close}까지 영업", { close: today.close }) };
    }
    var n2 = nextOpen();
    return { state: "after", label: L.after || "영업 종료",
      detail: fill(L.endedNext || "{day} {open} 오픈", { day: n2 ? n2.name : "", open: n2 ? n2.open : "" }) };
  }

  function renderStatus() {
    var st = computeStatus(new Date());
    var pill = $("#status-pill");
    if (pill) {
      pill.className = "status-pill status-" + st.state;
      $("#status-label").textContent = st.label;
    }
    var detail = $("#status-detail");
    if (detail) detail.textContent = st.detail;

    var chip = $("#hero-status-chip");
    if (chip) {
      chip.className = "status-card status-" + st.state;
      $("#hero-status-label").textContent = st.label;
      $("#hero-status-detail").textContent = st.detail;
    }
  }

  function renderHoursTable() {
    var tbody = $("#hours-table tbody");
    if (!tbody) return;
    var L = cfg.labels || {};
    var names = L.weekdayNames || ["일", "월", "화", "수", "목", "금", "토"];
    var today = names[new Date().getDay()];
    tbody.innerHTML = (cfg.hoursDisplay || []).map(function (row) {
      var isToday = !row.closed && String(row.days).indexOf(today) !== -1;
      return "<tr" + (isToday ? ' class="is-today"' : "") + (row.closed ? ' class="is-closed"' : "") + ">" +
        '<th scope="row"><span>' + esc(row.days) + "</span>" + (isToday ? '<em class="today-chip">' + esc(L.today || "오늘") + "</em>" : "") + "</th>" +
        "<td>" + esc(row.time) + "</td></tr>";
    }).join("");
  }

  function renderVisit() {
    var v = cfg.visit || {};
    var facts = $("#visit-facts");
    if (facts) {
      facts.innerHTML = (v.facts || []).map(function (f) {
        return '<li class="fact"><span class="fact-icon">' + icon(f.icon || "check") + "</span>" +
          '<span class="fact-text"><strong>' + esc(f.label) + "</strong><small>" + esc(f.text) + "</small></span></li>";
      }).join("");
    }
    var addr = $("#address-text");
    if (addr) addr.textContent = v.address || "";

    var mapImg = $("#map-image");
    if (mapImg) { if (v.mapImage) mapImg.src = v.mapImage; if (v.mapImageAlt) mapImg.alt = v.mapImageAlt; }

    var map = $("#link-map");
    if (map) {
      map.href = String(v.mapUrl || "https://map.naver.com/p/search/{query}")
        .replace("{query}", encodeURIComponent(v.mapQuery || v.address || ""));
    }

    var phoneLink = $("#link-phone");
    if (phoneLink) {
      var digits = String(v.phone || "").replace(/[^0-9+]/g, "");
      phoneLink.href = "tel:" + digits;
      var sp = phoneLink.querySelector("span");
      if (sp) sp.textContent = (v.callLabel || "전화하기") + " · " + v.phone;
    }
  }

  /* ── 10. 토스트 · 주소 복사 ─────────────────────────────────────────── */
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
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copyAddress() {
    var v = cfg.visit || {};
    var text = v.address || "";
    function done(ok) { toast(ok ? (v.copiedMessage || "복사되었습니다.") : (v.copyFailMessage || "복사에 실패했습니다.")); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }

  /* ── 11. 헤더 · 모바일 메뉴 · 스크롤 표시 ───────────────────────────── */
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
      window.addEventListener("resize", function () { if (window.innerWidth > 920) setOpen(false); });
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
      if (top) top.classList.toggle("is-visible", window.scrollY > 520);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var toTop = $("#to-top");
    if (toTop) toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ── 12. 스크롤 등장 애니메이션 ─────────────────────────────────────── */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    var targets = $$(".section-head, .promise-list, .tabs, .price-panel, .gallery-grid, .designer-grid, .booking-card, .visit-grid, .demo-banner-card");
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
  renderHighlights();
  renderServiceTabs();
  renderServiceList();
  renderGallery();
  renderDesigners();
  renderBooking();
  renderVisit();
  renderHoursTable();
  renderStatus();
  initLightbox();
  initNavBehavior();
  initReveal();

  var copyBtn = $("#copy-address");
  if (copyBtn) copyBtn.addEventListener("click", copyAddress);

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 1분마다 영업 상태 · 오늘 표시 갱신
  setInterval(function () { renderStatus(); renderHoursTable(); }, 60000);
})();
