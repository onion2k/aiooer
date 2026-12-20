// Organisation handover and adoption, and the production process for video.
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
