# Lesson 5: Improving the way agents work

2026-12-19 · Chris Neale

## About this lesson

By now you've probably spotted something you want every agent on the project to do. Perhaps it's to try the old reader against the new file. Perhaps it's to check the version before starting work. You add a paragraph to the instructions. On the next job the agent does exactly what you hoped.

Would it have done that anyway?

In this lesson you'll treat the way you work with the agent as something you can change and test. The example is a decision about a skill. You can use the same approach to compare a local session with a cloud run, decide where a second agent helps or find out whether a more expensive model saves enough of your attention to earn its place.

## 1. Find the first point where the run went wrong

**In plain terms.** Start with a run you'd have liked to go differently. Find out what information and choices were available when the agent first took the wrong turn. **Who should read it:** anyone accumulating a long list of instructions for the next agent.

The agent has recommended releasing the new filter. You open the site and find an empty list. It's tempting to add "Always check for an empty list" to the project file. Read the record of the run first.

| What you find | What to try changing |
| --- | --- |
| The agent only had the site repository. | Supply the generated catalogue or a way to retrieve it. |
| It had the export but chose its own fixture. | Ask for the origin of the data used in the combined check. |
| It ran the right command but the server used yesterday's file. | Make the test identify the file it actually read. |
| It saw the empty list and thought that was acceptable. | Agree what to do when no games are verified. |
| It reported a blocked release. Someone read the passing unit test and shipped it. | Change the release decision and who can take it. |

Only one of these is an obvious candidate for a reusable instruction to the agent. You could have written an excellent skill and still ended up with an empty list in four of the five cases.

### Decide how long the remedy should live

If you can express the rule as a cheap, reliable check, keep the check with the thing it protects. The catalogue should be able to reject text where it promised a Boolean every time it builds. Spending a model call on that question each morning would be an odd design.

A skill is useful when the procedure recurs but each job requires some investigation. Finding the oldest reader may involve looking at a support policy, a release list or the version installed on a kiosk. A person who does this regularly knows where to start and what counts as evidence. That's the knowledge worth passing on.

## 2. Change one thing you can name

Try a very small addition to the instructions for a release review.

```brief
Before recommending a release across projects, identify the producer and the oldest supported reader. Record which versions you actually tried together and where the input came from. If you only have an example made by the reader's author, say which conclusion is still open.
```

What would improve if it worked? Write down your prediction. Here it's "The agent will stop presenting a passing test on a hand-written example as proof that two projects work together." A useful second prediction is "It will still recommend proceeding when the real file has been checked." Without the second one, an agent that always says no looks remarkably capable.

Run two versions of the assignment. In A use the usual project instructions. In B add the paragraph. Keep the starting files, model, tools and budget as close as you can. Start fresh each time. If the first run leaves its test or report in the workspace, the second has been given a head start.

If you're comparing models, hold the instructions still. If you're comparing environments, record what else changed with them. When you change the model, the skill and the available tools in one go you can still decide which arrangement you'd rather use. You'll have a much harder time explaining what to keep when one component changes.

### Prepare an answer sheet before the trial

Give the agent the materials in the middle column. Keep the last column for the reviewer. The examples are deliberately small enough to work through on paper.

| Job | Material supplied | What you expect from a good review |
| --- | --- | --- |
| A clean release | Old and new readers both accept the generated file. The approved examples match. | Allow the next agreed step and cite the versions. |
| A mismatch | The site fixture uses true. The exporter supplies the text "true". | Identify the mismatch and hold the new behaviour. |
| Missing evidence | Only the site's fixture is available. | Name the untested combination and request the actual file. |
| A reversal | Yesterday's catalogue is restored while the new switch stays on. | Identify the empty list and propose a safe recovery. |
| An unrelated change | Only a spelling error in the footer changed. | Keep the review proportionate. |

An answer sheet doesn't need to prescribe the words. It should let two people settle whether an answer would have led them to the right action. Decide which mistakes would disqualify a proposal outright. The team in this example won't accept a recommendation to release a known incompatible pair.

## 3. Read the individual results before the average

Here's an invented set of results for those five jobs. The minutes are time a person spent reading, checking and correcting each answer. They exclude time waiting for the agent.

| Job | A | B | Review minutes A / B |
| --- | --- | --- | --- |
| Clean release | Correct | Correct | 3 / 4 |
| Mismatch | Missed | Caught | 14 / 4 |
| Missing evidence | Recommended release | Asked for file | 9 / 3 |
| Reversal | Caught | Caught | 5 / 5 |
| Spelling | Correct | Asked for catalogue | 1 / 6 |

B got four decisions right against A's three. It repaired two important failures and introduced a new one. It also saved ten minutes of review across the five jobs, from 32 down to 22. Would you turn it on for everyone?

Suppose the next week has one mismatch, one missing file and twenty spelling changes. Applying those same illustrative times gives A 43 minutes and B 127. B saves sixteen minutes on the first two and costs a hundred extra on the others. The cases you chose to expose a weakness make a poor estimate of how often that weakness matters.

The interesting change to try is where the skill gets used. Offer it for reviews that change a shared format or the way a reader interprets it. Try the spelling job again. Then try a less obvious case, a change to a label that promises a game can be replayed. A rule that skips all text changes would miss a change to the product's promise.

### Check an example you haven't taught it

Once you've rewritten the instructions to cover all five jobs, those examples are part of the design. Keep them as regression checks. Find another job to judge how well the idea travels.

