# Lesson 6: Adopt: Changing How the Team Works

2026-12-22 · Chris Neale

## About this lesson

Getting a licence for an AI tool takes five minutes. Changing how a team works takes months, and it's a much more human job. People have habits, worries and deadlines, and some have been promised a revolution once or twice before.

This lesson is about that human side: how to bring a team along, what tends to help, and how to look after each other while things are changing. Research on this is mostly surveys and studies of single companies, so read the suggestions as friendly advice from the evidence there is, and not as a proven recipe.

[Lesson 2 of the AI in the organisation module](file/3e89a4fc-a0bc#people-and-skills) covers how skills and roles shift. This lesson is about what to do on a Monday morning. Reading time is about 20 minutes, not counting the reference sections.

### What lesson 6 gives you

A path in four stages, with a finish line for each, and a set of small agreements that make the path easier to walk.

## 1. The shift to aim for

**In plain terms.** Most people start by using AI to make their own tasks easier. That's a perfectly good way to begin. But if that's where it stops, the work you finished early waits a little longer in the same queue. **Who should read it:** everyone.

The bigger benefit comes when a team changes a step they all share. It also comes from doing worthwhile things there was never time for. Here's what that looks like in practice.

| From | To |
| --- | --- |
| Generate code, then read every line with the same care | Write the checks first, then review by risk |
| Everyone prompts in their own way | Shared prompts, examples and one short instruction file |
| Do the same work a bit faster | Do work you used to skip: tests for old code, upgrades, several design options |
| Start more | Finish more |
| Count hours saved | Show a shorter wait or fewer escaped defects |

## 2. Four stages, at a comfortable pace

**In plain terms.** Think of this as a series of small steps, each with its own finish line. It's fine to spend longer on a stage if things are busy. **Who should read it:** team leads, and anyone sponsoring the change.

### The stages

```mermaid
flowchart TD
  A[Foundations] --> B[Habit]
  B --> C[Redesign]
  C --> D[Scale or stop]
  D --> C
```

| Stage | What the team does | Move on when |
| --- | --- | --- |
| 1. Foundations, about weeks 1 to 4 | Agree the rules. Take a baseline. Map where work waits. Get the repository ready | Everyone can say what is allowed, and the team recognises its own data |
| 2. Habit, about weeks 5 to 10 | Pick two or three shared uses. Leads use AI in the open. Keep changes small | Most of the team uses it most weeks without being reminded |
| 3. Redesign, about weeks 11 to 26 | Take the longest wait on the map and change that step for the whole team | The wait is shorter and quality has held |
| 4. Scale or stop, from about week 27 | Keep what improved a team measure, share it, and drop the rest | Repeat with the next longest wait |

The weeks are a guide, and the finish line matters more. Many teams get to stage 2, find AI useful and stop there, which is completely understandable. Stage 3 is less fun, because it means changing something everyone has got used to. It's also where delivery starts to improve. The [90-day plan](file/3e89a4fc-a0bc#a-90-day-plan) in the AI in the organisation module covers the first three months in more detail.

### What stage 3 looks like

Suppose your team finds that work waits longest for review. It would be easy to buy a review tool and hope. A better approach is to treat it as a small project that you all own.

1. Measure the wait for a first review over the last 8 to 12 weeks.
2. Limit open work, so that reviewers aren't starting new tasks instead.
3. Bring in an AI first pass and [risk levels](file/d7a41e60-5b07#how-much-review-each-change-needs).
4. Pick a time each day when the team clears reviews together.
5. After eight weeks, look at the wait, the rework and the escaped defects.

```assignment
Prepare for the first conversation

Here is how long our work spent in each step over the last 12 weeks, with no names. Which step has the longest wait, and how much does it vary?

Suggest three questions the team should discuss about why. Suggest two changes we could try for a month that need no new tools.

Describe the system, not the people in it.
```

## 3. What helps people get going

**In plain terms.** When people aren't using AI, it's tempting to assume they need training. That's rarely the whole story. Clear rules, time to learn and honest answers about jobs do more. **Who should read it:** managers, and anyone whose colleagues seem reluctant.

In [Stack Overflow's 2026 survey](https://survey.stackoverflow.co/2026/ai), 17% of people gave losing skills or training their own replacement as a reason for avoiding AI. Fewer than 3% said it was difficult or that they lacked training. Those are thoughtful concerns, and they deserve a proper answer.

The first three suggestions come from [DORA's research](https://dora.dev/insights/adopt-gen-ai/) into what went along with teams using AI more.

1. **Be clear about what's allowed.** People hold back when they're not sure what will get them into trouble. One page is plenty.
2. **Give people time at work to learn.** Two hours a fortnight is a reasonable start. If it has to happen in the evenings, it won't be fair and it won't last.
3. **Talk honestly about jobs and skills.** Say what you know, admit what you don't, and be careful not to promise what you can't.
4. **Let people see it being used.** At [Microsoft](https://arxiv.org/html/2607.01418v1), engineers were much more likely to try a new AI tool when colleagues close to them used it. Showing something that went wrong is every bit as useful as showing a success.
5. **Go easy on compulsion.** DORA found that mandatory training brought only small increases, and it advises against forcing adoption from the top.

These findings show what goes together, not what causes what. They also describe how much AI was used and not whether it helped. Enthusiasm can mislead as well. In [one Microsoft trial](https://arxiv.org/html/2410.18334), people warmed to AI within three weeks, but no change in output could be detected.

```assignment
Draft a one-page policy

Draft a one-page guide to using AI in our team, from the notes below. Cover approved tools, what must never be shared, what always needs a person, who to ask, and what happens if someone makes a mistake.

Use a friendly tone, short sentences and no legal language. Mark anything our compliance or legal team should confirm.
```

Then rewrite it in your own voice. People can tell.

## 4. A two-hour learning session

**In plain terms.** Learning sticks best when it's about something real. Take a ticket you'd be doing anyway and work on it together. You'll finish with something useful, and quieter people get to see how others really use these tools, wrong turns included. **Who should read it:** whoever is organising the first one.

This simple format works for four to eight people.

1. **Choose (10 minutes).** Pick a real ticket and a lesson from this playbook.
2. **Work together (70 minutes).** One person drives, and everyone else questions the prompts and the output. Swap halfway.
3. **Compare (20 minutes).** What did the checks catch? What did AI leave out? Would you have done better without it?
4. **Keep one thing (20 minutes).** Save a prompt, a check or an example in the repository, or delete a rule you no longer need.

```assignment
Capture what you learned

Here are our rough notes from today's session. Write up one thing worth keeping, in under 100 words: the situation, what worked, what did not, and when not to use it.

Then suggest which prompt, check or example we should change. Do not make it sound more successful than it was.
```

## 5. What changes for each role

**In plain terms.** In almost every role there's a little less repetitive production and a little more judgement, conversation and care about the result. **Who should read it:** anyone wondering what this means for them. You're in good company.

Nobody has a perfect answer yet, so take the table as one reading and not a job description.

| Role | More of | Less of | First step |
| --- | --- | --- | --- |
| Developer | Framing tasks, writing checks, explaining changes | Typing routine code | Run one ticket with a plan and a failing test first |
| Tester | Owning expected results, exploring risk, checking AI's tests | Repeating scripts | Add examples to a ticket before the build |
| Automation engineer | Fast, trustworthy checks for agents | Repairing broken tests by hand | Measure how many tests are flaky |
| Product manager | Clear rules, success measures, saying no | Long documents | Write a five-line brief |
| Designer | Options, user tests, component rules | Redrawing standard screens | Give AI your real components |
| Team lead | Limiting open work, coaching, showing their own use | Chasing status | Demonstrate one failure and one win |
| Junior developer | Asking why, explaining code | Handing over whole tasks | Ask for concepts before code |

## 6. A team agreement to copy

**In plain terms.** A short agreement means nobody has to guess whether it's all right to use AI for something, or feel like a killjoy for raising a concern. **Who should read it:** the whole team, together.

Fill this in as a group, keep it to one page, and expect to change it after a month or two.

```file
Our team's AI agreement

We use AI for:
We do not use AI for:
Every change has a human owner who can explain it.
Every change has a human reviewer. High-risk changes have two.
We never put customer data, card data or secrets in a prompt.
Open agent sessions per person: 2 to 3 (1 for high-risk work)
We stop new agent work when more than __ reviews are waiting.
Time AI saves goes to:
Learning time: 2 hours every fortnight, on:
We review this agreement on:
```

The line about where saved time goes is the one worth arguing over. If nobody decides, it disappears.

## 7. Looking after each other

**In plain terms.** AI can make work feel lighter, and it can also make it creep into every corner of the day. You can feel productive and worn out at the same time, so ask about both. **Who should read it:** everyone, and especially anyone who leads a team.

Researchers from Berkeley spent [eight months inside one technology company](https://newsroom.haas.berkeley.edu/ai-promised-to-free-up-workers-time-uc-berkeley-haas-researchers-found-the-opposite/) and saw people taking on more, working through breaks and evenings, and juggling more things at once. In [a survey of 95 engineers](https://arxiv.org/html/2605.23135), 84% felt more productive at both points six months apart. Over the same period, the share who said some part of their work had got worse rose from 14% to 27%.

A few agreements can protect everyone, and they're easier to make now than when you're already tired.

- Decide in advance where saved time goes: clearing old problems, learning or simply finishing on time.
- Don't take on bigger commitments because of AI in the first quarter.
- Check on agents at set times, not every time one finishes.
- Don't celebrate evening or weekend runs that somebody had to watch.

If you lead a team, keep an eye on whoever reviews the most. They're often your most experienced people, and they'll feel the extra load first, usually without saying so.

### A quick self-check

Once a quarter, spend half an hour scoring these together from 1 to 5. The interesting part is when one person says 4 and another says 2, because there's usually a story there. Choose the lowest one to work on next.

The headings come from [DORA's seven AI capabilities](https://cloud.google.com/blog/products/ai-machine-learning/from-adoption-to-impact-putting-the-dora-ai-capabilities-model-to-work), the conditions that help teams get value from AI. The questions were written for this guide.

| Capability | Question |
| --- | --- |
| Clear AI policy | Can everyone say which tools, data and tasks are allowed? |
| Healthy data | Are our tickets and documents accurate enough to act on? |
| Data AI can reach | Can our tools read our documents and code safely? |
| Version control | Do we commit often and roll back quickly? |
| Small batches | Can most changes be reviewed in one sitting? |
| User focus | Does every item name a result for users that we will check? |
| Good platform | Can a safe change reach customers without chasing people? |

## 8. When it isn't working

**In plain terms.** It won't all go smoothly, and that's no reflection on your team. Most problems at this stage are common, and most have a cause you can do something about. **Who should read it:** anyone about to change tools or give up.

Find the row that sounds familiar and try that first.

| What you see | Likely cause | Try |
| --- | --- | --- |
| More pull requests, same number of releases | Review or testing is the queue | Pause new agent work and clear the queue |
| Rework rising | Unclear tickets or weak tests | [Examples in tickets](file/d7a41e60-5b03#tests-that-come-from-the-requirement), then tests from those |
| AI review comments ignored | Too much noise | Narrow the prompt to faults and missing cases |
| Only the keen people use it | Unclear rules, invisible use | A one-page policy, and leads working in the open |
| Used only for small personal tasks | No shared step chosen | Pick the longest wait and change it together |
| Costs jump | Long sessions, the top model by default, forgotten schedules | [The cost section](file/d7a41e60-5b05#cost-and-return) in lesson 5 |
| Nobody can explain the code | Whole tasks handed over | Explain changes at review without AI |

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Local and system gains | Individual task speed doesn't change throughput unless the constraint moves | Finishing your bit early only helps if the next person is ready for it |
| Stage gates | Adoption stages with exit criteria based on observed outcomes | Move on when it's working, not when the calendar says so |
| Work in the open | Peer visibility as a driver of first use | People try things when they've watched a friend do it, mistakes and all |
| Work intensification | Productivity gains absorbed by added scope and extended hours | The faster you go, the more lands on your desk |
| Named use for saved time | Pre-allocated capacity for redirected effort | Decide what the spare hour is for, or someone will decide for you |

## Misconceptions to correct

### "People just need more training"

**True:** time to learn, on real work, is one of the things that goes with higher use.

**Misleading:** hardly anyone says difficulty or lack of training is what puts them off. More say they worry about losing skills or being replaced.

**What to say:** "Before we book a course, let's ask what's stopping people."

### "Everyone has a licence, so we've adopted AI"

**True:** nothing happens without access to an approved tool.

**Misleading:** a licence changes what one person can do. Delivery changes when a team redesigns a step it shares.

**What to say:** "Great, that's week one. Which of our waits are we going to shorten?"

### "If people are more productive, they must be happier"

**True:** many people enjoy the work more when the dull parts shrink.

**Misleading:** in one survey, most people went on feeling more productive while the share reporting that something had got worse nearly doubled.

**What to say:** "It's good that we're getting more done. How is it feeling?"

## Glossary

Terms used in this lesson, in alphabetical order.

| Term | Meaning |
| --- | --- |
| Adoption | People using something as a normal part of their work, and not only having access to it |
| Baseline | Measurements taken before a change, to compare against afterwards |
| Constraint | The stage of a process that limits the output of the whole |
| Exit criterion | What must be true before moving on to the next stage |
| Open work | Items that have been started and not finished |
| Working agreement | A short set of rules a team writes for itself and revisits |

## Sources

Research was read in December 2026. The sources marked with a star were read again on 22 December 2026.

- [2026 Developer Survey, AI section](https://survey.stackoverflow.co/2026/ai), Stack Overflow. 13,857 people answered the question about avoiding AI
- [Helping developers adopt generative AI](https://dora.dev/insights/adopt-gen-ai/)*, DORA. Associations from surveys
- [How a new AI tool spread at Microsoft](https://arxiv.org/html/2607.01418v1), a preprint using usage records
- [Dear Diary](https://arxiv.org/html/2410.18334), a randomised trial at Microsoft with fieldwork in 2023
- [AI and work intensity](https://newsroom.haas.berkeley.edu/ai-promised-to-free-up-workers-time-uc-berkeley-haas-researchers-found-the-opposite/), UC Berkeley Haas
- [Developer experience over six months of AI use](https://arxiv.org/html/2605.23135)*, a preprint. The surveys were in October 2024 and April 2025
- [Putting the DORA AI capabilities model to work](https://cloud.google.com/blog/products/ai-machine-learning/from-adoption-to-impact-putting-the-dora-ai-capabilities-model-to-work), Google Cloud

The stages, the session format, the table of roles and the agreement are practical advice and not research findings.
