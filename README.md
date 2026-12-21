# 전스터 프로젝트

Apple Watch에서 전을 뒤집는 손목 움직임을 읽는 Jeonster, 데이터를 수집하고 편집하는 JeonsterLab, 현장에서 대회를 진행하는 JeonsterCounter를 소개합니다. 홈에서 전 뒤집기 실험과 팀원들의 개발 기록을 살펴볼 수 있습니다.


## 실행하기

Node.js 18 이상에서 `npm run build`를 실행하면 `dist/`에 정적 페이지가 생성됩니다. `npm run preview`를 실행한 뒤 http://localhost:4173 에서 확인할 수 있습니다. 한국어는 `/`, 영어는 `/en/`에서 시작합니다. 상단의 언어 선택으로 현재 페이지의 다른 언어 버전을 열 수 있습니다.


## 콘텐츠 관리

- `src/content.mjs`와 `src/content.en.mjs`에서 각 언어의 개발 기록과 프로젝트 소개를 수정합니다.
- `src/site-copy.mjs`에서 메뉴, 팀원 소개와 화면 설명을 수정합니다.
- `src/privacy.mjs`에서 앱별·언어별 개인정보처리방침, 시행일과 문의처를 관리합니다. 문서 전용 스타일은 `src/privacy.css`에 있습니다.
- `scripts/build.mjs`는 언어별로 홈과 프로젝트 소개 3개를 생성합니다. Jeonster와 JeonsterCounter 소개 페이지의 `#privacy`에서 각 앱의 방침 전문을 읽을 수 있습니다.

홈의 `#videos`에는 Core Motion 영상과 전스터 개발 과정 영상이 있습니다. 영상 ID와 썸네일은 `scripts/build.mjs`에서, 한·영 제목과 설명은 `src/site-copy.mjs`에서 수정합니다. 썸네일을 선택하면 YouTube 플레이어를 불러옵니다. WatchMotion Editor의 사용법은 [제품 사이트](https://watch-motion-editor-site.vercel.app/ko)에서 안내합니다.

[Git 작업 규칙](CONTRIBUTING.md)

## Firebase Hosting에 배포하기

출시 브랜치 `main`에서 Node.js 22 이상과 npm으로 실행합니다.

```sh
bash scripts/deploy-firebase.sh
```

스크립트는 로그인한 Firebase 계정으로 `.firebaserc`에 지정된 프로젝트를 확인하고, 사이트를 빌드해 Hosting에 배포합니다. 배포 직후 한국어와 영어 각 4페이지의 공개 응답을 빌드 파일과 대조하고, 예전 방침 주소가 해당 앱의 `#privacy`로 연결되는지 검사합니다.

## App Store Connect 개인정보처리방침 주소

| 앱 | 한국어 | English |
| --- | --- | --- |
| Jeonster | [개인정보처리방침](https://jeonster-challenge-site.web.app/projects/jeonster/#privacy) | [Privacy Policy](https://jeonster-challenge-site.web.app/en/projects/jeonster/#privacy) |
| JeonsterCounter | [개인정보처리방침](https://jeonster-challenge-site.web.app/projects/jeonster-counter/#privacy) | [Privacy Policy](https://jeonster-challenge-site.web.app/en/projects/jeonster-counter/#privacy) |
