// The model directory's markup: the filters, the table and a details panel
// for each model.
//
// Everything is in the HTML the build writes. The table is whole before any
// script runs, and each model's details are a native <details>, so a reader
// with JavaScript off still gets every model and everything known about it.
// What src/reader.js adds is the searching and filtering, which are a
// convenience over a list that is already complete.

import { dateWords } from './dates.mjs';
import { esc, longDate, longMonth, smartPlain } from './inline.mjs';
import { ICONS, shareIcons } from './icons.mjs';
import {
  CAPABILITIES,
  ACCESS,
  STATUS,
  VIEWS,
  comingDates,
  datesTitle,
  dateSays,
  modelFacts,
  modelId,
} from './models.mjs';
import { drawable, parameters, pictures, yearsOf } from './timeline.mjs';

const cap = (key) => ICONS[`cap${key === '3d' ? '3d' : key[0].toUpperCase() + key.slice(1)}`];
const access = (key) => ICONS[`access${key[0].toUpperCase() + key.slice(1)}`];

// One checkbox. Its words are the label, so a filter is never a colour or an
// icon alone, and the icon beside it is hidden from a screen reader.
function choice(group, value, label, icon) {
  const id = `filter-${group}-${value}`;
  return `<label class="choice filter-choice" for="${id}"><input type="checkbox" id="${id}" name="${group}" value="${value}">${
    icon ? icon : ''
  }<span class="choice-label">${esc(label)}</span></label>`;
}

// How many providers have a box of their own. A box for every one would be
// hundreds to tab through, and a panel many screens long on a phone, so the
// ones with the most models have a box and the search finds the rest.
const PROVIDER_BOXES = 25;

function filters(dir) {
  const tally = new Map(dir.providers.map((p) => [p, 0]));
  for (const m of dir.models) tally.set(m.provider, tally.get(m.provider) + 1);
  const boxed = [...dir.providers]
    .sort((a, b) => tally.get(b) - tally.get(a) || a.localeCompare(b))
    .slice(0, PROVIDER_BOXES)
    .sort();
  const rest = dir.providers.length - boxed.length;
  const providers = boxed.map((p) => choice('provider', p.toLowerCase().replace(/[^a-z0-9]+/g, '-'), p, '')).join('');
  const others = rest
    ? `<p class="filter-rest">These ${boxed.length} have the most models. For any of the other ${rest} providers, type its name in the search box.</p>`
    : '';
  const kinds = Object.entries(ACCESS)
    .map(([key, a]) => choice('access', key, a.label, access(key)))
    .join('');
  const does = dir.capabilities.map((key) => choice('does', key, CAPABILITIES[key].label, cap(key))).join('');
  const states = dir.statuses.map((key) => choice('status', key, STATUS[key], '')).join('');
  // On a narrow screen the filters are taller than the window, so they fold
  // away behind a summary. It is open in the markup, so a reader without
  // JavaScript gets them whatever the width; reader.js closes it only where
  // the stylesheet shows the summary, which keeps the width in one place.
  return `<details class="filter-panel" open><summary class="filter-toggle"><span>Search and filter</span>${
    ICONS.chevron
  }</summary><form class="filters" id="model-filters"><fieldset class="filter-group filter-search"><legend class="setting-legend label">Search</legend><div class="search-field">${
    ICONS.search
  }<label class="sr-only" for="model-search">Search models by name or provider</label><input type="search" id="model-search" name="search" placeholder="Model or provider" autocomplete="off"></div></fieldset><fieldset class="filter-group"><legend class="setting-legend label">How you get it</legend><div class="choices">${kinds}</div></fieldset><fieldset class="filter-group"><legend class="setting-legend label">What it does</legend><div class="choices">${does}</div></fieldset><fieldset class="filter-group filter-providers"><legend class="setting-legend label">Still current</legend><div class="choices">${states}</div></fieldset><fieldset class="filter-group filter-providers"><legend class="setting-legend label">Provider</legend><div class="choices">${providers}</div>${others}</fieldset><div class="filter-actions"><button type="reset" class="btn-line">${
    ICONS.reset
  }<span>Clear the filters</span></button></div></form></details>`;
}

// A long name run together, as EmbeddingGemma is, breaks where its words meet
// if a narrow column has to break it at all.
const soft = (text) => esc(text).replace(/[A-Za-z]{12,}/g, (word) => word.replace(/([a-z])(?=[A-Z])/g, '$1<wbr>'));

// What a model does. In a row it is icons alone, so a reader can take a
// column of them in at a glance; each carries its name for a screen reader
// and as a tooltip, and the details panel spells them all out in words. An
// icon with no name anywhere would be a column nobody could read.
function doesCell(m) {
  return `<ul class="does does-icons" role="list">${m.does
    .map(
      (key) =>
        `<li class="does-item" title="${esc(CAPABILITIES[key].label)}">${cap(key)}<span class="sr-only">${esc(
          CAPABILITIES[key].label,
        )}</span></li>`,
    )
    .join('')}</ul>`;
}

