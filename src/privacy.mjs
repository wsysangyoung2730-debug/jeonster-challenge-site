export const privacyContact = { name: '우상영', email: 'sangyoung2730@naver.com' };

export const privacyPolicies = {
  jeonster: {
    name: 'Jeonster',
    scope: 'iPhone · Apple Watch',
    effectiveDate: '2026-12-10',
    ko: {
      summary: 'Jeonster는 Apple Watch에서 측정한 손목 움직임을 페어링된 iPhone에서 분석합니다. 프로필과 연습·게임 기록은 iPhone에 저장하며, 개발자는 프로필, 모션 데이터, 세션 기록을 서버로 수집하지 않습니다.',
      sections: [
        ['profile', '프로필과 착용 설정',
          'iPhone에 닉네임, 워치 착용 손목, 첫 사용 안내 완료 여부를 저장합니다. 성별은 선택한 경우에만 저장합니다. 처음 실행할 때 ‘건너뛰기’를 눌러도 연습과 게임을 모두 이용할 수 있습니다. 가입은 필요하지 않으며 앱 설정에서 프로필을 수정하거나 성별 선택을 해제할 수 있습니다.'],
        ['motion', 'Apple Watch의 동작 측정',
          '연습과 게임 중 Apple Watch는 Core Motion으로 가속도, 회전 속도, 기기의 자세와 측정 시각을 읽습니다. 페어링된 iPhone은 이 값으로 뒤집기를 감지하고 세기·빠르기·기울기에 대한 피드백을 만듭니다. 진행 상태와 피드백은 두 기기 사이에서 공유됩니다.',
          '전스터 1.1.1은 HealthKit 권한을 요청하지 않으며 건강 앱의 운동 기록을 읽거나 작성하지 않습니다. 심박수와 위치도 수집하지 않습니다.'],
        ['records', '기록 보관과 삭제',
          '연습 기록은 iPhone의 앱 저장 공간에 보관합니다. 기록에는 날짜와 시각, 시도 횟수, 점수, 소요 시간, 피드백 분포가 포함됩니다. 게임 기록에는 착용 손목과 시도별 판정, 판정에 사용한 일부 동작 수치도 포함됩니다.',
          'iPhone에서 ‘앱 삭제’를 선택하면 해당 기기의 앱 데이터와 기록이 삭제됩니다. ‘앱 정리하기’는 데이터를 보존합니다. 워치 앱은 Apple Watch에서 삭제할 수 있습니다. 기존 기기 백업은 사용 중인 백업 설정에서 별도로 관리합니다.'],
        ['permissions', '측정 중단과 권한 변경',
          '연습이나 게임을 종료하면 해당 세션의 측정이 끝납니다. 측정 중 워치의 모션 데이터가 2초 동안 도착하지 않으면 iPhone에 대기 안내가 표시됩니다. 워치 앱을 다시 열어 데이터 전송이 재개되면 같은 세션을 이어갈 수 있습니다. 동작 및 피트니스 접근은 기기의 개인정보 보호 설정에서 관리할 수 있습니다.'],
        ['sharing', '외부 제공과 추적',
          'Jeonster는 개발자가 운영하는 계정·기록 서버, 광고 SDK 또는 제3자 이용 분석 SDK를 사용하지 않습니다. 모션 데이터를 광고, 마케팅, 이용자 추적에 사용하지 않으며 프로필과 세션 기록을 광고·분석 업체에 제공하지 않습니다.']
      ]
    },
    en: {
      summary: 'Jeonster measures wrist movement on Apple Watch and analyzes it on the paired iPhone. Your profile and practice and game records are stored on your iPhone. The developer does not collect your profile, motion data or session records on a server.',
      sections: [
        ['profile', 'Profile and watch settings',
          'Your iPhone stores your nickname, the wrist on which you wear your watch, and whether you have completed the introduction. Gender is stored only if you select it. You can skip this step and use both practice and game modes. No account is required. In the app’s settings you can edit your profile or clear your gender selection.'],
        ['motion', 'Motion sensing on Apple Watch',
          'During practice and games, Apple Watch uses Core Motion to read acceleration, rotation rate, device orientation and sample times. The paired iPhone uses these readings to detect a flip and give feedback on force, speed and tilt. The two devices exchange session status and feedback.',
          'Jeonster 1.1.1 does not request HealthKit access, read or write workouts in the Health app, or collect heart rate or location.'],
        ['records', 'Stored records and deletion',
          'Practice records are stored on your iPhone and include dates, times, attempts, scores, duration and feedback summaries. Game records also include your watch wrist, the result of each attempt and certain motion values used to assess it.',
          'Choose Delete App on the iPhone to remove the app’s local data and records from that device. Offload App keeps the data. You can remove the watch app on Apple Watch. Manage existing device backups separately in your backup settings.'],
        ['permissions', 'Stopping measurement and changing permissions',
          'Ending practice or a game stops measurement for that session. If your iPhone receives no motion data from the watch for two seconds during measurement, it displays a waiting message. Reopen Jeonster on the watch to resume the same session once data is available. You can manage Motion & Fitness access in your device’s privacy settings.'],
        ['sharing', 'Sharing and tracking',
          'Jeonster uses no developer-operated account or session server, advertising SDK or third-party usage analytics SDK. It does not use motion data for advertising, marketing or tracking, and does not provide your profile or session records to advertisers or analytics providers.']
      ]
    }
  },
  'jeonster-counter': {
    name: 'JeonsterCounter',
    scope: 'Mac',
    effectiveDate: '2026-12-02',
    ko: {
      summary: 'JeonsterCounter는 팀명, 라운드, 점수와 시간을 Mac 안에서 처리합니다. 개발자는 행사 진행 정보를 수집하거나 서버에 저장하지 않습니다.',
      sections: [
        ['scoreboard', '관객에게 보이는 정보',
          '진행자가 설정한 팀명·라운드명, 카운트, 남은 시간, 승패와 표시 설정으로 컨트롤러와 전광판을 갱신합니다. 전광판을 열거나 화면을 공유하면 관객도 팀명과 점수를 볼 수 있습니다. 어떤 팀명을 표시할지는 진행자가 정합니다.'],
        ['records', 'Mac에 남는 정보와 삭제',
          '대회 진행 정보는 앱을 실행하는 동안 메모리에 유지되며 파일로 보관하지 않습니다. 앱 메뉴에서 ‘종료’를 선택하거나 ⌘Q를 누르면 해당 정보가 사라집니다. 창만 닫으면 앱은 계속 실행될 수 있습니다.',
          '첫 사용 안내를 확인했는지는 다음 실행 때 같은 안내를 반복하지 않도록 Mac의 앱 환경설정에 저장합니다. 이 값은 앱을 종료해도 남습니다. 환경설정 데이터 삭제 방법은 아래 이메일로 문의할 수 있습니다.'],
        ['sharing', '외부 전송과 추적',
          '회원가입이나 로그인이 필요하지 않습니다. 앱에는 광고·분석 SDK가 없으며, 팀명·점수·기기 식별자·이용 내역을 개발자 서버나 광고 업체로 전송하지 않습니다. 이용자를 추적하지 않습니다.']
      ]
    },
    en: {
      summary: 'JeonsterCounter handles team names, rounds, scores and time on your Mac. The developer does not collect event information or store it on a server.',
      sections: [
        ['scoreboard', 'What spectators can see',
          'The controller and scoreboard display the team and round names, count, time remaining, outcome and display settings selected by the operator. Spectators can see the team name and score when the scoreboard is shown or the display is shared. The operator chooses the team name that appears.'],
        ['records', 'What stays on your Mac',
          'Event information is held in memory while the app runs. It is not saved as an event history file. Choose Quit from the app menu or press ⌘Q to clear it. Closing a window may leave the app running.',
          'The app stores whether you have completed the introduction in its preferences on your Mac so it does not repeat the introduction at the next launch. This preference remains after you quit. Contact us below for help removing it.'],
        ['sharing', 'External transmission and tracking',
          'No account or sign-in is required. The app has no advertising or analytics SDKs. It does not send team names, scores, device identifiers or usage history to the developer or advertisers, and does not track users.']
      ]
    }
  }
};

