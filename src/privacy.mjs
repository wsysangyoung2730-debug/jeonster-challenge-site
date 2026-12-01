export const privacyContact = { name: '우상영', email: 'sangyoung2730@naver.com' };
export const effectiveDate = '2026-12-02';

export const privacyPolicies = {
  jeonster: {
    name: 'Jeonster',
    scope: 'iPhone · Apple Watch',
    ko: {
      summary: 'Jeonster는 Apple Watch에서 측정한 손목 움직임을 페어링된 iPhone에서 분석합니다. 프로필, 모션 데이터, 운동 권한 정보와 연습 결과는 개발자 서버로 전송하지 않습니다.',
      sections: [
        ['profile', '프로필과 착용 설정',
          '닉네임, 선택한 성별, 워치 착용 손목과 첫 사용 안내 완료 여부를 iPhone에 저장합니다. 이 정보는 프로필 표시와 연습 설정에 사용합니다. 회원가입은 필요하지 않으며 프로필은 앱 설정에서 수정할 수 있습니다.'],
        ['motion', '모션 데이터와 운동 권한',
          '연습 중 Apple Watch는 Core Motion으로 가속도, 회전 속도, 기기의 자세와 측정 시각을 읽습니다. 페어링된 iPhone은 이 값으로 뒤집기를 감지하고 세기·빠르기·기울기에 대한 피드백을 만듭니다. 진행 상태와 피드백은 두 기기 사이에서 공유됩니다.',
          '워치 화면이 어두워져도 측정을 이어가기 위해 HealthKit 운동 세션을 사용하고 운동 항목의 읽기·쓰기 권한을 요청합니다. 기존 운동 기록, 심박수, 위치는 점수 계산에 사용하지 않습니다.'],
        ['records', '기록 보관과 삭제',
          '기록 기능을 제공하는 버전은 날짜와 시각, 시도 횟수, 점수, 소요 시간, 피드백 분포를 iPhone의 앱 저장 공간에 보관합니다. 게임 기록에는 착용 손목과 시도별 판정, 판정에 사용한 일부 동작 수치도 포함됩니다.',
          'iPhone에서 ‘앱 삭제’를 선택하면 해당 기기의 앱 데이터와 기록이 삭제됩니다. ‘앱 정리하기’는 데이터를 보존합니다. 워치 앱은 Apple Watch에서 삭제할 수 있습니다. 기존 기기 백업은 사용 중인 백업 설정에서 별도로 관리합니다.'],
        ['permissions', '측정 중단과 권한 변경',
          '연습을 종료하면 해당 세션의 동작 측정을 중단합니다. 이후 접근을 제한하려면 기기의 개인정보 보호 설정에서 동작 및 피트니스 권한을, 건강 앱의 앱별 접근 설정에서 운동 권한을 해제할 수 있습니다. 권한을 끄면 측정 기능이 제한될 수 있습니다.'],
        ['sharing', '외부 제공과 추적',
          'Jeonster는 개발자가 운영하는 계정·기록 서버, 광고 SDK 또는 제3자 이용 분석 SDK를 사용하지 않습니다. 모션·운동 정보를 광고, 마케팅, 이용자 추적에 사용하지 않으며 프로필과 세션 기록을 광고·분석 업체에 제공하지 않습니다.']
      ]
    },
    en: {
      summary: 'Jeonster measures wrist movement on Apple Watch and analyzes it on the paired iPhone. Your profile, motion data, workout permission information and practice results are not sent to a developer server.',
      sections: [
        ['profile', 'Profile and watch settings',
          'Your iPhone stores your nickname, selected gender, the wrist on which you wear your watch, and whether you have completed the introduction. The app uses these for your profile and practice settings. No account is required. You can edit your profile in the app’s settings.'],
        ['motion', 'Motion data and workout access',
          'During practice, Apple Watch uses Core Motion to read acceleration, rotation rate, device orientation and sample times. The paired iPhone uses these readings to detect a flip and give feedback on force, speed and tilt. The two devices exchange session status and feedback.',
          'To continue measuring when the watch screen dims, the app uses a HealthKit workout session and requests permission to read and write workouts. It does not use past workouts, heart rate or location to calculate your score.'],
        ['records', 'Stored records and deletion',
          'Versions that support session history store dates, times, attempts, scores, duration and feedback summaries in the app’s storage on your iPhone. Game records also include your watch wrist, the result of each attempt and certain motion values used to assess it.',
          'Choose Delete App on the iPhone to remove the app’s local data and records from that device. Offload App keeps the data. You can remove the watch app on Apple Watch. Manage existing device backups separately in your backup settings.'],
        ['permissions', 'Stopping measurement and changing permissions',
          'End practice to stop measuring the current session. To restrict future access, turn off Motion & Fitness access in your device’s privacy settings or change workout access for Jeonster in the Health app. Some measurement features may be unavailable when access is turned off.'],
        ['sharing', 'Sharing and tracking',
          'Jeonster uses no developer-operated account or session server, advertising SDK or third-party usage analytics SDK. It does not use motion or workout information for advertising, marketing or tracking, and does not provide your profile or session records to advertisers or analytics providers.']
      ]
    }
  },
  'jeonster-counter': {
    name: 'JeonsterCounter',
    scope: 'Mac',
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
    title: '개인정보처리방침', back: '앱 소개', contents: '목차', skip: '본문으로 건너뛰기', language: '언어 선택',
    date: '시행일', formattedDate: '2026년 12월 2일',
    inquiry: ['inquiries', '이메일 문의와 이용자의 권리',
      '문의 메일을 보내면 담당자는 발신 이메일 주소, 문의 내용과 직접 첨부한 파일을 답변과 후속 조치에 사용합니다. 기기의 앱 데이터는 메일에 자동 첨부되지 않습니다.',
      '문의와 후속 조치가 끝나면 불필요해진 메일과 첨부파일을 삭제합니다. 법령상 보관 의무가 있는 정보만 해당 기간 동안 보관한 뒤 삭제합니다.',
      '메일로 보낸 개인정보의 열람·정정·삭제 또는 처리정지를 원하면 아래 연락처로 요청해 주세요. 담당자는 이용자 기기에만 저장된 앱 데이터에 원격으로 접근할 수 없습니다.'],
    contact: '개인정보 문의', owner: '개인정보 보호책임자', email: '이메일', change: '방침이 변경되면 이 페이지에 변경 내용과 시행일을 안내합니다.'
  },
  en: {
    title: 'Privacy Policy', back: 'App overview', contents: 'Contents', skip: 'Skip to content', language: 'Choose language',
    date: 'Effective date', formattedDate: 'December 2, 2026',
    inquiry: ['inquiries', 'Email inquiries and your rights',
      'When you email us, the contact listed below uses your sender address, message and any files you attach to reply and follow up. App data on your device is not attached automatically.',
      'When the inquiry and follow-up are complete, messages and attachments that are no longer needed are deleted. If the law requires retention, only the relevant information is kept for the required period and then deleted.',
      'To request access to, correction or deletion of personal information you emailed us, or to request that we stop processing it, use the contact below. The developer cannot remotely access app data that is stored only on your device.'],
    contact: 'Privacy contact', owner: 'Person responsible for privacy', email: 'Email', change: 'Changes to this policy and their effective date will be posted on this page.'
  }
};

