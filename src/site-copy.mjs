export const siteCopy = {
  ko: {
    name: '전스터',
    homeTitle: '전스터 · 전 뒤집기 프로젝트',
    description: 'Apple Watch로 전 뒤집기를 연습하고, 손목 데이터를 모으고, 대회를 연 전스터 팀의 개발 기록입니다.',
    skip: '본문으로 건너뛰기',
    home: '전스터 홈',
    menu: '주 메뉴',
    projects: '프로젝트',
    story: '개발 과정',
    team: '팀 소개',
    language: '언어 선택',
    top: '맨 위로',
    heroTitle: ['손목으로', '뒤집다.'],
    heroIntro: ['뒤집개 없이 전을 뒤집는 순간, 손목은 어떻게 움직일까요?', 'Apple Watch와 프라이팬을 들고 그 답을 찾아봤습니다.'],
    heroAlt: '워치를 찬 손이 쥔 팬 위로 노릇한 부추전이 떠오른 모습',
    replay: '다시 뒤집기', store: 'App Store에서 보기',
    explore: '앱 둘러보기',
    read: '개발기 읽기',
    projectHeading: '전스터의 앱',
    projectIntro: ['연습실에서 시작해 대회장까지.', '한 번의 뒤집기에서 세 개의 앱이 나왔습니다.'],
    view: '프로젝트 보기',
    question: ['손목을 읽으면,', '전을 더 잘 뒤집을 수 있을까?'],
    questionIntro: '팬을 쥔 손목은 전이 뒤집히는 순간 어떻게 움직일까요? 움직임을 센서 데이터로 읽어 주는 Core Motion으로 그 순간을 살펴봤습니다.',
    response: '뒤집개 없이 전 뒤집기를 연습할 때, Core Motion과 Core ML로 손목 움직임을 인식하고 다음 시도에 도움이 되는 피드백을 주자.',
    practiceAlt: '워치를 찬 손으로 프라이팬을 들어 연습용 전을 뒤집는 장면',
    practiceCaption: '개발 기록 영상 중 · 전 뒤집기 데이터 수집',
    journal: '전스터 개발기',
    videos: {
      heading: '영상', close: '영상 닫기', external: 'YouTube에서 보기',
      play: title => `${title} 재생`,
      films: {
        motion: ['Core Motion | 언뷰티풀너드', 'Apple Watch의 모션 센서가 무엇을 측정하는지, 앱을 설계할 때 어떤 점을 고려했는지 소개합니다.'],
        development: ['전스터 개발 과정', '뒤집개 없이 전을 뒤집는 연습을 돕기까지, 전스터 팀의 개발 과정을 담았습니다.']
      }
    },
    teamHeading: '전스터를 만든 사람들',
    allProjects: '모든 프로젝트',
    policy: '개인정보처리방침',
    steps: '사용 과정',
    practiceScreens: 'App Store 스크린샷',
    gameAlt: '전스터 게임 모드의 성공·실패 자세 안내 화면',
    labAlt: 'WatchMotion Editor iPhone 앱의 모션 기록 상세 화면',
    appScreens: '실제 앱 화면',
    members: [
      ['Donny', '모션 데이터 수집', '성공·실패 동작을 반복해 모델 학습과 테스트에 사용할 손목 기록을 모았습니다.'],
      ['Rudy', '홈 · 설정 화면', '사용자가 연습에 진입하는 홈과 설정 화면을 구현하고 동작 데이터 수집에 참여했습니다.'],
      ['River', '연습 · 피드백 화면', '사용자가 전을 뒤집어 보고 곧바로 피드백을 확인하는 화면을 구현했습니다.'],
      ['Soori', '복합 피드백 화면', '여러 항목의 피드백을 함께 보여주는 화면을 구현했습니다.'],
      ['Spero', '모션 데이터 수집', '성공·실패 동작의 데이터를 제공해 서로 다른 사람의 손목 움직임을 비교할 수 있게 했습니다.'],
      ['Tom', 'Lab · 대회 카운터', 'Watch 녹화를 Mac에서 편집하는 도구와 현장에서 횟수를 보여주는 대회 카운터를 개발했습니다.']
    ],
    galleries: {
      jeonster: ['홈 · 연습과 게임 모드', '연습 모드 · 손목 스냅 피드백', '게임 모드 · 결과 기록 방법'],
      'jeonster-lab': ['Mac 편집기 · 예제 데이터', '스냅 구간 편집 · 예제 데이터'],
      'jeonster-counter': ['진행자용 컨트롤러', '관객용 전광판', '라운드 승리 화면']
    }
  },
  en: {
    name: 'Jeonster',
    homeTitle: 'Jeonster · The Jeon Flip Project',
    description: 'How the Jeonster team used Apple Watch to study the wrist movements behind flipping a Korean pancake, build a practice app, and host a flipping contest.',
    skip: 'Skip to content',
    home: 'Jeonster home',
    menu: 'Main navigation',
    projects: 'Projects',
    story: 'Build journal',
    team: 'Team',
    language: 'Choose a language',
    top: 'Back to top',
    heroTitle: ['Flip with', 'a flick.'],
    heroIntro: ['What happens at the wrist when you flip a Korean pancake?', 'We picked up a pan and an Apple Watch to find out.'],
    heroAlt: 'A golden chive pancake in midair above a pan held by a watch-wearing hand',
    replay: 'Flip again', store: 'View on the App Store',
    explore: 'Explore the apps',
    read: 'Read the journal',
    projectHeading: 'The apps',
    projectIntro: ['One app to practice a flip, one to label motion data,', 'and one to run a flipping contest.'],
    view: 'View project',
    question: ['Can reading your wrist', 'help you flip a jeon?'],
    questionIntro: 'We wanted to know what happens to your wrist the moment a pancake flips. We used Core Motion to read the signals from the watch on the hand holding the pan.',
    response: 'When someone practices flipping a jeon without a spatula, use Core Motion and Core ML to recognize the wrist movement and give them something to try on the next flip.',
    practiceAlt: 'A person wearing an Apple Watch lifts the frying pan to flip a practice pancake',
    practiceCaption: 'From our project film · Recording flips for the training dataset',
    journal: 'The Jeonster build journal',
    videos: {
      heading: 'Videos', close: 'Close video', external: 'Watch on YouTube',
      play: title => `Play ${title}`,
      films: {
        motion: ['Core Motion | Unbeautiful Nerd', 'See what the motion sensors on Apple Watch measure and how those readings shaped the app’s design.'],
        development: ['The making of Jeonster', 'Follow the team as they build an app to help people practice flipping a jeon without a spatula.']
      }
    },
    teamHeading: 'Meet the Jeonster team',
    allProjects: 'All projects',
    policy: 'Privacy Policy',
    steps: 'Using the app',
    practiceScreens: 'App Store screenshots',
    gameAlt: 'Jeonster’s game tutorial showing how to signal a successful or missed flip',
    labAlt: 'A motion recording in WatchMotion Editor on iPhone',
    appScreens: 'App screenshots',
    members: [
      ['Donny', 'Motion data collection', 'Recorded successful and unsuccessful flips to train and test the model.'],
      ['Rudy', 'Home and settings', 'Built the home and settings screens that lead into practice, and helped collect motion data.'],
      ['River', 'Practice and feedback', 'Built the screens that let people try a flip and see feedback right away.'],
      ['Soori', 'Combined feedback', 'Built the screen that shows feedback on several aspects of a flip together.'],
      ['Spero', 'Motion data collection', 'Contributed successful and unsuccessful flips so the team could compare how different people move their wrists.'],
      ['Tom', 'Lab and contest counter', 'Built the Mac editor for watch recordings and the counter that showed the live score at the contest.']
    ],
    galleries: {
      jeonster: ['Home · Practice and game modes', 'Practice · Wrist snap feedback', 'Game · Recording flip results'],
      'jeonster-lab': ['Mac editor with sample data', 'Adjusting a snap interval in a sample recording'],
      'jeonster-counter': ['Host controls', 'Scoreboard for the audience', 'Round winner screen']
    }
  }
};
