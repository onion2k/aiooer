import fs from 'node:fs';
import path from 'node:path';
import { load, JSON_SCHEMA } from 'js-yaml';
import { ROOT } from './paths.mjs';

// Keep the starting request specific to the method and leave the worked scenario in its lesson.
const templates = {
  'agree-the-brief': [
    'Help me turn [idea] into a brief for [person or agent]. Ask one question at a time about who needs the change, what they should be able to do and what must stay the same. Test the brief against a difficult case. Agree how to judge the result and when to stop before starting work.',
    'Could someone else recognise a good result and name one tempting change that falls outside the brief?',
  ],
  'prove-the-check': [
    'Test whether [check] catches a violation of [rule]. Predict the outcome for a known good case and for a copy with one plausible mistake. Keep the originals intact. Compare the predictions with what the check actually observed and identify what could still slip through.',
    'Confirm the good case passes and the changed case fails for the right reason. A check that never ran tells you nothing about the rule.',
  ],
  'resume-the-work': [
    'Help me resume [task] using [handover and current work]. Compare the last decisions and completion claims with the evidence available now. Flag anything stale or unverifiable. Give me the first safe next step and explain what it will establish.',
    'Pick one claim marked complete. Can you find the evidence for it in the current version?',
  ],
  'make-your-own-call': [
    'Help me decide [question] using [evidence]. Wait while I privately record my answer, confidence and what would change my mind. Give your independent view before asking for mine. Compare our assumptions and suggest a check I can perform myself.',
    'Can you say which observation changed your mind or why the evidence supports your original judgement?',
  ],
  'learn-with-hints': [
    'I want to learn [technique]. Here is my attempt at [task]. Find the first step I am unsure about. Give me one hint and wait for my next attempt. Once I can explain the method, give me a different problem to solve without help.',
    'Try the new problem with the chat closed. Explain why your answer works and how you could spot a mistake.',
  ],
  'test-a-better-brief': [
    'Help me improve [instruction] after [observed failure]. Agree how to score the output. Change one instruction and give me both versions to try in fresh sessions. I will keep a case aside. Wait for my results before recommending which version to keep.',
    'Try both versions on the reserved case and one the original handled well. Look for a regression before adopting the change.',
  ],
  'review-an-ai-session': [
    'Review [redacted exchange] against [intended result]. Ask what I checked. Find the earliest point where we had enough information to change course. Rehearse a better response with me and suggest one habit I can test next time.',
    'Look at what you knew at the time. Could you have spotted the problem then, and how will you tell if the new habit helped?',
  ],
  'set-a-goal-for-one-run': [
    'Turn [ambition] into one bounded assignment. Establish the starting point, who benefits, what to measure and what must stay true. Show how the measure could improve while the experience gets worse. Revise the acceptance checks and set a stopping rule.',
    'Apply the checks to the misleading improvement. Would the agent still be able to claim success?',
  ],
  'run-a-repair-loop': [
    'Investigate [observed failure]. I expect [behaviour]. You may change [scope] for up to [limit]. Reproduce the fault with [check] and keep that check intact. If you cannot reproduce it, stop and report what you observed.\n\nFor each attempt, state a likely cause, predict what would change, make one reversible edit and rerun the check. Use the result to choose the next step. Stop when the check passes, evidence runs out or you reach the limit. Verify a related case and report what remains uncertain.',
    'Replay the original failure and a nearby case that worked before. Check that each attempt followed from evidence and that the definition of success stayed fixed.',
  ],
  'prepare-a-cloud-run': [
    'Prepare a remote run for [task] from [starting version]. Identify the inputs, dependencies, minimum access, cost limit and cancellation method. Plan a read-only check against [known result]. Specify what evidence to bring back and when a retry would be safe. Leave the job stopped.',
    'Could a clean worker reproduce the starting state? Make sure you can retrieve the evidence and detect a partial run before paying for a retry.',
  ],
  'coordinate-a-change-across-repositories': [
    'Plan [change] across [repositories]. Trace the dependency, identify owners and list versions that may coexist. Give each repository a bounded task and a check. Test the proposed release order on paper, including a delayed update and a rollback. Flag any unsafe combination. Make no edits.',
    'Follow one use of the changed interface through the rollout. Can every supported version still work if one deployment fails?',
  ],
  'compare-agent-runs': [
    'Compare [current approach] with [proposed change] on [matched tasks]. Use the same acceptance checks. Separate output quality, review time, cost and serious errors. Identify where each approach wins and what evidence would change the recommendation.',
    'Inspect a pair of runs yourself. Look for differences in the starting conditions and failures hidden by the average.',
  ],
  'prototype-one-journey': [
    'Plan a disposable prototype to learn whether [user] can [complete a task]. Choose the smallest journey that tests [assumption]. Identify what can be simulated, what must work and what to observe without coaching the participant.',
    'Watch someone try the task. Which action gave you evidence about the assumption, and what should you change before building further?',
  ],
  'learn-a-codebase': [
    'Trace [observable behaviour] through [project] from entry point to result. Cite the relevant files and decisions. Predict what happens when one input changes and suggest a safe way to check it. Mark any steps you inferred.',
    'Change the input and compare the observed result with the prediction. Revisit the first place where they diverge.',
  ],
  'write-a-ticket': [
    'Turn [report] into a draft ticket for [team]. Separate observed behaviour from suspected causes. Include the affected version, starting conditions, reproduction steps, expected result and acceptance checks. Ask about missing facts before inventing details.',
    'Could a teammate reproduce the issue and verify the outcome without first accepting your theory about its cause?',
  ],
  'add-unit-tests': [
    'Design unit tests for [rule] in [component]. Derive expected results from the rule. Include a boundary case and the smallest input that distinguishes a likely bug from correct behaviour. Show how to prove the tests catch that bug in isolation.',
    'Introduce the predicted fault in a disposable copy. Check the intended test fails, then restore the code and run the suite again.',
  ],
  'add-end-to-end-tests': [
    'Design a repeatable browser test for [user journey]. Start from [known state], follow the controls a user sees and verify [visible outcome]. Explain how to isolate test data and distinguish a product failure from a setup problem.',
    'Try a version with the journey broken. Confirm the test reaches the relevant step and fails on the visible outcome.',
  ],
  'write-a-changelog': [
    'Draft a changelog for [release] from [change and deployment records]. Group changes by their effect on [audience]. Explain any action readers need to take. Keep changes with uncertain release status in a separate review list.',
    'Trace each published claim to the shipped version. Check whether a feature flag or staged rollout changes who can use it.',
  ],
  'write-a-weekly-update': [
    'Draft an update for [audience] covering [dates] from [records]. Separate verified outcomes, work in progress, blockers and decisions needed. Give an owner and next action where the records support them. Flag conflicting evidence.',
    'Can the reader tell what changed this week and which decision needs their attention? Check one completion claim against its source.',
  ],
  'direct-an-image-from-brief-to-final-crop': [
    'Plan an image of [subject] for [uses and sizes]. Compare compositions against the space available and the details that must survive every crop. Help me choose a direction. For each revision, name the one thing to change and what to preserve.',
    'View each crop at its final size. Can you still recognise the subject and read any text without covering a detail that matters?',
  ],
  'direct-a-single-shot': [
    'Plan a [duration] shot for [purpose] starting from [still or concept]. Describe the subject’s action and camera movement separately. Set the final frame and cut point. Give me a generation prompt and continuity checks for the resulting take.',
    'Watch at normal speed, then compare the start, middle and end. Check that the action reads clearly and the cut works in context.',
  ],
  'make-a-sound-cue': [
    'Design a cue for [event] in [listening environment]. Define its onset, duration and character. Account for [other sounds] and the shortest gap between events. Give me a generation prompt and a listening test for the mix.',
    'Play the cue in context at the closest expected spacing. Can a listener identify each event and still hear the other important sounds?',
  ],
  'check-a-generated-3d-prop': [
    'Review [asset] against [reference] for use in [scene]. Check dimensions, orientation, pivot, hidden surfaces and materials under the intended lighting and movement. Separate defects you can observe from checks I need to run after import.',
    'Place the prop beside an object of known size. View it from each required angle and move it as the scene requires.',
  ],
};

