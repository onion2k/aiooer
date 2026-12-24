import { externalGroup } from './external-workflows.mjs';
import { plainText, linkTarget } from './inline.mjs';
import { slugify } from './content.mjs';
// Module keys keep the navigation independent of display titles and URLs.
const areas = [
  ['Getting started', ['Intro']],
  ['Using AI tools', ['Practical']],
  ['Working with AI', ['Working', 'Advanced']],
  ['Leading a team', ['Org', 'Playbook']],
  ['Understanding AI', ['Part', 'Other']],
  ['Exploring AI', ['Local', 'Media']],
];

export const moduleCards = {
  Intro: ['walk', 'Try a first conversation and learn how to check an answer.'],
  Practical: ['pencil', 'Choose a tool, give it your own information and build in checks.'],
  Working: ['check', 'Turn a task into a clear brief, delegate it to an agent and review the result.'],
  Advanced: ['build', 'Set goals, run agentic loops and coordinate changes across repositories.'],
  Org: ['team', 'Plan a pilot, measure the impact and share what works across teams.'],
  Playbook: ['repair', 'Plan, build, check and run software with AI, with prompts to try and measures to watch.'],
  Part: ['book', 'Follow a word through a language model and see how it predicts the next one.'],
  Other: ['lens', 'Compare small models, world models and models that write by refining a draft.'],
  Local: ['telescope', 'Choose a model that fits your computer and run it yourself.'],
  Media: ['paint', 'Create and refine images, video, audio and 3D objects with AI.'],
};

export const guideFeature = {
  title: 'Explore the guide',
  text: 'How does a language model choose its next word? When should you stop an agent? Browse by subject or choose a reading route that selects lessons and sections for your role or goal.',
};

export function guideCards(modules) {
  return guideAreas(modules).flatMap(({ name, modules: group }) =>
    group.map((m, i) => {
      const [picture, about] = moduleCards[m.prefix];
      // Keep links to the former area headings pointing to the first module in each group.
      return { m, picture, about, anchor: slugify(i ? m.name : name) };
    }),
  );
}

export function readingRoutes(intro) {
  const table = intro.sections['Suggested routes'].blocks.find((b) => b.type === 'table');
  return table.rows.map(([who, steps]) => {
    const name = plainText(who.tokens);
    const links = steps.tokens
      .filter((t) => t.type === 'link')
      .map((t) => ({ label: plainText(t.tokens), target: linkTarget(t.href).href.slice(5) }));
    if (links.length !== 3) throw Error('Expected three steps for ' + name);
    const activities = intro.activities[name];
    if (
      activities?.length !== links.length ||
      activities.some((a) => ['title', 'idea', 'try', 'example'].some((k) => !a[k]?.trim()))
    )
      throw Error('Missing activities for ' + name);
    return { name, id: slugify(name), links, activities };
  });
}

