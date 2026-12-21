# Lesson 7: What good enough means

2026-12-19 · Chris Neale

## About this lesson

This is the seventh of ten lessons in the Working with AI module. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 25 minutes, excluding the exercises.

The same piece of software can be adequate for one job and quite unsuitable for another. A script that helps its author find a few missing pictures might be useful for ten minutes. Put it in charge of a public catalogue and a mistake the author would have spotted and corrected by hand can recur every night.

### What lesson 7 gives you

[Lesson 6](file/c03b8f42-9e16) asked when to stop improving a result. Lesson 7 asks who gets to decide. The author can decide to put up with a shortcoming in a personal tool. Once a colleague, a customer or another piece of software depends on the result, the author may no longer be the person who bears the cost of the shortcoming.

The example is deliberately small. It is possible to discuss the entire life of a program for finding missing pictures without having to know much about programming. The decisions are the same ones a team makes when an AI writes a large part of a service.

## 1. Say what working means

**In plain terms.** Identify who will rely on the result, for how long and what happens if it fails. Then decide what evidence you need. **Who should read it:** anyone trying to decide how much effort a job deserves.

Suppose you need a list of all the games on your machine that have no preview image. You have a folder per game. The AI writes a short script to print the folders without a file called `preview.png`. You look down the list, spot a couple of games that use JPEGs, and move on. You have enough information to finish the job.

Now suppose that list is used every night to decide which games disappear from a public catalogue. Those two JPEGs matter. So does the difference between a missing image and a folder the script couldn't read.

| Standard | What you're asking | Evidence for the preview job |
| --- | --- | --- |
| Working | Did it solve the immediate problem? | The person preparing the catalogue found the missing pictures and checked the list |
| Correct against a specification | Does it follow the agreed rules over the relevant cases? | Examples cover supported formats, missing files and unreadable folders |
| Ready to operate | Can the team detect trouble and recover? | There is a way to see failures, restore the previous catalogue and change the rules safely |

You could write a perfectly correct implementation of the wrong rule. A test that requires every picture to be a PNG will faithfully reject those JPEGs. Someone still has to ask what the site actually supports.

### Four questions that change the standard

1. **Who sees the mistake first?** A list on your own screen gives you an opportunity to correct it. A public page may be wrong for hours before anyone who can correct it sees it.
2. **Who can put it right?** A person with the original pictures can rerun a script. A visitor cannot restore an entry that the site has removed.
3. **How far does it travel?** A mistake in a private report can become a mistake in every department's figures when the report is used as an input elsewhere.
4. **How long does the decision last?** A choice of name in a local file can be changed in a minute. The same name published as part of an address may be in use for years.

These questions usually give you a better indication of the care required than the apparent difficulty of the programming. A page of complicated maths exploring a discarded idea may deserve less investment in maintenance than a single line deciding which records to exclude from a report.

### Correct for which cases?

The instruction "flag games with missing images" appears quite precise. Give the agent a directory containing a file with the right name and no contents. Has the image gone missing? There is an entry in the directory and no picture a visitor can use. A person tidying up filenames and a person trying to publish a working catalogue will want different answers.

| Observation | What can safely be concluded | A reasonable publishing decision |
| --- | --- | --- |
| A known picture loads and can be displayed | It worked in the check just performed | Use it |
| There is no entry for a picture | No picture has been specified | Show a default picture and flag the omission |
| The named file is absent from a complete local copy | The reference fails on that copy | Check the reference before release |
| The file exists but the check cannot read it | The check has no answer about the contents | Investigate access and keep the last known working version |
| The file opens but the picture cannot be decoded | That reader could not display it | Try the intended reader and inspect the format |

The middle column is worth the time it takes to write. It separates what the software discovered from what the business wants done about it. A common mistake is to give every unsuccessful check a value of false and let the next stage decide that false means missing. By the time someone notices that an entire collection has disappeared, the distinction between absence and inability to check has gone.

Ask the agent to show the results for those five examples before deciding how the results should be stored. If the only output is a list of missing games, where will the person running the check learn about the ones it could not read?

### The cost of a single mistake

A short life doesn't guarantee a cheap mistake. A script that deletes the only copies of your originals can do a great deal of damage in a second. Ask for a read-only report first. Work on copies and check that you can recover the originals before allowing destructive changes.

## 2. Give the same job three different briefs

**In plain terms.** Give the AI enough information to judge which work is worth doing. A one-off job can be quite rough around the edges. The parts that protect other people's work may need to be exact from the beginning. **Who should read it:** anyone asking an assistant for software.

### What the agent owns at the end

