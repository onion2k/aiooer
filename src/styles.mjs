// The site's stylesheet: Brutalist graphic design on a twelve-column grid.
// Every size is in em, so the text size setting and the reader's own browser
// settings scale the whole page, and every layout switch is a container query
// in em, so the grid steps from twelve columns to six and then one as the text
// grows as well as when the window shrinks. Colours come only from tokens.mjs.
//
// The grid: a container with the grid-12 class lays its children out on
// twelve columns. Each child says where it sits with --start and --span, and
// on a narrower page with --start-md and --span-md out of six; on a phone
// every child takes the full width. Every grid of blocks sizes its rows to
// the tallest block, so the blocks in it are always the same height.

import { THEMES, THEME_ORDER, HUE_COUNT } from './tokens.mjs';

export const FONT_LINK =
  'https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Atkinson+Hyperlegible+Mono:wght@400;700&family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,700;0,800;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap';

const VAR_NAMES = {
  bg: '--bg',
  sunk: '--sunk',
  surface: '--surface',
  ink: '--ink',
  ink2: '--ink-2',
  past: '--past',
  rule: '--rule',
  edge: '--edge',
  link: '--link',
  visited: '--visited',
  hover: '--hover',
  onAccent: '--on-accent',
  focus: '--focus',
  focusBg: '--focus-bg',
  focusInk: '--focus-ink',
  plainBg: '--plain-bg',
  plainEdge: '--plain-edge',
  plainInk: '--plain-ink',
  plainLink: '--plain-link',
  plainFocus: '--plain-focus',
  deepBg: '--deep-bg',
  deepEdge: '--deep-edge',
  deepLabel: '--deep-label',
  trueInk: '--true-ink',
  falseInk: '--false-ink',
  sayInk: '--say-ink',
  codeBg: '--code-bg',
  codeInk: '--code-ink',
  codeNote: '--code-note',
  footerBg: '--footer-bg',
  footerInk: '--footer-ink',
  footerLink: '--footer-link',
  select: '--select',
  selectInk: '--select-ink',
  mark: '--mark',
};

function themeBlocks() {
  return THEME_ORDER.map((name) => {
    const t = THEMES[name];
    const vars = Object.entries(VAR_NAMES)
      .map(([k, v]) => `${v}:${t[k]}`)
      .join(';');
    // High contrast sets every hue to its ink, so it stays black, white, cyan
    // and yellow, and the module is named in words wherever a hue would be.
    const hues = Array.from({ length: HUE_COUNT }, (_, i) => `--hue-${i + 1}:${t[`hue${i + 1}`]}`).join(';');
    return `.theme-${name}{${vars};${hues};color-scheme:${name === 'dark' || name === 'contrast' ? 'dark' : 'light'}}`;
  }).join('\n');
}

function swatches() {
  // High contrast shows its yellow, or it would look just like dark.
  return THEME_ORDER.map((name) => {
    const t = THEMES[name];
    return `.swatch-${name}{background:${t.bg};color:${name === 'contrast' ? t.link : t.ink}}`;
  }).join('\n');
}

