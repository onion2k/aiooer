# Lesson 1: Plan: From Idea to Ready to Build

2026-12-22 · Chris Neale

## About this lesson

A feature can spend a good part of its life with nobody writing any code. It's being discussed, clarified, designed, estimated or simply waiting its turn. So planning is a good place to look for improvements, and AI can be a real help. It reads quickly, asks decent questions and never minds doing a fourth draft.

There's a catch. AI makes planning documents much cheaper to write, and better decisions don't automatically come with them. If you use it to produce twice as many stories, they pile up in front of the same developers and testers. The aim here is fewer misunderstandings and less rework, not more paperwork.

This is the first lesson of the team playbook, the practical companion to [AI in the organisation](file/d6e2a95b-3f14). Reading time is about 25 minutes, not counting the reference sections. The prompts are first drafts to adapt: swap the parts in square brackets for your own details.

### What lesson 1 gives you

One pattern runs through every section. AI prepares the ground, and a person makes the call before anything moves on.

```mermaid
flowchart TD
  A[Discover] --> B[Prioritise]
  B --> C[Refine]
  C --> D[Design]
  D --> E[Forecast]
```

## 1. Discovery and user research

**In plain terms.** AI is good at sorting what people told you: grouping comments, finding similar remarks across dozens of transcripts and pointing you to the right quote. It can't be your user. **Who should read it:** product managers, designers and anyone who talks to customers.

### Let people choose the themes

If you've ever finished a round of interviews with 40 pages of notes and a deadline, you'll see the appeal. Share the work so that you decide the themes and AI does the filing. Then you can check it against something people agreed.

1. Write down your question, and what answer would change your mind.
2. Remove personal data, and label who is speaking in each transcript.
3. Read a few transcripts yourselves and agree a list of themes.
4. Ask AI to apply those themes to everything else, with a quote and a source each time.
5. Check about 20 of the quotes against the originals.

```assignment
Sort interview notes by your own themes

Below are interview transcripts and our list of themes. Tag what participants said using only these themes. Ignore anything said by the interviewer.

For each tag give the exact quote and the transcript number. Then list separately the comments that fit no theme, the views held by only one or two people, and the places where people contradicted each other.

Do not summarise or recommend anything yet.

Themes: [your list]

Transcripts: [personal data removed]
```

### Why pretend users mislead

It's tempting to ask AI to act as a customer when real ones are hard to reach. The answers sound convincing, but they come out too tidy, and the unusual views that often matter most tend to disappear.

