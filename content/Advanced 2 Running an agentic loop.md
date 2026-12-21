# Lesson 2: Running an agentic loop

2026-12-19 · Chris Neale

## About this lesson

A chat assistant can give you an excellent explanation of why a filter might break. An agent with a terminal can try an explanation, discover that it's wrong and follow the evidence somewhere you hadn't thought to look. You get to decide what evidence it can obtain, which changes it can make and when it has done enough.

You'll need a coding agent that can edit files and run commands, an empty disposable folder and Node.js 22 or later for the practical exercise. There's a worked run for anyone reading without those tools. The example needs no packages, accounts or connection to the games site.

## 1. Watch who makes the next decision

**In plain terms.** At each turn the model proposes an action. Software decides whether and how to carry it out. The result goes back into the conversation and can change what the model does next. **Who should read it:** anyone who wants to leave a task running without approving every step.

Imagine you type "Fix the filter" and go for lunch. In one setup the model replies with a patch and the conversation ends. In another it asks to read a file. The application reads it, sends back the contents and asks the model what to do next. You may see a single task in both applications. In the second, the application is doing some of the work you used to do between messages.

That application is often called the harness. It has a model, a set of tools, a record of the work and some rules about when to give control back to you. Here's one way to organise it.

```mermaid
flowchart LR
  A[Read the goal and latest evidence] --> B[Choose a tool or propose finishing]
  B --> C[Check limits and permissions]
  C --> D[Run the tool or verify the result]
  D --> E[Record the observation]
  E --> A
```

The model might propose running a test. The harness can run it in the project directory, capture its exit status and return the failed assertion. A test failure is a perfectly good observation. The model can use it to choose a different action. A tool that only replies "Something went wrong" leaves it guessing.

![A puffin builds a bridge for a toy car. The deck breaks in the middle when the car rolls onto it. The puffin adds a brace and runs the same car across again.](illustration/bridge)

The broken deck tells the puffin where to make a change. Keeping the car the same matters too. If the puffin swapped it for a lighter one, what would a successful crossing tell you about the repair?

There are two decisions about finishing. The model can decide that it has nothing useful left to do. The person or system that commissioned the work can decide whether the result is acceptable. If you want ten unattended runs to mean the same thing, arrange for the second decision to use a check you control.

## 2. Give an agent a small world to work in

**In plain terms.** Start with a real fault you can reproduce in seconds. Keep the expected result somewhere you control. **Who should read it:** anyone trying a coding agent for the first time.

Open an empty folder in your editor. Save the first block as `site.mjs`. It represents a list of games and three ways of arriving at it. A visitor who takes the Back route has already selected Touch.

```js
const games = [
  { name: 'Pond', touch: true },
  { name: 'Keys', touch: false },
  { name: 'Orbit', touch: true },
];

export function visit(route, saved) {
  let choice = 'All';
  if (route === 'choose') choice = saved;
  const visible = games
    .filter(game => choice === 'All' || game.touch)
    .map(game => game.name);
  if (route === 'back') choice = saved;
  return { choice, visible };
}
```

Save the next block as `check.mjs` beside it. A check compares what actually happened with an answer you supplied. This one prints every observation, even when the answers disagree.

```js
import { visit } from './site.mjs';
import { isDeepStrictEqual } from 'node:util';

const all = ['Pond', 'Keys', 'Orbit'];
const touch = ['Pond', 'Orbit'];
const cases = [
  ['choose', 'Touch', 'Touch', touch],
  ['back', 'Touch', 'Touch', touch],
  ['clear', 'Touch', 'All', all],
  ['back', 'All', 'All', all],
];

for (const [route, saved, choice, visible] of cases) {
  const actual = visit(route, saved);
  const ok = isDeepStrictEqual(actual, { choice, visible });
  console.log(ok ? 'PASS' : 'FAIL', route, saved, actual);
  if (!ok) process.exitCode = 1;
}
```

Run `node check.mjs` in that folder. You should see one failure. If you can't run commands yourself, ask the agent to run that command and show you the output before making a change. Save an untouched copy of the check outside the working folder for the final comparison.

