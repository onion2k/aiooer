import { directory as skillDirectory, selection, review } from './external-workflows.mjs';
import { coast, sketch } from './journey.mjs';
import { slugify } from './content.mjs';
// Assembles whole pages: the home page from the introduction, and a
// page for each part, each with the shared stylesheet and the values its
// markup starts at. The build fills the holes and writes the file.

import { renderInline, plainText, esc, smartPlain, longDate, longMonth } from './inline.mjs';
import { askGuide, reference, site } from './editions.mjs';
import { skillByline, sizeGuide, chatHelp, installIntro, installCheck } from './skills.mjs';
import {
  readingRoutes,
  guideCards,
  guideFeature,
  moduleCards,
  homeIntro,
  paths,
  skillIntro,
  skillHelp,
} from './navigation.mjs';
import { renderAssignment, renderBlocks, sectionHeading } from './render.mjs';
import { header, lessonNav, toc, crumbs, moduleCrumbs, pageCrumbs, pager, modulePager, footer } from './chrome.mjs';
import { stylesheet, FONT_LINK } from './styles.mjs';
import { startingVals } from './logic.mjs';
import { ICONS } from './icons.mjs';
import { directory } from './directory.mjs';
import { modelId } from './models.mjs';
import { decorRails, decorTag } from './decor.mjs';

// A section of the introduction, by its heading. The home page is built out
// of these, so a heading the author renames has to say so plainly rather than
// failing later on an undefined.
function section(intro, name) {
  const found = intro.sections[name];
  if (!found)
    throw new Error(
      `The introduction has no section called "${name}"; it has ${Object.keys(intro.sections)
        .map((k) => `"${k}"`)
        .join(', ')}`,
    );
  return found;
}