// The same, named, for the details panel.
function doesNamed(m) {
  return `<ul class="does does-named" role="list">${m.does
    .map((key) => `<li class="does-item">${cap(key)}<span>${esc(CAPABILITIES[key].label)}</span></li>`)
    .join('')}</ul>`;
}

function row(m, i, checked) {
  const id = `model-${i}`;
  const kind = ACCESS[m.access];
  const label = (text) => `<span class="cell-label">${text}</span>`;
  // The control sits in the model's own row, and what it opens is a row of
  // its own beneath, spanning every column. A table cannot nest one row
  // inside another, so the two are joined by id rather than by containment.
  //
  // The panel is open in the markup and shut by src/reader.js on load, so a
  // reader without JavaScript gets every model's notes rather than a button
  // that does nothing.
  return `<tr class="model-row" id="${modelId(m.name)}" data-name="${esc(m.name.toLowerCase())}" data-provider="${esc(
    m.provider.toLowerCase(),
  )}" data-access="${m.access}" data-status="${m.status}" data-does="${esc(m.does.join(' '))}" data-released="${m.released}" data-count="${
    parameters(m.size) ?? ''
  }"${m.flagship ? ' data-flagship' : ''}>
<th scope="row" class="model-name">${label('Model')}<span class="model-name-text">${soft(m.name)}</span></th>
<td class="model-provider">${label('Provider')}${soft(m.provider)}</td>
<td class="model-access">${label('How you get it')}<span class="access-mark">${access(m.access)}<span>${esc(
    kind.label,
  )}</span></span></td>
<td class="model-size">${label('Size')}${esc(m.size)}</td>
<td class="model-released">${label('Released')}${esc(longMonth(m.released))}</td>
<td class="model-state is-${m.status}">${label('Status')}${esc(STATUS[m.status])}</td>
<td class="model-does">${label('What it does')}${doesCell(m)}</td>
<td class="model-more"><button type="button" class="model-toggle" aria-expanded="true" aria-controls="${id}"><span>Details<span class="sr-only">: ${esc(
    m.name,
  )}</span></span>${ICONS.chevron}</button></td>
</tr>
<tr class="model-extra" id="${id}">
<td colspan="8"><div class="model-body grid-12">
<div class="model-col model-col-notes"><p class="model-notes">${esc(m.notes)}</p></div>
<div class="model-col model-col-does"><p class="model-fact-label">What it does</p>${doesNamed(
    m,
  )}<p class="model-fact-label model-released-label">Released</p><p class="model-released-value">${esc(
    longMonth(m.released),
  )}</p><p class="model-fact-label model-released-label">Checked</p><p class="model-released-value">${esc(
    checked,
  )}</p></div>
<div class="model-col model-col-facts"><dl class="model-facts">${modelFacts(m)
    .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)
    .join('')}</dl><p class="model-source"><a href="${esc(
    m.source,
  )}" target="_blank" rel="noopener noreferrer" class="ext">Where this came from<span class="sr-only"> for ${esc(
    m.name,
  )} (opens in a new tab)</span>${ICONS.external}</a></p></div>
</div></td>
</tr>`;
}

// The choice of view. It is hidden until src/reader.js shows it, because
// without the script every view is on the page, one after another, and there
// is nothing to choose.
function picker(dir) {
  return `<fieldset class="view-picker" hidden><legend class="setting-legend label">Show the models</legend><div class="choices">${VIEWS.map(
    (key, i) =>
      `<label class="choice"><input type="radio" name="view" value="${key}"${
        i ? '' : ' checked'
      }><span class="choice-label">${esc(dir.views[key].choice)}</span></label>`,
  ).join('')}</div></fieldset>`;
}

// The choice of ability, one at a time. The filters can ask for a model that
// does two things at once; this is the quicker question, asked next to the
// picture it changes, and the two are kept in step.
function abilityPicker(dir) {
  const button = (key, label, icon) =>
    `<label class="choice"><input type="radio" name="ability" value="${key}"${
      key === 'all' ? ' checked' : ''
    }>${icon}<span class="choice-label">${esc(label)}</span></label>`;
  return `<fieldset class="ability-picker" hidden><legend class="setting-legend label">What they do</legend><div class="choices">${button(
    'all',
    'Everything',
    '',
  )}${dir.capabilities.map((key) => button(key, CAPABILITIES[key].label, cap(key))).join('')}</div></fieldset>`;
}

// The choice of year, which every view follows, and of how the picture of
// sizes measures them, which only that picture has. The years belong to the
// filters' form, wherever they stand on the page, so that clearing the filters
// goes back to all of them.
const years = (dir) =>
  `<fieldset class="year-picker" hidden><legend class="setting-legend label">Year</legend><div class="choices">${[
    'all',
    ...yearsOf(dir),
  ]
    .map(
      (year, i) =>
        `<label class="choice"><input type="radio" name="year" value="${year}" form="model-filters"${
          i ? '' : ' checked'
        }><span class="choice-label">${i ? year : 'All'}</span></label>`,
    )
    .join('')}</div></fieldset>`;