export function guideAreas(modules) {
  const remaining = new Map(modules.map((m) => [m.prefix, m]));
  const groups = areas.map(([name, keys]) => ({
    name,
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
    'Self-improvement',
    [
      [
        'Working8',
        4,
        'make-your-own-call',
        'Make your own call',
        'Write down your judgement before asking an assistant. Find the evidence that would make you change it.',
      ],
      [
        'Working4',
        4,
        'learn-with-hints',
        'Learn with hints',
        'Ask for the smallest useful hint, then try a fresh example without help.',
      ],
      [
        'Working3',
        5,
        'test-a-better-brief',
        'Test a better brief',
        'Change one instruction and see whether it fixes a recurring mistake on a case you kept aside.',
      ],
      [
        'Working6',
        2,
        'review-an-ai-session',
        'Review an AI session',
        'Replay a disappointing exchange and choose one habit to change on your next task.',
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
      [
        'Advanced2',
        6,
        'run-agent-loop',
        null,
        'Reproduce a fault, test one change at a time and use the evidence to decide when to stop.',
      ],
      [
        'Advanced3',
        6,
        'prepare-cloud-run',
        null,
        'Prepare a remote task, check the starting conditions and decide when a retry is safe.',
      ],
      [
        'Advanced4',
        7,
        'coordinate-repos',
        null,
        'Map dependencies and plan how to release or reverse a change across repositories.',
      ],
      [
        'Advanced5',
        6,
        'compare-agent-runs',
        null,
        'Compare approaches on matched tasks, including the effort it takes to check the work.',
      ],
    ],
  ],
  [
    'Development',
    [
      ['Advanced9', 2, 'prototype-one-journey', null, 'Build a disposable prototype and watch someone try it.'],
      ['Advanced9', 3, 'learn-a-codebase', null, 'Trace one behaviour through an unfamiliar project.'],
      ['Advanced9', 4, 'write-a-ticket', null, 'Turn a bug report into a ticket with observable acceptance criteria.'],
      ['Advanced9', 5, 'add-unit-tests', null, 'Exercise a rule with small examples and a deliberate fault.'],
      ['Advanced9', 6, 'add-end-to-end-tests', null, 'Reproduce a broken journey and check the repair in a browser.'],
      ['Advanced9', 7, 'write-a-changelog', null, 'Explain a release using the changes that actually shipped.'],
      [
        'Advanced9',
        8,
        'write-a-weekly-update',
        null,
        'Separate completed work from blockers and decisions for the team.',
      ],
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
        'Choose a composition, refine the image and check it at every size you need.',
      ],
      [
        'Media3',
        8,
        'direct-video-shot',
        null,
        'Plan the action, camera movement and ending of a shot. Check continuity in the result.',
      ],
      [
        'Media4',
        8,
        'design-sound-cue',
        null,
        'Design a sound for an event and check how it works in a mix and on repeat.',
      ],
      ['Media5', 8, 'review-3d-prop', null, 'Test a generated object in the scene where it will be used.'],
    ],
  ],
];

// What a reader arriving directly from search needs before copying the exercise.
const preparation = {
  'make-your-own-call':
    'Take a piece of paper. A hall has 40 seats. The organiser has 36 confirmed guests, four staff who need seats and two people on standby. Can either standby guest be promised a place? Record your answer and confidence before opening chat.',
  'learn-with-hints':
    'Choose something you want to be able to do yourself. For this exercise, use a spreadsheet and write a first attempt before you ask for help.',
  'test-a-better-brief':
    'Use two fresh conversations with the same assistant. Keep one example out of both while you revise the brief. Write down the right answer before you compare outputs.',
  'review-an-ai-session':
    'Pick a short exchange where the result looked plausible but needed rework. Remove names, private details and secrets. Keep the original request, the first wrong turn and what you actually checked.',
  'agree-the-brief':
    'Open a chat and play the person who runs the Monday meeting. Your team needs to decide which orders to chase. Let the assistant ask questions before you suggest a solution.',
  'prove-the-check':
    'Use a chat and a scrap of paper. Read the five orders in the brief and write down your own answer first. Keep it separate so you can test the comparison independently.',
  'resume-the-work':
    'Start a fresh conversation with no access to the earlier work. The handover below is all the assistant gets. Keep the original report out of the conversation for this trial.',
  'set-a-goal-for-one-run':
    'Try this in a chat. A colleague wants to halve the time players take to find a game. Decide what counts as success for a player who gives up before choosing.',
  'run-a-repair-loop':
    'Save both starter files in the same empty folder. The partial repair is already in site.mjs. Keep a spare copy of check.mjs outside the folder. Open the folder in a coding agent with Node.js 22 or later.',
  'prepare-a-cloud-run':
    'Use the two reports in the brief as a paper exercise. You can investigate the discrepancy in chat without starting a cloud job or uploading any files.',
  'coordinate-a-change-across-repositories':
    'Sketch three boxes for the catalogue, kiosk and website. Use the versions in the brief to walk through a release in chat. Keep this a planning exercise.',
  'compare-agent-runs':
    'Use a chat or spreadsheet. Write down the time saved and the cost of review separately. Decide which kinds of mistakes would justify a slower review.',
  'prototype-one-journey':
    'Give a coding agent a disposable project and a few sample games with different device requirements. Choose someone who can try the prototype without a walkthrough.',
  'learn-a-codebase':
    'Open a repository with a saved filter in a coding assistant. Give it read access. If your app uses a different setting, replace Touch with a choice you can observe yourself.',
  'write-a-ticket':
    'Bring a bug report, the affected version and a repository the assistant can read. Replace the game example with the journey you observed. Keep the ticket as a draft.',
  'add-unit-tests':
    'Use a working copy of a project with eligibility rules and a test runner. Supply the intended rules and run the existing tests once before asking for changes.',
  'add-end-to-end-tests':
    'Start the application locally and try the journey by hand. Give your coding agent the browser test command and a repeatable set of sample games, including one that does not support Touch.',
  'write-a-changelog':
    'Choose the last release and the version you are describing. Supply the change list, deployment status and a previous entry that shows how you write for this audience.',
  'write-a-weekly-update':
    'Choose a reporting week and gather the tickets, changes and rollout notes you can share. Include one unresolved decision so you can check whether it survives the summary.',
  'direct-an-image-from-brief-to-final-crop':
    'Use an image tool that can edit a selected draft. Pond is a game about guiding an orange paper boat home. Keep a wide title layout and a square thumbnail handy to test each draft.',
  'direct-a-single-shot':
    'Choose a still you can use with an image-to-video tool. It should show one paper boat and a jetty with a visible gap between them. Pick the exact point where the boat should stop.',
  'make-a-sound-cue':
    'Use a sound generator and an audio editor. In the game Pond two boats can arrive a quarter of a second apart. You will need to play two copies of the cue at that spacing.',
  'check-a-generated-3d-prop':
    'Have a reference image of a paper boat, a 3D generator and a scene where you can import the result. Put a 20 cm reference object in the scene for comparison.',
};

// The repair workflow starts one edit after the original lesson example.
function repairFiles(lesson) {
  const source = lesson.sections.find((s) => Number(s.number) === 2);
  const files = source.blocks.filter((b) => b.lang === 'js');
  const original = "let choice = 'All';";
  if (files.length !== 2 || !files[0].text.includes(original) || !files[1].text.includes("from './site.mjs'"))
    throw Error('Review the starter files for the repair workflow');
  return {
    'site.mjs': files[0].text.replace(original, 'let choice = saved;'),
    'check.mjs': files[1].text,
  };
}

export function workflowGroups(models) {
  const groups = workflows.map(([name, rows]) => ({
    name,
    items: rows.map(([key, n, skill, title, about]) => {
      const lesson = models.find((m) => m.out === key);
      const section = lesson.sections.find((s) => Number(s.number) === n);
      const briefs = section?.blocks.filter((b) => b.lang === 'assignment');
      if (!briefs?.length) throw Error('Missing workflow in ' + key + ' section ' + n);
      const slug = slugify(title || section.heading);
      const prepare = preparation[slug];
      const start = section.blocks.indexOf(briefs[0]);
      const end = section.blocks.indexOf(briefs.at(-1)) + 1;
      const check = section.blocks.slice(end).filter((b) => !b.markdown?.startsWith('To repeat this workflow,'));
      if (!prepare || !check.length) throw Error('Missing setup or check for ' + slug);
      return {
        page: 'workflow-' + slug,
        path: 'skills/' + slug + '/',
        category: name,
        prepare,
        files: key === 'Advanced2' ? repairFiles(lesson) : {},
        exercise: section.blocks.slice(start, end),
        check,
        key,
        skill,
        title: title || section.heading,
        about,
        id: section.id,
        url: lesson.url + '#' + section.id,
      };
    }),
  }));
  return [...groups, externalGroup];
}

export const homeIntro =
  'Choose a task, brief AI and check the result. Start with your first conversation, get help with everyday work or learn to direct an agent.';
export const paths = [
  ['New to AI', 'Try your first conversation', 'Plan a picnic in three short activities and check the answer.', 'walk'],
  ['Anyone working with an AI assistant', 'Delegate a task', 'Turn a weekly report into a clear brief.', 'pencil'],
  ['Working with agents', 'Run an agent', 'Give it a goal and decide when to stop.', 'team'],
];
export const skillIntro =
  'Choose a workflow and replace the words in square brackets with your own details. Open the workflow for checks, installation instructions and a practice exercise.';
export const skillHelp =
  'To reuse a method, open the skill file and read it. Save it as SKILL.md in a folder named after the skill inside your agent’s skills directory, or paste the instructions into chat.';
