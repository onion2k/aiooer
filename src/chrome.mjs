// The parts every page shares: the skip link, the header with navigation
// and reading settings, the page contents list,
// the previous and next links and the footer. Keeping them in one place is
// what makes navigation identical on every page (WCAG 3.2.3 and 3.2.4); a
// page that drew its own header would drift.

import { esc } from './inline.mjs';
import { ICONS } from './icons.mjs';
import { SETTINGS } from './logic.mjs';
import { guideAreas } from './navigation.mjs';
import { decorStrip } from './decor.mjs';

const SETTING_LEGENDS = {
  theme: 'Colours',
  size: 'Text size',
  spacing: 'Line spacing',
  measure: 'Line length',
  font: 'Typeface',
  deep: 'Deep dives',
};

function settingGroup(key) {
  const swatch = key === 'theme' ? '<span class="swatch swatch-{{o.value}}" aria-hidden="true">Aa</span>' : '';
  return `<fieldset class="setting setting-${key}"><legend class="setting-legend label">${SETTING_LEGENDS[key]}</legend><div class="choices"><sc-for list="{{options.${key}}}" as="o"><label class="choice"><input type="radio" name="setting-${key}" value="{{o.value}}" checked="{{o.checked}}" onChange="{{o.pick}}">${swatch}<span class="choice-label">{{o.label}}</span></label></sc-for></div></fieldset>`;
}

function settingsPanel() {
  const groups = Object.keys(SETTINGS).map(settingGroup).join('');
  return `<div class="panel settings-panel" id="settings-panel" role="region" aria-labelledby="settings-title" hidden="{{settingsPanel.hidden}}" onKeyDown="{{settingsPanel.onKeyDown}}"><div class="shell panel-inner"><div class="panel-head"><h2 class="panel-title" id="settings-title">Reading settings</h2><p class="panel-note">Changes apply straight away. <sc-if value="{{remembers}}">This device remembers them for every page of the course.</sc-if></p></div><div class="settings-grid grid-12">${groups}</div><div class="panel-actions"><button type="button" class="btn-line settings-reset" onClick="{{reset}}">${ICONS.reset}<span>Reset to defaults</span></button><button type="button" class="btn-line settings-close" onClick="{{settingsPanel.close}}">${ICONS.close}<span>Close reading settings</span></button></div></div></div>`;
}

const destinations = [
  ['Guide', 'Guide'],
  ['Skills', 'Skills + Workflows'],
  ['Models', 'Models'],
  ['Learning', 'Resources'],
];

export function header(course, here = null) {
  const links = destinations
    .map(
      ([key, label]) =>
        `<a href="page:${key}"${here === key ? ' aria-current="page"' : (here === 'lesson' && key === 'Guide') || (here === 'workflow' && key === 'Skills') ? ' aria-current="true"' : ''}>${label}</a>`,
    )
    .join('');
  return `<a class="skip-link" href="#main">Skip to main content</a>
    <header class="site-header"><div class="shell header-bar grid-12">
    <a class="wordmark" href="page:Main"${here === 'home' ? ' aria-current="page"' : ''}>${esc(course)}</a>
    <button class="header-btn menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false">${ICONS.parts}Menu</button>
    <nav class="header-actions" aria-label="Main" id="main-nav" hidden>${links}</nav>
    <div class="header-tools"><button class="header-btn search-toggle" type="button" hidden aria-label="Search site" title="Search site (Ctrl or ⌘ + K)" aria-haspopup="dialog">${ICONS.search}</button>
    <button class="header-btn settings-toggle" type="button" aria-label="Reading settings" title="Reading settings" aria-expanded="{{settingsPanel.expanded}}" aria-controls="settings-panel">${ICONS.settings}</button></div>
    </div>${settingsPanel()}</header>
    <dialog class="site-search" aria-labelledby="search-title">
    <div class="search-head"><h2 class="panel-title" id="search-title">Search site</h2><button type="button" class="header-btn search-close" aria-label="Close search">${ICONS.close}</button></div>
    <div class="search-fields"><input type="search" aria-label="Search site" placeholder="Try agentic loops or images" maxlength="120" autocomplete="off" autofocus>
    <select aria-label="Result type"><option value="">All results</option><option>Guide</option><option>Workflows</option><option>Models</option><option>Resources</option></select></div>
    <p role="status"></p><div class="search-results"></div>
    </dialog>`;
}