A brief is useful when the agent can tell how far to take the work. In the first job the result is a trustworthy list. In the second it is a demonstration that lets somebody decide whether the proposed process works. In the third it is a change another engineer can operate and maintain. Read each brief as an alternative starting point. You could finish the first job without ever having a reason to commission the other two.

### A personal investigation

```brief
On this local copy, list games whose preview picture you cannot find. Print the game, the path checked and the reason. Leave the collection alone. Check the totals against the number of catalogue entries. This is for a single review today.
```

A short script using the language already installed may be ideal. A graphical interface, a configuration system, a scheduled job and a new dependency may all be unnecessary. The useful investment is in explaining what the script counted. Inspect a known missing picture, a known good one and an unexpected result. If you can finish the job from the output and have no reason to run it again, stop.

There is a cheaper alternative still. The agent may be able to use an existing command and return the list directly. Ask for the command if you need to repeat it. A new source file is a poor measure of how much useful work was done.

### A prototype for a team

```brief
Use the sample catalogue to show the people who maintain the site how a review of missing pictures might work. Give them examples of a missing file, an unreadable one and a working one. Let them try correcting a reference in a temporary copy and repeating the check. Do not connect the prototype to publishing.
```

Here the report itself is under examination. Do the people seeing it know what to do? A perfect detector with a column headed "status 3" may teach you that the proposed workflow is useless. A deliberately prepared sample containing all the important states may teach you more than a scan of thousands of entries that happen to be correct.

The danger comes at the demonstration. Someone asks to use the prototype on the next release. Write down which parts are simulated, which assumptions hold only for the sample and which checks would be needed before trusting it with the real catalogue. A good demonstration can make the remaining work unusually hard to see.

### A maintained service

```brief
Add the agreed picture checks to the existing publishing process. Follow the project's conventions for reporting failures. Keep a distinction between a missing picture and an incomplete check. Show what happens if the entire picture store becomes unavailable halfway through.

Give the team a way to inspect the proposed change before it affects the live catalogue. Demonstrate a failed run, a repeat run and restoration of the previous good catalogue using test data. Record who needs to act on the report. Leave deployment to the release owner.
```

This brief still leaves the agent considerable freedom. It does not dictate a class structure, a particular database or the number of files. It specifies the behaviour people will depend on. A team that already has a reliable publishing process should favour extending it over creating a second way of getting material onto the site. The existing process may already supply permissions, a record of changes and a route back.

### How much testing is enough?

Price the next check against a particular failure. Suppose a manual check of a release takes ten minutes, and making it repeatable takes an hour including checking the check. At six releases the time spent is equal, assuming the check needs no maintenance and nobody has to interpret the result. At two releases a year the answer may be different from six releases a day.

Now include what the manual check misses. A person might inspect the front page and a handful of games. A program can try every reference. Conversely the program may find no fault with a picture of the wrong game. The sensible combination is often a broad automatic check for a narrow property and a few careful human comparisons for meaning. The two forms of evidence are worth different things. The arithmetic alone cannot choose between them.

### Deep dive (optional): what happens on the second run

Ask what happens if the checker succeeds for 90 games and stops before reaching the last ten. A report that says "two missing" might be perfectly accurate about the first 90. It is misleading as an account of the hundred.

A useful design records how many entries were expected, how many were examined and why any remain unresolved. Only a complete result should be eligible to replace a previous complete result unless the team has explicitly designed a safe partial update. Show an example of a partial result to the person responsible for the decision.

Now start the same job again. Does it send a second copy of every warning? Does it append the same games twice? Does it treat a default picture created on the first attempt as evidence that the original problem has gone away? The property that repeating an operation has the same effect as performing it once is called idempotence. It is particularly useful for jobs that may be retried after a failure.

Sometimes the right answer is to keep a record of every attempt while publishing only one catalogue. Specify which effect should happen once and which should happen every time. An instruction to "make it idempotent" leaves that distinction to the implementer.

## 3. Preserve understandability

**In plain terms.** An engineer may have no reason to read a particular piece of code today. They should be able to make sense of it when they need to change it. **Who should read it:** people who commission, review or maintain software.

### Understanding and understandability

There is a difference between an engineer understanding every line of a program and being able to understand any part of it when the need arises. The first takes a person's time today. The second depends on how the software is written, even if nobody ever has occasion to read some of it.

In the catalogue, an engineer should be able to find the rule about image formats, see which parts of the system depend on it and establish why an unreadable folder is treated differently from an empty one. Those are useful requirements to give the AI before it writes the code.