// A page's own title, as a sentence: the heading gives it in title case and
// the page title wants it plain.
function sentenceCase(text) {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function minutes(time) {
  return time.replace(/\bmin\b/, 'minutes');
}

function sentences(text) {
  return text.match(/[^.]+\.(\s|$)/g).map((s) => s.trim());
}

export function currencyNote(intro) {
  const text = section(intro, 'A note on currency').blocks.find((b) => b.type === 'paragraph').text;
  const all = sentences(text);
  const keep = all.filter((s) => /^The guide was written/.test(s) || /^All prices are illustrative/.test(s));
  if (keep.length !== 2) throw new Error('The currency note has changed; update the footer sentences');
  return esc(keep.join(' '));
}

// ---------------------------------------------------------------- part pages

function tools(kind, slug) {
  const root = ['lesson', 'routes', 'workflow'].includes(kind) ? '../../' : kind === 'home' ? './' : '../';
  const module = slug
    ? `<a href="${kind === 'lesson' ? '../' : ''}module.md" download="${slug}.md">Download module</a>`
    : '';
  return `<details class="exports"><summary>Copy or download</summary>
    <div class="export-actions">
      <button type="button" class="btn-line" data-copy="page" hidden>Copy as Markdown</button>
      <button type="button" class="btn-line" data-copy="citation" hidden>Copy citation</button>
      <a href="index.md">View Markdown</a>${kind === 'lesson' ? '<a href="sections.md">Markdown by section</a>' : ''}${module}
      <a href="${root}llms-full.txt" download="ai-field-guide.md">Download entire guide</a>
    </div><span role="status"></span>
  </details>`;
}

function partHero(part, routes) {
  const meta = part;
  const title = part.subtitle
    ? `${esc(part.title)}<span class="sr-only">: </span><span class="title-sub">${esc(part.subtitle)}</span>`
    : esc(part.title);
  const review = part.review;
  const reviewed = review?.factual ? longDate(review.factual) : 'not yet recorded';
  return `<div class="hero" style="--hue: var(--hue-${part.hue})">${crumbs(part)}${progress(routes, part.out)}<p class="eyebrow label">${esc(part.module)} · Lesson ${part.n} of ${part.of}</p><h1 class="title">${title}</h1><p class="lesson-summary">${esc(part.summary)}</p>
  <p class="outcome-text"><strong>After this lesson:</strong> ${esc(smartPlain(meta.outcome))}.</p>
  <ul class="hero-meta label" role="list"><li>${ICONS.clock}<span>About ${esc(minutes(meta.time))}</span></li><li>${ICONS.calendar}<span>Written ${longDate(part.date)}${part.author ? ` by ${esc(part.author)}` : ''}</span></li><li><span>Last reviewed: ${esc(reviewed)}</span></li>${review?.editorial ? `<li><span>Editorial edit: ${longDate(review.editorial)}</span></li>` : ''}</ul>
  <div class="reading-actions"><button hidden class="btn-line skim" type="button" title="Show one takeaway for each numbered section">Quick read</button></div></div>`;
}

function stepHref(target, id) {
  const [key, section] = target.split('#');
  return 'page:' + key + '?route=' + id + (section ? '#' + section : '');
}

// Only the route the reader followed is shown. All destinations come from the guide.
function progress(routes, target) {
  return routes
    .map(({ name, id, links, activities }) => {
      const current = links.findIndex((step) => step.target === target);
      if (current < 0) return '';
      const next = links[current + 1];
      return `<div hidden class="route-progress" data-route="${id}"><a href="page:Routes#${id}-step-${current + 1}">Back to ${esc(name)}</a> · Step ${current + 1} of ${links.length}
 ${next ? `<a href="page:Routes#${id}-step-${current + 2}">Next · ${esc(activities[current + 1].title)} ${ICONS.arrowRight}</a>` : '<a href="page:Routes">Choose another route</a>'}</div>`;
    })
    .join('');
}

function sectionSketch(heading) {
  if (/check|test|verif|evaluat|review/i.test(heading)) return 'check';
  if (/chat|conversation|language|talk|ask|mean/i.test(heading)) return 'walk';
  if (/goal|plan|agent|decid|choos|journey/i.test(heading)) return 'team';
  if (/imag|video|world|media|scene|picture/i.test(heading)) return 'telescope';
  if (/writ|brief|design|prompt/i.test(heading)) return 'pencil';
  if (/find|measure|evidence|search|read/i.test(heading)) return 'lens';
  return 'book';
}

function partArticle(part, parts, routes) {
  // Leave Reset beside the last checklist item, before any reference material.
  const lastTask = part.sections.findLast((s) =>
    s.blocks.some((b) => b.type === 'list' && b.items.some((i) => i.task)),
  );
  const reset = '<form id="task-list"><button type="reset" class="btn-line">Reset checklist</button></form>';
  return part.sections
    .map(
      (s) =>
        `<section class="sec sec-${s.kind}">${s.number === 1 ? sketch(sectionSketch(s.heading)) : ''}${sectionHeading(s)}${s.preview ? `<p class="takeaway">${esc(s.preview)}</p>` : ''}${progress(routes, part.out + '#' + s.id)}${renderBlocks(
          s.blocks,
          {
            parts,
            sectionKind: s.kind,
            headingId: s.id,
          },
        )}${s === lastTask ? reset : ''}<div class="section-actions quick-links"><a href="#toc-title">Contents<span class="sr-only"> for ${esc(part.shortTitle)}</span></a><a href="sections/${s.id}.md">Section Markdown<span class="sr-only"> — ${esc(s.heading)}</span></a><div class="copy-section" hidden><button type="button" class="btn-line" data-copy="section">Copy section<span class="sr-only"> — ${esc(s.heading)}</span></button> <span role="status"></span></div></div></section>`,
    )
    .join('');
}

export function partMain(part, parts, modules, workflows, routes) {
  const own = parts.filter((p) => p.module === part.module);
  const links = workflows.filter((w) => w.key === part.out);
  if (!links.length) {
    const companion = {
      Working1: 'agree-the-brief',
      Working2: 'agree-the-brief',
      Working3: 'set-agent-goals',
      Working5: 'prove-the-check',
      Working6: 'run-agent-loop',
      Working7: 'prove-the-check',
      Working8: 'prepare-cloud-run',
      Working9: 'resume-the-work',
      Practical3: 'set-agent-goals',
      Practical4: 'compare-agent-runs',
      Practical5: 'run-agent-loop',
      Practical9: 'prove-the-check',
      Media1: 'direct-image-generation',
      Media6: 'direct-image-generation',
      Media7: 'direct-image-generation',
      Local4: 'run-agent-loop',
      Org2: 'coordinate-repos',
    }[part.out];
    const match = workflows.find((w) => w.skill === companion);
    if (match) links.push(match);
  }
  const related = `<div class="related"><p class="label">Try a workflow</p>${links.length ? links.map((w) => `<a href="page:${w.page}">${esc(w.title)}</a>`).join('') : '<a href="page:Skills">Skills + Workflows</a>'}</div>`;
  return `<main id="main" tabindex="-1"><div class="shell layout grid-12">
    ${partHero(part, routes)}
    <aside class="lesson-rail" aria-label="Lesson tools">${toc(part.sections, related)}</aside>
    <div class="article" style="--hue: var(--hue-${part.hue})">${partArticle(part, own, routes)}${tools('lesson', part.moduleSlug)}${pager(part, parts)}</div>${lessonNav(modules, part)}</div></main>`;
}

// ------------------------------------------------------------------ home page

const SPECIMENS = {
  'In plain terms': `<span class="specimen label is-plain" aria-hidden="true"><span class="spec-row">${ICONS.plain}<span>In plain terms</span></span></span>`,
  'Main text': `<span class="specimen is-text" aria-hidden="true">Aa</span>`,
  'Deep dive (optional)': `<span class="specimen label is-deep" aria-hidden="true"><span class="spec-row">${ICONS.deep}<span>Deep dive</span></span></span>`,
  'Say it two ways': `<span class="specimen label" aria-hidden="true"><span class="spec-row">${ICONS.twoWays}<span>Two ways</span></span></span>`,
  'Misconceptions to correct': `<span class="specimen label" aria-hidden="true"><span class="spec-row spec-true">${ICONS.isTrue}<span>True</span></span><span class="spec-row spec-false">${ICONS.misleading}<span>Misleading</span></span><span class="spec-row spec-say">${ICONS.say}<span>What to say</span></span></span>`,
  Glossary: `<span class="specimen label" aria-hidden="true"><span class="spec-row">${ICONS.glossary}<span>Glossary</span></span></span>`,
  Sources: `<span class="specimen label" aria-hidden="true"><span class="spec-row">${ICONS.source}<span>Sources</span></span></span>`,
};

function listItemTokens(item) {
  const t = item.tokens[0];
  return t.tokens || [{ type: 'text', text: t.text }];
}

const paragraphs = (blocks) =>
  blocks
    .filter((b) => b.type === 'paragraph')
    .map((p) => `<p>${renderInline(p.tokens)}</p>`)
    .join('');

const plural = (n, noun) => `${n} ${noun}${n === 1 ? '' : 's'}`;

// Round module totals to the nearest half hour.
function hoursOf(parts) {
  const total = parts.reduce((sum, p) => {
    const m = /^(\d+) min$/.exec(p.time);
    if (!m) throw new Error(`A reading time should read "<number> min", not "${p.time}"`);
    return sum + Number(m[1]);
  }, 0);
  if (total < 60) return plural(total, 'minute');
  return plural(Math.round(total / 30) / 2, 'hour');
}

// One part, as a card. A part still to come is shown without a link, since it
// links nowhere, and says "Coming" where the others give a reading time.
// `level` is the heading it sits under: h4 inside the home page's h3 modules,
// h3 on a module's own page, where the module is the h1.
function card(p, level = 'h4') {
  const num = `<span class="part-num" aria-hidden="true">${String(p.n).padStart(2, '0')}</span>`;
  const outcome = `<p class="part-outcome"><span class="sr-only">After it you can: </span>${esc(smartPlain(p.outcome))}</p>`;
  if (!p.written)
    return `<li class="part-card is-coming">${num}<${level} class="part-title"><span class="sr-only">Lesson ${p.n}: </span>${esc(p.shortTitle)}</${level}>${outcome}<p class="part-time label">Coming</p></li>`;
  return `<li class="part-card">${num}<${level} class="part-title"><a href="page:${p.out}"><span class="sr-only">Lesson ${p.n}: </span>${esc(
    p.shortTitle,
  )}</a></${level}>${outcome}<p class="part-time label">${ICONS.clock}<span>${esc(minutes(p.time))}</span></p></li>`;
}

function moduleMeta(m) {
  const written = m.parts.filter((p) => p.written);
  const coming = m.parts.length - written.length;
  if (!written.length) return `${plural(coming, 'lesson')}, all still to come`;
  return `${m.optional ? 'Optional · ' : ''}${plural(written.length, 'lesson')}${coming ? `, ${coming} more to come` : ''}\u00a0· about ${hoursOf(written)}`;
}

// The course's size, for the hero. It says how many of the modules a reader
// may skip, because the introduction counts only the modules it expects to be
// read and puts the optional ones before them, and a bare total would
// contradict the sentence a few lines below it.
function courseCount(modules) {
  const all = modules.flatMap((m) => m.parts);
  const written = all.filter((p) => p.written).length;
  const coming = all.length - written;
  const optional = modules.filter((m) => m.optional).length;
  return `${plural(modules.length, 'module')}${optional ? `, ${optional} optional` : ''}, ${plural(written, 'lesson')}${coming ? `, ${coming} more to come` : ''}`;
}

function homeMain(intro) {
  const cards = paths
    .map(
      ([key, label, about, picture]) =>
        `<li class="entry">${sketch(picture)}<a href="page:Routes#${slugify(key)}-step-1">${esc(label)} ${ICONS.arrowRight}</a><p>${esc(about)}</p></li>`,
    )
    .join('');
  return `<main id="main" tabindex="-1"><div class="shell home-hero grid-12">
  <div class="welcome"><h1 class="home-title">${esc(intro.courseTitle)}</h1>
  <p class="home-lede">${homeIntro}</p><a class="btn-primary start" href="#suggested-routes">Choose a starting point ${ICONS.arrowRight}</a>
  <div class="quick-links"><a href="#${askGuide.id}">Ask your AI assistant</a></div></div>${coast()}</div>
  <section class="home-section choices"><div class="shell grid-12"><h2 class="home-h2" id="suggested-routes">What would you like to do?</h2><ul class="entry-grid grid-12" role="list">${cards}</ul>
  <div class="quick-links"><a href="page:Skills">Skills + Workflows ${ICONS.arrowRight}</a></div></div></section>
  <section class="home-section guide-feature" aria-labelledby="explore-the-guide"><div class="shell grid-12">
    ${sketch('book')}<div class="guide-intro">
    <p class="label">${intro.modules.length} modules · ${intro.modules.flatMap((m) => m.parts).filter((p) => p.written).length} lessons</p>
    <h2 class="home-h2" id="explore-the-guide">${guideFeature.title}</h2>
    <p>${esc(guideFeature.text)}</p>
    <div class="quick-links"><a class="btn-primary" href="page:Guide">Browse the guide ${ICONS.arrowRight}</a><a href="page:Routes">Reading routes ${ICONS.arrowRight}</a></div>
    </div></div></section>
  <section class="home-section"><div class="shell split grid-12">
    <h2 class="home-h2" id="${askGuide.id}">${esc(askGuide.title)}</h2>
    <div class="split-body"><p>${esc(askGuide.intro)}</p>
    ${renderAssignment(askGuide.prompt, false, 'Copy prompt')}
    <details class="more"><summary>Using the guide offline</summary><p>${esc(askGuide.offline)}</p>
    <div class="quick-links"><a href="llms.txt">Open the guide index</a><a href="llms-full.txt" download="ai-field-guide.md">Download the full guide ${ICONS.arrowDown}</a></div></details>
    <details class="more"><summary>Use the reference skill with an agent</summary>
    <p>${esc(askGuide.skillHelp)}</p>${skillSummary(reference)}
    <div class="quick-links">${installButton(askGuide.skill)}<a href="page:skill-${askGuide.skill}" download="SKILL.md">Download the reference skill ${ICONS.arrowDown}</a><a href="page:Skills#model-sizes">Model sizes explained</a><a href="page:skill-${askGuide.skill}">Read SKILL.md</a></div>
    <p>${esc(askGuide.install)}</p></details>${tools('home')}</div>
  </div></section></main>`;
}

function collection(intro, key, title, description, content) {
  const course = intro.courseTitle;
  const main = `<main id="main" tabindex="-1"><div class="shell directory-layout grid-12"><div class="hero directory-hero">${pageCrumbs(title, key)}${key === 'Routes' ? sketch('walk') : key === 'Skills' ? '<img class="sketch workshop" src="art/workshop.webp" alt="" width="720" height="480">' : decorTag()}<h1 class="title">${esc(title)}</h1><p class="lesson-summary">${esc(description)}</p>${tools(key === 'Routes' ? 'routes' : 'directory')}</div></div>${content}</main>`;
  return pageFile({
    title: `${title} · ${course}`,
    description,
    body: `${header(course, key === 'Routes' ? 'lesson' : key)}${main}${footer(intro.modules, currencyNote(intro), course)}`,
    page: { deepKeys: [] },
  });
}

function activity({ name, id, activities, links }, i, path) {
  const a = activities[i],
    next = activities[i + 1],
    step = i + 1;
  const sequence = {
    'new-to-ai': ['apple', 'basket', 'check'],
    'designer-marketer-or-producer-making-media': ['paint', 'frame', 'picture'],
    'engineer-building-a-media-pipeline': ['paint', 'frame', 'pencil'],
    'engineer-building-an-ai-feature': ['shelf', 'source', 'check'],
    'working-with-agents': ['pencil', 'check', 'repair'],
    'product-or-delivery-lead': ['lens', 'team', 'telescope'],
    'non-technical-leader': ['team', 'lens', 'pencil'],
    'engineering-manager-or-technical-lead': ['check', 'team', 'pencil'],
    engineer: ['lens', 'test', 'repair'],
    'how-models-work': ['lens', 'book', 'pencil'],
    'one-hour-only': ['pencil', 'lens', 'test'],
    'cloud-agents': ['telescope', 'lens', 'repair'],
    'anyone-working-with-an-ai-assistant': ['team', 'check', 'pencil'],
  }[id] ?? ['walk', 'book', 'check'];
  const picture = sketch(sequence[i]);
  return `<article class="activity shell" tabindex="-1" id="${id}-step-${step}">
 <div class="activity-head"><a href="#${id}">${ICONS.arrowLeft} ${esc(name)}</a><span class="label">Step ${step} of 3</span></div>
 <div class="progress-line" aria-hidden="true">${activities.map((_, n) => `<span class="${n <= i ? 'done' : ''}"></span>`).join('')}</div>
 ${picture}<h2 class="title">${esc(a.title)}</h2><p>${esc(a.idea)}</p>
 <div class="practice"><h3>Try it</h3>${a.instruction ? `<p>${esc(a.instruction)}</p><blockquote>${esc(a.try)}</blockquote><div hidden class="prompt-copy"><button type="button" class="btn-line" data-copy="prompt">Copy prompt</button> <span role="status"></span></div>` : `<p>${esc(a.try)}</p>`}<details class="more"><summary>See an example</summary><p>${esc(a.example)}</p></details></div>
 <div class="step-actions">${i ? `<a href="#${id}-step-${i}">${ICONS.arrowLeft} Previous</a>` : ''}
 ${next ? `<a class="btn-primary" href="#${id}-step-${step + 1}">Next · ${esc(next.title)} ${ICONS.arrowRight}</a>` : `<a class="btn-primary" href="page:Guide?reading=${path.id}">Read the guide · ${esc(path.title)} ${ICONS.arrowRight}</a>`}</div>
 <details class="more further"><summary>Go deeper</summary><div class="quick-links"><a href="${stepHref(links[i].target, id)}">${esc(links[i].label)}</a><a href="page:Skills">Skills + Workflows</a></div></details>
 </article>`;
}
function pairedRoutes(intro) {
  const starts = readingRoutes(intro);
  if (starts.length !== intro.paths.length) throw Error('Each Quick start needs a reading route');
  return intro.paths.map((path) => {
    const start = starts.find((s) => s.id === path.quickStart);
    if (!start) throw Error('Missing Quick start for ' + path.id);
    return { ...path, start };
  });
}

function routeInstallButton(path) {
  if (!path.workflows.some((w) => w.skill)) return '';
  return `<button type="button" hidden class="btn-line" data-install="" data-collection="${path.id}" aria-haspopup="dialog">Install suggested skills<span class="sr-only"> for ${esc(path.title)}</span></button>`;
}

function pathCards(paths) {
  const groups = [...new Set(paths.map((p) => p.group))];
  const cards = paths.map((p) => {
    const { start } = p;
    return `<li class="path-card" id="${start.id}">
      <h3 class="module-title" id="path-${p.id}">${sketch(p.picture)}<a href="page:Guide?reading=${p.id}">${esc(p.title)}</a></h3>
      <p>${esc(p.about)}</p><p class="label">Selected reading: ${p.lessons.length} lessons · About ${p.minutes} min</p><p class="label">Three activities · Suggested practice time: 15–30 min</p>
      <div class="quick-links"><a href="page:Guide?reading=${p.id}">Read the selected lessons<span class="sr-only"> for ${esc(p.title)}</span> ${ICONS.arrowRight}</a><a href="#${start.id}-step-1">Try three activities<span class="sr-only"> for ${esc(p.title)}</span> ${ICONS.arrowRight}</a><a href="${p.id}.md">Markdown<span class="sr-only"> for ${esc(p.title)}</span></a></div>
      ${routeInstallButton(p)}
      </li>`;
  });
  return `<section class="home-section path-choices" id="suggested-routes"><div class="shell">
    <noscript><p>Open a route in Markdown for its reading list. The Guide shows every lesson when JavaScript is off.</p></noscript>
    <nav class="quick-links" aria-label="Route groups">${groups.map((g) => `<a href="#${slugify(g)}">${esc(g)}</a>`).join('')}</nav>
    ${groups.map((g) => `<h2 class="home-h2" id="${slugify(g)}">${esc(g)}</h2><ul class="routes grid-12" role="list">${cards.filter((_, i) => paths[i].group === g).join('')}</ul>`).join('')}
  </div></section>`;
}

function pathGuide(p) {
  const { start } = p;
  const stages = [...new Set(p.lessons.map((l) => l.stage))];
  return `<template id="guide-${p.id}"><div class="shell path-guide">
 <div class="path-intro">${sketch(p.picture)}<div><p class="label">Reading route · ${p.lessons.length} lessons · About ${p.minutes} minutes</p><h1 class="title">${esc(p.title)}</h1>
 <p>${esc(p.about)}</p><div class="quick-links"><a class="btn-primary path-resume" href="page:${p.lessons[0].key}">Start reading ${ICONS.arrowRight}</a>${routeInstallButton(p)}<a href="routes/${p.id}.md">Route in Markdown</a><a href="page:Routes#${p.quickStart}-step-1">Try three activities</a></div></div></div>
 <p class="path-status" role="status"></p>
 <details class="more"><summary>Preview the three Quick start activities</summary><ol class="steps">${start.activities.map((a, i) => `<li><a href="page:Routes#${start.id}-step-${i + 1}">${esc(a.title)}</a></li>`).join('')}</ol></details>
 ${stages
   .map((stage, i) => {
     const lessons = p.lessons.filter((l) => l.stage === stage);
     return `<section class="path-stage"><div><p class="label">Stage ${i + 1} · ${lessons.reduce((n, l) => n + l.minutes, 0)} min</p><h2 class="module-title">${esc(stage)}</h2></div>
 <ol start="${p.lessons.indexOf(lessons[0]) + 1}">${lessons.map((l) => `<li><a href="page:${l.key}">${esc(l.title)}</a><span>${l.include.length} sections · ${l.minutes} min</span></li>`).join('')}</ol></section>`;
   })
   .join('')}
 <p>Times cover the selected reading. Allow extra time for optional sections and exercises.</p>
 <div class="quick-links"><a href="page:Skills">Recommended skills and workflows ${ICONS.arrowRight}</a><a href="page:Guide?reading=all">Browse the complete guide</a></div></div></template>`;
}

export function routesFile(intro) {
  const routes = pairedRoutes(intro);
  const activities = routes.flatMap((p) => p.start.activities.map((_, i) => activity(p.start, i, p))).join('');
  return collection(
    intro,
    'Routes',
    'Reading routes',
    'Choose your goal, then read the selected lessons or try three activities. Reading times cover selected sections; allow extra time to practise.',
    `${pathCards(routes)}${activities}`,
  );
}

export function guideFile(intro) {
  const S = intro.sections;
  const layoutBlocks = S['How each lesson is laid out'].blocks;
  const legendList = layoutBlocks.find((b) => b.type === 'list');
  const legend = legendList.items
    .map((item) => {
      const toks = listItemTokens(item);
      const label = plainText(toks[0].tokens);
      const specimen = SPECIMENS[label];
      if (!specimen) throw new Error('No specimen for ' + label);
      return `<li>${specimen}<p>${renderInline(toks)}</p></li>`;
    })
    .join('');

  const ideasList = S['Four ideas that run through everything'].blocks.find((b) => b.type === 'list');
  const ideas = ideasList.items
    .map((item, i) => {
      const toks = listItemTokens(item);
      const [lead, ...rest] = toks;
      return `<li class="idea"><span class="idea-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><p><strong class="idea-lead">${renderInline(lead.tokens)}</strong>${renderInline(rest)}</p></li>`;
    })
    .join('');

  const index = guideCards(intro.modules)
    .map(
      ({ m, picture, about, anchor }) =>
        `<section class="area-card module" id="module-${m.slug}" style="--hue:var(--hue-${m.hue})">
    <h2 class="area-title module-title" id="${anchor}">${sketch(picture)}<a href="page:mod-${m.slug}">${esc(m.name)}</a></h2>
    <p>${esc(about)}</p><p class="label">${esc(moduleMeta(m))}</p>
    <details class="lesson-links"><summary>Lessons<span class="sr-only"> in ${esc(m.name)}</span></summary><ol class="guide-lessons">${m.parts.map((p) => `<li${p.written ? '' : ' class="is-coming"'}>${p.written ? `<a href="page:${p.out}">${esc(p.shortTitle)}</a>` : `${esc(p.shortTitle)} (coming)`}</li>`).join('')}</ol></details></section>`,
    )
    .join('');
  return collection(
    intro,
    'Guide',
    'Guide',
    `Choose a reading route for your role or task, or explore the lessons by subject. Each lesson opens with a short overview.`,
    `
  ${pairedRoutes(intro).map(pathGuide).join('')}<nav class="shell quick-links jump" aria-label="Guide areas" id="the-modules"><a class="btn-primary" href="page:Routes#new-to-ai-step-1">Try your first conversation ${ICONS.arrowRight}</a><a href="page:Routes">Reading routes</a><a href="page:Working10">Delegation checklist</a></nav><div class="shell area-grid grid-12">${index}</div>
  <details class="guide-notes more"><summary class="shell">About the guide and how to read it</summary><section class="home-section"><div class="shell grid-12 split"><h2 class="home-h2" id="what-this-course-is-for">About the guide</h2><div class="split-body">${paragraphs(S['What this guide is for'].blocks)}</div></div></section>
<section class="home-section"><div class="shell grid-12"><h2 class="home-h2" id="four-ideas">Four ideas that run through everything</h2><ol class="ideas grid-12" role="list">${ideas}</ol></div></section>
<section class="home-section"><div class="shell grid-12"><h2 class="home-h2" id="how-each-part-is-laid-out">How each lesson is laid out</h2><ul class="legend grid-12" role="list">${legend}</ul><div class="section-outro">${paragraphs(
      layoutBlocks,
    )}</div></div></section>
<section class="home-section"><div class="shell grid-12 split"><h2 class="home-h2" id="a-note-on-currency">A note on currency</h2><div class="split-body currency">${paragraphs(S['A note on currency'].blocks)}</div></div></section></details>`,
  );
}

function modelSizeGuide() {
  const rows = sizeGuide.examples
    .map(
      ({ tier, model, text }) =>
        `<li><strong>${tier}</strong> · <a href="page:Models#${modelId(model)}">${esc(model)}</a><p>${esc(text)}</p></li>`,
    )
    .join('');
  return `<details class="size-guide"><summary>${sizeGuide.title}</summary>
    <div id="model-sizes"><p>${sizeGuide.intro}</p><ul role="list">${rows}</ul>
    <p>${sizeGuide.meaning}</p><p>${sizeGuide.test}</p>
    <div class="quick-links"><a href="page:Org2#standardising-skills-and-workflows-across-teams">Try the release notes example</a></div></div></details>`;
}

function skillSummary(g) {
  return `<p class="skill-summary">${esc(g.metadata.category)} skill · v${esc(g.metadata.version)} · ${esc(g.size)} model</p>`;
}

function skillFacts(g) {
  return `<div class="skill-facts">
 <p class="label">${esc(skillByline(g))}</p>
 <p><strong>Recommended model size</strong> — ${esc(g.size)}. ${esc(g.reason)}</p>
 <p><strong>Requirements</strong> — ${esc(g.metadata.requirements)}</p>
 <p><strong>What to supply</strong> — ${esc(g.inputs)}</p>
 <p><strong>What to expect</strong> — ${esc(g.result)}</p>
 <div class="quick-links"><a href="${esc(g.metadata.source)}/tree/main/skills/${g.name}">Skill source on GitHub ${ICONS.external}</a></div></div>`;
}

function externalCard(w) {
  return `<div class="workflow" id="${w.id}"><h3><a href="page:${w.page}">${esc(w.title)}</a></h3><p>${esc(w.about)}</p>
 <p class="label">${esc(w.publisher)} · <code class="is-long">${w.skill}</code></p>
 <div class="workflow-actions"><a href="page:${w.page}#brief">Try the brief<span class="sr-only"> for ${esc(w.title)}</span></a><a href="${w.url}">View skill<span class="sr-only"> ${w.skill}</span> ${ICONS.external}</a></div></div>`;
}
function selectionNote() {
  return `<p>${selection}</p><div class="quick-links"><a href="${skillDirectory}">All-time leaderboard ${ICONS.external}</a><a href="${skillDirectory}docs">How installs are counted ${ICONS.external}</a></div>`;
}
function externalSteps(w, step) {
  const sources = `<p>${esc(w.capability)}</p>
 <div class="quick-links"><a href="${w.url}">${esc(w.publisher)} · ${w.skill} ${ICONS.external}</a>
 <a href="${w.source}">Publisher’s repository ${ICONS.external}</a>
 ${w.dependency ? `<a href="${skillDirectory}${w.repo}/${w.dependency}">Required skill · ${w.dependency} ${ICONS.external}</a>` : ''}</div>`;
  return (
    step('About the skill', 'source', sources) +
    step('Before you start', 'prepare', `<p>${esc(w.prepare)}</p><p>${review}</p>`) +
    step('Try the brief', 'brief', renderAssignment(w.assignment, true)) +
    step('Check the result', 'check', `<p>${esc(w.check)}</p>`) +
    step(
      'How we chose it',
      'selection',
      selectionNote() + `<div class="quick-links"><a href="page:Skills#${w.id}">All workflows</a></div>`,
    )
  );
}

const workflowArt = {
  External: 'telescope',
  'Self-improvement': 'lens',
  Everyday: 'pencil',
  Agentic: 'team',
  Development: 'check',
  Creative: 'paint',
};

const interactiveExamples = [
  ['Part3', 'window', 'Fill a context window'],
  ['Practical6', 'chart', 'Read a chart with a missing scale'],
  ['Org1', 'review-queue', 'Balance a review queue'],
  ['Advanced4', 'versions', 'Test a two-repository release'],
  ['Local1', 'memory', 'Fit a model into memory'],
  ['Other1', 'quantisation', 'See what quantisation loses'],
];
function installButton(name = '') {
  return `<button type="button" hidden class="btn-line" data-install="${name}" aria-haspopup="dialog">${name ? 'Install skill' : 'Install multiple skills'}</button>`;
}

export function skillsFile(groups, intro) {
  const examples = `<details class="skill-examples"><summary>Try ${interactiveExamples.length} interactive examples</summary><ul role="list">${interactiveExamples.map(([page, id, title]) => `<li><a href="page:${page}#try-${id}">${title}</a></li>`).join('')}</ul></details>`;
  const filters = `<form class="workflow-search" hidden><label for="workflow-query">Find a skill or workflow</label><input id="workflow-query" type="search" placeholder="Try image, goals or tests"><div class="quick-links">${['All', ...groups.map((g) => g.name)].map((name) => `<button class="btn-line" type="button" aria-pressed="${name === 'All'}">${name}</button>`).join('')}</div><span role="status"></span></form>`;
  const referenceCard = `<div class="workflow" id="${askGuide.skill}">
    <h3><a href="page:Main#${askGuide.id}">${esc(askGuide.skillTitle)}</a></h3>${skillSummary(reference)}
    <p>${esc(askGuide.skillHelp)}</p>
    <div class="workflow-actions"><a href="page:skill-${askGuide.skill}">Read SKILL.md</a>${installButton(askGuide.skill)}<a href="page:skill-${askGuide.skill}" download="SKILL.md">Get skill<span class="sr-only"> ${askGuide.skill}</span></a></div>
    <details class="skill-setup"><summary>How to use this skill</summary>${skillFacts(reference)}<p>${esc(askGuide.install)}</p><div class="quick-links"><a href="page:Main#${askGuide.id}">Try the example prompt</a><a href="../${esc(reference.metadata.lesson.slice(site.length))}">How skills work</a></div></details></div>`;
  const sections = groups
    .map(
      ({ name, items }) =>
        `<section class="home-section workflow-section" id="${slugify(name)}" data-category="${name}"><div class="shell grid-12"><h2 class="home-h2">${sketch(workflowArt[name])}${name} workflows</h2>${name === 'External' ? '<div class="external-note">' + selectionNote() + '</div>' : ''}<div class="workflows">${items.map((w) => (w.external ? externalCard(w) : `<div class="workflow" id="${w.id}"><h3><a href="page:${w.page}">${esc(w.title)}</a></h3><p>${esc(w.about)}</p>${skillSummary(w.guide)}<div class="workflow-actions"><a href="page:${w.key}#${w.id}">Read lesson<span class="sr-only"> for ${esc(w.title)}</span></a>${installButton(w.skill)}<a href="page:skill-${w.skill}" download="SKILL.md">Get skill<span class="sr-only"> ${w.skill}</span></a></div>${renderAssignment(w.guide.template)}</div>`)).join('')}${name === 'Everyday' ? referenceCard : ''}</div></div></section>`,
    )
    .join('');
  return collection(
    intro,
    'Skills',
    'Skills + Workflows',
    skillIntro,
    `<div class="shell skill-tools">${installButton()}${filters}${examples}<details><summary>How to use a skill</summary><p>${skillHelp}</p><a href="page:Practical4">How skills work</a></details>${modelSizeGuide()}</div>${sections}`,
  );
}

function skillPanel(w) {
  const g = w.guide;
  const tools = g.tools
    .map(
      (tool) => `<li><strong>${tool.label}</strong>
    <p><code class="is-long">${tool.path}</code></p>
    <p>Start your request with <code class="is-long">${tool.invoke}</code>.</p>
    <a href="${tool.docs}">${tool.label} skill guide ${ICONS.external}</a></li>`,
    )
    .join('');
  return `<div class="skill-panel">
    <h3>${esc(g.title)}</h3><p>${esc(g.description)}</p>
    ${skillFacts(g)}
    ${modelSizeGuide()}
    <details><summary>Read the skill instructions</summary><div class="skill-text">${esc(g.instructions)}</div></details>
    <h3>Use in chat</h3><p>${chatHelp}</p>
    <div class="skill-copy"><button type="button" class="btn-line" data-copy="skill" hidden>Copy skill instructions</button> <span role="status"></span></div>
    <h3>Install in a project</h3><p>${installIntro}</p>
    ${
      g.manual
        ? `<p>${g.invocation}</p>
    <p><a href="page:policy-${w.skill}" download="openai.yaml">Download openai.yaml ${ICONS.arrowDown}</a> and save it as <code class="is-long">${g.policyPath}</code>.</p>`
        : ''
    }
    <div class="quick-links">${installButton(w.skill)}<a href="page:skill-${w.skill}" download="SKILL.md">Download SKILL.md ${ICONS.arrowDown}</a></div>
    <ul class="skill-paths" role="list">${tools}</ul>
    <h3>Check the installation</h3><p>${installCheck}</p>
    ${g.related.length ? `<h3>Other workflows using this skill</h3><div class="quick-links">${g.related.map((r) => `<a href="page:${r.page}">${esc(r.title)}</a>`).join('')}</div>` : ''}
    ${g.metadata.lesson !== site + w.url ? `<div class="quick-links"><a href="page:${g.lesson}">How the skill works</a></div>` : ''}
    <div class="quick-links"><a href="page:${w.key}#${w.id}">Read the lesson</a><a href="page:Skills#${w.id}">All workflows</a></div></div>`;
}

export function workflowFile(w, intro) {
  const course = intro.courseTitle;
  const step = (title, id, content) =>
    `<section class="home-section workflow-step"><div class="shell grid-12 split"><h2 class="home-h2" id="${id}">${title}</h2><div class="split-body">${content}</div></div></section>`;
  const downloads = Object.keys(w.files)
    .map((name) => `<a href="${name}.txt" download="${name}">Download ${name}</a>`)
    .join('');
  const setup = downloads ? `<div class="quick-links">${downloads}</div>` : '';
  const localSteps = () => `
    ${step('Use your own task', 'brief', `<p>Replace the words in square brackets with your details. You can use this brief in any chat or give it to the installed skill.</p>${renderAssignment(w.guide.template, true)}`)}
    ${step('Check the result', 'check', `<p>${esc(w.guide.verify)}</p>`)}
    ${step('Practise with an example', 'prepare', `<p>${esc(w.prepare)}</p>${setup}${renderBlocks(w.exercise, { headingId: 'prepare' })}<h3>Check your practice run</h3>${renderBlocks(w.check, { headingId: 'practice-check' })}`)}
    ${step('Use the skill', 'repeat', skillPanel(w))}
`;
  const main = `<main id="main" class="workflow-page" tabindex="-1">
    <div class="shell directory-layout grid-12"><div class="hero directory-hero">
    ${pageCrumbs(w.title, w.page, true)}${progress(readingRoutes(intro), w.page)}${sketch(workflowArt[w.category])}
    <p class="label">${w.category} workflow</p><h1 class="title">${esc(w.title)}</h1>
    <p class="lesson-summary">${esc(w.about)}</p>
    <div class="quick-links"><a href="#brief">${w.external ? 'Go to the brief' : 'Use your own task'} ${ICONS.arrowDown}</a>${w.external ? `<a href="${w.url}">View skill on skills.sh ${ICONS.external}</a>` : `${installButton(w.skill)}<a href="#repeat">How to use the skill</a><a href="#prepare">Try an example</a><a href="page:skill-${w.skill}" download="SKILL.md">Download skill</a>`}</div>
    ${tools('workflow')}</div></div>
    ${w.external ? externalSteps(w, step) : localSteps()}
    </main>`;
  return pageFile({
    title: `${w.title} · Skills + Workflows · ${course}`,
    description: withSize(
      w.about,
      w.external
        ? 'Try the brief and review the original skill.'
        : 'Try the brief, check the result and download the skill.',
    ),
    body: `${header(course, 'workflow')}${main}${footer(intro.modules, currencyNote(intro), course)}`,
    page: { deepKeys: [] },
  });
}

export function changelogFile(changelog, intro) {
  const course = intro.courseTitle;
  const entries = changelog
    .map(
      ({ date, changes }) =>
        `<section class="home-section"><div class="shell grid-12 split"><h2 class="home-h2 change-date" id="changes-${date}"><time datetime="${date}">${longDate(date)}</time></h2><div class="split-body">${changes.map((c) => `<p><strong><a href="page:${c.page}">${esc(c.title)}</a>.</strong> ${esc(smartPlain(c.text))}</p>`).join('')}</div></div></section>`,
    )
    .join('');
  const main = `<main id="main" tabindex="-1"><div class="shell directory-layout grid-12"><div class="hero directory-hero">${pageCrumbs('Changelog', 'Changelog')}${sketch('pencil')}<p class="eyebrow label">Reference</p><h1 class="title">Changelog</h1>${tools('directory')}</div></div>${entries}</main>`;
  return pageFile({
    title: `Changelog · ${course}`,
    description: 'New lessons, revised advice and updates to the AI field guide, with links to the pages that changed.',
    body: `${header(course)}${main}${footer(intro.modules, currencyNote(intro), course)}`,
    page: { deepKeys: [] },
  });
}

// ------------------------------------------------------------ the directory

// The directory of models. It is reference rather than reading: a reader
// comes to look something up, so the page opens with what it is and how old
// it is, and then gets out of the way.
export function directoryFile(dir, intro) {
  const course = intro.courseTitle;
  const checked = longDate(dir.checked);
  const main = `<main id="main" tabindex="-1"><div class="shell directory-layout grid-12"><div class="hero directory-hero">${pageCrumbs('Models', 'Models')}${sketch('lens')}<p class="eyebrow label">Reference</p><h1 class="title" id="directory-title">Models</h1><ul class="hero-meta label" role="list"><li>${
    ICONS.models
  }<span>${dir.models.length} models</span></li><li>${ICONS.calendar}<span>Checked ${esc(checked)}</span></li></ul>${tools('directory')}</div><div class="module-lede directory-lede"><p>${esc(smartPlain(dir.about[0]))}</p></div>${directory(
    dir,
  )}</div></main>`;
  const body = `${header(course, 'Models')}${main}${footer(intro.modules, currencyNote(intro), course)}`;
  return pageFile({
    title: `Models · ${course}`,
    description: `A directory of ${dir.models.length} AI models, hosted and open-weight, with what each one does, how big it is and when it appeared.`,
    body,
    page: { deepKeys: [] },
  });
}

// ------------------------------------------------------ the learning directory

// One way out. The whole card is the link, as a part's card is, so it is one
// Tab stop; the words say it opens a new tab, since a reader who is sent away
// without warning loses their place in the guide (3.2.5).
function learnCard(l) {
  const when = l.published ? ` · ${esc(longMonth(l.published))}` : '';
  return `<li class="learn-card" id="resource-${slugify(l.title)}"><h3 class="learn-title"><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(
    smartPlain(l.title),
  )}<span class="sr-only"> (opens in a new tab)</span></a></h3><p class="learn-by">${esc(smartPlain(l.by))}${when}</p><p class="learn-about">${esc(
    smartPlain(l.about),
  )}</p><p class="learn-host label">${ICONS.external}<span>${esc(l.host)}</span></p></li>`;
}

function learnSection(s) {
  const id = `learn-${s.key}`;
  return `<section class="learn-section" aria-labelledby="${id}"><h2 class="learn-h2" id="${id}">${esc(
    s.heading,
  )}</h2><p class="learn-intro">${esc(smartPlain(s.about))}</p><ul class="learn-cards grid-12" role="list">${s.links
    .map(learnCard)
    .join('')}</ul></section>`;
}

// Places to learn more, each somebody else's. It is reference like the model
// directory, so it opens with what it is and how old it is, and then lists.
// There is no searching yet: with a handful of links a search box would be a
// control for nothing, and the list is whole in the HTML either way.
export function learningFile(dir, intro) {
  const course = intro.courseTitle;
  const main = `<main id="main" tabindex="-1"><div class="shell learning-layout grid-12"><div class="hero directory-hero">${pageCrumbs('Resources', 'Learning')}${sketch('shelf')}<p class="eyebrow label">Reference</p><h1 class="title">Resources</h1><ul class="hero-meta label" role="list"><li>${
    ICONS.learning
  }<span>${dir.count} ${dir.count === 1 ? 'link' : 'links'}</span></li><li>${ICONS.calendar}<span>Checked ${esc(
    longDate(dir.checked),
  )}</span></li></ul>${tools('directory')}</div><div class="module-lede directory-lede">${dir.about
    .map((p) => `<p>${esc(smartPlain(p))}</p>`)
    .join('')}</div>${dir.sections.map(learnSection).join('')}</div></main>`;
  const body = `${header(course, 'Learning')}${main}${footer(intro.modules, currencyNote(intro), course)}`;
  return pageFile({
    title: `Resources · ${course}`,
    // The counts rather than the sections' names, which would outgrow the
    // description's ceiling as sections are added.
    description: `Hand-picked places to learn more about AI: ${dir.count} links out in ${dir.sections.length} sections, each somebody else's work.`,
    body,
    page: { deepKeys: [] },
  });
}

// --------------------------------------------------------------- module page

// A module's own page, at the root of its parts' folder. It says what the
// module is for, in the words the introduction already uses for it, and lists
// its parts as the home page does. Trimming a part's address back to its
// module leads here rather than nowhere.
function moduleMain(m, modules) {
  const notes = m.notes
    .filter((b) => b.type === 'paragraph')
    .map((p) => `<p>${renderInline(p.tokens)}</p>`)
    .join('');
  const first = m.parts.find((p) => p.written);
  const start = first
    ? `<div class="cta-row module-cta"><a class="btn-primary" href="page:${first.out}"><span>Start with Lesson ${first.n}: ${esc(
        first.shortTitle,
      )}</span>${ICONS.arrowRight}</a></div>`
    : '';
  return `<main id="main" tabindex="-1"><div class="shell module-layout grid-12"><div class="hero module-hero" style="--hue: var(--hue-${m.hue})">${moduleCrumbs(
    m,
  )}${sketch(moduleCards[m.prefix][0])}<h1 class="title">${esc(m.name)}</h1><ul class="hero-meta label" role="list"><li>${ICONS.book}<span>${esc(
    moduleMeta(m),
  )}</span></li></ul>${tools('module', m.slug)}</div><div class="module-notes module-lede">${notes}</div>${start}<ol class="part-cards grid-12" role="list">${m.parts
    .map((p) => card(p, 'h2'))
    .join('')}</ol>${modulePager(m, modules)}</div></main>`;
}

export function moduleFile(m, intro) {
  const course = intro.courseTitle;
  const body = `${header(course, 'lesson')}${moduleMain(m, intro.modules)}${footer(
    intro.modules,
    currencyNote(intro),
    course,
  )}`;
  const written = m.parts.filter((p) => p.written);
  return pageFile({
    title: `${m.name} · ${course}`,
    description: withSize(
      opening(m.notes),
      `${plural(written.length, 'lesson')}, about ${hoursOf(written)} of reading.`,
    ),
    body,
    page: { deepKeys: [] },
  });
}

// ----------------------------------------------------------------- the page

// A page, in the pieces the build assembles: its title, what belongs in the
// head, the markup with its holes still in it, and the values to fill them
// with. The build fills the holes and rewrites the links, because only it
// knows where a page is served from.
// The opening of a piece of the course's own prose, for a search result. The
// first sentence almost always says what the thing is; where it is too short
// to say anything ("This module is optional."), the one after it is taken as
// well. Nothing is ever cut mid-sentence: a description that trails off reads
// worse than a long one, which a search engine trims itself.
const SHORT = 40;
function opening(blocks) {
  const text = plainText(blocks.find((b) => b.type === 'paragraph')?.tokens ?? []);
  const sentences = (text.match(/[^.]+\.(?=\s|$)/g) || [text]).map((x) => x.trim());
  const taken = sentences[0].length < SHORT ? sentences.slice(0, 2) : sentences.slice(0, 1);
  return smartPlain(taken.join(' '));
}

// A description with the size of the thing on the end, where that still
// leaves it short enough for a search result to show whole.
const LONGEST = 160;
function withSize(prose, size) {
  const both = `${prose} ${size}`;
  return both.length <= LONGEST ? both : prose;
}

function pageFile({ title, description, body, page }) {
  const rootClass =
    'reader theme-{{s.theme}} size-{{s.size}} spacing-{{s.spacing}} measure-{{s.measure}} font-{{s.font}}';
  if (!description) throw new Error(`The page "${title}" has no description`);
  return {
    title: esc(title),
    description: esc(description),
    helmet: `<link rel="stylesheet" href="${FONT_LINK}">\n<style>${stylesheet()}</style>`,
    body: `<div class="${rootClass}"><div class="page">${decorRails()}${body}</div></div>`,
    vals: startingVals(page),
    calculator: page.calculator || null,
  };
}

export function homeFile(intro, parts) {
  const course = intro.courseTitle;
  const body = `${header(course, 'home')}${homeMain(intro)}${footer(intro.modules, currencyNote(intro), course)}`;
  const written = parts.filter((p) => p.written);
  return pageFile({
    title: `${course}: ${sentenceCase(intro.pageTitle)}`,
    description: withSize(
      opening(section(intro, 'What this guide is for').blocks),
      `${courseCount(intro.modules)}, about ${hoursOf(written)} of reading.`,
    ),
    body,
    page: { deepKeys: [] },
  });
}

export function partFile(part, parts, intro, workflows) {
  const course = intro.courseTitle;
  const body = `${header(course, 'lesson')}${partMain(part, parts, intro.modules, workflows, readingRoutes(intro))}${footer(intro.modules, currencyNote(intro), course)}`;
  const deepKeys = [];
  for (const s of part.sections) for (const b of s.blocks) if (b.type === 'deep') deepKeys.push(b.key);
  const spyIds = part.sections.map((s) => s.id);
  return pageFile({
    title: `${part.module}, lesson ${part.n}: ${part.shortTitle} · ${course}`,
    description: withSize(`${smartPlain(part.outcome)}.`, `Lesson ${part.n} of the ${part.module} module.`),
    body,
    page: { deepKeys, spyIds, calculator: part.calculator || null },
  });
}
