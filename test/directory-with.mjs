// The smallest file the model directory will accept, holding the models a test
// gives it. Every test starts from something that builds, so that what it sees
// refused is the one thing it changed.
const view = { choice: 'Choice', title: 'Title', about: 'About.' };

export const model = (changes = {}) => ({
  name: 'A',
  provider: 'Maker',
  access: 'hosted',
  size: 'Not published',
  released: '2025-06',
  does: ['chat'],
  notes: 'A model for tests.',
  status: 'current',
  source: 'https://example.com/a',
  ...changes,
});

export const directoryWith = (models, changes = {}) => ({
  checked: '2026-12-24',
  about: ['What the directory says about itself.'],
  views: { size: view, ability: view, lab: view, list: view },
  dates: { title: 'Dates announced by {checked}', about: 'What these dates are.' },
  models,
  ...changes,
});
