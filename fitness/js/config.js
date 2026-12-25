/* =========================================================================
   코어라인 스튜디오 — 04-fitness-studio 템플릿 설정 파일
   -------------------------------------------------------------------------
   ★ 이 파일 하나만 수정하면 상호명 · 프로그램 · 가격 · 주간 시간표 ·
     강사진 · 후기 · 무료 체험 폼 · 주소 · 연락처 · 색상 포인트가 전부 바뀝니다.
     (index.html · css · app.js 는 건드리지 않아도 됩니다.)
   ★ 수정 후 브라우저에서 새로고침(F5)만 하면 바로 반영됩니다.
   ★ 따옴표(")와 쉼표(,)를 지우지 않도록 주의해 주세요.
   ========================================================================= */

window.FITNESS_CONFIG = {

  /* ── 0. 색상 포인트 (브랜드 컬러로 전체 테마가 바뀝니다) ─────────────── */
  theme: {
    primary:     "#c8f05a",   // 라임 포인트 (버튼 · 강조)
    primaryDeep: "#a9d43f",   // 진한 라임 (호버 · 그라데이션)
    accent:      "#8fae9a",   // 세이지 그린 (보조 포인트)
    accentSoft:  "#222c26",   // 어두운 세이지 (은은한 배경 틴트)
    bg:          "#141617",   // 차콜 페이지 배경
    surface:     "#1c2021",   // 카드 배경
    ink:         "#f2f5ef",   // 밝은 본문 글씨
    muted:       "#9ba6a0",   // 보조 글씨
    line:        "#2c3334",   // 구분선 · 테두리
  },

  /* ── 0-1. 브라우저 탭 제목 · 검색 설명 (meta) ─────────────────────── */
  meta: {
    title: "코어라인 스튜디오 — PT · 필라테스 (가상 데모 템플릿)",
    description: "흔들리지 않는 몸, 단단한 코어. 1:1 PT · 2:1 듀엣 · 그룹 필라테스 스튜디오 원페이지 홈페이지 템플릿(가상 데모)입니다.",
  },

  /* ── 1. 브랜드 / 상호 ─────────────────────────────────────────────── */
  brand: {
    name: "코어라인 스튜디오",
    nameEn: "CORE LINE STUDIO",
    eyebrow: "가상 데모 · PT & 필라테스",
    tagline: "흔들리지 않는 몸, 단단한 코어.",
    description: "1:1 체형 분석으로 시작하는 맞춤 운동. 무리하지 않고, 오래 유지되는 몸의 선을 만듭니다.",
  },

  /* ── 2. 가상 데모 안내 (맨 위 띠 + 하단 배너) ───────────────────────── */
  demoNotice: {
    badge: "DEMO",
    text: "가상 데모 페이지입니다 · '코어라인 스튜디오'는 실제 스튜디오가 아니며 가격 · 시간표 · 강사 정보는 모두 예시입니다.",
    title: "이 페이지는 가상 데모입니다",
    body: "템플릿 시연을 위해 만든 가상의 PT · 필라테스 스튜디오 '코어라인 스튜디오'입니다. 실제 스튜디오 · 강사 · 가격 정보가 아니며, 예시로 적힌 전화번호 · 주소 · 신청 폼은 실제로 전송되지 않습니다.",
  },

  /* ── 3. 상단 메뉴 (섹션 id 는 programs / timetable / coaches / reviews / location 고정) */
  nav: [
    { id: "programs",  label: "프로그램" },
    { id: "timetable", label: "시간표" },
    { id: "coaches",   label: "강사진" },
    { id: "reviews",   label: "후기" },
    { id: "location",  label: "위치" },
  ],

  /* ── 4. 히어로 (풀스크린 배경 사진 + 간결한 카피) ─────────────────────── */
  hero: {
    titleTop: "흔들리지 않는 몸,",
    titleAccent: "단단한 코어.",
    image: "assets/hero-fitness.jpg",
    imageAlt: "",
    ctaPrimary: { label: "무료 체험 신청", action: "trial" },   // 버튼을 누르면 무료 체험 모달이 열립니다
    ctaSecondary: { label: "프로그램 보기", href: "#programs" },
    stats: [
      { value: "1:1",      label: "체형 분석 · 맞춤 설계" },
      { value: "30분",     label: "무료 체험 (상담 포함)" },
      { value: "정원 4인",  label: "그룹 필라테스 소수정예" },
    ],
    ticker: ["1:1 PT", "2:1 듀엣 PT", "그룹 필라테스", "체형 · 자세 분석", "식단 코칭", "소수정예 4인"],
  },

  /* ── 5. 프로그램 비교 카드 ────────────────────────────────────────────
     · icon : dumbbell | users | rings
     · features : { text, included } — included:false 는 흐리게 '미포함' 표시
     · badge : { type:"popular", label:"가장 인기" } (선택)
     · id : 무료 체험 신청 폼의 '관심 프로그램' 값과 연결됩니다             */
  programs: {
    eyebrow: "PROGRAMS",
    title: "프로그램 비교",
    desc: "목표와 일정에 맞는 수업을 고르세요. 모든 프로그램은 체형 분석과 함께 시작합니다.",
    unit: "원",
    perLabel: "1회 기준 · VAT 포함",
    items: [
      {
        id: "pt", icon: "dumbbell", index: "01",
        name: "1:1 PT", en: "Personal Training",
        tagline: "트레이너와 1:1로 체형과 목표에 딱 맞춘 운동.",
        duration: "50분 · 1:1", price: 70000, unitLabel: "원 / 1회",
        priceNote: "10회 등록 시 650,000원 (회당 65,000원)",
        badge: { type: "popular", label: "가장 인기" },
        features: [
          { text: "1:1 맞춤 운동 설계", included: true },
          { text: "체형 · 자세 분석 (2회)", included: true },
          { text: "식단 · 생활 습관 코칭", included: true },
          { text: "모바일 운동 일지 피드백", included: true },
          { text: "예약 변경 24시간 전 무료", included: true },
        ],
        ctaLabel: "1:1 PT로 무료 체험 신청",
      },
      {
        id: "duet", icon: "users", index: "02",
        name: "2:1 듀엣 PT", en: "Duet Training",
        tagline: "친구 · 가족과 함께, 둘만의 맞춤 운동을 합리적인 가격에.",
        duration: "50분 · 2인", price: 45000, unitLabel: "원 / 1인 · 1회",
        priceNote: "10회 등록 시 420,000원 (1인 회당 42,000원)",
        features: [
          { text: "2인 그룹 개인 맞춤 운동", included: true },
          { text: "체형 · 자세 분석 (1회)", included: true },
          { text: "둘이 함께하는 동반 운동", included: true },
          { text: "모바일 운동 일지 피드백", included: true },
          { text: "1:1 식단 코칭", included: false },
        ],
        ctaLabel: "2:1 듀엣으로 무료 체험 신청",
      },
      {
        id: "group", icon: "rings", index: "03",
        name: "그룹 필라테스", en: "Group Pilates",
        tagline: "정원 4인 소수정예. 코어와 유연성을 차근차근 쌓아요.",
        duration: "50분 · 정원 4인", price: 15000, unitLabel: "원 / 1회",
        priceNote: "8회 등록 시 112,000원 (회당 14,000원)",
        features: [
          { text: "소수정예 4인 수업", included: true },
          { text: "코어 · 유연성 · 밸런스 중심", included: true },
          { text: "매주 반복 커리큘럼", included: true },
          { text: "체형 · 자세 분석", included: false },
          { text: "식단 코칭", included: false },
        ],
        ctaLabel: "그룹 필라테스로 무료 체험 신청",
      },
    ],
  },

  /* ── 6. 주간 시간표 ───────────────────────────────────────────────────
     · days : 월~토 열 머리글 (모바일에서는 요일 탭으로 표시)
     · types : 수업 종류 (id 는 cells 의 type 값과 같아야 함)
     · slots : 행 = 시간대. cells 안에 그 요일 수업을 적습니다. null 이면 빈 칸.
               수업 하나 = { type:"pt" | "duet" | "group", coach:"강사 이름" } */
  timetable: {
    eyebrow: "WEEKLY SCHEDULE",
    title: "주간 시간표",
    desc: "모든 수업은 예약제로 운영됩니다. 원하는 시간이 없다면 카카오톡 채널로 문의해 주세요.",
    days: [
      { id: "mon", label: "월" }, { id: "tue", label: "화" }, { id: "wed", label: "수" },
      { id: "thu", label: "목" }, { id: "fri", label: "금" }, { id: "sat", label: "토" },
    ],
    types: [
      { id: "pt",    label: "1:1 PT" },
      { id: "duet",  label: "2:1 듀엣" },
      { id: "group", label: "그룹 필라" },
    ],
    slots: [
      { time: "06:30", period: "오전", cells: {
        mon: { type: "pt", coach: "강지훈" }, tue: { type: "pt", coach: "윤세라" }, wed: { type: "pt", coach: "강지훈" },
        thu: { type: "duet", coach: "윤세라" }, fri: { type: "pt", coach: "강지훈" }, sat: null } },
      { time: "09:00", period: "오전", cells: {
        mon: { type: "group", coach: "한민지" }, tue: { type: "group", coach: "한민지" }, wed: { type: "group", coach: "한민지" },
        thu: { type: "group", coach: "한민지" }, fri: { type: "group", coach: "한민지" }, sat: { type: "group", coach: "한민지" } } },
      { time: "10:30", period: "오전", cells: {
        mon: { type: "duet", coach: "윤세라" }, tue: { type: "pt", coach: "강지훈" }, wed: { type: "duet", coach: "윤세라" },
        thu: { type: "pt", coach: "강지훈" }, fri: { type: "duet", coach: "윤세라" }, sat: { type: "pt", coach: "강지훈" } } },
      { time: "12:30", period: "오후", cells: {
        mon: { type: "pt", coach: "윤세라" }, tue: null, wed: { type: "pt", coach: "윤세라" },
        thu: null, fri: { type: "pt", coach: "윤세라" }, sat: null } },
      { time: "18:00", period: "저녁", cells: {
        mon: { type: "group", coach: "한민지" }, tue: { type: "pt", coach: "강지훈" }, wed: { type: "group", coach: "한민지" },
        thu: { type: "pt", coach: "강지훈" }, fri: { type: "group", coach: "한민지" }, sat: null } },
      { time: "19:30", period: "저녁", cells: {
        mon: { type: "pt", coach: "강지훈" }, tue: { type: "duet", coach: "윤세라" }, wed: { type: "pt", coach: "강지훈" },
        thu: { type: "duet", coach: "윤세라" }, fri: { type: "pt", coach: "강지훈" }, sat: null } },
    ],
    todayLabel: "오늘",
    emptyLabel: "예약 문의",
    note: "일요일은 휴무입니다 · 시간표는 데모용 예시이며 실제 운영 시간과 다를 수 있습니다.",
  },

  /* ── 7. 강사진 ─────────────────────────────────────────────────────── */
  coaches: {
    eyebrow: "COACHES",
    title: "강사진",
    desc: "자격과 경력을 갖춘 강사가 체형에 맞는 동작을 꼼꼼하게 안내합니다.",
    items: [
      { image: "assets/coach-01.jpg", name: "강지훈", role: "대표 트레이너 · 1:1 PT",
        intro: "체형 교정과 기초 근력이 전문입니다. 무리한 중량보다 정확한 자세를 먼저 가르칩니다.",
        specialty: ["체형 교정", "근력 향상", "재활 운동"],
        career: "경력 9년 · 생활스포츠지도사 2급 · NASM-CPT" },
      { image: "assets/coach-02.jpg", name: "윤세라", role: "트레이너 · 듀엣 PT",
        intro: "다이어트와 임산부 운동을 세심하게 지도합니다. 함께 운동하는 재미를 알려 드려요.",
        specialty: ["듀엣 PT", "다이어트", "임산부 운동"],
        career: "경력 6년 · 필라테스 지도자 자격 · 산전산후 운동 수료" },
      { image: "assets/coach-03.jpg", name: "한민지", role: "필라테스 강사",
        intro: "작은 움직임을 정확하게. 코어를 깨우고 몸의 균형을 찾아 가는 수업을 만듭니다.",
        specialty: ["그룹 필라테스", "코어 강화", "유연성"],
        career: "경력 7년 · STOTT PILATES 자격 · 요가 지도자 자격" },
    ],
  },

  /* ── 7-1. 스튜디오 공간 (실사 사진 3장) ──────────────────────────────── */
  space: {
    eyebrow: "SPACE",
    title: "스튜디오 공간",
    desc: "조도와 간격을 세밀하게 맞춘 프라이빗 공간. 리포머 · 프리웨이트 · 코칭 존으로 나뉘어 있습니다.",
    items: [
      { image: "assets/space-01.jpg", title: "리포머 스튜디오",
        text: "채광 좋은 창가를 따라 배치한 리포머 3대. 수업이 없는 시간에도 여유롭게 쓰실 수 있습니다." },
      { image: "assets/space-02.jpg", title: "프리웨이트 존",
        text: "덤벨 · 벤치 · 케이블 장비를 한자리에. 기구마다 무게 간격을 촘촘하게 맞췄습니다." },
      { image: "assets/space-03.jpg", title: "1:1 코칭 존",
        text: "트레이너가 옆에서 자세를 하나씩 잡아 주는 코칭 존. 정원이 작아 눈치 보지 않아도 됩니다." },
    ],
  },

  /* ── 8. 회원 후기 (가상 예시) ───────────────────────────────────────── */
  reviews: {
    eyebrow: "REVIEWS",
    title: "회원분들의 이야기",
    desc: "데모용으로 만든 예시 후기입니다.",
    items: [
      { rating: 5, name: "김○연", meta: "1:1 PT · 3개월째",
        text: "거북목이 심해서 시작했는데, 3개월 만에 어깨가 펴지는 게 느껴져요. 매번 자세를 꼼꼼히 봐 주셔서 좋습니다." },
      { rating: 5, name: "박○준", meta: "2:1 듀엣 · 6개월째",
        text: "듀엣으로 남편과 같이 다니는데 서로 자극이 돼서 꾸준히 가게 됩니다. 분위기도 밝고 쾌적해요." },
      { rating: 5, name: "이○아", meta: "그룹 필라테스 · 5개월째",
        text: "처음엔 운동이 부담스러웠는데 그룹 수업은 4명이라 눈치 안 보고 따라갈 수 있어요. 체력이 확실히 달라졌습니다." },
    ],
  },

  /* ── 9. 무료 체험 신청 폼 ─────────────────────────────────────────────
     · programOptions : '관심 프로그램' 선택지 (value 는 programs.items[].id 와 연결)
     · endpoint : 실제 폼 전송 주소(Formspree 등)를 넣으면 그곳으로 전송합니다.
                  "" 로 비워 두면 데모 모드 — 전송 없이 완료 토스트만 표시합니다.  */
  trial: {
    openLabel: "무료 체험 신청",
    eyebrow: "FREE TRIAL",
    title: "무료 체험 신청",
    desc: "30분 무료 체험 + 체형 분석까지. 아래 정보를 남겨 주시면 24시간 안에 연락드립니다.",
    programOptions: [
      { value: "pt",      label: "1:1 PT" },
      { value: "duet",    label: "2:1 듀엣 PT" },
      { value: "group",   label: "그룹 필라테스" },
      { value: "consult", label: "상담 먼저 받고 싶어요" },
    ],
    experienceOptions: ["운동이 처음이에요", "가끔 해요 (월 1~2회)", "꾸준히 해요 (주 2회 이상)"],
    timeOptions: ["오전 (06–12시)", "점심시간 (12–14시)", "저녁 (18–21시)", "주말", "상관없어요"],
    labels: {
      name: "이름", namePh: "홍길동",
      phone: "연락처", phonePh: "010-1234-5678",
      program: "관심 프로그램",
      experience: "운동 경험",
      time: "희망 시간대",
      agree: "개인정보 수집 · 이용에 동의합니다",
      agreeSub: "입력하신 정보는 무료 체험 상담 목적으로만 사용하며, 상담 완료 후 3개월 뒤 파기합니다.",
    },
    errors: {
      name: "이름을 2글자 이상 입력해 주세요.",
      phone: "휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)",
      program: "관심 프로그램을 선택해 주세요.",
      agree: "개인정보 수집 · 이용에 동의해 주세요.",
    },
    submitLabel: "무료 체험 신청하기",
    submitting: "신청 중...",
    successMessage: "무료 체험 신청이 완료되었습니다! 24시간 안에 연락드릴게요.",
    failMessage: "신청 전송에 실패했습니다. 잠시 후 다시 시도하거나 전화로 문의해 주세요.",
    endpoint: "",   // ← Formspree 등 실제 주소를 넣으면 그곳으로 전송됩니다
    demoNote: "가상 데모입니다 · 실제 신청은 전송되지 않으며, 어떤 정보도 저장되지 않습니다.",
  },

  /* ── 10. 영업시간 · 위치 ──────────────────────────────────────────────
     · hours : 0=일요일 … 6=토요일. null 이면 휴무. 24시간제 "HH:MM" */
  hours: {
    0: null,
    1: { open: "06:30", close: "22:30" },
    2: { open: "06:30", close: "22:30" },
    3: { open: "06:30", close: "22:30" },
    4: { open: "06:30", close: "22:30" },
    5: { open: "06:30", close: "22:30" },
    6: { open: "09:00", close: "15:00" },
  },
  hoursDisplay: [
    { days: "월 – 금", time: "06:30 – 22:30" },
    { days: "토요일",   time: "09:00 – 15:00" },
    { days: "일요일",   time: "휴무", closed: true },
  ],
  labels: {
    open: "영업 중", before: "오픈 준비 중", after: "영업 종료", closedToday: "오늘 휴무",
    untilClose: "{close}까지 영업", opensAt: "오늘 {open} – {close}",
    closedNext: "오늘은 휴무 · {day} {open} 오픈", endedNext: "오늘 영업이 끝났습니다 · {day} {open} 오픈",
    weekdayNames: ["일", "월", "화", "수", "목", "금", "토"], tomorrow: "내일", today: "오늘",
  },
  visit: {
    eyebrow: "LOCATION",
    title: "오시는 길",
    desc: "진천읍 중심가, 코어빌딩 3층에 있습니다. 엘리베이터를 타고 3층으로 올라와 주세요.",
    hoursTitle: "영업 시간",
    factsTitle: "편의 시설",
    facts: [
      { icon: "parking", label: "주차",        text: "건물 뒤 3대 · 만차 시 인근 공영주차장" },
      { icon: "droplet", label: "샤워실 · 수건", text: "샤워실 2개 · 수건 · 드라이어 무료" },
      { icon: "shield",  label: "개인 락커",    text: "당일 사용 락커 무료 제공" },
    ],
    address: "충북 진천군 진천읍 성석로 38, 코어빌딩 3층",
    addressNote: "※ 예시 주소입니다. 실제 주소로 바꿔 주세요.",
    phone: "043-000-0000",
    callLabel: "전화하기",
    mapImage: "assets/map.svg",
    mapImageAlt: "코어라인 스튜디오 오시는 길 약도 (예시)",
    mapQuery: "진천읍 피트니스",
    mapUrl: "https://map.naver.com/p/search/{query}",
    mapButton: "네이버 지도에서 보기",
    mapHint: "지도 이미지는 예시 약도입니다. 버튼을 누르면 네이버 지도 검색으로 이동합니다.",
    copyLabel: "주소 복사",
    copiedMessage: "주소가 복사되었습니다.",
    copyFailMessage: "복사에 실패했습니다. 주소를 길게 눌러 복사해 주세요.",
  },

  /* ── 11. 마지막 CTA 띠 ──────────────────────────────────────────────── */
  cta: {
    eyebrow: "START NOW",
    title: "첫 상담과 체험은 무료입니다.",
    desc: "운동이 처음이어도 괜찮습니다. 체형과 목표를 함께 확인하고, 나에게 맞는 프로그램을 추천해 드립니다.",
    buttonLabel: "무료 체험 신청하기",
  },

  /* ── 12. 푸터 ─────────────────────────────────────────────────────── */
  footer: {
    note: "본 페이지는 템플릿 시연용 가상의 스튜디오입니다. 실제 스튜디오 · 강사 · 가격 정보가 아닙니다.",
    credit: "홈페이지 템플릿 · 가상 데모",
  },
};
