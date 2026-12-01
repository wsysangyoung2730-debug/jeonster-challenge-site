import { mkdir, readFile, writeFile, cp, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { privacyPolicies, renderPrivacyArticle } from '../src/privacy.mjs';
import * as korean from '../src/content.mjs';
import * as english from '../src/content.en.mjs';
import { siteCopy } from '../src/site-copy.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist');
const origin = 'https://jeonster-challenge-site.web.app/';
const locales = { ko: korean, en: english };
const languageNames = { ko: '한국어', en: 'English' };
const stylesheet = (await Promise.all(['style.css', 'privacy.css'].map(file =>
  readFile(join(root, 'src', file), 'utf8')))).join('\n');
const styleVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 12);
const videos = [
  { key: 'motion', id: 'lEPwbftickw', poster: 'video-core-motion.webp', duration: '5:51' },
  { key: 'development', id: 'H574GnRuimI', poster: 'video-development.webp', duration: '4:22' }
];

const galleryFiles = {
  jeonster: ['jeonster-start.webp', 'jeonster-baseline.webp', 'jeonster-feedback.webp'],
  'jeonster-lab': ['lab-editor.webp', 'lab-segments.webp'],
  'jeonster-counter': ['counter-dashboard.webp', 'counter-scoreboard.webp', 'counter-winner.webp']
};

function localizedRoute(lang, route) {
  return (lang === 'en' ? '/en/' : '/') + route;
}