export function renderPrivacyPolicy(slug, lang, css) {
  const { name, scope } = privacyPolicies[slug];
  const { summary, sections } = privacyPolicies[slug][lang];
  const l = labels[lang];
  const sectionsWithInquiry = [...sections, l.inquiry];
  const root = lang === 'en' ? '../../../../' : '../../../';
  const path = 'projects/' + slug + '/privacy/index.html';
  const urls = { ko: root + path, en: root + 'en/' + path };
  const switcher = ['ko', 'en'].map(locale => {
    const current = locale === lang ? ' aria-current="page"' : '';
    return `<a lang="${locale}" hreflang="${locale}" data-lang-link${current} href="${urls[locale]}">${locale === 'ko' ? '한국어' : 'English'}</a>`;
  }).join('');
  const link = ([id, title]) => `<li><a href="#${id}">${title}</a></li>`;
  const section = ([id, title, ...paragraphs]) => `<section id="${id}" aria-labelledby="${id}-title">
    <h2 id="${id}-title">${title}</h2>${paragraphs.map(text => `<p>${text}</p>`).join('')}
  </section>`;
  return `<!doctype html>
<html lang="${lang}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name} · ${l.title}</title><meta name="description" content="${summary}">
<link rel="icon" href="${root}assets/favicon.png"><link rel="alternate" hreflang="ko" href="${urls.ko}"><link rel="alternate" hreflang="en" href="${urls.en}">
<style>${css}</style></head>
<body><a class="skip" href="#policy">${l.skip}</a>
<div class="topbar"><div class="bar-inner">
  <a class="return" href="../index.html"><span aria-hidden="true">‹</span> ${l.back}</a>
  <nav class="languages" aria-label="${l.language}">${switcher}</nav>
</div></div>
<main id="policy">
  <header><p class="product">${name} <span>· ${scope}</span></p>
    <h1>${l.title}</h1>
    <p class="date">${l.date} <time datetime="${effectiveDate}">${l.formattedDate}</time></p>
  </header>
  <p class="summary">${summary}</p>
  <details class="contents"><summary>${l.contents}</summary>
    <ol>${sectionsWithInquiry.map(link).join('')}${link(['contact', l.contact])}</ol>
  </details>
  ${sectionsWithInquiry.map(section).join('')}
  <section id="contact" aria-labelledby="contact-title"><h2 id="contact-title">${l.contact}</h2>
    <dl><dt>${l.owner}</dt><dd>${lang === 'en' ? 'Sangyoung Woo (우상영)' : privacyContact.name}</dd>
        <dt>${l.email}</dt><dd><a href="mailto:${privacyContact.email}">${privacyContact.email}</a></dd></dl>
    <p class="notice">${l.change}</p>
  </section>
</main>
<script>
  function syncLanguageLinks() {
    for (const link of document.querySelectorAll('[data-lang-link]')) link.hash = location.hash;
  }
  syncLanguageLinks();
  window.addEventListener('hashchange', syncLanguageLinks);
</script></body></html>\n`;
}