export function lessonNav(modules, current) {
  const groups = guideAreas(modules)
    .map(
      ({ name, modules: group }) =>
        `<p class="label">${name}</p>` +
        group
          .map(
            (m) =>
              `<details class="parts-group" style="--hue: var(--hue-${m.hue})"${m.name === current.module ? ' open' : ''}>
    <summary class="parts-group-title">${esc(m.name)}</summary><ol class="parts-list" role="list">${m.parts
      .map((p) =>
        p.written
          ? `<li class="parts-item"><a href="page:${p.out}"${p.out === current.out ? ' aria-current="page"' : ''}><span>${p.n}.</span> ${esc(p.shortTitle)}</a></li>`
          : `<li class="parts-item is-coming">${esc(p.shortTitle)} (coming)</li>`,
      )
      .join('')}</ol></details>`,
          )
          .join(''),
    )
    .join('');
  return `<nav aria-label="Guide lessons" class="lesson-nav">
    <button type="button" class="toc-toggle" aria-controls="lesson-list" aria-expanded="false">Browse lessons ${ICONS.chevron}</button>
    <div id="lesson-list" hidden><a class="rail-heading" href="page:Guide">Guide ${ICONS.arrowRight}</a><a class="rail-heading" href="page:Routes">Reading routes ${ICONS.arrowRight}</a>${groups}</div></nav>`;
}

// The contents list. Each item carries the spy's state for its section
// (past, current or next) as a class, and the current one says so to a
// screen reader with aria-current. Each heading also carries a copy of
// itself for the stylesheet, which keeps room for it in bold.
export function toc(sections, related) {
  const items = sections
    .map((s, i) => {
      const num =
        s.number !== null
          ? `<span class="toc-num" aria-hidden="true">${String(s.number).padStart(2, '0')}</span>`
          : '<span class="toc-num" aria-hidden="true"></span>';
      const label = s.number !== null ? `<span class="sr-only">Section ${s.number}: </span>` : '';
      const group =
        s.kind === 'numbered' && sections[i - 1]?.kind !== 'numbered'
          ? 'Lesson'
          : sections[i - 1]?.kind === 'numbered' && s.kind !== 'numbered'
            ? 'Reference'
            : '';
      return `<li class="is-{{spy.s${i}.state}}">${group ? `<span class="toc-group label">${group}</span>` : ''}<a href="#${s.id}" aria-current="{{spy.s${i}.current}}">${num}<span class="toc-text" data-bold="${esc(s.heading)}"><span>${label}${esc(s.heading)}</span></span></a></li>`;
    })
    .join('');
  return `<nav class="toc" aria-labelledby="toc-title"><h2 class="toc-title" id="toc-title"><span class="toc-static">On this page</span><button type="button" class="toc-toggle" aria-expanded="{{toc.expanded}}" aria-controls="toc-list">On this page ${ICONS.chevron}</button></h2><div id="toc-list" hidden="{{toc.hidden}}"><div class="section-filter" hidden><label for="find-section">Find a section</label><input id="find-section" type="search" placeholder="Search this lesson"><span role="status"></span></div><ol class="toc-list" role="list">${items}</ol>${related}</div></nav>`;
}

// Where a part sits: the course, its module, the part. The module's link
// goes to its own overview and list of lessons.
export function crumbs(part) {
  const sep = '<span class="crumb-sep" aria-hidden="true">/</span>';
  return `<nav class="crumbs label" aria-label="Breadcrumb"><ol role="list"><li><a href="page:Main">Home</a>${sep}</li><li><a href="page:Guide">Guide</a>${sep}</li><li><a href="page:mod-${part.moduleSlug}">${esc(part.module)}</a>${sep}</li><li><a href="page:${part.out}" aria-current="page">Lesson ${part.n}: ${esc(part.shortTitle)}</a></li></ol></nav>`;
}

