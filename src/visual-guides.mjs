// Pre-render the small set of possible outcomes. A reader without JavaScript
// can compare them in order, and the printed guide includes the same evidence.
import { esc } from './inline.mjs';
import { sketch } from './journey.mjs';

function picture(name) {
  return `<img alt="" loading="lazy" width="360" height="360" src="art/examples/${name}.webp">`;
}

const prompts = {
  'review-queue':
    'Start with an empty queue on Monday. What happens if the team writes changes faster but reviews them at the same rate?',
  memory: 'The runtime always needs 2 GB. Try keeping a longer conversation in memory without changing the model.',
  versions: 'The old site accepts extra fields. Which project can you release first without emptying the Touch list?',
  chart: 'The bars show four months of sales. Predict the increase, then try each baseline.',
  quantisation:
    'Round two values to the nearest available shade between 0 and 1. At which setting do the two values merge?',
};
function experiment(name, title, intro, choices, outcome, defaults = []) {
  const controls = choices
    .map(
      ([label, ...options], group) =>
        `<fieldset><legend>${label}</legend><div>${options.map((option, i) => `<button type="button" class="btn-line" aria-pressed="${i === (defaults[group] ?? 0)}">${option}</button>`).join('')}</div></fieldset>`,
    )
    .join('');
  const states = choices.reduce(
    (states, [, ...options]) => states.flatMap((values) => options.map((option) => [...values, option])),
    [[]],
  );
  return `<figure id="try-${name}" class="figure experiment">
    <figcaption>${picture(name)}<div><strong>${title}</strong>${prompts[name]}</div></figcaption><div class="experiment-copy">${esc(intro)}</div>
    <div class="experiment-controls" hidden>${controls}</div>
    <div class="outcomes">${states.map((values) => `<div class="outcome-panel"><b class="case-label">${values.map((v, i) => choices[i][0] + ' · ' + v).join(' / ')}</b>${outcome(...values)}</div>`).join('')}</div>
  </figure>`;
}

function columns(labels, values, ceiling, display = values) {
  return `<div class="sample-bars">${labels
    .map(
      (label, i) =>
        `<div><b>${display[i] ?? ''}</b><span style="height:${(100 * values[i]) / ceiling}%"></span><small>${label}</small></div>`,
    )
    .join('')}</div>`;
}

function reviews(opened, reviewed) {
  const change = opened - reviewed;
  const waiting = [1, 2, 3, 4, 5].map((day) => Math.max(0, day * change));
  return `<strong>Waiting for review at the end of each day</strong>
    ${columns(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], waiting, 40)}
    <div><b>${waiting[4]} waiting on Friday.</b> ${change > 0 ? `The queue grows by ${change} a day. At this pace you need ${change} more reviews a day just to keep up.` : 'The team can review every change that arrives. Compare the result with a smaller review capacity.'}</div>`;
}

function memory(weights, cache) {
  const total = weights + cache + 2;
  const result =
    total > 16 ? `${total - 16} GB over budget` : total === 16 ? 'No room to spare' : `${16 - total} GB free`;
  const bars = [
    [weights, 'Weights'],
    [cache, 'Cache'],
    [2, 'Runtime'],
  ];
  if (total < 16) bars.push([16 - total, 'Free']);
  return `<strong>${total} GB needed · ${result}</strong>
    <div class="ram-meter" aria-hidden="true">${bars.map(([n, label]) => `<span class="ram-${label}" style="grid-column:span ${n}"></span>`).join('')}</div>
    <div class="ram-key">${bars.map(([n, label]) => `<span><i class="ram-${label}"></i>${label} ${n} GB</span>`).join('')}</div>
    <div>${total > 16 ? 'The model alone fits. Shorten the chat or try lighter weights to keep the whole run in memory.' : 'The weights and runtime stay the same as the chat grows. Compare the three cache sizes.'}</div>`;
}

function versions(catalogue, site) {
  const updated = catalogue === 'New';
  const strict = site === 'Filter on';
  const games = strict ? (updated ? ['Pond'] : []) : updated ? ['Pond', 'Orbit', 'Dusk'] : ['Pond', 'Orbit'];
  return `<div class="release-path"><span>${catalogue} catalogue</span><span aria-hidden="true">→</span><span>${site === 'Old site' ? site : 'New site · ' + site}</span></div>
    <strong>Touch games visible to the player</strong>
    <div class="game-list">${['Pond', 'Orbit', 'Dusk'].map((game) => `<span class="${games.includes(game) ? 'shown' : 'absent'}">${game} <b>${games.includes(game) ? 'Shown' : 'Hidden'}</b></span>`).join('')}</div>
    <div>${strict ? (updated ? 'Only Pond has verified touch support. Orbit and Dusk still appear on the old site.' : 'The old catalogue has no verification field. Turn the filter off until the new file is live.') : updated ? 'The reader accepts the extra field and uses the original touch flag. Dusk joins the list.' : 'The original touch flag keeps Pond and Orbit visible. Dusk is only in the new catalogue.'}</div>`;
}

