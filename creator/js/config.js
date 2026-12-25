/* =========================================================================
   STUDIO LUMINA — 02-creator-portfolio 템플릿 설정 파일
   -------------------------------------------------------------------------
   ★ 이 파일 하나만 수정하면 이름 · 소개 · 작품 목록 · 판매처 URL ·
     한국어/영어 텍스트가 전부 바뀝니다. (HTML · CSS · JS 는 그대로 두세요.)
   ★ 수정 후 브라우저 새로고침(F5)이면 바로 반영됩니다.
   ★ 화면에 보이는 글자는 대부분 { ko: "한국어", en: "English" } 형태입니다.
     한쪽 언어만 써도 되지만, 둘 다 적으면 언어 전환 버튼이 완벽하게 동작합니다.
   ========================================================================= */

window.STUDIO_CONFIG = {

  /* ── 1. 브랜드 ───────────────────────────────────────────────────────
     brand.name 의 마지막 단어가 히어로 제목에서 그라데이션으로 강조됩니다. */
  brand: {
    name: "STUDIO LUMINA",
    handle: "@studio.lumina",
  },

  /* ── 2. 기본 언어 · 문의 이메일 ─────────────────────────────────────
     defaultLang : "ko" 또는 "en"
     email       : '이메일로 문의하기' 버튼의 받는 주소 (예시 주소를 바꿔 주세요) */
  defaultLang: "ko",
  contact: {
    email: "hello@studiolumina.demo",
    subject: {
      ko: "[STUDIO LUMINA] 작품 의뢰 · 협업 문의",
      en: "[STUDIO LUMINA] Commission / collaboration inquiry",
    },
  },

  /* ── 3. 템플릿 구매 안내 카드 ───────────────────────────────────────
     template.href : 판매 페이지 주소 (Gumroad · 크티 · 랜딩페이지 등)
     template.href 를 "" 로 두면 카드가 숨겨집니다. */
  template: {
    href: "https://example.com/studio-lumina-template",
    price: { ko: "₩29,000", en: "$19" },
    note: {
      ko: "※ 데모 링크입니다 — 실제 판매 페이지 주소로 바꿔 주세요.",
      en: "※ Demo link — replace with your real sales page URL.",
    },
  },

  /* ── 4. 판매처 목록 ──────────────────────────────────────────────────
     · key   : 아래 works[].buy 에서 이 판매처를 부를 때 쓰는 이름 (영문 소문자)
     · name  : 화면에 보이는 이름
     · desc  : 한 줄 설명
     · url   : 판매처 주소 (내 스토어 주소로 바꾸세요)
     · accent: 포인트 색상 (#hex)
     · badge : 아이콘 자리에 들어갈 짧은 글자 (1~2자)
     순서가 화면 순서입니다. 필요 없는 판매처는 줄을 지우면 됩니다.            */
  shops: [
    { key: "gumroad", name: "Gumroad", desc: { ko: "디지털 브로마이드 · 컬렉션 PDF (해외 결제)", en: "Digital bromides & collection PDFs" },
      url: "https://coopaking.gumroad.com", accent: "#ff90e8", badge: "G" },
    { key: "kofi", name: "Ko-fi", desc: { ko: "컬렉션 · 무료 샘플 (PayPal 결제)", en: "Collections & free samples via PayPal" },
      url: "https://ko-fi.com/coopaking", accent: "#ff9a8f", badge: "K" },
    { key: "booth", name: "BOOTH", desc: { ko: "일본어 · 엔화 결제, pixiv 계정으로 구매", en: "JPY checkout with a pixiv account" },
      url: "https://kupa-ai-art.booth.pm", accent: "#ff7a6b", badge: "B" },
    { key: "ctee", name: { ko: "크티 CTEE", en: "CTEE (KR)" }, desc: { ko: "국내 결제 · 원화 결제에 편리", en: "Korean checkout in KRW" },
      url: "https://ctee.kr/place/kupa_ai_art", accent: "#7be0a5", badge: "C" },
    { key: "postype", name: { ko: "포스타입 POSTYPE", en: "POSTYPE" }, desc: { ko: "새 소식과 컬렉션 소개 글", en: "Updates & collection notes" },
      url: "https://www.postype.com/@kupa-ai-art", accent: "#7ab8ff", badge: "P" },
  ],

  /* ── 5. 작품 목록 ────────────────────────────────────────────────────
     · id       : 고유 이름 (영문 소문자 · 숫자 · 하이픈)
     · image    : assets/ 안의 이미지 경로 (본인 작품 이미지로 바꾸세요)
     · category : "public" (일반 공개) 또는 "special" (스페셜 18+)
     · locked   : true 면 잠금 티저 카드(블러 + 자물쇠 + 구매 모달)로 표시
     · age      : true 면 18+ 배지를 표시
     · title / subtitle / desc / medium : { ko, en }
     · tags     : 키워드 배열
     · year     : 제작 연도
     · price    : 잠금 작품의 가격 { ko, en }
     · buy      : 구매 버튼을 띄울 판매처 key 목록 (위 shops 의 key)
     공개 작품은 카드를 누르면 라이트박스로 크게 보이고,
     잠금 작품은 눌렀을 때 블러 티저 + 판매처 구매 버튼 모달이 열립니다.   */
  works: [
    {
      id: "aurora-veil", image: "assets/work-01.svg", category: "public", locked: false, age: false, year: "2026",
      title: { ko: "오로라 베일", en: "Aurora Veil" },
      subtitle: { ko: "빛의 연구 · Vol. 01", en: "Studies in Light · Vol. 01" },
      desc: { ko: "어둠 위로 흘러내리는 오로라 리본. 긴 노출의 빛 궤적을 겹쳐 그린 추상 연구작입니다.",
              en: "Aurora ribbons pouring through the dark — an abstract study built from layered light trails." },
      medium: { ko: "디지털 아트 · AI 생성 + 포스트 프로세싱", en: "Digital art · AI-assisted + post-processing" },
      tags: ["Aurora", "Ribbon", "Long exposure"],
    },
    {
      id: "solar-bloom", image: "assets/work-02.svg", category: "public", locked: false, age: false, year: "2026",
      title: { ko: "솔라 블룸", en: "Solar Bloom" },
      subtitle: { ko: "빛의 연구 · Vol. 02", en: "Studies in Light · Vol. 02" },
      desc: { ko: "한 점의 햇빛이 동심원으로 피어나는 순간. 따뜻한 주광과 지평선의 균형을 담았습니다.",
              en: "A single point of sunlight blooming into concentric rings — a balance of warm key light and horizon." },
      medium: { ko: "디지털 아트 · AI 생성 + 포스트 프로세싱", en: "Digital art · AI-assisted + post-processing" },
      tags: ["Sun", "Radial", "Warm light"],
    },
    {
      id: "glass-tide", image: "assets/work-03.svg", category: "public", locked: false, age: false, year: "2026",
      title: { ko: "글래스 타이드", en: "Glass Tide" },
      subtitle: { ko: "빛의 연구 · Vol. 03", en: "Studies in Light · Vol. 03" },
      desc: { ko: "유리처럼 투명한 물결이 겹쳐지는 순간을 포착했습니다. 청록빛 반사와 부드러운 곡선이 포인트입니다.",
              en: "Translucent glass-like waves overlapping in teal reflections and soft curves." },
      medium: { ko: "디지털 아트 · AI 생성 + 포스트 프로세싱", en: "Digital art · AI-assisted + post-processing" },
      tags: ["Glass", "Wave", "Teal"],
    },
    {
      id: "nocturne-03", image: "assets/work-04.svg", category: "public", locked: false, age: false, year: "2026",
      title: { ko: "녹턴 No.3", en: "Nocturne No.3" },
      subtitle: { ko: "밤의 에디토리얼", en: "Night Editorial" },
      desc: { ko: "고요한 수평선 위로 달이 떠오르는 밤. 깊은 남색 톤과 얇은 수평선으로 정적인 리듬을 만들었습니다.",
              en: "A moon rising over a quiet horizon — a still rhythm in deep indigo and thin linework." },
      medium: { ko: "디지털 아트 · AI 생성 + 포스트 프로세싱", en: "Digital art · AI-assisted + post-processing" },
      tags: ["Moon", "Nocturne", "Indigo"],
    },
    {
      id: "prism-fold", image: "assets/work-05.svg", category: "public", locked: false, age: false, year: "2026",
      title: { ko: "프리즘 폴드", en: "Prism Fold" },
      subtitle: { ko: "밤의 에디토리얼", en: "Night Editorial" },
      desc: { ko: "프리즘을 접은 듯한 면 분할. 복숭아빛과 보랏빛 그라데이션이 각기 다른 방향으로 빛을 받습니다.",
              en: "Faceted planes like folded prism glass, each catching peach and violet gradients from a different angle." },
      medium: { ko: "디지털 아트 · AI 생성 + 포스트 프로세싱", en: "Digital art · AI-assisted + post-processing" },
      tags: ["Prism", "Facet", "Gradient"],
    },
    {
      id: "soft-static", image: "assets/work-06.svg", category: "public", locked: false, age: false, year: "2026",
      title: { ko: "소프트 스태틱", en: "Soft Static" },
      subtitle: { ko: "밤의 에디토리얼", en: "Night Editorial" },
      desc: { ko: "밝은 종이 위에 하프톤 패턴으로 오브를 풀어낸 실험적인 에디토리얼 컷. 인쇄물 같은 질감이 특징입니다.",
              en: "A bright editorial experiment: a gradient orb dissolving into halftone dots like a printed poster." },
      medium: { ko: "디지털 아트 · AI 생성 + 포스트 프로세싱", en: "Digital art · AI-assisted + post-processing" },
      tags: ["Halftone", "Editorial", "Light"],
    },

    /* ── 스페셜 에디션 (잠금 티저 카드) ─────────────────────────────── */
    {
      id: "velvet-dusk", image: "assets/work-07.svg", category: "special", locked: true, age: true, year: "2026",
      title: { ko: "벨벳 더스크", en: "Velvet Dusk" },
      subtitle: { ko: "스페셜 에디션 · No.01", en: "Special Edition · No.01" },
      desc: { ko: "해 질 무렵의 벨벳 같은 공기. 짙은 크림슨과 자주빛 리본이 화면을 감쌉니다.",
              en: "Velvet evening air — deep crimson and violet ribbons wrapping the frame." },
      medium: { ko: "디지털 아트 · 스페셜 에디션 (성인 이용자 전용)", en: "Digital art · Special edition (18+)" },
      tags: ["Velvet", "Dusk", "18+"],
      price: { ko: "₩6,900", en: "$4.99" },
      buy: ["gumroad", "kofi", "ctee"],
    },
    {
      id: "midnight-silk", image: "assets/work-08.svg", category: "special", locked: true, age: true, year: "2026",
      title: { ko: "미드나이트 실크", en: "Midnight Silk" },
      subtitle: { ko: "스페셜 에디션 · No.02", en: "Special Edition · No.02" },
      desc: { ko: "자정의 실크처럼 흐르는 곡선. 차가운 은빛 하이라이트가 어둠을 따라 미끄러집니다.",
              en: "Curves flowing like midnight silk, cold silver highlights sliding through the dark." },
      medium: { ko: "디지털 아트 · 스페셜 에디션 (성인 이용자 전용)", en: "Digital art · Special edition (18+)" },
      tags: ["Silk", "Midnight", "18+"],
      price: { ko: "₩6,900", en: "$4.99" },
      buy: ["gumroad", "kofi", "ctee"],
    },
    {
      id: "ember-veil", image: "assets/work-09.svg", category: "special", locked: true, age: true, year: "2026",
      title: { ko: "엠버 베일", en: "Ember Veil" },
      subtitle: { ko: "스페셜 에디션 · No.03", en: "Special Edition · No.03" },
      desc: { ko: "꺼져가는 불씨 위로 피어오르는 안개. 주홍빛 입자와 어두운 여운이 남습니다.",
              en: "Mist rising over dying embers — vermilion sparks and a dark afterglow." },
      medium: { ko: "디지털 아트 · 스페셜 에디션 (성인 이용자 전용)", en: "Digital art · Special edition (18+)" },
      tags: ["Ember", "Veil", "18+"],
      price: { ko: "₩6,900", en: "$4.99" },
      buy: ["gumroad", "kofi", "ctee"],
    },
  ],

  /* ── 6. 화면 문구 (한국어 / English) ────────────────────────────────
     같은 모양으로 ko 와 en 두 벌이 있습니다. 문구를 바꾸려면 해당 언어의
     항목을 고치면 됩니다. 두 언어에 모두 있는 키는 그대로 두세요.           */
  ui: {
    ko: {
      a11y: { skip: "작품으로 건너뛰기" },
      nav: { works: "작품", shop: "디지털 샵", contact: "의뢰 · 문의" },
      menu: { open: "메뉴 열기", close: "메뉴 닫기" },
      hero: {
        kicker: "AI ARTIST · EDITORIAL COLLECTION",
        role: "루미나 — AI 아트 디렉터 & 디지털 아티스트",
        tagline: "빛을 소재 삼아, 감정의 장면을 만듭니다.",
        desc: "자연광과 유리, 안개 같은 추상 요소를 AI로 생성하고 직접 다듬어 에디토리얼 톤의 컬렉션으로 출판합니다. 일반 공개 작품과 성인 이용자를 위한 스페셜 에디션을 함께 선보입니다.",
        cta: "최신 컬렉션 보러가기",
        cta2: "디지털 샵 둘러보기",
        statsWorks: "공개 작품",
        statsSpecial: "스페셜 에디션",
        statsShops: "판매처",
        scroll: "SCROLL TO EXPLORE",
      },
      marquee: ["AI ART DIRECTION", "EDITORIAL LIGHT", "DIGITAL COLLECTIBLE", "CHARACTER & MOOD", "LIMITED EDITION"],
      works: {
        eyebrow: "SELECTED WORKS",
        title: "작품 갤러리",
        desc: "빛의 연구 시리즈부터 성인 이용자 전용 스페셜 에디션까지. 카드를 누르면 크게 볼 수 있습니다.",
        filters: { all: "전체", public: "일반 공개", special: "스페셜 18+" },
        view: "크게 보기",
        locked: "유료 잠금",
        lockedHint: "잠금 해제 · 구매처 보기",
        specialLabel: "스페셜 18+",
        publicLabel: "일반 공개",
        demoNote: "※ 카드 이미지는 템플릿 시연용으로 제작한 자체 오리지널 아트워크입니다. 실제 작품 이미지로 교체해 보세요.",
        empty: "이 분류의 작품이 아직 없습니다.",
      },
      lightbox: {
        kicker: "SELECTED WORK",
        medium: "제작",
        year: "연도",
        tags: "키워드",
        prev: "이전 작품",
        next: "다음 작품",
        close: "닫기",
      },
      locked: {
        kicker: "SPECIAL EDITION · 18+",
        age: "18+",
        price: "가격",
        buyOn: "에서 구매",
        unlock: "잠금 해제하고 구매하기",
        note: "성인 이용자 전용 스페셜 컷입니다. 구매 완료 후 선택한 판매처에서 잠금 해제된 고해상도 원본을 내려받을 수 있습니다.",
        teaser: "※ 화면의 이미지는 시연용으로 블러 처리된 티저입니다. 실제 구매 시 또렷한 원본이 제공됩니다.",
        none: "연결된 판매처가 아직 없습니다. config.js 의 shops 와 works[].buy 를 확인해 주세요.",
      },
      shop: {
        eyebrow: "DIGITAL SHOP",
        title: "판매처",
        desc: "컬렉션 PDF와 디지털 브로마이드는 아래 판매처에서 구매할 수 있습니다. 해외 결제는 Gumroad · Ko-fi · BOOTH, 국내 결제는 크티를 추천합니다.",
        visit: "방문하기",
        note: "※ 판매처 주소는 config.js 의 shops 배열에서 바꿀 수 있습니다.",
      },
      contact: {
        eyebrow: "COMMISSION & COLLAB",
        title: "의뢰 · 협업 문의",
        desc: "커버 아트, 캐릭터 시트, 브랜드 비주얼, 컬렉션 기획까지 — 짧은 브리프만 보내 주시면 일정과 견적을 정리해 답장드립니다.",
        chips: ["커버 아트", "캐릭터 시트", "브랜드 비주얼", "컬렉션 기획", "SNS 비주얼"],
        emailCta: "이메일로 문의하기",
        responseNote: "영업일 기준 2–3일 내 회신 · 예시 이메일 주소이므로 실제 주소로 바꿔 주세요.",
        templateTag: "TEMPLATE",
        templateTitle: "이 템플릿 구매하기",
        templateDesc: "STUDIO LUMINA 템플릿은 한/영 전환, 작품 필터, 잠금 티저 모달, 판매처 섹션이 모두 들어 있는 정적 포트폴리오 템플릿입니다.",
        templatePriceNote: "1회 구매 · 1인 1사이트 라이선스",
        templateFeatures: [
          "HTML · CSS · Vanilla JS (빌드 도구 불필요)",
          "config.js 한 파일로 이름 · 작품 · 판매처 수정",
          "한국어 / English 전환 내장",
          "GitHub Pages · Netlify 무료 배포",
        ],
        templateCta: "템플릿 구매 페이지로",
      },
      footer: {
        note: "본 페이지는 템플릿 시연용 가상의 크리에이터 'STUDIO LUMINA' 포트폴리오입니다. 실제 작가 · 작품 · 판매처가 아닙니다.",
        rights: "All rights reserved.",
        top: "맨 위로",
      },
      meta: {
        title: "STUDIO LUMINA — AI 아트 디렉션 포트폴리오 (가상 데모 템플릿)",
      },
    },

    en: {
      a11y: { skip: "Skip to works" },
      nav: { works: "Works", shop: "Digital Shop", contact: "Contact" },
      menu: { open: "Open menu", close: "Close menu" },
      hero: {
        kicker: "AI ARTIST · EDITORIAL COLLECTION",
        role: "Lumina — AI art director & digital artist",
        tagline: "Shaping scenes of feeling out of light.",
        desc: "I generate and hand-finish abstract elements — natural light, glass, mist — and publish them as editorial-toned collections. Public works sit alongside a special edition for adult audiences.",
        cta: "View the latest collection",
        cta2: "Browse the digital shop",
        statsWorks: "Public works",
        statsSpecial: "Special editions",
        statsShops: "Storefronts",
        scroll: "SCROLL TO EXPLORE",
      },
      marquee: ["AI ART DIRECTION", "EDITORIAL LIGHT", "DIGITAL COLLECTIBLE", "CHARACTER & MOOD", "LIMITED EDITION"],
      works: {
        eyebrow: "SELECTED WORKS",
        title: "Selected Works",
        desc: "From the Studies in Light series to the 18+ special edition. Tap a card to view it large.",
        filters: { all: "All", public: "Public", special: "Special 18+" },
        view: "View large",
        locked: "Paid & locked",
        lockedHint: "Unlock · view stores",
        specialLabel: "Special 18+",
        publicLabel: "Public",
        demoNote: "※ All card images are original demo artworks made for this template. Swap in your own pieces.",
        empty: "No works in this category yet.",
      },
      lightbox: {
        kicker: "SELECTED WORK",
        medium: "Medium",
        year: "Year",
        tags: "Tags",
        prev: "Previous",
        next: "Next",
        close: "Close",
      },
      locked: {
        kicker: "SPECIAL EDITION · 18+",
        age: "18+",
        price: "Price",
        buyOn: "Buy on",
        unlock: "Unlock & buy",
        note: "An 18+ special cut. After purchase you can download the unlocked, high-resolution original from the store you chose.",
        teaser: "※ The image shown is a blurred teaser for demonstration. The purchased file is sharp and full resolution.",
        none: "No storefront linked yet. Check shops and works[].buy in config.js.",
      },
      shop: {
        eyebrow: "DIGITAL SHOP",
        title: "Storefronts",
        desc: "Collection PDFs and digital bromides are available at the stores below. Gumroad · Ko-fi · BOOTH for international checkout, CTEE for Korea.",
        visit: "Visit",
        note: "※ Storefront URLs live in the shops array of config.js.",
      },
      contact: {
        eyebrow: "COMMISSION & COLLAB",
        title: "Commissions & collaborations",
        desc: "Cover art, character sheets, brand visuals, collection planning — send a short brief and I'll reply with a schedule and quote.",
        chips: ["Cover art", "Character sheets", "Brand visuals", "Collection planning", "Social visuals"],
        emailCta: "Email me",
        responseNote: "Reply within 2–3 business days · this is a demo email address; replace it with your own.",
        templateTag: "TEMPLATE",
        templateTitle: "Buy this template",
        templateDesc: "STUDIO LUMINA is a static portfolio template with KO/EN switching, work filters, locked-teaser modals and a storefront section built in.",
        templatePriceNote: "One-time purchase · one site per license",
        templateFeatures: [
          "HTML · CSS · Vanilla JS — no build tools",
          "Edit names, works and stores in one config.js",
          "Built-in Korean / English toggle",
          "Free hosting on GitHub Pages · Netlify",
        ],
        templateCta: "Go to the template page",
      },
      footer: {
        note: "This page is a virtual demo portfolio for the fictional creator 'STUDIO LUMINA'. Not a real artist, artwork or storefront.",
        rights: "All rights reserved.",
        top: "Back to top",
      },
      meta: {
        title: "STUDIO LUMINA — AI Art Direction Portfolio (demo template)",
      },
    },
  },
};
