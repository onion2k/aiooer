export const everydayDiagrams = {
  'intro2-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'From a first conversation to a checked result',
    steps: [
      { text: 'Explain the problem and share the material' },
      { text: 'Agree what would help' },
      { text: 'Draft and try it on examples' },
      { text: 'Read and check before using it' },
    ],
    loop: 'Return to the brief if a check reveals a gap.',
  },
  'working5-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'The feedback loop',
    steps: [
      { text: 'Make a change' },
      { text: 'Run the agreed check' },
      { text: 'Compare with the expected result' },
      { text: 'Record the evidence' },
    ],
    loop: 'If the check fails, use the evidence to make the next change. If it passes, run the wider checks.',
  },
  'working10-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'The delegation checklist',
    steps: [
      { text: 'Establish the need' },
      { text: 'Agree the outcome and limits' },
      { text: 'Delegate and check' },
      { text: 'Judge the evidence' },
      { text: 'Keep the result and decisions' },
    ],
  },
};
