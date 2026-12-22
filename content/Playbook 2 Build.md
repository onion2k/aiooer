# Lesson 2: Build: Coding and Agentic Workflows

2026-12-22 · Chris Neale

## About this lesson

This is where most people first meet AI, and where it has changed the most. A year or two ago it finished your line for you. Now it can take a ticket, change several files, run the tests and open a pull request while you make a cup of tea.

That's exciting, and a little unnerving. The teams that do well with it aren't necessarily using the cleverest tool. They give it small, clear tasks, they make sure it can check its own work, and they save human attention for the parts that need judgement.

[Lesson 5 of the practical AI module](file/1d8f42a6-b93e) explains what an agent is and how a long task stays on course. This lesson is about how a team uses one every day. Reading time is about 25 minutes, not counting the reference sections.

### What lesson 2 gives you

People own the two ends of the work: deciding what good looks like, and judging the result. In between, the agent builds and machines check.

```mermaid
flowchart TD
  A[Brief] --> B[Plan and build]
  B --> C[Local checks]
  C --> D[Pipeline and AI review]
  D --> E[Human review]
  E --> F[Merge and learn]
```

An agent that has gone wrong will often keep going, politely and at length. After two failed attempts the problem is usually the brief, so stop, rewrite it and start fresh.

## 1. Choosing how to work

**In plain terms.** Sometimes you want a quick suggestion as you type, and sometimes you want to hand over a whole chore. Ask how easily a machine can tell whether the result is right. The easier that is, the more you can hand over. **Who should read it:** everyone who writes code.

| Way of working | A good fit when | Think twice when |
| --- | --- | --- |
| Autocomplete | You know what to write and the edit is short | You're still learning the code |
| Chat, read only | You want to understand old code or compare options | You need the change made and tested |
| Interactive agent | It's everyday feature work or a bug fix | Nothing can run or test the code |
| Background agent | The task is small, clear and easy to check: upgrades, tests, lint fixes, removing old feature flags | It's on [the high-risk list](file/d7a41e60-5b07#how-much-review-each-change-needs) |
| Parallel agents | The tasks are separate, with their own checkouts and strong tests | Reviews are already queuing |
| Scheduled agent | It's a repeating chore with a pass or fail check and a spending cap | The goal is vague, or the action can't be undone |

If you mostly work alongside one agent, you're not behind. Even at Spotify, which runs background agents on a very large scale, [most pull requests](https://engineering.atspotify.com/2026/6/code-with-claude-coding-is-no-longer-the-constraint) still come from a developer working that way.

## 2. Getting your repository ready

**In plain terms.** Imagine a capable new starter who joins every morning with no memory of yesterday. Everything that would help that person helps the agent: set-up that works first time, tests you can trust, and a note of the odd things nobody would guess. **Who should read it:** engineers, and whoever decides what gets time.

### Seven steps, in order

None of this is wasted if AI turns out to help less than you hoped. You'll still have a codebase that's easier to work in. The order matters, because each step makes the next one easier.

1. **Prove a clean start.** Time how long it takes to go from a fresh checkout to passing tests with no human help. Fix that first.
2. **Deal with broken tests.** An agent can't tell your old failure from its new one.
3. **Write a short instruction file by hand.** There's a template below.
4. **Share settings in the repository.** Allow tests and linting, ask before pushing, block secrets and turn on the sandbox.
5. **Turn firm rules into automatic checks,** starting with formatting, types and a block on high-risk paths.
6. **Require a named human approver** on every merge.
7. **Try it on 10 to 20 closed tickets,** with and without the instruction file, and compare the success and the cost.

```assignment
Find out how ready your repository is

Starting from this fresh checkout, get the project building and the tests passing. Do not change any source code.

Keep a log of every step that failed, was missing from the documentation or needed a guess. Stop and ask if you need a password, key or access you do not have.

Finish with the three fixes that would help the next person most.
```

