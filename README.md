# 🚀 교육 플랫폼 · 행사 운영 웹사이트 (Frontend)

> 분산된 교육·행사 정보를 한 곳에서 보여주기 위해 **컴포넌트 기반 UI**와 **SPA 라우팅**으로 구성한 행사 정보 통합 플랫폼 프론트엔드입니다.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Create React App](https://img.shields.io/badge/Create%20React%20App-react--app--rewired-09D3AC?style=flat-square&logo=createreactapp&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![styled-components](https://img.shields.io/badge/styled--components-5-DB7093?style=flat-square&logo=styledcomponents&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![MSW](https://img.shields.io/badge/MSW-0.47-FF6A33?style=flat-square)

<p>
  <a href="https://education-test-alpha.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-education--test--alpha.vercel.app-000000?style=flat-square&logo=vercel" alt="Live Demo"></a>
</p>

---

## 📌 프로젝트 개요

행사 홈페이지는 보통 "공지 → 일정 → 신청 → 지난 행사 아카이브"가 한 사이트에 섞여 있습니다.
이 프로젝트는 그 정보를 **하나의 SPA**로 묶고, 새로고침 없는 페이지 전환으로 탐색 흐름을 끊지 않는 것을 목표로 했습니다.

- **교육 콘텐츠**: LIVE / VOD / 예정 교육 목록
- **행사 안내**: 기본 정보, 세션 타임라인 스케줄
- **아카이브**: 지난 행사 갤러리(카드형 그리드), 추후 일정 캘린더
- **신청·문의**: 상담 신청 폼, 통합 로그인 화면, FAQ 아코디언
- **공지사항**: 상단 고정(Pinned) + 리스트형 게시판

## 🛠 기술 스택

빌드 도구는 **Vite가 아니라 Create React App**입니다. `react-app-rewired` + `customize-cra`로 CRA 설정을 덮어써서 `@components` · `@assets` 경로 별칭과 `babel-plugin-styled-components`를 적용했습니다.

| 구분 | 사용 기술 |
| --- | --- |
| 프레임워크 | React 18 |
| 빌드 | Create React App (`react-scripts` 5) + `react-app-rewired` 2 + `customize-cra` |
| 라우팅 | react-router-dom 7 (`BrowserRouter` + `Routes`/`Route`) |
| 스타일 | Tailwind CSS 3.4 (PostCSS) — 주 스타일링. styled-components 5 + `styled-reset`는 의존성으로 포함되어 있고 `GlobalStyle.js`에 전역 스타일 정의만 있습니다 |
| 아이콘·이미지 | 인라인 SVG, `public/` 정적 이미지 |
| API 모킹 | MSW 0.47 — 개발 모드에서만 서비스 워커를 켜서 `/api/*` 요청을 가로챕니다 |
| 배포 | Vercel |

### 빌드 설정 (`config-overrides.js`)

```js
module.exports = override(
  addWebpackAlias({
    "@components": path.resolve(__dirname, "src", "components"),
    "@assets": path.resolve(__dirname, "src", "assets"),
  }),
  ...addBabelPlugins(["babel-plugin-styled-components"])
);
```

## 🗺 라우팅

| 경로 | 화면 | 구성 |
| --- | --- | --- |
| `/` | 홈 | Hero · 공지 배너 · 서비스 개요 · 이용 절차 · 신청 CTA · FAQ · 문의 |
| `/education` | 교육 | LIVE 강조 영역, VOD 다시보기 목록, 예정 교육 목록 |
| `/event` | 행사 안내 | 행사 기본 정보, 세션 타임라인, 월별 일정 |
| `/apply` | 상담 신청 | 신청 폼 |
| `/notice` | 공지사항 | 고정 공지 + 리스트형 게시판 |
| `/signup` | 로그인/회원가입 | 회원·비회원 탭, 소셜 로그인 버튼 UI |

> `/event/gallery`(지난 행사 갤러리), `/event/calendar`(추후 일정 캘린더) 컴포넌트는 구현되어 있으나 현재 `App.js`의 라우트에는 연결되어 있지 않습니다. 아래 "현재 상태" 참고.

## 📁 디렉토리 구조

```text
src/
├── App.js                     # BrowserRouter + Routes, Header/Footer 공통 레이아웃
├── index.js                   # React 진입점 (개발 모드에서 MSW 워커 시작)
├── GlobalStyle.js             # styled-components 전역 스타일
├── index.css                  # Tailwind 디렉티브
├── components/
│   ├── MainPage/              # 홈을 구성하는 섹션
│   │   ├── Main.jsx · Hero.jsx · NoticeBanner.jsx
│   │   ├── Overview.jsx · Process.jsx · ApplyCTA.jsx
│   │   └── FAQ.jsx · Contact.jsx · Header.jsx · Footer.jsx
│   ├── EventPage/
│   │   ├── EventInfo.jsx      # 행사 기본 정보
│   │   └── EventSchedule.jsx  # 세션 타임라인
│   └── pages/
│       ├── Education.jsx · Event.jsx · Apply.jsx
│       ├── Notice.jsx · SignUp.jsx · Home.jsx
│       └── EventGallery.jsx · EventCalendar.jsx
└── mock/
    ├── browser.js             # MSW 워커 설정
    └── handlers.js            # /api/* 응답 모킹
```

## 🚀 실행 방법

```bash
git clone https://github.com/Baekshook/Education_test.git
cd Education_test
npm install
npm start          # react-app-rewired start → http://localhost:3000
npm run build      # 프로덕션 빌드
npm test
```

- Tailwind는 `tailwind.config.js` + `postcss.config.js`로 빌드 시점에 처리됩니다.
- 개발 모드(`NODE_ENV=development`)에서만 MSW가 켜지고, 그 외 환경에서는 꺼집니다.

```js
// src/index.js
if (process.env.NODE_ENV === "development") {
  const { worker } = require("./mock/browser");
  worker.start({ onUnhandledRequest: "bypass" });
}
```

## ⚠️ 현재 상태

- **API 연동 전 단계입니다.** 화면에 보이는 교육 목록·공지·일정은 컴포넌트 내부 상수 데이터이고, MSW 핸들러는 개발용 모킹입니다. 실제 서버 연동 시 `mock/handlers.js`를 실제 API로 교체하면 됩니다.
- `EventGallery` · `EventCalendar` 컴포넌트는 완성되어 있으나 `App.js` 라우트에 등록되지 않아 URL로 접근할 수 없습니다.
- 로그인·회원가입은 UI 단계이며 인증 로직은 없습니다.
- `src/GlobalStyle.js`는 styled-components로 작성되어 있지만 아직 `index.js`·`App.js`에서 마운트되지 않습니다. 실제 스타일은 Tailwind 클래스로 적용되어 있습니다.
- 이미지·문구 중 일부는 행사 정보 확정 전에 작성한 예시 값입니다.
- 기관명·행사명·연락처·신청 링크는 모두 일반 명칭과 예시 값으로 되어 있으며, 특정 회사나 실제 행사와는 무관합니다.

## 📄 라이선스

MIT
