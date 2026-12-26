// 팀이 제공한 회고와 각 프로젝트의 기록을 바탕으로 정리한 공개용 원고.
export const chapters = [
  {title:'왜 하필 전 뒤집기였을까?', body:'우리는 Core Motion으로 손목 움직임을 읽어 무엇을 만들 수 있을지 궁금했습니다. 물수제비, 제스처 디제잉, 제스처 리모컨을 두고 이야기하다가 모두가 한 번쯤 해보고 싶던 동작, 뒤집개 없이 전 뒤집기에 마음이 모였습니다.', extra:'Core Motion은 iPhone, iPad, Apple Watch, Apple Vision Pro에서 기기가 지원하는 움직임·환경 데이터를 읽는 프레임워크입니다. 가속도와 회전 속도, 기기에 따라 걸음 수·자기장·기압도 다룰 수 있습니다. 우리는 그중 손목의 가속도와 회전에 집중했습니다.',link:['Apple의 Core Motion 문서','https://developer.apple.com/documentation/coremotion']},
  {title:'손목의 움직임을 읽는 방법',body:'워치를 차고 팬을 들면 어떤 센서 값이 달라질까요? Watch와 iPhone을 연결하고, CMMotionManager로 가속도·회전 속도·자세를 읽었습니다. 동작 도중에도 측정이 이어지도록 워치의 백그라운드 세션을 살펴봤습니다.',extra:'팀은 이름을 Jeonster로 정했습니다. 전의 마스터가 되도록 돕는다는 뜻입니다. 우리가 만들고 싶은 피드백을 학습시키려면 먼저 ‘뒤집기 한 번’에 해당하는 데이터가 필요했습니다.'},
  {title:'여러 번 뒤집고, 한 동작씩 잘라내기',body:'처음에는 실제 전을 구워 반복해서 뒤집었습니다. 매번 새 전을 만들기 어려워 밀가루 반죽과 소량의 부추로 연습용 전을 만들었습니다. 팬과 반죽량은 일정하게 유지하고, 한 번 녹화하는 동안 여러 차례 뒤집어 시간 순서대로 기록했습니다.',extra:'JeonsterLab으로 워치 기록을 iPhone에 모아 Mac으로 옮겼습니다. 그래프에서 스냅의 시작과 끝을 고르고 동작에 라벨을 붙였습니다. 실제 뒤집기를 놓치지 않는지(재현율), 뒤집기로 잡은 동작이 실제로 맞는지(정밀도)를 살피기 위해 분류 기준을 맞추고 이상 구간을 점검했습니다.',link:['JeonsterLab의 편집 과정','projects/jeonster-lab/']},
  {title:'학습한 모델을 실제 워치에서 시험하기',body:'데이터로 모델을 만든 뒤 JeonsterLab Motion Detector를 만들어 두 가지를 확인했습니다. 학습한 모델이 실제 워치에서도 동작하는가? 손목을 움직이는 동안 Core Motion 값의 변화를 실시간으로 받을 수 있는가?',extra:'이 실험과 함께 디자인을 앱 화면으로 구현했습니다. 팬을 든 사용자가 기준 자세를 언제 잡고, 어떤 피드백을 보고 다시 시도할지 사용 순서에 따라 다듬었습니다.'},
  {title:'더 많은 손목을 만나기 위해 연 대회',body:'팀원들의 뒤집기만으로는 다양한 손목 움직임을 담기 어려웠습니다. 더 많은 사람의 동작을 기록하려고 전 뒤집기 대회를 열었습니다. 현장에서는 관객도 남은 시간과 현재 카운트를 볼 수 있어야 했습니다.',extra:'그래서 JeonsterCounter를 만들었습니다. 진행자는 Mac에서 타이머와 횟수를 조정하고 관객은 전광판을 봅니다. 대회에서 수집한 동작을 학습에 반영하고, 손목을 읽어 다음 시도에 피드백을 주는 Jeonster를 완성했습니다.',link:['대회에서 사용한 전광판','projects/jeonster-counter/']}
];
export const projects = [
 {slug:'jeonster',name:'Jeonster',kind:'전 뒤집기 연습',device:'iPhone · Apple Watch',summary:'손목 스냅을 읽고, 다음 뒤집기를 위한 피드백을 건넵니다.',intro:'연습 모드에서는 워치를 찬 손목의 힘과 속도, 기울기를 읽고 iPhone으로 피드백을 받습니다. 게임 모드에서는 한 번 뒤집을 때마다 팔을 세우거나 눕혀 성공과 실패를 기록합니다.',cover:'jeonster-snap.webp',alt:'전스터 iPhone 앱에서 손목 스냅을 더 세게 하라는 피드백을 보여주는 화면',sections:[
 ['손목의 기준 자세를 정합니다.','워치를 착용하고 팬을 든 채 잠시 손목을 고정합니다. 앱은 이때의 자세를 이후 동작을 살펴볼 기준으로 삼습니다.'],
 ['뒤집개 없이 전을 뒤집어 봅니다.','Watch가 읽은 움직임을 iPhone으로 보내면 Core ML 모델이 연속된 신호에서 뒤집기 동작을 찾습니다.'],
 ['다음 시도에 바꿀 한 가지를 봅니다.','방금 쓴 힘과 손목의 회전, 기울기를 피드백으로 확인하고 다시 시도합니다. 앱이 평가하는 대상은 사용자의 손목 동작입니다.']], next:'jeonster-lab',nextText:'이 동작을 학습시킨 데이터는 어떻게 만들었을까요?'},
 {slug:'jeonster-lab',name:'JeonsterLab',kind:'모션 데이터 수집과 편집',device:'Apple Watch · iPhone · Mac',summary:'긴 손목 녹화에서 뒤집기 한 번을 골라 학습 데이터로 만듭니다.',intro:'App Store에서는 WatchMotion Editor라는 이름으로 만날 수 있습니다. Apple Watch로 손목 움직임을 기록하고, iPhone에서 세션을 확인한 뒤 Mac에서 뒤집기 구간을 골라 학습 데이터로 편집합니다.',cover:'lab-editor.webp',alt:'WatchMotion Editor에서 동작의 구간을 선택하는 Mac 화면',sections:[
 ['Watch에서 기록하고 iPhone에 모읍니다.','한 녹화에 여러 차례 뒤집기를 담습니다. iPhone에서 녹화 요약을 확인하고 편집할 기록을 Mac으로 전송합니다.'],
 ['Mac에서 한 번의 스냅을 고릅니다.','그래프를 보며 새로운 스냅 이벤트를 만들거나 기존 이벤트의 시작과 끝을 조절합니다. 동작에 라벨을 붙인 뒤 CSV로 내보내 모델 학습에 사용했습니다.'],
 ['Motion Detector로 모델을 시험합니다.','JeonsterLab Motion Detector는 워치가 실시간 센서 변화를 읽는지, 학습한 모델이 실제 기기에서 동작하는지 확인하기 위해 별도로 만든 실험 앱입니다.']],next:'jeonster-counter',nextText:'더 다양한 사람의 움직임은 어디에서 모았을까요?',external:['WatchMotion Editor 공식 사이트','https://watch-motion-editor-site.vercel.app/ko']},
 {slug:'jeonster-counter',name:'JeonsterCounter',kind:'대회 운영과 전광판',device:'Mac',summary:'대회의 횟수와 남은 시간을 관객용 전광판에 띄웁니다.',intro:'전 뒤집기 대회의 진행자는 횟수를 세고, 관객은 남은 시간을 기다립니다. 한 대의 Mac에서 운영과 관람을 함께 지원하려고 만든 카운터입니다.',cover:'counter-scoreboard.webp',alt:'JeonsterCounter 대회 전광판',sections:[
 ['팀 이름과 라운드를 준비합니다.','진행자는 컨트롤러에서 팀명, 라운드, 제한 시간을 설정합니다. 관객에게 보여줄 전광판은 별도 창으로 엽니다.'],
 ['뒤집을 때마다 카운트를 올립니다.','진행자가 횟수와 시간을 조절하면 관객용 전광판에 현재 진행 상황이 크게 표시됩니다. 현장의 디스플레이에 전광판을 띄워 함께 볼 수 있습니다.'],
 ['라운드의 마지막을 함께 봅니다.','타이머가 끝나면 진행자가 승리·패배 화면을 선택하고, 폭죽 효과로 마무리합니다. 대회에서 확보한 움직임 데이터는 Jeonster 모델 학습에 반영했습니다.']],next:'jeonster',nextText:'이 대회에서 모은 움직임은 어떤 앱으로 이어졌을까요?'}
];
