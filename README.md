# FRAME & CODE (프레임 앤 코드) — 통합 포트폴리오 쇼케이스 (web-showcase)

소상공인 · 프리랜서 홈페이지 제작 · 세팅 대행용 **영업 허브 페이지**입니다.
루트 `index.html` 이 쇼케이스 허브이고, 하위 폴더 10개가 라이브 데모입니다.

```
frame-and-code/
├── index.html              ← 쇼케이스 허브 (히어로 · 데모 10종 + 운영 중 1종 · 패키지 · 호스팅 2방식 · 진행 4단계 · 문의)
├── css/showcase.css        ← 허브 스타일
├── js/showcase.js          ← 허브 동작 (메뉴 · 토스트 · 스크롤 등장)
├── assets/
│   ├── favicon.svg
│   └── thumbs/             ← 카드 썸네일 960×600 (webp + jpg)
├── cafe/                   ← 01 로스터리 달빛 (카페)
├── creator/                ← 02 STUDIO LUMINA (크리에이터)
├── salon/                  ← 03 아뜰리에 봄 (미용실 · 네일샵)
├── fitness/                ← 04 코어라인 스튜디오 (PT · 필라테스)
├── freelancer/             ← 05 김서연 프로필 (프리랜서 · 강사)
├── onlim/                  ← 06 온림스테이 (펜션 · 독채 풀빌라) — 단일 HTML
├── lumiere/                ← 07 호텔 뤼미에르 부산 (호텔 · 오션뷰) — 단일 HTML
├── axion/                  ← 08 액시온로보틱스 (기업 · 스마트팩토리) — 단일 HTML
├── butterday/              ← 09 버터데이 (카페 · 베이커리) — 단일 HTML
├── forme/                  ← 10 포름 스튜디오 (인테리어 · 공간 디자인) — 단일 HTML
├── sitemap.xml · robots.txt · CNAME · googlee2581d3abe3771f2.html
```

- 11번째 카드 **AVR AGENCY** 는 외부 라이브 링크(`https://coopaking96-cloud.github.io/avr-agency/`)입니다.
- 01~05 데모의 왼쪽 아래에는 작은 `← 목록` 고정 버튼(`.sc-back`)이 있어 허브로 돌아올 수 있습니다. (원본 `work/web-templates/01~05` 는 수정하지 않았습니다.)
- 06~10 데모는 2026-12-28 추가된 GPT 제작 단일 HTML(스프라이트 JPEG 내장)이며, 원본 디자인·기능·사진은 그대로 두고 허브 복귀용 `.sc-back` 한 줄만 넣었습니다. 각 파일의 `<meta name="robots" content="noindex,nofollow">` 는 사이트맵 노출을 위해 제거했습니다.

## 로컬 미리보기

```bash
cd work/frame-and-code-repo
python3 -m http.server 8000
# http://localhost:8000/
```

## GitHub Pages 배포 (완료)

- 저장소: `https://github.com/coopaking96-cloud/frame-and-code` (공개 · `main` / `(root)`)
- 라이브 주소: `https://frameandcode.kr/` (`CNAME`)
  - 하위 데모: `/cafe/`, `/creator/`, `/salon/`, `/fitness/`, `/freelancer/`, `/onlim/`, `/lumiere/`, `/axion/`, `/butterday/`, `/forme/`
- 수정 후에는 이 폴더 내용을 `main` 브랜치 루트에 반영하면 1~2분 뒤 사이트에 반영됩니다.

## 주의

- `cafe/creator/salon/fitness/freelancer/onlim/lumiere/axion/butterday/forme` 는 **가상의 업체 · 인물**로 만든 시연용 페이지입니다.
- 브랜드 표기는 `FRAME & CODE` (서브: `프레임 앤 코드 · WEB DESIGN & SETUP`)입니다.