[Armin Ronacher and Mario Zechner discuss the limits of automated checks](https://www.aihero.dev/armin-ronacher-and-mario-zechner-on-coding-with-agents~fn8vd) in a November 2026 interview with Matt Pocock. Zechner describes an important difference between seeing a large collection of passing tests and seeing a particular reported fault reproduced by a failing test that passes after the repair.

For a consequential change, ask the author to show one such example and explain one failure the checks would miss. In the catalogue, a test can prove that an unreadable folder leaves the last picture in place. It takes a separate check to establish that anyone responsible for restoring access will hear about the failure.

### Give the AI a maintenance task

"The catalogue is to support a new image format. Show a colleague where to make that change, which behaviour to check and how to run the check. Explain what happens to games with a missing picture. Leave the implementation alone."

If the answer involves updating several lists in different places, ask why. Perhaps one list describes files the site can display and another describes formats a conversion tool can read. Combining them just because they're identical today could make the software harder to change.

Useful instructions for long-lived work include following the conventions of the surrounding code, naming the decision in the language the team uses, keeping responsibilities clear and recording surprising constraints. A test called "keeps the last known picture when storage is unavailable" explains a decision a future maintainer might otherwise undo.

### What an understandable implementation looks like

Consider two accounts of how publication works. In the first, the file reader returns an empty string on any error. A formatter replaces empty strings with the name of the default image. A later step excludes games that use that image. You have to read three unrelated pieces of code together to discover that a temporary failure can remove a game.

In the second, the reader reports what it found. One named piece of code decides what to publish for each result. The display code draws the chosen picture. A person investigating a missing game has somewhere obvious to begin. The second version may take more lines. It reduces the amount of the system a maintainer must hold in mind at once.

Ask the AI to explain the first version to a colleague who has to change the treatment of an unreadable file. If the explanation contains "provided that", "unless" and "also remember to" several times, look for a decision distributed across unrelated places. Sometimes there is good reason for that distribution. A browser and a publishing service may each need to protect themselves against incomplete data. The question is whether each responsibility has a name, an owner and a way of being checked.

### What a team needs to understand now

A team can defer learning the details of how a picture is resized. It needs to understand before release whether failing to resize one picture stops the whole catalogue, who receives the failure and whether the original can be recovered. The amount of code read is a poor proxy for whether those questions have been answered.

Try dividing a review into three passes.

- **Decisions.** Ask the agent to name the rules it has introduced or changed. Compare them with the examples and with the original purpose of the work.
- **Evidence.** Inspect a consequential example. Change the input and predict the output. Look at the checks that would have caught the error in the previous version.
- **Implementation.** Read the code where the effect is expensive, the evidence is weak or the design is unfamiliar. Ask for a simpler account if the explanation relies on several hidden assumptions.

Those passes may lead you to read every line of a short, important change. They may lead you to inspect only a small part of a large mechanical conversion. The person accepting the work still needs a defensible reason for the choice. "The model usually gets it right" tells the next person very little about this change.

### A practical test of understandability

Give another engineer a question the team is likely to be asked. "Yesterday one picture failed and the catalogue stayed up. Today the release stopped. Why?" Let them use the same tools they would have during an incident, including an AI assistant. See whether they can locate the deciding rule, find the two recorded outcomes and predict what the next attempt will do.

If they can get a plausible explanation only by asking the original author, transfer the missing fact into the project. If the rule is clear but no evidence of the failure was kept, improve the report. If two agents give different answers because two pieces of code implement different rules, resolve the disagreement in the code. More prose is unlikely to help with the last two.

## 4. What to do about technical debt

**In plain terms.** A shortcut saves work now by leaving work for later. Decide who will have to do it, what will make it necessary and whether that day is likely to come. **Who should read it:** people deciding how much engineering to ask for before accepting a change.

### A shortcut that makes sense

For a one-off review the script may assume all the pictures are in one folder. Write that assumption beside the command. If there will never be another folder, a general system for finding pictures across several stores would have earned nothing. The absence of that system is a sensible economy.

Change the position slightly. Another team will add a second folder next month. The assumption is repeated in the scanner, the report and the preview. A new folder will require three changes, and missing one will give a plausible wrong answer. Now it may be worth asking the AI to bring the decision into one place. You can do that without implementing support for every storage arrangement the organisation might one day adopt.

### What the metaphor buys you

The extra effort you incur each time you work round a shortcut is sometimes called the interest on technical debt. The cost of removing the shortcut is the principal. You can use both ideas without inventing a precise price. Look at the last few changes. Did each have to work round the same assumption? How expensive would the next change be if the assumption were removed?

AI can lower both costs. It can make a repeated edit cheap. It can also make a systematic change and the checks around it cheap. It does little by itself to make a mistaken decision about the meaning of "missing" less damaging. When the agent offers to tidy the code, ask which likely change would become easier and what would demonstrate that existing behaviour survived. [Lesson 6](file/c03b8f42-9e16) covered how to keep that work separate from a repair.

### What to record when you decide to wait

```file
Current limit
The checker reads one local picture folder. It reports any reference outside that folder as unchecked.

Reason
The three collections included in this move use the same folder. No unattended job depends on this report.

Revisit
Before adding a second store or running the check during publication. The publishing team owns that decision.
```

That note makes the shortcut visible and gives someone a reason to act at a particular moment. A line saying "improve later" does neither.

## 5. Recognise when the purpose changes

**In plain terms.** Revisit the brief when a personal tool acquires a second user or starts running unattended. **Who should read it:** anyone whose prototype is becoming a service.

### The handover nobody planned

Some of the longest-lived software in a business started as a useful answer to a question on a Friday afternoon. Watch for three events. Somebody asks for a copy. Somebody schedules it. Somebody makes a decision on the absence of an item in its output. Each event transfers some of the work previously done by the author to another person or to the software.

When the first person asks for a copy, have the AI try running it with only the written instructions and fresh sample data. When somebody wants to schedule it, arrange for a failed run to be visible. When an omission matters, establish what counts as a complete run. A report with yesterday's date and yesterday's perfectly correct figures can be more dangerous than an obvious error if everybody assumes it has just been updated.

Sometimes the right choice is to retire the script. If the site already has a maintained command that now covers the original need, compare its output on a known case and move users across. Tell them what differs. Continuing to maintain a second implementation because the AI can change it cheaply leaves the team with two answers to reconcile.

### An exercise for a team

Choose a modest change the team recently accepted. Ask someone who did not write it to name the most important behaviour it preserves, then ask the agent to show how to break that behaviour on a test copy. Does a check fail for the right reason? Could someone following the project's instructions identify the affected records and restore the previous result?

If the answer is no, decide what to improve first. Adding a test, making a decision easier to find and providing a recovery procedure solve different problems. Pick the one whose absence would have cost most in this example. Repeat the exercise after the change. This gives a team a concrete way of improving its engineering expectations without adding a new rule to every project after every incident.

### Try it yourself

Find something you built for yourself that someone else now uses. Agree what that person should be able to do unaided. Give the agent the task of preparing a handover, including a trial from a clean starting point, a way to recognise failure and the minimum instructions needed to recover.

Let the other person try it without you there. Where did they need you? Decide whether the missing knowledge belongs in a check, in the software or in a short explanation. Have the agent close that gap and repeat the trial.

### Deep dive (optional): what to review now

The ability to understand code later doesn't excuse leaving important decisions unexamined today. In the catalogue, read the part that decides whether to remove an entry. Ask what happens if every image suddenly appears to be missing. Try that failure on a test copy.

Spend review time in proportion to the consequences and the strength of the checks. For the wider question of how a team shares responsibility, see [AI in the team](file/3e89a4fc-a0bc).

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Correctness | Behaviour agrees with the specification over the relevant inputs. | It follows the agreed rules. |
| Maintainability | A future contributor can locate, understand and safely modify behaviour. | Someone else can change it without guessing. |
| Idempotence | Repeating the operation leaves the intended result unchanged. | Can the job run again without adding a second copy? |
| Technical debt | A design choice trades effort now for additional work on future changes. | What will somebody have to do twice next time? |
| Completeness | Reconcile the items processed with the population expected. | Did the report account for every game? |

## Misconceptions to correct

### "It's only going to run once"

**True:** The code may have no future maintenance cost.

**Misleading:** One run can still cause lasting damage.

**What to say:** What can it change? How easily could you undo the change?

### "If nobody has read it all, nobody can own it"

**True:** The team needs to understand consequential decisions.

**Misleading:** Ownership also depends on how readily the team can investigate and change the work later.

**What to say:** Show where the rule lives and how to check it.

## Glossary

| Term | Meaning |
| --- | --- |
| Specification | The behaviour the software is required to exhibit. |
| Read-only | Able to inspect something without changing it. |
| Maintainability | How readily someone can understand, repair and change a system. |
| Idempotence | The property that repeating an operation has the same effect on the relevant result as performing it once. |
| Technical debt | Future work or additional difficulty caused by a design or implementation choice. |
| Dependency | Something a program needs in order to work, such as a library or a service. |
| Mechanical change | An edit repeated according to a known rule, with little judgement required for individual cases. |
