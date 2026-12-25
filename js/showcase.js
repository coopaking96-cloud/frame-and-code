/* FRAME & CODE (프레임 앤 코드) — 통합 포트폴리오 쇼케이스 (work/web-showcase) */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var topbar = document.getElementById("topbar");
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("nav-toggle");
  var toast = document.getElementById("toast");
  var year = document.getElementById("year");
  var toastTimer = null;

  /* 연도 */
  if (year) year.textContent = String(new Date().getFullYear());

  /* 상단 바 스크롤 상태 */
  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 모바일 메뉴 */
  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });
  }
  if (nav) {
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
  }
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 900) setNav(false);
  });

  /* 토스트 */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  /* '준비 중' 채널 버튼 */
  Array.prototype.forEach.call(document.querySelectorAll("[data-soon]"), function (btn) {
    btn.addEventListener("click", function () {
      showToast(btn.getAttribute("data-soon") || "준비 중입니다.");
    });
  });

  /* 스크롤 등장 */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-in"); });
  }
})();
