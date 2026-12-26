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
const storeIds = { jeonster: '6842743039', 'jeonster-lab': '6800227783', 'jeonster-counter': '6841670969' };
const stylesheet = (await Promise.all(['style.css', 'detail.css', 'privacy.css'].map(file =>
  readFile(join(root, 'src', file), 'utf8')))).join('\n');
const styleVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 12);
const videos = [
  { key: 'motion', id: 'lEPwbftickw', poster: 'video-core-motion.webp', duration: '5:51' },
  { key: 'development', id: 'H574GnRuimI', poster: 'video-development.webp', duration: '4:22' }
];

const galleryFiles = {
  jeonster: ['jeonster-ios-home.webp', 'jeonster-ios-practice.webp', 'jeonster-ios-guide.webp'],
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

function storeButton(ctx, pr) {
  const country = ctx.lang === 'ko' ? 'kr/' : '';
  const url = `https://apps.apple.com/${country}app/id${storeIds[pr.slug]}`;
  return `<a class="store-link" href="${url}" aria-label="${pr.name} · ${ctx.copy.store}">${ctx.copy.store}<span aria-hidden="true">↗</span></a>`;
}

function nav(ctx) {
  const { copy, lang, route, localeRoot } = ctx;
  const languageLinks = Object.entries(languageNames).map(([code, name]) => `
    <a lang="${code}" hreflang="${code}" aria-label="${name}" data-language-link
       href="${localizedRoute(code, route)}"${lang === code ? ' aria-current="true"' : ''}>${code.toUpperCase()}</a>`).join('');
  return `
    <a class="skip" href="#content">${copy.skip}</a>
    <header><div class="wrap nav">
      <a class="brand" href="${localeRoot}" aria-label="${copy.home}">
        <img class="logo" src="/assets/jeonster-wordmark.webp" alt="">
      </a>
      <nav aria-label="${copy.menu}">
        <a href="${localeRoot}#projects">${copy.projects}</a>
        <a href="${localeRoot}#story">${copy.story}</a>
        <a href="${localeRoot}#videos">${copy.videos.heading}</a>
        <a href="${localeRoot}#team">${copy.team}</a>
      </nav>
      <div class="languages" role="group" aria-label="${copy.language}">${languageLinks}</div>
    </div></header>`;
}

function footer(ctx) {
  return `<footer><div class="wrap foot">
    <a class="brand" href="${ctx.localeRoot}" aria-label="${ctx.copy.home}"><img class="logo" src="/assets/jeonster-wordmark.webp" alt=""></a>
    <div class="foot-policies">${Object.entries(privacyPolicies).map(([slug, policy]) =>
      `<a href="${ctx.localeRoot}projects/${slug}/#privacy">${policy.name} ${ctx.copy.policy}</a>`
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
  <meta name="theme-color" content="#29282e"><meta property="og:type" content="website">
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

function preview(ctx, pr, eager = false) {
  const primary = image(pr.cover, pr.alt, eager);
  if (pr.slug === 'jeonster') {
    return `<span class="phone-pair">${primary}${image('jeonster-game.webp', ctx.copy.gameAlt, eager)}</span>`;
  }
  if (pr.slug === 'jeonster-lab') {
    return `<span class="lab-pair">${primary}${image('lab-ios-recording.webp', ctx.copy.labAlt, eager)}</span>`;
  }
  return primary;
}

function projectCard(ctx, pr) {
  const url = `${ctx.localeRoot}projects/${pr.slug}/`;
  return `<article class="project-card ${pr.slug}">
    <a class="card-art" href="${url}" aria-label="${pr.name} · ${ctx.copy.view}">${preview(ctx, pr)}</a>
    <div class="card-copy"><p class="platform">${pr.device}</p>
      <h3><a href="${url}">${pr.name}<span aria-hidden="true">↗</span></a></h3>
      <p class="card-description">${pr.summary}</p>
      <div class="card-actions">${storeButton(ctx, pr)}
        ${privacyPolicies[pr.slug] ? `<a class="card-policy" href="${url}#privacy" aria-label="${pr.name} ${ctx.copy.policy}">${ctx.copy.policy}</a>` : ''}
      </div>
    </div></article>`;
}

function videoSection(ctx) {
  const copy = ctx.copy.videos;
  const cards = videos.map(({ key, id, poster, duration }) => {
    const [title, caption] = copy.films[key];
    return `<article class="video-card">
      <a class="video-poster" href="https://www.youtube.com/watch?v=${id}" data-video-id="${id}"
         aria-label="${escapeAttribute(copy.play(title))}" aria-haspopup="dialog" aria-controls="video-dialog">
        ${image(poster, '')}<span class="video-play" aria-hidden="true"></span><span class="video-duration">${duration}</span>
      </a><h3>${title}</h3><p>${caption}</p>
    </article>`;
  }).join('');
  return `<section class="videos" id="videos" aria-labelledby="videos-title"><div class="wrap">
    <h2 id="videos-title">${copy.heading}</h2><div class="video-grid">${cards}</div>
    <dialog class="video-dialog" id="video-dialog" aria-labelledby="video-dialog-title">
      <div class="video-dialog-bar"><h2 id="video-dialog-title"></h2><form method="dialog">
        <button class="video-close" type="submit" aria-label="${copy.close}" autofocus>×</button>
      </form></div>
      <div class="video-player"></div><a class="video-external" target="_blank" rel="noopener">${copy.external}</a>
    </dialog></div></section><script defer src="/videos.js"></script>`;
}

function home(ctx) {
  const { copy, chapters, projects } = ctx;
  const chapterList = chapters.map((c, i) => `<details${i === 0 ? ' open' : ''}>
    <summary>${c.title}${more}</summary><div><p>${c.body}</p><p>${c.extra}</p>
      ${c.link ? `<a class="simple" href="${escapeAttribute(c.link[1])}">${c.link[0]} <span aria-hidden="true">↗</span></a>` : ''}
    </div></details>`).join('');
  const team = copy.members.map(([name, role, credit]) => `<li><details>
    <summary>${image('team-' + name.toLowerCase() + '.webp', '')}
      <span><strong>${name}</strong><small>${role}</small></span>${more}</summary><p>${credit}</p>
    </details></li>`).join('');
  return `<section class="hero" id="home" aria-labelledby="hero-title"><div class="wrap hero-grid">
    <div class="hero-copy"><p class="hero-kicker">Apple Watch <span aria-hidden="true">×</span> Core Motion</p>
      <h1 id="hero-title">${copy.heroTitle[0]}<br><em>${copy.heroTitle[1]}</em></h1>
      <p class="hero-lead">${copy.heroIntro.join('<br>')}</p>
      <div class="hero-actions"><a class="button" href="#projects">${copy.explore} <span aria-hidden="true">↓</span></a>
      <a class="hero-read" href="#story">${copy.read}<span aria-hidden="true">↗</span></a></div>
    </div>
    <div class="flip-stage">
      <figure class="flip-photo">${image('jeon-flip.webp', copy.heroAlt, true)}</figure>
      <div class="flip-flight" aria-hidden="true"><img src="/assets/flip-sprite.webp" alt=""></div>
      <button type="button" class="flip-replay" hidden><span aria-hidden="true">↻</span>${copy.replay}</button>
    </div></div></section>
  <script>
    (() => {
      const stage = document.querySelector('.flip-stage');
      const replay = stage.querySelector('button');
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      function flip() {
        if (motion.matches) return;
        stage.classList.remove('flipping');
        void stage.offsetWidth;
        stage.classList.add('flipping');
      }
      function updateMotion() {
        replay.hidden = motion.matches;
        if (motion.matches) stage.classList.remove('flipping');
      }
      updateMotion();
      flip();
      replay.addEventListener('click', flip);
      motion.addEventListener('change', updateMotion);
    })();
  </script>
  <section class="projects wrap section" id="projects" aria-labelledby="projects-title">
    <div class="section-head"><h2 id="projects-title">${copy.projectHeading}</h2><p>${copy.projectIntro.join('<br>')}</p></div>
    <div class="cards">${projects.map(pr => projectCard(ctx, pr)).join('')}</div>
  </section>
  <section class="story" id="story"><div class="wrap">
    <div class="story-intro"><div><p class="eyebrow">${copy.story}</p>
      <h2>${copy.question.join('<br>')}</h2><p>${copy.questionIntro}</p>
      <blockquote>${copy.response}</blockquote>
    </div><figure>${image('flip-practice.webp', copy.practiceAlt)}<figcaption>${copy.practiceCaption}</figcaption></figure></div>
    <div class="journal"><h2>${copy.journal}</h2><div class="chapters">${chapterList}</div></div>
  </div></section>
  ${videoSection(ctx)}
  <section class="team-section wrap section" id="team"><h2>${copy.teamHeading}</h2><ul class="team">${team}</ul></section>`;
}

function detail(ctx, pr) {
  const { copy, projects } = ctx;
  const next = projects.find(item => item.slug === pr.next);
  const gallery = galleryFiles[pr.slug].map((file, i) => {
    const caption = copy.galleries[pr.slug][i];
    const enlarge = ctx.lang === 'ko' ? `${caption} 크게 보기` : `View full-size image: ${caption}`;
    return `<figure class="screen-study">
      <a href="/assets/${file}" class="screen-sheet" aria-label="${escapeAttribute(enlarge)}">
        ${image(file, caption)}
      </a>
      <figcaption>${caption}</figcaption>
    </figure>`;
  }).join('');
  const steps = pr.sections.map(([heading, text]) =>
    `<li><h3>${heading}</h3><p>${text}</p></li>`).join('');
  return `<div class="case-page ${pr.slug} wrap">
    <div class="case-meta">
      <a href="${ctx.localeRoot}#projects"><span aria-hidden="true">←</span> ${copy.allProjects}</a>
      <span>${pr.device}</span>
    </div>
    <h1 class="case-title">${pr.name}</h1>
    <div class="case-hero">
      <div class="case-intro">
        <h2>${pr.kind}</h2><p>${pr.intro}</p>
        <div class="case-actions">
          ${storeButton(ctx, pr)}
          ${privacyPolicies[pr.slug] ? `<a class="case-secondary" href="#privacy" aria-label="${pr.name} ${copy.policy}">${copy.policy} <span aria-hidden="true">↓</span></a>` : ''}
          ${pr.external ? `<a class="case-secondary" href="${escapeAttribute(pr.external[1])}">${pr.external[0]} <span aria-hidden="true">↗</span></a>` : ''}
        </div>
      </div>
      <figure class="case-cover">${preview(ctx, pr, true)}</figure>
    </div>
    <section class="case-workflow" aria-labelledby="workflow-title">
      <h2 id="workflow-title">${copy.steps}</h2><ol class="case-steps">${steps}</ol>
    </section>
    <section class="case-screens" aria-labelledby="screens-title">
      <h2 id="screens-title">${pr.slug === 'jeonster' ? copy.practiceScreens : copy.appScreens}</h2>
      <div class="case-gallery">${gallery}</div>
    </section>
    ${privacyPolicies[pr.slug] ? renderPrivacyArticle(pr.slug, ctx.lang) : ''}
    <a class="case-next" href="${ctx.localeRoot}projects/${pr.next}/">
      <span>${pr.nextText}</span><strong>${next.name}</strong><i aria-hidden="true">→</i>
    </a>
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
}
