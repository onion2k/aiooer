// The parts every page shares: the skip link, the header with its two
// panels (the course's parts, and reading settings), the page contents list,
// the previous and next links and the footer. Keeping them in one place is
// what makes navigation identical on every page (WCAG 3.2.3 and 3.2.4); a
// page that drew its own header would drift.

import { esc } from './inline.mjs';
import { ICONS } from './icons.mjs';
import { SETTINGS } from './logic.mjs';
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

// The list of parts, a group for each module. A part still to come is shown
// as words, never as a link, so nothing here leads to a page that is not there.
function partsPanel(modules, current) {
  const item = (p) => {
    const here = current === p;
    if (!p.written)
      return `<li class="parts-item is-coming"><span class="parts-link"><span class="parts-num label">Part ${p.n}</span><span class="parts-title is-plain">${esc(p.shortTitle)}</span></span><span class="parts-time label">Coming</span></li>`;
    return `<li class="parts-item${here ? ' is-current' : ''}"><a class="parts-link" href="page:${p.out}"${here ? ' aria-current="page"' : ''}><span class="parts-num label">Part ${p.n}</span><span class="parts-title">${esc(p.shortTitle)}</span></a><span class="parts-time label">${esc(p.time)}${here ? '<span class="parts-here"> · You are here</span>' : ''}</span></li>`;
  };
  const groups = modules
    .map(
      (m) =>
        `<div class="parts-group" style="--hue: var(--hue-${m.hue})"><p class="parts-group-title label" id="parts-group-${m.slug}">${esc(m.name)}</p><ol class="parts-list grid-12" role="list" aria-labelledby="parts-group-${m.slug}">${m.parts.map(item).join('')}</ol></div>`,
    )
    .join('');
  return `<nav class="panel parts-panel" id="parts-panel" aria-label="Parts of the guide" hidden="{{parts.hidden}}" onKeyDown="{{parts.onKeyDown}}"><div class="shell panel-inner"><p class="parts-intro"><a class="parts-home" href="page:Main">${ICONS.book}<span>Introduction</span></a></p>${groups}<div class="panel-actions"><button type="button" class="btn-line" onClick="{{parts.close}}">${ICONS.close}<span>Close the list of parts</span></button></div></div></nav>`;
}

// The course's name comes from the introduction's heading, so renaming the
// course is a change to the markdown alone.
// `here` says which page the header is on, so that exactly one thing in it
// is marked as the page the reader is on. It used to be inferred from whether
// a part was given, which marked the wordmark as current on a module's page
// as well as on the introduction.
export function header(modules, current, course, here = null) {
  const homeCurrent = here === 'home' ? ' aria-current="page"' : '';
  const modelsCurrent = here === 'models' ? ' aria-current="page"' : '';
  const learningCurrent = here === 'learning' ? ' aria-current="page"' : '';
  return `<a class="skip-link" href="#main">Skip to main content</a><header class="site-header"><div class="shell header-bar grid-12"><a class="wordmark" href="page:Main"${homeCurrent}>${esc(course)}</a><div class="header-actions"><a class="header-btn workflows-link" href="page:Working10#try-a-guided-workflow">${ICONS.workflows}<span>Skills + Workflows</span></a><a class="header-btn" href="page:Learning"${learningCurrent}>${ICONS.learning}<span>Learning</span></a><a class="header-btn" href="page:Models"${modelsCurrent}>${ICONS.models}<span>Models</span></a><button type="button" class="header-btn" aria-expanded="{{parts.expanded}}" aria-controls="parts-panel" onClick="{{parts.toggle}}">${ICONS.parts}<span>Parts</span></button><button type="button" class="header-btn" aria-expanded="{{settingsPanel.expanded}}" aria-controls="settings-panel" onClick="{{settingsPanel.toggle}}">${ICONS.settings}<span>Reading settings</span></button></div></div>${partsPanel(modules, current)}${settingsPanel()}</header>`;
}

// The contents list. Each item carries the spy's state for its section
// (past, current or next) as a class, and the current one says so to a
// screen reader with aria-current. Each heading also carries a copy of
// itself for the stylesheet, which keeps room for it in bold.
export function toc(sections, part) {
  const items = sections
    .map((s, i) => {
      const num =
        s.number !== null
          ? `<span class="toc-num" aria-hidden="true">${String(s.number).padStart(2, '0')}</span>`
          : '<span class="toc-num" aria-hidden="true"></span>';
      const label = s.number !== null ? `<span class="sr-only">Section ${s.number}: </span>` : '';
      return `<li class="is-{{spy.s${i}.state}}"><a href="#${s.id}" aria-current="{{spy.s${i}.current}}">${num}<span class="toc-text" data-bold="${esc(s.heading)}"><span>${label}${esc(s.heading)}</span></span></a></li>`;
    })
    .join('');
  // The contents are sticky, so once the title has scrolled away this is the
  // only thing on screen that says where the reader is. It names the module
  // and the part rather than "On this page", which said nothing a reader did
  // not already know. "Contents" is kept for a screen reader, which hears the
  // heading as the list's name and would otherwise be told a part's title
  // twice over, once for the page and once for its contents.
  const where = `<span class="toc-where label">${esc(part.module)} · Part&#160;${part.n}</span><span class="toc-page">${esc(
    part.shortTitle,
  )}</span><span class="sr-only">: contents</span>`;
  return `<nav class="toc" aria-labelledby="toc-title"><h2 class="toc-title" id="toc-title"><span class="toc-static">${where}</span><button type="button" class="toc-toggle" aria-expanded="{{toc.expanded}}" aria-controls="toc-list" onClick="{{toc.toggle}}"><span>${where}</span>${ICONS.chevron}</button></h2><ol class="toc-list" id="toc-list" role="list" hidden="{{toc.hidden}}">${items}</ol></nav>`;
}

