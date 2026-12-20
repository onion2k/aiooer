// Each transparent sheet contains three rows of three poses.
const scenes = ['build', 'test', 'repair', 'shelf', 'source', 'cite', 'paint', 'frame', 'picture'];
const poses = ['walk', 'pencil', 'check', 'team', 'book', 'telescope', 'apple', 'basket', 'lens'];

export function sketch(key) {
  const scene = scenes.includes(key);
  const i = (scene ? scenes : poses).indexOf(key);
  if (i < 0) throw new Error('Unknown puffin pose: ' + key);
  return `<span class="sketch${scene ? ' scene ' + key : ''}" aria-hidden="true" style="background-position:${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%"></span>`;
}

export function coast() {
  return '<img class="coast" src="art/coast.webp" width="1200" height="800" alt="" fetchpriority="high">';
}