function scale(mode) {
  const base = mode === 'Start at 80' ? 80 : 0;
  const values = [20, 25, 30, 40].map((n) => n + base);
  const visible = mode !== 'Hide scale';
  return `<strong>${visible ? 'Displayed baseline · ' + base : 'What percentage did sales rise by?'}</strong>
    ${columns(['Jan', 'Feb', 'Mar', 'Apr'], [20, 25, 30, 40], 40, visible ? values : [])}
    <div>${visible ? `<b>${values.join(' → ')} units.</b> Sales rose by ${(20 / values[0]) * 100}% from January to April. ${base ? 'The missing 80 units below the axis make the rise look larger.' : 'Try starting the scale at 80. The bars keep their shape.'}` : 'The bars rise each month. The last looks twice as tall as the first. Try both scales before deciding what the chart proves.'}</div>`;
}

function rounding(levels) {
  const round = (n) => Math.round(n * (levels - 1)) / (levels - 1);
  const [a, b] = [0.42, 0.48].map(round);
  const bands = Array.from(
    { length: levels },
    (_, i) => `<span style="background:hsl(25 90% ${94 - (62 * i) / (levels - 1)}%)"></span>`,
  ).join('');
  return `<strong>${levels} possible shades</strong>
    <div class="shade-ramp" aria-hidden="true">${bands}</div>
    <div class="shade-pair">${[a, b].map((n, i) => `<span><i style="background:hsl(25 90% ${94 - 62 * n}%)"></i>${i ? '0.48' : '0.42'} → ${n.toFixed(2)}</span>`).join('')}</div>
    <div>${a === b ? 'Both inputs now share a value. Once rounded, the original difference is lost.' : 'These inputs still have distinct values. Try fewer shades and watch where they merge.'} The values shown are rounded to two decimal places.</div>`;
}

export function visualGuide(name, text) {
  switch (name) {
    case 'review-queue':
      return experiment(
        name,
        'Can the reviewers keep up?',
        text,
        [
          ['Opened each day', 8, 12, 16],
          ['Review capacity per day', 8, 12, 16],
        ],
        reviews,
        [1],
      );
    case 'memory':
      return experiment(
        name,
        'Will it fit in 16 GB?',
        text,
        [
          ['Model weights in GB', 8, 12],
          ['Chat cache in GB', 1, 3, 6],
        ],
        memory,
        [1],
      );
    case 'versions':
      return experiment(
        name,
        'What will players see?',
        text,
        [
          ['Catalogue', 'Old', 'New'],
          ['Site', 'Old site', 'Filter off', 'Filter on'],
        ],
        versions,
      );
    case 'chart':
      return experiment(
        name,
        'Same bars, different answers',
        text,
        [['Vertical scale', 'Hide scale', 'Start at 0', 'Start at 80']],
        scale,
      );
    case 'quantisation':
      return experiment(name, 'Which shades survive?', text, [['Number of shades', 16, 8, 4]], rounding);
    case 'tokens':
      return tokenisation(text);
    case 'skill-folder':
      return folder(text);
    case 'approval':
      return approval(text);
    default:
      return null;
  }
}

// These examples pair the same explanation as the text edition with a diagram.
function concept(title, text, art, diagram) {
  return `<figure class="figure concept"><figcaption>${art}<strong>${title}</strong></figcaption>${diagram}<div>${esc(text)}</div></figure>`;
}

function tokenisation(text) {
  return concept(
    'Two words, four tokens',
    text,
    sketch('book'),
    `<div class="token-line"><strong>Puffins swim.</strong><span aria-hidden="true">↓</span>
    <div>${[
      ['Puff', 37],
      ['ins', 9],
      ['␣swim', 82],
      ['.', 4],
    ]
      .map(([part, id]) => `<span><code>${part}</code><b>ID ${id}</b></span>`)
      .join('')}</div></div>`,
  );
}

function folder(text) {
  return concept(
    'Inside a release skill',
    text,
    sketch('shelf'),
    `<div class="skill-tree"><code>cut-release/</code>${[
      ['SKILL.md', 'Instructions'],
      ['scripts/check-clean.sh', 'Check the checkout'],
      ['references/VERSIONING.md', 'Choose a version'],
      ['assets/changelog-entry.md', 'Format the entry'],
    ]
      .map(([file, action]) => `<div><code>${file.replace('/', '/<wbr>')}</code><span>${action}</span></div>`)
      .join('')}</div>`,
  );
}

function approval(text) {
  return concept(
    'Where would you pause?',
    text,
    picture('approval'),
    `<div class="decision-path"><span>Check the order</span><span aria-hidden="true">↓</span><div><span>Draft a refund offer</span><span>Draft a refusal</span></div><span aria-hidden="true">↓</span><strong>You decide which reply to send</strong><span aria-hidden="true">↓</span><span>Send the approved reply</span></div>`,
  );
}
