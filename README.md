# FRAME & CODE (프레임 앤 코드) — 통합 포트폴리오 쇼케이스 (web-showcase)

소상공인 · 프리랜서 홈페이지 제작 · 세팅 대행용 **영업 허브 페이지**입니다.
루트 `index.html` 이 쇼케이스 허브이고, 하위 폴더 5개는 `work/web-templates/01~05` 의 최신 실사 버전을 그대로 복사한 라이브 데모입니다.

```
web-showcase/
├── index.html              ← 쇼케이스 허브 (히어로 · 데모 6종 · 패키지 · 진행 4단계 · 문의)
├── css/showcase.css        ← 허브 스타일
├── js/showcase.js          ← 허브 동작 (메뉴 · 토스트 · 스크롤 등장)
├── assets/
│   ├── favicon.svg
│   └── thumbs/             ← 카드 썸네일 960×600 (webp + jpg)
├── cafe/                   ← 01 로스터리 달빛 (카페)
├── creator/                ← 02 STUDIO LUMINA (크리에이터)
├── salon/                  ← 03 아뜰리에 봄 (미용실 · 네일샵)
├── fitness/                ← 04 코어라인 스튜디오 (PT · 필라테스)
└── freelancer/             ← 05 김서연 프로필 (프리랜서 · 강사)
```

- 6번째 카드 **AVR AGENCY** 는 외부 라이브 링크(`https://coopaking96-cloud.github.io/avr-agency/`)입니다.
- 각 데모의 왼쪽 아래에 작은 `← 목록` 고정 버튼(`.sc-back`)을 넣어 허브로 돌아올 수 있게 했습니다. (원본 `work/web-templates/01~05` 는 수정하지 않았습니다.)

## 로컬 미리보기

```bash
cd work/web-showcase
python3 -m http.server 8000
# http://localhost:8000/
```

## GitHub Pages 배포 (완료)

- 저장소: `https://github.com/coopaking96-cloud/frame-and-code` (공개 · `main` / `(root)`)
- 라이브 주소: `https://coopaking96-cloud.github.io/frame-and-code/`
  - 하위 데모: `.../frame-and-code/cafe/`, `/creator/`, `/salon/`, `/fitness/`, `/freelancer/`
- 수정 후에는 이 폴더 내용을 `main` 브랜치 루트에 반영하면 1~2분 뒤 사이트에 반영됩니다. (`Settings → Pages` 는 `Deploy from a branch` → `main` / `(root)`)

## 문의처 수정

`index.html` 의 `#contact` 섹션에서 이메일 주소(`mailto:`)를 실제 문의 메일로 바꾸고,
크몽 · 카카오톡 오픈채팅 버튼은 채널이 생기면 `data-soon` 버튼을 `<a href="...">` 링크로 교체하면 됩니다.

## 주의

- `cafe/creator/salon/fitness/freelancer` 는 **가상의 업체 · 인물**로 만든 시연용 페이지입니다. 고객 납품 시에는 각 `js/config.js` 의 상호 · 가격 · 연락처와 `demoNotice` 문구를 실제 정보로 바꿔 주세요.
- 브랜드 표기는 `FRAME & CODE` (서브: `프레임 앤 코드 · WEB DESIGN & SETUP`)입니다.
