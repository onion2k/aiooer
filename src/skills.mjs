import fs from 'node:fs';
import path from 'node:path';
import { load, JSON_SCHEMA } from 'js-yaml';
import { ROOT } from './paths.mjs';

// Shared skills need different examples in different workflows. Each example
// is also a small first request the reader can use to check the installation.
const examples = {
  'make-your-own-call':
    'Help me compare my seating decision with a second opinion. Ask for my reasoning before you show yours.',
  'learn-with-hints':
    'Coach me through a spreadsheet formula. Give me one hint at a time and save a new example for me to solve alone.',
  'test-a-better-brief':
    'Help me test one revision to my meeting-note prompt. I will run the original and revised versions in separate chats.',
  'review-an-ai-session':
    'Review this short exchange and help me practise one better intervention. Ask what I verified before diagnosing it.',
  'agree-the-brief':
    'Help me brief a shorter Monday report. Ask what the meeting needs to decide and stop when we have a trial we can agree on.',
  'prove-the-check':
    'Show which mistakes a row count would miss in this order report. Give me a correct example and a changed owner that the check must catch.',
  'resume-the-work':
    'Review this handover against the current report. Which claims can you verify and what should the next person check first?',
  'set-a-goal-for-one-run':
    'We want players to find a game faster. Write a goal for one trial and show how a worse experience could still beat our target.',
  'run-a-repair-loop':
    'In the exercise folder, reproduce the failure with node check.mjs. Explain the first failing case and stop before editing.',
  'prepare-a-cloud-run':
    'Compare these two test logs. What should I check before paying for another cloud run? Leave the job stopped.',
  'coordinate-a-change-across-repositories':
    'Plan the catalogue change for kiosks that update late. Show which combinations can run together and how to reverse the rollout. Make no edits.',
  'compare-agent-runs':
    'Compare these paired reviews with and without the skill. Which tasks justify the extra time and where is the evidence too thin?',
  'prototype-one-journey':
    'Help me agree a one-hour prototype to test whether a visitor can find a playable game. Stop at the brief.',
  'learn-a-codebase':
    'Compare these onboarding notes with the code that restores a saved filter. Trace one example and flag any step you cannot verify.',
  'write-a-ticket':
    'Turn this Back button report into a reproducible ticket. Ask about the expected behaviour before proposing acceptance checks.',
  'add-unit-tests':
    'Given this eligibility rule, show a small input that distinguishes the correct implementation from one that accepts every game.',
  'add-end-to-end-tests':
    'Review this browser test. Show how to prove it catches the lost filter and how to tell a broken test environment apart.',
  'write-a-changelog':
    'Check these release notes against the supplied release range. Flag anything that was merged but has no evidence of shipping.',
  'write-a-weekly-update':
    'Reconcile the week’s tickets and deployment notes. Draft an update that separates verified progress from decisions still needed.',
  'direct-an-image-from-brief-to-final-crop':
    'Plan two cover compositions for Pond. Keep the title area clear and tell me how to test the boat at thumbnail size.',
  'direct-a-single-shot':
    'Plan four seconds of motion from this still. Keep the camera fixed and describe the frame where the boat reaches the jetty.',
  'make-a-sound-cue':
    'Design a cue for a boat arriving. How would you test whether I can hear two arrivals a quarter of a second apart?',
  'check-a-generated-3d-prop':
    'Turn this boat reference into an import checklist for a 20 cm prop. Explain what I need to inspect in the scene.',
};

export const installIntro =
  'Read the instructions first. To use the skill in one project, download the file and create the folders for your tool inside the project root. Save the file as SKILL.md. If a file is already there, compare the two before replacing it.';
export const installCheck =
  'Open the project in a fresh session. Select the skill and send the example request with the inputs it needs. If the skill is missing, check the folder name and make sure the file hasn’t been saved as SKILL.md.txt.';
export const chatHelp =
  'For a single conversation, paste the instructions into chat followed by your request. Give the assistant the relevant material. It can only inspect files or run tools it has access to.';

const required = [
  'author',
  'version',
  'category',
  'source',
  'homepage',
  'language',
  'requirements',
  'recommended-model-size',
  'model-size-reason',
  'inputs',
  'result',
  'lesson',
  'workflow',
];

