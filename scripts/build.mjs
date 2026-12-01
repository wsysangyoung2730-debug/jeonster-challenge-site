import { mkdir, readFile, writeFile, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { privacyPolicies, renderPrivacyPolicy } from '../src/privacy.mjs';
import { chapters, projects } from '../src/content.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist');
const movieURL = process.env.JEONSTER_FILM_URL?.trim();
if (movieURL && new URL(movieURL).protocol !== 'https:') throw Error('영상에는 HTTPS 주소를 사용하세요.');
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const img = (p, file, alt, eager=false) => `<img src="${p}assets/${file}" alt="${alt}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}>`;
const more = '<span class="cross" aria-hidden="true">+</span>';
const nav = (p) => `<a class="skip" href="#content">본문으로 건너뛰기</a><header><div class="wrap nav"><a class="brand" href="${p}index.html#home" aria-label="전스터 홈"><img class="logo" src="${p}assets/jeonster-wordmark.webp" alt="전스터"></a><nav aria-label="주 메뉴"><a href="${p}index.html#projects">프로젝트</a><a href="${p}index.html#story">개발 과정</a><a href="${p}index.html#team">팀 소개</a></nav></div></header>`;
const footer = p => `<footer><div class="wrap foot"><a class="brand" href="${p}index.html#home">Jeonster<span>.</span></a><p>Apple Developer Academy @ POSTECH<br>2026 · Challenge 3</p><a href="#top">맨 위로</a></div></footer>`;
const page = (title,desc,p,body) => `<!doctype html>
<html lang="ko" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#fff9ee"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><link rel="icon" href="${p}assets/favicon.png"><link rel="stylesheet" href="${p}style.css"></head><body>${nav(p)}<main id="content">${body}</main>${footer(p)}</body></html>`;
const members = [
 ['Donny','모션 데이터 수집','성공·실패 동작을 반복해 모델 학습과 테스트에 사용할 손목 기록을 모았습니다.'],
 ['Rudy','홈 · 설정 화면','사용자가 연습에 진입하는 홈과 설정 화면을 구현하고 동작 데이터 수집에 참여했습니다.'],
 ['River','연습 · 피드백 화면','사용자가 전을 뒤집어 보고 곧바로 피드백을 확인하는 화면을 구현했습니다.'],
 ['Soori','복합 피드백 화면','여러 항목의 피드백을 함께 보여주는 화면을 구현했습니다.'],
 ['Spero','모션 데이터 수집','성공·실패 동작의 데이터를 제공해 서로 다른 사람의 손목 움직임을 비교할 수 있게 했습니다.'],
 ['Tom','Lab · 대회 카운터','Watch 녹화를 Mac에서 편집하는 도구와 현장에서 횟수를 보여주는 대회 카운터를 개발했습니다.']
];
function card(pr) {
 return `<a class="project-card ${pr.slug}" href="projects/${pr.slug}/index.html"><div class="product-art">${img('',pr.cover,pr.alt)}</div><div class="card-copy"><span class="platform">${pr.device}</span><h3>${pr.name}</h3><p>${pr.summary}</p><span class="link-label">프로젝트 보기 ${more}</span></div></a>`;
}
const home = `<div class="hero wrap" id="home"><div class="hero-text"><p class="eyebrow"><i></i>2026 C3 CHALLENGE</p><h1>전을 뒤집는<br><em>손목의 비밀.</em></h1><p class="lead">프라이팬을 쥔 손목에서 무엇을 읽을 수 있을까요?<br class="wide"> Apple Watch로 전 뒤집기를 탐구한 전스터 팀의 기록입니다.</p><div class="actions"><a class="button" href="#projects">프로젝트 둘러보기</a><a class="simple" href="#story">개발기 읽기</a></div></div><figure class="hero-visual">${img('','hero.webp','Apple Watch를 찬 손이 프라이팬으로 부추전을 뒤집는 일러스트',true)}</figure></div>
<div class="project-band" id="projects"><section class="wrap projects"><div class="section-head"><div><p class="eyebrow">PROJECTS</p><h2>세 개의 프로젝트</h2></div><p>연습하는 사람, 데이터를 만드는 사람,<br>대회를 진행하는 사람을 위해 만들었습니다.</p></div><div class="cards">${projects.map(card).join('')}</div></section></div>
<section class="story wrap" id="story"><div class="story-intro"><div><p class="eyebrow">CHALLENGE RESPONSE</p><h2>손목을 읽으면,<br>전을 더 잘 뒤집을 수 있을까?</h2><p>Apple Developer Academy @ POSTECH의 세 번째 챌린지. 우리 팀은 Apple의 기술 중 Core Motion을 골랐습니다.</p><blockquote>뒤집개 없이 전 뒤집기를 연습할 때, Core Motion과 Core ML로 손목 움직임을 인식하고 다음 시도에 도움이 되는 피드백을 주자.</blockquote></div><figure>${img('','flip-practice.webp','워치를 찬 손으로 프라이팬을 들어 연습용 전을 뒤집는 실제 장면')}<figcaption>C3 기록 영상 중 · 전 뒤집기 데이터 수집</figcaption></figure></div>
<div class="journal"><div><p class="eyebrow">FIELD NOTES</p><h2>전스터 개발기</h2></div><div class="chapters">${chapters.map((c,i)=>`<details ${i===0?'open':''}><summary>${c.title}${more}</summary><div><p>${c.body}</p><p>${c.extra}</p>${c.link?`<a class="simple" href="${c.link[1]}">${c.link[0]}</a>`:''}</div></details>`).join('')}</div></div>
${movieURL?`<div class="film"><div><p class="eyebrow">FILM</p><h2>영상으로 보는 전스터</h2></div><a class="button" href="${esc(movieURL)}">C3 기록 영상 보기</a></div>`:''}</section>
<section class="team-band" id="team"><div class="wrap"><div class="section-head"><div><p class="eyebrow">THE TEAM</p><h2>전스터를 만든 사람들</h2></div><p>Apple Developer Academy @ POSTECH<br>Challenge 3 · Team A7</p></div><ul class="team">${members.map(([n,role,credit])=>`<li><details><summary>${img('','team-'+n.toLowerCase()+'.webp','')}<strong>${n}</strong><small>${role}</small></summary><p>${credit}</p></details></li>`).join('')}</ul></div></section>`;
const galleries = {
 jeonster:[['jeonster-start.webp','연습 시작'],['jeonster-baseline.webp','기준 자세 측정'],['jeonster-feedback.webp','손목 스냅 피드백']],
 'jeonster-lab':[['lab-editor.webp','Mac 편집기 · 예제 데이터'],['lab-segments.webp','스냅 구간 편집 · 예제 데이터']],
 'jeonster-counter':[['counter-dashboard.webp','진행자용 컨트롤러'],['counter-scoreboard.webp','관객용 전광판'],['counter-winner.webp','라운드 승리 화면']]
};
function detail(pr){
 const p='../../', next = projects.find(v=>v.slug===pr.next);
 const privacyLink = privacyPolicies[pr.slug]
   ? `<a class="simple" href="privacy/index.html" aria-label="${pr.name} 개인정보처리방침">개인정보처리방침</a>`
   : '';
 return `<div class="wrap detail ${pr.slug}"><a class="back" href="${p}index.html#projects">모든 프로젝트</a><div class="detail-hero"><div><p class="eyebrow">${pr.device}</p><h1>${pr.name}</h1><h2>${pr.kind}</h2><p class="lead">${pr.intro}</p>${privacyLink}${pr.external?`<a class="button" href="${pr.external[1]}">${pr.external[0]}</a>`:''}</div><figure class="product-art">${img(p,pr.cover,pr.alt,true)}</figure></div><section class="detail-body"><div><p class="eyebrow">HOW IT WORKS</p><h2>사용 과정</h2></div><div class="steps">${pr.sections.map(([title,copy])=>`<div><h3>${title}</h3><p>${copy}</p></div>`).join('')}</div></section><section class="gallery"><p class="eyebrow">SCREENS</p><h2>${pr.slug==='jeonster'?'연습 화면 디자인':'실제 앱 화면'}</h2><div class="gallery-grid">${galleries[pr.slug].map(([file,caption])=>`<figure>${img(p,file,caption)}<figcaption>${caption}</figcaption></figure>`).join('')}</div></section><a class="next" href="../${pr.next}/index.html"><span>${pr.nextText}</span><strong>${next.name}</strong></a></div>`;
}
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
await cp(join(root,'assets'),join(out,'assets'),{recursive:true});
await writeFile(join(out,'style.css'),await readFile(join(root,'src/style.css')));
await writeFile(join(out,'index.html'),page('전스터 · C3 챌린지','Apple Watch로 전을 뒤집고, 데이터를 모으고, 대회를 연 여섯 사람의 C3 프로젝트.','./',home));
for(const pr of projects){
 const dir=join(out,'projects',pr.slug);
 await mkdir(dir,{recursive:true});
 await writeFile(join(dir,'index.html'),page(pr.name+' · 전스터',pr.summary,'../../',detail(pr)));
}

for (const [slug, policy] of Object.entries(privacyPolicies)) {
  const directory = join(out, 'projects', slug, 'privacy');
  await mkdir(directory, { recursive: true });
  const html = page(`${policy.name} 개인정보처리방침`, policy.summary, '../../../', renderPrivacyPolicy(slug));
  await writeFile(join(directory, 'index.html'), html);
}