### The instruction file

Most agents read a file at the start of every session, usually called `AGENTS.md` or `CLAUDE.md`. It's your chance to pass on what the code can't say for itself. Keep it under a page. If an agent could work something out by looking, leave it out. [Lesson 3 of the practical AI module](file/f3a91c20-6d4e#the-project-instruction-file) goes further into what belongs there.

```file
# Commands
Test one file: ...
Test everything: ...
Lint and types: ...

# Do not copy these
- [folder]: old pattern, being replaced by [folder]

# Copy this
- [module]: our best example of [type of change]

# Decisions you cannot see in the code
- ...

# Never touch without a person
- [high-risk paths]
```

It's worth writing by hand. When researchers tested [generated instruction files](https://arxiv.org/html/2602.11988v3), they raised the cost by 20% to 23% without improving results. Files written by developers did better than generated ones, though they didn't clearly beat having no file at all.

### Things to be wary of

- **Rules written as requests.** "Never edit the payments folder" is only a suggestion to an agent. If it matters, block it with a check.
- **Secret settings that leak.** A rule that stops an agent reading a secrets file may not stop a script it runs from opening the same file. [Claude Code's guidance](https://code.claude.com/docs/en/best-practices) says so plainly. Turn the sandbox on, and keep live credentials off developer machines.
- **Approval fatigue.** The same guidance says that after the tenth prompt, people start approving without reading. Allow the safe commands, so that the remaining questions mean something.
- **Files that only grow.** Once a month, ask which lines are out of date, obvious from the code or better as an automatic check. Delete as often as you add.
- **Borrowed skills and plugins.** Read a shared one before you install it, as you would any other code.

## 3. Writing a good brief

**In plain terms.** When an agent goes wrong, it's natural to blame the model. More often, the task had three goals in it, or nobody said how to tell when it was finished. **Who should read it:** anyone who writes tickets.

Think of the brief as a note to a contractor who's skilled, quick and very literal. A ticket is ready to hand over when it has:

- one outcome, in one sentence
- the files or area it should touch
- a failing test, or another pass or fail check
- what's out of scope
- a risk level and a named reviewer
- a limit on spend or attempts

```assignment
Turn a rough ticket into a brief

Turn this ticket into a brief for a coding agent. Include one outcome, the files likely involved, how to check it is done, what is out of scope, and anything on our high-risk list.

If the ticket holds more than one outcome, split it and show me the pieces.

List what you had to assume. Do not start the work.
```

Put a name on the ticket before anyone starts, including when that "anyone" is an agent. In [a sample of 600 rejected agent pull requests](https://arxiv.org/html/2601.15195) from open-source projects, almost a quarter were duplicates of work already done or under way.

## 4. Working with an agent day to day

**In plain terms.** The good habits are the ones that make pairing work. Agree the approach before writing much. Take small steps. Ask "how do you know?" when someone says it's done. **Who should read it:** engineers.

Correcting a plan takes a minute, while untangling 800 lines built on the wrong idea takes an afternoon. So spend your care early, and keep each change small enough for a colleague to review in one sitting. These four prompts follow that order.

```assignment
Understand the code before you change it

Explain how [feature] works today, without changing anything. Start with where a request comes in, then follow it to the database and back. Name the files.

Point out anything surprising, and anything you are unsure about. Then ask me two questions to check that I have understood.
```

```assignment
Agree a plan

I want to [outcome]. Do not write code yet. Read the relevant files, then give me a short plan: what you will change, in what order, how you will test each step, and what could break.

List any questions. Offer a simpler option if there is one.
```

```assignment
Build one step

Carry out step 1 of the plan only. Write or update the test first and show me it failing for the right reason. Then make the smallest change that passes it.

Run the tests, types and linter, and show me the commands and output. If something fails twice, stop and tell me what you have learned.

Do not change or delete existing tests without asking.
```

```assignment
Chase a bug

Here is the bug, how to reproduce it, and the log with personal data removed. Give me three possible causes, most likely first. For each, tell me the quickest check that would rule it out.

Do not fix anything until we have confirmed the cause. Then write a test that fails because of the bug.
```

### Things to be wary of

Agents are pleasant to work with, and that can lower your guard. They're agreeable, fluent and rarely say "I'm not sure" unless you ask.

- **"All tests pass."** Ask to see the command and its output. Sometimes the tests weren't run, or the failing one was changed.
- **Drifting scope.** A small fix can come back with renamed files and tidied-up code nearby. Ask for the extra parts to be removed, and reviewed separately if they're worth doing.
- **Long conversations.** Old, wrong ideas linger in a long session. Start fresh for each new task.
- **Changes that look harmless.** In a regulated product, even a tidy-up of a logging routine can turn out to be a major change. [Lesson 7](file/d7a41e60-5b07#how-much-review-each-change-needs) explains why.

## 5. Running several agents at once

**In plain terms.** It's great fun to have five agents working while you watch. Whether it gets more finished is another matter, because every one of them eventually needs you. **Who should read it:** anyone tempted to open another session.

A [lab study of 24 people](https://arxiv.org/html/2612.16094) gives a feel for it. Average output was about the same with five and ten sessions, but the number of tasks fully finished in a 12-minute block roughly halved, from 0.96 to 0.46. Asked what they could sustain, the typical answer was three. It was a small study with short tasks and very mixed results, so take it as a hint and not a law.

Start with two or three sessions for each person, and just one when the work is high-risk or unfamiliar. If you already have two agent pull requests waiting for review, hold off starting more. Point parallel agents at parts of one goal. Spread across several, they bring back all the multitasking you were trying to escape.

```assignment
Decide whether to split the work

Here is a goal and the plan for it. Which parts could be done at the same time without touching the same files or depending on each other's results?

Group them into at most three pieces. For each: the files, the check that proves it is done, and what must be merged first.

Tell me honestly if this is better done in order by one agent.
```

## 6. Old code

**In plain terms.** AI is patient with exactly the jobs people put off: the same change, made hundreds of times, with a test to confirm each one. Splitting up a large old system is a different problem, because no test can tell you whether you drew the boundary in the right place. **Who should read it:** engineers who look after code they didn't write.

### Where the results are good

Airbnb moved nearly 3,500 test files [in six weeks](https://medium.com/airbnb-engineering/accelerating-large-scale-test-migration-with-llms-9565c208023b), against its own estimate of a year and a half by hand. At Google, AI contributed to [about 74% of the changes](https://arxiv.org/html/2504.09691) in one set of migrations, and people edited roughly half of those.

If your team is new to this, start with a library or framework upgrade, a logging change, a test framework move or clearing out old feature flags.

```assignment
Migrate a handful of files

Here are three files we migrated by hand, before and after. Migrate [five files] the same way. Change nothing else.

After each file, run its tests. Try at most three times, then leave it and note why.

Report what is done, what failed, and any pattern in the failures.
```

Fix the prompt on a handful, and only then do the rest. Plan for a stubborn few at the end.

### Moving one slice out

Taking a piece out of a large shared system is slower and more careful work. This guide looked for a measured case of AI speeding it up and didn't find one. AI can still help with the mapping and the safety net.

```mermaid
flowchart TD
  A[Map it] --> B[Pin today's behaviour with tests]
  B --> C[Create the seam]
  C --> D[Move the code]
  D --> E[Run old and new side by side]
  E --> F[Delete the old path]
```

The fifth step is the safety net. While both versions are running, you can compare their answers and switch back in moments. Stay there until you're bored of finding no differences.

```assignment
Map a piece of old code

Read only. For [capability], list every place it is called from, including jobs and scheduled tasks; every table it reads or writes, and who else uses that table; and its side effects: emails, events, files, calls to other services.

Name the file for each. Mark anything you found by guessing. Then tell me what you could not see from the code alone.
```

```assignment
Pin down today's behaviour

Write tests that record what this code does today, including odd cases. Do not fix or improve anything.

Give each test a plain-English name that says what happens. List separately any behaviour that looks like a bug, so that the owner can decide whether it is intended.
```

### Things to be wary of

- **One session marking its own homework.** If the same session writes the behaviour tests and the new code, it can misunderstand something once and then prove itself right. Use a fresh session, and a person, for the second part.
- **Incomplete maps.** Code reached through configuration or a scheduled job is easy to miss. Check the map against real logs.
- **Tests that pass but check less.** After a test migration, compare what the old and new tests would catch, not only whether they're green.
- **Size.** On one large iOS app, the best agent finished only [12% of real tasks](https://arxiv.org/html/2602.09540v1). It managed 18% when one or two files changed and 2% when seven or more did. The models date from early 2026, so expect better now, but the lesson about size should last.

## 7. Keeping the code, and yourselves, in good shape

**In plain terms.** Early results can be misleading in a cheerful way. Judge a trial at three and six months and not at week six, and protect the habits that keep people understanding their own code. **Who should read it:** everyone. It matters most to people early in their careers and those who lead them.

In [806 open-source projects that adopted one AI editor](https://arxiv.org/html/2511.04427), the extra speed faded after about two months. Code complexity rose by about 41% and warnings by about 30%.

The same goes for skills. In [a randomised trial](https://arxiv.org/abs/2601.20245), developers learning a new library with AI understood it less well afterwards, and weren't significantly faster on average. What made the difference was how they used it. People who stayed curious and asked for explanations kept their learning.

A few small habits are worth protecting, even when things are busy.

- Block new static-analysis warnings on code you change.
- Set aside some capacity for clean-up. About 10% is a reasonable start.
- At review, explain the change in your own words, without AI.
- Keep at least two people who understand each critical path.
- Once a month, look at the two most common agent faults. Then add a check, improve an example or delete a stale rule.

```assignment
Learn it and not only finish it

I want to understand [concept or library], not just use it. Explain the idea in plain English, then give me a small exercise in our codebase to try myself.

Do not write the solution. When I share my attempt, tell me what I have misunderstood.
```

```assignment
Plan a steady clean-up

Look at these ten files, which we change most often. Find duplication, needless complexity and dead code.

Suggest the three clean-ups with the best benefit for the least risk. Each must be a separate small pull request that changes no behaviour, with the tests that prove it.
```

Be wary of praising speed in someone who's still learning. Their pull requests may double while their understanding stands still, and neither of you will notice until something breaks. Ask them to talk you through it. It's a kinder check than it sounds, and often a good conversation.

## 8. Measuring this stage

**In plain terms.** Pull requests and lines of code shoot up straight away, because producing more is exactly what AI makes easy. Ask better questions. Did the work land, did it stay landed, and do you still understand it? **Who should read it:** whoever is running the trial. [Lesson 5](file/d7a41e60-5b05#six-measures-every-team-should-know) defines the six core measures in full.

| Measure | How to measure it | A good trend | How it can mislead |
| --- | --- | --- | --- |
| Issue cycle time, building | Days from started to merged, typical and slow | Both fall, and the days from merged to live don't grow | Merged sooner, but waiting longer afterwards |
| Defect rate | Defects for every 10 finished items, comparing AI-labelled changes with similar ones | Steady or falling as output rises | AI gets the easy tickets |
| Cost per lasting change | All agent spend, including abandoned work, divided by changes still in place after 30 days | Falling, with quality steady | Splitting pull requests |
| First-run pass rate | Agent pull requests whose first pipeline run passes | Rising | Weakened tests |
| 30-day rework | Changes reverted, hotfixed or bug-fixed within 30 days, as a share of all merged | Steady or falling | Fixes left unlinked |
| Human rescue | Agent pull requests needing human commits after opening | Falling, with review comments still thoughtful | A low figure can also mean nobody looked |
| Can someone explain it? | Share of five sampled changes a month that a teammate can explain | Staying high as output rises | Loses its value if used on individuals |

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Checkable work | Tasks with an automated pass or fail oracle | Hand over the jobs where it's obvious if they've gone wrong |
| The instruction file | Repository-level context loaded at the start of each session | A note on the desk for someone who starts fresh every morning |
| Two failures, then stop | A retry limit followed by a new session and a revised brief | If it's gone wrong twice, change the question |
| Creating a seam | An interface placed in front of legacy behaviour so that implementations can be swapped | Fit a socket first, so you can change what's plugged in |
| Comprehension check | The author explains the change unaided at review | If you can't explain it, it isn't ready |

## Misconceptions to correct

### "More agents running means more work done"

**True:** separate, well-tested jobs can run side by side while you do something else.

**Misleading:** each one needs your attention to finish. In a small lab study, going from five sessions to ten added no output and roughly halved the tasks completed.

**What to say:** "I'd rather have three finished than ten nearly there."

### "It's in the instruction file, so the agent will follow it"

**True:** a short, clear file shapes most of what an agent does.

**Misleading:** it is advice and not a barrier. Anything that must never happen needs a check, a permission or a block outside the model.

**What to say:** "Good, that covers the usual case. What stops it if it ignores the file?"

### "AI will split up our old system for us"

**True:** it is very good at mapping old code, writing safety-net tests and making repetitive changes.

**Misleading:** the hard part is deciding where the boundaries go and who owns which data. No test can confirm that choice.

**What to say:** "It can do a lot of the carrying. We still have to decide where the furniture goes."

## Glossary

Terms used in this lesson, in alphabetical order.

| Term | Meaning |
| --- | --- |
| Agent | A model working in a loop, using tools to act and checking the results |
| Background agent | An agent that works without anyone watching and reports back when it finishes |
| Brief | The outcome, limits and checks you give an agent before it starts |
| Feature flag | A switch that turns a feature on or off without a new release |
| Instruction file | A file an agent reads at the start of each session, such as `AGENTS.md` |
| Rework | Changing something again soon after it was finished |
| Sandbox | A closed-off place to run code, where mistakes can't reach anything that matters |
| Seam | A point where one implementation can be swapped for another without callers noticing |
| Static analysis | Checking code for problems without running it |

## Sources

Research was read in December 2026. The sources marked with a star were read again on 22 December 2026.

- [Coding is no longer the constraint](https://engineering.atspotify.com/2026/6/code-with-claude-coding-is-no-longer-the-constraint), Spotify Engineering. A company's own account
- [Evaluating repository instruction files](https://arxiv.org/html/2602.11988v3)*, a preprint using Python projects
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)*, Anthropic. One tool's guidance, so check the details for yours
- [Where do AI coding agents fail?](https://arxiv.org/html/2601.15195), MSR 2026
- [Working with parallel agent sessions](https://arxiv.org/html/2612.16094)*, a lab study of 24 people
- [Accelerating large-scale test migration](https://medium.com/airbnb-engineering/accelerating-large-scale-test-migration-with-llms-9565c208023b), Airbnb Engineering. Compared with an estimate, not a measured baseline
- [Migrating code at scale](https://arxiv.org/html/2504.09691), Google, FSE 2025
- [Coding agents on a large mobile app](https://arxiv.org/html/2602.09540v1), a preprint using 50 tasks
- [Speed at the cost of quality](https://arxiv.org/html/2511.04427)*, MSR 2026, comparing 806 projects with 1,380 others
- [How AI affects skill formation](https://arxiv.org/abs/2601.20245), a randomised trial. Its figures were corrected in November 2026, so none are quoted here

The routines, limits and cautions without a link are practical advice and not research findings.