// Where a part sits: the course, its module, the part. The module's link
// goes to its place on the home page, which is where a module is described.
export function crumbs(part) {
  const sep = '<span class="crumb-sep" aria-hidden="true">/</span>';
  return `<nav class="crumbs label" aria-label="Breadcrumb"><ol role="list"><li><a href="page:Main">Introduction</a>${sep}</li><li><a href="page:mod-${part.moduleSlug}">${esc(part.module)}</a>${sep}</li><li><a href="page:${part.out}" aria-current="page">Part ${part.n}: ${esc(part.shortTitle)}</a></li></ol></nav>`;
}

// A page that is not a part: the introduction, then the page itself. The
// two directories use this, since they sit beside the modules rather than in
// one.
export function pageCrumbs(name, key) {
  const sep = '<span class="crumb-sep" aria-hidden="true">/</span>';
  return `<nav class="crumbs label" aria-label="Breadcrumb"><ol role="list"><li><a href="page:Main">Introduction</a>${sep}</li><li><a href="page:${key}" aria-current="page">${esc(name)}</a></li></ol></nav>`;
}

// A module's own breadcrumb: the introduction, then the module itself.
export function moduleCrumbs(m) {
  const sep = '<span class="crumb-sep" aria-hidden="true">/</span>';
  return `<nav class="crumbs label" aria-label="Breadcrumb"><ol role="list"><li><a href="page:Main">Introduction</a>${sep}</li><li><a href="page:mod-${m.slug}" aria-current="page">${esc(m.name)}</a></li></ol></nav>`;
}

// The way back and on from a module's page: the modules either side of it, so
// a reader can walk the course a module at a time as well as a part at a time.
export function modulePager(m, modules) {
  const i = modules.findIndex((x) => x.name === m.name);
  const before = modules[i - 1];
  const after = modules[i + 1];
  const prev = before
    ? { href: `page:mod-${before.slug}`, label: before.name, hue: before.hue }
    : { href: 'page:Main', label: 'Introduction' };
  const next = after
    ? { href: `page:mod-${after.slug}`, label: after.name, hue: after.hue }
    : { href: 'page:Main', label: 'Back to the introduction', dir: 'End of the guide' };
  return pagerLinks(prev, next);
}

// The way back and the way on run through every written part in course
// order, across modules. A step into another module names it, since "Part 1"
// alone would read as this module's.
export function pager(part, parts) {
  const written = parts.filter((p) => p.written);
  const i = written.findIndex((p) => p.out === part.out);
  const name = (p) => `${p.module === part.module ? '' : p.module + ', '}Part ${p.n}: ${p.shortTitle}`;
  const before = written[i - 1];
  const after = written[i + 1];
  const prev = before
    ? { href: `page:${before.out}`, label: name(before), hue: before.hue }
    : { href: 'page:Main', label: 'Introduction' };
  const next = after
    ? { href: `page:${after.out}`, label: name(after), hue: after.hue }
    : { href: 'page:Main', label: 'Back to the introduction', dir: 'End of the guide' };
  return pagerLinks(prev, next);
}

function pagerLinks(prev, next) {
  return `<nav class="pager" aria-label="Previous and next"><a class="pager-link is-prev" href="${prev.href}" style="--hue: ${prev.hue ? `var(--hue-${prev.hue})` : 'var(--ink)'}"><span class="pager-dir label">${ICONS.arrowLeft}<span>Previous</span></span><span class="pager-title">${esc(prev.label)}</span></a><a class="pager-link is-next" href="${next.href}" style="--hue: ${next.hue ? `var(--hue-${next.hue})` : 'var(--ink)'}"><span class="pager-dir label"><span>${next.dir || 'Next'}</span>${ICONS.arrowRight}</span><span class="pager-title">${esc(next.label)}</span></a></nav>`;
}

// Every written page, a group for each module that has one. The strip of
// marks above it comes from here rather than from each page, so every page
// gets one and none of them can forget.
export function footer(modules, currencyNote, course) {
  const groups = modules
    .filter((m) => m.parts.some((p) => p.written))
    .map(
      (m) =>
        `<div class="footer-group" style="--hue: var(--hue-${m.hue})"><p class="footer-group-title label" id="footer-group-${m.slug}">${esc(m.name)}</p><ul class="footer-links" role="list" aria-labelledby="footer-group-${m.slug}">${m.parts
          .filter((p) => p.written)
          .map((p) => `<li><a href="page:${p.out}">Part ${p.n}: ${esc(p.shortTitle)}</a></li>`)
          .join('')}</ul></div>`,
    )
    .join('');
  return `<div class="shell decor-strip-wrap">${decorStrip()}</div><footer class="site-footer"><div class="shell grid-12"><p class="footer-title">${esc(course)}</p><nav class="footer-nav" aria-label="All pages"><ul class="footer-links footer-home" role="list"><li><a href="page:Main">Introduction</a></li><li><a href="page:Learning">Learning</a></li><li><a href="page:Models">Models</a></li><li><a href="page:Changelog">Changelog</a></li></ul>${groups}</nav><p class="footer-note">${currencyNote}</p></div></footer>`;
}
