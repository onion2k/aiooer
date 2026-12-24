# Lesson 3: Check: Review, Testing and Security

2026-12-22 · Chris Neale

## About this lesson

When writing code gets faster, checking it becomes the busy part of the day. If your review queue has been growing, that's probably why, and it isn't because anyone is slacking. It's where the work has moved to.

So this may be the most important lesson in the playbook. AI can take a lot of the load: a first look at every change, draft tests, help with the repetitive end of regression. What it can't do is know what the software should do. That still lives with you, your testers and the people who understand your customers.

If you're deciding where to put your effort, put it here before you try to write more code. Reading time is about 20 minutes, not counting the reference sections.

### What lesson 3 gives you

The author and the machines clear the easy problems first. After that, the time a colleague spends depends on what could go wrong.

```mermaid
flowchart TD
  A[Author checks their own change] --> B[Pipeline runs]
  B --> C[AI takes a first look]
  C --> D[A person reviews]
  D --> E[A second person for high risk]
```

## 1. Code review

**In plain terms.** A good review does two jobs. It catches mistakes, and it spreads knowledge around the team. AI can help with the first. The second still needs two people talking. **Who should read it:** everyone who opens or reviews changes.

### Let AI go first

AI reads every line of every change without getting tired at four on a Friday. Let it sort out the obvious things before a colleague spends time on them. Then the human review can go to the bigger questions. Is this the right change? Does it fit? What's missing?

1. The author reads through their own change, then writes what it's for, how risky it is and how AI was involved.
2. AI reviews it once the pipeline passes.
3. The author answers each AI comment with one word: accepted, wrong, noise or fixed-differently. It takes a minute, and it shows whether the tool is earning its keep.
4. A person reviews the intent, the design, the missing cases and the expected test results.
5. High-risk changes get two people, one of whom knows the area. The author explains the change without help from AI.

```assignment
Ask for a useful first pass

Review this change against the linked ticket. Report only behaviour that does not match the ticket, missing failure cases, security problems, and tests that were removed or loosened.

For each, give the file, the line and how to confirm it. If you find nothing, say so. Do not comment on style.
```

```assignment
Find your way through a big change

Help me review this change. Do not judge it for me. Group the files by purpose and suggest an order to read them in.

Point out the three places where a mistake would hurt most, and any files that do not seem to belong. What should I ask the author?
```

### Expect it to be wrong fairly often

It's better to know that at the start than to lose faith later. Across [300 open-source projects](https://arxiv.org/html/2603.15911v3), developers took up 16.6% of AI suggestions, compared with 56.5% of suggestions from people. In a sample of the ones left behind, 29% were wrong and another 24% had been fixed in a different way.

- **Noise.** If most comments aren't useful, people stop reading them all, including the one that matters. Narrow the prompt before that happens.
- **Feeling covered.** "AI has looked at it" can quietly become "it's fine". An AI review doesn't replace the human one.
- **Approval as theatre.** When there's too much to review, people approve things they haven't understood. The answer is fewer changes in flight, not faster clicking.
- **Huge changes.** Nobody reviews 1,500 lines well. It's fine to send it back and ask for smaller pieces.

### Do low-risk changes still need a person?

