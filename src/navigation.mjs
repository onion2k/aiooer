// Module keys keep the navigation independent of display titles and URLs.
const areas = [
  ['Getting started', 'Meet the tools and try a first task in a chat or an app.', ['Intro', 'Practical']],
  [
    'Working with AI',
    'Delegate a job, check the result and take that practice into a team.',
    ['Working', 'Advanced', 'Org'],
  ],
  ['Understanding AI', 'Look inside a language model and explore other ways machines learn.', ['Part', 'Other']],
  [
    'Exploring AI',
    'Run a model on your own computer or create images, video, sound and 3D objects.',
    ['Local', 'Media'],
  ],
];

export function guideAreas(modules) {
  const remaining = new Map(modules.map((m) => [m.prefix, m]));
  const groups = areas.map(([name, about, keys]) => ({
    name,
    about,
    modules: keys.map((key) => {
      const m = remaining.get(key);
      if (!m) throw Error('Unknown or repeated guide module ' + key);
      remaining.delete(key);
      return m;
    }),
  }));
  if (remaining.size) throw Error('Ungrouped guide modules ' + [...remaining.keys()]);
  return groups;
}

// Each workflow points to the lesson that owns its runnable assignments.
const workflows = [
  [
    'Everyday',
    [
      [
        'Advanced6',
        1,
        'agree-the-brief',
        'Agree the brief',
        'Turn a rough idea into an assignment another person or agent can pick up.',
      ],
      ['Advanced7', 2, 'prove-the-check', 'Prove the check', 'Find out whether a check catches a convincing mistake.'],
      [
        'Advanced8',
        3,
        'resume-the-work',
        'Resume the work',
        'Start a fresh session with the evidence and decisions that still matter.',
      ],
    ],
  ],
  [
    'Agentic',
    [
      [
        'Advanced1',
        6,
        'set-agent-goals',
        null,
        'Set a useful target and try to beat it in a way that would disappoint the user.',
      ],
      ['Advanced2', 6, 'run-agent-loop', null, 'Take over a partial repair in the two-file exercise from the lesson.'],
      ['Advanced3', 6, 'prepare-cloud-run', null, 'Investigate a test that passes remotely and fails on your machine.'],
      ['Advanced4', 7, 'coordinate-repos', null, 'Plan the release order and recovery for three connected projects.'],
      ['Advanced5', 6, 'compare-agent-runs', null, 'Work out when a review skill saves time and when to leave it off.'],
    ],
  ],
  [
    'Development',
    [
      ['Advanced9', 2, 'agree-the-brief', null, 'Build a disposable prototype and watch someone try it.'],
      ['Advanced9', 3, 'resume-the-work', null, 'Trace one behaviour through an unfamiliar project.'],
      ['Advanced9', 4, 'agree-the-brief', null, 'Turn a bug report into a ticket with observable acceptance criteria.'],
      ['Advanced9', 5, 'prove-the-check', null, 'Exercise a rule with small examples and a deliberate fault.'],
      ['Advanced9', 6, 'prove-the-check', null, 'Reproduce a broken journey and check the repair in a browser.'],
      ['Advanced9', 7, 'resume-the-work', null, 'Explain a release using the changes that actually shipped.'],
      ['Advanced9', 8, 'resume-the-work', null, 'Separate completed work from blockers and decisions for the team.'],
    ],
  ],
  [
    'Creative',
    [
      [
        'Media2',
        4,
        'direct-image-generation',
        null,
        'Compare two compositions and repair one detail of the chosen cover.',
      ],
      ['Media3', 8, 'direct-video-shot', null, 'Turn a still into four seconds of motion with a clean ending.'],
      [
        'Media4',
        8,
        'design-sound-cue',
        null,
        'Check whether a listener can distinguish two arrivals in quick succession.',
      ],
      ['Media5', 8, 'review-3d-prop', null, 'Test a generated object in the scene where it will be used.'],
    ],
  ],
];

export function workflowGroups(models) {
  return workflows.map(([name, rows]) => ({
    name,
    items: rows.map(([key, n, skill, title, about]) => {
      const lesson = models.find((m) => m.out === key);
      const section = lesson.sections.find((s) => Number(s.number) === n);
      const briefs = section?.blocks.filter((b) => b.lang === 'assignment');
      if (!briefs?.length) throw Error('Missing workflow in ' + key + ' section ' + n);
      return {
        key,
        skill,
        title: title || section.heading,
        about,
        briefs,
        id: section.id,
        url: lesson.url + '#' + section.id,
      };
    }),
  }));
}

export const homeIntro =
  'Learn how AI works, put it to work on a real task and check what comes back. Start with a short introduction or go straight to a workflow.';
export const paths = [
  ['Intro1', 'Get started', 'Understand what a model can do and try your first conversation.'],
  ['Working1', 'Work with AI', 'Decide what to delegate and where your judgement matters.'],
  ['Part1', 'Understand AI', 'Follow a language model from the first token to the final answer.'],
  ['Advanced1', 'Use an agent', 'Set a goal, run a feedback loop and work across projects.'],
  ['Media7', 'Create media', 'Write a brief for an image, a video, a sound or a 3D object.'],
  ['Local1', 'Run AI locally', 'Choose a model and work out what your computer can run.'],
];
export const skillIntro =
  'Choose a task, open a brief and copy it into your assistant. Follow the lesson for examples and ways to judge the result.';
export const skillHelp =
  'To reuse a method, open the skill file and read it. Save it as SKILL.md in a folder named after the skill inside your agent’s skills directory, or paste the instructions into chat.';
