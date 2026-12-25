/* =========================================================================
   코어라인 스튜디오 — 04-fitness-studio 앱 스크립트 (Vanilla JS · 외부 라이브러리 없음)
   -------------------------------------------------------------------------
   js/config.js 의 값을 읽어 화면을 채우고, 프로그램 카드 · 주간 시간표 ·
   무료 체험 신청 모달(유효성 검증) · 영업 상태 · 주소 복사 같은 인터랙션을 담당합니다.
   일반적으로 이 파일은 수정하지 않아도 됩니다. (내용은 config.js 에서!)
   ========================================================================= */
(function () {
  "use strict";

  var cfg = window.FITNESS_CONFIG;
  if (!cfg) { console.error("[FITNESS] js/config.js 를 먼저 불러와 주세요."); return; }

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
  function won(n) { return Number(n).toLocaleString("ko-KR"); }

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
    var s = $("#hero-cta-secondary");
    if (s && h.ctaSecondary && h.ctaSecondary.href) s.href = h.ctaSecondary.href;

    var ticker = $("#ticker");
    if (ticker) {
      ticker.innerHTML = (h.ticker || []).map(function (t) {
        return '<li><span class="ticker-dot" aria-hidden="true"></span>' + esc(t) + "</li>";
      }).join("");
    }
  }

  /* ── 4. 프로그램 비교 카드 ──────────────────────────────────────────── */
  function renderPrograms() {
    var el = $("#program-grid");
    if (!el) return;
    var p = cfg.programs || {};
    el.innerHTML = (p.items || []).map(function (it) {
      var featured = it.badge && it.badge.label ? " is-featured" : "";
      var badge = featured ? '<span class="program-badge">' + icon("bolt") + esc(it.badge.label) + "</span>" : "";
      var features = (it.features || []).map(function (f) {
        return '<li class="' + (f.included ? "is-in" : "is-out") + '">' +
          '<span class="feat-icon">' + icon(f.included ? "check" : "minus") + "</span>" + esc(f.text) + "</li>";
      }).join("");
      return '<article class="program-card' + featured + '">' +
        '<div class="program-top">' +
          '<span class="program-index">' + esc(it.index || "") + "</span>" +
          '<span class="program-icon">' + icon(it.icon || "dumbbell") + "</span>" +
        "</div>" +
        '<div class="program-title-row"><h3 class="program-name">' + esc(it.name) + "</h3>" + badge + "</div>" +
        '<p class="program-en">' + esc(it.en || "") + "</p>" +
        '<p class="program-tagline">' + esc(it.tagline || "") + "</p>" +
        '<p class="program-meta">' + icon("clock") + "<span>" + esc(it.duration || "") + "</span></p>" +
        '<div class="program-price">' +
          '<strong>' + esc(won(it.price)) + "</strong><span>" + esc(it.unitLabel || (p.unit || "원")) + "</span>" +
        "</div>" +
        (it.priceNote ? '<p class="program-price-note">' + esc(it.priceNote) + "</p>" : "") +
        '<ul class="program-features">' + features + "</ul>" +
        '<button class="btn ' + (featured ? "btn-primary" : "btn-outline") + ' btn-block program-cta" type="button" data-trial-program="' + esc(it.id) + '">' +
          esc(it.ctaLabel || "무료 체험 신청") + icon("arrow") +
        "</button>" +
      "</article>";
    }).join("");

    $$("[data-trial-program]", el).forEach(function (btn) {
      btn.addEventListener("click", function () { openTrialModal(btn.getAttribute("data-trial-program")); });
    });
  }

  /* ── 5. 주간 시간표 (데스크톱 테이블 + 모바일 요일 탭) ──────────────── */
  var ttDay = "";
  var ttType = {};
  var ttTodayId = "";

  function initTimetableState() {
    var tt = cfg.timetable || {};
    (tt.types || []).forEach(function (t) { ttType[t.id] = t; });
    var jsDay = new Date().getDay();               // 0=일 … 6=토
    var days = tt.days || [];
    if (jsDay >= 1 && jsDay <= 6) ttTodayId = days[jsDay - 1].id;  // 월=0 … 토=5
    ttDay = ttTodayId || (days[0] ? days[0].id : "");
  }

  function ttClassHtml(cell) {
    if (!cell) return "";
    var t = ttType[cell.type];
    return '<div class="tt-class type-' + esc(cell.type) + '">' +
      "<strong>" + esc(t ? t.label : cell.type) + "</strong>" +
      "<small>" + esc(cell.coach || "") + "</small>" +
    "</div>";
  }

  function renderTimetableLegend() {
    var el = $("#tt-legend");
    if (!el) return;
    el.innerHTML = ((cfg.timetable && cfg.timetable.types) || []).map(function (t) {
      return '<li class="tt-legend-item type-' + esc(t.id) + '"><span class="tt-dot" aria-hidden="true"></span>' + esc(t.label) + "</li>";
    }).join("");
  }

  function renderTimetableDesktop() {
    var el = $("#tt-desktop");
    if (!el) return;
    var tt = cfg.timetable || {};
    var days = tt.days || [];
    var slots = tt.slots || [];
    var todayLabel = tt.todayLabel || "오늘";
    var cellEmpty = '<span class="tt-empty" aria-hidden="true">·</span>';

    var head = '<tr><th scope="col" class="tt-th-time"><span class="sr-only">시간</span></th>' +
      days.map(function (d) {
        var on = d.id === ttTodayId;
        return '<th scope="col" class="tt-th-day' + (on ? " is-today" : "") + '">' + esc(d.label) +
          (on ? '<em class="tt-today">' + esc(todayLabel) + "</em>" : "") + "</th>";
      }).join("") + "</tr>";

    var body = slots.map(function (row) {
      var cells = days.map(function (d) {
        var cell = row.cells ? row.cells[d.id] : null;
        return '<td class="' + (cell ? "has-class" : "is-empty") + '">' + (cell ? ttClassHtml(cell) : cellEmpty) + "</td>";
      }).join("");
      return '<tr><th scope="row" class="tt-th-slot"><strong>' + esc(row.time) + "</strong><span>" + esc(row.period || "") + "</span></th>" + cells + "</tr>";
    }).join("");

    el.innerHTML = '<table class="timetable"><caption class="sr-only">' + esc(tt.title || "주간 시간표") + "</caption>" +
      "<thead>" + head + "</thead><tbody>" + body + "</tbody></table>";
  }

  function renderTimetableMobile() {
    var el = $("#tt-mobile");
    if (!el) return;
    var tt = cfg.timetable || {};
    var days = tt.days || [];
    var slots = tt.slots || [];
    var todayLabel = tt.todayLabel || "오늘";
    var emptyLabel = tt.emptyLabel || "예약 문의";

    var chips = days.map(function (d) {
      var on = d.id === ttDay;
      return '<button type="button" class="tt-chip' + (on ? " is-active" : "") + (d.id === ttTodayId ? " is-today" : "") + '" role="tab"' +
        ' aria-selected="' + on + '" aria-controls="tt-day-list" data-tt-day="' + esc(d.id) + '">' + esc(d.label) +
        (d.id === ttTodayId ? '<em>' + esc(todayLabel) + "</em>" : "") + "</button>";
    }).join("");

    var rows = slots.map(function (row) {
      var cell = row.cells ? row.cells[ttDay] : null;
      return '<li class="tt-mrow' + (cell ? " has-class" : " is-empty") + '">' +
        '<span class="tt-mtime"><strong>' + esc(row.time) + "</strong><small>" + esc(row.period || "") + "</small></span>" +
        (cell ? ttClassHtml(cell) : '<span class="tt-mempty">' + esc(emptyLabel) + "</span>") +
      "</li>";
    }).join("");

    el.innerHTML = '<div class="tt-days" role="tablist" aria-label="요일 선택">' + chips + "</div>" +
      '<ul class="tt-day-list" id="tt-day-list" role="tabpanel">' + rows + "</ul>";

    $$(".tt-chip", el).forEach(function (chip) {
      chip.addEventListener("click", function () {
        ttDay = chip.getAttribute("data-tt-day");
        renderTimetableMobile();
      });
    });
  }

  /* ── 6. 강사진 ──────────────────────────────────────────────────────── */
  function renderCoaches() {
    var el = $("#coach-grid");
    if (!el) return;
    el.innerHTML = ((cfg.coaches && cfg.coaches.items) || []).map(function (c) {
      return '<article class="coach-card">' +
        '<div class="coach-media"><img src="' + esc(c.image) + '" alt="' + esc(c.name) + " " + esc(c.role) + ' 프로필 사진" width="720" height="810" loading="lazy"></div>' +
        '<div class="coach-body">' +
          '<h3 class="coach-name">' + esc(c.name) + "</h3>" +
          '<p class="coach-role">' + esc(c.role) + "</p>" +
          '<p class="coach-intro">' + esc(c.intro || "") + "</p>" +
          '<ul class="chip-list">' + (c.specialty || []).map(function (t) { return '<li class="chip">' + esc(t) + "</li>"; }).join("") + "</ul>" +
          '<p class="coach-career">' + esc(c.career || "") + "</p>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  /* ── 7-1. 스튜디오 공간 ─────────────────────────────────────────────── */
  function renderSpace() {
    var el = $("#space-grid");
    if (!el) return;
    el.innerHTML = ((cfg.space && cfg.space.items) || []).map(function (s) {
      return '<figure class="space-card">' +
        '<div class="space-media"><img src="' + esc(s.image) + '" alt="' + esc(s.title) + '" width="1000" height="750" loading="lazy"></div>' +
        '<figcaption class="space-body"><h3 class="space-name">' + esc(s.title) + "</h3>" +
        '<p class="space-text">' + esc(s.text || "") + "</p></figcaption>" +
      "</figure>";
    }).join("");
  }

  /* ── 7. 후기 ────────────────────────────────────────────────────────── */
  function renderReviews() {
    var el = $("#review-grid");
    if (!el) return;
    el.innerHTML = ((cfg.reviews && cfg.reviews.items) || []).map(function (r) {
      var rating = Math.max(0, Math.min(5, Number(r.rating) || 5));
      var stars = "";
      for (var i = 0; i < 5; i++) stars += icon("star", i < rating ? "star-on" : "star-off");
      var initial = String(r.name || "?").replace(/[○*]/g, "").charAt(0) || "★";
      return '<article class="review-card">' +
        '<span class="review-quote" aria-hidden="true">“</span>' +
        '<span class="stars" role="img" aria-label="별점 5점 만점에 ' + rating + '점">' + stars + "</span>" +
        '<p class="review-text">' + esc(r.text) + "</p>" +
        '<footer class="review-foot">' +
          '<span class="review-avatar" aria-hidden="true">' + esc(initial) + "</span>" +
          '<span class="review-who"><strong>' + esc(r.name) + "</strong><small>" + esc(r.meta || "") + "</small></span>" +
        "</footer>" +
      "</article>";
    }).join("");
  }

  /* ── 8. 토스트 ──────────────────────────────────────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 3200);
  }

  /* ── 9. 무료 체험 신청 모달 + 폼 유효성 검증 ────────────────────────── */
  var modal = $("#trial-modal"), modalLastFocus = null;

  function populateTrialForm() {
    var t = cfg.trial || {};
    var L = t.labels || {};
    var nameEl = $("#f-name"), phoneEl = $("#f-phone");
    if (nameEl && L.namePh) nameEl.placeholder = L.namePh;
    if (phoneEl && L.phonePh) phoneEl.placeholder = L.phonePh;

    var program = $("#f-program");
    if (program) {
      program.innerHTML = '<option value="">선택해 주세요</option>' +
        (t.programOptions || []).map(function (o) {
          return '<option value="' + esc(o.value) + '">' + esc(o.label) + "</option>";
        }).join("");
    }
    var exp = $("#f-experience");
    if (exp) exp.innerHTML = (t.experienceOptions || []).map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("");
    var time = $("#f-time");
    if (time) time.innerHTML = (t.timeOptions || []).map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("");
  }

  function openTrialModal(programId) {
    if (!modal) return;
    modalLastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("is-locked");
    clearTrialErrors();
    var program = $("#f-program");
    if (program) {
      var exists = programId && $$("option", program).some(function (o) { return o.value === programId; });
      program.value = exists ? programId : "";
    }
    window.setTimeout(function () {
      var target = $("#f-name");
      if (target) target.focus();
    }, 40);
  }

  function closeTrialModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    if (modalLastFocus && typeof modalLastFocus.focus === "function") modalLastFocus.focus();
  }

  function setFieldError(field, msg) {
    var wrap = $('.field[data-field="' + field + '"]', modal);
    var errEl = $("#err-" + field);
    if (!wrap || !errEl) return;
    wrap.classList.toggle("has-error", !!msg);
    errEl.textContent = msg || "";
    var input = $("input, select", wrap);
    if (input) {
      if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    }
  }

  function clearTrialErrors() {
    ["name", "phone", "program", "agree"].forEach(function (f) { setFieldError(f, ""); });
  }

  function validateTrialForm() {
    var t = cfg.trial || {}, E = t.errors || {};
    var errors = {};
    var name = ($("#f-name").value || "").trim();
    if (name.length < 2) errors.name = E.name || "이름을 입력해 주세요.";
    var phoneDigits = ($("#f-phone").value || "").replace(/[^0-9]/g, "");
    if (!/^01[016789]\d{7,8}$/.test(phoneDigits)) errors.phone = E.phone || "연락처를 확인해 주세요.";
    if (!$("#f-program").value) errors.program = E.program || "관심 프로그램을 선택해 주세요.";
    if (!$("#f-agree").checked) errors.agree = E.agree || "동의가 필요합니다.";
    return errors;
  }

  function initTrialForm() {
    if (!modal) return;
    populateTrialForm();

    $$("[data-modal-close]", modal).forEach(function (el) {
      el.addEventListener("click", closeTrialModal);
    });
    $$("[data-open-trial]").forEach(function (btn) {
      btn.addEventListener("click", function () { openTrialModal(null); });
    });

    var form = $("#trial-form");
    var submitBtn = $("#trial-submit");
    var submitLabel = submitBtn ? submitBtn.querySelector("span") : null;

    // 입력하면 해당 필드 오류를 즉시 지웁니다
    [["f-name", "name"], ["f-phone", "phone"], ["f-program", "program"], ["f-agree", "agree"]].forEach(function (pair) {
      var el = $("#" + pair[0]);
      if (!el) return;
      var clear = function () {
        var wrap = $('.field[data-field="' + pair[1] + '"]', modal);
        if (wrap && wrap.classList.contains("has-error")) setFieldError(pair[1], "");
      };
      el.addEventListener("input", clear);
      el.addEventListener("change", clear);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearTrialErrors();
      var errors = validateTrialForm();
      var keys = Object.keys(errors);
      if (keys.length) {
        keys.forEach(function (k) { setFieldError(k, errors[k]); });
        var first = $('.field.has-error input, .field.has-error select', modal);
        if (first) first.focus();
        return;
      }

      var t = cfg.trial || {};
      var endpoint = String(t.endpoint || "").trim();

      function finishSuccess() {
        closeTrialModal();
        form.reset();
        clearTrialErrors();
        toast(t.successMessage || "신청이 완료되었습니다.");
      }

      if (!endpoint) { finishSuccess(); return; }   // 데모 모드: 전송 없이 완료 안내

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = t.submitting || "신청 중...";
      fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); })
        .then(function () { finishSuccess(); })
        .catch(function () { toast(t.failMessage || "전송에 실패했습니다."); })
        .then(function () {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = t.submitLabel || "무료 체험 신청하기";
        });
    });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeTrialModal(); }
      if (e.key === "Tab") {
        var focusable = $$('button, input, select, a[href]', modal).filter(function (el) {
          return !el.disabled && el.offsetParent !== null;
        });
        if (!focusable.length) return;
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ── 10. 영업시간 · 상태 · 위치 정보 ────────────────────────────────── */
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
      phoneLink.href = "tel:" + String(v.phone || "").replace(/[^0-9+]/g, "");
      var sp = phoneLink.querySelector("span");
      if (sp) sp.textContent = (v.callLabel || "전화하기") + " · " + v.phone;
    }
  }

  /* ── 11. 주소 복사 ──────────────────────────────────────────────────── */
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

  /* ── 12. 헤더 · 모바일 메뉴 · 스크롤 표시 ───────────────────────────── */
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
      window.addEventListener("resize", function () { if (window.innerWidth > 980) setOpen(false); });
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
      if (top) top.classList.toggle("is-visible", window.scrollY > 560);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var toTop = $("#to-top");
    if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ── 13. 스크롤 등장 애니메이션 ─────────────────────────────────────── */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    var targets = $$(".section-head, .program-grid, .tt-legend, .tt-desktop, .tt-mobile, .coach-grid, .space-grid, .review-grid, .cta-card, .location-grid, .demo-banner-card");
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
  renderPrograms();
  initTimetableState();
  renderTimetableLegend();
  renderTimetableDesktop();
  renderTimetableMobile();
  renderCoaches();
  renderSpace();
  renderReviews();
  initTrialForm();
  renderVisit();
  renderHoursTable();
  renderStatus();
  initNavBehavior();
  initReveal();

  var copyBtn = $("#copy-address");
  if (copyBtn) copyBtn.addEventListener("click", copyAddress);

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  setInterval(function () { renderStatus(); renderHoursTable(); }, 60000);
})();
