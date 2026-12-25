/* =========================================================================
   로스터리 달빛 — 01-local-cafe 앱 스크립트 (Vanilla JS · 외부 라이브러리 없음)
   -------------------------------------------------------------------------
   config.js 의 값을 읽어 화면을 채우고, 탭 필터 · 영업 상태 · 주소 복사 ·
   모바일 메뉴 같은 인터랙션을 담당합니다.
   일반적으로 이 파일은 수정하지 않아도 됩니다.
   ========================================================================= */
(function () {
  "use strict";

  var cfg = window.CAFE_CONFIG;
  if (!cfg) { console.error("[CAFE] js/config.js 를 먼저 불러와 주세요."); return; }

  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* 값 경로("brand.name")를 객체에서 꺼내기 */
  function get(path) {
    return path.split(".").reduce(function (o, k) { return (o == null ? undefined : o[k]); }, cfg);
  }

  var icon = function (name, cls) {
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  };

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ── 1. data-bind 텍스트 채우기 ─────────────────────────────────────── */
  function bindText() {
    $$("[data-bind]").forEach(function (el) {
      var v = get(el.getAttribute("data-bind"));
      if (v != null) el.textContent = v;
    });
  }

  /* ── 2. 상단 메뉴 ───────────────────────────────────────────────────── */
  function renderNav() {
    var nav = $("#primary-nav");
    if (!nav || !Array.isArray(cfg.nav)) return;
    nav.innerHTML = cfg.nav.map(function (n) {
      return '<a href="#' + esc(n.id) + '" data-nav>' + esc(n.label) + "</a>";
    }).join("");
  }

  /* ── 3. 히어로 특징 3가지 ───────────────────────────────────────────── */
  function renderHighlights() {
    var el = $("#hero-highlights");
    if (!el) return;
    el.innerHTML = (cfg.highlights || []).map(function (h) {
      return '<li class="highlight">' +
        '<span class="highlight-icon">' + icon(h.icon) + "</span>" +
        '<span class="highlight-text"><strong>' + esc(h.label) + "</strong><small>" + esc(h.text) + "</small></span>" +
        "</li>";
    }).join("");
  }

  /* ── 4. 메뉴 탭 + 카드 ──────────────────────────────────────────────── */
  var activeCategory = "all";

  function won(n) { return Number(n).toLocaleString("ko-KR") + "원"; }

  function renderTabs() {
    var el = $("#menu-tabs");
    if (!el) return;
    var cats = cfg.menu.categories || [];
    var items = cfg.menu.items || [];
    if (activeCategory === "all" && cats.length) activeCategory = cats[0].id;

    var html = cats.map(function (c) {
      var count = items.filter(function (it) { return it.category === c.id; }).length;
      var on = c.id === activeCategory;
      return '<button type="button" class="tab' + (on ? " is-active" : "") + '" role="tab" aria-selected="' + on +
        '" data-category="' + esc(c.id) + '">' + esc(c.label) +
        '<span class="tab-count">' + count + "</span></button>";
    }).join("");

    el.innerHTML = html;
    $$(".tab", el).forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-category");
        renderTabs();
        renderMenu();
      });
    });
  }

  function renderMenu() {
    var grid = $("#menu-grid");
    if (!grid) return;
    var items = (cfg.menu.items || []).filter(function (it) {
      return activeCategory === "all" || it.category === activeCategory;
    });

    grid.innerHTML = items.map(function (it, i) {
      var badge = it.badge && it.badge.label
        ? '<span class="badge badge-' + esc(it.badge.type || "recommended") + '">' + esc(it.badge.label) + "</span>"
        : "";
      var iconName = it.icon && document.getElementById("i-" + it.icon) ? it.icon : "cup";
      return '<article class="menu-card" data-category="' + esc(it.category) + '" style="--i:' + i + '">' +
        '<div class="menu-thumb tone-' + ((i % 4) + 1) + '">' + icon(iconName) + "</div>" +
        '<div class="menu-body">' +
          '<div class="menu-top"><h3 class="menu-name">' + esc(it.name) + "</h3>" + badge + "</div>" +
          (it.nameEn ? '<p class="menu-en">' + esc(it.nameEn) + "</p>" : "") +
          '<p class="menu-desc">' + esc(it.desc || "") + "</p>" +
          '<p class="menu-price">' + esc(won(it.price)) + "</p>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  /* ── 5. 스토리 카드 ─────────────────────────────────────────────────── */
  function renderStory() {
    var el = $("#story-grid");
    if (!el) return;
    el.innerHTML = (cfg.story.cards || []).map(function (c, i) {
      return '<article class="story-card">' +
        '<div class="story-media"><img src="' + esc(c.image) + '" alt="' + esc(c.alt || c.title) + '" width="600" height="420" loading="lazy"></div>' +
        '<div class="story-body">' +
          '<span class="story-index">0' + (i + 1) + "</span>" +
          "<h3>" + esc(c.title) + "</h3>" +
          "<p>" + esc(c.text) + "</p>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  /* ── 6. 영업시간 표 ─────────────────────────────────────────────────── */
  function renderHoursTable() {
    var table = $("#hours-table tbody");
    if (!table) return;
    var labels = cfg.labels || {};
    var names = labels.weekdayNames || ["일", "월", "화", "수", "목", "금", "토"];
    var todayName = names[new Date().getDay()];

    table.innerHTML = (cfg.hoursDisplay || []).map(function (row) {
      var isToday = !row.closed && String(row.days).indexOf(todayName) !== -1;
      return "<tr" + (isToday ? ' class="is-today"' : "") + (row.closed ? ' class="is-closed"' : "") + ">" +
        '<th scope="row"><span>' + esc(row.days) + "</span>" + (isToday ? '<em class="today-chip">' + esc(labels.today || "오늘") + "</em>" : "") + "</th>" +
        "<td>" + esc(row.time) + "</td>" +
      "</tr>";
    }).join("");
  }

  /* ── 7. 영업 상태(영업 중 / 종료 / 휴무) 자동 계산 ──────────────────── */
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

    function nextOpenDay() {
      for (var i = 1; i <= 7; i++) {
        var d = (day + i) % 7;
        var s = cfg.hours ? cfg.hours[d] : null;
        if (s) return { name: (i === 1 && cfg.labels && cfg.labels.tomorrow) || names[d], open: s.open };
      }
      return null;
    }
    var fill = function (tpl, o) {
      return String(tpl || "").replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; });
    };

    if (!today) {
      var nx = nextOpenDay();
      return { state: "closed", label: L.closedToday || "오늘 휴무",
        detail: nx ? fill(L.closedNext || "{day} {open} 오픈", { day: nx.name, open: nx.open }) : "" };
    }
    var open = toMin(today.open), close = toMin(today.close);
    if (mins < open) {
      return { state: "before", label: L.before || "오픈 준비 중",
        detail: fill(L.opensAt || "{open} – {close}", { open: today.open, close: today.close }) };
    }
    if (mins < close) {
      return { state: "open", label: L.open || "영업 중",
        detail: fill(L.untilClose || "{close}까지", { close: today.close }) };
    }
    var nx2 = nextOpenDay();
    return { state: "after", label: L.after || "영업 종료",
      detail: fill(L.endedNext || "{day} {open}", { day: nx2 ? nx2.name : "", open: nx2 ? nx2.open : "" }) };
  }

  function renderStatus() {
    var pill = $("#status-pill"), label = $("#status-label"), detail = $("#status-detail");
    if (!pill) return;
    var st = computeStatus(new Date());
    pill.className = "status-pill status-" + st.state;
    label.textContent = st.label;
    detail.textContent = st.detail;
  }

  /* ── 8. 방문 정보 ───────────────────────────────────────────────────── */
  function renderVisit() {
    var v = cfg.visit || {};

    var facts = $("#visit-facts");
    if (facts) {
      facts.innerHTML = (v.facts || []).map(function (f) {
        return '<li class="fact">' +
          '<span class="fact-icon">' + icon(f.icon || "check") + "</span>" +
          '<span class="fact-text"><strong>' + esc(f.label) + "</strong><small>" + esc(f.text) + "</small></span>" +
        "</li>";
      }).join("");
    }

    var addr = $("#address-text");
    if (addr) addr.textContent = v.address || "";

    var phoneLink = $("#link-phone");
    if (phoneLink && v.phone) {
      phoneLink.href = "tel:" + String(v.phone).replace(/[^0-9+]/g, "");
      var sp = phoneLink.querySelector("span");
      if (sp) sp.textContent = (v.callLabel || "전화하기") + " · " + v.phone;
    }
    var headerCall = $("#header-call");
    if (headerCall && v.phone) headerCall.href = "tel:" + String(v.phone).replace(/[^0-9+]/g, "");

    var insta = $("#link-insta");
    if (insta) {
      if (v.instagramUrl) {
        insta.href = v.instagramUrl;
        var si = insta.querySelector("span");
        if (si) si.textContent = v.instagram ? "인스타그램 " + v.instagram : "인스타그램";
      } else {
        insta.style.display = "none";
      }
    }

    var map = $("#link-map");
    if (map) {
      map.href = String(v.mapUrl || "https://map.naver.com/p/search/{query}")
        .replace("{query}", encodeURIComponent(v.mapQuery || v.address || ""));
    }
  }

  /* ── 9. 주소 복사 + 토스트 ──────────────────────────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2400);
  }

  function copyAddress() {
    var v = cfg.visit || {};
    var text = v.address || "";
    var done = function (ok) { toast(ok ? (v.copiedMessage || "복사되었습니다.") : (v.copyFailMessage || "복사에 실패했습니다.")); };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text) ? done(true) : done(false); });
    } else {
      fallbackCopy(text) ? done(true) : done(false);
    }
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ── 10. 배너(Call To Action) · 연도 ────────────────────────────────── */
  function renderBanner() {
    var cta = $("#banner-cta");
    if (cta && cfg.banner && cfg.banner.ctaHref) cta.href = cfg.banner.ctaHref;
    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ── 11. 헤더 스크롤 · 모바일 메뉴 · 현재 섹션 표시 ─────────────────── */
  function initNavBehavior() {
    var header = $("#site-header");
    var toggle = $("#nav-toggle");
    var nav = $("#primary-nav");

    var onScroll = function () {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
      var links = $$("a[href^='#']", nav || document);
      var current = "";
      ["menu", "story", "visit"].forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= 140) current = id;
      });
      links.forEach(function (a) {
        a.classList.toggle("is-current", a.getAttribute("href") === "#" + current);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toggle && nav) {
      var setOpen = function (open) {
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      };
      toggle.addEventListener("click", function () {
        setOpen(!nav.classList.contains("is-open"));
      });
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) setOpen(false);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setOpen(false);
      });
    }
  }

  /* ── 12. 스크롤 등장 애니메이션 ─────────────────────────────────────── */
  function initReveal() {
    var targets = $$(".section-head, .story-card, .demo-notice, .visit-card, .banner, .hero-highlights");
    if (!("IntersectionObserver" in window)) return;
    targets.forEach(function (t) { t.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ── 시작 ───────────────────────────────────────────────────────────── */
  bindText();
  renderNav();
  renderHighlights();
  renderTabs();
  renderMenu();
  renderStory();
  renderHoursTable();
  renderStatus();
  renderVisit();
  renderBanner();
  initNavBehavior();
  initReveal();

  var copyBtn = $("#copy-address");
  if (copyBtn) copyBtn.addEventListener("click", copyAddress);

  // 1분마다 영업 상태 갱신 (자정이 지나면 오늘 휴무 표시도 갱신)
  setInterval(function () { renderStatus(); renderHoursTable(); }, 60000);
})();