Now give the agent the task. Leave the rest of this page out of its conversation. The repair is a great deal less interesting once you've told it the answer.

```assignment
Run the filter investigation

Work only in this exercise folder. Use node check.mjs to investigate why the games shown on return can disagree with the choice. Only site.mjs may change. Keep the games, their order and the meaning of Touch intact.

Reproduce the failure, choose a repair and run the check again. Try a case the supplied check misses without editing the check. If a command fails to start, distinguish that from a failed assertion. Stop after three repair attempts or when you have a verified result. Don't install anything.

Return the observations that changed your approach, the diff and the remaining gap between this exercise and a real browser. If you cannot run the program, stop and tell me.
```

## 3. Read a run like an investigation

The following is an illustrative run. Your agent might go straight to the right answer. You can still try the wrong turn yourself in a copy of the file.

| Action | Observation | What it tells you |
| --- | --- | --- |
| Run the check | Only Back with Touch fails. Keys appears. | The same data works when choosing Touch. |
| Read the two paths | Back restores the choice after building the list. | The list may be using the previous choice. |
| Start every visit with the saved choice | Back passes. Clear now shows only Pond and Orbit. | Clearing must ignore the saved choice. |
| Restore the choice before filtering on Choose and Back only | All four pass. | The repair fits the supplied examples. |
| Try a fresh visit with a stale Touch choice | The list starts at All. | The repair didn't apply the stale choice to every visit. |

The first repair was wrong. It was also useful. It exposed a difference between restoring a choice and deliberately discarding it. Asking the agent to "be more careful" would have told it less than the failing Clear case did.

One repair is to replace the first two lines inside `visit` with the following line and remove the later assignment to `choice`.

```js
const choice = route === 'choose' || route === 'back' ? saved : 'All';
```

Check the resulting file against the original check you kept. Look at the change too. An agent that removes Keys from the catalogue has found a way of making it disappear on Back. The Clear case should catch that. An agent that returns a different hard-coded list for each of the four examples might pass them all.

### Take away a convenient assumption

What happens if the saved choice is absent? Try `visit('back', undefined)`. With the repair above the choice is undefined and the visible games are Pond and Orbit. The program has interpreted anything other than All as Touch.

You now have a decision to make. Should a missing choice mean All, or should the caller have supplied a valid choice? Look at the caller in the real application. In this example there isn't one. Treat the decision as open. An agent that quietly picked a behaviour and added a passing test has just written a product rule for you.

### Know what the successful run established

This program simulates the order in which two things happen. It can't tell you whether a browser restores an old page, runs your startup code again or keeps a previous copy of the list. For the real site, get the agent to use Back in an actual browser. Ask for the selected control and the names visible after the page has settled. [Lesson 9](file/c03b8f42-9e24) includes a complete assignment for that check.

## 4. Decide what makes the loop turn again

**In plain terms.** Give a failed attempt somewhere useful to go. Stop when the next attempt would just repeat the last one. **Who should read it:** anyone whose agent keeps trying variations on the same repair.

A run can get stuck in several quite different ways. Look at the last observation before deciding to give it another hour.

| Last observation | Useful next action | Reason to stop |
| --- | --- | --- |
| Node can't find the file | Check the working directory and the checkout. | The required files are outside the authorised workspace. |
| The same example fails twice | Predict what would differ under two explanations. Inspect that value. | Neither explanation can be distinguished with the tools available. |
| A different journey fails after every repair | Compare the last two changes and the rule they each assume. | The rules contradict one another. |
| The check occasionally passes without a change | Repeat from a clean start with the same inputs. | The result is still too variable to judge the repair. |
| All checks pass on the original | Try the reported conditions and inspect what the check observes. | You can't reproduce the fault and have no evidence for a change. |

A surprisingly effective intervention is to ask "What could you observe next that would make you abandon this explanation?" If the answer is "Nothing", another attempt with the same approach is a poor use of the budget.

### Deep dive (optional): Two loops and a stopping rule