// A page that is not a part: the introduction, then the page itself. The
// two directories use this, since they sit beside the modules rather than in
// one.
export function pageCrumbs(name, key, workflow = false) {
  const sep = '<span class="crumb-sep" aria-hidden="true">/</span>';
  return `<nav class="crumbs label" aria-label="Breadcrumb"><ol role="list"><li><a href="page:Main">Home</a>${sep}</li>${workflow ? `<li><a href="page:Skills">Skills + Workflows</a>${sep}</li>` : ''}<li><a href="page:${key}" aria-current="page">${esc(name)}</a></li></ol></nav>`;
}

// A module's own breadcrumb: the introduction, then the module itself.
export function moduleCrumbs(m) {
  const sep = '<span class="crumb-sep" aria-hidden="true">/</span>';
  return `<nav class="crumbs label" aria-label="Breadcrumb"><ol role="list"><li><a href="page:Main">Home</a>${sep}</li><li><a href="page:Guide">Guide</a>${sep}</li><li><a href="page:mod-${m.slug}" aria-current="page">${esc(m.name)}</a></li></ol></nav>`;
}

// The way back and on from a module's page: the modules either side of it, so
// a reader can walk the course a module at a time as well as a part at a time.
export function modulePager(m, modules) {
  const i = modules.findIndex((x) => x.name === m.name);
  const before = modules[i - 1];
  const after = modules[i + 1];
  const prev = before
    ? { href: `page:mod-${before.slug}`, label: before.name, hue: before.hue }
    : { href: 'page:Main', label: 'Home' };
  const next = after
    ? { href: `page:mod-${after.slug}`, label: after.name, hue: after.hue }
    : { href: 'page:Main', label: 'Back to the homepage', dir: 'End of the guide' };
  return pagerLinks(prev, next);
}

// The way back and the way on run through every written part in course
// order, across modules. A step into another module names it, since "Part 1"
// alone would read as this module's.
export function pager(part, parts) {
  const written = parts.filter((p) => p.written);
  const i = written.findIndex((p) => p.out === part.out);
  const name = (p) => `${p.module === part.module ? '' : p.module + ', '}Lesson ${p.n}: ${p.shortTitle}`;
  const before = written[i - 1];
  const after = written[i + 1];
  const prev = before
    ? { href: `page:${before.out}`, label: name(before), hue: before.hue }
    : { href: 'page:Main', label: 'Home' };
  const next = after
    ? { href: `page:${after.out}`, label: name(after), hue: after.hue }
    : { href: 'page:Main', label: 'Back to the homepage', dir: 'End of the guide' };
  return pagerLinks(prev, next);
}

function pagerLinks(prev, next) {
  return `<nav class="pager" aria-label="Previous and next"><a class="pager-link is-prev" href="${prev.href}" style="--hue: ${prev.hue ? `var(--hue-${prev.hue})` : 'var(--ink)'}"><span class="pager-dir label">${ICONS.arrowLeft}<span>Previous</span></span><span class="pager-title">${esc(prev.label)}</span></a><a class="pager-link is-next" href="${next.href}" style="--hue: ${next.hue ? `var(--hue-${next.hue})` : 'var(--ink)'}"><span class="pager-dir label"><span>${next.dir || 'Next'}</span>${ICONS.arrowRight}</span><span class="pager-title">${esc(next.label)}</span></a></nav>`;
}

export function footer(modules, currencyNote, course) {
  const links = [
    ['Main', 'Home'],
    ...destinations,
    ['Routes', 'Reading routes'],
    ['Working10', 'Checklist'],
    ['Changelog', 'Changelog'],
  ];
  return `<div class="shell decor-strip-wrap">${decorStrip()}</div><footer class="site-footer"><div class="shell grid-12"><p class="footer-title">${esc(course)}</p><nav class="footer-nav" aria-label="Footer">
  <ul class="footer-links" role="list">${links.map(([key, label]) => `<li><a href="page:${key}">${label}</a></li>`).join('')}</ul>
  <details class="footer-group"><summary>All modules</summary><ul class="footer-links" role="list">${modules.map((m) => `<li class="footer-group-title" style="--hue:var(--hue-${m.hue})"><a href="page:mod-${m.slug}">${esc(m.name)}</a></li>`).join('')}</ul></details>
  </nav><p class="footer-note">${currencyNote}</p></div></footer>`;
}