Thoughtful people disagree. [Lesson 2 of the AI in the organisation module](file/3e89a4fc-a0bc#verification-at-machine-speed) lets the lowest tier through on automatic checks and samples it afterwards. [Research guidance from OWASP](https://github.com/OWASP/AISVS/blob/main/1.0/research/appendices/Appendix-C-AI-Secure-Coding.md), the application security community, wants a qualified person who didn't prompt the AI to look at every AI-written change.

The playbook starts at the careful end: one person on everything, even if it's a quick read. This guide found no study showing equally good results without human review. Once your own escape rate shows it's safe to relax, move the lowest tier to sampling, and keep watching.

## 2. Tests that come from the requirement

**In plain terms.** Ask AI to write tests for some code and it writes tests that agree with it. If the code is wrong, you now have a wrong answer with a green tick beside it. The right answer has to come from the requirement. **Who should read it:** developers and testers.

### Why the order matters

When AI wrote tests against deliberately broken code, the tests that locked the fault in outnumbered the ones that caught it by [between 3.5 and 6.5 to one](https://arxiv.org/pdf/2610.11835). The study used three Python projects and one small model, so your numbers will differ. The lesson still holds.

```mermaid
flowchart TD
  A[Write examples in the ticket] --> B[AI drafts tests from the ticket]
  B --> C[Run them on the old code: they should fail]
  C --> D[AI writes the code]
  D --> E[Run them again: they should pass]
  E --> F[A person reads the expected values]
```

The third step is the one people skip, and it's the cheapest check of all. If a new test passes before the feature exists, it isn't testing the feature.

```assignment
Write tests before there is any code

Write tests from this ticket only. I have not given you the code on purpose. Use the examples in the ticket for expected values. Never work out an expected value yourself: if the ticket does not say, write "EXPECTED VALUE NEEDED" and list it at the end.

Cover success, failure halfway through, limits and repeats. Name each test in plain English.
```

```assignment
Find out whether your tests are any good

Here is a function and its tests. Suggest five small mistakes someone could make in this function that the tests would not notice.

For each, write the test that would catch it, using expected values from the ticket below. Do not change the function.
```

For payments, permissions and other code where a mistake is costly, there's a more thorough version of that idea called mutation testing. A tool plants small faults and tells you which ones your tests missed.

### Things to be wary of

- **Weakened tests.** An agent told to "make it pass" may loosen or delete a test. Any edit that removes a test, relaxes a check or changes an expected value needs a named person to approve it.
- **Coverage as a goal.** In [one Meta project](https://arxiv.org/pdf/2501.12862), about half of the tests that caught a planted fault added no coverage at all. Chasing the percentage would have thrown them away.
- **Sheer volume.** Five hundred tests nobody understands are a burden. Ask for fewer, better ones.
- **Too much pretending.** If every dependency is faked, the test mostly proves the fakes work.

## 3. Exploratory testing

**In plain terms.** Somebody has to know what the right behaviour is, notice what's odd and ask what's missing. That's a tester's craft, and AI makes it more valuable. What can change is how the day is spent. **Who should read it:** testers, and anyone planning their time.

This guide couldn't find a field study of AI in exploratory testing, so treat this section as something to try and learn from. AI can take on some of the preparation and the tidying up. That frees time for the curious, investigative testing that finds the bugs nobody thought of.

1. In refinement, use AI to suggest edge cases, then correct and add to its list.
2. Let it draft test cases from the requirement. Approve each one before it joins the suite.
3. Before a release, ask which areas the changes touch and what might need retesting. You make the call, and high-risk areas always run.
4. Spend the time you've saved exploring the riskiest changes.
5. Let AI turn rough session notes into clear bug reports, once you've confirmed they can be reproduced.

```assignment
Plan an exploratory session

Here is a change and the feature it affects. Suggest five exploratory sessions, each with a goal, who I am pretending to be, and what might go wrong for them.

Include a customer in a hurry, one on a poor connection, one using a keyboard only, and one who changes their mind halfway through. Do not write step-by-step scripts.
```

```assignment
Choose what to retest

Here are the changes in this release and the sections of our test suite. For each change, list the sections it could affect and why, including less obvious links such as shared components.

Then list changes with no matching test section. Do not tell me what is safe to skip.
```

```assignment
Write up what you found

Turn these session notes into a bug report: what I did, what I expected, what happened, how often, and who it affects.

Use only what is in my notes. List anything a developer would need that I have not said. Do not guess at the cause.
```

### How the role can grow

This won't happen overnight, and nobody should be expected to work it out alone. Any of these first steps could start next week.

| From | Towards | A first step |
| --- | --- | --- |
| Writing cases after the build | Owning examples before the build | Add three examples and two failures to each high-risk ticket |
| Running the whole regression script | Choosing the set and exploring risk | Edit an AI-suggested set for one release |
| Handing scripts to automation | Drafting interface tests in plain English | Pair with an automation engineer on one stable journey |
| Reporting bugs | Checking AI's tests and claims | Check ten AI-written tests a month against the requirement |

Don't judge a tester on cases written or bugs logged. AI inflates both, and neither measures good testing. And if AI saves two hours that then vanish into other work, testing hasn't improved. Protect them for exploring.

## 4. Interface tests

**In plain terms.** Interface tests break for boring reasons, and AI is good at that sort of repair. Let it change how a test finds the button. Never let it change what must be true. **Who should read it:** automation engineers, and anyone with a suite that's often red.

"Self-healing" tools promise to repair tests while you sleep. In [one study of unattended repair](https://arxiv.org/pdf/2605.01471), seven of ten groups of tests eventually passed, but two of those seven got there by loosening a check or dropping a test altogether. It was a single application, but it's a vivid warning.

| AI thinks it is | What happens next | Who decides |
| --- | --- | --- |
| A fault in the product | Raise a bug | A person |
| A fault in the test | AI suggests the smallest fix to how the test finds things | A person approves it |
| A problem with the environment | Repair the set-up | A person |
| A flaky test | Set it aside, with an owner and an expiry date | A person |

Have the pipeline flag any removed test, removed check or looser match. After three failed attempts, hand it to a person.

```assignment
Diagnose a failing interface test

This test failed. Here are the error, the screenshot, the page source and the last passing run. Decide which it is: product fault, test fault, environment or flaky. Show the evidence, and say how sure you are.

If the test is looking in the wrong place or not waiting long enough, suggest the smallest fix. Do not change any check, expected value or number of tests.
```

Be wary of a suite that turns green overnight. Compare the number of tests and checks with last week, not only the pass rate. And don't let automatic retries hide a flaky test, because now and then the flakiness is a real bug in the product.

## 5. Accessibility and performance

**In plain terms.** A scanner finds accessibility problems, AI drafts the fix, and a person judges whether it really works for someone. For performance, AI writes the script and an engineer decides what counts as fast enough. **Who should read it:** front-end developers, testers and engineers who run services.

### Accessibility

In [a test on 662 pages](https://arxiv.org/pdf/2605.27716), AI was no better than the free scanner axe-core at spotting problems. So keep the scanner in the pipeline, let AI draft small fixes, then scan again, because some fixes introduce new problems. Finally, walk through your most important journeys by hand, using only a keyboard and then a screen reader.

```assignment
Fix what the scanner found

Here are the scanner's results and the component code. Explain each problem in plain English: who it affects and how. Suggest the smallest fix, using normal HTML before ARIA.

Do not change the layout or wording unless the fix needs it. Then list what the scanner cannot tell me, so that I can check it by hand.
```

Neither a scanner nor an AI can tell you that a page is accessible. Nothing replaces hearing from people who use assistive technology every day.

### Performance

This guide found no research measuring how well AI helps with performance testing. It's a reasonable helper for the fiddly parts, such as writing load scripts and making sense of pages of results. The judgement calls stay with an engineer: what realistic traffic looks like, what's fast enough, and whether a result means anything. The first day of a sale looks nothing like a Tuesday morning, and AI doesn't know that unless you tell it.

```assignment
Compare two performance runs

Compare these two test runs. Tell me what changed in the median, the 95th percentile and errors, and whether the difference is bigger than the normal variation between runs.

Suggest two explanations and how to check each. Do not declare a winner.
```

Performance numbers wobble, so repeat any improvement several times before you celebrate it. If AI suggests relaxing a limit so that a test passes, that's a conversation for the team.

## 6. Security

**In plain terms.** There are two questions. Is the code AI writes safe? And is the agent itself safe, given what it can read and do? Both have good answers, and neither calls for panic. **Who should read it:** engineers, and whoever is responsible for security.

### The code

Keep every check you already have. [Published estimates](https://github.com/OWASP/AISVS/blob/main/1.0/research/appendices/Appendix-C-AI-Secure-Coding.md) of flaws in AI-written code range from about 25% to 87%. They come mostly from security companies running very different tests, so they show there's a real risk without proving that AI is worse than people.

1. Scan every change for flaws, secrets and risky dependencies. Critical findings block the merge.
2. Let AI explain each finding and draft a fix with a test.
3. A developer confirms the finding is real and approves the fix.
4. If a secret leaks, replace it. Deleting it from the code isn't enough.

```assignment
Understand a security finding

Explain this security finding for a developer who is not a specialist. Is the affected code reachable by a customer in our application? Show the path through the code, or say you cannot tell.

Suggest the smallest fix and a test that fails without it. If you think it is a false alarm, give the reasons, and do not dismiss it. A person will decide.
```

```assignment
Think before adding a dependency

I am thinking of adding [package] to do [job]. Could we do this with what we already have?

If not, list what I should check myself: the exact name and publisher, last release, number of maintainers, licence, known vulnerabilities and what else it brings in. Tell me which of these you cannot confirm.
```

### The agent

Treat an agent like a new contractor on day one: helpful, unproven and without the keys to your live systems. A ticket, web page or package can contain text aimed at the agent and not at you. So an agent that reads outside text, such as support messages, shouldn't be able to change anything. [Lesson 7](file/d7a41e60-5b07#what-agents-may-do) covers what agents may and may not do.

AI also sometimes suggests a package with the wrong name, or an old version. Look it up yourself before you install it.

## 7. Measuring this stage

**In plain terms.** If you only track one thing here, make it the wait for a first human review. It's easy to measure, everyone feels it, and it's the first place extra output piles up. Put escaped defects beside it. **Who should read it:** whoever is running the trial. [Lesson 5](file/d7a41e60-5b05#six-measures-every-team-should-know) defines the six core measures in full.

| Measure | How to measure it | A good trend | How it can mislead |
| --- | --- | --- | --- |
| Issue cycle time, checking | Days from ready for review to tested, split into working and waiting | Waiting falls first, and time spent really looking holds steady | Faster because reviews got thinner |
| Defect escape rate | Defects found after release as a share of all defects, by severity | Falling, with the biggest drop in serious defects | Relabelled as requests. Agree the definition first |
| Wait for first human review | Median hours, by risk level | Falling, then holding as output rises | Instant approvals. Sample large ones with no comments |
| Useful AI comments | Accepted plus fixed-differently, as a share of all AI comments | Rising as the prompt is tuned | Trivia accepted. Check 20 a month |
| Faults caught by tests | Planted faults detected in changed high-risk code | Rising | Difficult files left out |
| Tests weakened | Checks removed or loosened by AI without approval | Zero | Described as tidying up |
| Flaky rate | Tests that both pass and fail on the same code | Falling, with few set aside | Setting tests aside. Report that count too |
| Time to fix security findings | Median days for critical and high | Falling, with no old ones left open | Downgrading. Check the dismissals |

Small teams should read counts and causes, not only percentages.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| The oracle | An independent source of the expected result, derived from the requirement | Somebody has to know the right answer before you mark the homework |
| Fail first | A new test must fail against the previous implementation | If the alarm doesn't go off before the fix, it isn't an alarm |
| Mutation testing | Seeding small faults to measure what a test suite detects | Hide a few mistakes on purpose, and see whether anyone notices |
| Self-healing with limits | Automated repair of locators and waits, with assertions protected | It may find the door again, but it may not change the lock |
| Risk-based review | Review depth assigned by the consequences of failure | Look hardest where a mistake would hurt most |

## Misconceptions to correct

### "The AI reviewer found nothing, so it's fine"

**True:** an AI first pass reads every line and catches some real faults early.

**Misleading:** it misses things, and much of what it does raise is wrong or unhelpful. It can't tell whether this was the right change to make.

**What to say:** "Good, the easy problems are out of the way. Now let's look at whether it does the right thing."

### "We have hundreds of new tests, so we're better protected"

**True:** AI can fill gaps in test coverage that nobody had time for.

**Misleading:** tests written from the code tend to agree with the code, faults included. The number of tests says little about what they would catch.

**What to say:** "Which mistakes would these catch? Let's break something on purpose and see."

### "AI means we need fewer testers"

**True:** some preparation and repetition can be handed over.

**Misleading:** faster building means more to check, and knowing what the right behaviour is has become the scarce skill.

**What to say:** "We need less of the repetition and more of the judgement. That's a better job, not a smaller one."

## Glossary

Terms used in this lesson, in alphabetical order.

| Term | Meaning |
| --- | --- |
| Assertion | The line in a test that says what must be true |
| Exploratory testing | Investigating software with a goal in mind and no fixed script |
| Flaky test | A test that sometimes passes and sometimes fails on the same code |
| Locator | How an interface test finds something on the page |
| Mutation testing | Deliberately introducing small faults to check that the tests notice |
| Oracle | Whatever tells you the correct result, so that you can judge the actual one |
| Quarantine | Setting a flaky test aside so that it stops blocking others while it's repaired |
| Regression testing | Checking that things which used to work still do |

## Sources

Research was read in December 2026. The sources marked with a star were read again on 22 December 2026.

- [AI and human suggestions in code review](https://arxiv.org/html/2603.15911v3)*, a preprint covering 300 open-source projects
- [AI-assisted secure coding, research appendix](https://github.com/OWASP/AISVS/blob/main/1.0/research/appendices/Appendix-C-AI-Secure-Coding.md), OWASP. Community guidance
- [Generated tests and faulty code](https://arxiv.org/pdf/2610.11835)*, a preprint using planted faults in SciPy, Qiskit and pandas
- [Mutation-guided test generation](https://arxiv.org/pdf/2501.12862)*, Meta. A company's own account
- [Unattended repair of interface tests](https://arxiv.org/pdf/2605.01471)*, a preprint using one application
- [Repairing accessibility faults with a language model](https://arxiv.org/pdf/2605.27716), a preprint using one model

The routines and cautions without a link are practical advice and not research findings.
