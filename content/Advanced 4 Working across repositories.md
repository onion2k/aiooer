# Lesson 4: Working across repositories

2026-12-19 · Chris Neale

## About this lesson

The website and the catalogue now have a test each. The catalogue test opens a game, taps Start and sees the first round. The website test selects Touch and sees exactly the games the catalogue says it should. Both pass. You still need a keyboard to play again.

The bug lives in the agreement between the two projects. One uses the word Touch to mean you can start a game. The other uses it to promise you can finish a round and have another go. Giving each agent more time in its own repository could make both teams increasingly confident in the wrong answer.

This lesson takes you through a change with two owners, two sets of tests and two release dates. You can rehearse it with the sample records below. If you maintain several repositories, try drawing the same arrangement for a change of your own.

## 1. Follow one record across the boundary

**In plain terms.** Find out who writes a fact, who reads it and how long an old copy can remain in use. **Who should read it:** anyone giving an agent a task that spans projects.

A repository is a project with its own version history. Our catalogue project builds a file of game descriptions. The site project reads that file and displays the games. A third project, a kiosk in the office, uses the same file to show games that visitors can start on its touchscreen. The kiosk has a physical replay button. The old meaning suits it perfectly.

Pick the game from the bus. Call it Orbit. Ask an agent to trace it from the entry its author edits to the card a visitor sees. Give it read access to the relevant projects, or have each owner trace their half and exchange an example at the boundary.

| Place | What to find | What the example reveals |
| --- | --- | --- |
| Catalogue source | The Orbit entry and the instructions given to authors | Touch means the game starts with a tap. |
| Export | A real generated row | Only a yes or no survives. |
| Distribution | The version the site actually fetched | The site can still be reading yesterday's file. |
| Site | The code that chooses the cards and the label beside them | The visitor is promised a complete game. |
| Kiosk | Another reader of the same field | Changing the old meaning would remove a working game. |

The most useful thing to bring to the meeting is often the exported row. It settles whether a distinction made in one repository survives the journey to the other. A screenshot from each project wouldn't have told you that.

### Settle the product decision once

The team agrees that a game belongs in the new phone list if a player can start, finish a round and start again using touch alone. It wants untested games to stay visible in All. The kiosk keeps the old definition.

Here are the rows the catalogue produces today.

```js
[
  { name: 'Pond', touch: true },
  { name: 'Keys', touch: false },
  { name: 'Orbit', touch: true }
]
```

Keep `touch` for existing readers. Add a field called `touchReplay`. In this example true means the team has verified the whole journey. False means the game failed it. An absent field means the journey hasn't been checked. Those last two cases look identical on the phone list but give the catalogue team quite different jobs.

```js
[
  { name: 'Pond', touch: true, touchReplay: true },
  { name: 'Keys', touch: false, touchReplay: false },
  { name: 'Orbit', touch: true, touchReplay: false },
  { name: 'Dusk', touch: true }
]
```

Dusk is a new game. Keep a separate example with Dusk added to the old format when you want to compare just the effect of the new field. Otherwise you've changed the size of the catalogue at the same time.

## 2. Give each agent a job it can finish

**In plain terms.** Share the examples and the decision. Give each writer a place to work and make someone responsible for trying the results together. **Who should read it:** people coordinating parallel tasks or moving work between teams.

If the same agent can open both projects, give it a workspace with two named directories. Have it identify each project's instructions, revision and local changes before editing. Ask for two separate changes you can review and a record of which pair it tested. A single conversation doesn't give you a single commit across repositories.

If the service can open only one repository per task, use two jobs. Pass a small versioned example between them. The site agent can work against the example while the catalogue agent changes the exporter. When the exporter is ready, replace the example with its actual output. That last step is easy to forget when both agents report success.

```assignment
Give the catalogue a new fact

In the catalogue project only, trace how the existing touch field reaches the exported records. Preserve that field and its meaning for the kiosk. Add an optional Boolean touchReplay. True means a player has been observed starting, finishing and replaying with touch alone. False records a failed trial. Omit it for untested games. Never infer a result from touch alone.

Use a fixture with Pond verified, Keys and Orbit failed, Dusk untested. The old touch values in that order are true, false, true, true. Generate the actual file and verify it with the old reader if available. Return the base and candidate revisions or a patch, the file and how to regenerate it. Flag any reader that rejects the extra field. Leave publication to the release owner.
```