export function parseSkill(name, source) {
  const match = /^---\n([\s\S]*?)\n---\n+([\s\S]+)$/.exec(source.replaceAll('\r\n', '\n').trim());
  const invalid = (reason) => {
    throw Error('skills/' + name + '/SKILL.md — ' + reason);
  };
  if (!match) invalid('missing frontmatter or instructions');
  const data = load(match[1], { schema: JSON_SCHEMA });
  const instructions = match[2];
  const title = /^# (.+)\n/.exec(instructions)?.[1];
  if (
    Object.keys(data ?? {}).some(
      (key) => !['name', 'description', 'metadata', 'license', 'disable-model-invocation'].includes(key),
    )
  )
    invalid('unsupported frontmatter field');
  if (!title || data?.name !== name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64)
    invalid('invalid name or heading');
  const { description, metadata: m } = data;
  const manual = data['disable-model-invocation'];
  if (manual !== undefined && typeof manual !== 'boolean') invalid('disable-model-invocation must be a boolean');
  if (typeof description !== 'string' || !description.trim() || description.length > 1024)
    invalid('invalid description');
  if (
    !m ||
    typeof m !== 'object' ||
    Array.isArray(m) ||
    required.some((key) => !Object.hasOwn(m, key)) ||
    Object.values(m).some((v) => typeof v !== 'string' || !v.trim())
  )
    invalid('metadata must include non-empty strings for ' + required.join(', '));
  const size = m['recommended-model-size'];
  if (!['small', 'medium', 'large'].includes(size)) invalid('invalid recommended model size');
  if (!/^\d+\.\d+\.\d+$/.test(m.version)) invalid('invalid version');
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(m.source)) invalid('invalid repository URL');
  return {
    name,
    title,
    manual: manual === true,
    description: description.trim(),
    instructions,
    metadata: m,
    inputs: m.inputs,
    result: m.result,
    size,
    reason: m['model-size-reason'],
  };
}

export function readSkill(name) {
  const source = fs.readFileSync(path.join(ROOT, 'skills', name, 'SKILL.md'), 'utf8');
  const skill = parseSkill(name, source);
  const file = path.join(ROOT, 'skills', name, 'agents/openai.yaml');
  const policy = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  if (skill.manual !== (load(policy, { schema: JSON_SCHEMA })?.policy?.allow_implicit_invocation === false))
    throw Error('Check invocation settings in SKILL.md and agents/openai.yaml for ' + name);
  return { ...skill, source, policy };
}

export const sizeGuide = {
  title: 'What do small, medium and large mean?',
  intro:
    'Small, medium and large are relative to the models you can choose from. Think about the judgement you want the assistant to exercise. Take three jobs that all sound like “write the release notes”.',
  examples: [
    {
      tier: 'Small',
      model: 'Claude Haiku 4.5',
      text: 'Start with a fast, inexpensive model for a tightly defined job. You have an approved list of changes. Put each one into a sentence a player will understand. The facts are in front of you and you can check each sentence against its source.',
    },
    {
      tier: 'Medium',
      model: 'Claude Sonnet 5.5',
      text: 'Try a general-purpose model when you need to weigh several sources. You have tickets, a release record and a draft. Work out which claims the evidence supports. One ticket says “done” but the change is still with the testers.',
    },
    {
      tier: 'Large',
      model: 'Claude Opus 5.5',
      text: 'Try a stronger reasoning model when one conclusion changes the next. The website and two versions of the app use the same service. Tuesday’s change to the service was reversed on Wednesday. Work out which players still have the fix and how to check each answer.',
    },
  ],
  meaning:
    'The examples come from one family so you can compare like with like. The Models directory lists no parameter count for any of these three. The labels describe which jobs we’d try with each model. For a creative skill, the recommendation applies to the assistant directing the work. You’ll still need a tool that can make the asset.',
  test: 'Try a case where you know the answer. If the assistant misses the reversal, first check that it could see Wednesday’s release record. A larger model can’t read a record you left out. If it had the evidence, try the same case one size up. Keep the least expensive option that passes your checks once you include the time you spend correcting it. We haven’t benchmarked these skills.',
};
export function skillByline(g) {
  const m = g.metadata;
  return [m.category + ' skill', 'v' + m.version, m.author, m.language].join(' · ');
}

export function skillGuide(workflow, skill, workflows, site) {
  const { name, metadata: m } = skill;
  const example = examples[workflow.page.slice('workflow-'.length)];
  const urls = [m.workflow, ...(m['related-workflows']?.split(/\s+/) ?? [])];
  const linked = urls.map((url) => workflows.find((w) => site + w.path === url && w.skill === name));
  const primary = linked[0];
  if (
    !example ||
    linked.some((w) => !w) ||
    !linked.includes(workflow) ||
    new Set(linked).size !== linked.length ||
    m.homepage !== site ||
    m.lesson !== site + primary.url ||
    m.category !== primary.category
  )
    throw Error('Check skill metadata and example for ' + workflow.page);
  return {
    ...skill,
    example,
    invocation:
      skill.manual &&
      'Start this skill yourself when you want it. Claude Code and VS Code read this setting from SKILL.md. For Codex, save the extra file below to prevent automatic selection. Other tools may ignore these settings.',
    policyPath: skill.manual && `.agents/skills/${name}/agents/openai.yaml`,
    related: linked.filter((w) => w !== workflow).map((w) => ({ title: w.title, page: w.page, path: w.path })),
    lesson: primary.key + '#' + primary.id,
    tools: [
      {
        label: 'Codex CLI or IDE',
        path: `.agents/skills/${name}/SKILL.md`,
        invoke: '$' + name,
        docs: 'https://developers.openai.com/codex/skills/',
      },
      {
        label: 'Claude Code',
        path: `.claude/skills/${name}/SKILL.md`,
        invoke: '/' + name,
        docs: 'https://code.claude.com/docs/en/skills',
      },
    ],
  };
}