export function stylesheet() {
  return `
body{margin:0}
${themeBlocks()}
${swatches()}
.reader{
  --base:1.25rem;--scale:1;--face-scale:1;--lh:1.6;--para:1.2em;
  --measure-em:39em;--measure-face:1;--measure:calc(var(--measure-em) * var(--measure-face));--wide:max(46em, var(--measure) + 2.8em);
  --gutter:1.2em;--margin:2.4em;--r:2px;--bw:2px;--bw-heavy:4px;
  --font-body:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',system-ui,-apple-system,'Segoe UI',sans-serif;
  --font-display:'Archivo','Helvetica Neue',Arial,sans-serif;
  --font-mono:'Atkinson Hyperlegible Mono',ui-monospace,'SF Mono',Menlo,Consolas,monospace;
  box-sizing:border-box;min-height:100vh;
  font-family:var(--font-body);font-size:calc(var(--base) * var(--scale) * var(--face-scale));line-height:var(--lh);
  color:var(--ink);background:var(--bg);
  font-kerning:normal;text-rendering:optimizeLegibility;-webkit-text-size-adjust:100%;
  overflow-wrap:break-word;
}
.reader *,.reader *::before,.reader *::after{box-sizing:border-box}
@media (max-width:40em){.reader{--base:1rem}}
/* Standard is 20px on larger screens and 16px on phones. Reading-size
   choices scale either base, while rem keeps the browser font preference. */
.size-smallest{--scale:0.7}.size-smaller{--scale:0.85}.size-large{--scale:1.15}.size-larger{--scale:1.3}.size-largest{--scale:1.5}
.spacing-wide{--lh:1.8}.spacing-widest{--lh:2}
/* Short keeps every line under 80 characters, and offering it is how the
   site meets 1.4.8; Standard is half as wide again and Long twice as wide,
   for readers who want more on a line. Tables and figures widen with Long,
   so they never sit narrower than the text around them. The serif face
   fits about a tenth more characters into the same width, so it gets less. */
.measure-short{--measure-em:26em}.measure-long{--measure-em:52em}
.font-serif{--font-body:'Newsreader','Iowan Old Style','Palatino Linotype',Georgia,serif;--face-scale:1.08;--measure-face:0.9}
.reader ::selection{background:var(--select);color:var(--select-ink)}

/* The page and its grid */
.page{container:page / inline-size}
.shell{width:100%;max-width:80em;margin-inline:auto;padding-inline:var(--margin)}
.grid-12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gutter)}
.grid-12 > *{grid-column:var(--start,auto) / span var(--span,12);min-width:0}
@container page (width < 62em){
  .grid-12{grid-template-columns:repeat(6,minmax(0,1fr))}
  .grid-12 > *{grid-column:var(--start-md,auto) / span var(--span-md,6)}
}
@container page (width < 40em){
  .grid-12{grid-template-columns:minmax(0,1fr)}
  .grid-12 > *{grid-column:1 / -1}
}
@container page (width < 48em){.reader{--margin:1em}}

.sr-only{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;border:0!important}
.icon{width:1.2em;height:1.2em;flex:none;vertical-align:-0.22em}
.label{font-family:var(--font-mono);font-size:0.8em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;line-height:1.35}

/* Links: underlined wherever they sit, so colour is never the only sign of
   a link (1.4.1). In running text a link fills with blue on hover. */
.reader a{color:var(--link);text-decoration-line:underline;text-decoration-thickness:0.09em;text-underline-offset:0.18em}
.reader a:hover{color:var(--hover);text-decoration-thickness:0.16em}
.article a:visited{color:var(--visited)}
.article :is(p,li,dd,td) a:not(.pager-link):hover,.home-section :is(p,li) a:hover{background:var(--link);color:var(--on-accent);text-decoration-color:var(--on-accent)}
.reader a.ext .icon{width:0.85em;height:0.85em;margin-left:0.15em;vertical-align:-0.05em}

/* Focus: a 3px ring clear of the element, at 3:1 or more against every
   surface (2.4.7, 2.4.13), and a yellow highlighter behind links. The
   highlighter's colours are important, down to every span inside the
   link: any rule giving a link or its parts their own colour would
   otherwise paint that colour on the yellow, as the footer's yellow links,
   the pager's labels and the dark theme's contents once did. */
.reader :focus{outline:none}
.reader :focus-visible{outline:3px solid var(--focus);outline-offset:3px}
.reader a:focus-visible{outline-offset:2px;background:var(--focus-bg)!important;color:var(--focus-ink)!important;box-shadow:0 0 0 2px var(--focus-bg);text-decoration-color:currentColor}
.reader a:focus-visible *{color:inherit!important}
.plain :focus-visible{outline-color:var(--plain-focus)}
.site-footer :focus-visible{outline-color:var(--footer-link)}
.reader main:focus-visible,.reader [tabindex="-1"]:focus-visible{outline:none}

.skip-link{position:absolute;left:1em;top:1em;z-index:20;padding:0.75em 1.25em;min-height:44px;background:var(--focus-bg);color:var(--focus-ink)!important;font-weight:800;border:var(--bw) solid var(--focus-ink);transform:translateY(-300%)}
.skip-link:focus,.skip-link:focus-visible{transform:none}

/* Controls */
.btn,.header-btn,.btn-line,.toc-toggle{font:inherit;cursor:pointer}
.header-btn,.btn-line{display:inline-flex;align-items:center;gap:0.5em;min-height:48px;padding:0.45em 1em;border:var(--bw) solid var(--edge);border-radius:var(--r);background:var(--surface);color:var(--ink);font-weight:700;line-height:1.2}
.header-btn:hover,.btn-line:hover,.header-btn[aria-expanded="true"]{background:var(--ink);color:var(--bg)}

/* Header */
.site-header{position:relative;background:var(--bg);border-top:var(--bw-heavy) solid var(--ink);border-bottom:var(--bw) solid var(--ink)}
.header-bar{align-items:center;min-height:4em;padding-block:0.6em;row-gap:0.6em}
.reader .wordmark{--span:3;--span-md:3;justify-self:start;display:inline-flex;align-items:center;min-height:44px;font-family:var(--font-display);font-weight:900;font-size:1.45em;line-height:1;letter-spacing:-0.025em;color:var(--ink);text-decoration:none}
.reader .wordmark:hover{color:var(--ink);text-decoration:underline;text-decoration-thickness:0.08em}
/* Primary destinations stay separate from reading controls. */
.header-actions{--span:7;display:flex;justify-content:flex-end;gap:1.5em;align-items:center;flex-wrap:wrap}
.reader .header-actions a{min-width:44px;display:flex;align-items:center;min-height:48px;color:var(--ink);text-decoration:none;font-weight:700;border-bottom:3px solid transparent}
.reader .header-actions a:is(:hover,[aria-current]){border-color:var(--link);color:var(--link)}
.header-tools{--span:2;justify-self:end;display:flex;gap:0.5em}
.search-toggle[hidden]{display:none}
.search-toggle,.search-close,.settings-toggle{justify-content:center;padding:0.45em;min-width:48px}
.menu-toggle{display:none}
@container page (width < 62em){
  .header-bar{display:flex;flex-wrap:wrap;gap:0.5em}
  .reader .wordmark{flex:1;font-size:1.2em}
  .menu-toggle{display:flex;padding-inline:0.6em}
  .header-actions{order:4;width:100%;gap:0.35em 1.2em;justify-content:flex-start;border-top:var(--bw) solid var(--ink)}
  .header-actions[hidden]{display:none}
}
@container page (width < 40em){
  .header-actions{flex-direction:column;align-items:stretch;gap:0}
  .header-actions a{border-top:1px solid var(--rule)}
  .menu-toggle .icon{display:none}
}
@container page (width < 22em){
  .reader .wordmark{flex-basis:100%}
  .menu-toggle{flex:1;justify-content:center}
}

/* Site search */
html:has(.installer[open]){overflow:hidden}
.reader [data-install][hidden],.installer [hidden]{display:none}
.path-card [data-collection]{margin-top:.6em;align-self:flex-start;max-width:100%;text-align:start}
.reader [data-install]:where(:not([data-collection])),.installer .action{background:var(--link);color:var(--on-accent);border-color:var(--link);font-weight:700}
.reader [data-install]:hover,.installer .action:hover{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.installer{background:var(--bg);color:var(--ink);width:min(38em,96vw);max-width:96vw;max-height:92dvh;margin:auto;border:var(--bw-heavy) solid var(--edge);padding:clamp(.75em,3vw,1.5em);overflow-wrap:anywhere;overscroll-behavior:contain}
.installer::backdrop{background:rgba(0,0,0,.6)}
.installer header,.install-options{display:flex;flex-wrap:wrap;gap:.5em;align-items:center;justify-content:space-between}
.installer h2{font:800 1.6em/1.1 var(--font-display);margin:0;flex:1 1 6em}
.installer .pick{margin-block:1em;border-block:1px solid var(--rule)}
.installer summary,.choices-list label{cursor:pointer;min-height:44px;padding:.6em 0;font-weight:700;color:var(--link)}
.choices-list,.installer .plan,.installer pre{max-height:30dvh;overflow:auto;padding:.35em}
.installer .pick[open]~*,.installer:has(.pick[open]) [role=status]:empty{display:none}
.installer .suggestions{display:block;font-weight:700}
.installer #collection-info{margin:.45em 0 .7em}
.installer .next{margin-block:.65em;background:var(--link);color:var(--on-accent);border-color:var(--link)}
.installer .next:enabled:hover{color:var(--bg);background:var(--ink)}
.choices-list label:has(:checked){font-weight:700;background:var(--sunk)}
.installer .choices-list{max-height:clamp(8em,calc(89dvh - 24.5em),42dvh);margin-top:.5em;border-block:1px solid var(--rule)}
@media(max-width:40em){.installer .choices-list{max-height:clamp(8em,calc(89dvh - 28em),42dvh)}.installer .pick{margin-block:.35em}.installer .next{margin-block:.4em}}
.choices-list h3{font:800 1.05em/1.3 var(--font-display);margin:.65em 0 .2em}
.choices-list label{display:flex;align-items:center;gap:.65em;color:var(--ink);font-weight:400}
.choices-list input{accent-color:var(--link);width:1.2em;height:1.2em;flex-shrink:0}
.install-options label{flex:1 1 12em;min-width:0;font-weight:700}
.installer select,.installer textarea{display:block;min-height:48px;width:100%;font:inherit;border:var(--bw) solid var(--edge);background:var(--surface);color:var(--ink);padding:.45em;margin-block:.2em}
.installer .plan:not(:empty){background:var(--sunk);margin-block:.75em;padding:.75em}
.installer .plan>div+div{border-top:1px solid var(--rule);margin-top:.5em;padding-top:.6em}
.installer .plan span,.installer [role=status]{font-weight:700}
.installer pre,.installer textarea,.installer .plan summary{font: .9em/1.5 var(--font-mono);white-space:pre-wrap;overflow-wrap:anywhere}
.installer .plan summary{text-decoration:underline}
.installer button{max-width:100%;text-align:start}
.installer button:disabled{cursor:default;color:var(--ink);background:var(--sunk);border-color:var(--rule)}
.installer p{margin:.8em 0}
.installer [role=status]:empty{margin:0}
html:has(.site-search[open]){overflow:hidden}
.site-search{background:var(--bg);color:var(--ink);border:var(--bw-heavy) solid var(--ink);width:min(38em,96vw);max-width:96vw;max-height:90dvh;padding:clamp(0.75em,3vw,1.5em);margin:5dvh auto auto;overflow-wrap:anywhere}
.site-search::backdrop{background:rgba(0,0,0,0.6)}
.search-head,.search-fields{display:flex;gap:0.7em;align-items:center;justify-content:space-between;margin-bottom:1em}
.search-fields{flex-wrap:wrap}
.search-fields input,.search-fields select{background:var(--surface);color:var(--ink);border:var(--bw) solid var(--edge);border-radius:0;min-height:48px;padding:0.45em;font:inherit;max-width:100%;min-width:0}
.search-fields input{flex:1 1 15em}
.search-fields input::placeholder{color:var(--ink-2)}
.site-search [role=status]{margin:0}
.search-results{margin-top:0.6em}
.reader .search-results a{display:grid;gap:0.2em;padding:0.8em 0.4em;border-top:var(--bw) solid var(--rule);color:var(--ink);text-decoration:none}
.search-results strong{color:var(--link);text-decoration:underline;text-underline-offset:0.18em}
.search-results a:hover,.workflow:target,.learn-card:target,.model-row:target{background:var(--sunk)}
.search-results .btn-line{margin-top:0.8em}

/* Panels opened from the header */
.panel{background:var(--sunk);border-top:var(--bw) solid var(--ink)}
.panel-inner{padding-block:2em 2.25em}
.panel-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:0.3em 1.25em;margin-bottom:1.4em}
.panel-title{font-family:var(--font-display);font-weight:900;font-size:2.1em;line-height:1;letter-spacing:-0.03em;margin:0}
.panel-note{margin:0;color:var(--ink-2)}
.panel-actions{display:flex;flex-wrap:wrap;gap:0.75em;margin-top:1.6em}
.settings-grid{list-style:none;margin:0;padding:0;row-gap:var(--gutter);grid-auto-rows:1fr}
.setting{--span:4;--span-md:3;margin:0;padding:1em 1.1em 1.2em;border:var(--bw) solid var(--edge);background:var(--surface)}
.setting-legend{float:left;width:100%;padding:0;margin:0 0 0.8em}
.setting-legend + *{clear:both}
.choices{display:flex;flex-wrap:wrap;gap:0.5em}
.choice{display:inline-flex;align-items:center;gap:0.55em;min-height:48px;padding:0.35em 0.9em 0.35em 0.7em;border:var(--bw) solid var(--edge);border-radius:var(--r);background:var(--bg);color:var(--ink);cursor:pointer;line-height:1.25}
.choice:hover{background:var(--sunk)}
.choice:has(input:checked){background:var(--ink);color:var(--bg);font-weight:800}
.choice:has(input:checked) input{accent-color:var(--bg)}
.choice:has(input:focus-visible){outline:3px solid var(--focus);outline-offset:3px}
.choice input{width:1.15em;height:1.15em;margin:0;flex:none;accent-color:var(--ink)}
.choice input:focus-visible{outline:none}
.swatch{display:inline-grid;place-items:center;width:1.9em;height:1.9em;border:1px solid var(--edge);font-family:var(--font-display);font-weight:900;font-size:0.95em;line-height:1}
/* Lesson navigation */
.lesson-nav,.lesson-rail{font-size:0.87em;line-height:1.4}
.rail-heading,.parts-item a,.related a{display:flex;align-items:center;gap:0.55em;min-height:44px;padding:0.4em 0.25em}
.rail-heading{font-weight:800;justify-content:space-between;border-bottom:var(--bw-heavy) solid var(--ink)}
.lesson-nav .label{margin:1.6em 0 0.6em;color:var(--ink-2)}
.parts-group{border-bottom:1px solid var(--rule)}
.parts-group-title,.footer-group summary,.skill-tools summary{cursor:pointer;min-height:44px;padding-block:0.65em;font-weight:700}
.parts-group-title:hover,.skill-tools summary:hover,.footer-group summary:hover{text-decoration:underline}
.parts-list{list-style:none;padding:0;margin:0 0 0.5em}
.parts-item{margin:0}
.reader .parts-item a{text-decoration:none;color:var(--ink);align-items:baseline;padding-inline:0.6em}
.reader .parts-item a:hover{text-decoration:underline}
.reader .parts-item a[aria-current]{background:var(--ink);color:var(--bg);font-weight:800}
.related{margin-top:1.5em}
.related p{margin:0}
.layout{row-gap:1em;padding-bottom:1em;align-items:start}
.hero{--start:4;--span:9;padding-block:2em 2.4em;border-bottom:var(--bw-heavy) solid var(--ink)}
/* A part's hero is indented to leave the first three columns for its number.
   A module's page and the directory have no number, so theirs start at the
   first column and line up with the text and the table below them. */
.module-hero,.directory-hero{--start:1;--span:12}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;gap:0 0.5em}
.crumbs li{display:flex;align-items:center;gap:0.5em;margin:0}
.reader .crumbs a{display:inline-flex;align-items:center;min-height:44px;min-width:44px}
.reader .crumbs a[aria-current]{color:var(--ink);text-decoration:none}
.crumb-sep{color:var(--ink-2)}
.eyebrow{margin:1.2em 0 0.6em}
.title{font-family:var(--font-display);font-weight:900;font-size:4.2em;line-height:0.94;letter-spacing:-0.035em;margin:0;max-width:13em;text-wrap:balance}
.title-sub{display:block;margin-top:0.45em;font-size:0.4em;font-weight:800;line-height:1.15;letter-spacing:-0.01em}
.hero-meta{list-style:none;margin:1.6em 0 0;padding:0;display:flex;flex-wrap:wrap;gap:0.6em 1.75em;color:var(--ink-2)}
.hero-meta li{display:flex;align-items:center;gap:0.45em;margin:0}
.outcome-text{margin:0;font-size:1.05em}
@container page (width < 62em){
  .title{font-size:3.2em}
  .hero{padding-block:1.2em 2em}
}
@container page (width < 40em){.title{font-size:2.3em}}

/* Contents */
.toc-title{margin:0;font-family:var(--font-body);font-size:1em;line-height:1.3}
.toc-static{display:none}
.toc-toggle{display:flex;width:100%;align-items:center;justify-content:space-between;gap:1em;min-height:52px;padding:0.6em 1em;border:var(--bw) solid var(--edge);border-radius:var(--r);background:var(--surface);color:var(--ink);font-weight:800;text-align:left}
.toc-toggle:hover{background:var(--ink);color:var(--bg)}
.toc-toggle[aria-expanded="true"] .chev{transform:rotate(180deg)}
.toc-list{list-style:none;margin:0.75em 0 0;padding:0;border-top:var(--bw) solid var(--ink)}
.toc-list li{margin:0}
.reader .toc-list a{display:flex;gap:0.7em;align-items:baseline;min-height:44px;padding:0.55em 0.5em;border-bottom:1px solid var(--rule);color:var(--ink);text-decoration:none;line-height:1.3}
/* The contents follow the reader down the page: the section being read is
   bold, and the ones already passed are dimmed, never below 7:1. Bold is
   wider, and a heading that wrapped onto another line in bold would make
   the list below it jump as the reader scrolled past. So each heading has
   an unseen bold copy stacked in the same cell, which keeps room for it,
   and a heading shorter than its copy sits in the middle of that room. */
.reader .toc-list .is-past a{color:var(--past)}
.reader .toc-list .is-current a{font-weight:800}
.toc-text{display:grid;align-items:center}
.toc-text > span,.toc-text::after{grid-area:1 / 1}
.toc-text::after{content:attr(data-bold);font-weight:800;visibility:hidden}
.reader .toc-list a:hover{background:var(--ink);color:var(--bg)}
.toc-num{flex:none;min-width:1.6em;font-family:var(--font-mono);font-weight:700;font-size:0.9em}

/* The article */
.article > section{margin-top:4.5em;padding-top:1.2em;border-top:var(--bw-heavy) solid var(--ink)}
.article > section:first-child{margin-top:0;padding-top:0;border-top:0}
.article p{margin:0 0 var(--para);max-width:var(--measure)}
.prose-list{margin:0 0 var(--para);padding-left:1.3em;max-width:var(--measure);list-style-type:square}
ol.prose-list{list-style-type:decimal;padding-left:1.9em}
.prose-list > li{margin:0 0 0.9em;padding-left:0.3em}
.prose-list > li::marker{color:var(--ink)}
.prose-list > li > p{margin-bottom:0.6em}
.prose-list:has(> .task){padding-left:0}
.prose-list > .task{list-style:none;padding-left:0}
.task label{display:flex;gap:0.65em;cursor:pointer}
.task input{flex:none;width:44px;height:44px;margin:0;cursor:pointer;accent-color:var(--link)}
.assignment{max-width:var(--measure);margin:0 0 var(--para);border:var(--bw) solid var(--edge)}
.lesson-summary{max-width:var(--measure);margin:1.4em 0 0;font-size:1.1em}
.exports{margin-top:1.2em}
.exports summary{cursor:pointer;color:var(--link);font-weight:700;min-height:44px;padding-block:0.6em}
.exports summary:hover{text-decoration:underline}
.exports:not([open]) .export-actions{display:none}
.export-actions{display:flex;flex-wrap:wrap;gap:0.5em 1em;align-items:center}
.export-actions a{display:inline-flex;align-items:center;min-height:44px}

.exports .btn-line[hidden],.copy-section[hidden]{display:none}
.exports [role=status]:not(:empty){display:block;margin-top:0.6em}
@media print{.exports,.copy-section{display:none}}
.assignment summary{cursor:pointer;min-height:44px;padding:0.7em;color:var(--link);font-weight:700}
.assignment summary:hover{text-decoration:underline}
.assignment:not([open]) .assignment-body{display:none}
.assignment-body{background:var(--sunk);padding:1em}
.assignment-body .btn-line[hidden]{display:none}
.article strong{font-weight:800}
/* A code span is kept whole and its spaces kept, since a leading space can
   be the point. A long one with no spaces, which the renderer marks, may
   break anywhere: a model's name can be longer than a phone is wide. */
.reader code{font-family:var(--font-mono);font-size:0.88em;background:var(--sunk);padding:0.08em 0.3em;white-space:pre;box-shadow:inset 0 0 0 1px var(--rule)}
.reader code.is-long{white-space:normal;overflow-wrap:anywhere;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.reader sup{font-size:0.7em;line-height:0;vertical-align:0.55em}
.sec-title{font-family:var(--font-display);font-weight:900;font-size:2.7em;line-height:0.98;letter-spacing:-0.035em;margin:0 0 0.8em;max-width:15em;text-wrap:balance;scroll-margin-top:1em}
.sec-num{display:block;margin-bottom:0.3em;font-size:0.5em;letter-spacing:-0.02em}
.article h3{font-family:var(--font-display);font-weight:800;font-size:1.4em;line-height:1.15;letter-spacing:-0.015em;margin:2.2em 0 0.6em;max-width:var(--measure);scroll-margin-top:1em}
.article h4{font-family:var(--font-display);font-weight:800;font-size:1.15em;line-height:1.25;letter-spacing:-0.01em;margin:1.8em 0 0.4em;max-width:var(--measure)}
@container page (width < 48em){.sec-title{font-size:2.1em}.article h3{font-size:1.25em}.article > section{margin-top:4em}}

/* In plain terms */
.plain{margin:0 0 2.25em;padding:1.2em 1.4em 1.3em;max-width:calc(var(--measure) + 2.8em);background:var(--plain-bg);color:var(--plain-ink);border:var(--bw) solid var(--plain-edge)}
.reader .plain a{color:var(--plain-link)}
/* A code span in the panel keeps the panel's ground. Its own sunk fill is a
   page colour, and in the dark theme that is near-black under the panel's
   near-black ink. */
.reader .plain code{background:none;box-shadow:inset 0 0 0 1px currentColor}
.plain-label{display:flex;align-items:center;gap:0.5em;margin:0 0 0.6em!important}
.article .plain-summary{font-size:1.07em;margin:0 0 0.9em}
.article .plain-who{margin:0;padding-top:0.85em;border-top:var(--bw) solid var(--plain-ink)}

/* Deep dives */
.deep{margin:2.5em 0;max-width:calc(var(--measure) + 2.8em);background:var(--deep-bg);border:var(--bw) solid var(--deep-edge)}
.article .deep-heading{margin:0;font-size:1em;max-width:none}
.deep-toggle{font:inherit;color:inherit;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0.3em 1em;width:100%;min-height:56px;padding:1em 1.2em;margin:0;border:0;background:none;text-align:left;cursor:pointer}
.deep-toggle[aria-expanded="true"]{border-bottom:var(--bw) solid var(--deep-edge)}
.deep-kicker{grid-column:1;display:flex;align-items:center;gap:0.45em;color:var(--deep-label)}
.deep-title{grid-column:1;font-family:var(--font-display);font-size:1.3em;font-weight:800;line-height:1.15;letter-spacing:-0.015em}
.deep-state{grid-column:2;grid-row:1 / span 2;display:inline-flex;align-items:center;gap:0.35em;min-height:44px;padding:0.3em 0.8em;border:var(--bw) solid var(--edge);border-radius:var(--r);background:var(--ink);color:var(--bg);font-weight:800}
.deep-toggle:hover .deep-state{background:var(--link);border-color:var(--link);color:var(--on-accent)}
.deep-toggle[aria-expanded="true"] .when-closed,.deep-toggle[aria-expanded="false"] .when-open{display:none}
.deep-toggle[aria-expanded="true"] .chev{transform:rotate(180deg)}
.deep-body{padding:1.2em 1.4em 1.4em}
.deep-body > :last-child{margin-bottom:0}
.deep-body .table-wrap,.deep-body .code-block{max-width:100%}
/* On a phone the Show button moves under the title, so the title keeps the width. */
@container page (width < 40em){.deep-toggle{grid-template-columns:minmax(0,1fr)}.deep-state{grid-column:1;grid-row:auto;justify-self:start;margin-top:0.5em}}

/* Misconceptions */
.myth{margin:2em 0 2.25em;padding:1.4em 1.4em 1.3em;max-width:calc(var(--measure) + 2.8em);background:var(--surface);border:var(--bw) solid var(--edge)}
.article .myth-claim{font-family:var(--font-display);font-weight:900;font-size:1.8em;line-height:1.02;letter-spacing:-0.03em;margin:0 0 0.9em}
.myth-parts{margin:0;display:grid;gap:1.1em}
.myth-part dt{display:flex;align-items:center;gap:0.45em;margin:0 0 0.25em}
.myth-part dd{margin:0}
.is-true dt{color:var(--true-ink)}
.is-misleading dt{color:var(--false-ink)}
.is-say dt{color:var(--say-ink)}
.is-say dd{padding:0.85em 1.1em;background:var(--sunk);border:var(--bw) solid var(--edge);font-size:1.04em}

/* Tables: a table on wide screens, a stack of labelled blocks on narrow ones.
   The role attributes keep the table's meaning when CSS changes its display. */
.table-wrap{margin:1.5em 0 2.25em;max-width:var(--wide)}
.data{width:100%;border-collapse:collapse;font-size:0.92em;line-height:1.55;font-variant-numeric:tabular-nums;border-top:var(--bw-heavy) solid var(--ink)}
.data th,.data td{text-align:left;vertical-align:top;padding:0.8em 1.2em 0.8em 0;border-bottom:1px solid var(--rule)}
.data th:last-child,.data td:last-child{padding-right:0}
.data thead th{font-family:var(--font-mono);font-size:0.82em;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;border-bottom:var(--bw) solid var(--ink);padding-top:0.75em;vertical-align:bottom}
.data thead td{border-bottom:var(--bw) solid var(--ink)}
.data tbody th{font-weight:800}
.data.two-ways tbody th{width:22%}
.data.is-compact{width:auto;min-width:min(100%,24em)}
.cell-label{display:none}
@container page (width < 44em){
  .data,.data tbody,.data tr,.data th,.data td{display:block;width:auto}
  .data{border-top:0}
  .data thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .data tbody tr{margin:0 0 1em;padding:0.9em 1.1em;background:var(--surface);border:var(--bw) solid var(--edge)}
  .data th,.data td{padding:0.2em 0;border:0}
  .data tbody th{font-size:1.05em;padding-bottom:0.35em}
  .data.two-ways tbody th{width:auto}
  .data td + td,.data th + td{padding-top:0.55em}
  .cell-label{display:block;font-family:var(--font-mono);font-size:0.82em;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:var(--ink-2)}
  .data td.is-empty{display:none}
}

/* The model directory as a timeline: the same models drawn against time, by
   size, by ability and by lab. Everything is placed as a share of the
   picture, --x across and --y up, so one drawing fits every width and every
   text size. A mark is a square, like everything else here, and its colour is
   the link's, since a mark leads to a model. */
.view-picker{--start:1;--span:7;margin:1.4em 0 0;padding:0;border:0;min-width:0}
/* The choice of view and the filters share a row, to bring the picture up the
   page. Open, the filters need the whole width and take a row of their own. */
.filter-panel:not([open]){--start:8;--span:5;align-self:end}
.view-picker[hidden] + .filter-panel{--start:1;--span:12}
:is(.view-picker,.ability-picker,.year-picker,.scale-picker) .choices{background:none}
/* The choice of ability wears the same icons as the rows and the list, in
   place of a radio button's dot. The one chosen is filled in, and its weight
   stays as it was, so that choosing never moves the rest along. */
:is(.ability-picker,.year-picker,.scale-picker){--start:1;--span:12;margin:1.2em 0 0;padding:0;border:0;min-width:0}
.year-picker{--span:7}
.year-picker .choices{gap:0.4em}
.scale-picker{--start:8;--span:5}
:is(.ability-picker,.year-picker,.scale-picker) .choice{position:relative;min-height:44px;min-width:48px;justify-content:center;gap:0.45em;padding:0.3em 0.75em;font-weight:700}
.year-picker .choice{padding-inline:0.6em}
:is(.ability-picker,.year-picker,.scale-picker) .choice:has(input:checked){font-weight:700}
:is(.ability-picker,.year-picker,.scale-picker) .choice input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.model-view{--start:1;--span:12;margin-top:1.6em}
.tl-views{--start:1;--span:12}
.tl-views .model-view:not([hidden]) ~ .model-view{margin-top:4em}
/* The list is long, and laying it out took most of a page load that opens on
   a picture. The browser leaves it until it is wanted, which a search of the
   page, a link into the list and a reader without JavaScript all bring on. */
.model-view .table-wrap{content-visibility:auto;contain-intrinsic-height:auto 45000px}
.directory-notes{--start:1;--span:12;margin-top:3em}
.directory-notes p{max-width:var(--measure);margin:0.8em 0 0}
.directory-dates{--start:1;--span:12;margin-top:3em}
.directory-dates > p{max-width:var(--measure);margin:0.8em 0 0}
.dated{list-style:none;margin:1.2em 0 0;padding:0;border-top:var(--bw) solid var(--edge)}
.dated > li{display:grid;grid-template-columns:10em minmax(0,1fr);gap:0.2em 1.5em;padding:0.7em 0;border-bottom:1px solid var(--edge)}
.dated time{font-weight:800}
.dated ul{list-style:none;margin:0;padding:0;max-width:var(--measure)}
.dated ul li + li{margin-top:0.35em}
@container page (width < 44em){.dated > li{grid-template-columns:minmax(0,1fr)}}
.tl-heading{font-family:var(--font-display);font-weight:900;font-size:1.7em;line-height:1.1;letter-spacing:-0.02em;margin:0}
.tl-sub{font-family:var(--font-display);font-weight:800;font-size:1.15em;line-height:1.2;margin:1.8em 0 0}
.tl-intro{margin-top:0.7em;row-gap:0.6em}
.tl-intro p,.tl-sub + .tl-fact{max-width:var(--measure);margin:0}
.tl-intro .tl-fact{--start:1;--span:5;font-weight:700}
.tl-intro .tl-about{--start:6;--span:7}
.tl-intro:not(:has(.tl-fact)) .tl-about{--start:1;--span:9}
.tl-legend{list-style:none;display:flex;flex-wrap:wrap;gap:0.3em 1.6em;margin:1em 0 0;padding:0;font-size:0.9em}
.tl-legend li{display:flex;align-items:center;gap:0.55em;margin:0}
.tl-key{flex:none;width:1.6em;height:0;border-top:2px solid var(--ink)}
.tl-key.is-mark,.tl-key.is-flagship,.tl-key.is-other{border:0;background:var(--link);width:0.5em;height:0.5em}
.tl-key.is-flagship{width:0.75em;height:0.75em}
.tl-key.is-other{background:var(--past);width:0.9em;height:0.25em}
.tl-key.is-middle{border-top-style:dashed;border-color:var(--ink-2)}
.tl-chart{position:relative;margin-top:1.4em}
.tl-sizes,.tl-unsaid{padding-left:3.2em}
.tl-plot{position:relative}
.tl-sizes .tl-plot{height:28em;border-bottom:var(--bw) solid var(--ink)}
.tl-unsaid .tl-plot{border-bottom:var(--bw) solid var(--ink)}
.tl-unsaid{margin-top:0.8em}
.tl-year,.tl-line,.tl-along,.tl-rise,.tl-middle,.tl-name,.tl-col,.tl-line-up,.tl-plot i{position:absolute}
.tl-year{left:calc(var(--x) * 100%);top:0;bottom:0;border-left:1px solid var(--rule)}
.tl-line{left:0;right:0;bottom:calc(var(--y) * 100%);border-top:1px solid var(--rule)}
.tl-ticks{position:absolute;left:0;top:0;width:2.7em;height:28em;font-family:var(--font-mono);font-size:1em}
.tl-tick{position:absolute;right:0;bottom:calc(var(--y) * 100%);transform:translateY(50%);font-size:0.8em;line-height:1;color:var(--ink-2)}
.tl-years{position:relative;height:2.7em;font-family:var(--font-mono)}
.tl-unsaid .tl-years,.tl-edge .tl-years{height:1.5em}
.tl-when{position:absolute;left:calc(var(--x) * 100%);width:calc(var(--w) * 100%);top:0.35em;display:flex;flex-direction:column;align-items:center;font-size:0.8em;line-height:1.35;white-space:nowrap}
.tl-note{color:var(--ink-2)}
.tl-short{display:none}
/* The marks. Each wears a hair of the ground around it, so two that touch
   still read as two. */
.tl-plot i{display:block;background:var(--link);box-shadow:0 0 0 1px var(--bg)}
/* A month is a sixtieth of the picture and has room for five marks abreast,
   so a mark is sized by the page's width as well as by its text. It is a
   whole number of pixels, or the browser would round one mark up and the next
   down. A year on its own has room for larger. The largest models of their time
   are drawn larger too, or the line they stand on would hide them. */
.tl-sizes{--mark-size:max(3px,min(0.2em,0.29cqi))}
.tl-sizes.is-year{--mark-size:max(3px,min(0.36em,0.5cqi))}
@supports (width:round(down,1.5px,1px)){
  .tl-sizes{--mark-size:max(3px,round(down,min(0.26em,0.29cqi),1px))}
  .tl-sizes.is-year{--mark-size:max(3px,round(down,min(0.42em,0.55cqi),1px))}
}
.tl-sizes .tl-plot{isolation:isolate}
.tl-sizes i{left:calc(var(--x) * 100%);bottom:calc(var(--y) * 100%);width:var(--mark-size);height:var(--mark-size);margin:0 0 calc(var(--mark-size) / -2) calc(var(--mark-size) / -2)}
.tl-sizes .tl-plot i{box-shadow:0 0 0 0.5px var(--bg)}
.tl-sizes .tl-plot i.is-top{--mark-size:0.42em}
.tl-sizes .tl-plot i.is-out{box-shadow:none;z-index:-1}
/* Several models in one month stand on one another. */
.tl-unsaid .tl-plot,.tl-abilities .tl-plot{height:calc(var(--n) * 0.3em + 0.3em)}
.tl-col{--wide:max(var(--w) * 100%, 6px);left:calc((var(--x) + var(--w) / 2) * 100% - var(--wide) / 2);width:var(--wide);bottom:0;padding-inline:1px;display:flex;flex-direction:column-reverse;gap:0.08em}
.tl-col i{position:static;height:0.22em;box-shadow:none}
/* The ones a choice leaves out stand on top of the ones it keeps, so that what
   is kept can be read off as a height from the ground. */
.tl-col i.is-out{order:1}
/* A lab has few models that do one thing, so there is room for taller marks. */
.tl-own .tl-plot{height:calc(var(--n) * 0.58em + var(--lines) * 1.15em + 0.5em)}
/* A model's name, over its mark. The box reaches from the mark up to the line
   the name is on, and its edge is what joins the two. */
.tl-tag{position:absolute;right:calc((1 - var(--x)) * 100%);bottom:calc(var(--s) * 0.58em + 0.05em);height:calc((var(--n) - var(--s)) * 0.58em + (var(--t) + 1) * 1.15em);padding-right:0.25em;border-right:1px solid var(--ink-2);line-height:1.15;white-space:nowrap}
.tl-tag b{display:block;font-size:0.8em;line-height:1.3;font-weight:400;color:var(--ink)}
.tl-tag.is-ahead{right:auto;left:calc(var(--x) * 100%);padding:0 0 0 0.25em;border-right:0;border-left:1px solid var(--ink-2)}
.tl-tag.is-out{display:none}
.tl-tag.is-on{z-index:3}
.tl-tag.is-on b{font-weight:700}
.tl-own .tl-col i{height:0.5em}
.tl-along{left:calc(var(--x) * 100%);width:calc(var(--w) * 100%);bottom:calc(var(--y) * 100%);border-top:2px solid var(--ink)}
.tl-rise{left:calc(var(--x) * 100%);height:calc(var(--h) * 100%);bottom:calc(var(--y) * 100%);border-left:2px solid var(--ink)}
.tl-middle{left:calc(var(--x) * 100%);width:calc(var(--w) * 100%);bottom:calc(var(--y) * 100%);border-top:2px dashed var(--ink-2)}
/* A name sits left of the step it belongs to, over the step before, where a
   line marking the largest so far leaves nothing above it to cover. */
.tl-name{right:calc((1 - var(--x)) * 100% + 0.5em);bottom:calc(var(--y) * 100%);transform:translateY(50%);font-size:0.85em;line-height:1.15;white-space:nowrap}
.tl-name:is(.is-start,.is-above){transform:none;margin-bottom:0.45em}
.tl-name.is-above{right:calc((1 - var(--x)) * 100%)}
.tl-name:is(.is-start,.is-below){right:auto;left:calc(var(--x) * 100%)}
.tl-name.is-below{transform:translateY(100%);margin-bottom:-0.6em}
/* With a choice made, a name can fall over marks that are only there for
   comparison, so it brings some ground with it. */
.tl-sizes.is-busy .tl-name:not(.is-below){background:var(--bg);box-shadow:0 0 0 0.15em var(--bg)}
/* The rows of the other two pictures. */
.tl-rows{list-style:none;margin:0;padding:0;border-bottom:1px solid var(--ink)}
.tl-lane{margin:0;border-top:1px solid var(--ink);align-items:end}
.tl-lanes{margin-top:1.4em}
.tl-head{--start:1;--span:4;padding:0.5em 0;align-self:start}
.tl-head p{margin:0;font-size:0.85em;line-height:1.35;color:var(--ink-2)}
.tl-title{display:flex;align-items:center;gap:0.45em;margin:0;font-family:var(--font-display);font-weight:800;font-size:1.05em;line-height:1.25}
.tl-title .icon{width:1.1em;height:1.1em;flex:none}
/* An ability's name leads to its own picture. */
.tl-abilities .tl-head{padding:0 0 0.4em}
.tl-way{display:inline-flex;align-items:center;gap:0.45em;min-width:44px;min-height:44px}
.tl-lane .tl-plot,.tl-edge .tl-years{--start:5;--span:8}
:is(.tl-abilities,.tl-own) .tl-plot{min-height:100%}
/* A lab's flagships sit on its line and everything else hangs below it. */
.tl-labs .tl-lane{align-items:stretch}
.tl-labs .tl-plot{min-height:calc(var(--n) * 0.3em + 2em)}
.tl-labs .tl-col{bottom:auto;top:1.5em;flex-direction:column}
.tl-labs .tl-col i{background:var(--past)}
.tl-line-up{left:calc(var(--x) * 100%);width:calc(var(--w) * 100%);top:0.9em;margin-top:-1px;border-top:2px solid var(--ink)}
.tl-plot i.is-flagship{left:calc(var(--x) * 100%);top:0.9em;width:0.6em;height:0.6em;margin:-0.3em 0 0 -0.3em}
/* A model the filters leave out stays as a ghost, so what is left can be seen
   against the rest. The one being read about is yellow inside a black edge. */
.tl-plot i.is-out{background:var(--mark);box-shadow:none}
.tl-plot i.is-on{background:var(--focus-bg);box-shadow:0 0 0 2px var(--ink);z-index:3}
.tl-sizes .tl-plot i.is-on{--mark-size:0.6em;box-shadow:0 0 0 2px var(--ink)}
/* What the mark is, and the slider that walks through them. It sits under
   the picture until a model is chosen. Then it keeps to the foot of the
   window, since a picture can be taller than the window and a mark is no use
   without its name. */
.tl-readout{position:relative;z-index:4;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:0.4em var(--gutter);align-items:center;margin-top:1.4em;padding:0.6em 0.9em;background:var(--surface);border:var(--bw) solid var(--edge)}
.tl-readout[hidden],.tl-open[hidden],.model-view[hidden],.view-picker[hidden],.ability-picker[hidden],.year-picker[hidden],.scale-picker[hidden],.tl-lane[hidden]{display:none}
.tl-walk{display:block}
.tl-walk .label{display:block;color:var(--ink-2)}
.tl-walk input{display:block;width:100%;height:44px;margin:0;accent-color:var(--link);cursor:pointer}
.tl-walk input:focus-visible{outline:3px solid var(--focus);outline-offset:-2px}
.tl-said{margin:0;padding-right:11em;min-height:3em;line-height:1.4}
.tl-model{display:block}
.tl-open{position:absolute;right:0.9em;top:50%;transform:translateY(-50%)}
@media (min-height:26em){.tl-readout.is-live{position:sticky;bottom:0}}
@container page (width < 62em){
  .tl-intro > p{grid-column:1 / -1}
  .tl-lane{display:block}
  .tl-head{padding-bottom:0.2em}
  .tl-abilities .tl-plot{min-height:0;margin-top:0.3em}
  .tl-own .tl-plot{min-height:0}
  .tl-name.is-full{display:none}
}
@container page (width < 48em){
  .tl-sizes,.tl-unsaid{padding-left:2.6em}
  .tl-ticks{width:2.2em}
  .tl-sizes .tl-plot,.tl-ticks{height:22em}
  .tl-name.is-wide,.tl-wide,.tl-tag{display:none}
  .tl-own .tl-plot{height:calc(var(--n) * 0.58em + 0.3em)}
  .tl-col{padding-inline:0.5px}
  .tl-readout{grid-template-columns:minmax(0,1fr);gap:0;padding:0.5em 0.7em 0.6em}
  .tl-said{padding-right:7em;min-height:4.2em}
  .tl-open{top:auto;bottom:0.7em;right:0.7em;width:6.4em;transform:none}
}
@container page (width < 32em){
  /* A phone has room for the names alone, three to a line. */
  .ability-picker .choices{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.2em,1fr));gap:0.35em}
  .year-picker .choices{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(3.4em,44px),1fr));gap:0.35em}
  .scale-picker .choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(6.2em,1fr));gap:0.35em}
  :is(.ability-picker,.year-picker,.scale-picker) .choice{justify-content:center;padding:0.3em;text-align:center;font-size:0.95em}
  .ability-picker .icon{display:none}
  .model-take .label{flex:1 0 100%}
  .tl-long{display:none}
  .tl-short{display:inline}
  /* The first label stands for several years, so it says the first of them,
     and starts where they do rather than in the middle. */
  .tl-years:not(.is-months) .tl-when:first-child{align-items:flex-start}
  .tl-name.is-below{display:none}
}
/* The narrowest phones, and any phone at the largest text. The picture has no
   room for names, for a figure under each year or for the first, narrow
   years, and all of those are in the words above it. */
@container page (width < 22em){
  .tl-name.is-roomy,.tl-years .tl-note,.tl-years:not(.is-months) .tl-when:first-child{display:none}
  .tl-years{height:1.6em}
  .tl-said{padding:0;min-height:0}
  .tl-open{position:static;width:auto;margin-top:0.5em;justify-self:start}
}
@media print{.tl-plot i,.tl-key{print-color-adjust:exact;-webkit-print-color-adjust:exact}:is(.view-picker,.ability-picker,.year-picker,.scale-picker,.model-take),.tl-readout{display:none}}

/* The model directory. A table of reference, so it is denser than the prose
   pages and sits across the whole grid rather than in a reading column. */
.directory-layout .directory-lede,.learning-layout .directory-lede{--start:1;--span:9}
/* The filters fold away, and start folded at every width: a reader comes to
   the directory to look at models, and meets the table rather than a screen
   of controls. */
.filter-panel{--start:1;--span:12;margin:1.4em 0 0}
.filter-toggle{display:flex;align-items:center;justify-content:space-between;gap:1em;min-height:48px;padding:0.4em 1em;border:var(--bw) solid var(--edge);border-radius:var(--r);background:var(--surface);font-weight:800;cursor:pointer;list-style:none}
.filter-toggle::-webkit-details-marker{display:none}
.filter-toggle:hover{background:var(--ink);color:var(--bg)}
.filter-toggle:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
.filter-panel[open] .filter-toggle .chev{transform:rotate(180deg)}
.filter-panel[open] .filters{margin-top:0.6em}
.filters{display:flex;flex-direction:column;gap:1.2em;margin:0;padding:1.2em 1.3em 1.4em;background:var(--surface);border:var(--bw) solid var(--edge)}
/* Each group takes a row of its own and its choices run across it. They were
   laid out in equal columns, which gave a group of two choices as much width
   as a group of ten, and wrapped the ten into a ragged stack beside an empty
   half of the panel. */
.filter-group{margin:0;padding:0;border:0;min-width:0}
.filter-group .choices{display:flex;flex-wrap:wrap;gap:0.5em}
.filter-rest{margin:0.8em 0 0}
.filter-actions{display:flex}
.filter-choice{min-height:44px}
.search-field{display:flex;align-items:center;gap:0.5em;padding:0 0.7em;background:var(--bg);border:var(--bw) solid var(--edge)}
.search-field input{flex:1;min-height:44px;padding:0.3em 0;border:0;background:none;color:var(--ink);font:inherit;font-size:1em}
.search-field input:focus-visible{outline:3px solid var(--focus);outline-offset:-1px}
.search-field input{min-width:0}
.model-count{--start:1;--span:6;align-self:center;margin:1.2em 0 0;font-family:var(--font-mono);font-size:0.9em;color:var(--ink-2)}
.model-take{--start:7;--span:6;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:0.4em 0.6em;margin:1.2em 0 0}
.model-take .label{margin:0 0.3em 0 0}
.model-none{--start:1;--span:12;margin:1.5em 0 0}
/* A table inside prose is capped at the reading width. This one is the page,
   so it takes all twelve columns. */
.directory-layout .table-wrap{--start:1;--span:12;max-width:none;margin-top:0.8em}
.models{font-size:0.95em}
/* The list runs to thousands, and stacked into cards on a phone it froze for
   ten seconds while every one was laid out. A card out of sight is left until
   it is scrolled to, searched for or linked to; the height is a card's own, so
   the scrollbar is right before they are drawn. A row of a real table cannot
   be put off this way, and a desktop does not need it to be. */
@container page (width < 44em){.model-row,.model-extra{content-visibility:auto;contain-intrinsic-size:auto 29em}}
@container page (44em <= width < 56em){
  .models :is(th,td):not(:last-child){padding-right:0.45em}
  .models .access-mark{white-space:normal}
  .models .model-toggle{padding-inline:0.3em}
}
@container page (44em <= width < 50em){.models{--least:5.5em}}
/* The columns are sized so a model's name does not wrap and the list of what
   it does has room to run across rather than down. Only while the table is a
   table: below 44em every row becomes a card, and a width meant for a column
   would squeeze a name to one letter a line. */
@container page (width >= 44em){
  .models th:nth-child(1){width:17%}
  .models th:nth-child(2){width:11%}
  .models th:nth-child(3){width:12%}
  .models th:nth-child(4){width:13%}
  .models th:nth-child(5){width:11%}
  .models th:nth-child(6){width:11%}
  .models th:nth-child(7){width:14%}
  .models th:nth-child(8){width:11%}
  /* One long word for a name, or in a size, would push the table off the
     side. It breaks only where its column has no more to give. */
  .models tbody th,.model-provider,.model-size{overflow-wrap:anywhere;min-width:var(--least,7.5em)}
}
/* The control sits in the model's row; what it opens is the row beneath,
   spanning every column, because a panel inside one cell was a column wide
   and twenty lines tall. */
.model-toggle{display:flex;align-items:center;justify-content:space-between;gap:0.5em;width:100%;min-height:44px;padding:0.3em 0.7em;border:var(--bw) solid var(--edge);border-radius:var(--r);background:var(--bg);color:var(--ink);font:inherit;font-weight:800;cursor:pointer}
.model-toggle:hover{background:var(--ink);color:var(--bg)}
.model-toggle:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
.model-toggle[aria-expanded="true"] .chev{transform:rotate(180deg)}
.model-extra[data-shut]{display:none}
/* Shut from the start where there is a script to open them, so the browser
   never lays out thousands of panels only to put them away. */
@media (scripting: enabled){.models:not([data-ready]) .model-extra{display:none}}
.icon-sheet{display:none}
.model-extra > td{padding-top:0;padding-bottom:0.9em}
.models tbody th{vertical-align:top}
.models td{vertical-align:top}
.does{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:0.3em 0.7em}
/* In a row the icons stand alone, so they get room to be told apart. */
.does-icons{gap:0.45em 0.6em}
.does-icons .icon{width:1.35em;height:1.35em}
.does-named{gap:0.4em 1.2em;margin-top:0.3em}
.model-released-value{margin:0.1em 0 0}
/* A model that has been passed or switched off says so in its own column, so
   that saying it never makes one row taller than the rest. */
.model-state.is-superseded,.model-state.is-retired{color:var(--ink-2)}
.model-source{margin:0.9em 0 0}
.model-fact-label{margin:0;font-family:var(--font-mono);font-size:0.82em;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:var(--ink-2)}
/* After the list above it, which wraps, so it needs the room said here and
   not in the rule above, which would lose to the margin reset. */
.model-released-label{margin-top:1.4em}
.does-item{display:flex;align-items:center;gap:0.3em;white-space:nowrap}
.does-item .icon,.access-mark .icon{width:1.1em;height:1.1em;flex:none}
.does-word{font-size:0.9em}
.access-mark{display:flex;align-items:center;gap:0.35em;white-space:nowrap}
.model-body{margin:0.7em 0 0.3em;padding:1em 1.1em 1.1em;background:var(--sunk);border:var(--bw) solid var(--edge);row-gap:1.1em}
/* Three columns of four: what the model is, what it does and when it came,
   then the facts and where they came from. Each starts at the top, so the
   labels across the three line up. */
.model-col{align-self:start}
.model-col-notes{--start:1;--span:4;--start-md:1;--span-md:6}
.model-col-does{--start:5;--span:4;--start-md:1;--span-md:3}
.model-col-facts{--start:9;--span:4;--start-md:4;--span-md:3}
.model-notes{margin:0;max-width:var(--measure)}
/* Label and value in two columns, so every value starts at the same place. */
.model-facts{margin:0;display:grid;grid-template-columns:max-content minmax(0,1fr);gap:0.35em 1em}
.model-facts dt{font-family:var(--font-mono);font-size:0.82em;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:var(--ink-2);line-height:1.45}
.model-facts dd{margin:0}
@container page (width < 62em){
  :is(.view-picker,.year-picker,.scale-picker,.model-count,.model-take),.filter-panel:not([open]){grid-column:1 / -1}
  .model-take{justify-content:flex-start}
  .directory-layout .directory-lede,.learning-layout .directory-lede{--span:12}
}

/* The learning directory. A section for each kind of place, and a card for
   each place, shaped like a part's card so that a way out of the guide looks
   like a way on in it. Every card is the same height across the page, and
   three to a row at every count: a list that will grow should not reshuffle
   its rows each time a link is added. */
.learn-section{--start:1;--span:12;margin-top:3em;padding-top:1.2em;border-top:var(--bw-heavy) solid var(--ink)}
.learn-h2{margin:0;font-family:var(--font-display);font-weight:900;font-size:2.4em;line-height:0.95;letter-spacing:-0.035em}
.learn-intro{margin:0.7em 0 0;max-width:var(--measure)}
.learn-cards{list-style:none;margin:1.4em 0 0;padding:0;row-gap:var(--gutter);grid-auto-rows:1fr}
/* A card takes its own start, since the section's --start would otherwise
   reach it through inheritance and stack every card in the first column. */
.learn-card{--start:auto;--start-md:auto;--span:4;--span-md:3;position:relative;margin:0;display:flex;flex-direction:column;gap:0.5em;padding:1.2em 1.3em 1.3em;background:var(--surface);border:var(--bw) solid var(--edge)}
.learn-card:hover{background:var(--link);border-color:var(--link);color:var(--on-accent)}
.learn-card:focus-within{outline:3px solid var(--focus);outline-offset:3px}
.learn-title{margin:0;font-family:var(--font-display);font-weight:800;font-size:1.45em;line-height:1.08;letter-spacing:-0.02em}
.reader .learn-title a{color:inherit;text-decoration-thickness:0.07em}
.reader .learn-title a::after{content:'';position:absolute;inset:0}
.reader .learn-title a:hover{background:none;color:inherit}
.reader .learn-title a:focus-visible{outline:none;background:none!important;box-shadow:none;color:inherit!important}
.learn-by{margin:0;font-weight:700}
.learn-about{margin:0}
/* The address sits at the foot of the card, where a reader looks last for
   where they will land. */
.learn-host{margin:auto 0 0;padding-top:0.5em;display:flex;align-items:center;gap:0.4em;overflow-wrap:anywhere}
.learn-host .icon{flex:none;width:1em;height:1em}

/* Code */
.code-block{margin:1.5em 0 2.25em;max-width:var(--wide)}
.code-cap{margin:0 0 0.5em!important}
.code{min-height:44px;margin:0;padding:1.1em 1.3em;overflow-x:auto;background:var(--code-bg);color:var(--code-ink);border:var(--bw) solid var(--edge);font-family:var(--font-mono);font-size:0.86em;line-height:1.65;tab-size:4;white-space:pre}
/* A prompt is prose, not code: it wraps like prose, so no one scrolls
   sideways to read a sentence. */
.code.is-prose{white-space:pre-wrap;overflow-wrap:anywhere}
.code code{background:none;color:inherit;padding:0;font-size:1em;white-space:inherit;box-shadow:none}
.c-note{color:var(--code-note)}

/* Figures redrawn from the course's diagrams */
.figure{margin:2em 0 2.5em;padding:1.3em 1.5em 1.5em;max-width:min(var(--wide),100%);background:var(--surface);border:var(--bw) solid var(--edge)}
.figure-cap{margin:0 0 1.1em}
.flow-column{width:fit-content;min-width:min(100%,24em)}
.flow-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;align-items:flex-start}
.flow-step{margin:0;padding:0;max-width:100%;display:flex;flex-direction:column;align-items:flex-start}
/* The lifecycle calculator. A row for each stage: its name, the days it takes
   now, the share AI saves, what is left, and a bar of the two under them. The
   bars are an outline for now and a solid for with AI, in the text colour, so
   they need no colours of their own and hold in every theme. Below 44em the
   row's four pieces stack. */
.calc-presets{display:flex;flex-wrap:wrap;gap:0.6em;margin:0 0 1.4em}
.reader .calc-preset{font-size:0.92em;font-weight:700;line-height:1.25;text-align:left}
.calc-rows{list-style:none;margin:0;padding:0;border-top:var(--bw) solid var(--edge)}
.calc-row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,0.9fr) minmax(0,1.9fr) minmax(0,0.8fr);gap:0.5em 1.4em;align-items:end;padding:1em 0 1.1em;border-bottom:1px solid var(--rule)}
.calc-stage{margin:0;align-self:center;font-family:var(--font-display);font-weight:800;font-size:1.1em;line-height:1.15;letter-spacing:-0.01em}
.calc-field{display:flex;flex-direction:column;gap:0.35em;min-width:0}
.calc-label{display:block}
.calc-pct{font-weight:800;color:var(--ink)}
.calc-days{font:inherit;font-variant-numeric:tabular-nums;width:100%;min-height:48px;padding:0.3em 0.6em;border:var(--bw) solid var(--edge);border-radius:var(--r);background:var(--bg);color:var(--ink)}
.calc-saved{width:100%;min-height:48px;margin:0;accent-color:var(--ink);cursor:pointer}
.reader .calc-after{margin:0;display:flex;flex-direction:column;gap:0.35em}
.calc-after-n{display:flex;align-items:center;min-height:48px;font-weight:800;font-variant-numeric:tabular-nums}
.calc-bar{grid-column:1 / -1;position:relative;height:1.1em}
.calc-bar-now,.calc-bar-after{position:absolute;left:0;top:0;bottom:0;min-width:2px;box-sizing:border-box}
.calc-bar-now{border:var(--bw) solid var(--edge)}
.calc-bar-after{background:var(--ink)}
.calc-result{margin:1.4em 0 0;padding:1.1em 1.3em 1.2em;background:var(--plain-bg);color:var(--plain-ink);border:var(--bw) solid var(--plain-edge)}
.calc-totals{display:flex;flex-wrap:wrap;gap:0.8em 2.4em;margin:0}
.calc-total{display:flex;flex-direction:column;gap:0.2em}
.calc-total strong{font-family:var(--font-display);font-weight:900;font-size:1.5em;line-height:1.1;letter-spacing:-0.015em}
.calc-result .calc-label{color:var(--plain-ink)}
.reader .calc-note{margin:0.9em 0 0;max-width:var(--measure)}
@container page (width < 44em){
  .calc-row{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  .calc-stage,.calc-field-saved{grid-column:1 / -1}
}
@container page (width < 26em){.calc-row{grid-template-columns:minmax(0,1fr)}}
.flow-box{display:inline-flex;max-width:100%;align-items:center;gap:0.6em;padding:0.5em 1em 0.5em 0.55em;border:var(--bw) solid var(--edge);background:var(--bg);font-size:0.95em;line-height:1.35}
.flow-text{min-width:0}
.flow-n{display:inline-grid;place-items:center;flex:none;min-width:1.8em;height:1.8em;padding:0 0.3em;background:var(--ink);color:var(--bg);font-family:var(--font-mono);font-size:0.8em;font-weight:700;line-height:1}
.flow-box.is-add{padding-left:0.45em;border-style:dashed}
.flow-plus{display:inline-grid;place-items:center;flex:none;width:1.8em;height:1.8em;border:var(--bw) solid var(--ink);font-weight:800;line-height:1}
.flow-note{color:var(--ink-2)}
.flow-tag{display:inline-block;margin-left:0.2em;padding:0.1em 0.45em;background:var(--plain-bg);color:var(--plain-ink);font-family:var(--font-mono);font-size:0.78em;font-weight:700;letter-spacing:0.05em;text-transform:uppercase}
.flow-arrow{display:flex;padding:0.3em 0 0.3em 0.75em;color:var(--ink)}
.flow-inputs{margin:0}
.flow-inputs-label{margin:0 0 0.5em;color:var(--ink-2)}
.flow-input-list{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:0.5em}
.flow-input-list li{margin:0}
.flow-box.is-input{padding-left:1em}
.flow-loop{display:flex;align-items:flex-start;gap:0.6em;margin:1.1em 0 0!important;padding-top:1em;border-top:var(--bw) dashed var(--ink);font-size:0.95em}
.lane + .lane{margin-top:1.25em;padding-top:1.25em;border-top:var(--bw) solid var(--ink)}
.lane-label{margin:0 0 0.6em!important;color:var(--ink-2)}

/* The sequence diagram: three lifelines on wide screens, a numbered list of
   messages that says who sends what to whom on narrow ones. */
.seq-heads{display:none}
.seq-steps{list-style:none;margin:0;padding:0;display:grid;gap:0.75em}
.seq-step{margin:0;display:flex;flex-direction:column;gap:0.15em;padding:0.7em 1em;border:var(--bw) solid var(--edge);background:var(--bg)}
.seq-route{color:var(--ink-2)}
.seq-msg{font-weight:800}
@container page (width >= 50em){
  .seq-heads{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-bottom:0.25em}
  .seq-head{justify-self:center;padding:0.4em 0.9em;border:var(--bw) solid var(--edge);background:var(--bg);font-weight:800;font-size:0.9em;text-align:center}
  .seq-steps{grid-template-columns:repeat(3,minmax(0,1fr));gap:0;padding-block:0.5em;
    background-image:linear-gradient(var(--rule),var(--rule)),linear-gradient(var(--rule),var(--rule)),linear-gradient(var(--rule),var(--rule));
    background-size:2px 100%;background-repeat:no-repeat;background-position:16.667% 0,50% 0,83.333% 0}
  .seq-step{position:relative;border:0;background:none;padding:0.55em 0 0.7em;text-align:center;border-bottom:var(--bw) solid var(--ink)}
  .seq-step + .seq-step{margin-top:0.35em}
  .seq-step::after{content:'';position:absolute;bottom:-7px;width:0;height:0;border-block:6px solid transparent}
  .seq-step.to-right::after{right:-1px;border-left:10px solid var(--ink)}
  .seq-step.to-left::after{left:-1px;border-right:10px solid var(--ink)}
  .span-1-2{grid-column:1 / 3;margin-inline:25%}
  .span-2-3{grid-column:2 / 4;margin-inline:25%}
  .span-1-3{grid-column:1 / 4;margin-inline:16.667%}
  .seq-route{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .seq-msg{display:inline-block;padding:0 0.5em;background:var(--surface)}
}

/* Glossary */
.glossary{margin:1.25em 0 0;max-width:var(--wide);border-top:var(--bw-heavy) solid var(--ink)}
.gl-row{display:grid;grid-template-columns:13em minmax(0,1fr);gap:0.2em 2em;padding:0.9em 0;border-bottom:1px solid var(--rule)}
.gl-row dt{font-weight:800}
.gl-row dd{margin:0;max-width:var(--measure)}
@container page (width < 44em){.gl-row{grid-template-columns:minmax(0,1fr)}}

/* Questions and answers */
.qa{margin:1.75em 0 2em}
.article .qa-q{margin:0 0 0.35em;font-size:1.2em}

/* Previous and next */
.pager{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--gutter);grid-auto-rows:1fr;margin:5em 0 0;max-width:var(--wide)}
.reader .pager-link{display:flex;flex-direction:column;justify-content:space-between;gap:0.6em;min-height:44px;padding:1.1em 1.3em 1.2em;border:var(--bw) solid var(--edge);background:var(--surface);color:var(--ink);text-decoration:none}
.reader .pager-link:hover{background:var(--ink);color:var(--bg)}
.pager-dir{display:flex;align-items:center;gap:0.45em}
.pager-title{font-family:var(--font-display);font-weight:800;font-size:1.3em;line-height:1.12;letter-spacing:-0.015em;color:var(--link);text-decoration:underline;text-decoration-thickness:0.08em;text-underline-offset:0.18em}
.reader .pager-link:hover .pager-title{color:var(--bg)}
.reader .pager-link.is-next{grid-column:2;align-items:flex-end;text-align:right}
@container page (width < 40em){.pager{grid-template-columns:minmax(0,1fr)}.reader .pager-link.is-next{grid-column:1}}

/* Footer: a dark block in every theme */
.site-footer{margin-top:6em;padding-block:3em 4em;background:var(--footer-bg);color:var(--footer-ink);border-top:var(--bw-heavy) solid var(--footer-link)}
.site-footer .shell{row-gap:1.5em;align-items:start}
.footer-title{--span:4;--span-md:6;margin:0;font-family:var(--font-display);font-weight:900;font-size:1.9em;line-height:1;letter-spacing:-0.03em}
.footer-nav{--start:5;--span:8;--span-md:6}
.footer-links{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 var(--gutter)}
.footer-links li{margin:0}
.footer-group{margin-top:1.2em}
.footer-group-title{margin:0 0 0.2em;color:var(--footer-ink)}
/* A short word such as Models is narrower than 44px at the smallest text,
   so the link keeps a floor on its width as well as its height. */
.reader .footer-links a{display:inline-flex;align-items:center;min-height:44px;min-width:44px;color:var(--footer-link)}
.reader .footer-links a:hover{color:var(--footer-link);text-decoration-thickness:0.16em}
.footer-note{--start:5;--span:7;--span-md:6;margin:0;max-width:var(--measure);color:var(--footer-ink)}
@container page (width < 40em){.footer-links{grid-template-columns:minmax(0,1fr)}}

@container page (width < 62em){
  .layout .hero{padding-bottom:1em}
  .layout .crumbs li:last-child,.layout .crumbs li:nth-last-child(2) .crumb-sep{display:none}
  .lesson-rail .exports{margin:0.4em 0 0}
}
/* Home and browsing */
.entry-grid,.updates{list-style:none;margin:0;padding:0}
.entry-grid{row-gap:var(--gutter)}
.entry{--span:4;--span-md:3;position:relative;margin:0;padding:1em;background:var(--surface);border:var(--bw) solid var(--ink);box-shadow:inset 0 0.5em var(--hue)}
.entry a{display:flex;align-items:center;gap:0.5em;min-height:44px;font-family:var(--font-display);font-size:1.22em;font-weight:800;line-height:1.15}
.entry a::after{content:"";position:absolute;inset:0}
.entry .label{font-size:0.65em;color:var(--ink)}
.entry svg{margin-left:auto}
.home-section .entry p{margin:0.6em 0 0}
.quick-links,.workflow-actions{display:flex;flex-wrap:wrap;gap:0.6em 1em}
.quick-links button,.quick-links a,.workflow-actions a,.skill-tools a,.guide-lessons a,.updates a{min-width:44px;display:inline-flex;align-items:center;min-height:44px;gap:0.5em;font-weight:700}
.jump,.skill-tools{padding-block:1.25em 2em}
.area-modules .module:first-child{margin-top:0}
.area-modules .module-title{margin-bottom:0.5em}
.guide-lessons{padding-left:1.75em}
.guide-lessons li{margin:0;border-bottom:1px solid var(--rule)}
.guide-lessons li::marker{font-family:var(--font-mono);font-weight:700}
.directory-layout:has(+ .skill-tools) .hero{padding-block:1em;border:0}
.skill-tools{padding-block:0 1.25em}
.home-section.workflow-section{padding-block:1.75em}
.skill-tools p{max-width:var(--measure)}
.workflow-search{margin-top:1em}
.workflow-search label{display:block;font-weight:800}
.workflow-search input{display:block;width:100%;max-width:var(--measure);margin:0.4em 0 1em;padding:0.6em;min-height:48px;font:inherit;background:var(--surface);color:var(--ink);border:var(--bw) solid var(--edge);border-radius:0}
.workflow-search input::placeholder{color:var(--ink-2)}
.workflow-search button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.workflow-search [role=status]{display:block;margin-top:1em}
.workflows{display:grid;gap:var(--gutter);grid-template-columns:repeat(2,minmax(0,1fr))}
.workflow:not([hidden]){display:flex;flex-direction:column;border:var(--bw) solid var(--ink);background:var(--surface);padding:1.2em;scroll-margin-top:1em}
@container page (width >= 48em){
  .workflows:not(:has(details[open])){grid-auto-rows:1fr}
}
.workflow:target,.path-card:target,.path-card:has(:target){outline:4px solid var(--link);outline-offset:3px}
.workflow h3{font:800 1.4em/1.12 var(--font-display);margin:0 0 0.55em}
.workflow h3 a{display:inline-flex;align-items:center;min-height:44px}
.workflow-page .workflow-step{padding-block:1.8em}
.workflow-step .home-h2{font-size:2.2em}
.workflow-step .assignment-body p{white-space:pre-line}
.workflow-step .split-body{min-width:0}
.workflow-step .quick-links a{overflow-wrap:anywhere}
@container page (width < 28em){.workflow-step .assignment-body{padding:0.55em}}
.skill-panel h3{font:800 1.35em/1.2 var(--font-display);margin:1.5em 0 0.55em}
.skill-panel h3:first-child{margin-top:0}
.skill-panel .label{margin-bottom:0.35em}
.skill-panel summary,.skill-paths a{font-weight:700;color:var(--link);min-height:48px;padding-block:0.4em;cursor:pointer}
.skill-panel summary:hover{text-decoration:underline}
.skill-text{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--sunk);padding:0.8em}
.skill-copy button[hidden]{display:none}
.skill-paths{list-style:none;margin:1em 0;padding:0}
.skill-paths li{padding:0.85em 0.9em;border:var(--bw) solid var(--edge);background:var(--surface)}
.skill-paths li + li{margin-top:0.7em}
.skill-paths p{margin:0.4em 0}
.skill-paths a{display:inline-block}
.skill-paths .icon{width:0.9em;height:0.9em}
.size-guide{max-width:var(--measure);margin-bottom:1em}
.size-guide ul{list-style:none;padding:0}
.size-guide li{border-top:var(--bw) solid var(--rule);padding-block:0.5em}
.size-guide li a{display:inline-flex;align-items:center;min-height:44px;font-weight:700}
.size-guide li p{margin:0.3em 0}
.size-guide #model-sizes{scroll-margin-top:4em}
.skill-summary{font-weight:700}
.skill-facts{border-left:var(--bw-heavy) solid var(--link);padding-left:0.85em;margin-block:1em}
.skill-facts .quick-links a{overflow-wrap:anywhere}
.skill-setup .skill-facts{margin-inline:0.55em;padding-left:0.35em}
.skill-setup .skill-facts p{margin-bottom:0.75em}
.workflow-actions{margin-top:auto}
.workflow .assignment,.skill-setup{margin:1em 0 0}
.skill-setup{border:var(--bw) solid var(--edge)}
.skill-setup summary{padding:0.55em;min-height:44px;cursor:pointer;color:var(--link);font-weight:700}
.skill-setup summary:hover{text-decoration:underline}
.skill-setup[open]{padding-bottom:0.55em}
.skill-setup p,.skill-setup .quick-links{padding-inline:0.55em}
.workflow .assignment-body{padding:0.75em}
.workflow .assignment-body p{white-space:pre-line}
.workflow .assignment summary{padding:0.55em}
@container page (width < 48em){.workflows{grid-template-columns:minmax(0,1fr)}.workflow{padding:0.8em}}
@container page (width < 28em){.workflow .assignment-body{padding:0.35em}}

/* A part page's band sits between the breadcrumbs and the eyebrow that names
   its module, so the colour and the words arrive together. */
.hero .eyebrow::before{content:"";display:block;height:0.5em;margin:0 0 0.9em;background:var(--hue)}
.parts-group-title,.footer-group-title{border-left:0.5em solid var(--hue);padding-left:0.6em}
/* The pager names the module it crosses into whenever it is a different one.
   The band sits inside the link's own border, which stays whole: a pastel is
   too quiet to carry a boundary. */
.reader .pager-link{position:relative;padding-top:1.7em}
.reader .pager-link::before{content:"";position:absolute;left:0;right:0;top:0;height:0.5em;background:var(--hue)}
.noise-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;gap:0.7em;line-height:1.2;margin-bottom:1em}
.noise-strip svg{display:block;width:100%;margin-bottom:0.5em}
@container page (width < 26em){.noise-strip{grid-template-columns:minmax(0,1fr)}}
.probabilities ul{padding:0;margin:0 0 1em;list-style:none}
.probabilities li{display:grid;align-items:center;gap:0.5em;grid-template-columns:4.5em minmax(0,1fr) 3em}
.probabilities li span[aria-hidden]{background:var(--sunk)}
.probabilities i{display:block;height:0.85em;background:var(--link)}
.probabilities p:last-child,.noise-strip + p{margin-bottom:0}
@container page (width < 28em){.probabilities li{grid-template-columns:1fr auto}.probabilities li span[aria-hidden]{grid-area:2 / 1 / auto / -1}}
.crop-row{display:grid;grid-template-columns:minmax(0,1fr) 96px;align-items:center;gap:1em;margin-bottom:0.5em}
.crop-row svg{width:100%;display:block}
.crop-example p:last-child{margin-bottom:0}
@container page (width < 36em){.crop-row{grid-template-columns:minmax(0,1fr)}.crop-row svg:last-child{width:96px}.crop-example{padding:0.7em}}
.home-meta{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0.75em;color:var(--ink-2)}
.home-meta a{display:inline-flex;align-items:center;min-height:44px}
.home-meta li{display:flex;align-items:center;gap:0.5em;margin:0}
.cta-row{display:flex;flex-direction:column;align-items:stretch;gap:0.7em}
/* The height is in em so it grows with the text, and never under 48px so
   that it still holds 44 at Smallest on a phone. */
.reader .btn-primary,.reader .btn-quiet{display:inline-flex;align-items:center;justify-content:space-between;gap:0.8em;min-height:max(3.1em,48px);padding:0.7em 1.1em;border:var(--bw) solid var(--edge);border-radius:var(--r);font-weight:800;text-decoration:none}
.reader .btn-primary{background:var(--link);border-color:var(--link);color:var(--on-accent)}
.reader .btn-primary:hover{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.reader .btn-quiet{background:transparent;color:var(--ink)}
.reader .btn-quiet:hover{background:var(--ink);color:var(--bg)}
.home-section{padding-block:3.2em 4.5em;border-top:var(--bw-heavy) solid var(--ink)}
.home-section > .shell{row-gap:1.6em;align-items:start}
.home-h2{margin:0;font-family:var(--font-display);font-weight:900;font-size:3.3em;line-height:0.94;letter-spacing:-0.04em;scroll-margin-top:1em}
.home-section p{margin:0 0 var(--para);max-width:var(--measure)}
.split > .change-date{font-size:1.7em;line-height:1.1}
.split > .home-h2{--span:4;--span-md:6}
.split-body{--start:5;--span:7;--span-md:6}
.section-intro{--span:7;--span-md:6}
.section-intro > :last-child,.split-body > :last-child{margin-bottom:0}
.part-cards,.ideas,.legend,.routes{list-style:none;margin:0.6em 0 0;padding:0;row-gap:var(--gutter);grid-auto-rows:1fr}
.part-card{--span:4;--span-md:3;position:relative;margin:0;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"num time" "title title" "outcome outcome";align-content:start;gap:0.2em 1em;padding:1.2em 1.3em 1.4em;background:var(--surface);border:var(--bw) solid var(--edge)}
.part-card:hover{background:var(--link);border-color:var(--link);color:var(--on-accent)}
.part-card:focus-within{outline:3px solid var(--focus);outline-offset:3px}
/* Seven cards sit four and then three, since three, three and one would
   strand the last on a row of its own. */
.part-cards:has(> :nth-child(7):last-child) > :nth-child(-n+4){--span:3}
/* Four sit in one row, since three and one would strand the last. */
.part-cards:has(> :nth-child(4):last-child) > *{--span:3}
/* Five sit three and then two, the two sharing the row between them. */
.part-cards:has(> :nth-child(5):last-child) > :nth-child(n+4){--span:6}
/* Two share the row between them, since two thirds would leave the last
   third of it empty. */
.part-cards:has(> :nth-child(2):last-child) > *{--span:6}
/* A part still to come: the same card, sunk into the ground, leading nowhere. */
.part-card.is-coming,.part-card.is-coming:hover{background:var(--sunk);border-color:var(--edge);color:inherit}
.module{--span:12;margin-top:1.6em;padding-top:1.2em;border-top:var(--bw) solid var(--ink)}
/* A module's hue. It is a design language and never a meaning: the module is
   named in words wherever one of these appears, and the high contrast theme
   sets every hue to the ink, so nothing there depends on telling them apart.
   The hues are bands and rules only, never behind text, so none of them has to
   carry a 7:1 pair. */
.module{position:relative}
.module::before{content:"";position:absolute;left:0;right:0;top:calc(var(--bw) * -1);height:0.5em;background:var(--hue)}
.module .part-card::before{content:"";position:absolute;left:0;right:0;top:0;height:0.5em;background:var(--hue)}
.module .part-card{padding-top:1.7em}
.module-title{margin:0;font-family:var(--font-display);font-weight:900;font-size:2em;line-height:1.05;letter-spacing:-0.03em;scroll-margin-top:1em}
/* These outrank the home page's paragraph rule, which would otherwise close
   the gap under the module's name and open one under its last paragraph. */
.home-section .module-meta{margin:1.7em 0 0;color:var(--ink-2)}
.module-lede{--start:1;--span:9;margin:0.25em 0 0}
/* The way in sits under the module's explanation and above its parts, on the
   grid with them, with room of its own so it does not butt against the text. */
.module-cta{align-items:flex-start;--start:1;--span:12;margin:1.8em 0 0.4em}
.module-lede p{margin:0 0 var(--para);max-width:var(--measure)}
.module-lede > :last-child{margin-bottom:0}
.home-section .module-notes{margin-top:1.1em}
.home-section .module-notes > :last-child{margin-bottom:0}
.home-section .module .part-cards{margin-top:2.2em}
@container page (width < 40em){.module-title{font-size:1.6em}}
.part-num{grid-area:num;font-family:var(--font-display);font-weight:900;font-size:2.6em;line-height:0.8;letter-spacing:-0.06em}
.part-time{grid-area:time;display:flex;align-items:center;gap:0.4em;margin:0;color:inherit}
.part-title{grid-area:title;margin:1em 0 0.35em;font-family:var(--font-display);font-weight:800;font-size:1.45em;line-height:1.08;letter-spacing:-0.02em}
.module-title a{display:inline-block;min-height:44px}
.reader .part-title a{color:inherit;text-decoration-thickness:0.07em}
.reader .part-title a::after{content:'';position:absolute;inset:0}
.reader .part-title a:hover{background:none;color:inherit}
.reader .part-title a:focus-visible{outline:none;background:none!important;box-shadow:none;color:inherit!important}
.part-outcome{grid-area:outcome;margin:0}
.idea{--span:3;--span-md:3;margin:0;display:flex;flex-direction:column;gap:0.9em;padding:1.1em 0 0;border-top:var(--bw-heavy) solid var(--ink)}
.idea-num{font-family:var(--font-display);font-weight:900;font-size:4.2em;line-height:0.8;letter-spacing:-0.06em;color:var(--ink)}
.home-section .idea p{margin:0}
.idea-lead{display:block;margin-bottom:0.45em;font-family:var(--font-display);font-weight:800;font-size:1.3em;line-height:1.12;letter-spacing:-0.015em}
.legend li{--span:3;--span-md:3;margin:0;display:flex;flex-direction:column;align-items:flex-start;gap:1em;padding:1.1em 1.2em 1.3em;background:var(--surface);border:var(--bw) solid var(--edge)}
.legend li:first-child{--span:6;--span-md:6}
.home-section .legend p{margin:0}
.specimen{display:flex;flex-direction:column;gap:0.3em;padding:0.5em 0.75em;border:var(--bw) solid var(--edge);background:var(--bg)}
.specimen .icon{width:1.25em;height:1.25em}
.spec-row{display:flex;align-items:center;gap:0.4em}
.specimen.is-plain{background:var(--plain-bg);color:var(--plain-ink);border-color:var(--plain-edge)}
.specimen.is-deep{background:var(--deep-bg);color:var(--deep-label)}
.specimen.is-text{font-family:var(--font-display);font-weight:900;font-size:1.6em;letter-spacing:-0.03em;line-height:1;text-transform:none}
.spec-true{color:var(--true-ink)}.spec-false{color:var(--false-ink)}.spec-say{color:var(--say-ink)}
.section-outro{--span:7;--span-md:6}
.currency{padding:1.4em 1.6em;background:var(--sunk);border:var(--bw) solid var(--edge)}
.home-section .currency p:last-child{margin-bottom:0}
@container page (width < 62em){
  .home-title{font-size:4.6em}
  .home-h2{font-size:2.6em}
  .hero-side{padding-top:1.4em}
}
@container page (width < 40em){
  .home-title{font-size:3.1em}
  .home-lede{font-size:1.15em}
  .home-h2{font-size:2.1em}
  .home-hero{padding-block:1.6em 1em}
  .home-section{padding-block:2.6em 3.2em}
}

.route-progress:not([hidden]){margin:1em 0;padding:0.6em 1em;border-left:0.4em solid var(--link);background:var(--sunk)}
.route-progress a{display:inline-flex;gap:0.4em;align-items:center;min-height:44px;font-weight:700}
.route-progress a:last-child{display:flex}
.takeaway{display:none}

.reading-actions{display:flex;align-items:baseline;flex-wrap:wrap;gap:0.75em 1.2em;margin-top:1.2em}
.reading-actions .outcome{flex:1 1 12em}
.outcome summary,.lesson-links summary{cursor:pointer;color:var(--link);font-weight:700;min-height:44px;padding-block:0.4em}
.section-actions{margin-top:1.6em;border-top:1px solid var(--rule);padding-top:0.7em;align-items:center}
.toc-group{display:block;padding:1em 0 0.4em}
.section-filter label{display:block;font-weight:700;margin:0.6em 0 0.3em}
.section-filter input{width:100%;font:inherit;padding:0.4em;min-height:44px;color:var(--ink);background:var(--surface);border:var(--bw) solid var(--edge)}
.section-filter input::placeholder{color:var(--ink-2)}
.article:not(.skimming) .return-to-skim,.skim[hidden],.read-section[hidden]{display:none}
.layout:has(.skimming) .skim{background:var(--ink);color:var(--bg)}
@media screen{
  .article .condensed > :not(.sec-title,.read-section,.try-example,.takeaway){display:none}
  .article > section.condensed{margin-top:1.25em;padding-top:1em;border-top-width:var(--bw)}
  .condensed .sec-title{font-size:1.5em;line-height:1.1;max-width:none;margin-bottom:0.45em}
  .condensed .sec-num{display:inline;margin-right:0.6em;font-size:0.7em}
  .condensed .takeaway{display:block;border:0;border-left:0.4em solid var(--hue);background:transparent;color:var(--ink);padding:0 0 0 0.8em;margin-bottom:0.7em}
}
@media print{.reading-actions,.section-actions,.read-section{display:none!important}}
.path-choices .home-h2{margin:1.15em 0 .6em}
.path-choices .routes{margin:0}
.path-choices .routes:nth-of-type(2){--stripe:var(--hue-7)}
.path-choices .routes:nth-of-type(3){--stripe:var(--hue-8)}
.path-card{--span:6;--span-md:3;margin:0;padding:1.2em;display:flex;flex-direction:column;background:var(--surface);border-top:.45em solid var(--stripe,var(--hue-5))}
.path-card .module-title{display:flex;align-items:center;gap:.5em;text-wrap:balance}
.path-card .sketch{flex:none;width:2.5em;margin:0}
.path-card .quick-links{margin-top:.45em;font-size:.9em}
.path-card .module-title a{min-width:0;overflow-wrap:anywhere}
@container page (width >= 62em){.path-choices .routes:has(> :nth-child(6):last-child) > .path-card{--span:4}}
@container page (width < 24em){.path-card .module-title{display:block}.path-card .sketch{margin-bottom:.35em}}
.path-card .module-title,.path-stage .module-title{font-size:1.55em;line-height:1.15}
.path-card .module-title a{display:flex;gap:.4em;align-items:center}
.path-card .module-title + p{margin:.7em 0 1.2em}
.path-card .label{margin:auto 0 0}
.path-bar a,.path-stage a{display:inline-flex;align-items:center;min-height:44px;font-weight:700}
.path-bar{background:var(--sunk);border-bottom:1px solid var(--rule)}
.path-bar .shell{display:flex;gap:0 1.3em;align-items:center;flex-wrap:wrap;font-size:.9em}
.path-bar .shell > :nth-child(2){margin-right:auto}
.path-guide,.path-picks{padding-block:1.8em}
.path-intro{display:flex;gap:2em;align-items:center;margin-bottom:1.4em}
.path-intro .sketch{width:min(18%,11em);flex:none;margin:0}
.path-intro .title{margin:.2em 0;font-size:clamp(2em,5cqi,3.3em);line-height:1.05}
.path-intro p{max-width:var(--measure);margin:.6em 0}
.path-stage{display:grid;grid-template-columns:1fr 1.6fr;gap:2em;background:var(--surface);margin:var(--gutter) 0;padding:1.4em;border-left:.4em solid var(--hue-5)}
.path-stage:nth-of-type(2){border-color:var(--hue-7)}
.path-stage:nth-of-type(3){border-color:var(--hue-8)}
.path-stage p{margin:0 0 .6em}
.path-stage ol{margin:0;padding-left:1.6em}
.path-stage li{margin:0;padding:.3em 0}
.path-stage li+li{border-top:1px solid var(--rule)}
.path-stage li span{display:block;font-size:.9em;color:var(--ink-2)}
.resume-here::marker{font-weight:bold;color:var(--link)}
.path-picks{border-block:1px solid var(--rule)}
.path-picks .module-title{font-size:1.4em}
.workflow.path-pick{box-shadow:inset .35em 0 var(--hue-5)}
.layout .article .sec[hidden],.toc-list li.excluded,.original-guide[hidden],.path-guide[hidden]{display:none}
.toc-list .optional a .toc-text > span::after{content:" (optional)";font-weight:400;visibility:visible;display:inline}
.sec.optional .sec-title::after{content:" · Optional";font:600 .6em var(--font-body);letter-spacing:0}
.path-note{background:var(--sunk);padding:.7em 1em}
.article .condensed .path-note{display:block}
.path-search{display:flex;gap:.5em;align-items:center;min-height:44px;cursor:pointer}
@container page (width < 46em){
 .path-stage{grid-template-columns:1fr;gap:.8em;padding:1em}
 .path-intro{display:block}
 .path-intro .sketch{width:5em}
 .path-bar .shell{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 .6em;font-size:.85em}
 .path-bar .shell > :nth-child(2){grid-row:2;min-height:44px;display:flex;align-items:center}
 .path-bar .shell > :nth-child(n+3){justify-self:end}
}
.guide-feature{background:color-mix(in srgb,var(--hue-1) 65%,var(--surface))}
.theme-contrast .guide-feature{background:var(--bg);border-block:var(--bw-heavy) solid var(--ink)}
.guide-feature > .shell{align-items:center}
.guide-feature .sketch{--span:4;--span-md:2;width:min(100%,12em);justify-self:center;margin:0}
.guide-intro{--span:7;--span-md:4}
.theme-dark .guide-intro .quick-links a:not(.btn-primary){--link:var(--hover)}
.guide-intro .home-h2{margin-bottom:0.45em}
.guide-intro .label{margin-bottom:0.6em}
@container page (width < 40em){
  .guide-feature .sketch{width:7em}
  .guide-feature > .shell{row-gap:0.8em}
}
.area-grid{row-gap:var(--gutter);margin-bottom:2.4em}
.area-card.module{--span:4;--span-md:3;margin:0;border:0;padding:1.35em 1.2em 0.7em;background:var(--surface);display:flex;flex-direction:column}
.area-card.module::before{top:0}
.area-title.module-title{display:flex;align-items:center;gap:0.42em;font-size:1.5em;line-height:1.1;text-wrap:balance}
.area-title a{display:flex;align-items:center;min-width:0}
.area-title .sketch{width:2.5em;flex:none;margin:0}
.area-card > p{margin:0.75em 0 1em}
.area-card > .label{margin:auto 0 0.25em}
@container page (width >= 40em){
  .area-grid:not(:has(details[open])){grid-auto-rows:1fr}
  .area-grid:has(details[open]){align-items:start}
  .area-card{container:area / inline-size}
  .area-card > .label{min-height:2lh;text-wrap:balance}
  @container area (width < 17em){
    .area-title.module-title{font-size:1.35em}
  }
}
.steps{margin:0;padding-left:1.6em}
.steps li{margin:0;border-top:1px solid var(--rule)}
.steps a{display:flex;align-items:center;min-height:44px;padding:0.45em 0;font-weight:700;line-height:1.35}
.steps li::marker{font-family:var(--font-mono);font-weight:700}
.directory-layout:has(+ .jump) .hero,.directory-layout:has(+ .home-section .routes) .hero{padding-block:1em;border:0}
.home-section:has(.routes){padding-block:1.4em}

/* The first exercise and the optional routes */
.home-hero{padding-block:3em;align-items:center;row-gap:1em}
.welcome{--span:6}
.home-title{margin:0;font:900 4.5em/0.98 var(--font-display);letter-spacing:-0.045em;text-wrap:balance}
.home-lede{font-size:1.18em;line-height:1.5;max-width:24em;margin:1em 0 1.2em}
.welcome .quick-links{margin-top:0.55em}
.coast{height:auto;--start:7;--span:6;width:100%;max-width:32em;justify-self:center}
.sketch{width:6em;aspect-ratio:1;display:block;margin:0 0 1em;background:url(art/puffins.webp) no-repeat;background-size:300% 300%}
.sketch.scene{background-image:url(art/stories.webp)}
.sketch.frame{clip-path:inset(0 0 0 2%)}
/* A visual explanation stays with its controls, even in a narrow reading column. */
.figure.experiment,.figure.concept{container:example / inline-size;border:0;padding:1.25em}
.experiment figcaption,.concept figcaption{display:flex;align-items:center;gap:1em;margin-bottom:1em;line-height:1.45}
.experiment figcaption strong,.concept figcaption strong{display:block;font:800 1.3em/1.1 var(--font-display);letter-spacing:-0.02em}
.experiment figcaption strong{margin-bottom:0.4em}
.experiment figcaption img,.concept figcaption img,.concept figcaption .sketch{flex:none;width:min(24%,7.5em);height:auto;aspect-ratio:1;object-fit:contain;margin:0}
.concept figcaption img,.concept figcaption .sketch{width:min(24%,5em)}
.experiment-controls:not([hidden]){display:flex;flex-wrap:wrap;gap:0.8em 2em}
.experiment-controls fieldset{margin:0;border:0;padding:0;min-width:0}
.experiment-controls legend{font-weight:700;padding:0;margin:0 0 0.25em}
.experiment-controls fieldset>div{display:flex;flex-wrap:wrap;gap:0.4em}
.experiment-controls button{min-width:48px;justify-content:center;padding:0.35em 0.7em}
.experiment-controls [aria-pressed=true]{background:var(--link);color:var(--on-accent);border-color:var(--link)}
.outcome-panel{border-top:1px solid var(--rule);padding-top:1em;margin-top:1em;line-height:1.45;break-inside:avoid}
.case-label{display:block;margin-bottom:0.75em}
.outcome-panel>strong{display:block;font-size:1.1em;line-height:1.2}
.sample-bars{height:9em;display:flex;gap:0.4em;padding:1.4em 0 1.6em;margin:1em 0;position:relative}
.sample-bars::after{content:"";position:absolute;bottom:1.6em;left:0;right:0;border-bottom:2px solid var(--ink)}
.sample-bars>div{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative}
.sample-bars span{display:block;background:var(--link);width:75%;max-width:3em;flex:none}
.sample-bars small{position:absolute;top:100%;margin-top:0.15em;font-size:0.85em}
.ram-meter{display:grid;grid-template-columns:repeat(20,1fr);margin:2em 0 0.6em;height:2.4em;position:relative;background:var(--sunk)}
.ram-meter::after{content:"16 GB";position:absolute;right:20%;bottom:0;height:calc(100% + 1.5em);border-right:3px solid var(--ink);line-height:1.4;padding-right:0.3em}
.ram-Weights{background:#17476b}.ram-Cache{background:#edac3b}.ram-Runtime{background:#b84024}.ram-Free{background:var(--surface);border:1px dashed var(--ink)}
.ram-key,.shade-pair,.release-path,.game-list{display:flex;gap:0.5em 1em;flex-wrap:wrap;align-items:center;margin:0.6em 0 1em}
.ram-key{font-size:0.88em}
.ram-key i,.shade-pair i{display:inline-block;width:0.95em;height:0.95em;margin-right:0.3em;vertical-align:-0.06em}
.release-path{font-weight:700;margin-top:0}
.game-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.5em}
.game-list span{display:grid;justify-items:center;padding:0.5em 0.15em;background:var(--sunk)}
.game-list .shown{background:#b6e6d9;color:#0e2c29;border-bottom:0.25em solid #205952}
.shade-ramp{display:flex;height:3.2em;margin:1em 0}
.shade-ramp span{flex:1}
.shade-pair{font-variant-numeric:tabular-nums}
.shade-pair i{width:1.5em;height:1.5em;vertical-align:-0.35em}
.skill-tree,.token-line,.decision-path{margin:0 0 1em;line-height:1.35}
.skill-tree code,.token-line code{white-space:normal;font-weight:700;overflow-wrap:anywhere;font-family:var(--font-mono);font-size:0.9em}
.skill-tree>div{display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.25em 1em;padding:0.5em 0.6em 0.5em 1.5em;position:relative;margin-left:0.4em}
.skill-tree>div::before{content:"";position:absolute;left:0;top:0;width:1em;height:1.1em;border-left:2px solid var(--ink);border-bottom:2px solid var(--ink)}
.skill-tree>div:not(:last-child)::after{content:"";position:absolute;left:0;top:1.1em;bottom:0;border-left:2px solid var(--ink)}
.token-line,.decision-path{display:grid;gap:0.3em;justify-items:center;text-align:center}
.token-line>strong{font-size:1.35em}
.token-line>div,.decision-path>div{display:flex;flex-wrap:wrap;justify-content:center;gap:0.5em}
.token-line>div>span{display:grid;gap:0.35em}
.token-line code,.decision-path>div span,.decision-path strong{padding:0.55em;background:#b6e6d9;color:#0e2c29}
.token-line>div>span:nth-child(even) code,.decision-path strong{background:#ffe09f;color:#312311}
@media screen{
  .experiment:has(.experiment-controls:not([hidden])) :is(.case-label,.experiment-copy){display:none}
}
@media print{
  .experiment-controls{display:none}
  .outcome-panel[hidden]{display:block}
  .experiment,.concept{print-color-adjust:exact}
}
@container example (width < 24em){
  .experiment figcaption,.concept figcaption{display:block}
  .experiment figcaption img,.concept figcaption img,.concept figcaption .sketch{float:right;margin:0 0 0.6em 0.6em}
  .experiment-controls,.concept figcaption+div{clear:both}
  .sample-bars{font-size:0.85em;gap:0.1em}
  .game-list{grid-template-columns:1fr}
  .game-list span{display:flex;justify-content:space-between;padding-inline:0.5em}
  .skill-tree>div{display:grid;grid-template-columns:minmax(0,1fr)}
}
@container page (width < 34em){.figure.experiment,.figure.concept{padding:0.8em}}
.figure.shelf{container:shelf / inline-size;border:0;padding:1.3em}
.shelf figcaption{font:800 1.45em/1.1 var(--font-display);letter-spacing:-0.025em}
.shelf-steps{display:grid;gap:1em;margin-top:1.2em}
.shelf-step{display:grid;grid-template-columns:1fr 1fr;gap:1.3em;align-items:start;break-inside:avoid}
.shelf-scene{line-height:1.46}
.shelf-scene img{display:block;width:68%;height:auto;margin:0 auto 0.7em}
.shelf-scene strong{display:block;font:800 1.18em/1.16 var(--font-display);margin:0.3em 0 0.4em}
.shelf-meter{font-size:0.87em;font-variant-numeric:tabular-nums}
.shelf-total{margin-bottom:0.55em}
.budget-stack{line-height:1.12;position:relative;display:grid;grid-template-rows:repeat(17,1.45em);grid-template-columns:minmax(0,1fr)}
.budget-stack::after{position:absolute;content:"";inset:0 0 calc(100% / 17);border:2px solid var(--ink);border-bottom-width:3px;pointer-events:none}
.budget-stack div{display:flex;gap:0.4em;justify-content:space-between;align-items:center;padding:0 0.6em;border-top:1px solid var(--surface);background:var(--sunk)}
.budget-stack .budget-rules{background:#143554;color:#fff}
.budget-stack .budget-chat{background:#ffcc66;color:#171202}
.budget-stack .budget-notes{background:#a7ded6;color:#102622}
.budget-stack .budget-report{background:#ff9e80;color:#271407}
.over-budget .budget-report{position:relative;padding-bottom:1.45em}
.over-budget .budget-report::after{content:"500 over limit";position:absolute;inset:auto 0 0;background:#912b17;color:#fff;line-height:1.45;text-align:center;font-weight:700}
.shelf-nav:not([hidden]){display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5em;border-top:1px solid var(--rule);padding-top:0.85em;margin-top:0.8em}
.shelf-nav button{min-width:48px}
.shelf-nav button[disabled]{visibility:hidden}
.reader .shelf-nav .btn{justify-content:center;padding:0.45em 0.75em;min-height:48px}
@media screen{
  .shelf:has(.shelf-nav:not([hidden])) .shelf-step{grid-area:1/1}
  .shelf-step[hidden]{display:grid;visibility:hidden}
}
@container shelf (width < 32em){
  .shelf-step{grid-template-columns:1fr;gap:0.75em;grid-template-rows:1fr auto}
  .shelf-scene img{width:29%;float:right;margin:0 0 0.3em 0.6em}
  .shelf-meter{font-size:0.82em}
  .shelf-nav:not([hidden]){font-size:0.9em}
  .shelf-nav .btn-line{padding:0.35em}
}
@container shelf (width < 16em){
  .shelf-nav:not([hidden]){display:grid;grid-template-columns:1fr}
  .shelf-nav .btn{grid-row:1}
  .budget-stack{grid-template-rows:repeat(17,1.65em)}
  .over-budget .budget-report::after{line-height:1.65}
}
@container page (width < 34em){.figure.shelf{padding:0.8em}}
@media print{
  .shelf-nav:not([hidden]){display:none}
  .shelf-step[hidden]{display:grid}
  .budget-stack{print-color-adjust:exact}
}
.worked-example{display:grid;grid-template-columns:28% minmax(0,1fr);gap:1.4em;align-items:center;border:0}
.worked-example img{width:100%;height:auto;aspect-ratio:1;object-fit:contain}
.worked-example strong{display:block;margin-bottom:0.5em;font:800 1.22em/1.16 var(--font-display);letter-spacing:-0.02em}
@container page (width < 34em){
  .worked-example{grid-template-columns:1fr;gap:0.85em;padding:1em}
  .worked-example img{width:7em;justify-self:center}
}
.storyboard{border:0;container:story / inline-size}
.storyboard ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.1em;padding:0;margin:0;list-style:none}
.storyboard li{margin:0;line-height:1.5;font-size:0.92em}
.storyboard .sketch{width:min(100%,10em);margin:0 auto 0.8em}
@container story (width < 30em){
  .storyboard ol{grid-template-columns:1fr}
  .storyboard li{display:grid;grid-template-columns:30% 1fr;align-items:center;gap:1em}
  .storyboard .sketch{margin:0}
}
@container story (width < 14em){
  .storyboard li{display:block}
  .storyboard .sketch{margin:0 auto 0.5em;width:6em}
}
.module-hero,.directory-hero{border:0;padding-block:1em 1.5em}
.module-hero .title,.directory-hero .title{font-size:clamp(2.1em,5.5cqi,3.4em);line-height:1.05;max-width:18em}
.hero:has(> .sketch){display:grid;grid-template-columns:minmax(0,1fr) min(19%,12em);column-gap:1.25em}
.hero:has(> .sketch) > :not(.sketch){min-width:0;grid-column:1}
.hero > .sketch{grid-column:2;grid-row:1 / -1;align-self:center;width:100%;margin:0}
.skill-examples ul{margin:0;padding:0;list-style:none;max-width:var(--measure);display:grid;column-gap:1.5em;grid-template-columns:repeat(auto-fit,minmax(min(100%,16em),1fr))}
.skill-examples li{margin:0;border-top:1px solid var(--rule)}
.skill-examples a{padding-block:0.5em}
.hero > .sketch.workshop{background:none;height:auto;aspect-ratio:3/2}
.hero:has(> .sketch) .eyebrow::before{display:none}
@container page (width >= 40em){
  .hero:has(> .sketch){grid-template-rows:repeat(8,auto)}
  .hero:has(> .workshop){grid-template-columns:minmax(0,1fr) 29%}
}
@container page (width < 40em){
  .hero > .sketch{width:3.6em;grid-row:2;margin-block:0.35em}
  .hero:has(> .sketch){grid-template-columns:minmax(0,1fr) auto;column-gap:0.6em}
  .hero:has(> .sketch) > :not(.sketch){grid-column:1/-1}
  .hero:has(> .sketch) > .crumbs{grid-row:1}
  .hero:has(> .sketch) > p.label,.hero:has(> .sketch):not(:has(> p.label)) > .title{grid-column:1;grid-row:2;align-self:center}
  .hero:has(> .sketch) > .route-progress:not([hidden]){grid-row:3}
  .hero:has(> .sketch) > p.label{margin:0}
  .hero:has(> .sketch) > .hero-meta{margin-top:1em}
}
.entry{padding:1.3em;border:0;box-shadow:none}
.entry:hover{outline:2px solid var(--link)}
.choices{background:var(--sunk)}
.home-section{border-top:1px solid var(--rule);padding-block:2.4em}
.home-section .home-h2{font-size:2.25em;line-height:1.1}
.more summary,.step-actions a,.activity-head a{cursor:pointer;min-height:44px;font-weight:700;color:var(--link);padding-block:0.55em}
.more summary:hover{text-decoration:underline}
.more summary{line-height:1.4}
.route-reader a,.step-actions a,.activity-head a{display:inline-flex;align-items:center;gap:0.5em}
.part-card,.learn-card,.workflow:not([hidden]){border:0}
.module-hero .title{margin-top:0.2em}
@container page (width >= 40em){
 .entry-grid{grid-auto-rows:1fr}
}
.activity{display:none}
.activity:target{display:block;max-width:40em;padding-block:1em;scroll-margin-top:5em}
main:has(.activity:target) > .home-section{display:none}
main:has(.activity:target) > .directory-layout{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);padding:0}
main:has(.activity:target) > .directory-layout .hero > :not(h1){display:none}
.activity .title{font-size:2.25em;line-height:1.1;max-width:none}
.activity .sketch{margin:1.2em auto;width:7em}
.activity-head,.step-actions{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.2em 1em}
.step-actions .btn-primary{margin-left:auto}
.progress-line{display:flex;gap:0.4em;margin-top:0.3em}
.progress-line span{height:0.3em;flex:1;background:var(--rule)}
.progress-line .done{background:var(--link)}
.practice{border-left:0.35em solid var(--hue-4);padding:1em 1.35em;margin:1.2em 0;background:var(--surface)}
.practice h3{font-size:1.25em;margin:0}
.practice p{margin:0.4em 0}
.practice blockquote{margin:0.65em 0;padding:0.75em;background:var(--sunk)}
.further{margin-top:1.4em;border-top:1px solid var(--rule)}
@container page (width < 62em){
  .home-title{font-size:3.45em}
  .home-hero{padding-block:1.5em}
  .welcome{--span-md:3}
  .coast{--span-md:3}
}
@container page (width < 40em){
  .home-hero{row-gap:0.5em}
  .home-title{font-size:2.6em}
  .coast{grid-row:1;max-width:17em}
  .welcome .start{font-size:1em}
  .home-section .home-h2,.activity .title{font-size:1.8em}
  .practice{padding:0.7em 1em}
  .home-lede{font-size:1.08em;margin:0.8em 0}
  .entry .sketch{width:4em}
}
/* One uninterrupted reading column. The index and the other lessons open on demand. */
.layout{max-width:calc(var(--measure) + var(--margin)*2);row-gap:1em}
.layout .hero{--start:1;--span:12;border:0;padding-bottom:0}
.layout .title{max-width:none;font-size:2.8em;line-height:1.05}
.layout .hero-meta{margin:0.3em 0 0.8em}
.layout .hero .eyebrow::before{height:0.25em}
.layout .lesson-summary{margin-top:0.85em}
.layout .reading-actions{margin-top:1em}
.layout .toc-toggle{background:transparent;border:0;border-block:1px solid var(--rule);padding-inline:0.25em;color:var(--link)}
.layout .toc-toggle:hover{background:var(--sunk)}
.layout .sec-title{font-size:2em;line-height:1.1;max-width:none}
.layout .sec-num{font-size:0.52em;font-family:var(--font-mono);color:var(--ink-2)}
.layout .sec-numbered>.sketch{width:5em;float:right;margin:0 0 0.75em 1em}
.layout .sec-numbered>.sketch ~ .plain{clear:both}
.layout .sec-numbered:not(.condensed):has(.storyboard,.concept)>.sketch{display:none}
.layout .sec{border-top-width:1px;border-color:var(--rule);margin-top:2.4em;padding-top:2em}
.layout .sec:first-child{margin-top:0;padding-top:0.6em;border:0}
.layout .article .condensed{margin-top:1em;padding-top:1em}
.layout .condensed .sec-title{font-size:1.45em}
.layout .plain{border:0;border-left:0.4em solid var(--hue);background:var(--surface);color:var(--ink);padding:1em 1.3em;margin-bottom:1.5em}
.reader .layout .plain a{color:var(--link)}
.layout .plain-who{border-color:var(--rule);border-width:1px}
.layout .section-actions{font-size:0.86em}
.layout .myth{padding:0.9em 1.15em;border:0;margin:0.8em 0}
.layout .myth-claim{font-size:1.25em;line-height:1.25;margin:0 0 0.3em}
@container page (width < 40em){
 .layout .title{font-size:2.1em}
 .layout .sec-title{font-size:1.65em}
 .layout .reading-actions{gap:0.35em 1em}
 .layout .plain{padding:0.85em}
}


.layout .sec-numbered.condensed > .sketch{display:block;float:right;margin:0 0 0.6em 1em;width:4.75em}
.layout .sec.condensed{display:flow-root}
.layout .condensed:not(.sec-numbered){margin-top:0.3em;padding:0.1em 0;border:0}
.layout .condensed:not(.sec-numbered) .sec-title{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.layout .condensed .read-section{padding-inline:0.2em;border:0;background:transparent;color:var(--link);text-decoration:underline;text-underline-offset:0.18em}
.try-example{display:none}
@media screen{.condensed .try-example{display:inline-flex;align-items:center;min-height:48px;font-weight:700;margin-left:1em}}
.layout .read-section::after{content:" ↓"}
.layout .read-section:hover{background:var(--sunk)}
.layout .skimming .takeaway{border:0;padding:0;margin-bottom:0.25em}
.layout .skimming .sec:not(.condensed) .takeaway{display:none}
.layout:has(.skimming) .skim{background:var(--link);border-color:var(--link);color:var(--on-accent)}
.layout:has(.skimming) .skim:hover{background:var(--ink);color:var(--bg)}
.workflow-section .home-h2{display:flex;align-items:center;gap:0.5em;overflow-wrap:anywhere}
.external-note{--span:9}
.external-note .quick-links{margin-bottom:.5em}
@container page (width < 32em){#self-improvement .home-h2{display:block}#self-improvement .home-h2 .sketch{margin-bottom:.5em}}
.workflow-section .home-h2 .sketch{width:2em;flex:none;margin:0}
.workflow:not([hidden]){border:0}
.entry .sketch{margin-left:0}
@container page (width < 30em){
 .layout .sec-numbered.condensed > .sketch{float:none;width:3.8em;margin:0 0 0.7em}
}
@media print{.layout .condensed .sec-title{position:static!important;clip-path:none!important;width:auto!important;height:auto!important}}
/* Decoration: the technical marks in decor.mjs. Two rules hold it, and the
   audit's decor check holds them both. A mark never sits behind text, so
   nothing here changes what any word is drawn on; and a mark never says
   anything, so the high contrast theme and forced colours drop the lot and
   the guide reads the same without it. The marks are drawn in --mark, which
   the contrast gate holds to the same quiet window as a module's hue. */
.decor{color:var(--mark);pointer-events:none;-webkit-user-select:none;user-select:none}
.decor-mark{display:block;color:inherit;overflow:visible}
.decor-ring{width:2.2em;height:2.2em}
.decor-steps{width:2em;height:2em}
.decor-chevrons{width:2.6em;height:0.9em}
.decor-bars{width:4.4em;height:1.1em}
.decor-bars.is-vertical{width:1.1em;height:4.4em}
.decor-dots{width:4.4em;height:1.1em}
.decor-code{width:4.6em;height:0.8em}
.decor-code text{font-family:var(--font-mono);font-weight:700}
.decor-row{display:flex;align-items:center;gap:0.8em}
/* The hairline that fills whatever length is left. It is a gradient rather
   than a drawing, so it stretches without turning a circle into an egg. */
.decor-ticks{display:block;color:inherit}
.decor-ticks.is-flex{flex:1 1 2em;min-width:1em;height:0.9em;background:
  repeating-linear-gradient(to right,currentColor 0 1px,transparent 1px 0.55em) center bottom/100% 0.45em no-repeat,
  linear-gradient(currentColor,currentColor) left bottom/100% 1px no-repeat}
.decor-ticks.is-wide{flex:none;width:100%;height:0.9em;background:
  repeating-linear-gradient(to right,currentColor 0 1px,transparent 1px 0.55em) center bottom/100% 0.45em no-repeat,
  linear-gradient(currentColor,currentColor) left bottom/100% 1px no-repeat}
.decor-ticks.is-vertical{flex:1 1 2em;min-height:1em;width:0.9em;background:
  repeating-linear-gradient(to bottom,currentColor 0 1px,transparent 1px 0.55em) right center/0.45em 100% no-repeat,
  linear-gradient(currentColor,currentColor) right top/1px 100% no-repeat}

/* A strip: a band of marks in a row of its own, so nothing is beside it and
   nothing is behind it. */
.decor-strip{--span:12;display:flex;align-items:center;gap:0.9em;height:2.6em}
.decor-strip .decor-code{margin-left:auto}
.decor-strip-wrap{margin-top:5em}
.decor-strip-wrap + .site-footer{margin-top:1.4em}
/* Below the point where the grid folds to one column there is no room for a
   run of marks, so the strip keeps the hairline and the ring alone. */
@container page (width < 40em){
  .decor-strip{height:2.2em}
  .decor-strip .decor-bars,.decor-strip .decor-dots,.decor-strip .decor-chevrons{display:none}
}

/* The tag: pinned to the top right of a hero, on the line the breadcrumbs or
   the kicker leave empty. It goes once the page is narrow enough that the
   line might fill, which is well before it could reach the words. */
.home-hero,.hero{position:relative}
.decor-tag{position:absolute;top:2.5em;right:var(--margin);display:flex;align-items:center;gap:0.7em}
.decor-tag .decor-ring{width:1.6em;height:1.6em}
.decor-tag .decor-bars{width:3.2em;height:0.9em}
@container page (width < 62em){.decor-tag{display:none}}

/* The reticle: the mark that registers a part's number, in the three columns
   the number has to itself. It goes when the number does. */
.decor-reticle{display:flex;flex-direction:column;align-items:flex-start;gap:1em;margin-top:2.6em}
.decor-reticle .decor-ring{width:4.4em;height:4.4em}
.decor-reticle .decor-chevrons{width:3em;height:1em}

/* The rails: a column of marks in each margin, shown only where the page is
   wide enough that they stand clear of the shell. They are fixed, so they
   stay with the reader as a drawing's border would. */
.decor-rail{position:fixed;top:0;bottom:0;width:2.6em;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding-block:2.4em;z-index:0}
.decor-rail.is-left{right:calc(50vw + 40em + 0.5em)}
.decor-rail.is-right{left:calc(50vw + 40em + 0.5em)}
@container page (width < 87em){.decor-rail{display:none}}

/* High contrast keeps to black, white, cyan and yellow, and nothing here
   carries meaning, so it draws none of it; forced colours do the same. */
.theme-contrast .decor{display:none}
@media (forced-colors:active){.decor{display:none}}

/* Windows high contrast and other forced colours: keep edges and rings. */
@media (forced-colors:active){
  .calc-bar-after{background:CanvasText;forced-color-adjust:none}
  .calc-bar-now,.calc-days,.calc-result{border-color:CanvasText}
  .tl-plot i,.tl-key.is-mark,.tl-key.is-flagship,.tl-key.is-other{forced-color-adjust:none;background:CanvasText;box-shadow:0 0 0 1px Canvas}
  .tl-plot i.is-out{background:GrayText}
  .tl-plot i.is-on{background:Highlight;box-shadow:0 0 0 2px CanvasText}
  :is(.ability-picker,.year-picker,.scale-picker) .choice:has(input:checked){forced-color-adjust:none;background:Highlight;color:HighlightText}
  .header-btn,.choice,.btn-line,.toc-toggle,.deep-state,.pager-link,.part-card,.learn-card,.flow-box,.plain,.deep,.myth,.figure,.setting,.parts-item,.path-card,.legend li{border-color:CanvasText}
  .reader :focus-visible{outline-color:Highlight}
  .seq-step{border-bottom-color:CanvasText}
}
@container page (width < 22em){
 .path-bar .shell{display:flex;flex-wrap:wrap;gap:0 .8em;font-size:.82em}
 .path-bar .shell > :first-child{width:100%}
 .path-bar .shell > :nth-child(2){width:100%;min-height:0;margin-bottom:.2em}
 .path-intro .title{font-size:1.45em}
 .path-guide,.path-bar,.path-card,.workflow-section,.entry{overflow-wrap:anywhere}
 .path-stage,.path-card{padding:.7em}
 .path-card .module-title,.path-stage .module-title{font-size:1.15em}
 .path-card .module-title a,.path-stage a,.path-guide .quick-links a,.entry a,.workflow-section .home-h2{display:block}
 .workflow-section .home-h2 .sketch{margin-bottom:.4em}
 .hero.directory-hero:has(> .sketch) > .sketch{grid-row:2;grid-column:1/-1}
 .hero.directory-hero:has(> .sketch):not(:has(> p.label)) > .title{grid-row:3;grid-column:1/-1}
}
@media (prefers-reduced-motion:reduce){.reader *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
@media print{.site-header,.lesson-nav,.lesson-rail,.workflow-search,.toc,.pager,.site-footer,.skip-link,.decor{display:none}.deep-body[hidden]{display:block}.reader{background:#fff;color:#000}}
`;
}
