import { esc } from './inline.mjs';
import { sketch } from './journey.mjs';

const examples = {
  'review-queue': 'Where the queue moves',
  standard: 'What should come out the same?',
  pilot: 'What did the pilot prove?',
  'clean-start': 'What travels with the project?',
  versions: 'Which two pieces have to fit?',
  join: 'Where the two jobs meet',
  reference: 'What would you borrow?',
  approval: 'Where would you pause?',
  handover: 'Try handing over the map',
  attention: 'Where does the light fall?',
  window: 'How much room is left?',
  quantisation: 'What survives rounding?',
  memory: 'What else has to fit?',
  settings: 'Change one dial',
  gate: 'Who can open the gate?',
  chart: 'Which answer needs the data?',
  tool: 'Choosing a tool and using it',
  drift: 'How far off course?',
};

const stories = {
  picnic: ['What carries over in a conversation', 'apple', 'basket', 'check'],
  bridge: ['What a failed check tells you', 'build', 'test', 'repair'],
  retrieval: ['From a question to a source you can check', 'shelf', 'source', 'cite'],
  composition: ['Testing a composition', 'paint', 'frame', 'picture'],
};

// Keep the same three sentences in the website, Markdown and section copies.
function storyboard(name, text) {
  const [title, ...poses] = stories[name];
  const captions = text.split(/(?<=[.?!]) +/);
  if (captions.length !== poses.length) throw new Error('Expected three captions for ' + name);
  return `<figure class="figure storyboard"><figcaption class="figure-cap label">${esc(title)}</figcaption><ol role="list">${poses.map((pose, i) => `<li>${sketch(pose)}<span>${esc(captions[i])}</span></li>`).join('')}</ol></figure>`;
}

// Both frames use the same drawing. The thumbnail changes only the viewport,
// so the example demonstrates the actual crop, including the missing boat.
function pond(x, square, noise = 0) {
  const boards = Array.from(
    { length: 8 },
    (_, i) => `<rect x="${115 + i * 6}" y="10" width="5.5" height="12" fill="${i % 2 ? '#aa7957' : '#d2a371'}"/>`,
  ).join('');
  return `<svg aria-hidden="true" viewBox="${square ? '35 0 90 90' : '0 0 160 90'}" overflow="hidden">
  <rect width="160" height="90" fill="#0c3943"/>
  <path fill="#11505a" d="M0 55Q42 71 91 36T160 12V90H0Z"/>
  <path fill="#18636a" d="M0 83Q49 54 84 60T160 35V90H0Z"/>
  <path fill="#217278" d="M58 90Q75 70 121 72T160 53V90Z"/>
  <path stroke="#063039" stroke-width="13" d="M113 20H160"/>
  ${boards}
  <path stroke="#503d32" stroke-width="2" d="M115 10H160M115 22H160"/>
  <circle cx="116" cy="10" r="2" fill="#f5c18d"/><circle cx="116" cy="22" r="2" fill="#f5c18d"/>
  <path stroke="#b7e6d8" stroke-width="1.3" fill="none" d="M${x - 11} 57 Q${x - 30} 39 93 33T110 19"/>
  <g transform="translate(${x} 55) rotate(-12)">
   <ellipse rx="17" ry="4" cy="9" fill="#093b42"/>
   <path fill="#ffb448" d="M-16 -4L0 1 16 -4 9 7H-9Z"/>
   <path fill="#ed5b1b" d="M-16 -4L9 7H-9Z"/>
   <path fill="#ffe4a5" d="M-9 -2L0 -14 9 -2 0 1Z"/>
   <path fill="#ff852e" d="M0 -14V1L9 -2Z"/>
  </g>
  ${square ? '' : '<path fill="#041820" opacity=".38" d="M0 0H35V90H0ZM125 0H160V90H125Z"/><path fill="none" stroke="#fff" stroke-dasharray="3 2" d="M35 0V90M125 0V90"/>'}
  ${noise ? `<filter id="noise-${noise}" color-interpolation-filters="sRGB"><feTurbulence baseFrequency=".63" seed="5"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2" intercept="-.5"/><feFuncG type="linear" slope="2" intercept="-.5"/><feFuncB type="linear" slope="2" intercept="-.5"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><rect width="160" height="90" filter="url(#noise-${noise})" opacity="${noise / 100}"/>` : ''}
  </svg>`;
}
export function illustration(name, text) {
  if (Object.hasOwn(examples, name)) {
    return `<figure class="figure worked-example"><img loading="lazy" src="art/examples/${name}.webp" width="360" height="360" alt=""><figcaption><strong>${esc(examples[name])}</strong>${esc(text)}</figcaption></figure>`;
  }
  if (Object.hasOwn(stories, name)) return storyboard(name, text);
  if (name === 'noise') {
    const stages = [
      [0, 'Original'],
      [45, 'Low noise'],
      [93, 'High noise'],
    ];
    return `<figure class="figure"><figcaption class="figure-cap label">Adding noise during training · illustration</figcaption><div class="noise-strip">${stages.map(([amount, label]) => `<div>${pond(94, true, amount)}<strong>${label}</strong></div>`).join('')}</div><p>At low noise you can still trace the folds in the boat. At high noise, even finding the boat is difficult.</p></figure>`;
  }
  if (name !== 'pond') throw Error('Unknown illustration ' + name);

  return `<figure class="figure crop-example"><figcaption class="figure-cap label">Pond · 16:9 banner and 96 pixel crop</figcaption>
  ${[143, 94].map((x, i) => `<div class="crop-row">${pond(x, false)}${pond(x, true)}</div><p>${i ? 'Near the centre, the boat survives both layouts.' : 'At the right edge, the boat disappears from the square.'}</p>`).join('')}</figure>`;
}
