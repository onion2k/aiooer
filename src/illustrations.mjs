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
export function illustration(name) {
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

// Three linked stages of the checklist, drawn in the reader’s own palette.
export function checklistMap() {
  const drawings = [
    [
      'establish-shared-understanding',
      'Agree the task',
      '<path fill="var(--hue-1)" d="M9 6h46v26H28L16 40v-8H9Z"/><path d="M17 15h27M17 22h16"/><path fill="var(--surface)" d="M39 24h34v22h-6v7l-11-7H39Z"/><path d="M47 34h18"/>',
    ],
    [
      'enable-autonomous-execution',
      'Try it',
      '<path d="M17 18V8h45v11m0 20v10H17V38M56 14l6 6 6-6M11 44l6-6 6 6"/><rect x="6" y="16" width="22" height="18" fill="var(--hue-3)"/><circle cx="62" cy="31" r="10" fill="var(--hue-4)"/><path d="M31 26h16m-5-5 5 5-5 5"/>',
    ],
    [
      'exercise-judgement',
      'Check the result',
      '<path fill="var(--hue-5)" d="M13 4h34l11 11v35H13Z"/><path d="M47 4v12h11M21 16h15M21 24h12M21 32h9"/><circle cx="51" cy="31" r="15" fill="var(--surface)"/><path d="M62 42l11 11M43 31l6 5 10-11"/>',
    ],
  ];
  return `<nav class="check-map" aria-label="Delegation checklist">${drawings.map(([id, label, art]) => `<a href="page:Working10#${id}"><svg aria-hidden="true" viewBox="0 0 80 58" fill="none" stroke="var(--ink)" stroke-width="2.5">${art}</svg>${label}</a>`).join('')}</nav>`;
}