const scales = `<fieldset class="scale-picker" hidden><legend class="setting-legend label">Scale</legend><div class="choices">${Object.entries(
  { tenfold: 'Tenfold steps', even: 'Even steps', middle: 'Against the median' },
)
  .map(
    ([key, label], i) =>
      `<label class="choice"><input type="radio" name="scale" value="${key}"${
        i ? '' : ' checked'
      }><span class="choice-label">${label}</span></label>`,
  )
  .join('')}</div></fieldset>`;

// Everything the pictures are drawn from, to take away. A spreadsheet opens
// the first, and a program reads the second.
const take = (dir) =>
  `<div class="model-take"><p class="label" id="model-take">Download the data</p><a class="btn-line" href="models.csv" download="ai-models.csv" aria-describedby="model-take">${ICONS.arrowDown}<span>CSV</span><span class="sr-only"> of all ${dir.models.length} models</span></a><a class="btn-line" href="models.json" download="ai-models.json" aria-describedby="model-take">${ICONS.arrowDown}<span>JSON</span><span class="sr-only"> of all ${dir.models.length} models</span></a></div>`;

// What the directory says about itself. The first paragraph opens the page.
// The rest sits between the pictures and the list, so that it is read after a
// picture and before the list, and neither pushes the other down the page.
const notes = (dir) =>
  dir.about.length > 1
    ? `<section class="directory-notes" aria-labelledby="directory-notes"><h2 class="tl-heading" id="directory-notes">About this directory</h2>${dir.about
        .slice(1)
        .map((p) => `<p>${esc(smartPlain(p))}</p>`)
        .join('')}</section>`
    : '';

// The dates makers have announced, each with the models it falls on. It stays
// open, as the author chose, and each model leads to its row in the list.
function dates(dir) {
  const rows = comingDates(dir);
  if (!rows.length) return '';
  const days = [...new Set(rows.map((r) => r.on))].map((on) => {
    const said = rows
      .filter((r) => r.on === on)
      .map(
        (r) =>
          `<li data-what="${r.what}"><a href="#${modelId(r.model.name)}">${esc(r.model.name)}</a>, ${esc(dateSays(r))}</li>`,
      )
      .join('');
    return `<li data-on="${on}"><time datetime="${on}">${dateWords(on)}</time><ul role="list">${said}</ul></li>`;
  });
  return `<section class="directory-dates" aria-labelledby="directory-dates"><h2 class="tl-heading" id="directory-dates">${esc(
    datesTitle(dir),
  )}</h2><p>${esc(smartPlain(dir.dates.about))}</p><ol class="dated" role="list">${days.join('')}</ol></section>`;
}

// Which model a mark is, said in words, and a slider that walks through them
// in the order they came out. The slider is what makes a picture of several
// hundred marks one stop on the keyboard rather than several hundred, and it
// is hidden until the script that works it is there.
const readout = `<div class="tl-readout" hidden><label class="tl-walk"><span class="label">Walk through time</span><input type="range" id="tl-slider" min="1" max="1" value="1" step="1"></label><p class="tl-said"><strong class="tl-model">Point at a mark, or move the slider</strong><span class="tl-facts">to see which model it is.</span></p><button type="button" class="btn-line tl-open" hidden><span>Open in the list</span></button></div>`;

export function directory(dir) {
  const rows = dir.models.map((m, i) => row(m, i, longDate(dir.checked))).join('');
  const picture = pictures(dir);
  const models = drawable(dir);
  const section = (key, inside) =>
    `<section class="model-view" id="by-${key}" data-view="${key}" aria-labelledby="view-${key}">${inside}</section>`;
  const list = `<h2 class="tl-heading" id="view-list" tabindex="-1">${esc(
    dir.views.list.title,
  )}</h2><div class="tl-intro grid-12"><p class="tl-about">${esc(
    smartPlain(dir.views.list.about),
  )}</p></div><div class="table-wrap"><table class="data models" role="table" aria-labelledby="directory-title"><thead role="rowgroup"><tr role="row"><th scope="col">Model</th><th scope="col">Provider</th><th scope="col">How you get it</th><th scope="col">Size</th><th scope="col">Released</th><th scope="col">Status</th><th scope="col">What it does</th><th scope="col"><span class="sr-only">Details</span></th></tr></thead><tbody role="rowgroup">${rows}</tbody></table></div>`;
  return shareIcons(
    `${picker(dir)}${filters(dir)}${abilityPicker(dir)}${years(dir)}${scales}<p class="model-count" role="status" aria-live="polite" data-total="${
      dir.models.length
    }">Showing all ${dir.models.length} models.</p>${take(
      dir,
    )}<p class="model-none" hidden>No model matches those filters.</p><div class="tl-views">${VIEWS.filter(
      (key) => key !== 'list',
    )
      .map((view) => section(view, picture(models, { view })))
      .join('')}${readout}</div>${notes(dir)}${dates(dir)}${section('list', list)}`,
  );
}
