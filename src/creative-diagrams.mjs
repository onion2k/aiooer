// Organisation handover and adoption, the team playbook, and the production process for video.
export const creativeDiagrams = {
  'org2-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'One shared method, with evidence from each team',
    inputs: {
      label: 'Each team supplies its own evidence',
      items: ['Web release evidence', 'App store availability evidence'],
    },
    steps: [
      { text: 'Agree the claim support needs to make' },
      { text: 'Shared skill checks each claim' },
      { text: 'Release owner reviews claim and evidence' },
      { text: 'Support advises the player' },
    ],
  },
  'org2-2': {
    kind: 'flow',
    layout: 'column',
    caption: 'The first 90 days',
    steps: [
      { text: 'Days 1–30: baseline and locate the constraint' },
      { text: 'Days 31–60: build checks and pilot' },
      { text: 'Days 61–90: spread what worked' },
      { text: 'Compare with baseline and find next constraint' },
    ],
  },
  'playbook5-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'What to settle before a trial begins',
    steps: [
      { text: 'Take a baseline from existing records' },
      { text: 'Label AI work on every pull request' },
      { text: 'Choose a fair comparison' },
      { text: 'Write down the decision rule and the end date' },
      { text: 'Look monthly, decide quarterly' },
    ],
    loop: 'The quarter’s results become the baseline for the next thing you try.',
  },
  'playbook5-2': {
    kind: 'flow',
    layout: 'column',
    caption: 'One piece of work, and what each step lets you measure',
    steps: [
      { text: 'Requested', tag: 'Lead time starts' },
      { text: 'Started', tag: 'Cycle time starts' },
      { text: 'Checked', tag: 'Defects you find first' },
      { text: 'Live', tag: 'Lead and cycle time stop' },
      { text: 'Incident', tag: 'Count it. The recovery clock starts' },
      { text: 'Service restored', tag: 'The recovery clock stops' },
    ],
  },
  'media3-1': {
    kind: 'flow',
    layout: 'column',
    caption: 'From a shot list to a finished sequence',
    steps: [
      { text: 'Write the shot list' },
      { text: 'Make and compare the key stills' },
      { text: 'Animate each still, with several takes' },
      { text: 'Review motion and choose the best takes' },
      { text: 'Edit, grade, add titles and sound' },
    ],
  },
};
