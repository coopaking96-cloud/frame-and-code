/* =========================================================================
   로스터리 달빛 — 01-local-cafe 템플릿 설정 파일
   -------------------------------------------------------------------------
   ★ 이 파일 하나만 수정하면 상호명 · 메뉴 · 가격 · 영업시간 · 주소 · 연락처가
     전부 바뀝니다. (HTML · CSS · JS 는 건드리지 않아도 됩니다.)
   ★ 수정 후 브라우저에서 새로고침(F5)만 하면 바로 반영됩니다.
   ★ 따옴표(")와 쉼표(,)를 지우지 않도록 주의해 주세요.
   ========================================================================= */

window.CAFE_CONFIG = {

  /* ── 1. 브랜드 / 상호 ─────────────────────────────────────────────── */
  brand: {
    name: "로스터리 달빛",                    // 상호명 (큰 제목)
    nameEn: "ROASTERY DALBIT",              // 영문 상호명 (작은 글씨)
    eyebrow: "진천 감성 카페 · 가상 데모",     // 히어로 맨 위 작은 문구
    tagline: "달빛처럼 포근한 한 잔, 진천의 작은 로스터리.",  // 히어로의 짧은 한 줄 소개
  },

  /* ── 2. 상단 메뉴 (섹션 id 는 menu / story / visit 고정) ─────────── */
  nav: [
    { id: "menu",  label: "메뉴" },
    { id: "story", label: "이야기" },
    { id: "visit", label: "오시는 길" },
  ],

  /* ── 3. 영업시간 ──────────────────────────────────────────────────────
     · hours : 실제 "영업 중 / 영업 종료 / 오늘 휴무" 자동 표시에 쓰이는 값.
               0=일요일, 1=월요일 … 6=토요일.  null 이면 그날은 휴무.
               시간은 24시간제 "HH:MM" 문자열로 적습니다.
     · hoursDisplay : 방문 안내 표에 보이는 줄 (자유롭게 묶어서 표시)      */
  hours: {
    0: { open: "11:00", close: "20:00" },  // 일요일
    1: { open: "10:00", close: "21:00" },  // 월요일
    2: null,                               // 화요일 — 휴무
    3: { open: "10:00", close: "21:00" },  // 수요일
    4: { open: "10:00", close: "21:00" },  // 목요일
    5: { open: "10:00", close: "21:00" },  // 금요일
    6: { open: "11:00", close: "20:00" },  // 토요일
  },
  hoursDisplay: [
    { days: "월 · 수 · 목 · 금", time: "10:00 – 21:00" },
    { days: "토 · 일",           time: "11:00 – 20:00" },
    { days: "화요일",            time: "휴무", closed: true },
  ],
  labels: {
    open: "영업 중",
    before: "오픈 준비 중",
    after: "영업 종료",
    closedToday: "오늘 휴무",
    untilClose: "오늘 {close}까지 영업",
    opensAt: "오늘 {open} – {close} 영업",
    closedNext: "오늘은 휴무 · {day} {open} 오픈",
    endedNext: "오늘 영업이 끝났습니다 · {day} {open} 오픈",
    weekdayNames: ["일", "월", "화", "수", "목", "금", "토"],
    today: "오늘",
    closedCell: "휴무",
  },

  /* ── 4. 히어로 하단 3가지 특징 (icon: bean / parking / cup / wifi / clock / star) */
  highlights: [
    { icon: "bean",    label: "직접 로스팅", text: "매주 수요일 소량 로스팅" },
    { icon: "parking", label: "주차",        text: "매장 앞 2대" },
    { icon: "cup",     label: "포장",        text: "전 메뉴 테이크아웃" },
  ],

  /* ── 5. 시그니처 메뉴 ─────────────────────────────────────────────────
     · categories : 탭 이름 (id 는 아래 items 의 category 값과 같아야 함)
     · items : name(이름) / nameEn(영문, 없어도 됨) / category / price(숫자, 원)
               desc(설명) / badge(선택: {type, label}) / icon
     · badge.type : "best"(베스트) | "recommended"(추천) | "new"(신메뉴)
     · icon : cup | latte | iced | tea | ade | cake | bakery | bean          */
  menu: {
    eyebrow: "MENU",
    title: "시그니처 메뉴",
    desc: "달빛에서 가장 사랑받는 한 잔과 갓 구운 디저트.",
    note: "모든 가격은 VAT 포함이며, 원두는 200g 단위로 포장 판매합니다.",
    categories: [
      { id: "coffee",    label: "커피" },
      { id: "noncoffee", label: "논커피" },
      { id: "dessert",   label: "디저트" },
    ],
    items: [
      { name: "달빛 라떼", nameEn: "Dalbit Latte", category: "coffee", price: 6500,
        desc: "직접 볶은 에스프레소와 수제 바닐라 시럽, 부드러운 우유 거품.",
        badge: { type: "best", label: "베스트" }, icon: "latte" },
      { name: "달빛 크림 콜드브루", nameEn: "Cream Cold Brew", category: "coffee", price: 6800,
        desc: "12시간 저온 추출한 콜드브루 위에 달콤한 크림 폼을 올렸습니다.",
        badge: { type: "recommended", label: "추천" }, icon: "iced" },
      { name: "에스프레소", nameEn: "Espresso", category: "coffee", price: 4500,
        desc: "초콜릿과 견과류 향이 살아 있는 하우스 블렌드.", icon: "cup" },
      { name: "플랫 화이트", nameEn: "Flat White", category: "coffee", price: 5500,
        desc: "진한 리스트레토와 미세한 우유 거품의 균형.", icon: "latte" },
      { name: "원두 200g", nameEn: "House Blend Beans", category: "coffee", price: 14000,
        desc: "매주 볶는 당일 로스팅 원두. 홀빈 또는 분쇄 선택 가능.", icon: "bean" },

      { name: "무화과 블랙티", nameEn: "Fig Black Tea", category: "noncoffee", price: 6000,
        desc: "무화과와 히비스커스의 새콤달콤한 향, 디카페인.",
        badge: { type: "new", label: "신메뉴" }, icon: "tea" },
      { name: "청귤 에이드", nameEn: "Green Tangerine Ade", category: "noncoffee", price: 6500,
        desc: "제주 청귤청을 넣어 상큼하게 만든 탄산 에이드.", icon: "ade" },
      { name: "메론 우유", nameEn: "Melon Milk", category: "noncoffee", price: 6000,
        desc: "달콤한 메론 시럽과 고소한 우유, 부드러운 아이스 음료.", icon: "iced" },
      { name: "쑥 크림 라떼", nameEn: "Mugwort Cream Latte", category: "noncoffee", price: 6300,
        desc: "고소한 국내산 쑥 페이스트와 우유가 만나 봄의 맛을 냅니다.", icon: "cup" },

      { name: "바스크 치즈 케이크", nameEn: "Basque Cheesecake", category: "dessert", price: 7500,
        desc: "겉은 진하게 구워 속은 촉촉한 바스크 스타일.",
        badge: { type: "recommended", label: "추천" }, icon: "cake" },
      { name: "솔티드 버터 스콘", nameEn: "Salted Butter Scone", category: "dessert", price: 4500,
        desc: "매일 아침 구워 내는 버터 가득 스콘.", icon: "bakery" },
      { name: "딸기 크럼블 타르트", nameEn: "Strawberry Crumble Tart", category: "dessert", price: 7800,
        desc: "제철 딸기와 바삭한 크럼블이 올라간 타르트.",
        badge: { type: "new", label: "신메뉴" }, icon: "cake" },
      { name: "레몬 파운드 케이크", nameEn: "Lemon Pound Cake", category: "dessert", price: 5000,
        desc: "상큼한 레몬 아이싱을 올린 조각 케이크.", icon: "bakery" },
    ],
  },

  /* ── 6. 공간 & 브랜드 스토리 (3장 카드) ─────────────────────────────
     · image : assets/ 안의 이미지 경로 (내 가게 사진으로 바꿔 주세요)
     · 권장 비율 10:7 (예: 1000×700px, jpg·webp) — CSS가 object-fit: cover 로 꽉 채웁니다 */
  story: {
    eyebrow: "SPACE & STORY",
    title: "달빛이 머무는 자리",
    lead: "작은 로스터리에서 시작해, 동네 사람들이 잠시 쉬어 가는 창가 자리를 만들었습니다. 세 가지 이야기로 달빛을 소개합니다.",
    cards: [
      { image: "assets/story-window.jpg", alt: "통창으로 햇살이 들어오는 우드 톤 로스터리 카페의 창가 좌석",
        title: "햇살 드는 창가 자리",
        text: "오후 두 시면 창가로 길게 드는 햇살. 노트북 한 대, 책 한 권이면 하루가 충분히 포근해지는 자리입니다." },
      { image: "assets/story-roasting.jpg", alt: "갓 볶은 원두와 핸드드립으로 커피를 내리는 모습",
        title: "매주 볶는 작은 로스터리",
        text: "수요일마다 소량씩 직접 로스팅합니다. 산미와 밸런스 사이에서 매일 같은 맛을 내는 하우스 블렌드를 지킵니다." },
      { image: "assets/story-dessert.jpg", alt: "자연광 아래 접시에 담긴 바스크 치즈케이크와 제철 과일 디저트",
        title: "매일 아침 구운 디저트",
        text: "바스크 치즈 케이크와 버터 스콘은 매일 아침 매장에서 굽습니다. 계절에 따라 과일 타르트가 바뀝니다." },
    ],
    demoNote: " 이 페이지는 템플릿 시연을 위해 만든 '로스터리 달빛' 가상 데모입니다. 실제 매장·메뉴·주소·연락처가 아니며, 예시로 적힌 전화번호와 계정도 실제로 연결되지 않습니다.",
  },

  /* ── 7. 영업 정보 & 오시는 길 ───────────────────────────────────────
     · mapUrl : {query} 자리에 mapQuery 가 들어가 네이버 지도 검색 주소가 됩니다.
     · instagramUrl : "" 로 두면 인스타그램 버튼이 숨겨집니다.
     · phone : 숫자만 넣어도 tel: 링크가 자동으로 만들어집니다.             */
  visit: {
    eyebrow: "VISIT",
    title: "오시는 길",
    desc: "진천읍 중심가, 조용한 골목 끝에 있습니다.",
    hoursTitle: "영업 시간",
    factsTitle: "알아두실 점",
    facts: [
      { icon: "clock", label: "휴무일",        text: "매주 화요일 (공휴일은 정상 영업)" },
      { icon: "parking", label: "주차",        text: "매장 앞 2대 · 인근 공영주차장 도보 5분" },
      { icon: "wifi",  label: "포장 · 와이파이", text: "전 메뉴 포장 가능 · 무선 인터넷 제공" },
    ],
    address: "충북 진천군 진천읍 성석로 12, 달빛상가 1층",
    addressNote: "※ 예시 주소입니다. 실제 주소로 바꿔 주세요.",
    phone: "010-0000-0000",
    callLabel: "전화하기",
    instagram: "@dalbit_demo",
    instagramUrl: "https://www.instagram.com/",
    mapQuery: "진천읍 카페",
    mapUrl: "https://map.naver.com/p/search/{query}",
    mapHint: "지도 버튼을 누르면 네이버 지도 검색 결과로 이동합니다. (지도 이미지는 예시 약도입니다)",
    copyLabel: "주소 복사",
    copiedMessage: "주소가 클립보드에 복사되었습니다.",
    copyFailMessage: "복사에 실패했습니다. 주소를 길게 눌러 복사해 주세요.",
  },

  /* ── 8. 하단 '제작 문의' 배너 ───────────────────────────────────────
     · ctaHref : mailto:내이메일?subject=... 또는 카카오톡/폼 링크 */
  banner: {
    tag: "DEMO TEMPLATE",
    title: "이 템플릿으로 내 가게 홈페이지 만들기",
    text: "가게 이름·메뉴·가격·영업시간만 바꾸면 5분 만에 우리 가게 홈페이지가 완성됩니다. 서버비 없는 정적 사이트라 GitHub Pages·Netlify·Vercel에 무료로 올릴 수 있습니다.",
    ctaLabel: "제작 문의하기",
    ctaHref: "mailto:hello@example.com?subject=%EC%98%81%EC%97%85%20%ED%99%88%ED%8E%98%EC%9D%B4%EC%A7%80%20%EC%A0%9C%EC%9E%91%20%EB%AC%B8%EC%9D%98",
    note: "가상 데모 페이지입니다 · 문의용 이메일 주소는 실제 주소로 바꿔 주세요.",
  },

  /* ── 9. 푸터 ─────────────────────────────────────────────────────── */
  footer: {
    note: "본 페이지는 템플릿 시연용 가상의 카페입니다. 실제 매장 정보가 아닙니다.",
  },
};
