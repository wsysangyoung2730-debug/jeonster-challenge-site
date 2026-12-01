// 두 앱은 기기 간 전송 및 보관 방식이 다르므로 각각의 내용을 따로 관리합니다.
export const privacyContact = { name: '우상영', email: 'sangyoung2730@naver.com' };
export const effectiveDate = '2026-12-02';

export const privacyPolicies = {
  jeonster: {
    name: 'Jeonster',
    scope: 'iPhone · Apple Watch',
    summary: '전스터는 전을 뒤집는 손목 동작을 Apple Watch에서 측정하고, 페어링된 iPhone에서 분석합니다. 닉네임, 손목 움직임, 운동 권한 정보와 연습 결과를 개발자 서버로 보내지 않습니다.',
    sections: [
      {
        title: '프로필과 착용 설정',
        paragraphs: [
          'iPhone에는 입력한 닉네임, 선택한 성별과 워치 착용 손목, 첫 사용 안내 완료 여부를 저장합니다. 앱은 이 정보를 프로필 표시와 연습 설정에 사용합니다. 회원가입은 필요하지 않으며, 프로필은 앱 설정에서 수정할 수 있습니다.'
        ]
      },
      {
        title: '손목 움직임과 운동 권한',
        paragraphs: [
          '연습 중 Apple Watch는 Core Motion으로 가속도, 회전 속도, 기기의 자세와 측정 시각을 읽습니다. 앱은 페어링된 iPhone으로 이 값을 보내 기기 안에서 뒤집기를 감지하고 세기·빠르기·기울기에 대한 피드백을 만듭니다. 진행 상태와 피드백은 두 기기 사이에서 공유됩니다.',
          '워치 화면이 어두워진 동안에도 측정을 이어가기 위해 HealthKit의 운동 세션을 사용하며 운동 항목에 대한 읽기·쓰기 권한을 요청합니다. 기존 운동 기록이나 심박수, 위치를 읽어 뒤집기 점수를 계산하지 않습니다. 운동 및 모션 정보를 광고, 마케팅 또는 이용자 추적에 사용하지 않습니다.'
        ]
      },
      {
        title: '기록 보관, 삭제와 권한 철회',
        paragraphs: [
          '세션 기록을 제공하는 버전에서는 날짜·시각, 시도 횟수, 점수, 소요 시간, 피드백 분포를 iPhone의 앱 저장 공간에 보관합니다. 게임 모드 기록에는 착용 손목과 시도별 판정 및 판정에 사용한 일부 동작 수치도 포함됩니다.',
          'iPhone에서 ‘앱 삭제’를 선택하면 해당 기기의 앱 데이터와 저장한 세션 기록을 지울 수 있습니다. ‘앱 정리하기’는 데이터를 보존합니다. 워치의 앱은 Apple Watch에서도 삭제할 수 있습니다. 이전 기기 백업에 있는 데이터는 사용 중인 백업 설정에서 별도로 관리합니다.',
          '동작 측정을 중단하려면 연습을 종료하세요. 이후의 접근은 기기의 개인정보 보호 설정에서 동작 및 피트니스 권한을, 건강 앱의 앱별 접근 설정에서 운동 권한을 해제할 수 있습니다. 권한을 끄면 동작 측정이나 연습 중 연속 측정이 제한될 수 있습니다.'
        ]
      },
      {
        title: '외부 제공과 추적',
        paragraphs: [
          'Jeonster에는 개발자가 운영하는 계정·기록 서버, 광고 SDK 또는 제3자 이용 분석 SDK가 없습니다. 앱은 프로필, 모션 데이터 및 세션 기록을 개발자나 광고·분석 업체에 제공하지 않습니다. 이 방침은 전 뒤집기 연습 앱 Jeonster에 적용됩니다.'
        ]
      }
    ]
  },
  'jeonster-counter': {
    name: 'JeonsterCounter',
    scope: 'Mac',
    summary: '전스터 카운터는 팀명, 라운드, 점수와 타이머를 Mac 안에서 처리하는 행사 운영 앱입니다. 운영 내용은 화면에 표시되며 개발자가 수집하거나 서버에 보관하지 않습니다.',
    sections: [
      {
        title: '행사 진행과 관객용 전광판',
        paragraphs: [
          '진행자가 입력한 팀명·라운드명, 카운트, 남은 시간, 승패와 표시 설정은 컨트롤러와 관객용 전광판을 갱신하는 데 사용합니다. 전광판을 열거나 디스플레이에 공유하면 팀명과 점수 등 화면에 표시된 내용을 관객이 볼 수 있습니다. 공개할 팀명은 진행자가 정할 수 있습니다.'
        ]
      },
      {
        title: 'Mac에 남는 정보와 삭제',
        paragraphs: [
          '팀명, 점수와 대회 진행 상태는 앱이 실행되는 동안 메모리에 유지됩니다. Mac에서 앱을 완전히 종료하면 이 상태는 사라지고, 대회별 기록 파일은 생성하지 않습니다. 창을 닫아도 앱은 실행 중일 수 있으므로 종료하려면 앱 메뉴의 ‘종료’ 또는 ⌘Q를 사용하세요.',
          '첫 사용 안내를 확인했는지는 다음 실행 때 같은 안내를 반복하지 않도록 Mac의 앱 환경설정에 저장합니다. 이 설정은 앱을 종료해도 남습니다. 해당 환경설정 데이터를 지우는 방법이 필요하면 아래 연락처로 문의해 주세요.'
        ]
      },
      {
        title: '외부 전송과 추적',
        paragraphs: [
          '회원가입이나 로그인이 필요하지 않습니다. 앱에는 광고·분석 SDK가 없으며, 팀명이나 점수, 기기 식별자, 이용 내역을 개발자 서버로 전송하거나 광고 업체에 제공하지 않습니다. 이용자를 추적하지 않습니다.'
        ]
      }
    ]
  }
};