```assignment
Teach the site to read both formats

In the site project only, prepare the new phone filter behind a switch that starts off. With it off, keep the existing touch filter. With it on, show only games whose touchReplay is the Boolean true. Keep all games in All and preserve the choice after Back.

Use four games in order, Pond, Keys, Orbit and Dusk. Their old touch values are true, false, true, true. Their touchReplay values are true, false, false and absent. Also try a file with the new field absent throughout. Show how an empty verified list will be explained to a visitor. Test the actual rendered list and the switch in both positions.

Return the candidate change, the fixtures, observations and what remains to check against the catalogue's real export. Leave the switch off and stop before release.
```

### Decide what can happen at the same time

The product decision comes first. After that, preparing the exporter, building the site against examples and checking how the kiosk reads a file can happen in parallel. The combined check has to wait for both candidates. Turning on the new promise has to wait for the combined check and a decision about coverage.

```mermaid
flowchart TD
  D[Agree the new field and examples] --> C[Catalogue: generate candidate export]
  D --> S[Site: implement new reader]
  D --> K[Kiosk: check compatibility]
  C --> T[Test the candidates together]
  S --> T
  K --> T
  T --> R[Decide whether to release]
```

Draw the dependencies for your next change before starting the agents. Put an arrow between jobs when the second needs something the first produces. If every job needs the answer from the previous one, a queue of agents buys you very little. If the same person has to review six changes on Friday afternoon, find out whether you have simply moved the queue.

### Deep dive (optional): Who owns a shared file?

Suppose the format is defined in a third repository and both projects generate code from it. Have one writer change the definition and produce a version the two projects can test. Give the other writers that version and the project's normal generation command. Otherwise you can end up reviewing a careful edit to a generated file that disappears the next time somebody builds the project.

A branch name can refer to different work by the time a second job starts. Record the exact revision or package version, the generation command and the result the consumer used. If a candidate exists only as uncommitted changes, retain the patch as well as its starting revision. A commit identifier for the starting point won't include the patch.

## 3. Test the versions that will meet

Two repositories give you at least four combinations to consider. In this table the old file contains the original three games. The new one contains four. The candidate site still uses the old behaviour until its switch is turned on.

| Catalogue | Site | What a visitor sees under Touch |
| --- | --- | --- |
| Old | Old | Pond and Orbit |
| New | Old | Pond, Orbit and Dusk if the reader accepts the extra field |
| Old | Candidate | Pond and Orbit with the switch off. No verified games with it on. |
| New | Candidate | Pond, Orbit and Dusk with the switch off. Only Pond with it on. |

Ask which row each team's tests exercise. An agent might have checked the last row using its own invented file. The first live combination could be the second row. Try the old reader against the real candidate file. Some readers reject fields they don't recognise. If yours does, arrange a compatible reader first or supply a separately versioned file.

![The old site accepts extra fields. Try releasing the catalogue first, then try the site first. If you enable the verified filter before the new catalogue arrives, the Touch list is empty. Which sequence keeps games available throughout?](illustration/versions)

### The two green checks that missed each other

The catalogue agent returns a file containing `"touchReplay": "true"`. The site agent's fixture contains `"touchReplay": true`. They look almost identical on a review page. The site checks for the Boolean value and displays nothing. Someone suggests treating any non-empty value as true. Try that rule with the text "false" before accepting the repair.

Where would you put the new check? The exporter can verify the type before publishing. The reader can demonstrate what it does with malformed records. An integration check can feed the generated file into the real reader. Keep the checks that answer different questions. Running three copies of the same hand-written fixture would have missed this particular mistake again.

