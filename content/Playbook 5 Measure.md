# Lesson 5: Measure: Is AI Making a Difference?

2026-12-22 · Chris Neale

## About this lesson

Sooner or later somebody will ask, "Is all this AI actually helping?" It's a good question, and "it feels faster" isn't much of an answer. This lesson is about finding out honestly, without drowning in dashboards or making anyone feel watched.

The team playbook is the practical companion to the [AI in the organisation](file/3e89a4fc-a0bc) module. That module argues that teams should change how they work, and [section 7 of its lesson 2](file/3e89a4fc-a0bc#measuring-impact) explains why delivery matters more than activity. This lesson takes over from there: what to count, how to count it, what a good trend looks like and how the number can fool you. Reading time is about 30 minutes, not counting the reference sections.

### What lesson 5 gives you

Three ideas do most of the work. Compare a team with its own past, not with other teams. Look at a few teams together, because one small team's numbers jump around. And whenever you measure speed, put a measure of quality right next to it, so that you can't improve one by quietly damaging the other.

## 1. Before you change anything

**In plain terms.** Write down how things are today, before the new way of working starts. It's easy to skip, and you can't go back for it later. Then decide what result would change your mind, while nobody has a stake in the answer. **Who should read it:** everyone who will run or sponsor a trial.

### Take a baseline

The UK Home Office evaluated an AI assistant with help from 183 members of staff, who kept diaries of the time they saved. It had no baseline measures of output, so its [published report](https://www.gov.uk/government/publications/m365-copilot-evaluation-report/m365-copilot-evaluation-report) says it couldn't tell whether the time saved had turned into anything. Records of finished work from before the start would have given it something to compare.

Most of a baseline is already sitting in your issue tracker, source host, test records and incident tickets. Lesson 2 of the AI in the organisation module suggests four to six weeks of history as a minimum. If you have eight to twelve, use them, because a small team's figures swing a lot from month to month.

### Agree the rules first

It's surprisingly hard to be fair to a result once you've seen it. Settle these five things before the trial begins.

```mermaid
flowchart TD
  A[Take a baseline from existing records] --> B[Label AI work on every pull request]
  B --> C[Choose a fair comparison]
  C --> D[Write down the decision rule and the end date]
  D --> E[Look monthly, decide quarterly]
  E --> A
```

The decision rule names four things: the main measure, the quality measure that must not get worse, the date the trial ends and what would make you stop. Use the monthly look to read individual cases. Leave conclusions for the quarter.

```assignment
Build a baseline

Write a script that reads our issue tracker and source host exports for the last 12 weeks. Names have been removed.

For each week show the items finished, the median and 85th percentile lead time, the wait for first review, and the changes later reverted or hotfixed.

List any records you left out and why. Work through one ticket by hand so that I can check the logic.
```

## 2. Six measures every team should know

**In plain terms.** Six numbers answer four questions. How long does work take? How much goes wrong? How quickly is it put right? And is AI worth what it costs? Each one can mislead on its own, so read them together. **Who should read it:** everyone. This is the section to come back to.

Look at the trend for one team over several months, not at any single figure. And don't expect everything to improve in the first few weeks. Some of these get worse before they get better, for perfectly good reasons.

The six cover different stretches of the same journey, from the request to the moment a fault is put right.

```mermaid
flowchart TD
  A[Requested] --> B[Started]
  B --> C[Checked]
  C --> D[Live]
  D --> E[Incident]
  E --> F[Service restored]
```

A defect found once the work is live has escaped. The defect rate counts faults found at any point along the way. AI return on investment sits over the whole journey: what all of it was worth, against what the AI cost.

### Issue cycle time

**What it is:** how long a piece of work takes from the moment someone starts it to the moment customers can use it. Lead time is its longer cousin, and also includes the wait before anyone picked the work up.

**How to measure it:** use the status history in your issue tracker for the start, and the release date for the end. Many boards say "done" before the release goes out, which hides the wait that hurts most. Report the typical figure (the median) and the slow one (the 85th percentile). Averages get dragged about by one awful ticket.

**What a good trend looks like:** both figures come down and the gap between them narrows. The narrower gap is often the better prize, because it means your forecasts can be trusted. If only the typical figure falls, you've probably sped up the easy work.

### Defect rate

**What it is:** how many defects turn up for the amount of work you finish, whoever finds them and whenever.

**How to measure it:** count every confirmed defect, from testing and from customers, and divide by the number of items finished. If a team finishes 40 items and 20 defects turn up, that's 5 defects for every 10 items. Avoid defects per thousand lines of code. AI writes more lines, so that figure can improve while the product gets worse.

**What a good trend looks like:** steady or falling while the amount of finished work goes up. A rise in the first month or two can be good news, if testing has improved or people have started logging properly. Check which it is before you worry.

### Defect escape rate

**What it is:** the share of defects that reach customers before you catch them. It tells you how good your safety net is. The defect rate tells you how much is falling into it.

**How to measure it:** divide the defects found after release by all the defects found, before and after. With 18 caught in testing and 2 reported by customers, the escape rate is 2 out of 20, or 10%. Credit each defect to the release that introduced it, and wait about 30 days before you call the number final, since some take time to surface.

**What a good trend looks like:** falling, and especially for serious defects. Always look at the counts as well. If testing suddenly finds far fewer defects, the escape rate jumps even though customers see no more problems than before.

### Production incidents

**What they are:** the times something went wrong in the live service and needed a response, whatever the cause.

**How to measure them:** count incident tickets by priority each month, from P1 for the most serious to P4 for the least. Mark whether each one was caused by one of your own changes, by a supplier or by something else. For the ones you caused, also show the number for every 10 releases, so that a busier month isn't mistaken for a worse one.

**What a good trend looks like:** fewer P1s and P2s, and a smaller share caused by your own changes. Don't be alarmed if P3s and P4s go up for a while. It often means people feel safe reporting small problems before they become large ones.

### Time to recovery

**What it is:** how long customers are affected when something breaks.

**How to measure it:** start the clock when customers were first affected, or when you noticed if that isn't known. Stop it when the service is working again, not when the cause is fixed. Use the median, and show the longest one too. Keep incidents caused by a release separate from the rest. [DORA's own measure](https://dora.dev/guides/dora-metrics/history/) has covered only those since 2023, and the remedies differ: a quick rollback helps with one kind and not the other.

**What a good trend looks like:** shorter, with fewer very long ones. Most small teams have only a handful of incidents in a quarter, so draw each one as a dot and look at the pattern, not the average.

### AI return on investment

**What it is:** whether AI gives back more than it costs, once you count everything.

**How to measure it:** add up the value, which is the hours that moved to work you can name, at full staff cost, plus any cost avoided. Take away the costs: tools, learning time, extra review and rework. Then divide by those costs. Section 8 works through an example.

**What a good trend looks like:** below zero at first, while people are learning, then climbing past it. It only counts if defect escapes and incidents have held steady. A return that depends on customers finding your bugs isn't a return.

### Reading them together

The interesting part is what happens when you put two side by side. These are common combinations, and what to look into first.

| What you see | What it might mean | A good next step |
| --- | --- | --- |
| Cycle time falls and the escape rate rises | You're going faster by checking less | Slow down and look at review and testing |
| Cycle time falls while escapes and incidents hold steady | A real improvement | Share what changed, and keep going |
| More items are merged and cycle time hasn't moved | Work is queuing for review, testing or release | Limit open work |
| The defect rate rises and the escape rate falls | You're catching more, sooner | Celebrate, then ask why so many are created |
| Incidents are steady and recovery time falls | You're responding better | Now work on prevention |
| The return looks great and nothing else has moved | The hours saved may be guesses | Ask what the time was used for |

```assignment
Work out the first five measures from your own data

Using the exports below, with names removed, work out for each month: issue cycle time from started to live, as a median and 85th percentile; all defects for every 10 finished items; defects found after release as a share of all defects; incidents by priority, and how many a release caused; and time to recovery as a median and a longest, with release-caused incidents shown separately.

Show the formula and the counts behind every figure. List missing dates and anything you had to assume.

Do not calculate a return on investment. Tell me what I would need to do that.

[Issues with status history, defects, incident tickets, release dates]
```

Be wary of definitions that drift. If "started", "defect" or "P2" quietly changes meaning halfway through the year, the chart will show a trend that never happened. Write the definitions down, and mark any change on the chart.

## 3. What to measure at each stage

**In plain terms.** This is a menu, not a to-do list. Find the stage where your team waits longest or worries most, pick that row, and leave the others for another time. **Who should read it:** anyone choosing where to start.

| Stage | First measure | Pair it with |
| --- | --- | --- |
| Discovery | Days from the last user session to a shared insight | Themes a person found that AI missed |
| Prioritising | Days from request to decision | Shipped work that met its stated goal |
| Requirements | Stories sent back because a criterion was missing or wrong | AI-written criteria with no source |
| Forecasting | Share of 85% forecasts that were met | Width of the forecast range |
| Design | Days to the first test with a real user | Design changes after development starts |
| Coding | Issue cycle time, from started to merged | Defect rate, and rework within 30 days |
| Agent work | First-run pass rate in the pipeline | Human commits needed after opening |
| Code review | Wait for the first human review | AI comments that proved useful |
| Automated tests | Deliberate faults caught in high-risk code | Defect escape rate |
| Manual testing | Time to complete a regression run | Defect escape rate, by severity |
| Security | Median days to fix critical and high findings | Dismissed findings, checked by a second person |
| Release | Items in each release | Share of releases that cause a failure |
| Monitoring | Alerts that led to action | Incidents customers reported first |
| Incidents | Production incidents, by priority | Time to recovery, and time to the first useful update |
| Maintenance | Capacity spent on unplanned work | Age of the oldest critical vulnerability |
| Learning | Released features with a recorded decision to keep, change or remove | Guardrail measures harmed |

You'll notice what isn't there: lines of code, percentage written by AI, tokens used, suggestions accepted, tests generated. They're easy to count and they make lovely charts, but AI can inflate them all day long without helping a single customer. By all means use them to understand cost. Don't set them as goals.

## 4. Choosing a fair comparison

**In plain terms.** Imagine a team starts using AI in March and is faster by May. Was it AI? Or was it the new starter settling in, or the horrible February they were recovering from? You can never be completely sure, but a little thought about the comparison helps a lot. **Who should read it:** whoever designs the trial.

### Four designs

| Design | Use it for | Watch for |
| --- | --- | --- |
| Staggered start: teams begin 6 to 8 weeks apart, in random order | Several teams adopting one new practice | Too few teams for firm statistics, and teams copying each other |
| Before and after, with 12 weeks or more each side | One team with a clear start date | Anything else that changed that month |
| Random assignment of tasks, by coin toss | One practice, such as AI-drafted tests | People ignoring the toss. Size each task before it |
| AI-labelled changes against similar others | Quality and rework | People choosing easy work for AI, so call it a link and not a cause |

If you have several teams, a staggered start is a lovely option. Everybody gets to take part, and the ones who start later show what would have happened anyway. Pick the order at random, then follow one measure of flow, one of quality and a short survey.

### How a staggered start works

Here is an example with three teams, starting seven weeks apart.

| Team | Weeks 1 to 8 | Weeks 9 to 15 | Weeks 16 to 22 | Weeks 23 to 32 |
| --- | --- | --- | --- | --- |
| Team A | As before | New practice | New practice | New practice |
| Team B | As before | As before | New practice | New practice |
| Team C | As before | As before | As before | New practice |

In weeks 9 to 15 only Team A has started. If it speeds up and the other two don't, that's a good sign. If all three speed up together, something else is going on.

### Things to be wary of

A comparison can go wrong even when everyone means well. These four traps catch people most often, and they usually make AI look better than it is.

- **Comparing keen people with reluctant ones.** The keen ones may have been faster anyway.
- **Starting after a terrible month.** Things usually drift back to normal by themselves. Don't give AI the credit.
- **Judging too soon.** The first four weeks are full of novelty. Look again at three months, and at six.
- **Tickets that quietly change size.** If stories are getting smaller, finishing more of them isn't progress.

## 5. How much data you need

**In plain terms.** Work varies so much from one ticket to the next that a small team needs either a big improvement or a lot of patience to see it clearly. That isn't a reason to give up. It's a reason to pool teams and be modest. **Who should read it:** anyone who will quote a percentage. The deep dive is for those who want the formula.

The table shows roughly how many tasks you'd need in each group to spot a real cut in cycle time.

| Real cut in cycle time | Tasks with AI | Tasks without |
| --- | --- | --- |
| 50% | 33 | 33 |
| 30% | 124 | 124 |
| 20% | 316 | 316 |
| 10% | 1,415 | 1,415 |

If your team finishes six items a week, a 10% improvement would take years to prove. It may still be real. When the numbers are too small to be sure, "this is consistent with an improvement" is an honest and perfectly respectable thing to say.

```assignment
Get a fair reading of your results

Here are our results before and after, with the question and decision rule we wrote beforehand.

Tell me what we can and cannot conclude. Give a range, not one number. List three other explanations, and what we could check for each.

If there is too little data to tell, say so plainly. Write it so that a non-technical colleague can follow it.
```

### Deep dive (optional): where these figures come from

They are this guide's own calculations, not a published result. Cycle times are lopsided, with many short ones and a few very long ones, so the sum works on their logarithms. It assumes an 80% chance of detecting a real change, a 5% risk of a false alarm and a spread (the standard deviation of the logarithm) of 1.0.

```
tasks in each group = 2 × ( (1.96 + 0.84) × spread / ln(1 - cut) )²

cut of 50%, spread 1.0   ->   33 tasks
cut of 20%, spread 1.0   ->  316 tasks
cut of 20%, spread 0.7   ->  155 tasks
```

The spread matters as much as the size of the improvement. Work out your own from past tickets before relying on the table. Splitting work into similar-sized pieces reduces the spread, which makes every later comparison easier.

## 6. Labelling AI work

**In plain terms.** To know whether AI-assisted changes hold up as well as others, you need to know which they are. No tool gets this completely right, so ask the author. It takes a second when opening a pull request. **Who should read it:** engineers, and whoever looks after the pull request template.

Three labels are enough, and none of them is a confession. Using AI is encouraged, and so is leaving it out when it doesn't suit the job.

- `ai:none`: no AI was involved
- `ai:assisted`: a person wrote it, with some help
- `ai:agent-led`: an agent wrote most of it

Note the type of work and the risk level at the same time. Once a month, talk to the authors of about 20 changes, see how many labels were off, and share that figure along with any results.

Tool data is a helpful extra for cost and usage, but don't lean on it too hard. [Claude Code's telemetry](https://code.claude.com/docs/en/monitoring-usage), for example, counts a commit only when the tool itself makes it. Its count of edit decisions includes the ones a rule or a permission mode approved, so a high figure might mean nobody looked.

## 7. Asking people how it's going

**In plain terms.** Numbers won't tell you that reviews have become exhausting, or that someone has quietly stopped understanding the code. People will, if you ask well and they trust what you'll do with the answer. **Who should read it:** team leads and managers.

### Don't ask how many hours it saved

Most of us are poor judges of that. In the [Home Office evaluation](https://www.gov.uk/government/publications/m365-copilot-evaluation-report/m365-copilot-evaluation-report), people's diaries suggested about 36 minutes saved for each task. A small comparison between people with the assistant and people without it measured about 5. The tasks weren't the same, so this isn't a conversion rate. It's a good reason for caution.

### Six questions to ask instead

Ask these every fortnight. Score the first five from 1 to 5, and only share the results as a trend across teams.

1. AI helped our team finish something that mattered.
2. I could easily check the AI output I relied on.
3. I understand the code I shipped well enough to fix it without AI.
4. Reviewing other people's AI-assisted work took a reasonable effort.
5. My workload felt sustainable.
6. Where did any time saved go? (in your own words)

The questions were written for this guide and haven't been scientifically tested. The last one is often the most revealing. It shows whether AI is changing how the team works or making a few afternoons easier.

```assignment
Read the written answers

These are anonymous survey comments from several teams.

Group them by theme and give two typical quotes for each, leaving out anything that could identify someone. Show separately any concern raised by only one or two people.

Do not rate morale or guess who wrote what.
```

Remove names first, and wait until there are enough answers that nobody can be recognised by their turn of phrase.

## 8. Cost and return

**In plain terms.** Count only the time that went into something you can name. "We saved 40 hours" doesn't mean much. "We used the time to clear the upgrade backlog" does. **Who should read it:** anyone who holds the budget, or has to ask for one.

### What the tools cost

Usage-based pricing can catch you out. One supplier publishes a guide figure: as of December 2026, Anthropic says [Claude Code averages $150 to $250 for each developer each month](https://code.claude.com/docs/en/costs) across its enterprise customers. For a team of six, that's roughly $900 to $1,500 a month. It's a vendor's own average and yours may differ, so run a short pilot before you budget.

### Working out a return

1. **Work out the value.** Add up the hours that moved to named work, at full staff cost, plus any cost you avoided.
2. **Work out the cost.** Add tools, learning time, extra review, rework and incidents, and the early dip while people learn.
3. **Take the cost from the value, then divide by the cost.**

Here is an example with made-up figures, for a team of six over one quarter.

| Item | Working | Amount |
| --- | --- | --- |
| Tools | Subscriptions and usage | £3,000 |
| Learning time | 6 people, 2 hours a fortnight, 6 fortnights, £50 an hour | £3,600 |
| Extra review and rework | 30 hours at £50 | £1,500 |
| Total cost | | £8,100 |
| Value | 240 hours moved to the upgrade backlog, at £50 | £12,000 |
| Return | (12,000 - 8,100) / 8,100 | 48% |

If only 120 hours had moved, the return would be about minus 26%. The team breaks even at 162 hours. That's 27 hours each over the quarter, or about two hours a week, put into something you can name. It's much easier to picture than a percentage.

As a rule of thumb, and not a research finding, expect the return to start below zero and pass it in the second or third quarter. If it's still negative after three quarters, change something or stop.

### Be careful with borrowed figures

You may see a 39% first-year return quoted from [DORA's 2026 report on the return from AI](https://infoq.com/news/2026/05/dora-roi-ai-assisted-dev-report). It is a worked example for an imagined company of 500 engineers, not a result anyone measured, and its authors call it a high-uncertainty estimate. Borrow the method and use your own numbers.

### Keeping costs sensible

Most of this is habit.

- Set a monthly cap for each team, with an early warning.
- Match the model to the job, and save the most expensive for the hard problems.
- Start a new session for each task, because long ones get expensive.
- Cap spending on unattended runs, and check once a month for scheduled agents nobody needs.

Don't rank people by what they spend, in either direction. High spending isn't proof of productivity, and low spending isn't proof of anything either.

## 9. Being fair to people

**In plain terms.** Nobody does their best work feeling watched. Measure teams and systems, tell people what you're collecting and why, and keep it out of appraisals. **Who should read it:** everyone, because it's about everyone.

It's a legal matter too. Under [the UK data protection regulator's guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/), monitoring workers includes tools that log how they spend their time, so usage data tied to a person is likely to count. The guidance says to tell people before it starts, define the purpose and record a lawful basis. It requires an impact assessment where there's likely to be a high risk, and gives performance management as an example. It was under review in December 2026. This is general information and not legal advice, so check the current wording and the rules where you work.

Beyond the law, it's simply better to be open. People share what isn't working when they know it won't be used against them, and that's the information you need most.

- **Report by team.** In a team of five even an average can point to someone, so combine teams where you can.
- **Remove email addresses before storing tool data.** Claude Code [includes them](https://code.claude.com/docs/en/monitoring-usage) when they're available.
- **Keep logging of people's prompts switched off.**
- **Say in writing that AI usage won't feed into appraisals, pay or redundancy decisions,** and mean it.

## 10. Deciding what happens next

**In plain terms.** A trial that never ends isn't a trial. Agree what you'll do with each kind of result before you start, so that the ending isn't a negotiation. **Who should read it:** everyone who will run or sponsor a trial.

| What you find | What to do | Then |
| --- | --- | --- |
| Quality has held for two months and work is faster or cheaper | Expand | Try it on more work of the same kind |
| Rework has passed the limit you agreed, or the wait for review has doubled | Pause | Find out why before going any further |
| Quality has held and nothing is faster or cheaper yet | Adjust | Change one thing and try again |
| Two rounds of changes haven't made it better or cheaper | Stop | Share what you learned |

These are starting points to adjust, not industry standards. A person makes each decision. AI can lay out the evidence.

Stopping is a good outcome too. You'll have learned something real about your team, and you can spend the money and attention on something that works.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Baseline | Measurements of the same variables over a comparable period before the change | Write down how things are now, or you'll never know what changed |
| Paired measures | A flow measure reported with a quality measure as a guardrail | Never celebrate speed without checking what got broken |
| Median and 85th percentile | The middle value of a skewed distribution, and the value that 85% of items fall below | How long it usually takes, and how long it takes on a bad day |
| Defect escape rate | Post-release defects as a proportion of all defects attributed to a release | Of all our mistakes, how many did customers find first? |
| Staggered start | A stepped rollout in random order, with later teams as the comparison | Start one team at a time, so the others show what would have happened anyway |
| Return on investment | Value less full cost, divided by full cost, counting only redirected hours | What did we do with the time, and was it worth more than the bill? |

## Misconceptions to correct

### "Everyone says they are saving hours, so it must be working"

**True:** people usually do feel faster, and that feeling matters for morale and adoption.

**Misleading:** self-reported savings can be several times larger than measured ones, and time saved in one step often turns into waiting at the next. Hours saved are worth something only when they move to other work.

**What to say:** "I'm glad it feels quicker. What did we finish this quarter that we wouldn't have finished before?"

### "More pull requests means the team is more productive"

**True:** a rise can be a sign of smaller changes, which are easier to review and safer to release.

**Misleading:** AI makes pull requests almost free. If cycle time hasn't moved, the extra ones are queuing for review, testing or release.

**What to say:** "Pull requests tell us work has started moving. Cycle time and escaped defects tell us whether it arrived in good shape."

### "The return on AI should be positive from the first month"

**True:** some narrow uses pay for themselves almost at once.

**Misleading:** people need time to learn, reviewers need time to adjust, and the checks that make delegation safe have to be built first. A trial judged in its first month mostly measures the cost of learning.

**What to say:** "We expect to spend more than we gain at first. We've agreed what we need to see by the end of the third quarter, and we'll stop if we don't see it."

## Glossary

Terms used in this lesson, in alphabetical order.

| Term | Meaning |
| --- | --- |
| 85th percentile | The value that 85% of items fall below. A fair picture of a slow one, without the most extreme cases |
| Baseline | Measurements taken before a change, to compare against afterwards |
| Decision rule | What you agree beforehand to do with each kind of result |
| Defect escape rate | The share of all defects that were found after release |
| Defect rate | The number of defects found for a given amount of finished work |
| Guardrail measure | Something that must not get worse while you improve something else |
| Issue cycle time | The time from starting a piece of work to customers being able to use it |
| Lead time | The time from a request being made to customers being able to use the result |
| Median | The middle value when items are put in order. Half are above it and half below |
| Production incident | An unplanned problem in the live service that needs a response |
| Return on investment | Value less cost, divided by cost |
| Staggered start | A trial in which teams begin at different times, so that later ones act as a comparison |
| Time to recovery | The time from customers being affected to the service working again |

## Sources

Each source was read again on 22 December 2026.

- [Microsoft 365 Copilot evaluation report](https://www.gov.uk/government/publications/m365-copilot-evaluation-report/m365-copilot-evaluation-report), UK Home Office: 742 diary entries from 183 staff and a saving of about 36 minutes a task; a comparison of 22 people with the assistant and 22 without, and a saving of about 5 minutes; no baseline measures of output
- [A history of DORA's software delivery metrics](https://dora.dev/guides/dora-metrics/history/), DORA, for the 2023 change from restoring service after any failure to recovering from a failed deployment
- [Manage costs effectively](https://code.claude.com/docs/en/costs), Anthropic, for the average monthly cost of Claude Code. A vendor's own figure
- [Monitoring usage](https://code.claude.com/docs/en/monitoring-usage), Anthropic, for what Claude Code's telemetry counts and includes
- [DORA's report on the return from AI-assisted development](https://infoq.com/news/2026/05/dora-roi-ai-assisted-dev-report), InfoQ, for the 39% worked example and its caveats. A news report, not the original
- [Data protection and monitoring workers](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/monitoring-workers/data-protection-and-monitoring-workers/), ICO, the UK data protection regulator

The six measures, the table of stages, the survey questions and the thresholds for expanding or stopping are practical advice and not research findings. The sample sizes and the return on investment example are arithmetic, using the assumptions stated beside them.
