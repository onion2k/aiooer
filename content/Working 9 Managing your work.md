# Part 9: Managing your work

2026-12-19 · Chris Neale

## About this part

This is the ninth of ten parts in the Working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 25 minutes, excluding the exercises and reference sections.

There are two ways to have several pieces of work in progress. One person can direct several unrelated projects, each with its own conversation. Within a single project, one agent can divide the work between several others. The two arrangements put the burden of coordination in different places.

Take a developer working on a game, a site to showcase the games and a report for a team. While the site is running its browser checks the developer can try the latest version of the game. When the checks finish there is a natural opportunity to switch, provided the result makes it easy to pick up the work again.

### What part 9 gives you

A conversation, a project and a piece of work have different lifetimes. It is quite possible to spend three weeks in one conversation, solve a dozen problems and leave nothing a new colleague could use to understand the most important decision. It is equally possible to start every morning with a clean conversation and spend the first hour of it explaining yesterday.

Part 9 looks at what to carry forward, how to divide work between conversations and how to tell whether using more models is saving anybody time. Two reference sections at the end collect the main ideas and the misconceptions from all nine parts.

## 1. Keep the conversation while it's useful

**In plain terms.** Let the subject determine when you start a fresh conversation. Preserve the decisions a future session will need. **Who should read it:** anyone who keeps having to explain the same project.

### When to start a new conversation

A change of subject is a useful point at which to start a fresh conversation. While the subject stays the same, a long discussion may be valuable precisely because it contains the reasons for decisions, including the alternatives already tried and rejected. Keep the discussion going while that history helps.

Ask the AI to maintain an `AGENTS.md` or `CLAUDE.md` file so that a fresh conversation can pick up the project without a lengthy explanation. [Practical AI part 3](file/f3a91c20-6d4e) covers the files and how to use them with different tools.

