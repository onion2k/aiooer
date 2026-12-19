# Part 9: Managing your work

2026-12-19 · Chris Neale

## About this part

I often have two or three projects on the go. They're usually unrelated. I switch between them as the AI finishes a piece of work. Within any one project I generally have one conversation active at a time.

That arrangement suits me. It gives me something useful to do while I'm waiting and usually leaves me in little doubt about where we made a particular decision.

## 1. Keep the conversation while it's useful

**In plain terms.** Let the subject determine when you start a fresh conversation. Preserve the decisions a future session will need. **Who should read it:** Anyone who keeps having to explain the same project.

### From my own experience

I tend to have quite long conversations. I haven't noticed a decline in the quality of the work that would make me routinely start again. I usually change conversations when the topic changes.

I also ask the AI to maintain an `AGENTS.md` or `CLAUDE.md` file in the project. That way I can start a new conversation without having to explain everything again. [Practical AI part 3](file/f3a91c20-6d4e) covers the files and how to use them with different tools.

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

### A habit worth reconsidering

"Write down everything we discussed" makes for an easy handover today and a great deal of reading six months from now. Ask the AI to propose a small edit instead. Have it flag anything the new decision contradicts, show you what it would remove and explain what a future session would do differently after reading the change.

## 2. Spend your attention on one decision at a time

**In plain terms.** Several projects can make progress while you concentrate on one. Make it easy to recover your place when you switch. **Who should read it:** Anyone who opens a finished task and has to reread the whole discussion.

Try asking each conversation to finish a piece of work with a demonstration, the checks it actually ran, anything it couldn't establish and the next decision it needs from you.

For the catalogue, "Open the narrow preview and try finding a touch game. The list matches the source data. Three entries have no controls recorded. Should we display them as unknown?" gives you a useful place to resume.

If two projects finish together, you needn't interrupt what you're doing twice. Let a result wait. If you keep finding that the review queue grows faster than you can clear it, try running one fewer project. The number I happen to run is a description of my working day. It's a poor target for yours.

## 3. Give the planning model room to delegate

**In plain terms.** Keep the overall goal and the trade-offs in one place. Let the model divide up work where the pieces can be specified and checked independently. **Who should read it:** Anyone choosing models for planning and implementation.

I deliberately choose a large flagship reasoning model for planning. I rarely switch models in the middle of something. Where the tools allow it, I give the planning model permission to use smaller models as subagents for implementation. That leaves it to decide whether there's anything worth delegating.

For example, once we've agreed how controls should be described, one agent could check the catalogue entries against the individual games. Another could add examples to the tests for the filter. Give them the same definition of "unknown". Ask the coordinating model to resolve discrepancies, integrate the changes and run the whole journey.

If both agents need to change the same file or keep asking each other what the rules mean, there may be little benefit in splitting the job. It's quite reasonable for the planning model to do the work itself.

### Try it yourself

At the end of a piece of work, ask the AI to update the project instructions with what a future session will need. Review the change. When you next change topic, ask the new conversation to read the project and explain one important decision, where the relevant code lives and how it would verify a change. See what you have to explain again. That's a good candidate for the next edit.

### Where to go next

Pick one part of your working day that still feels laborious. It might be explaining the project, copying failures back into a conversation or checking a layout at six widths. Give the AI enough information and access to try that job once. Judge the result. Keep the change if it helps.

When several people depend on the result, the questions change again. [AI across the software lifecycle](file/d6e2a95b-3f14) follows the work through a team.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Persistent context | Store durable project decisions outside the current session. | What will we wish we'd written down? |
| Delegation | Assign a bounded task with an agreed result and verification method. | Can someone else do this bit and show it works? |

## Misconceptions to correct

### ""Long conversations always need a restart""

**True:** A fresh start can help when the topic changes.

**Misleading:** A useful thread can hold decisions you would have to reconstruct.

**What to say:** Is this conversation still helping us do the work?

### ""Using several models means managing several chats""

**True:** You can choose to direct each session yourself.

**Misleading:** A coordinating model may be able to delegate parts of a single job.

**What to say:** Keep the overall decision in one place.

## Glossary

| Term | Meaning |
| --- | --- |
| Context | Information available to the model while it works. |
| Instruction file | A project document an AI tool can read for standing guidance. |
| Integration | Bringing separate contributions together and checking that the combined result works. |