function context(lang, route) {
  return {
    lang, route, path: localizedRoute(lang, route), copy: siteCopy[lang],
    ...locales[lang], localeRoot: localizedRoute(lang, '')
  };
}

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function image(file, alt, eager = false) {
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img src="/assets/${file}" alt="${escapeAttribute(alt)}" decoding="async" ${loading}>`;
}

const more = '<span class="cross" aria-hidden="true">+</span>';

function nav(ctx) {
  const { copy, lang, route, localeRoot } = ctx;
  const languageLinks = Object.entries(languageNames).map(([code, name]) => `
    <a lang="${code}" hreflang="${code}" data-language-link
       href="${localizedRoute(code, route)}"${lang === code ? ' aria-current="true"' : ''}>${name}</a>`).join('');
  return `
    <a class="skip" href="#content">${copy.skip}</a>
    <header><div class="wrap nav">
      <a class="brand" href="${localeRoot}" aria-label="${copy.home}">
        <img class="logo" src="/assets/jeonster-wordmark.webp" alt="">
      </a>
      <nav aria-label="${copy.menu}">
        <a href="${localeRoot}#projects">${copy.projects}</a>
        <a href="${localeRoot}#story">${copy.story}</a>
        <a href="${localeRoot}#team">${copy.team}</a>
        <a href="${localeRoot}#videos">${copy.videos.heading}</a>
      </nav>
      <div class="languages" role="group" aria-label="${copy.language}">${languageLinks}</div>
    </div></header>`;
}

function footer(ctx) {
  return `<footer><div class="wrap foot">
    <a class="brand" href="${ctx.localeRoot}" aria-label="${ctx.copy.home}">Jeonster<span>.</span></a>
    <div class="foot-policies">${Object.entries(privacyPolicies).map(([slug, policy]) =>
      `<a href="${ctx.localeRoot}projects/${slug}/privacy/">${policy.name} ${ctx.copy.policy}</a>`
    ).join('')}</div>
    <a href="#top">${ctx.copy.top}</a>
  </div></footer>`;
}

function page(ctx, title, summary, body) {
  const { lang, route } = ctx;
  const alternate = Object.keys(locales).map(code => {
    const url = new URL(localizedRoute(code, route), origin);
    return `<link rel="alternate" hreflang="${code}" href="${url}">`;
  }).join('\n');
  return `<!doctype html>
<html lang="${lang}" id="top"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title><meta name="description" content="${escapeAttribute(summary)}">
  <meta name="theme-color" content="#fff9ee"><meta property="og:type" content="website">
  <meta property="og:title" content="${escapeAttribute(title)}">
  <meta property="og:description" content="${escapeAttribute(summary)}">
  ${alternate}
  <link rel="canonical" href="${new URL(ctx.path, origin)}">
  <link rel="icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=${styleVersion}">
</head><body>
  ${nav(ctx)}<main id="content">${body}</main>${footer(ctx)}
  <script>
    function updateLanguageLinks() {
      for (const link of document.querySelectorAll('[data-language-link]')) link.hash = location.hash;
    }
    updateLanguageLinks();
    addEventListener('hashchange', updateLanguageLinks);
    addEventListener('pageshow', updateLanguageLinks);
  </script>
</body></html>`;
}

function projectCard(ctx, pr) {
  const url = `${ctx.localeRoot}projects/${pr.slug}/`;
  return `<article class="project-card ${pr.slug}">
    <div class="product-art">${image(pr.cover, pr.alt)}</div>
    <div class="card-copy"><span class="platform">${pr.device}</span><h3>${pr.name}</h3>
      <p>${pr.summary}</p><div class="card-actions">
        <a class="card-primary" href="${url}" aria-label="${pr.name} · ${ctx.copy.view}">${ctx.copy.view} ${more}</a>
        ${privacyPolicies[pr.slug] ? `<a class="card-policy" href="${url}#privacy" aria-label="${pr.name} ${ctx.copy.policy}">${ctx.copy.policy}</a>` : ''}
      </div>
    </div></article>`;
}

function videoSection(ctx) {
  const copy = ctx.copy.videos;
  const cards = videos.map(({ key, id, poster, duration }) => {
    const [title, caption] = copy.films[key];
    return `<article class="video-card"><div class="video-frame">
      <a class="video-poster" href="https://www.youtube.com/watch?v=${id}" data-video-id="${id}"
         aria-label="${escapeAttribute(copy.play(title))}" aria-haspopup="dialog" aria-controls="video-dialog">
        ${image(poster, '')}<span class="video-play" aria-hidden="true"></span>
      </a></div>
      <h3>${title}</h3><p>${caption} <span class="video-duration">(${duration})</span></p>
    </article>`;
  }).join('');
  return `<section class="videos wrap" id="videos" aria-labelledby="videos-title">
    <h2 id="videos-title">${copy.heading}</h2><div class="video-grid">${cards}</div>
    <dialog class="video-dialog" id="video-dialog" aria-labelledby="video-dialog-title">
      <div class="video-dialog-bar"><h2 id="video-dialog-title"></h2><form method="dialog">
        <button class="video-close" type="submit" aria-label="${copy.close}" autofocus>×</button>
      </form></div>
      <div class="video-player"></div><a class="video-external" target="_blank" rel="noopener">${copy.external}</a>
    </dialog>
  </section>
  <script defer src="/videos.js"></script>`;
}

function home(ctx) {
  const { copy, chapters, projects } = ctx;
  const chapterList = chapters.map((c, i) => `<details${i === 0 ? ' open' : ''}>
    <summary>${c.title}${more}</summary><div><p>${c.body}</p><p>${c.extra}</p>
      ${c.link ? `<a class="simple" href="${escapeAttribute(c.link[1])}">${c.link[0]}</a>` : ''}
    </div></details>`).join('');
  const team = copy.members.map(([name, role, credit]) => `<li><details>
    <summary>${image('team-' + name.toLowerCase() + '.webp', '')}
      <strong>${name}</strong><small>${role}</small></summary><p>${credit}</p>
    </details></li>`).join('');
  return `<div class="hero wrap" id="home">
    <div class="hero-text"><p class="eyebrow"><i></i>APPLE WATCH · CORE MOTION</p>
      <h1>${copy.heroTitle[0]}<br><em>${copy.heroTitle[1]}</em></h1>
      <p class="lead">${copy.heroIntro.join('<br class="wide"> ')}</p>
      <div class="actions"><a class="button" href="#projects">${copy.explore}</a><a class="simple" href="#story">${copy.read}</a></div>
    </div><figure class="hero-visual">${image('hero.webp', copy.heroAlt, true)}</figure>
  </div>
  <div class="project-band" id="projects"><section class="wrap projects">
    <div class="section-head"><div><p class="eyebrow">PROJECTS</p><h2>${copy.projectHeading}</h2></div>
      <p>${copy.projectIntro.join('<br> ')}</p></div>
    <div class="cards">${projects.map(pr => projectCard(ctx, pr)).join('')}</div>
  </section></div>
  <section class="story wrap" id="story">
    <div class="story-intro"><div><p class="eyebrow">THE QUESTION</p>
      <h2>${copy.question.join('<br>')}</h2><p>${copy.questionIntro}</p><blockquote>${copy.response}</blockquote>
    </div><figure>${image('flip-practice.webp', copy.practiceAlt)}<figcaption>${copy.practiceCaption}</figcaption></figure></div>
    <div class="journal"><div><p class="eyebrow">FIELD NOTES</p><h2>${copy.journal}</h2></div>
      <div class="chapters">${chapterList}</div></div>
  </section>
  <section class="team-band" id="team"><div class="wrap">
    <div class="section-head"><div><p class="eyebrow">THE TEAM</p><h2>${copy.teamHeading}</h2></div></div>
    <ul class="team">${team}</ul></div>
  </section>
  ${videoSection(ctx)}`;
}

function detail(ctx, pr) {
  const { copy, projects } = ctx;
  const next = projects.find(item => item.slug === pr.next);
  const gallery = galleryFiles[pr.slug].map((file, i) => {
    const caption = copy.galleries[pr.slug][i];
    return `<figure>${image(file, caption)}<figcaption>${caption}</figcaption></figure>`;
  }).join('');
  const steps = pr.sections.map(([heading, text]) => `<div><h3>${heading}</h3><p>${text}</p></div>`).join('');
  return `<div class="wrap detail ${pr.slug}">
    <a class="back" href="${ctx.localeRoot}#projects">${copy.allProjects}</a>
    <div class="detail-hero"><div>
      <p class="eyebrow">${pr.device}</p><h1>${pr.name}</h1><h2>${pr.kind}</h2><p class="lead">${pr.intro}</p>
      ${privacyPolicies[pr.slug] ? `<a class="policy-button" href="#privacy" aria-label="${pr.name} ${copy.policy}">${copy.policy}</a>` : ''}
      ${pr.external ? `<a class="button" href="${escapeAttribute(pr.external[1])}">${pr.external[0]}</a>` : ''}
    </div><figure class="product-art">${image(pr.cover, pr.alt, true)}</figure></div>
    <section class="detail-body"><div><p class="eyebrow">HOW IT WORKS</p><h2>${copy.steps}</h2></div><div class="steps">${steps}</div></section>
    <section class="gallery"><p class="eyebrow">SCREENS</p><h2>${pr.slug === 'jeonster' ? copy.practiceScreens : copy.appScreens}</h2>
      <div class="gallery-grid">${gallery}</div></section>
    ${privacyPolicies[pr.slug] ? renderPrivacyArticle(pr.slug, ctx.lang) : ''}
    <a class="next" href="${ctx.localeRoot}projects/${pr.next}/"><span>${pr.nextText}</span><strong>${next.name}</strong></a>
  </div>`;
}

async function savePage(path, html) {
  const destination = join(out, path, 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'assets'), join(out, 'assets'), { recursive: true });
await writeFile(join(out, 'style.css'), stylesheet);
await cp(join(root, 'src/videos.js'), join(out, 'videos.js'));

for (const lang of Object.keys(locales)) {
  const ctx = context(lang, '');
  await savePage(ctx.path, page(ctx, ctx.copy.homeTitle, ctx.copy.description, home(ctx)));
  for (const project of ctx.projects) {
    const detailCtx = context(lang, `projects/${project.slug}/`);
    const title = `${project.name} · ${ctx.copy.name}`;
    await savePage(detailCtx.path, page(detailCtx, title, project.summary, detail(detailCtx, project)));
  }
  for (const [slug, policy] of Object.entries(privacyPolicies)) {
    const policyCtx = context(lang, `projects/${slug}/privacy/`);
    const title = `${policy.name} · ${ctx.copy.policy}`;
    const body = `<div class="wrap policy-landing">
      <a class="back" href="${ctx.localeRoot}projects/${slug}/">${ctx.copy.backToApp(policy.name)}</a>
      ${renderPrivacyArticle(slug, lang, true)}
    </div>`;
    await savePage(policyCtx.path, page(policyCtx, title, policy[lang].summary, body));
  }
}