export function renderPrivacyPolicy(slug) {
  const policy = privacyPolicies[slug];
  const { name, email } = privacyContact;
  const sections = policy.sections.map(({ title, paragraphs }) =>
    `<section><h2>${title}</h2>${paragraphs.map(text => `<p>${text}</p>`).join('')}</section>`
  ).join('\n');

  return `<article class="privacy wrap">
    <a class="back" href="../index.html">${policy.name} 소개로 돌아가기</a>
    <header class="policy-heading">
      <p class="eyebrow">${policy.name} · ${policy.scope}</p>
      <h1>${policy.name} 개인정보처리방침</h1>
      <p>시행일 <time datetime="${effectiveDate}">2026년 12월 2일</time></p>
    </header>
    <p class="policy-summary">${policy.summary}</p>
    ${sections}
    <section><h2>이메일 문의와 이용자의 권리</h2>
      <p>직접 문의 메일을 보내면 담당자는 발신 이메일 주소, 문의 내용과 직접 첨부한 파일을 받아 답변과 후속 조치에 사용합니다. 앱에 저장된 데이터가 문의 메일에 자동으로 첨부되지는 않습니다.</p>
      <p>문의와 후속 조치가 끝나면 담당자는 불필요해진 메일과 첨부파일을 삭제합니다. 법령에 따라 보관이 필요한 경우에는 해당 정보만 정해진 기간 동안 보관한 뒤 삭제합니다.</p>
      <p>담당자에게 보낸 개인정보의 열람·정정·삭제 또는 처리정지를 원하면 아래 이메일로 요청해 주세요. 기기 안에만 저장된 앱 데이터에는 담당자가 원격으로 접근할 수 없습니다.</p>
    </section>
    <section class="policy-contact"><h2>개인정보 보호책임자 및 문의</h2>
      <p>${name} · <a href="mailto:${email}">${email}</a></p>
      <p>방침이 변경되면 이 페이지에 변경 내용과 시행일을 안내합니다.</p>
    </section>
  </article>`;
}