export const installIntro =
  'Read the instructions first. To use the skill in one project, download the file and create the folders for your tool inside the project root. Save the file as SKILL.md. If a file is already there, compare the two before replacing it.';
export const installCheck =
  'Open the project in a fresh session. Select the skill and send your completed brief. If the skill is missing, check the folder name and make sure the file hasn’t been saved as SKILL.md.txt.';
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
      model: 'Claude Haiku 5.5',
      text: 'Start with a fast, inexpensive model for a tightly defined job. You have an approved list of changes. Put each one into a sentence a player will understand. The facts are in front of you and you can check each sentence against its source.',
    },
    {
      tier: 'Medium',
      model: 'Claude Sonnet 5.6',
      text: 'Try a general-purpose model when you need to weigh several sources. You have tickets, a release record and a draft. Work out which claims the evidence supports. One ticket says “done” but the change is still with the testers.',
    },
    {
      tier: 'Large',
      model: 'Claude Opus 5.6',
      text: 'Try a stronger reasoning model when one conclusion changes the next. The website and two versions of the app use the same service. Tuesday’s change to the service was reversed on Wednesday. Work out which players still have the fix and how to check each answer.',
    },
  ],
  meaning:
    'The examples come from one family so you can compare like with like. The Models directory lists no parameter count for any of these three. The labels describe which jobs we’d try with each model. For a creative skill, the recommendation applies to the assistant directing the work. You’ll still need a tool that can make the asset.',
  test: 'Try a case where you know the answer. If the assistant misses the reversal, first check that it could see Wednesday’s release record. A larger model can’t read a record you left out. If it had the evidence, try the same case one size up. Keep the least expensive option that passes your checks once you include the time you spend correcting it. We haven’t benchmarked these skills.',
};