When [Nielsen Norman Group](https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/) compared 120 simulated respondents with 604 real people, the headline answer matched. But the simulated group used about a dozen labels where people used more than 50. In [another study](https://arxiv.org/pdf/2607.26348), simulated survey answers pointed to the wrong customer group in half of the US cases. Use simulated users to rehearse an interview script, never to choose what to build. Anything involving a vulnerable customer should be read and handled by a person.

## 2. Choosing what to do

**In plain terms.** Let AI tidy the requests before the meeting: spot duplicates, find gaps and argue against the favourites. Keep the choosing for people, who can explain it. **Who should read it:** product owners and anyone who sits in a planning meeting.

Every team has more requests than time. A surprising amount of the pain comes from requests that are half-formed, duplicated or missing the one fact you need.

Asking AI to score or rank them feels efficient, but the score is made up from whatever happened to be written in the ticket. It turns a well-written request into an important-looking one. This guide found no study that measured whether AI improves prioritisation, so go gently and trust your own results.

1. Ask for the same five things with every request: the problem, who it affects, the evidence, any deadline and any legal or regulatory angle.
2. Have AI spot duplicates and gaps before the meeting.
3. For the leading candidates, ask it to argue against each one.
4. Rank them together, and write down one line on why.
5. Every quarter, look back at whether the promised benefit turned up.

```assignment
Tidy the requests before a planning meeting

Here are this month's requests and our open tickets.

For each request tell me whether an open ticket already covers it, with the ticket number; which of these are missing: the problem, who is affected, the evidence, a deadline, any regulatory impact; and one question to ask the requester.

Do not score, rank or recommend anything.

[requests]

[open tickets]
```

```assignment
Argue against the front-runner

Make the strongest honest case against doing this now. Use only the information below, and separate facts from assumptions.

Finish with the one piece of evidence that would most change the decision.

[request and evidence]
```

### Things to be wary of

- **Scores that look objective.** A number like 8.2 ends arguments, even when nobody can say where it came from. If AI does produce one, don't share it.
- **A swelling backlog.** When requests are easier to write, you'll get more of them. Keep a limit on open work.
- **Confident language.** Polished requests from people who are good at prompting can crowd out important ones from people who aren't.
- **Hidden harm.** Decisions that touch safety, compliance or vulnerable customers need a named person, not a summary.

## 3. Requirements and refinement

**In plain terms.** The most useful thing AI does here is ask questions. Give it a rough problem and it quickly finds the gaps. Ask for the questions first and the acceptance criteria second. **Who should read it:** product owners, developers and testers. The conversation between you is still the point.

### Questions before criteria

What happens if the payment fails halfway? Does this apply to existing customers? Those questions otherwise turn up in testing, when they cost far more to answer. If you go straight to "write me a user story", you get something complete-looking that has quietly filled the gaps with guesses.

```mermaid
flowchart TD
  A[Five-line brief] --> B[AI asks first]
  B --> C[Tester writes cases]
  C --> D[AI drafts criteria]
  D --> E[Compare and agree]
  E --> A
```

The five lines are the problem, the user, the rule, what's out of scope and how you'll know it worked. Write them by hand. The step people are most tempted to skip is the third. Once you've seen AI's list, it's hard to think of anything else, so the tester goes first and the two lists meet afterwards. The gaps between them are often where the best conversations start.

```assignment
Get the questions first

Here is a problem statement, our policy and two past stories. First, list the questions you need answered. Do not write criteria yet.

When I have answered, write one acceptance criterion for each requirement and end each with the source line it comes from. List anything you added that has no source under "New scope".

[five-line brief, policy, example stories, known system limits]
```

```assignment
Find the cases you have missed

Here is our story and the test cases we have so far. What could go wrong that we have not covered?

Think about failures partway through, repeated clicks, permissions, limits, time zones, existing customers and slow or missing services.

Give at most ten, the most damaging first, one line each.
```

### Things to be wary of

- **Extra scope.** In [a small blind test](https://arxiv.org/pdf/2607.01980), four researchers rated structured AI criteria higher than basic ones for completeness, at 4.31 against 3.50 out of 5. But about one scenario in ten matched nothing in the requirements.
- **Invented rules.** AI may state a law or company policy that doesn't exist. Ask for the source line and read it yourself.
- **Longer stories.** If tickets are getting longer and refinement isn't getting easier, ask for less.

### When to write a full specification

In spec-driven development, a detailed specification comes first and an agent builds from it. It's a sensible idea for bigger or riskier work. For a small change, a good ticket is plenty. Save a one or two page specification for work that crosses module boundaries or touches money, identity or compliance.

Don't promise fewer bugs because of it. A study of [88,052 pull requests](https://drops.dagstuhl.de/storage/00lipics/lipics-vol394-esem2026/LIPIcs.ESEM.2026.84/LIPIcs.ESEM.2026.84.pdf) found no evidence that specifications reduce defects or rework, although nearly all of its "specifications" were links to tickets. It didn't test the tools built for this way of working. [Lesson 3 of the practical AI module](file/f3a91c20-6d4e#intent-files-and-working-from-a-specification) covers those.

```assignment
Draw a specification out of your own head

I want to write a short specification for [feature]. Interview me, one question at a time, until you could explain it to a new developer. Push back when I am vague.

Then write at most two pages: the problem, the rules, what we are not doing, examples including failures, risks, and how we will test it.

Mark anything I did not confirm as an assumption.
```

## 4. Forecasting

**In plain terms.** Don't ask AI for the date. It only sees the words in the ticket. Your own history already contains the holidays, the queues and last month's incident, so use that to give an honest range. **Who should read it:** anyone who gets asked "when will it be done?"

If your team has finished between three and eight items a week lately, you can simulate the future from those real weeks. The method sounds technical, but it fits in a spreadsheet or a short script.

1. Export how many items you finished each week for the last 10 to 15 weeks. Leave in holidays, sickness and support work, because they'll happen again.
2. Count what's left, as a range, because work always splits and grows.
3. Pick past weeks at random until the work is done, and repeat that 10,000 times.
4. Share the 50% and 85% dates, and rerun it every week.

The 85% date is the one that 85% of the simulated futures beat. If finished work waits for a release, forecast the date it reaches customers and not the date development ends. AI still helps, as the colleague who asks "have you thought about the data migration?"

```assignment
Find the work you have forgotten

Here is our project, its tickets and three similar projects we finished. List work that is probably missing: migration, monitoring, support material, accessibility, analytics, rollback, other teams' changes.

For each, say which past project suggests it. Do not estimate sizes or dates.
```

```assignment
Build the forecast

Write a short, commented script that reads a CSV of items finished per week, takes a low and high count of remaining items, picks random past weeks until the work is done, repeats that 10,000 times, and prints the 50% and 85% completion dates.

Include a small made-up CSV so that I can check it by hand.
```

### Things to be wary of

- **AI story points.** In [one study of 16 projects](https://arxiv.org/html/2603.06276v2), the best AI estimates had only a moderate link with the points teams had recorded, with an average correlation of about 0.45. It didn't check them against how long work really took.
- **One date instead of a range.** A single date sounds like a promise. Always share both.
- **Banking the gains early.** Don't shrink estimates because "we have AI now". Wait until work has reached customers faster for a full quarter.
- **Scripts you haven't checked.** Run the forecast on made-up numbers first, where you already know the answer.

## 5. Interface design

**In plain terms.** You can go from an idea to something clickable in an afternoon, so you can learn from real people before anyone gets attached. Think of the results as sketches that happen to look smart. **Who should read it:** designers, product managers and front-end developers.

1. Start from a real user problem and what your research says about it.
2. Give the tool your actual components, colours and content rules.
3. Ask for three to five different directions, and discard most of them.
4. Put a clickable version in front of real users before you polish it.
5. Have a designer check consistency, accessibility and any wording with legal weight.

```assignment
Ask for four different directions

Users need to [task]. Our research says [two or three findings]. Suggest four clearly different approaches, not variations of one.

For each: the idea in two sentences, who it suits best, what it makes harder, and what we would learn by testing it.

Use only these components: [list]. Say if something is missing instead of inventing a new one.
```

```assignment
Review a screen before you show it

Review this screen as a sceptical colleague. Look for unclear wording, missing states (empty, error, loading, slow), keyboard and screen reader problems, and anything that pressures the user or hides a cost or a limit.

For each issue, say who it affects and how serious it is. Do not redesign it.
```

### Things to be wary of

- **Sameness.** AI reaches for familiar patterns. If your options look alike, ask again with firmer constraints.
- **Polish mistaken for proof.** Nice visuals don't mean anyone can use it. Test it before you believe it.
- **Pressure tactics.** AI has learned from sites that nudge people to spend more or stay longer. Look for that deliberately, because it can do real harm.
- **Prototype code creeping into the product.** Label it as throwaway. If designers or product managers raise small changes themselves, those get the normal review.

[The prototyping workflow](file/c03b8f42-9e24#prototype-one-journey) takes one journey through this from start to finish.

## 6. Technical decisions

**In plain terms.** Good decisions come from someone taking the other side seriously. On a small team there often isn't anyone free to do that. Write down which way you're leaning, then ask AI to pick holes in it. **Who should read it:** engineers and technical leads.

The order matters. If you start with "what should we do?", you get a sensible, generic answer and probably talk yourself into it. If you start with "here's what I think, tell me why I'm wrong", you keep hold of the decision.

Decision records are the natural home for this. They're short notes, kept beside the code, that explain what was chosen and why.

1. Write the context, the constraints and your leaning in your own words.
2. Share the last three to five decision records and the code involved.
3. Ask for alternatives, consequences and clashes with earlier decisions.
4. Open the files AI mentions and check it read them correctly.
5. Put one engineer's name on the decision, and ask another team to review anything that crosses a boundary.

```assignment
Attack your own proposal

Here is a decision I am leaning towards, our last few decision records and the relevant code. Argue against it. Cover how it fails, how we would migrate, how we would undo it, data protection, and the effect on other teams.

Then give two real alternatives with their costs. For every claim about our code, name the file so that I can check. Do not pick a winner.
```

```assignment
Write the decision record

Draft a decision record in the same style and length as the examples. Use only the facts in my notes. Include the option we rejected and why, and what would make us change our minds.

Leave a blank marked "TO CONFIRM" wherever my notes are unclear.
```

Sharing a few recent records is enough to match your style. A study using [more than 4,500 of them](https://arxiv.org/pdf/2604.03826) found that it brought AI's drafts closer to the human versions. It measured how similar they were, not whether the decisions were any good.

Be wary of reasons written afterwards. AI will justify any choice you give it. If the record was easy to write, ask what you left out.

## 7. Documents and updates

**In plain terms.** A search tool that answers from your documents is only as good as the pages behind it, so fix the important pages first. For status updates, let AI draft from what changed and write the risk line yourself. **Who should read it:** everyone who writes or reads internal documents.

### Get twenty pages right

Being able to ask "how do we roll back a release?" and get an answer in seconds is a lovely idea. But if there are three versions of the rollback guide and two are out of date, AI will quote one of them with complete confidence.

Choose the 20 or so pages people really depend on, such as set-up, releases, runbooks and who owns what. Give each an owner and a review date, and archive the duplicates. Keep documentation about code beside the code, and update both in the same pull request. Before you connect a search tool, check that it respects who may see what. [Lesson 8 of the practical AI module](file/0b8e5d17-f4c2) explains how these tools find their answers and why they miss.

```assignment
Review a page against the code

Compare this page with the code and configuration I have attached. List statements that look wrong, out of date or impossible to confirm, with the evidence for each.

Then list questions a new starter would still have after reading it. Do not rewrite the page yet.
```

### Meetings and status

Nobody joined this industry to write status reports. It's a comfortable place to start with AI, because the stakes are fairly low. In the UK Home Office's small comparison, people with an assistant finished everyday office tasks [about 28% faster](https://www.gov.uk/government/publications/m365-copilot-evaluation-report/m365-copilot-evaluation-report), which came to roughly five minutes each. Five minutes is welcome, but a cancelled meeting is better.

```assignment
Turn a meeting into decisions and actions

From this transcript, list only the decisions made and who made them; the actions, each with one owner and a date; and the questions left open.

If an owner or date was not said, write "not agreed". Do not guess. Do not summarise the discussion or describe anyone's mood.
```

```assignment
Draft a weekly update

Using the ticket and code changes below, draft an update for people outside the team, in under 150 words and without jargon: what changed for customers, our forecast range and whether it moved, and the decision we need, if any.

Leave a line that says "RISK:" for me to write. List anything in the data that looks inconsistent.
```

Tell people when a meeting is being recorded, and turn it off for personal, legal and security matters. Read the summary before it goes anywhere, because it can change what others believe was agreed. Drafts also drift towards sounding positive, which is why you write the risk line.

## 8. Find out where planning time goes

**In plain terms.** Separate the time spent working on something from the time it spent waiting. If the waiting is longer, a faster draft won't help, and fewer open items will. **Who should read it:** team leads, and anyone deciding where AI should go first.

If refinement takes one day of real effort within a 30-day journey, making it twice as fast saves half a day. If the same item waited 12 days for someone to pick it up, that's the thing to talk about.

You can find out in an afternoon with the last 30 to 50 stories you released. Work out the days between each step: created, accepted, ready, started, in review, merged, tested and live. Mark each step as mostly working or mostly waiting. Look at the typical figure and the slow ones, because averages hide the pain.

```assignment
Measure working and waiting

Here is an export of ticket status changes, with names removed. Write a script that works out the days each ticket spent in each status, then the median and 85th percentile for each status.

List tickets that skipped a status or moved backwards, and tell me how you treated them. Show the calculation for one ticket so that I can check it by hand.
```

Be wary of tidy numbers from untidy data. If people move tickets days after doing the work, the results will be wrong in ways that aren't obvious. Check a handful with the people who worked on them before you share a chart.

## 9. Measuring this stage

**In plain terms.** Pick the one measure that matches the problem your team feels most. Take a baseline, and look at it together every few weeks. **Who should read it:** whoever is running the trial. [Lesson 5](file/d7a41e60-5b05#six-measures-every-team-should-know) defines the six core measures in full.

| Measure | How to measure it | A good trend | How it can mislead |
| --- | --- | --- | --- |
| Issue cycle time, the planning share | Days a ticket goes back to waiting for answers after work has started | Fewer days lost to questions | Questions asked in chat never show up |
| Defect rate, from requirements | Defects caused by a missing, wrong or unclear requirement, for every 10 finished items | Falling, even if total defects hold steady | Logged as a coding fault. Let the tester choose the cause |
| Requirement rework | Stories sent back because a criterion was missing or wrong, as a share of all stories | Falling | Recorded as a bug instead |
| Unsourced criteria | AI criteria with no source line, from a sample of 20 a month | Falling towards zero | Weak sources attached |
| Forecast accuracy | Share of 85% forecasts that were met | Settling around 85%, with narrower ranges | Padding. Show the width of the range too |
| Late design change | Interface stories whose design changed after development started | Falling, though never to zero | Changes agreed in chat and not recorded |
| Benefit hit rate | Shipped work that met a target set before it started | Rising slowly over several quarters | Targets set too low |

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Themes first | A human-defined coding frame applied by a model, with quotations traced to source | We choose the labels, and AI does the filing |
| Sourced criteria | Each acceptance criterion carries a reference to the statement it derives from | If it can't show where a rule came from, we don't build it |
| Forecast range | A Monte Carlo simulation sampling the team's own weekly throughput | We replay our own recent weeks thousands of times and see where they end up |
| Decision record | A versioned note of context, options, decision and consequences | A short note to the next person explaining why we did it this way |
| Working and waiting | Touch time and queue time within lead time | How long we spent on it, and how long it sat there |

## Misconceptions to correct

### "AI can stand in for our users"

**True:** simulated answers can match the headline result of a real survey, and they are handy for testing the wording of a question.

**Misleading:** they are far less varied than real people, and studies have caught them pointing at the wrong group of customers.

**What to say:** "Let's use it to practise the interview. Then let's talk to five real people."

### "It wrote full acceptance criteria, so the story is ready"

**True:** AI can produce a tidy and fairly complete list in seconds.

**Misleading:** some of the list will be guesses nobody asked for, and a finished-looking story discourages the conversation that finds the real gaps.

**What to say:** "Good start. Which of these came from us, and what would our tester add?"

### "Just ask the AI how long it will take"

**True:** it can point out work you have forgotten to plan.

**Misleading:** it can't see your team's holidays, queues or interruptions. Your own recent history can.

**What to say:** "I'll ask it what we've missed. For the date, I'd rather use how we've really been doing."

## Glossary

Terms used in this lesson, in alphabetical order.

| Term | Meaning |
| --- | --- |
| Acceptance criterion | A statement that can be checked to decide whether a piece of work does what was agreed |
| Anchoring | Letting the first answer you see limit the ones you think of afterwards |
| Decision record | A short note, kept beside the code, of what was decided and why |
| Lead time | The time from a request being made to customers being able to use the result |
| Refinement | The conversation in which a team turns a rough idea into work it can start |
| Scope | What a piece of work includes, and what it deliberately leaves out |
| Spec-driven development | Writing a detailed specification first and having an agent build from it |
| Throughput | The number of items a team finishes in a given time |

## Sources

Research was read in December 2026. The sources marked with a star were read again on 22 December 2026.

- [Synthetic users and human respondents](https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/)*, Nielsen Norman Group
- [When synthetic users fail](https://arxiv.org/pdf/2607.26348), a preprint testing four models against two real surveys
- [Generating acceptance criteria from requirements](https://arxiv.org/pdf/2607.01980)*, a preprint using 107 requirements and four raters, who used the scale very differently from each other
- [Specifications, defects and rework](https://drops.dagstuhl.de/storage/00lipics/lipics-vol394-esem2026/LIPIcs.ESEM.2026.84/LIPIcs.ESEM.2026.84.pdf)*, ESEM 2026, covering 119 open-source projects
- [Estimating story points with language models](https://arxiv.org/html/2603.06276v2), a preprint
- [Generating architecture decision records](https://arxiv.org/pdf/2604.03826), EASE 2026
- [Microsoft 365 Copilot evaluation report](https://www.gov.uk/government/publications/m365-copilot-evaluation-report/m365-copilot-evaluation-report)*, UK Home Office

The routines, prompts and cautions without a link are practical advice and not research findings.
