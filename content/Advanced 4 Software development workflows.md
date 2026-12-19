# Part 4: Software development workflows

2026-12-19 · Chris Neale

## 1. Choose a job you can check

A useful assignment gives an agent enough context to act and a way to recognise a good result. These seven workflows cover common jobs around a software change. Use them separately or follow an idea from prototype to weekly update.

Replace the details with your own project. Supply the repository, the relevant issue or notes and any constraints the agent cannot discover there. For a writing task, give it the source material even if it cannot access the code. Use an environment authorised for that material.

| What you need | Start here | A skill to reuse |
| --- | --- | --- |
| Decide whether an idea deserves more work | Prototype one journey | [agree-the-brief](file/c03b8f42-9e31) |
| Understand an unfamiliar repository | Learn a codebase | [resume-the-work](file/c03b8f42-9e33) |
| Turn a problem into implementable work | Write a ticket | [agree-the-brief](file/c03b8f42-9e31) |
| Check a rule in isolation | Add unit tests | [prove-the-check](file/c03b8f42-9e32) |
| Check a journey through the application | Add end-to-end tests | [prove-the-check](file/c03b8f42-9e32) |
| Explain what changed for users | Write a changelog | [resume-the-work](file/c03b8f42-9e33) |
| Explain progress and the decisions ahead | Write a weekly update | [resume-the-work](file/c03b8f42-9e33) |

The skill files are optional companions to the assignments. Read a skill before saving it in your agent's skills directory. Keep project facts with the project; the reusable part is the procedure. The first three lessons in this module show these procedures in a worked example.

## 2. Prototype one journey

Suppose you want to know whether visitors can find a suitable game quickly. A prototype should let you observe that choice. A polished landing page on its own cannot answer the question.

```assignment
Try a game finder

Build a local prototype to test whether a visitor can find a game for their device and start a round within a minute. Inspect the existing project and suggest the smallest journey that would let us observe this. Ask about any missing constraint that would change the experiment, then build it.

Use existing components and a small set of clearly labelled sample data. Keep the work easy to discard. Include the empty result and a way to change the choice. Try the journey in the browser at desktop and phone widths, including keyboard use, and fix anything that prevents the trial.

Bring back a runnable preview, how to start it, what is simulated and a short trial for a person to perform. Explain what the prototype can establish and what still needs production work. Stop before deployment or connecting live customer data.
```

Watch someone try it without explaining the controls. If they cannot choose a game, record where they hesitate before asking the agent to add features. Keep the finding even if you discard the code.

## 3. Learn a codebase

Ask a concrete question about behaviour. "Explain this repository" often produces a tour of directory names. Following a request through the system gives you a map you can use when something breaks.

```assignment
Follow the saved filter

Help me understand how this application remembers a visitor's game filter. Read the project instructions and trace the journey from selecting Touch to opening a game and returning with Back. Do not change the application.

Show the entry points, where the choice is stored, how it reaches the rendered list and which tests cover the journey. Cite file paths and relevant symbols for each claim. Distinguish what you read in code from what you observed running it. If the local environment is available, use the documented setup and reproduce the journey safely.

Return a short map, an explanation I can follow and the first places to investigate if the selected control and visible games disagree. List unanswered questions and any checks you could not run. Finish with one small exercise I can do to test my understanding.
```

Follow one of the cited paths yourself and explain the journey back. A missing link in your explanation is a useful next question. Treat the agent's map as something to verify against the repository.

## 4. Write a ticket

A ticket needs to settle the expected behaviour without guessing at the repair. Give the agent the report, the observations and the product rules you already know.

```assignment
Draft a ticket for the returning visitor

Use the supplied bug report and repository to draft a ticket: selecting Touch, opening a game and using Back sometimes shows all games while Touch remains selected. Investigate enough to describe the problem accurately. Do not implement the fix or publish the ticket.

Include who is affected, reproduction steps and conditions, expected and observed behaviour, and the evidence available. Label any suspected cause as a hypothesis. Write acceptance criteria for returning with Back, clearing the filter and arriving with no saved choice. Preserve the existing rules for which games qualify.

Identify any product decision that would change the acceptance criteria. Return a ticket ready for review, with scope, exclusions, relevant code or test references and unresolved questions. Do not invent frequency, severity, owners or estimates.
```