const labels = {
  ko: {
    title: '개인정보처리방침', contents: '목차',
    date: '시행일',
    inquiry: ['inquiries', '이메일 문의와 이용자의 권리',
      '문의 메일을 보내면 담당자는 발신 이메일 주소, 문의 내용과 직접 첨부한 파일을 답변과 후속 조치에 사용합니다. 기기의 앱 데이터는 메일에 자동 첨부되지 않습니다.',
      '문의와 후속 조치가 끝나면 불필요해진 메일과 첨부파일을 삭제합니다. 법령상 보관 의무가 있는 정보만 해당 기간 동안 보관한 뒤 삭제합니다.',
      '메일로 보낸 개인정보의 열람·정정·삭제 또는 처리정지를 원하면 아래 연락처로 요청해 주세요. 담당자는 이용자 기기에만 저장된 앱 데이터에 원격으로 접근할 수 없습니다.'],
    contact: '개인정보 문의', owner: '개인정보 보호책임자', email: '이메일', change: '방침이 변경되면 이 페이지에 변경 내용과 시행일을 안내합니다.'
  },
  en: {
    title: 'Privacy Policy', contents: 'Contents',
    date: 'Effective date',
    inquiry: ['inquiries', 'Email inquiries and your rights',
      'When you email us, the contact listed below uses your sender address, message and any files you attach to reply and follow up. App data on your device is not attached automatically.',
      'When the inquiry and follow-up are complete, messages and attachments that are no longer needed are deleted. If the law requires retention, only the relevant information is kept for the required period and then deleted.',
      'To request access to, correction or deletion of personal information you emailed us, or to request that we stop processing it, use the contact below. The developer cannot remotely access app data that is stored only on your device.'],
    contact: 'Privacy contact', owner: 'Person responsible for privacy', email: 'Email', change: 'Changes to this policy and their effective date will be posted on this page.'
  }
};

