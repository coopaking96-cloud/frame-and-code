/* =========================================================================
   STUDIO LUMINA — 02-creator-portfolio 앱 스크립트 (Vanilla JS · 외부 라이브러리 없음)
   -------------------------------------------------------------------------
   config.js 를 읽어 화면을 그리고, 다음 인터랙션을 담당합니다.
     · 한국어 / English 언어 전환          · 작품 필터 탭
     · 라이트박스 모달 (일반 공개 작품)      · 잠금 해제 · 구매 모달 (스페셜 18+)
     · 모바일 메뉴 · 스크롤 등장 애니메이션
   일반적으로 이 파일은 수정하지 않아도 됩니다.
   ========================================================================= */
(function () {
  "use strict";

  var cfg = window.STUDIO_CONFIG;
  if (!cfg) { console.error("[STUDIO] js/config.js 를 먼저 불러와 주세요."); return; }

  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var works = Array.isArray(cfg.works) ? cfg.works.slice() : [];
  var shops = Array.isArray(cfg.shops) ? cfg.shops.slice() : [];

  var lang = cfg.defaultLang === "en" ? "en" : "ko";
  try {
    var saved = localStorage.getItem("studio-lumina-lang");
    if (saved === "ko" || saved === "en") lang = saved;
  } catch (e) { /* file:// 등에서 localStorage 가 막혀도 동작해야 함 */ }

  var filter = "all";
  var modalState = { type: null, list: [], idx: 0, work: null, opener: null };

  /* ── 유틸 ───────────────────────────────────────────────────────────── */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }
  /* config 의 이중 언어 필드({ko, en})에서 현재 언어 값 꺼내기 */
  function L(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    if (v[lang] != null) return v[lang];
    if (v.ko != null) return v.ko;
    if (v.en != null) return v.en;
    return "";
  }
  /* ui 문자열 경로("works.title") 꺼내기 — 없으면 한국어로 대체 */
  function t(path) {
    function get(obj) { return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj); }
    var v = get(cfg.ui && cfg.ui[lang]);
    if (v == null) v = get(cfg.ui && cfg.ui.ko);
    return v == null ? "" : v;
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ── 1. 정적 문구 · 문서 메타 (data-i18n) ───────────────────────────── */
  function applyI18n() {
    document.documentElement.lang = lang;
    var title = t("meta.title");
    if (title) document.title = title;

    $$("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (typeof v === "string" && v) el.textContent = v;
    });
    $$("[data-i18n-aria-label]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-aria-label"));
      if (typeof v === "string" && v) el.setAttribute("aria-label", v);
    });

    $$(".lang-opt").forEach(function (el) {
      var on = el.getAttribute("data-lang") === lang;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var toggle = $("#lang-toggle");
    if (toggle) toggle.setAttribute("aria-label", lang === "ko" ? "Switch to English" : "한국어로 전환");

    renderHeroTitle();
  }

  /* ── 2. 히어로 제목 (brand.name 의 마지막 단어를 그라데이션 강조) ───── */
  function renderHeroTitle() {
    var h1 = $("#hero-title");
    if (!h1) return;
    var words = String((cfg.brand && cfg.brand.name) || "STUDIO LUMINA").trim().split(/\s+/);
    var last = words.length > 1 ? words.pop() : words[0];
    h1.innerHTML = (words.length ? esc(words.join(" ")) + "<br>" : "") + '<span class="grad">' + esc(last) + "</span>";
  }

  /* ── 3. 히어로 숫자 · 마퀴 ─────────────────────────────────────────── */
  function renderStats() {
    var pub = works.filter(function (w) { return w.category !== "special"; }).length;
    var spc = works.filter(function (w) { return w.category === "special"; }).length;
    var a = $("#stat-works"), b = $("#stat-special"), c = $("#stat-shops");
    if (a) a.textContent = pad2(pub);
    if (b) b.textContent = pad2(spc);
    if (c) c.textContent = pad2(shops.length);
  }

  function renderMarquee() {
    var track = $("#marquee-track");
    if (!track) return;
    var items = t("marquee");
    if (!Array.isArray(items) || !items.length) items = ["AI ART DIRECTION", "EDITORIAL LIGHT", "DIGITAL COLLECTIBLE"];
    var half = items.map(function (it) {
      return '<span class="marquee-item">' + esc(it) + '</span><span class="marquee-sep" aria-hidden="true">✦</span>';
    }).join("");
    // 끊김 없는 순환을 위해 같은 내용을 두 벌 넣고 CSS 가 -50% 만큼 이동
    track.innerHTML = '<span class="marquee-half">' + half + '</span><span class="marquee-half">' + half + "</span>";
  }

  /* ── 4. 작품 필터 + 갤러리 ─────────────────────────────────────────── */
  function getFiltered() {
    if (filter === "public") return works.filter(function (w) { return w.category !== "special"; });
    if (filter === "special") return works.filter(function (w) { return w.category === "special"; });
    return works.slice();
  }

  function renderFilters() {
    var el = $("#work-filters");
    if (!el) return;
    var counts = {
      all: works.length,
      public: works.filter(function (w) { return w.category !== "special"; }).length,
      special: works.filter(function (w) { return w.category === "special"; }).length,
    };
    var f = t("works.filters") || {};
    var opts = [
      { id: "all", label: f.all || "전체" },
      { id: "public", label: f.public || "일반 공개" },
      { id: "special", label: f.special || "스페셜 18+" },
    ];
    el.innerHTML = opts.map(function (o) {
      var on = o.id === filter;
      return '<button type="button" class="filter-btn' + (on ? " is-active" : "") + '" role="tab" aria-selected="' + on +
        '" data-filter="' + o.id + '">' + esc(o.label) + '<span class="filter-count">' + counts[o.id] + "</span></button>";
    }).join("");
    $$(".filter-btn", el).forEach(function (btn) {
      btn.addEventListener("click", function () {
        filter = btn.getAttribute("data-filter");
        renderFilters();
        renderWorks();
      });
    });
  }

  function renderWorks() {
    var grid = $("#work-grid");
    if (!grid) return;
    var list = getFiltered();

    if (!list.length) {
      grid.innerHTML = '<p class="works-empty">' + esc(t("works.empty")) + "</p>";
      return;
    }

    grid.innerHTML = list.map(function (w, i) {
      var title = L(w.title);
      var sub = L(w.subtitle);
      var locked = !!w.locked || w.category === "special";
      var isSpecial = w.category === "special";
      var media = '<img src="' + esc(w.image) + '" alt="' + esc(title) + '" width="800" height="1000" loading="lazy">';
      var overlay = locked
        ? '<span class="work-lock-overlay">' +
            '<span class="work-lock-icon">' + icon("lock") + "</span>" +
            '<span class="work-lock-tag">' + esc(t("works.locked")) + "</span>" +
            '<span class="work-lock-hint">' + esc(t("works.lockedHint")) + "</span>" +
          "</span>"
        : '<span class="work-view-hint"><span class="view-chip">' + icon("zoom") + "<span>" + esc(t("works.view")) + "</span></span></span>";
      var catLabel = isSpecial ? t("works.specialLabel") : t("works.publicLabel");

      return '<button type="button" class="work-card' + (locked ? " is-locked" : "") + (isSpecial ? " is-special" : "") +
          '" data-id="' + esc(w.id) + '" style="--i:' + i + '" aria-label="' + esc(title + " — " + (locked ? t("works.lockedHint") : t("works.view"))) + '">' +
        '<span class="work-media">' + media + (w.age ? '<span class="work-age">' + esc(t("locked.age")) + "</span>" : "") + overlay + "</span>" +
        '<span class="work-body">' +
          '<span class="work-index">N° ' + pad2(i + 1) + "</span>" +
          '<span class="work-title">' + esc(title) + "</span>" +
          '<span class="work-sub">' + esc(sub) + "</span>" +
          '<span class="work-foot"><span class="work-cat">' + esc(catLabel) + "</span>" +
            (locked ? '<span class="work-price">' + esc(L(w.price)) + "</span>" : icon("arrow-ne")) +
          "</span>" +
        "</span>" +
      "</button>";
    }).join("");

    $$(".work-card", grid).forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-id");
        var w = works.filter(function (x) { return x.id === id; })[0];
        if (!w) return;
        modalState.opener = card;
        if (w.locked || w.category === "special") openPurchase(w);
        else {
          var listPub = getFiltered().filter(function (x) { return !(x.locked || x.category === "special"); });
          openLightbox(listPub, listPub.indexOf(w));
        }
      });
    });
  }

  /* ── 5. 판매처 카드 ────────────────────────────────────────────────── */
  function renderShops() {
    var el = $("#shop-grid");
    if (!el) return;
    el.innerHTML = shops.map(function (s, i) {
      return '<a class="shop-card" href="' + esc(s.url) + '" target="_blank" rel="noopener" style="--c:' + esc(s.accent || "#ffb47a") + ';--i:' + i + '">' +
        '<span class="shop-badge" aria-hidden="true">' + esc(s.badge || String(L(s.name)).charAt(0)) + "</span>" +
        '<span class="shop-name">' + esc(L(s.name)) + "</span>" +
        '<span class="shop-desc">' + esc(L(s.desc)) + "</span>" +
        '<span class="shop-link">' + esc(t("shop.visit")) + icon("arrow-ne") + "</span>" +
      "</a>";
    }).join("");
  }

  /* ── 6. 의뢰 · 템플릿 패널 ─────────────────────────────────────────── */
  function renderContact() {
    var chips = $("#contact-chips");
    if (chips) {
      var list = t("contact.chips");
      chips.innerHTML = (Array.isArray(list) ? list : []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    }

    var email = $("#contact-email");
    if (email && cfg.contact) {
      var subject = L(cfg.contact.subject) || "Hello";
      email.href = "mailto:" + cfg.contact.email + "?subject=" + encodeURIComponent(subject);
    }

    var tpl = cfg.template || {};
    var card = $("#template-card");
    if (card) {
      if (!tpl.href) { card.style.display = "none"; }
      else {
        var cta = $("#template-cta");
        if (cta) cta.href = tpl.href;
        var price = $("#template-price");
        if (price) price.textContent = L(tpl.price);
        var feats = $("#template-features");
        if (feats) {
          var fl = t("contact.templateFeatures");
          feats.innerHTML = (Array.isArray(fl) ? fl : []).map(function (f) {
            return "<li>" + icon("check") + "<span>" + esc(f) + "</span></li>";
          }).join("");
        }
        var note = $("#template-note");
        if (note) note.textContent = L(tpl.note);
      }
    }
  }

  /* ── 7. 모달 (라이트박스 · 구매) ───────────────────────────────────── */
  var modal = null, dialog = null, content = null;

  function lockScroll(on) {
    document.documentElement.style.overflow = on ? "hidden" : "";
    document.body.style.overflow = on ? "hidden" : "";
  }

  function showModal() {
    modal.hidden = false;
    lockScroll(true);
    document.body.classList.add("has-modal");
    if (dialog) { dialog.scrollTop = 0; dialog.focus({ preventScroll: true }); }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    content.innerHTML = "";
    lockScroll(false);
    document.body.classList.remove("has-modal");
    var opener = modalState.opener;
    modalState = { type: null, list: [], idx: 0, work: null, opener: null };
    if (opener && document.body.contains(opener)) opener.focus({ preventScroll: true });
  }

  /* 라이트박스 — 일반 공개 작품 크게 보기 */
  function renderLightbox() {
    var w = modalState.list[modalState.idx];
    if (!w) return;
    var total = modalState.list.length;
    var tags = (w.tags || []).map(function (tg) { return "<li>#" + esc(tg) + "</li>"; }).join("");
    content.innerHTML =
      '<div class="lightbox">' +
        '<div class="lightbox-media"><img src="' + esc(w.image) + '" alt="' + esc(L(w.title)) + '" width="800" height="1000"></div>' +
        '<div class="lightbox-info">' +
          '<p class="modal-kicker">' + esc(t("lightbox.kicker")) + " · N° " + pad2(works.indexOf(w) + 1) + "</p>" +
          '<h2 class="modal-title" id="modal-title">' + esc(L(w.title)) + "</h2>" +
          '<p class="modal-sub">' + esc(L(w.subtitle)) + "</p>" +
          '<p class="modal-desc">' + esc(L(w.desc)) + "</p>" +
          (tags ? '<ul class="tag-list" aria-label="' + esc(t("lightbox.tags")) + '">' + tags + "</ul>" : "") +
          '<dl class="meta-list">' +
            "<div><dt>" + esc(t("lightbox.medium")) + "</dt><dd>" + esc(L(w.medium)) + "</dd></div>" +
            "<div><dt>" + esc(t("lightbox.year")) + "</dt><dd>" + esc(w.year || "") + "</dd></div>" +
          "</dl>" +
          '<div class="lightbox-nav">' +
            '<button type="button" class="nav-btn" data-prev>' + icon("chev-left") + "<span>" + esc(t("lightbox.prev")) + "</span></button>" +
            '<span class="lightbox-count">' + (modalState.idx + 1) + " / " + total + "</span>" +
            '<button type="button" class="nav-btn" data-next><span>' + esc(t("lightbox.next")) + "</span>" + icon("chev-right") + "</button>" +
          "</div>" +
        "</div>" +
      "</div>";

    var prev = $("[data-prev]", content), next = $("[data-next]", content);
    if (prev) prev.addEventListener("click", function () { stepLightbox(-1); });
    if (next) next.addEventListener("click", function () { stepLightbox(1); });
  }

  function openLightbox(list, idx) {
    if (!list.length) return;
    modalState = { type: "lightbox", list: list, idx: (idx + list.length) % list.length, work: null, opener: modalState.opener };
    renderLightbox();
    showModal();
  }

  function stepLightbox(dir) {
    if (modalState.type !== "lightbox" || !modalState.list.length) return;
    modalState.idx = (modalState.idx + dir + modalState.list.length) % modalState.list.length;
    renderLightbox();
    var d = dialog; if (d) d.scrollTop = 0;
  }

  /* 구매 모달 — 잠금 티저 + 판매처 직행 버튼 */
  function renderPurchase(w) {
    var tags = (w.tags || []).map(function (tg) { return "<li>#" + esc(tg) + "</li>"; }).join("");
    var buyKeys = Array.isArray(w.buy) ? w.buy : [];
    var links = buyKeys.map(function (k) {
      return shops.filter(function (s) { return s.key === k; })[0];
    }).filter(Boolean).map(function (s) {
      return '<a class="buy-link" href="' + esc(s.url) + '" target="_blank" rel="noopener" style="--c:' + esc(s.accent || "#ffb47a") + '">' +
        '<span class="buy-badge" aria-hidden="true">' + esc(s.badge || String(L(s.name)).charAt(0)) + "</span>" +
        "<span>" + esc(L(s.name)) + " " + esc(t("locked.buyOn")) + "</span>" +
        icon("external") +
      "</a>";
    }).join("");

    content.innerHTML =
      '<div class="purchase">' +
        '<div class="purchase-media">' +
          '<img class="is-blurred" src="' + esc(w.image) + '" alt="' + esc(L(w.title)) + ' 잠금 미리보기" width="800" height="1000" draggable="false">' +
          '<div class="purchase-lock">' +
            '<span class="purchase-lock-icon">' + icon("lock") + "</span>" +
            '<span class="age-chip">' + esc(t("locked.age")) + "</span>" +
            '<strong>' + esc(t("locked.kicker")) + "</strong>" +
          "</div>" +
        "</div>" +
        '<div class="purchase-info">' +
          '<p class="modal-kicker">' + esc(t("locked.kicker")) + " · N° " + pad2(works.indexOf(w) + 1) + "</p>" +
          '<h2 class="modal-title" id="modal-title">' + esc(L(w.title)) + "</h2>" +
          '<p class="modal-sub">' + esc(L(w.subtitle)) + "</p>" +
          '<p class="modal-desc">' + esc(L(w.desc)) + "</p>" +
          (tags ? '<ul class="tag-list">' + tags + "</ul>" : "") +
          '<p class="purchase-price"><span class="purchase-price-label">' + esc(t("locked.price")) + " · </span>" + '<span class="purchase-price-num">' + esc(L(w.price)) + "</span></p>" +
          '<p class="purchase-note">' + esc(t("locked.note")) + "</p>" +
          '<div class="purchase-links">' + (links || '<p class="purchase-none">' + esc(t("locked.none")) + "</p>") + "</div>" +
          '<p class="purchase-teaser">' + esc(t("locked.teaser")) + "</p>" +
        "</div>" +
      "</div>";
  }

  function openPurchase(w) {
    modalState.work = w;
    renderPurchase(w);
    modalState = { type: "purchase", list: [], idx: 0, work: w, opener: modalState.opener };
    showModal();
  }

  function initModal() {
    modal = $("#modal");
    dialog = modal ? $(".modal-dialog", modal) : null;
    content = $("#modal-content");
    if (!modal) return;

    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (!modal || modal.hidden) return;
      if (e.key === "Escape") { closeModal(); return; }
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      // 간단한 포커스 트랩 (Tab 이 모달 밖으로 나가지 않게)
      if (e.key === "Tab" && dialog) {
        var f = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog).filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ── 8. 언어 전환 ──────────────────────────────────────────────────── */
  function setLang(next) {
    if (next !== "ko" && next !== "en") return;
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem("studio-lumina-lang", lang); } catch (e) { /* ignore */ }
    var wasOpen = modal && !modal.hidden ? { type: modalState.type, idx: modalState.idx, work: modalState.work, opener: modalState.opener } : null;
    applyI18n();
    renderMarquee();
    renderFilters();
    renderWorks();
    renderShops();
    renderContact();
    renderStats();
    if (wasOpen && modal) {
      modalState.opener = wasOpen.opener;
      if (wasOpen.type === "purchase" && wasOpen.work) openPurchase(wasOpen.work);
      else if (wasOpen.type === "lightbox") {
        var listPub = getFiltered().filter(function (x) { return !(x.locked || x.category === "special"); });
        var cur = modalState.list[wasOpen.idx];
        openLightbox(listPub, cur ? listPub.indexOf(cur) : 0);
      }
    }
    initNavActive();
  }

  function initLangToggle() {
    var btn = $("#lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () { setLang(lang === "ko" ? "en" : "ko"); });
  }

  /* ── 9. 헤더 · 모바일 메뉴 · 현재 섹션 ─────────────────────────────── */
  function initNavActive() {
    var path = (location.hash || "").replace("#", "");
    $$("#primary-nav a").forEach(function (a) {
      a.classList.toggle("is-current", a.getAttribute("href") === "#" + path);
    });
  }

  function initNavBehavior() {
    var header = $("#site-header");
    var toggle = $("#nav-toggle");
    var nav = $("#primary-nav");

    var onScroll = function () {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
      var current = "";
      ["works", "shop", "contact"].forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= 140) current = id;
      });
      $$("a", nav || document).forEach(function (a) {
        a.classList.toggle("is-current", a.getAttribute("href") === "#" + current);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toggle && nav) {
      var setOpen = function (open) {
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? t("menu.close") : t("menu.open"));
      };
      toggle.setAttribute("aria-label", t("menu.open"));
      toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
      nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    }
  }

  /* ── 10. 스크롤 등장 애니메이션 ────────────────────────────────────── */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    var targets = $$(".reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ── 시작 ───────────────────────────────────────────────────────────── */
  applyI18n();
  renderStats();
  renderMarquee();
  renderFilters();
  renderWorks();
  renderShops();
  renderContact();
  initModal();
  initLangToggle();
  initNavBehavior();
  initReveal();

  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();

  // 해시로 들어온 경우(예: index.html#shop) 스크롤 위치 보정
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 30);
  }
})();