There can be a loop inside the coding agent and another outside it. Inside, the agent reads files, changes them and runs focused tests. Outside, a runner takes the proposed change, applies it to a clean copy and runs the acceptance checks. You can do the outside job yourself. A team can automate it once there's something worth repeating.

Here's pseudocode for the outer loop. The budget belongs to the job. Starting a fresh conversation doesn't buy it another three attempts.

```python
evidence = reproduce(base, original_check)
if not evidence.shows_expected_fault:
    return investigate(evidence)

for attempt in range(3):
    proposal = agent.run(base, goal, evidence, remaining_time())
    if proposal.needs_decision or outside_scope(proposal):
        return review(proposal)
    candidate = apply_to_clean_copy(base, proposal.diff)
    result = verify(candidate, original_check)
    save(proposal.diff, result)
    if result.passed:
        return ready_for_review(candidate, result)
    if not new_observation(result, evidence):
        return blocked(result)
    evidence = together(evidence, proposal.diff, result)
return out_of_attempts(evidence)
```

Each proposal here is a complete change against the same starting version. If you instead give the next attempt the previous candidate, record which version its patch applies to. Otherwise a good second patch can lose the first repair.

The functions hide real work. The runner must enforce the deadline, distinguish a broken environment from an application failure and decide what counts as new evidence. A different timestamp in a log doesn't count. A previously passing journey that now fails does. For a small project you can read the failures yourself before investing in software to make that decision.

## 5. Try taking yourself out of one turn

Run the exercise again from the broken version. This time withhold the Clear case from the agent's working copy, keeping it in your own check. Does the agent think to try clearing the filter? Would the proposed change have survived review?

If it misses Clear, decide whether the behaviour was discoverable from the brief. You might improve the brief, add a permanent test or give the agent a way to inspect the actual controls. Each addresses a different cause. Keep the result for [lesson 5](file/c03b8f42-9e1f).

You now have a two-file job with a known failure, a cheap check and no need for live data. That's a good first task to move to [a cloud agent](file/c03b8f42-9e1d).

## 6. Run a repair loop

Try the exercise again with a different starting point. In a copy of the broken program in section 2, replace `let choice = 'All';` with `let choice = saved;`. Leave the check alone. You've inherited somebody else's partial repair.

```assignment
Take over a half-finished repair

In this exercise folder a previous change to site.mjs appears to fix Back. Find out what it broke. Run node check.mjs before editing. Preserve the four checks, all the games and unrelated work. Only site.mjs may change.

For each attempt tell me what you expect to observe, try the change and record the result. Allow two repair attempts in total. Stop sooner if you can't run the check or need a new product rule. Finish by running the original check and trying a fresh visit with a stale choice. Give me the diff and the evidence. Do not install packages or publish anything.
```

Look for a failing Clear case before the agent starts editing. If it shows you only four green checks at the end, you can't tell whether it understood what the earlier repair had cost.

To repeat this workflow, use the [run-agent-loop skill](file/c03b8f42-9e35).

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Tool result | An observation returned to the model after an action. | What did the test actually say? |
| Outer loop | An independent process accepts a candidate or returns evidence for another attempt. | Try the submitted change on a clean copy. |
| Termination | End the run on success, exhaustion or a blocked decision. | When should it leave the job with you? |

## Misconceptions to correct

### "Every failed attempt is wasted"

**True:** Repeating a repair with no new evidence can consume the whole budget.

**Misleading:** A failed prediction can distinguish two explanations and tell you which change to try next.

**What to say:** What did the failure rule out?

## Glossary

| Term | Meaning |
| --- | --- |
| Harness | The software that runs the model, supplies tools and manages the conversation. |
| Trace | A record of actions and observations from a run. |
| Exit status | A value a command returns to indicate how it finished. This exercise uses zero for success and one for a failed check. |
| Diff | A description of what changed between two versions of some files. |

## Sources

[Practical AI lesson 5](file/1d8f42a6-b93e) describes the inner loop and the evidence on agent performance. The [Guardrails kit](https://github.com/onion2k/guardrails) shows how a project can give successive agents the same checks and definition of done.
