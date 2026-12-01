# Jeonster Challenge Site

Apple Developer Academy @ POSTECH의 C3에서 전 뒤집기를 주제로 만든 Jeonster, JeonsterLab, JeonsterCounter와 여섯 팀원의 개발 과정을 소개합니다. Lab의 데이터 수집·편집 도구와 Motion Detector 실험을 구분합니다.

## 실행하기

Node.js 18 이상에서 `npm run build`를 실행하면 홈, 프로젝트 상세 3장, 앱별 개인정보처리방침 2장이 `dist/`에 생성됩니다. `npm run preview`로 http://localhost:4173 에서 확인하거나 `dist/index.html`을 직접 열 수 있습니다. 패키지 설치는 필요하지 않습니다.

## 콘텐츠

- `src/privacy.mjs` — 앱별 개인정보처리방침 및 문의처
- `src/content.mjs` — 개발 기록과 프로젝트 소개
- `scripts/build.mjs` — 페이지 구성, 팀 소개, 프로젝트 갤러리
- `src/style.css` — 반응형 레이아웃과 전스터 타이포그래피
- `assets/` — 프로젝트 에셋, 편집기와 카운터 화면, 팀 미모지, 개발 과정 사진, 메인 일러스트

공개된 C3 영상 주소를 빌드 환경 변수 `JEONSTER_FILM_URL`에 지정하면 홈 개발기 아래에 영상 링크가 나타납니다. 설정하지 않으면 해당 링크를 표시하지 않습니다. WatchMotion Editor의 사용 안내는 [기존 제품 사이트](https://watch-motion-editor-site.vercel.app/ko)에서 제공합니다.

[Git 작업 규칙](CONTRIBUTING.md)

## Firebase Hosting에 공개하기

출시 브랜치 `main`에서 Node.js 22 이상과 npm으로 다음 명령을 실행합니다.

```sh
bash scripts/deploy-firebase.sh
```

스크립트는 로그인한 Firebase 계정에서 `.firebaserc`의 전스터 프로젝트를 확인하고, 없으면 생성한 뒤 Hosting에 배포합니다. 배포 전에 사이트를 다시 빌드하며, 공개 주소에서 여섯 페이지가 같은 빌드를 반환하는지 검사합니다. Firebase 로그인 세션이 만료된 경우에만 CLI 인증이 필요합니다. 원본 영상은 배포 디렉터리에 포함되지 않습니다.

## App Store Connect 개인정보 처리방침 URL

- Jeonster — https://jeonster-challenge-site.web.app/projects/jeonster/privacy/
- JeonsterCounter — https://jeonster-challenge-site.web.app/projects/jeonster-counter/privacy/
