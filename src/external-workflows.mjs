// Editorial exercises, not redistributed third-party skills.
export const directory = 'https://www.skills.sh/';
export const selection =
  'These eight skills appeared in the top 25 on the all-time skills.sh leaderboard when we checked on 21 December 2026. We chose different jobs to try. Install counts tell you about uptake. Try the exercise before deciding whether a skill improves your work.';
export const review =
  'Read the publisher’s instructions, scripts and dependencies before installing. Check which files, accounts and services the skill can use. Start in a disposable project with sample data. The exercise below is our own. You can also use it as a checklist without installing anything.';

const picks = [
  {
    skill: 'find-skills',
    repo: 'vercel-labs/skills',
    publisher: 'Vercel Labs',
    title: 'Find a skill for a recurring task',
    about: 'Compare two candidates for a job you repeat and decide whether either is worth installing.',
    capability:
      'Find Skills helps an agent search the skills directory and suggest packages. A search result is a lead. You still have to decide whether the instructions fit the job.',
    prepare:
      'Take a job you did twice last month. Write down the input, the output and one thing that must stay private. Use the example below if you need a starting point.',
    brief: 'Shortlist without installing',
    prompt:
      'Use find-skills to look for a way to turn local meeting notes into a list of decisions, owners and open questions. The notes cannot leave the project. Search with generic terms only. Do not install or run anything.\n\nCompare up to two candidates. Link to the instructions and identify any network service, script or account each requires. Mark anything you could not inspect. Include a plain chat alternative.',
    check:
      'Open the cited files yourself. Can you trace what would happen to the notes? If a candidate uploads them or you cannot establish where they go, leave it out. Try a sample with an unassigned decision. An invented owner fails the test even if the formatting looks excellent.',
  },
  {
    skill: 'agent-browser',
    repo: 'vercel-labs/agent-browser',
    publisher: 'Vercel Labs',
    title: 'Replay a browser journey',
    about:
      'Give an agent a journey you know and ask for evidence at the point where the interface might lose your choice.',
    capability:
      'Agent Browser lets an agent inspect a page, use its controls and take screenshots through a command-line tool. The skill supplies instructions for that tool.',
    prepare:
      'Use a local demo with a filter and a detail page. Try the journey yourself and note the expected result. Use a clean browser profile with no signed-in accounts.',
    brief: 'Check what survives Back',
    prompt:
      'Use agent-browser on the local demo URL I supply. Stay on that site. Choose the Touch filter, note the first two titles, open the first item and go Back once. Record the selected filter and the visible titles again. Capture the final screen.\n\nSeparate what you observed from any proposed explanation. If you cannot find a control, stop and say where. Do not change the app.',
    check:
      'Compare the selected control and the list. A page can display Touch while showing everything. Repeat with another filter to see whether the fault follows the choice. Keep the shortest sequence that reproduces the mismatch.',
  },
  {
    skill: 'design-mobile-apps',
    repo: 'designed-by-ai/skills',
    publisher: 'Designed by AI',
    title: 'Design the difficult mobile screen',
    about: 'Try a mobile layout with a full list, an empty result and a long label before committing to a design.',
    capability:
      'The design-mobile-apps skill uses Sleek to create projects and generate screens from a brief. It sends work to an external service and needs an authorised connection.',
    prepare:
      'Use invented content. Check the service’s account terms and costs. Decide which action must remain available when the list is empty. A paper sketch is enough for the first pass.',
    brief: 'Design a way out of an empty list',
    prompt:
      'Use design-mobile-apps to plan two states of a phone screen for a library. A reader has filtered by branch and language. In the first state show three books. In the second there are no matches. Keep both filters visible. One branch is called North Riverside Community Library.\n\nDescribe both screens and wait for my approval before sending anything to Sleek or using credits. After approval, generate only these two screens.',
    check:
      'Cover the explanation and ask someone to remove just the language filter. Can they tell which branch will remain selected? Check the long name at the smallest intended width. A static picture can show the proposed control. Test its behaviour separately in the working app.',
  },
  {
    skill: 'hyperframes-cli',
    repo: 'heygen-com/hyperframes',
    publisher: 'HeyGen',
    title: 'Preview a video before rendering',
    about: 'Catch a clipped title or a missing frame in a short HTML composition before paying for a full render.',
    capability:
      'HyperFrames CLI supports project setup, validation, preview and video rendering. Its skill guides an agent through those operations.',
    prepare:
      'Use an empty working folder and text you wrote yourself. Check the publisher’s runtime and browser requirements. Agree the output size and a limit of one draft.',
    brief: 'Check a six-second title sequence',
    prompt:
      'Use hyperframes-cli to prepare a six-second, 1280 by 720 title sequence in this test folder. Show “Friday workshop” for three seconds, then “Bring a notebook” for three seconds. Use local fonts and no external assets.\n\nValidate the composition and preview the beginning, the change at three seconds and the end. Report any warnings and wait before rendering a draft.',
    check:
      'Inspect the frame immediately before the change and the first one after it. Look for a blank frame, overlapping lines and text outside the picture. After approving a draft, play the exported file from start to finish. A successful validation alone cannot tell you whether the words are readable.',
  },
  {
    skill: 'grill-me',
    repo: 'mattpocock/skills',
    publisher: 'Matt Pocock',
    dependency: 'grilling',
    title: 'Pressure-test a plan in conversation',
    about: 'Use a short interview to find the decision that would change what you build.',
    capability:
      'The grill-me entry delegates to the grilling skill. Check that both are available. The interview follows a decision through its consequences and can draw on project context.',
    prepare:
      'Choose an unsettled proposal. Write down one expensive assumption and keep it to yourself for the first few questions.',
    brief: 'Find the unresolved policy',
    prompt:
      'Use grill-me to interview me about a waiting list for a sold-out workshop. Ask one question at a time. Start with what happens when a place becomes free. Follow my answer into an awkward case.\n\nAfter four answers, stop. Record decisions, assumptions and a single unresolved question that would change the design. Do not write code.',
    check:
      'Suppose the first person offered a place is asleep. Can you now tell the next person when they might hear back? If the summary silently invented a deadline, mark it unresolved. Make a decision, then replay the example.',
  },
  {
    skill: 'frontend-design',
    repo: 'anthropics/skills',
    publisher: 'Anthropic',
    title: 'Give an interface a visual direction',
    about: 'Choose a visual idea for a page and check that it helps someone complete a task.',
    capability:
      'Anthropic’s frontend-design skill guides choices about typography, composition and visual identity when an agent builds an interface.',
    prepare:
      'Start in a throwaway web project. Bring the actual text and a single reader goal. For the example, the reader needs to find a departure time quickly.',
    brief: 'Make the next departure obvious',
    prompt:
      'Use frontend-design to propose two visual directions for a ferry timetable. One should feel like a harbour noticeboard, the other like a pocket timetable. The next boat leaves at 14:10 from Pier 3. The 14:40 is cancelled. Explain how each design distinguishes them without relying on colour.\n\nWait for my choice, then build only the timetable, using local assets. Show it at phone and desktop widths.',
    check:
      'Give someone five seconds to tell you the next boat and pier. Check again with a long destination, keyboard navigation and enlarged text. If the cancelled trip draws the eye first, change the hierarchy before polishing the decoration.',
  },
  {
    skill: 'handoff',
    repo: 'mattpocock/skills',
    publisher: 'Matt Pocock',
    title: 'Hand a session to a fresh agent',
    about: 'Test a handover by asking a fresh session to find the next decision without the original chat.',
    capability:
      'Handoff writes a summary for a future agent to a temporary file. The reader can specify what the next session needs to do.',
    prepare:
      'Practise with the invented notes below. Check where temporary files are stored and who can read them. Review the file before you share it.',
    brief: 'Preserve a disputed result',
    prompt:
      'Use handoff for a new session that will investigate our export button. The change is in a draft branch. The unit checks passed. Nobody has opened the downloaded file yet. A colleague thinks the encoding is wrong, but we have no sample.\n\nWrite the handover, report its location and stop. Keep observations separate from guesses. Do not change any project files.',
    check:
      'Open a fresh session with just the handover and ask “What has actually passed, and what would you inspect first?” It should request or produce a sample export before diagnosing the encoding. If it says the change shipped, find the sentence that misled it.',
  },
  {
    skill: 'remotion-best-practices',
    repo: 'remotion-dev/skills',
    publisher: 'Remotion',
    title: 'Make a reusable video template',
    about: 'Turn one React composition into two videos and check what breaks when the input changes.',
    capability:
      'Remotion’s skill supplies guidance for building videos in React, including the timing of sequences and the use of composition inputs.',
    prepare:
      'Use a local Remotion project and a clean working copy. Choose two examples that put different demands on the layout. Agree how many frames each title should occupy.',
    brief: 'Test short and long titles',
    prompt:
      'Use remotion-best-practices to build a five-second title card at 30 frames per second. Accept the title and date as inputs. Try “Open day” and “An evening with the neighbourhood orchestra” with the same date. Keep the final second still.\n\nShow frames 0, 120 and 149 for both versions. Use no network assets. Wait for review before exporting.',
    check:
      'Five seconds at 30 frames per second gives 150 frames numbered 0 to 149. Compare the last two requested frames and scrub between them. Check that the longer title leaves the date readable. Change only the inputs for a third title to prove the template is reusable.',
  },
];

export const externalGroup = {
  name: 'External',
  items: picks.map((p) => {
    const id = 'external-' + p.skill;
    return {
      ...p,
      external: true,
      id,
      page: 'workflow-' + id,
      path: 'skills/' + id + '/',
      category: 'External',
      url: directory + p.repo + '/' + p.skill,
      source: 'https://github.com/' + p.repo,
      assignment: p.brief + '\n\n' + p.prompt,
      files: {},
    };
  }),
};
