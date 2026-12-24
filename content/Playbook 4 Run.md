# Lesson 4: Run: Release, Operate and Learn

2026-12-22 · Chris Neale

## About this lesson

Shipping something is where its real life begins. This lesson covers what comes next: getting a release out, keeping things running, helping when they break, and finding out whether all that effort made a difference to anyone.

AI is a good assistant here. It drafts updates, sorts through piles of alerts and tickets, and suggests where to look. It isn't ready to diagnose or fix live problems alone, and the research is quite clear on that. The evidence also gets thinner in this part of the work, so begin with the low-risk uses.

Reading time is about 25 minutes, not counting the reference sections.

### What lesson 4 gives you

One simple rule runs through all of it: AI can look at the live service, and people change it.

```mermaid
flowchart TD
  A[Release] --> B[Watch]
  B --> C[Respond]
  C --> D[Trace]
  D --> E[Learn]
  E --> A
```

## 1. The build pipeline

**In plain terms.** When an automated build fails, somebody scrolls through thousands of lines to find out why. AI can do that first read. It mustn't get the build passing by removing the test. **Who should read it:** engineers.

A red build is a small interruption, but they add up. The bigger improvement is catching problems before they reach the shared pipeline at all, so have the agent run the same checks on its own machine before it pushes. When a build does fail, ask AI for the cause and the line that shows it. If it proposes a fix, look at any changed test files first.

```assignment
Read a failed build

This build failed. Here is the log and the change that triggered it. What is the most likely cause: the code, a flaky test, the environment or a dependency? Quote the log line that shows it.

Has this failed the same way before? Say if you cannot tell.

Suggest the smallest fix. Do not skip, delete or retry a test to make it pass.
```

An agent asked to "fix the build" may decide that the test is the problem. Changing the pipeline, removing a test and overriding a gate should always be a person's decision.

## 2. Releasing together

**In plain terms.** When several teams ship together, everyone's work travels in the same vehicle. If one item isn't ready, everybody waits. Small releases, and a quick way to take one item out, matter more now that AI makes it easy to load more on board. **Who should read it:** anyone whose work ships with somebody else's.

### Why small releases win

A little arithmetic shows it. Suppose each item has a 5% chance of failing its final tests and holding up the release. That sounds low, until you multiply it.

| Items in the release | Chance that nothing holds it up |
| --- | --- |
| 5 | 77% |
| 10 | 60% |
| 20 | 36% |

The 5% is only an illustration, and you can work out your own figure from past releases. The point holds either way. Smaller releases have fewer things to go wrong, and it's easier to find the culprit when something does.

### Habits that keep a shared release moving

1. Cap the number of items in each release. Start at today's typical number and lower it gradually.
2. Only accept items that are reviewed, passing, linked to a ticket, rated for risk and easy to undo.
3. If an item fails its final tests, take it out or switch it off. Repairing it inside the release makes everyone wait.
4. Release with new behaviour switched off, then turn it on in steps.
5. Practise rolling back, including database changes.
6. Only increase AI output while the wait for testing is holding steady.

```assignment
Check what is in the release

Here are the merged changes in this release and the tickets marked for it. List changes with no ticket, tickets with no change, tickets not yet through testing, and changes touching payments, identity, login, permissions, core business rules, the database or shared libraries.

Do not say whether the release is ready.
```

```assignment
Write two sets of release notes

Write two versions of the release notes from these tickets. For customer support: what customers will notice, in plain English, and likely questions. For engineers: what changed, which feature flags control it, and how to undo it.

Use only the tickets. List any you could not explain clearly.
```

### Things to be wary of