```assignment
Review a release across two repositories

Use these sample records as the only evidence. The agreed field touchReplay is an optional Boolean. The new phone filter accepts only Boolean true. The old kiosk uses touch. The catalogue export contains Pond with touch true and touchReplay "true" as text, Orbit with touch true and touchReplay "false" as text, and Dusk with touch true and no touchReplay. The site's own fixture uses Boolean values instead.

Predict the kiosk list, the actual phone list and the list the site's fixture predicts. Explain why accepting any non-empty value would be dangerous. Give the smallest correction, the check each project should keep and the release decision you would make today. Do not claim to have run either project.
```

The kiosk gets all three if it tolerates the additional field. The actual phone list is empty. The fixture predicts Pond. Hold the new behaviour until the exporter supplies real Booleans and you have tried the generated file.

## 4. Put the changes into use separately

**In plain terms.** Decide in advance which combinations are safe, what you'll look at after each step and how to get back to a known state. **Who should read it:** anyone reviewing a release plan written by an agent.

In this example the old readers accept the extra field. You could release the exporter first. One reason to prepare the reader with the switch off first is that it can tell you how much of the catalogue has been verified before you change what visitors see.

1. Introduce the compatible reader with the new behaviour off. Check the old list and the kiosk.
2. Publish the extended catalogue through the normal release process. Inspect the file fetched by the site, including any copy served from a cache. Count verified, failed and untested games separately.
3. Show the proposed list to the team. Pond is the only verified game. The code works. Have you enough games to make the new list useful? Go back to [the goal](file/c03b8f42-9e1b) before enabling anything.
4. When the team is satisfied, enable the new behaviour for the agreed audience. Try Back, Clear and a complete round on a phone. Keep the previous file and the switch available while you observe the change.

Suppose the catalogue has to roll back overnight. The site still has the new filter on. No records qualify. A switch back to the old behaviour restores the old list, including Orbit. That breaks the new promise if the label still says "Play and replay with touch". Arrange for the label to change with the behaviour, or withdraw the new filter and keep All available. Agree which response you want before the incident.

### What a useful handover looks like

| Item | Example from an imaginary trial |
| --- | --- |
| Catalogue | Revision C18, generated sample of four records, three with a Boolean |
| Site | Revision S42, phone filter off, tested with C17 and C18 |
| Other readers | Kiosk K6 read C18, saw Pond, Orbit and Dusk |
| Open decision | One verified game. Product owner to decide whether to wait for more trials. |
| Recovery | Hide the new filter if the feed loses its verification fields. Keep All available. |

Those identifiers stand for exact versions in the exercise. In a real handover link to the changes, generated file and combined test result. If either candidate changes after review, say which evidence needs repeating.

## 5. Run the two projects together

**In plain terms.** Use two disposable repositories to practise changing one side at a time. **Who should read it:** anyone who wants to try the whole job before giving an agent access to a real project.

Start in an empty folder outside your other projects. Use a local coding agent with Git and Node available. Here's a way to make the exercise repeatable without putting anything on a hosting service.

```assignment
Prepare two local repositories for a compatibility trial

In this empty exercise folder only, create two independent local Git repositories called catalogue and site. Stop if either already exists or this folder is inside another repository. Use Node's built-in modules. No network, packages, remotes or changes to global settings.

In catalogue, make node export.mjs print a JSON array to standard output. Give each record a name and a Boolean touch field. The games in order are Pond true, Keys false, Orbit true. Include a test of the exported data.

In site, make node list.mjs read a JSON array from standard input and print one name per line, in order. With no argument show all names. With the argument touch show only records with touch equal to true. Include a test. Keep the projects independent. Neither should read the other's source files.

Record a local baseline commit in each repository if a Git identity is already configured. Otherwise keep a separate baseline copy in this exercise folder. Run both checks. From the parent folder pipe the catalogue output into the site and verify that touch shows Pond and Orbit. Return the two starting versions, the commands and results. Stop before adding any new fields.
```

Try the combined command yourself from the folder containing both projects.

```file
node catalogue/export.mjs | node site/list.mjs touch
```

The pipe passes the text the first program produces to the second. You can also save the output to an ordinary file and inspect it before passing it on. Check that the export succeeded and contains the expected records. Seeing an empty list at the end of a pipe doesn't tell you which program failed.

