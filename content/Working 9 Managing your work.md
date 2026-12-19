# Part 9: Managing your work

2026-12-19 · Chris Neale

## About this part

This is the last of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 8 minutes, excluding the exercise.

There are two ways to have several pieces of work in progress. One person can direct several unrelated projects, each with its own conversation. Within a single project, one agent can divide the work between several others. The two arrangements put the burden of coordination in different places.

Take a developer working on a game, a site to showcase the games and a report for a team. While the site is running its browser checks the developer can try the latest version of the game. When the checks finish there is a natural opportunity to switch, provided the result makes it easy to pick up the work again.

## 1. Keep the conversation while it's useful

**In plain terms.** Let the subject determine when you start a fresh conversation. Preserve the decisions a future session will need. **Who should read it:** anyone who keeps having to explain the same project.

### When to start a new conversation

A change of subject is a useful point at which to start a fresh conversation. While the subject stays the same, a long discussion may be valuable precisely because it contains the reasons for decisions, including the alternatives already tried and rejected. Keep the discussion going while that history helps.

Ask the AI to maintain an `AGENTS.md` or `CLAUDE.md` file so that a fresh conversation can pick up the project without a lengthy explanation. [Practical AI part 3](file/f3a91c20-6d4e) covers the files and how to use them with different tools.

A long investigation is one reason to make an exception. In [Dex Horthy's July 2026 discussion of context with Gergely Orosz](https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy), one session records what it learnt about the code and later sessions use written findings and design decisions to plan the work. The person directing it reviews the architecture while it is still cheap to change.

To try that approach, ask for a short handover with the relevant files, the behaviour observed, the unresolved questions and the evidence for each conclusion. Give it to a fresh session and ask which assumptions need checking before implementation.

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

## 2. Spend your attention on one decision at a time

**In plain terms.** Several projects can make progress while you concentrate on one. Make it easy to recover your place when you switch. **Who should read it:** anyone who opens a finished task and has to reread the whole discussion.

Try asking each conversation to finish a piece of work with a demonstration, the checks it actually ran, anything it couldn't establish and the next decision it needs from you.

For the catalogue, "Open the narrow preview and try finding a touch game. The list matches the source data. Three entries have no controls recorded. Should the site display them as unknown?" gives you a useful place to resume.

If two projects finish together, one result can wait. When work regularly arrives for review faster than you can clear it, try running one fewer project. The useful limit is set by how much attention each decision needs.

## 3. Give the planning model room to delegate

**In plain terms.** Keep the overall goal and the trade-offs in one place. Let the model divide up work where the pieces can be specified and checked independently. **Who should read it:** anyone choosing models for planning and implementation.

One way to divide the work is to use a large reasoning model for planning and let it delegate well-defined implementation tasks to smaller models where the tools permit it. The planning model keeps the context of the original discussion and decides whether there is anything worth delegating. You can stay in the same conversation throughout.

For example, once the team has agreed how to describe controls, one agent could check the catalogue entries against the individual games. Another could add examples to the tests for the filter. Give them the same definition of "unknown". Ask the coordinating model to resolve discrepancies, integrate the changes and run the whole journey.

If both agents need to change the same file or keep asking each other what the rules mean, there may be little benefit in splitting the job. It's quite reasonable for the planning model to do the work itself.

[Anthropic's November 2026 description of Claude Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) illustrates two arrangements. A larger model can direct smaller ones, or a smaller model can consult a larger one when it gets stuck. Choose according to where the difficult decision lies. If the work needs dividing up, start with the model that can plan it. If the procedure is already clear, identify the exceptions that need a second opinion.

### Try it yourself

At the end of a piece of work, ask the AI to update the project instructions with what a future session will need. Review the change. When you next change topic, ask the new conversation to read the project and explain one important decision, where the relevant code lives and how it would verify a change. See what you have to explain again. That's a good candidate for the next edit.

### Where to go next

Pick one part of your working day that still feels laborious. It might be explaining the project, copying failures back into a conversation or checking a layout at six widths. Give the AI enough information and access to try that job once. Judge the result. Keep the change if it helps.

When several people depend on the result, the questions change again. [AI across the software lifecycle](file/d6e2a95b-3f14) follows the work through a team.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Persistent context | Store durable project decisions outside the current session. | What will the next person need to know? |
| Delegation | Assign a bounded task with an agreed result and verification method. | Can someone else do this bit and show it works? |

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
