// Shared skills need different examples in different workflows. Each example
// is also a small first request the reader can use to check the installation.
const examples = {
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

const guidance = {
  'agree-the-brief': [
    'The problem, who experiences it and any decisions you have already made.',
    'A brief you can hand to someone else, including a difficult case, limits and a stopping point.',
  ],
  'prove-the-check': [
    'An agreed rule, a correct result and a plausible mistake.',
    'A repeatable test that distinguishes them, with evidence of what it caught and what it missed.',
  ],
  'resume-the-work': [
    'The last handover, the current work and any evidence behind claims of completion.',
    'A short account of what still holds, what needs checking and who can take the next step.',
  ],
  'set-agent-goals': [
    'The change you want, how things work today and what must stay true.',
    'An assignment for one run and a counterexample that meets the target while letting the user down.',
  ],
  'run-agent-loop': [
    'A reproducible failure, a check you trust, the files the agent can change and an attempt limit.',
    'The commands and observations behind the diagnosis, the result of each attempted repair and any remaining uncertainty.',
  ],
  'prepare-cloud-run': [
    'The revision, setup commands, required access and any local or remote logs you can share.',
    'A launch brief or diagnosis identifying missing prerequisites, evidence to keep and when a retry makes sense.',
  ],
  'coordinate-repos': [
    'A sample record, the projects that write and read it, and the versions still in use.',
    'A compatibility table, work for each repository and an order for releasing or reversing the changes.',
  ],
  'compare-agent-runs': [
    'Matched tasks, results from both versions and the human effort each took.',
    'A recommendation on where to use the change, which failures matter most and what would change the recommendation.',
  ],
  'direct-image-generation': [
    'The subject, final sizes, space for text and any reference details to preserve.',
    'A composition or prompt, the reason for choosing it and a record of which crops still need checking.',
  ],
  'direct-video-shot': [
    'The starting frame or concept, duration, intended movement and final frame.',
    'A timed shot plan or take, with a specific revision if movement or continuity breaks.',
  ],
  'design-sound-cue': [
    'The event, playback conditions, repeat interval and sounds that need to stay audible.',
    'A cue brief or take, a listening test and a targeted change for any problem you hear.',
  ],
  'review-3d-prop': [
    'A reference, real dimensions, intended movement and the application that will import the asset.',
    'A generation brief and checks for scale, geometry and movement, including what still needs testing in the scene.',
  ],
};

export const installIntro =
  'Read the instructions first. To use the skill in one project, download the file and create the folders for your tool inside the project root. Save the file as SKILL.md. If a file is already there, compare the two before replacing it.';
export const installCheck =
  'Open the project in a fresh session. Select the skill and send the example request with the inputs it needs. If the skill is missing, check the folder name and make sure the file hasn’t been saved as SKILL.md.txt.';
export const chatHelp =
  'For a single conversation, paste the instructions into chat followed by your request. Give the assistant the relevant material. It can only inspect files or run tools it has access to.';

export function skillGuide(workflow, source) {
  const name = workflow.skill;
  const example = examples[workflow.page.slice('workflow-'.length)];
  // The guide publishes a deliberately small format with a one-line description.
  const match = /^---\nname: (.+)\ndescription: (.+)\n---\n\n(# (.+)\n\n[\s\S]+)$/.exec(source?.trim());
  if (!match || match[1] !== name || !example || !guidance[name])
    throw Error('Check skill and example for ' + workflow.page);
  return {
    inputs: guidance[name][0],
    result: guidance[name][1],
    example,
    description: match[2],
    instructions: match[3],
    title: match[4],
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