A long investigation is one reason to make an exception. In [Dex Horthy's July 2026 discussion of context with Gergely Orosz](https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy), one session records what it learnt about the code and later sessions use written findings and design decisions to plan the work. The person directing it reviews the architecture while it is still cheap to change.

To try that approach, ask for a short handover with the relevant files, the behaviour observed, the unresolved questions and the evidence for each conclusion. Give it to a fresh session and ask which assumptions need checking before implementation.

### Why the two approaches can both work

Consider a discussion about what the word "playable" means. The first definition included any game that would start on a phone. After looking at several games the team excluded those that needed a keyboard to finish. Someone then remembered a game where a second player can join on another device. The conversation contains examples that still matter because the rule is being worked out. Summarising it as "support mobile" would throw away nearly all the useful information. Stay in the conversation.

Now consider an investigation that opened hundreds of files to establish where the rule is applied. It found two relevant functions, one test and a catalogue entry that has no controls field. The directory listings, unsuccessful searches and pages of test output did their job. The next person needs the three locations, the exceptional entry and an account of why they matter. This is a much better candidate for a handover.

The underlying distinction is between the information it took to discover an answer and the information it takes to use it. A large difference between the two is a good reason to condense the result. When the reasoning is still changing, discarding it can cost more than keeping it.

### How a conversation goes stale

The context available to the model on a turn is limited. A tool may retain old messages, summarise some of them, retrieve selected material or read the project again. A long scrollback on the screen gives you little evidence of which details the model has used for a particular decision. [Practical AI part 5](file/1d8f42a6-b93e) describes the problem for an agent running a long task.

There is a second difficulty even when all the words fit. The conversation contains a perfectly clear instruction to put the controls in a side panel, followed later by a decision to remove the panel. The first instruction may be repeated in several earlier plans. A short statement of what now applies can be more useful than another copy of the transcript.

Before deciding the session has had its day, try a question with an answer you know. "Which games should appear with Touch selected? What was the reason for excluding Bridge? Where is that behaviour checked?" If the answer is wrong, find out whether the current project agrees with your recollection. A stale test or an obsolete instruction file will mislead a new conversation just as effectively as the old one.

| Symptom | First thing to try | When to change conversations |
| --- | --- | --- |
| An abandoned idea keeps reappearing | State which choice superseded it and remove obsolete project guidance | The agent continues designing around the abandoned assumption |
| The assistant asks for facts it established earlier | Point it to a short record and ask it to verify the result in the current files | Reconstructing the discussion takes longer than briefing a new session |
| The conversation is long and the answers remain useful | Continue the work | The subject changes or an independent view would help |
| A fresh session keeps making the same mistake | Inspect the instructions and examples they share | Correct the common input before paying to start again |

### Deep dive (optional): what a summary tends to lose

Here is a plausible summary. "Added a touch filter. Most tests pass. Need to finish handling unknown games." A person reading it knows the subject and almost nothing needed to continue. The word "most" conceals the only test likely to matter on the next attempt. The word "unknown" could refer to a missing game or missing information about its controls.

A better handover records the current state, a reason, an observation and a next action. This example presumes the work has reached the point described in [part 6](file/c03b8f42-9e16).

```file
Agreed
Touch means a player can finish a round by touch alone. Bridge needs a keyboard as well. Beacon has no information. Keep both on the full list and neither on the touch list.

Observed
A fresh visit to the filtered address shows River and Harbour. Coming back from River sometimes shows all five games with Touch still selected.

Tried
Clearing and selecting Touch again repairs the display. Changing the matching rule would affect the fresh visit, which already works.

Next
Record the filter used by each draw of the list on the return journey. The suggestion that a late response overwrites the list remains untested.
```

An agent can prepare this account at the end of the investigation. Have it add the actual file locations, a way to run the example and the version it checked. Compare the handover with the latest result, particularly any sentence asserting that something is fixed. The next session should repeat the example before relying on that assertion.

What has been omitted is as important as what has been retained. There is no account of the proposed panel because it has no bearing on the failure. There is no statement that a late response is the cause. A summary that turns the last hypothesis into an established fact can direct a new investigation down precisely the wrong path.

## 2. Let the project carry the decisions

**In plain terms.** Put a rule where the next person or agent will need it. A short instruction can point to the working example, the test or the reason for a decision. **Who should read it:** anyone repeating the same explanation in several conversations.

### Decide what should survive

Suppose a conversation about the games catalogue has just ended. You tried filtering by device and reverted to listing the controls alongside each game. The file history shows both changes. What it may fail to tell the next person is why.

"Some visitors use a keyboard with a tablet. Show the controls each game supports. Don't infer the player's controls from the width of the screen."

That's a small piece of project knowledge with a reasonable chance of preventing the next conversation from repeating this one.

| Information | A useful home |
| --- | --- |
| The project convention and the command that runs the checks | The instruction file |
| Why the catalogue represents controls a particular way | A design note linked from the file |
| What should happen when a game supports two input methods | A repeatable test |
| Which two games still need to be checked | The current task list |
| Every alternative considered on Tuesday | Leave it in the conversation unless someone will need the reasoning |

### What to leave out of the instruction file

"Write down the whole discussion" makes for an easy handover today and a great deal of reading six months from now. Ask the AI to propose a small edit instead. Have it flag anything the new decision contradicts, show you what it would remove and explain what a future session would do differently after reading the change.

### A small instruction file for the showcase

The example below illustrates what the instructions might look like after several rounds of work. The names of the files and commands are illustrative. Have the agent look up and run the corresponding commands in your project before recording them.

```file
Purpose
The catalogue helps visitors choose a game they can play with the controls they have. Each game also has an address people share. Keep existing addresses working.

Catalogue
See docs/controls.md for the definition of each control and the examples. Screen width does not tell you which controls the visitor has. A missing value means unknown.

Checking a change
Run npm test for the catalogue rules. Use npm run preview to open a local copy. For changes to the list, try the complete journey in docs/catalogue-checks.md, including Back after playing a game.

Working agreement
Explain a decision when asked why. Keep discussion and editing separate when the request is for an explanation. Use the local preview for demonstrations. Leave publication to the release owner.
```

There are three different sorts of information here. The purpose helps the agent choose between plausible approaches. The references tell it where to look for facts that may change. The working agreement records how to deal with a recurring misunderstanding. If the team already has a release process that enforces the last sentence, the instruction explains that process to the agent. The enforcement belongs in the release process.

Resist the temptation to put a copy of the full controls table in the instructions as well as the design note and the tests. When the meaning of Touch changes somebody has to find all three copies. One short example may be worth the risk of repetition if it prevents a frequent error. Prefer a link for the rest.

### A maintenance request

```prompt
Review the decisions made in this conversation. Which would change the work of a competent person starting a different task in this project next week?

Propose a small update to the project instructions. For each addition explain what recurring mistake it would prevent. Flag contradictions with existing guidance. Put temporary progress in the handover and behaviour that can be checked automatically in a test. Show the proposed changes before editing shared instructions.
```

A useful answer can be "none". If the only discovery was that a record was wrong and the record has been corrected, the project already contains the result. If the discovery was that a record can be wrong in a way the importer ought to reject every time, improve the importer. A line in a Markdown file asking every future agent to remember to check the record manually is a poor substitute.

## 3. Spend your attention on one decision at a time

**In plain terms.** Several projects can make progress while you concentrate on one. Make it easy to recover your place when you switch. **Who should read it:** anyone who opens a finished task and has to reread the whole discussion.

Try asking each conversation to finish a piece of work with a demonstration, the checks it actually ran, anything it couldn't establish and the next decision it needs from you.

For the catalogue, "Open the narrow preview and try finding a touch game. The list matches the source data. Three entries have no controls recorded. Should the site display them as unknown?" gives you a useful place to resume.

If two projects finish together, one result can wait. When work regularly arrives for review faster than you can clear it, try running one fewer project. The useful limit is set by how much attention each decision needs.

### What switching costs

Imagine a twenty-minute interval while the agent checks the catalogue. There is a tempting quarter of an hour of work on the report. It takes five minutes to remember which figures are provisional, fifteen to review the figures and another five to recover the detail of the catalogue decision. The catalogue result has now waited five minutes. You have made progress on both jobs. Whether that helped depends on which result someone was waiting for.

If both jobs are yours and neither is urgent, that can be an excellent use of the interval. If a designer is waiting for an answer about the catalogue before leaving for the day, it might be better to stay with it. Consider the time of the people waiting as well as your own.

A natural arrangement is one active conversation for each of two or three unrelated projects. Switch when a piece of work finishes or when a consequential question arrives. A completed job makes a useful prompt to look at the queue. It need not interrupt a difficult decision halfway through. Finish what you are thinking about, leave a short note if necessary and then switch.

### Four states worth distinguishing

| State | What the agent should leave | What needs your attention |
| --- | --- | --- |
| Working independently | Goal, boundary and stopping condition | Usually nothing |
| Waiting for a fact | What it tried and where it looked | Supply the missing information or the route to it |
| Waiting for a decision | Options, recommendation and consequences | A choice only the person responsible can make |
| Ready for review | Demonstration, evidence and open items | Try the result and decide what happens next |

When three sessions are all waiting for facts, the first improvement may be better project instructions. When all three are waiting for decisions, look at the quality of the briefs. When all three are ready for review and you keep starting new work, you have found the constraint. A faster model may just make the queue longer.

### Measure the queue once

For a few days, record the time work is ready and the time you first act on it. A simple note is enough. Separate the time the agent spent working from the time a result sat untouched. Also record how often you had to reopen the original discussion to understand what you were looking at.

Try one change. Ask for the short handover above on every completed job, or cut the number of active projects by one. Compare the time to a usable result and the number of jobs finished. If the smaller queue finishes as much work with fewer interruptions, there is very little reason to keep every available agent busy. [AI in the team](file/3e89a4fc-a0bc) develops the same argument for a group of people.

## 4. Give the planning model room to delegate

**In plain terms.** Keep the overall goal and the trade-offs in one place. Let the model divide up work where the pieces can be specified and checked independently. **Who should read it:** anyone choosing models for planning and implementation.

One way to divide the work is to use a large reasoning model for planning and let it delegate well-defined implementation tasks to smaller models where the tools permit it. The planning model keeps the context of the original discussion and decides whether there is anything worth delegating. You can stay in the same conversation throughout.

For example, once the team has agreed how to describe controls, one agent could check the catalogue entries against the individual games. Another could add examples to the tests for the filter. Give them the same definition of "unknown". Ask the coordinating model to resolve discrepancies, integrate the changes and run the whole journey.

If both agents need to change the same file or keep asking each other what the rules mean, there may be little benefit in splitting the job. It's quite reasonable for the planning model to do the work itself.

[Anthropic's November 2026 description of Claude Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) illustrates two arrangements. A larger model can direct smaller ones, or a smaller model can consult a larger one when it gets stuck. Choose according to where the difficult decision lies. If the work needs dividing up, start with the model that can plan it. If the procedure is already clear, identify the exceptions that need a second opinion.

### Why model size is only part of the decision

The argument for a capable planning model and a smaller implementation model is that one difficult decision may make a great many subsequent actions straightforward. The cost of making the wrong decision is paid across all of them. Once the decision is written as a clear rule with examples and checks, much of the remaining work can be tried cheaply.

Take the job of adding controls to a catalogue. Deciding how to represent alternative ways to play and a requirement for two simultaneous inputs is a design problem. Finding the controls described on forty existing instruction screens is a series of fairly independent investigations. Checking that forty game identifiers appear exactly once in a file is a job for a program.

There is a trap in describing all the work after planning as implementation. An agent examining a particular game may discover that it starts with a tap, switches to keyboard controls and accepts a second player with a controller. If the smaller model has to invent the rule that resolves this, the plan has left the difficult work to the model you chose for the easy part.

Give the implementer a way of returning an exception. Supply the example, identify the conflict and let the coordinating model decide whether the representation has to change. If most entries come back as exceptions, stop dividing the work. The problem is still being designed.

### Decide whether delegation will pay

Use illustrative times. A single agent takes 24 minutes to examine twelve independent games. Three agents could each examine four in eight minutes if they work at the same rate and can run at once. It takes three minutes to prepare the shared instructions and five to reconcile the answers. That makes sixteen minutes before any disputed case, a saving of eight minutes in elapsed time. The total time spent by the agents has increased.

Now suppose the coordinating agent spends ten more minutes resolving inconsistent interpretations of Touch. You would have got the first answer sooner by doing the work in sequence. More importantly, you have discovered a decision that should have been made once. Try one representative game together, agree the result and use that example in every assignment.

Cost, elapsed time and the use of your own attention can move in different directions. A cheaper model that needs three interventions while you are trying to concentrate on another project may be a poor bargain. A more expensive model that produces a sound result while you are away may be worthwhile even if it takes longer. Compare the cost of an accepted result, including retries and review.

### A brief for the coordinating model

```prompt
Keep responsibility for the plan, the interpretation of the controls and the final review. Use smaller subagents for independent investigations if that will help. Start with the agreed cases before dividing the catalogue.

Give each agent a distinct set of game identifiers. For each game return the control requirement, where it was observed and any uncertainty. Flag a conflict rather than guessing. Leave the shared catalogue unchanged during the investigation.

Reconcile the returned identifiers with the original list. Resolve conflicting interpretations once, apply the decisions consistently, then demonstrate the result in the browser. Report which games could not be tried.
```

There is a reason to give the coordinating agent the only edit of the shared list in this example. It is very easy to combine two sets of observations. It takes more care to combine three simultaneous changes to the order and structure of one file. When the work is on independent components, the balance can go the other way. Give each agent a separate working copy, agree the interface first and test the combination. Two components that pass their own checks can still disagree about what a missing value means.

### Deep dive (optional): how to choose between three arrangements

**One model throughout.** Start here for a small change or one in which every discovery alters the plan. There is no handover to prepare and the decisions remain in the same conversation. The cost is that a capable model may spend time on repetitive work a simpler tool could have done.

**A capable model with smaller agents.** Try this where the result of each assignment is short, can be checked independently and has a clear owner. Research across several separate areas of a project is a good first experiment. Be wary of a design exercise divided into one agent per file. Files are rarely the boundaries of design decisions.

**A smaller model with access to advice.** Try this for a well-established procedure with occasional hard cases. Specify when it should ask. An unknown combination of controls, disagreement between a game's instructions and its behaviour, or a change to the shared format are observable reasons. "Ask if uncertain" relies on the agent recognising the occasions on which its confidence is misplaced.

Run a modest comparison before making a standing policy. Give each arrangement the same saved starting point and the same acceptance examples. Include an exception that should be referred back. Compare missed cases, unnecessary interruptions, time to a checked result and cost. Keep the task and expected results for the next model change. A winner on catalogue work tells you little about which model should design the next game.

## 5. A project from first conversation to handover

**In plain terms.** Use the stages of the work to decide what to ask next. When the important uncertainty changes, change the way you work with the agent. **Who should read it:** anyone who wants to try the approach on a whole project.

### The first hour of the showcase

Begin with the complaint from [part 2](file/c03b8f42-9e12). A returning visitor remembers a picture and cannot find the game. Ask the AI to look up how the site orders the games, how pictures are cropped and which information is available about controls. Keep the discussion open until you know which visitor you mean. If the site serves a shared tablet, record the decision about history.

Ask for alternatives before showing the one you favour. Choose two that disagree about something important. A gallery and a search box assume different things about what the visitor remembers. Two galleries with different corner treatments tell you very little about that question. Use the same six records in each. Keep the pictures awkward and the titles real enough to recognise.

Now stop discussing. Open the two examples on the intended device. Find a remembered game, then find a new one you can play. If neither design helps with the second task, try adding the controls to the cards before commissioning a full filtering system. Record which result led you to the change.

### Once the direction is agreed

Set the goal and give the agent room to improve the result. Ask it to exercise the awkward journey all the way through a game and back to the list. Keep a fixed example of what should be visible after returning. Make a separate decision about what the site should do if a game has no record of its controls.

If the check fails repeatedly, look at what the last attempt established. A third repair is worthwhile if the second located the first wrong result. If each attempt simply puts more information on an already crowded card, try a different design on a copy. The question has changed from how to fix a fault to how much the visitor needs to see at once.

### Before handing it over

Ask for a demonstration of the journey that prompted the work. Have someone who does not know the design try it. Ask a colleague where to change the definition of a touch game. Have the agent record why the site avoids inferring controls from screen width, remove temporary comparison controls and run the checks again. Make the decision to publish separately.

The most useful question at the end is easily overlooked. Can a visitor now get back to a game whose name they have forgotten? A month spent adding excellent filters might leave that complaint entirely unanswered.

### Try it yourself

At the end of a piece of work, ask the AI to update the project instructions with what a future session will need. Review the change. When you next change topic, ask the new conversation to read the project and explain one important decision, where the relevant code lives and how it would verify a change. See what you have to explain again. That's a good candidate for the next edit.

### Where to go next

Pick one part of your working day that still feels laborious. It might be explaining the project, copying failures back into a conversation or checking a layout at six widths. Give the AI enough information and access to try that job once. Judge the result. Keep the change if it helps.

For a short reminder to use on the next job, see [the checklist](file/c03b8f42-9e1a). When several people depend on the result, the questions change again. [AI across the software lifecycle](file/d6e2a95b-3f14) follows the work through a team.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Persistent context | Store durable project decisions outside the current session. | What will the next person need to know? |
| Delegation | Assign a bounded task with an agreed result and verification method. | Can someone else do this bit and show it works? |
| Handover | Preserve the current decision, evidence, exception and next action. | What would the next person have to discover all over again? |
| Review queue | Track the delay between completion and acceptance. | How long is finished work waiting for somebody to look at it? |

## Misconceptions to correct

### "Long conversations always need a restart"

**True:** A fresh start can help when the topic changes.

**Misleading:** A useful thread can hold decisions you would have to reconstruct.

**What to say:** Is the history still useful for the task at hand?

### "Using several models means managing several chats"

**True:** You can choose to direct each session yourself.

**Misleading:** A coordinating model may be able to delegate parts of a single job.

**What to say:** Keep the overall decision in one place.

## Glossary

| Term | Meaning |
| --- | --- |
| Context | Information available to the model while it works. |
| Instruction file | A project document an AI tool can read for standing guidance. |
| Integration | Bringing separate contributions together and checking that the combined result works. |
| Handover | An account of what is settled, what has been tried and what remains open. |
| Exception | A case the agreed rule does not resolve and somebody needs to examine separately. |
| Coordination cost | The work of dividing a task, keeping decisions consistent and combining the results. |

## Core explanations

The decisions that come up repeatedly when directing the work. The last column takes you to the worked example in each part.

| Idea | Say it like this | Part |
| --- | --- | --- |
| Cost of trying an idea | Build enough to decide whether the rest is worth building. | 1 |
| Opportunity cost | If it took half as long, what else would be worth attempting? | 1 |
| Finishing | Give the agent the jobs that stand between the interesting bit and somebody else using it. | 1 |
| Ambiguity | Find two reasonable readings of the request that would produce different results. | 2 |
| Disagreement | Ask what would change the recommendation, then look for that evidence. | 2 |
| Questions about a decision | An explanation, a diagnosis and a request to undo the work are three different jobs. | 2 |
| Independent proposals | Share the problem and the constraints. Save the preferred answer for the comparison. | 3 |
| Planning | Review the choices that would be expensive to change later. | 3 |
| Goal setting | Say what somebody will be able to do and how the agent can tell when it works. | 3 |
| Hill climbing | Try a change, measure its effect and keep looking for a better result. Check occasionally that the measure still matters. | 3 |
| Research | Ask what changed in the proposal as a result of looking something up. | 4 |
| Expert judgement | A person who can describe what feels wrong may supply the most important part of the solution. | 4 |
| Feedback | Give the agent access to the thing it needs to see to correct its next attempt. | 5 |
| Independent checks | Work out the expected answer separately from the code being checked. | 5 |
| Diagnosis | Find the first wrong result on the way to the thing that went wrong on screen. | 6 |
| Starting again | Keep the cases the new version must handle, even if you throw away all the code. | 6 |
| Appropriate quality | Find out who bears the cost of a mistake before deciding how much checking to do. | 7 |
| Understandability | Ask a colleague where a rule lives and how to change it safely. | 7 |
| Autonomy | Give the agent room to act where you can see and undo the result. | 8 |
| Second opinions | Ask the next reviewer to find a case the first one missed. | 8 |
| Project knowledge | Save the decision and the reason where the next task will pick them up. | 9 |
| Parallel working | Count what gets finished and how long it waits for attention. | 9 |
| Delegation | Split the job where the pieces can be checked separately. Give someone the job of checking them together. | 9 |

## Misconceptions quick reference

Each claim below has a longer answer in the part shown, including the circumstances in which the advice behind it makes sense.

| Claim | Short response | Part |
| --- | --- | --- |
| "A discarded prototype is wasted work" | The prototype answered the question. That was its job. | 1 |
| "Faster development leaves room for more features" | Use some of the time saved to finish the features already started. | 1 |
| "A good brief answers every question" | Which answers would change the design? | 2 |
| "A more detailed request would have prevented the misunderstanding" | Give the example that made someone ask for the feature. | 2 |
| "Changing its mind shows the AI listened" | What did you learn that changed your recommendation? | 2 |
| "The plan should specify every step" | Which decisions does this plan settle? | 3 |
| "A longer plan gives more control" | Which part of this plan would be expensive to reverse? | 3 |
| "Keep going until it works is a complete goal" | Agree what to check and when to stop for advice. | 3 |
| "An ambitious brief guarantees an ambitious result" | Show what makes a good example work. | 4 |
| "Several sources recommend it, so the question is settled" | How many separate observations are there, and what did they measure? | 4 |
| "Only someone who could build it can judge it" | Describe what happens when you try it. | 4 |
| "The AI has seen the page, so it's tested it" | What happened when you used it? | 5 |
| "A second AI is the best way to check the first" | Have it write the check and run it. | 5 |
| "All the accessibility checks passed, so everyone can use it" | Which journeys have people tried? | 5 |
| "Starting again wastes all the work so far" | Which parts are worth keeping for another attempt? | 6 |
| "It passed on the second attempt, so it is fixed" | What changed between attempts, and can the first conditions be repeated? | 6 |
| "Fewer lines means a simpler solution" | Show what each version does with the same awkward example. | 6 |
| "It's only going to run once" | What can it change? How easily could you undo the change? | 7 |
| "If nobody has read it all, nobody can own it" | Show where the rule lives and how to check it. | 7 |
| "A better prompt would have prevented this" | Could the agent detect the failure itself? | 8 |
| "A second opinion makes the answer independent" | Give the reviewer a way to find evidence against the proposal. | 8 |
| "Giving it autonomy means letting it do everything" | Prepare the change and wait for approval before releasing it. | 8 |
| "Long conversations always need a restart" | Is the history still useful for the task at hand? | 9 |
| "Using several models means managing several chats" | Keep the overall decision in one place. | 9 |