Someone unfamiliar with the report should be able to reproduce the problem and decide whether a repair meets the criteria. If they need to guess what Back should restore, settle that before implementation.

## 5. Add unit tests

Use unit tests for rules you can exercise with small inputs: which games match a device, how missing values behave or how a saved choice is interpreted. Start from the intended behaviour and existing test conventions.

```assignment
Test the game eligibility rules

Add unit tests for the existing game eligibility rules using the project's current test tools and conventions. Find the documented contract and callers first. If they disagree about expected behaviour, show the conflicting example before choosing an answer.

Cover a matching game, a non-matching game, no filter and a relevant missing or boundary value. Derive expected results from the agreed rules. Test observable behaviour and avoid assertions that merely repeat the implementation. Mock only dependencies the unit needs isolated.

Run the focused tests and the relevant existing suite. Show that a representative wrong result is caught, using a temporary isolated change that you restore afterwards. Do not alter product behaviour just to make the tests pass. If you discover a defect, report the smallest failing case and keep any repair separate unless it is already authorised.

Return the reviewable tests, the cases they cover, commands and results, and any gaps. Do not claim a check passed if you could not run it.
```

A test that breaks when the function returns the wrong list gives useful evidence. A test that breaks whenever a private helper is renamed may make a harmless refactor expensive. Review what each assertion protects.

## 6. Add end-to-end tests

An end-to-end test checks whether the pieces work together from the user's point of view. Use it for a small number of important journeys. Keep detailed rule combinations in faster tests where possible.

```assignment
Keep the return journey working

Add an end-to-end regression test for selecting Touch, opening a game and returning with the browser's Back action. Use the existing browser test framework and a local or isolated test environment. Do not run against production.

Use controlled data containing both matching and non-matching games. Assert that Touch is selected and that the visible games match it after returning. Then clear the filter and check that all eligible games return. Use accessible roles or stable test hooks, wait for observable state and avoid fixed delays. Make the test independent of test order and previous browser storage.

Demonstrate that the regression test fails on the known broken version for the expected reason, then passes with the repair. If a safe broken version or a repair is unavailable, state which evidence is missing. Capture useful failure evidence using the project's conventions.

Return the test, how to run it locally and in CI, results and any environment limitations. Keep changes to product behaviour within the agreed repair scope.
```

Read the failing assertion. A timeout caused by a server that never started does not demonstrate the filter bug. Repeat the journey manually once so you can compare the test's observations with what a visitor sees.

## 7. Write a changelog

A changelog explains differences a user can experience. Supply an explicit release range and release status: a merged change may still be waiting to ship.

```assignment
Draft the next release notes

Draft a changelog for the supplied release range and audience. Use the repository's changelog style and verify changes against the relevant commits, pull requests and release information. Ask for the range or release status if it is missing.

Group related changes into useful entries. Explain what a user can now do or what problem has been fixed. Include breaking changes, migration steps and known limitations only where the sources support them. Link each entry to its evidence. Exclude internal refactors unless they have a consequence this audience needs to know.

Keep unreleased work clearly identified. Do not infer a release date, performance improvement or compatibility promise from a commit title. Return a draft in the existing format, with uncertainties separately for review. Stop before publishing, tagging a release or sending announcements.
```

Check the draft against the actual release contents. "The filter now survives Back" is useful only if that repair is included. Remove unsupported claims even when they sound like reasonable benefits.

## 8. Write a weekly update

A weekly update helps a team decide what needs attention. It can include investigation and blocked work that would never belong in release notes. Give the reporting period, audience and permitted sources.

```assignment
Draft Friday's engineering update

Use the supplied tickets, pull requests and notes for this reporting week to draft a short update for the product and engineering leads. Confirm the date range from the material. Compare progress with last week's stated goals where that baseline exists.

Lead with outcomes and their evidence. Distinguish shipped, merged, in review and still being investigated. Summarise material blockers, risks and the next decision or action. Include owners and dates only when the sources establish them. Link to the relevant work so a reader can follow up.

Do not treat commit count as impact or silence on a ticket as proof that no work happened. Flag missing or contradictory status separately. Return a concise draft with completed outcomes, ongoing work, blockers or decisions and next week's intended focus. Stop before sending it.
```

Try reading only the opening paragraph. Can the lead tell what changed and where help is needed? Check every claim of completion against its source, especially when an implementation is finished but rollout or validation is still pending.
