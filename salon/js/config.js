/* =========================================================================
   아뜰리에 봄 — 03-beauty-salon 템플릿 설정 파일
   -------------------------------------------------------------------------
   ★ 이 파일 하나만 수정하면 상호명 · 시술 메뉴 · 가격 · 디자이너 · 갤러리 ·
     예약 버튼 · 주소 · 연락처 · 색상 포인트가 전부 바뀝니다.
     (index.html · css · app.js 는 건드리지 않아도 됩니다.)
   ★ 수정 후 브라우저에서 새로고침(F5)만 하면 바로 반영됩니다.
   ★ 따옴표(")와 쉼표(,)를 지우지 않도록 주의해 주세요.
   ★ 이미지는 assets/ 폴더에 넣고 "assets/파일명" 으로 적으면 됩니다.
   ========================================================================= */

window.SALON_CONFIG = {

  /* ── 0. 색상 포인트 (브랜드 컬러로 전체 테마가 바뀝니다) ─────────────── */
  theme: {
    primary:     "#b76e79",   // 메인 로즈 컬러 (버튼 · 강조)
    primaryDeep: "#8f505c",   // 진한 로즈 (호버 · 제목 강조)
    accent:      "#d7a79e",   // 보조 블러시 (배지 · 장식)
    accentSoft:  "#f7e9e3",   // 아주 연한 블러시 (배경 포인트)
    bg:          "#fcf8f3",   // 아이보리 페이지 배경
    surface:     "#ffffff",   // 카드 배경
    ink:         "#2f2422",   // 본문 진한 글씨
    muted:       "#7c6a64",   // 보조 글씨
    line:        "#ecdfd7",   // 구분선 · 테두리
  },

  /* ── 0-1. 브라우저 탭 제목 · 검색 설명 (meta) ─────────────────────── */
  meta: {
    title: "아뜰리에 봄 — 미용실 · 네일샵 (가상 데모 템플릿)",
    description: "봄처럼 가볍고 오래가는 스타일. 1:1 상담 예약제 미용실 · 네일샵 원페이지 홈페이지 템플릿(가상 데모)입니다.",
  },

  /* ── 1. 브랜드 / 상호 ─────────────────────────────────────────────── */
  brand: {
    name: "아뜰리에 봄",                       // 상호명
    nameEn: "ATELIER BOM",                   // 영문 상호명
    eyebrow: "가상 데모 · 헤어 & 네일 살롱",    // 히어로 맨 위 작은 문구
    tagline: "봄처럼 가볍고, 오래가는 스타일.",
    description: "두피와 모발 결을 먼저 살피는 1:1 상담. 컷 · 펌 · 염색부터 네일과 클리닉까지, 예약제로 차분하게 진행합니다.",
  },

  /* ── 2. 가상 데모 안내 (맨 위 띠 + 하단 배너) ───────────────────────── */
  demoNotice: {
    badge: "DEMO",
    text: "가상 데모 페이지입니다 · '아뜰리에 봄'은 실제 매장이 아니며 가격 · 주소 · 계정은 모두 예시입니다.",
    title: "이 페이지는 가상 데모입니다",
    body: "템플릿 시연을 위해 만든 가상의 미용실 '아뜰리에 봄'입니다. 실제 매장 · 디자이너 · 가격 정보가 아니며, 예시로 적힌 전화번호 · 주소 · 예약 링크는 실제로 연결되지 않습니다.",
  },

  /* ── 3. 상단 메뉴 (섹션 id 는 services / gallery / designers / visit 고정) */
  nav: [
    { id: "services",  label: "시술·가격" },
    { id: "gallery",   label: "스타일" },
    { id: "designers", label: "디자이너" },
    { id: "visit",     label: "오시는 길" },
  ],

  /* ── 4. 히어로 (풀스크린 배경 사진 + 간결한 카피) ───────────────────────
     · image : 화면 전체를 채우는 와이드 배경 사진 (assets/ 안의 가로형 사진 권장)
     · 글자는 사진 위 왼쪽에 겹쳐 보이며, 상호명 · 한 줄 소개 · 버튼만 크게 보입니다 */
  hero: {
    image: "assets/hero-salon.jpg",           // 히어로 풀블리드 배경 사진
    imageAlt: "",
    ctaPrimary: { label: "예약 문의", href: "#booking" },
    ctaSecondary: { label: "가격표 보기", href: "#services" },
    stats: [
      { value: "화–토 10–21시", label: "예약제 운영" },
      { value: "1:1 상담",      label: "시술 전 충분히" },
      { value: "디자이너 3인",   label: "담당 선택 가능" },
    ],
  },

  /* ── 5. 약속 3가지 (아이콘: scissors / sparkle / leaf) ─────────────── */
  highlights: [
    { icon: "scissors", title: "1:1 두피 · 모발 상담", text: "시술 전 충분히 상담하고, 손상 없이 예쁜 선을 찾습니다." },
    { icon: "sparkle",  title: "저자극 제품 사용",     text: "두피가 예민한 분도 안심할 수 있는 순한 제품만 사용합니다." },
    { icon: "leaf",     title: "예약제 차분한 케어",   text: "한 팀씩 넉넉한 시간으로, 서두르지 않고 시술합니다." },
  ],

  /* ── 6. 시술 메뉴 & 가격표 ───────────────────────────────────────────
     · categories : 탭 이름 (id 는 아래 items 의 category 값과 같아야 함)
     · items : category / name(이름) / desc(설명) / duration(소요 시간) /
               price(숫자, 원) / priceFrom(선택: "~" 접미사 붙이기)
               badge(선택: { type: "best" | "recommended" | "new", label })
     · 숫자 대신 "price: 0" 으로 두면 "상담 후 안내" 로 표시됩니다.       */
  services: {
    eyebrow: "SERVICE & PRICE",
    title: "시술 메뉴 & 가격표",
    desc: "모발 길이와 상태에 따라 추가 요금이 생길 수 있습니다. 시술 전에 꼭 안내해 드립니다.",
    note: "모든 가격은 부가세 포함입니다 · 추가 요금이 예상될 때는 시술 전에 먼저 말씀드립니다.",
    priceOnRequest: "상담 후 안내",
    fromSuffix: "~",
    categories: [
      { id: "cut",   label: "컷 · 펌" },
      { id: "color", label: "염색" },
      { id: "care",  label: "케어 · 네일" },
    ],
    items: [
      { category: "cut", name: "디자이너 컷", desc: "얼굴형과 모발 결을 살린 맞춤 레이어드 컷.", duration: "40분", price: 35000,
        badge: { type: "best", label: "대표" } },
      { category: "cut", name: "원장 컷", desc: "원장이 직접 설계하는 시그니처 컷.", duration: "50분", price: 60000 },
      { category: "cut", name: "앞머리 컷", desc: "시스루 · 처피 · 사이드 앞머리.", duration: "10분", price: 8000 },
      { category: "cut", name: "클래식 펌", desc: "자연스러운 볼륨과 결을 살리는 기본 펌.", duration: "120분", price: 80000, priceFrom: true },
      { category: "cut", name: "빌드 펌", desc: "볼륨을 살리고 아침 손질을 쉽게.", duration: "150분", price: 110000, priceFrom: true,
        badge: { type: "recommended", label: "추천" } },
      { category: "cut", name: "매직 · 볼륨매직", desc: "곱슬과 부스스함을 차분하게.", duration: "180분", price: 130000, priceFrom: true },

      { category: "color", name: "전체 염색", desc: "원하는 톤을 자연스럽게 채우는 기본 컬러.", duration: "120분", price: 90000, priceFrom: true,
        badge: { type: "best", label: "대표" } },
      { category: "color", name: "뿌리 염색", desc: "새치 · 자란 뿌리만 깔끔하게.", duration: "60분", price: 60000, priceFrom: true },
      { category: "color", name: "탈색", desc: "밝은 컬러를 위한 1차 탈색.", duration: "90분", price: 80000, priceFrom: true },
      { category: "color", name: "애쉬 브라운", desc: "부드럽고 차분한 인기 컬러.", duration: "150분", price: 110000, priceFrom: true,
        badge: { type: "recommended", label: "추천" } },
      { category: "color", name: "발레아쥬", desc: "여러 톤을 겹쳐 입체감 있는 컬러.", duration: "180분", price: 150000, priceFrom: true },
      { category: "color", name: "컬러 클리닉", desc: "염색과 함께하는 수분 · 윤기 케어.", duration: "120분", price: 100000, priceFrom: true },

      { category: "care", name: "수분 클리닉", desc: "건조한 모발에 수분과 윤기를 채웁니다.", duration: "40분", price: 45000 },
      { category: "care", name: "단백질 클리닉", desc: "펌 · 염색 후 손상 모발 집중 케어.", duration: "50분", price: 70000, priceFrom: true,
        badge: { type: "recommended", label: "추천" } },
      { category: "care", name: "두피 스파", desc: "따뜻한 스팀과 마사지로 두피를 진정.", duration: "30분", price: 40000 },
      { category: "care", name: "젤 네일", desc: "오래가고 윤기 있는 단색 젤 네일.", duration: "60분", price: 50000, priceFrom: true,
        badge: { type: "best", label: "대표" } },
      { category: "care", name: "젤 제거", desc: "기기 손상을 최소화한 깔끔한 제거.", duration: "20분", price: 15000 },
      { category: "care", name: "네일 아트", desc: "프렌치 · 그라데이션 · 손그림 아트.", duration: "10분~", price: 10000, priceFrom: true },
      { category: "care", name: "페디큐어", desc: "각질 정리와 발 관리를 함께.", duration: "70분", price: 60000, priceFrom: true },
    ],
  },

  /* ── 7. 스타일 갤러리 (클릭하면 라이트박스로 크게 보기) ───────────────
     · image : assets/ 안의 세로형(4:5) 사진 — 직접 촬영한 시술 사진으로 교체해도 됩니다
     · tag : 카드 · 라이트박스에 보이는 짧은 분류                           */
  gallery: {
    eyebrow: "STYLE GALLERY",
    title: "아뜰리에 봄의 스타일",
    desc: "분위기를 보여 드리는 예시 사진입니다. 마음에 드는 스타일을 저장해 두고 상담 때 보여 주세요.",
    hint: "카드를 누르면 크게 볼 수 있습니다",
    items: [
      { image: "assets/gallery-01.jpg", tag: "헤어", title: "레이어드 허쉬 컷", subtitle: "Long & Layered",
        desc: "얼굴 선을 따라 흐르는 레이어로 갈수록 부드러워 보이는 실루엣. 긴 머리도 가볍게 느껴집니다.",
        tags: ["컷", "레이어드", "긴 머리"] },
      { image: "assets/gallery-02.jpg", tag: "헤어", title: "애쉬 로즈 브라운", subtitle: "Ash Rose Brown",
        desc: "핑크빛이 은은하게 도는 차분한 브라운. 피부 톤을 밝고 화사하게 보이게 합니다.",
        tags: ["컬러", "애쉬", "로즈 브라운"] },
      { image: "assets/gallery-03.jpg", tag: "헤어", title: "볼륨 웨이브 펌", subtitle: "Volume Wave Perm",
        desc: "모발 사이에 공기를 넣어 볼륨을 살린 펌. 아침에 드라이만 해도 스타일이 유지됩니다.",
        tags: ["펌", "볼륨", "빌드펌"] },
      { image: "assets/gallery-04.jpg", tag: "헤어", title: "단발 · 톤다운 컬러", subtitle: "Bob & Tone-down",
        desc: "턱선을 감싸는 단발과 차분한 톤다운 컬러의 조합. 깔끔하면서 부드러운 인상.",
        tags: ["단발", "톤다운", "컬러"] },
      { image: "assets/gallery-05.jpg", tag: "네일", title: "모브 젤 네일", subtitle: "Mauve Gel Nail",
        desc: "가을 · 겨울에 특히 인기 있는 모브 컬러. 손끝을 우아하게 보여 줍니다.",
        tags: ["젤 네일", "모브", "단색"] },
      { image: "assets/gallery-06.jpg", tag: "네일", title: "프렌치 네일 아트", subtitle: "French Nail Art",
        desc: "깔끔한 화이트 팁에 작은 꽃 포인트를 더한 프렌치 네일.",
        tags: ["네일 아트", "프렌치", "웨딩"] },
    ],
  },

  /* ── 8. 디자이너 소개 ─────────────────────────────────────────────── */
  designers: {
    eyebrow: "DESIGNERS",
    title: "함께하는 디자이너",
    desc: "예약할 때 원하는 디자이너를 메모해 주시면 담당 디자이너가 배정됩니다.",
    items: [
      { image: "assets/designer-01.jpg", name: "윤봄", role: "원장 · 헤어 디자이너",
        intro: "얼굴형과 모발 결을 먼저 살피고, 손질 없이도 예쁜 선을 찾아드립니다.",
        specialty: ["레이어드 컷", "빌드 펌", "맞춤 컬러"],
        career: "경력 12년 · 헤어미용사 자격 · 전) 청담 살롱 디자이너" },
      { image: "assets/designer-02.jpg", name: "이하린", role: "디자이너 · 헤어",
        intro: "차분한 톤과 단발 스타일을 특히 잘 다룹니다. 상담을 꼼꼼하게 하는 편이에요.",
        specialty: ["단발", "애쉬 톤", "저자극 염색"],
        career: "경력 7년 · 컬러 · 펌 자격 보유" },
      { image: "assets/designer-03.jpg", name: "박세아", role: "네일 아티스트",
        intro: "손 모양과 취향에 맞는 컬러를 추천하고, 오래가도록 꼼꼼하게 시술합니다.",
        specialty: ["젤 네일", "프렌치", "케어 네일"],
        career: "경력 6년 · 네일미용사 자격 보유" },
    ],
  },

  /* ── 9. 예약 & 채널 버튼 ─────────────────────────────────────────────
     · url 에 실제 주소를 넣으면 새 창으로 연결됩니다.
     · url 을 "" 로 비워 두면 '가상 데모' 안내 토스트가 뜹니다.          */
  booking: {
    eyebrow: "RESERVATION",
    title: "예약 & 채널",
    desc: "네이버 예약 · 카카오톡 채널 · 인스타그램 DM 중 편한 곳으로 문의해 주세요.",
    demoToast: "가상 데모 버튼입니다. config.js 에 실제 주소를 넣으면 연결됩니다.",
    buttons: [
      { id: "naver",     label: "네이버 예약",   sub: "실시간 예약",   icon: "naver",     url: "" },
      { id: "kakao",     label: "카카오톡 채널", sub: "빠른 문의",     icon: "chat",      url: "" },
      { id: "instagram", label: "인스타그램",    sub: "@atelierbom_demo", icon: "instagram", url: "" },
    ],
    note: "전화 예약 · 문의: 043-000-0000 (예시 번호) · 예약 변경은 시술 1일 전까지 부탁드립니다.",
  },

  /* ── 10. 영업시간 · 오시는 길 ─────────────────────────────────────────
     · hours : 실제 "영업 중 / 영업 종료 / 오늘 휴무" 자동 표시에 쓰이는 값.
               0=일요일, 1=월요일 … 6=토요일. null 이면 그날은 휴무.
     · hoursDisplay : 방문 안내 표에 보이는 줄 (자유롭게 묶어서 표시)      */
  hours: {
    0: { open: "11:00", close: "19:00" },  // 일요일
    1: null,                               // 월요일 — 휴무
    2: { open: "10:00", close: "21:00" },  // 화요일
    3: { open: "10:00", close: "21:00" },  // 수요일
    4: { open: "10:00", close: "21:00" },  // 목요일
    5: { open: "10:00", close: "21:00" },  // 금요일
    6: { open: "10:00", close: "21:00" },  // 토요일
  },
  hoursDisplay: [
    { days: "화 · 수 · 목 · 금 · 토", time: "10:00 – 21:00" },
    { days: "일요일",                 time: "11:00 – 19:00" },
    { days: "월요일",                 time: "휴무", closed: true },
  ],
  labels: {
    open: "영업 중",
    before: "오픈 준비 중",
    after: "영업 종료",
    closedToday: "오늘 휴무",
    untilClose: "{close}까지 영업",
    opensAt: "오늘 {open} – {close}",
    closedNext: "오늘은 휴무 · {day} {open} 오픈",
    endedNext: "오늘 영업이 끝났습니다 · {day} {open} 오픈",
    weekdayNames: ["일", "월", "화", "수", "목", "금", "토"],
    tomorrow: "내일",
    today: "오늘",
    closedCell: "휴무",
  },
  visit: {
    eyebrow: "VISIT",
    title: "오시는 길",
    desc: "진천읍 중심가, 봄빌딩 2층에 있습니다.",
    hoursTitle: "영업 시간",
    factsTitle: "알아두실 점",
    facts: [
      { icon: "parking", label: "주차",     text: "건물 뒤 2대 · 예약 시 위치 안내" },
      { icon: "clock",   label: "예약제",   text: "당일 예약은 카카오톡 채널로 문의" },
      { icon: "heart",   label: "첫 방문",  text: "상담 10분 무료 · 편한 복장으로" },
    ],
    address: "충북 진천군 진천읍 성석로 24, 봄빌딩 2층",
    addressNote: "※ 예시 주소입니다. 실제 주소로 바꿔 주세요.",
    phone: "043-000-0000",
    callLabel: "전화하기",
    mapImage: "assets/map.svg",
    mapImageAlt: "아뜰리에 봄 오시는 길 약도 (예시)",
    mapQuery: "진천읍 미용실",
    mapUrl: "https://map.naver.com/p/search/{query}",
    mapButton: "네이버 지도에서 보기",
    mapHint: "지도 이미지는 예시 약도입니다. 버튼을 누르면 네이버 지도 검색으로 이동합니다.",
    copyLabel: "주소 복사",
    copiedMessage: "주소가 복사되었습니다.",
    copyFailMessage: "복사에 실패했습니다. 주소를 길게 눌러 복사해 주세요.",
  },

  /* ── 11. 푸터 ─────────────────────────────────────────────────────── */
  footer: {
    note: "본 페이지는 템플릿 시연용 가상의 미용실입니다. 실제 매장 · 디자이너 · 가격 정보가 아닙니다.",
    credit: "홈페이지 템플릿 · 가상 데모",
  },
};