// What is wrong with the guide's examples, all of it at once. A model is passed
// by its successor without anyone thinking of this page, and the guide would go
// on recommending it. It also tells readers that none of the three has a
// published parameter count, so that is held here too.
export function sizeGuideFaults(examples, models, parameters) {
  return examples.flatMap(({ model }) => {
    const m = models.find((x) => x.name === model);
    if (!m) return [`${model} is not in the directory`];
    return [
      !m.does.includes('chat') && `${model} does not chat`,
      m.status !== 'current' && `${model} is ${m.status}, not current`,
      parameters(m.size) && `${model} has a parameter count, and the guide says it has none`,
    ].filter(Boolean);
  });
}

export function skillByline(g) {
  const m = g.metadata;
  return [m.category + ' skill', 'v' + m.version, m.author, m.language].join(' · ');
}

export function skillGuide(workflow, skill, workflows, site) {
  const { name, metadata: m } = skill;
  const [prompt, verify] = templates[workflow.page.slice('workflow-'.length)] ?? [];
  const urls = [m.workflow, ...(m['related-workflows']?.split(/\s+/) ?? [])];
  const linked = urls.map((url) => workflows.find((w) => site + w.path === url && w.skill === name));
  const primary = linked[0];
  if (
    !prompt ||
    !verify ||
    linked.some((w) => !w) ||
    !linked.includes(workflow) ||
    new Set(linked).size !== linked.length ||
    m.homepage !== site ||
    m.lesson !== site + primary.url ||
    m.category !== primary.category
  )
    throw Error('Check skill metadata and template for ' + workflow.page);
  return {
    ...skill,
    template: 'Adapt this brief\n\n' + prompt,
    verify,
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
