// Accessible illustrations accompanying the technical lessons.
export const technicalDiagrams = {
  'advanced1-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'Three lifetimes of a goal',
    inputs: {
      label: 'Decisions that shape this run',
      items: ['Ambition: play a game on a phone', 'Standing rules: preserve classifications and expected results'],
    },
    steps: [{ text: 'This run: make the filter accurate' }, { text: 'Evidence: test the list after returning' }],
  },
  'advanced3-1': {
    kind: 'lanes',
    caption: 'Where the work happens',
    lanes: [
      {
        label: 'Local agent',
        steps: [
          'Your laptop: agent and tools',
          'Call model service',
          'Agent uses response to work with files on your laptop',
        ],
      },
      {
        label: 'Cloud agent',
        steps: [
          'Remote machine: agent and tools',
          'Call model service',
          'Agent uses response to work with remote checkout and outputs',
        ],
      },
    ],
  },
  'advanced4-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'Dependencies before a release',
    steps: [
      { text: 'Agree the new field and examples' },
      { text: 'In parallel: generate the catalogue export, implement the site reader and check kiosk compatibility' },
      { text: 'Test the candidates together' },
      { text: 'Decide whether to release' },
    ],
  },
  'local3-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'From a prompt to a local model',
    steps: [
      { text: 'Chat window or agent' },
      { text: 'App or local server' },
      { text: 'Inference engine' },
      { text: 'Model weights and context in memory' },
    ],
    loop: 'The engine computes the response and the result returns through the server or app to the chat window or agent.',
  },
};
