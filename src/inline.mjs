// Turns markdown's inline tokens into HTML, setting the text as a typesetter
// would: curly quotes, a real multiplication sign, raised exponents. Without
// it the pages would show typewriter quotes and "10^23", which read worse and
// which a screen reader speaks as "caret".

import { ICONS } from './icons.mjs';

export const PAGE_FILES = {
  'c03b8f42-9e60': 'skill-make-your-own-call',
  'c03b8f42-9e61': 'skill-learn-with-hints',
  'c03b8f42-9e62': 'skill-test-a-better-brief',
  'c03b8f42-9e63': 'skill-review-an-ai-session',

  'c03b8f42-a167': 'workflow-agree-the-brief',
  'c03b8f42-a168': 'workflow-run-a-repair-loop',
  'c03b8f42-a169': 'workflow-direct-an-image-from-brief-to-final-crop',
  'c03b8f42-a170': 'workflow-prove-the-check',
  'c03b8f42-a171': 'workflow-prototype-one-journey',
  'c03b8f42-a172': 'workflow-write-a-weekly-update',
  'c03b8f42-a173': 'workflow-learn-a-codebase',
  'c03b8f42-a174': 'workflow-add-unit-tests',
  'c03b8f42-a175': 'workflow-coordinate-a-change-across-repositories',
  'c03b8f42-a176': 'workflow-prepare-a-cloud-run',
  'c03b8f42-9e40': 'Skills',
  'c03b8f42-9e11': 'Working1',
  'c03b8f42-9e12': 'Working2',
  'c03b8f42-9e13': 'Working3',
  'c03b8f42-9e14': 'Working4',
  'c03b8f42-9e15': 'Working5',
  'c03b8f42-9e16': 'Working6',
  'c03b8f42-9e17': 'Working7',
  'c03b8f42-9e18': 'Working8',
  'c03b8f42-9e19': 'Working9',
  'c03b8f42-9e1a': 'Working10',
  'c03b8f42-9e1b': 'Advanced1',
  'c03b8f42-9e1c': 'Advanced2',
  'c03b8f42-9e1d': 'Advanced3',
  'c03b8f42-9e1e': 'Advanced4',
  'c03b8f42-9e1f': 'Advanced5',
  'c03b8f42-9e21': 'Advanced6',
  'c03b8f42-9e22': 'Advanced7',
  'c03b8f42-9e23': 'Advanced8',
  'c03b8f42-9e24': 'Advanced9',
  'c03b8f42-9e31': 'skill-agree-the-brief',
  'c03b8f42-9e32': 'skill-prove-the-check',
  'c03b8f42-9e33': 'skill-resume-the-work',
  'c03b8f42-9e3d': 'skill-learn-a-codebase',
  'c03b8f42-9e64': 'skill-prototype-one-journey',
  'c03b8f42-9e65': 'skill-write-a-ticket',
  'c03b8f42-9e66': 'skill-add-unit-tests',
  'c03b8f42-9e67': 'skill-add-end-to-end-tests',
  'c03b8f42-9e68': 'skill-write-a-changelog',
  'c03b8f42-9e69': 'skill-write-a-weekly-update',
  'c03b8f42-9e34': 'skill-set-agent-goals',
  'c03b8f42-9e35': 'skill-run-agent-loop',
  'c03b8f42-9e36': 'skill-prepare-cloud-run',
  'c03b8f42-9e37': 'skill-coordinate-repos',
  'c03b8f42-9e38': 'skill-compare-agent-runs',
  'c03b8f42-9e39': 'skill-direct-image-generation',
  'c03b8f42-9e3a': 'skill-direct-video-shot',
  'c03b8f42-9e3b': 'skill-design-sound-cue',
  'c03b8f42-9e3c': 'skill-review-3d-prop',
  '0a139f54-ef01': 'Main',
  '590c1ae1-8bf3': 'Part1',
  '5086e893-fa85': 'Part2',
  '48a4ae01-75ae': 'Part3',
  'd6e2a95b-3f14': 'Org1',
  '3e89a4fc-a0bc': 'Org2',
  'bbb9efdd-e221': 'Org3',
  'd7a41e60-5b01': 'Playbook1',
  'd7a41e60-5b02': 'Playbook2',
  'd7a41e60-5b03': 'Playbook3',
  'd7a41e60-5b04': 'Playbook4',
  'd7a41e60-5b05': 'Playbook5',
  'd7a41e60-5b06': 'Playbook6',
  'd7a41e60-5b07': 'Playbook7',
  '7c41d2a9-1e05': 'Media1',
  '4b1e90c7-3d28': 'Media2',
  '9a63f5d1-7c40': 'Media3',
  'c5d82e16-0f9b': 'Media4',
  '1f7a3b94-e652': 'Media5',
  '2f9be6c3-5a17': 'Media6',
  'e08a7d54-9b32': 'Media7',
  'a1c4e7f2-5b38': 'Local1',
  'd92b6a05-8e13': 'Local2',
  '6e0f3c81-a247': 'Local3',
  'b7d15e92-4c60': 'Local4',
  '3a8c9f47-d1e5': 'Local5',
  'a7f20c15-9d3e': 'Intro1',
  '4c8be1d6-27fa': 'Intro2',
  'e15a9b70-c4d2': 'Intro3',
  'b4e9d0a7-3c81': 'Practical1',
  '9f2c5e38-a7b4': 'Practical2',
  'f3a91c20-6d4e': 'Practical3',
  '8d27b5e4-c019': 'Practical4',
  '1d8f42a6-b93e': 'Practical5',
  '52e0a7c9-b3f6': 'Practical6',
  'c9146f3b-27a8': 'Practical7',
  '0b8e5d17-f4c2': 'Practical8',
  '7a3f2c68-91de': 'Practical9',
  'e4b7a1d3-5c92': 'Other1',
  '96c3f08a-d417': 'Other2',
  '2d5e8b61-a3f0': 'Other3',
  'b18f4c27-6e9a': 'Other4',
};

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Straight quotes become curly ones. A quote opens when it follows the start
// of the run, a space or an opening bracket, and closes otherwise. The state
// carries the previous character across tokens, so a quote after bold text
// is judged by what really came before it.
function smarten(text, state) {
  let out = '';
  for (const ch of text) {
    const prev = state.prev;
    const opens = prev === '' || /[\s([{—–/-]/.test(prev);
    if (ch === '"') out += opens ? '“' : '”';
    else if (ch === "'") out += opens ? '‘' : '’';
    else out += ch;
    state.prev = ch;
  }
  return out;
}

function typeset(text, state) {
  let t = smarten(text, state);
  // "6 x N x D" and "2 x 80 x 8": a multiplication, not the letter x.
  t = t.replace(/(?<=[\w)]) x (?=[\w(])/g, ' × ');
  t = esc(t);
  // "10^23" is ten to the power 23.
  t = t.replace(/(\d+)\^(\d+)/g, '$1<sup>$2</sup>');
  return t;
}

export function linkTarget(href) {
  const m = /^file\/([0-9a-f-]+)(#[a-z0-9-]+)?$/.exec(href);
  if (m) {
    const page = PAGE_FILES[m[1]];
    if (!page) throw new Error('Unknown internal link ' + href);
    // The build turns this into a relative address, since only it knows where
    // the page linking and the page linked to are served from.
    return { href: `page:${page}${m[2] ?? ''}`, external: false };
  }
  if (/^https?:\/\//.test(href)) return { href, external: true };
  throw new Error('Unexpected link ' + href);
}

export function renderInline(tokens, state = { prev: '' }) {
  let html = '';
  for (const tok of tokens || []) {
    switch (tok.type) {
      case 'text':
        html += tok.tokens ? renderInline(tok.tokens, state) : typeset(unescapeEntities(tok.text), state);
        break;
      case 'escape':
        html += typeset(unescapeEntities(tok.text), state);
        break;
      case 'strong':
        html += '<strong>' + renderInline(tok.tokens, state) + '</strong>';
        break;
      case 'em':
        html += '<em>' + renderInline(tok.tokens, state) + '</em>';
        break;
      case 'codespan': {
        // A code span is kept whole, since its spaces can be the point. A long
        // one with no spaces in it, such as a model's full name, is wider than
        // a phone, so it alone is allowed to break.
        const code = unescapeEntities(tok.text);
        const long = code.length > 16 && !/\s/.test(code);
        html += `<code${long ? ' class="is-long"' : ''}>` + esc(code) + '</code>';
        state.prev = 'x';
        break;
      }
      case 'link': {
        const target = linkTarget(tok.href);
        const inner = renderInline(tok.tokens, state);
        html += target.external
          ? `<a href="${esc(target.href)}" target="_blank" rel="noopener noreferrer" class="ext">${inner}<span class="sr-only"> (opens in a new tab)</span>${ICONS.external}</a>`
          : `<a href="${target.href}">${inner}</a>`;
        break;
      }
      case 'br':
        html += '<br>';
        break;
      default:
        throw new Error('Unhandled inline token ' + tok.type);
    }
  }
  return html;
}

// marked hands over text with &, <, > and quotes already escaped. Typesetting
// needs the real characters, and esc() puts the escaping back afterwards.
export function unescapeEntities(s) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

// Plain text of inline tokens, for ids, labels and headings.
export function plainText(tokens) {
  let s = '';
  for (const tok of tokens || []) {
    if (tok.tokens) s += plainText(tok.tokens);
    else if (tok.type === 'br') s += ' ';
    else s += unescapeEntities(tok.text ?? '');
  }
  return s;
}

export function smartPlain(text) {
  return smarten(text, { prev: '' });
}

// A date as a reader says it: 20 September 2026. The guide writes dates in
// one shape, so the shape lives in one place.
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
export function longDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

// A month, where that is as precise as the source is: September 2026.
export function longMonth(iso) {
  const [year, month] = iso.split('-').map(Number);
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}