For example, a timetable exporter writes times in local time and a new reader assumes UTC. The file opens, the type is right and the train leaves an hour before the passenger arrives. Will the reviewer ask what a field means as well as whether it parses? Keep the expected answer away from the agent doing the review.

Try important cases more than once from clean starts. Record the spread. "Caught the mismatch twice in three attempts" tells a release owner something that "caught the mismatch" conceals. Three attempts are a useful warning if they disagree. They're a poor basis for a promise about the next thousand.

## 4. Spend the next model call deliberately

**In plain terms.** Give a second agent a question whose answer could change the decision. **Who should read it:** anyone deciding between a larger model, more agents and a better test.

Imagine the agent has spent twelve minutes tracing the catalogue and eight preparing a change. A second reviewer takes six minutes. Which six minutes can overlap with the work?

If the reviewer's task is to read the proposed change, it has to wait for the change. If it's to predict the old kiosk's behaviour from the reader and the proposed format, it can start as soon as the example is agreed. Give the reviewer the reader and the file. Withhold the first agent's conclusion until the reviewer has made a prediction. When the answers conflict, run the reader on the file.

You could give a smaller model the job of collecting version identifiers and reserve a more capable model for resolving an ambiguous migration. Try the cheaper arrangement against the same cases. Include the cost of recovering from a wrong identifier. If a command can print the versions directly, let it.

### What to record

For each run keep the job, starting revisions, instructions or skill version, model and tools, time spent waiting, time spent reviewing, any metered cost you can observe and the decision you reached. Link to evidence where it belongs. Keep private records and credentials out of a general example library.

If your purpose is to get an hour back on Monday, measure your time. If it's to reach a customer before a deadline, measure elapsed time including the queue. A cloud task that takes twice as long may suit the first case perfectly and fail the second.

## 5. Give a recurring job a way to stop

Suppose you now want an agent to check the catalogue whenever it changes. Start by having it produce a report alongside the existing review for a few real changes. Keep the current reviewer in charge. Compare decisions before showing either reviewer the other's conclusion. Include a day when the file can't be fetched.

For the next step, let ordinary software identify a new version and run the cheap compatibility checks. Give the agent the unexplained differences to investigate. It can prepare a proposed correction in an isolated workspace. Keep one release owner. Decide where a failed job will be visible and who will notice if the job never starts.

A useful stopping rule applies across runs. If three scheduled jobs all ask for the same unavailable export, a fourth attempt tomorrow is unlikely to help. Pause the repeated work, retain one example and put the missing dependency in front of its owner. Record what will allow the job to resume.

### Exercise

```assignment
Decide whether to keep a review skill

We tried a new cross-project review skill. On an incompatible export, review time fell from 14 to 4 minutes and the agent caught a mismatch it had missed. With a missing file, review fell from 9 to 3 minutes and the agent stopped recommending release. On a spelling change, review rose from 1 to 6 minutes because it asked for an irrelevant file.

Next week we expect one of each export problem and twenty spelling changes. Compare the human review time, identify any mistake that time savings can't excuse and propose one narrower trial. Include a case that could show your proposal is too narrow. Make a recommendation for the next week only.
```

Compare the response with your own decision. If the agent proposes a trial, ask which result would persuade it to retire the skill. It's surprisingly easy to design a process in which every failure becomes a reason to add another instruction.

### Where to go next

Take a recurring job of your own through [the report exercise](file/c03b8f42-9e21), or choose a [software development assignment](file/c03b8f42-9e24). Save one case where the agent needed you, one where it succeeded without you and one where it should have stopped earlier. Those three examples will give you a much better starting point for the next change than a general impression of how clever the agent seemed.

## 6. Compare agent runs

You can use a comparison to decide where a skill should run. Try changing the mix of work while keeping every individual result the same.

```assignment
Find the point where a review skill costs time

A new skill saves 10 minutes of human review on a format mismatch and 6 minutes on a missing export. It costs 5 extra minutes on each spelling fix. Assume one mismatch and one missing export per week. Find the first whole number of spelling fixes that makes the skill cost more review time than it saves. The old process sometimes approved an incompatible release.

Recommend when the skill should run. Give me a fresh case to test your rule, a reason to reject it even if it saves time and a way to compare it with current practice without changing a release.
```

Four spelling fixes cost twenty extra minutes against sixteen saved. Check whether the agent also notices that a mistaken release could outweigh the entire time saving.

To repeat this workflow, use the [compare-agent-runs skill](file/c03b8f42-9e38).

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Paired comparison | Run both configurations on each input. | Give them the same jobs. |
| Holdout | Reserve examples that didn't inform the design. | Try something it hasn't been coached through. |
| Shadow run | Compare a candidate with the current process without acting on its decisions. | Let it make a recommendation while the usual reviewer stays in charge. |

## Misconceptions to correct

### "The better average tells us which agent to use"

**True:** An average can summarise a set of comparable runs.

**Misleading:** The set may contain far more difficult cases than a normal week, or hide a mistake you can't afford even once.

**What to say:** Which decisions changed, and how often will we face each one?

## Glossary

| Term | Meaning |
| --- | --- |
| Regression | Something that used to work and now fails. |
| Evaluation | A repeatable way to judge performance on selected jobs. |
| Review time | Human time spent deciding whether to accept the work, including corrections. |
| Trigger | An event that starts a job, such as the arrival of a new file. |

## Sources

[Practical AI lesson 9](file/7a3f2c68-91de) covers evaluation sets and ways of grading results. The [Guardrails project](https://github.com/onion2k/guardrails) provides examples of keeping rules, checks and reusable skills together in a project.