export function renderPrivacyArticle(slug, lang) {
  const { name, scope, effectiveDate } = privacyPolicies[slug];
  const formattedDate = new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', {
    dateStyle: 'long', timeZone: 'UTC'
  }).format(new Date(effectiveDate));
  const { summary, sections } = privacyPolicies[slug][lang];
  const l = labels[lang];
  const topics = [...sections, l.inquiry];
  const ownerName = lang === 'en' ? `Sangyoung Woo (${privacyContact.name})` : privacyContact.name;
  const toc = [...topics, ['contact', l.contact]]
    .map(([id, title]) => `<li><a href="#${id}">${title}</a></li>`).join('');
  const topicHeading = (id, title) =>
    `<h3 class="privacy-topic-title" id="${id}-title">${title}</h3>`;
  const paragraphs = topics.map(([id, title, ...texts]) =>
    `<section class="privacy-topic" id="${id}" aria-labelledby="${id}-title">
      ${topicHeading(id, title)}
      ${texts.map(text => `<p>${text}</p>`).join('')}
    </section>`).join('');

  return `<article class="privacy-document" id="privacy" aria-labelledby="privacy-product privacy-title">
    <div class="privacy-intro" id="policy">
      <p class="privacy-product"><strong id="privacy-product">${name}</strong><span>${scope}</span></p>
      <h2 class="privacy-title" id="privacy-title">${l.title}</h2>
      <p class="privacy-date">${l.date} <time datetime="${effectiveDate}">${formattedDate}</time></p>
      <p class="privacy-summary">${summary}</p>
    </div>
    <div class="privacy-layout">
      <nav class="privacy-index" aria-label="${l.contents}">
        <div class="privacy-index-wide"><p>${l.contents}</p><ul>${toc}</ul></div>
        <details class="privacy-index-compact"><summary>${l.contents}</summary><ul>${toc}</ul></details>
      </nav>
      <div class="privacy-body">
        ${paragraphs}
        <section class="privacy-topic privacy-contact" id="contact" aria-labelledby="contact-title">
          ${topicHeading('contact', l.contact)}
          <dl><dt>${l.owner}</dt><dd>${ownerName}</dd>
            <dt>${l.email}</dt><dd><a href="mailto:${privacyContact.email}">${privacyContact.email}</a></dd></dl>
          <p class="privacy-notice">${l.change}</p>
        </section>
      </div>
    </div>
  </article>`;
}