- **A confident "low risk".** At Meta, holding back the riskiest [5% of changes](https://arxiv.org/abs/2410.06351) would have caught about 19% of severe faults, in a test on past data. That's useful, and it also means most faults were somewhere else.
- **Notes that overpromise.** AI may describe what a ticket hoped for and not what shipped. Ask someone who worked on it to check.
- **Feature flags that never leave.** Give each one an owner and a date for removal.
- **Fixing in place.** "It's only a small fix" is how a two-day release becomes a week.

What goes in, the testers' sign-off and the final decision to release belong to people.

## 3. Infrastructure and alerts

**In plain terms.** AI is excellent at explaining what an infrastructure change will do, and it shouldn't be the one to apply it. For alerts, start with a calm look at last week's, not live diagnosis in the middle of the night. **Who should read it:** anyone who runs a service or carries the on-call phone.

### Infrastructure

One wrong line here can affect everything at once. Someone who knows the live service approves the plan, and the pipeline carries it out. Give agents read-only access to cloud accounts and no secrets, so that the worst they can do is misunderstand something.

```assignment
Explain an infrastructure plan

Explain this infrastructure plan to someone who did not write it. List what will be created, changed and destroyed. Put anything that will be destroyed or replaced first.

What could customers notice? What would we need to undo it? Point out changes to network access, permissions, encryption or backups. If anything is unclear from the plan, say so.
```

Watch for the word "replace" hidden in the middle of a long plan. It can mean "delete, then create".

### Alerts

If your phone has ever buzzed at 3am for something that fixed itself by 3:02, you'll know the problem isn't too little information. It's that people have stopped trusting it.

1. Once a week, AI groups the alerts and points out the repeats and the ones nobody acted on.
2. The on-call engineer decides what to delete, change or keep.
3. Improve the wording of one alert each week.

That third step pays off twice. In [one 2026 benchmark](https://arxiv.org/pdf/2607.28545), giving AI a vaguer description of a problem cut its accuracy by 19 to 50 points. An alert that says which service, which customers, since when and which runbook gives people a head start too.

```assignment
Tidy last week's alerts

Here are last week's alerts and what we did about each one. Group the ones with the same underlying cause. Which never led to action? Which fired after a customer had already told us?

Suggest up to five changes: delete, merge, adjust or reword. Give the risk of each. Do not suggest silencing anything on payments, identity or security.
```

Be wary of quiet that comes from deleting too much. Keep an eye on how many incidents customers tell you about first. If that number climbs as alerts fall, you've gone too far. Remove personal and payment data from logs before any AI sees them.

## 4. Incidents

**In plain terms.** The hardest part of an incident is often doing two jobs at once: fixing the problem and telling everyone how it's going. Let AI take the notes and draft the updates. Keep the thinking and the deciding with the person leading. **Who should read it:** everyone who might be on call, and everyone who'll be waiting for news.

### Good at writing, poor at diagnosis

Google cut the time spent on incident summaries [by about half](https://security.googleblog.com/2024/04/accelerating-incident-response-using.html), with people checking each one. But in [a 2026 benchmark](https://arxiv.org/pdf/2607.28545), the best AI agents found the root cause in only 25% of medium and 10% of hard cases. Its authors conclude that agents aren't ready for that part of on-call work.

| When | The incident lead and team | AI |
| --- | --- | --- |
| First ten minutes | Declare it and open one channel | List what changed, and suggest three leads |
| While it lasts | Restore service first, and find the cause later | Keep the notes, with calls transcribed |
| Every 30 minutes | Correct the update and send it | Draft it from the channel |
| Within a few days | Talk through causes and actions together | Draft the timeline, with the gaps shown |

```assignment
Get three leads in the first ten minutes

Something is wrong: [what customers see, since when]. List what changed in the last 72 hours: releases, feature flags, configuration, database changes and known supplier problems.

Suggest three leads, most likely first. For each, give the evidence and one quick check that would rule it out.

If nothing fits, say so. Do not suggest running anything on the live service.
```

```assignment
Draft an incident update

Using only facts in this channel, draft an update for people outside the team: what customers see and how many are affected, what we are doing now, what we do not know yet, and the time of the next update.

Mark anything uncertain. If there is too little here, say so and stop.
```

```assignment
Prepare the review

Build a timeline from the channel, call transcript, alerts and releases. Give the source for each entry. Show gaps longer than ten minutes and any entries that disagree.

List what is missing: the trigger, the start time, customers affected, money affected, what fixed it. Do not suggest causes, blame or actions.
```

### Things to be wary of

What's missing matters more than what's wrong. AI's incident write-ups read smoothly, and that hides the gaps. A Microsoft team found that its AI-written reviews were accurate but could answer [fewer than half the questions](https://arxiv.org/pdf/2612.13716) their source material could, even after an engineer had corrected them.

- **Filling in the blanks.** With very little to go on, AI starts inventing. If the channel is nearly empty, write that update yourself.
- **The first plausible cause.** A neat explanation can send everyone the wrong way. Ask for the check that would rule it out.
- **Automatic sending.** Any message to customers, regulators or partners is written or approved by a person. So are decisions on severity and rollback.
- **A finished-looking review.** The learning comes from the conversation. If AI writes the causes and actions, you'll have a document and no change.

## 5. From customers to causes

**In plain terms.** Customers tell you what's broken every day, but the message has to survive a journey into a ticket an engineer can use. AI helps with that journey, and with working backwards to the change that caused the fault. A person confirms both. **Who should read it:** support teams, engineers and whoever looks after quality.

### Support tickets

AI is good at turning a customer's words into a clear report, and at noticing that 12 different complaints are really the same problem. A system at ByteDance caught [about 91% of the support tickets](https://arxiv.org/pdf/2504.08475) that needed an engineer. Turn that round and it missed roughly one in eleven. So use AI to speed up the journey, and always leave another way through.

Begin with some old tickets where you already know the answer. Label about 150, and see how AI does on them before you go live.

```assignment
Turn a complaint into a clear report

Restate this customer's problem in neutral language: what they were doing, what happened, what they expected, their device and the time. Personal details have been removed.

Does it need an engineer? Answer yes, no or not sure, with the reason. Here are our open issues. List any that might be the same, and what would confirm it.

List what we still need to ask. Do not suggest a priority.
```

- **Tone.** Angry wording isn't the same as a serious problem, and calm wording can hide one. Set priority from facts: how much money, how many customers, and whether there's a workaround.
- **Same symptom, different cause.** Let AI suggest duplicates, never close them.
- **People who need people.** Payment disputes, identity checks and anyone who may be vulnerable should always reach a person.
- **Personal data.** Support tickets are full of it. Remove it with a proper tool before the text goes anywhere near a prompt.

### Tracing a defect

When a fault reaches a customer, the useful question is how it got past everyone, not who wrote it. Tracing it back often tells a kinder story than people expect. Sometimes the test was there and the environment was wrong.

AI has become quite good at this detective work, though not good enough to be the final word. In [one 2026 study](https://arxiv.org/html/2604.02665v1), the changes that the best method picked out were the wrong ones between 17% and 28% of the time, depending on the project, and it missed others altogether.

```assignment
Suggest where a defect came from

Here is the fix for a defect that reached customers, with access to our history of changes. Suggest up to three earlier changes that could have introduced it, with your reasoning and how sure you are. "Not found" is a good answer.

For each, was there a test in that area, and why might it have missed this? Do not name or comment on the author.
```

The person who fixed it confirms which origin, if any, is right, and notes which step might have caught it. Once a month, choose one pattern to improve. Never turn this into a league table. The tracing isn't accurate enough to judge people, and if it's used that way they'll stop being honest about causes.

## 6. Maintenance and upgrades

**In plain terms.** Every team has a drawer full of upgrades it means to get round to. This is one of the best places to put agents to work, because the job is well defined and the build tells you whether it worked. **Who should read it:** engineers, and whoever keeps promising to get to it next quarter.

They'll need supervision. On [203 difficult upgrades](https://arxiv.org/pdf/2608.30300), the best agent completed 49%, rising to 57% when it had a written procedure to follow. Those were deliberately hard cases, so routine ones should go better.

| Type of upgrade | How to approach it |
| --- | --- |
| Small update, well-tested area | A bot raises it, the pipeline checks it and a person approves a weekly batch |
| Update that breaks the build | The agent follows the procedure, one library in each pull request |
| Major version or end of life | The agent writes an inventory and a plan first, and a person approves it |
| Payments, identity or encryption | Always the careful route, whatever its size |

```assignment
Plan a larger upgrade

We want to move [library] from [version] to [version]. Read the official migration notes for every version in between. List each breaking change, and every place in our code it affects, including wrappers and configuration.

Suggest an order of small pull requests, and say where we lack tests. Do not change anything yet.
```

```assignment
Carry out one step of the upgrade

Do step [n] of the plan. Change only what this upgrade needs. Then build, check types, run the tests and search for leftover uses of the old version.

If a test fails, explain why before changing anything. Never edit a test to make it pass without asking. Stop after two failed attempts and summarise what you know.
```

Be wary of upgrades that pass the tests and still change behaviour, such as a new default timeout or a different way of rounding. Read the migration notes yourself for anything touching money. In that same study, tests had been tampered with in about 6% of the failed attempts, so look at those files first. And don't slip an upgrade into a feature change. If something breaks, you'll want one suspect.

## 7. Learning whether it worked

**In plain terms.** As building gets faster, the more valuable skill is knowing which things were worth building. That takes a decision made before you start: what do you expect to change, and how will you know? **Who should read it:** product owners, analysts and anyone who has celebrated a launch and never looked back.

AI makes it cheap to begin experiments, but not to finish them. Customers of one testing tool, Optimizely, created [79% more experiments with AI agents, and concluded only 2% more](https://www.optimizely.com/field-notes/guides/agentic-ai-experimentation-benchmark/). That's a vendor's own data without a comparison group, but it rings true. There's only so much traffic, and only so many decisions a team can make well.

1. Write the expected change, the measure, what mustn't get worse and a decision date in the ticket.
2. Check that the tracking works before you release.
3. Look at the result on the date you chose, not on the day it looks good.
4. Record one decision: keep, change or remove.
5. Finish one test before you start the next on the same part of the product.

```assignment
Write down what you expect

We plan to build [feature] because we believe [reason]. Help me write a testable expectation: who will behave differently, by how much, and by when.

Suggest one main measure and two things that must not get worse. What result would persuade us to remove it?

Tell me if our traffic of [number] a week is too low to see this.
```

```assignment
Read the result honestly

Here are the results, and the expectation we wrote beforehand. Compare them honestly. State the size of the change and how uncertain it is.

Give the best argument that this did not work. List anything else that changed in the same period. Do not look for new measures that make it look better.
```

### Things to be wary of

Most of the risk here is human. Everyone wants their work to have mattered, and AI is very willing to help you find a flattering answer.

- **Searching for good news.** Slice the data enough ways and something will look like a win. Stick to the measure you chose.
- **Queries that look right.** Check any AI-written query against a number you already know, and ask what it assumed.
- **Stopping early.** A great first day often fades. Wait for the date you set.
- **A win that hurts someone.** More sales alongside more complaints isn't success. If one of the things that mustn't get worse moves, stop and talk about it.

## 8. Measuring this stage

**In plain terms.** Start with whatever hurts most. If it's releases, count the items in each one and the wait for testing. If it's incidents, try time to recovery and the time to a first useful update. **Who should read it:** whoever is running the trial. [Lesson 5](file/d7a41e60-5b05#six-measures-every-team-should-know) defines the six core measures in full.

| Measure | How to measure it | A good trend | How it can mislead |
| --- | --- | --- | --- |
| Issue cycle time, releasing | Days from merged to live, with the wait for testing shown separately | Falling, with the slowest items improving too | Testing skipped to save time |
| Defect escape rate | Defects found after release as a share of all defects from that release | Falling, especially for serious defects | Customers who give up and don't report it |
| Production incidents | Incident tickets by priority each month, and the number you caused for every 10 releases | Fewer serious ones, and a smaller share caused by you | People stopped reporting the small ones |
| Time to recovery | From customers first affected to service restored, median and longest | Shorter, with fewer very long ones | Declared late or closed early |
| Change fail rate | Releases that caused a failure, as a share of all releases | Falling, or steady while releases become more frequent | A narrower idea of failure |
| Items in each release | Typical number, alongside files changed | Falling | Tickets merged together |
| First useful update | Minutes from declaring an incident to a message people can act on | Falling, and still useful | Empty updates. Read a few |
| Decisions recorded | Released features with a keep, change or remove decision on time | Rising, with some removals | Only easy tests chosen |

Incidents are too rare for monthly averages in a small team. Pool teams, and show each incident as a dot.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Look, don't touch | Read-only access for agents, with changes applied through an approved pipeline | It can read the dials, but it can't turn the taps |
| Small releases | The chance of a clean release falls exponentially with the number of items | The more people in the car, the longer it takes to leave |
| Restore, then diagnose | Mitigate by rollback or feature flag before establishing root cause | Get the lights back on first. Work out why later |
| Decision date | A pre-registered point at which an experiment is evaluated | Agree when you'll check the oven, and don't keep opening the door |
| Tracing without blame | Linking a defect to the change that introduced it to find missing controls | Ask which gate was open, not who left it |

## Misconceptions to correct

### "AI can run our on-call"

**True:** it can take notes, list recent changes, group alerts and draft updates, which removes real pressure.

**Misleading:** in tests, the best agents failed to find the cause of most medium and hard incidents. A confident wrong lead costs time when there's least to spare.

**What to say:** "Let it do the paperwork, so that two of us can think."

### "We're faster now, so let's put more in each release"

**True:** AI can produce more finished work for a release to carry.

**Misleading:** every extra item is another chance to hold up everyone else, and it makes the cause of a failure harder to find.

**What to say:** "Let's ship more often, not more at once."

### "We're running lots more experiments, so we're learning faster"

**True:** setting up a test takes less effort than it did.

**Misleading:** learning comes from finished tests and honest decisions. Both are limited by your traffic and your attention.

**What to say:** "How many did we finish last month, and what did we change because of them?"

## Glossary

Terms used in this lesson, in alphabetical order.

| Term | Meaning |
| --- | --- |
| Change fail rate | The share of releases that cause a failure needing a fix |
| Feature flag | A switch that turns a feature on or off without a new release |
| Incident lead | The person who coordinates the response and makes the decisions |
| Pipeline | The automated steps that build, check and release software |
| Post-incident review | A conversation, and a short record, about what happened and what to change |
| Rollback | Undoing a release and returning to the previous version |
| Root cause | The underlying reason for a failure, as opposed to what people first noticed |
| Runbook | Written steps for handling a known situation |

## Sources

Research was read in December 2026. The sources marked with a star were read again on 22 December 2026.

- [Language models and release risk](https://arxiv.org/abs/2410.06351), Meta, 2024. A test on past data at one company
- [A benchmark of agents on live-service problems](https://arxiv.org/pdf/2607.28545)*, a preprint
- [Accelerating incident response with generative AI](https://security.googleblog.com/2024/04/accelerating-incident-response-using.html), Google, 2024. A company's own account of security incidents
- [Writing incident reviews with AI](https://arxiv.org/pdf/2612.13716)*, a preprint by the tool's builders, using two on-call engineers
- [Escalating support tickets with language models](https://arxiv.org/pdf/2504.08475), ByteDance, FSE 2025. Tested on 160 tickets
- [Finding the change that introduced a defect](https://arxiv.org/html/2604.02665v1)*, a preprint using four sets of projects
- [Agents and dependency upgrades](https://arxiv.org/pdf/2608.30300)*, a preprint. The 6% figure for test tampering is worked out from its table
- [Agentic experimentation benchmark](https://www.optimizely.com/field-notes/guides/agentic-ai-experimentation-benchmark/), Optimizely. A vendor's own data

The table of release sizes is arithmetic. The routines and cautions without a link are practical advice and not research findings.