### Split the work

Give one session the catalogue assignment in section 2. Give another the site assignment, with one amendment for this smaller exercise. The command line stands in for the screen. Use a new argument named `verified` to switch on the new behaviour for one invocation. Keep `touch` unchanged. Omit the browser and Back checks and record that gap. If you only have one session, do the two jobs in turn, keeping a copy of each starting version.

Ask both sessions for the exact change they made. If their last commit is still the baseline, ask for the diff as well. A return value of true from a new function is only one step towards the working command.

### Become the person doing the integration

Make separate copies of each original and candidate in your scratch space. Name them `catalogue-old`, `catalogue-new`, `site-old` and `site-new`. Make sure the new copies include the candidate changes. Try these combinations before reading the answers.

```file
node catalogue-old/export.mjs | node site-old/list.mjs touch
node catalogue-new/export.mjs | node site-old/list.mjs touch
node catalogue-old/export.mjs | node site-new/list.mjs verified
node catalogue-new/export.mjs | node site-new/list.mjs verified
node catalogue-new/export.mjs | node site-new/list.mjs
```

You should get two names, three names, no names, one name and four names. Check the names against the table too. The fourth command should give you Pond. The fifth should include Dusk. The third is a rehearsal for losing the new catalogue after you've switched the website over. The strongest result you can claim so far is that these commands agree about the records. You haven't tried a real phone.

Now tell the catalogue agent that Dusk has passed its trial. Leave the site alone. Predict which outputs should change before repeating the exercise. Only the fourth list gains a name. If it still shows just Pond, check that you're running the right export before you ask the site agent for a repair.

## 6. Try it on your own projects

Pick a field that means something to a customer. Find the oldest reader you still support. If it's a mobile app people update in their own time, you may have to support the old meaning for considerably longer than a web deployment.

Ask an agent to trace the field read-only and propose a change that would break the oldest reader. Check the example yourself. Then ask a second question. What evidence would justify removing the old behaviour? "Both changes merged" is a weak answer if somebody can still be running the old app.

Keep the version table and one mixed-version test. In [lesson 5](file/c03b8f42-9e1f) you'll decide whether to turn any of this into a skill and how to tell whether that skill helps the next agent.

## 7. Coordinate a change across repositories

Try a reversal of the usual task. Both changes are already written. Someone now has to decide whether either can go out alone.

```assignment
Plan a release with an older reader

The catalogue C1 emits name and touch. C2 adds an optional Boolean touchReplay. Kiosk K1 rejects unknown fields. K2 accepts them. Site S1 ignores unknown fields. Site S2 with its new switch on shows only records with touchReplay equal to true. With the switch off it behaves like S1. C1 is still served from some caches.

Draft one assignment per repository for catalogue, kiosk and site. Name an integration owner by role. Predict which combinations fail, give the order you would try and explain what to do if the kiosk must revert to K1 after C2 is live. Distinguish predictions from checks actually run. Make no changes.
```

K2 needs to reach the kiosks before C2 reaches them. Turning off the website switch can't rescue K1 from an unfamiliar field. If K1 has to come back, arrange a compatible feed for it first and check which copies are still cached.

To repeat this workflow, use the [coordinate-repos skill](file/c03b8f42-9e37).

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Contract | The format and meaning a producer and its consumers agree on. | What does Touch promise? |
| Compatibility | A supported older reader still handles the new output correctly. | Does the kiosk still work on Monday? |
| Integration | Exercise the real producer and consumer together. | Give the site the file the catalogue actually made. |

## Misconceptions to correct

### "Two green builds mean the change is ready"

**True:** Each project has passed the checks its maintainers chose.

**Misleading:** Neither build may have used the other project's output, let alone the version still in use.

**What to say:** Which two revisions did we try together?

## Glossary

| Term | Meaning |
| --- | --- |
| Producer | The project that supplies the data. |
| Consumer | A system that relies on that data. |
| Fixture | A prepared example used in a check. |
| Feature flag | A switch that controls whether a behaviour is available. |
| Rollback | Returning part or all of a system to an earlier state. |
