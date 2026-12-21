# Lesson 6: Getting to good

2026-12-19 · Chris Neale

## About this lesson

This is the sixth of ten lessons in the Working with AI module. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 20 minutes, excluding the exercises.

[Lesson 5](file/c03b8f42-9e15) described a way to give the AI feedback on each attempt. There is a decision to make before asking for another attempt. Is the fault in the implementation, in the approach, or in the understanding of the problem?

The distinction matters because each request to mend a detail leaves most of the existing work in place. That is usually economical. It can also preserve the very decision that makes the next change difficult.

### What lesson 6 gives you

There is an economic reason to keep an existing implementation. It contains the answers to a great many questions, some of which nobody remembers asking. There is an equally good reason to throw one away. It may embody an assumption that has turned out to be false, and every subsequent change has to make allowance for it. Lesson 6 gives you ways to tell the two situations apart.

## 1. Give the first attempt a job

**In plain terms.** Use the first version to discover something you couldn't express in the original conversation. Describe what happened before prescribing a repair. **Who should read it:** anyone looking at a result they dislike without quite knowing why.

### Describe the difficulty

A first version of an interface gives you something concrete to criticise. It also supplies the vocabulary for the criticism. Once a panel exists it is natural to discuss its height, its position and how to dismiss it. It takes a little more effort to ask what the panel is doing there.

Take a games catalogue with descriptions that slide up over the pictures. The first reaction might be "Make the panel shorter." Ask yourself what prompted it. Perhaps the panel covered the part of the picture that told you what sort of game it was. On a phone you might have to tap to reveal it, then tap again to play.

Give the AI the observation. "Players need to compare the games. Reading the description hides the picture that helps them choose. Show how to keep both available." That leaves the height of the panel open. It also leaves open whether there is a panel at all.

### Three useful kinds of criticism

**A failure against an agreed example.** "Select Touch, open River, use Back. The list now contains all the games. It should still contain just River and Harbour." The expectation is settled. Give the agent the steps, have it reproduce the failure and let it find the cause. If it cannot reproduce it, the next information it needs is a difference between your two environments.

**A requirement discovered by using the result.** "After opening several games and returning to the list, it is difficult to remember which ones have been tried." The site may be doing exactly what was asked. There are several possible remedies, some of which involve retaining information about visits. Reopen that choice before calling this a bug.

**A preference.** "The row of titles looked better when the pictures were different sizes." A side-by-side comparison with the same pictures can settle it for the person responsible for the design. There is little to be gained from asking the AI to justify the preference as a universal principle of design.

Mix the three in a single instruction and you can get an unnecessarily large change. The agent rewrites the way the list stores state to deal with a preference about how a visited item looks. Or it asks for a design decision before fixing a straightforward failure. Give the agent permission to fix the first, discuss the second and show an alternative for the third.

### What to put in a report

A useful report starts a little earlier than the moment at which the fault became visible. "The filter is wrong" is difficult to act on. A picture of the wrong list helps. A short sequence from a known starting point is better. Include a case that works if you have one. The difference between the two cases gives the investigator a place to start.

```brief
Start in a new browser session on the full list. Select Touch, then open River. Return using the browser's Back button. The filter still says Touch but Tower, a keyboard game, is visible.

Clearing and reselecting the filter repairs the display. Restore the correct list on Back without losing that working case. Use a local copy, investigate the cause and keep a test that exposes the original fault. Bring back evidence of the repair or the decision that prevents it.
```

The last observation rules out some tempting solutions. A catalogue that always described Tower as a touch game would probably remain wrong when the filter was applied again. The fact that a second selection fixes the list suggests that the same data is being interpreted differently on the return journey. That is a lead, quite a long way short of a diagnosis.

## 2. Find the first wrong result

**In plain terms.** A fault often becomes visible several steps after the mistake that caused it. Give the AI a way to see the intermediate results so that it can correct the right step. **Who should read it:** anyone who has watched an assistant fix the same problem several times.

### Who runs the investigation?

The following example shows the work an agent can do between receiving the report and returning a repair. The intermediate checks give you a way to assess its investigation if it gets stuck. An agent with a browser, a local copy and permission to repair the display can carry out the investigation in one run.

A useful interruption would be a discovery that the site deliberately resets the list to promote new games. Restoring the filter would then change an existing product decision. Until there is evidence of a conflict like that, leave the diagnosis, the choice of repair and the repeated checks with the agent.

### A worked investigation

Imagine that three things have to agree. The address records which filter is selected so that someone can share a link. A button shows the current choice. A list of cards contains the matching games. It is possible for each of those to be correct on a first visit and for them to disagree on a second one.

Ask for a small record of what happens. These are illustrative results for the five games in [lesson 3](file/c03b8f42-9e13).

| Point in the journey | Address | Selected button | Games visible |
| --- | --- | --- | --- |
| First visit | No filter | All | Five |
| Select Touch | Touch | Touch | River, Harbour |
| Return from River | Touch | Touch | Five |
| Open the same filtered address in a fresh tab | Touch | Touch | River, Harbour |
| Select All and then Touch again | Touch | Touch | River, Harbour |

Now ask which explanation would account for the difference between the third and fourth rows. It cannot simply be that the filtered address is wrong. Loading it afresh works. Perhaps a saved page is being restored. Perhaps a later operation is redrawing the list with all five games. Perhaps the code that interprets a change of address is different from the code that interprets the first address.

There is no need to choose among those explanations by voting. Have the agent record, for each draw of the list, the filter it was given and which operation requested the draw. If it was given Touch and drew five titles, inspect the filtering. If it was given All, go back to the caller. If two draws occur, find out what the second one was trying to accomplish.

### What a discriminating check looks like

Suppose the agent proposes adding a delay before drawing the cards. Ask for a prediction. If the explanation is that the list arrives too late, what should happen when it arrives immediately? What happens if you deliberately hold it back for two seconds? Reproduce the difference with a local test. A delay that happens to work on one machine says very little about the next machine.

In the example, imagine the record shows two draws. The first uses Touch. A request for updated game information completes and the second draws all five. The repair is now much clearer. When fresh information arrives, display it using the current choice. A second case matters. What if the player selects All while the update is in flight? A repair that remembered Touch at the beginning will be wrong again. Test a change of mind during the wait.

The lesson travels. If the total on a report is right until the exchange rates arrive, inspect the recalculation triggered by the rates. If a document has the correct headings until the export stage, compare what went into the exporter with what came out. Asking an AI to keep changing the last thing a person sees may never take it to the first wrong result.

### When the fault will not happen twice

Ask for evidence while the failure is still on screen. Keep the exact input, the relevant version, what happened immediately beforehand and any error the application reported. Use examples that can be shared with the tool. Remove personal information from a report before passing it on.

If the agent cannot reproduce it, give it a different job. Ask what observation on the next occurrence would distinguish the two leading explanations. A small, temporary record of the count of items before and after an update may be enough. Agree when it will be removed. Avoid collecting the contents of every record just in case something interesting turns up.

### Deep dive (optional): using a known good version

Sometimes the most useful piece of information is that the job worked last Tuesday. First establish that last Tuesday's version works with today's example in the same environment. If it fails too, the data, dependencies or the environment may have changed. Searching through application changes alone will be a long job.

If one version passes and the other fails consistently, try the version halfway between. A pass moves the earlier end of the search forward. A failure moves the later end back. With 64 successive changes and a single transition from working to broken, six such choices can isolate the transition. A version control tool can do the bookkeeping. The valuable contribution from the agent is often to turn your description into a reliable pass or fail.

This method assumes a meaningful order and a repeatable result. A fault that disappeared and reappeared can lead you to one transition without explaining the others. A failure that happens on one run in ten makes a single pass weak evidence. An intermediate version that cannot be built tells you nothing about the behaviour. Ask the agent to report skipped versions and any remaining uncertainty. Use an isolated copy so that the investigation leaves current work alone.
### Review an AI session

```assignment
Replay the first wrong turn

I asked for a weekly update. My assistant wrote “The new search is live” because the ticket was closed. I asked for a shorter version. It kept the claim. The deployment log later showed the release was still waiting for approval.

Separate what I asked, what the assistant claimed and what the log establishes. Find the earliest useful intervention. Ask me to write a better reply, then help me choose one habit to test next week.
```

A shorter sentence would still have been wrong. Try asking for the release record before the first draft. Next week, count how many claims of a live change you can trace to a completed deployment. Record whether you had to correct any after review.

[Anthropic’s guide to evaluating agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) distinguishes the record of a run from its outcome. Use the same distinction here. The ticket and conversation explain the claim. The deployment record tells you whether it was true.

## 3. Notice what each repair costs

**In plain terms.** Look at the whole result occasionally. A series of sensible small changes can make the next change needlessly difficult. **Who should read it:** anyone asking for another exception to a rule.

Imagine the shorter panel now clips a long description. The AI adds a More button. The expanded version hides Play, so Play moves above it. That covers the title on small screens. Now there's a separate rule for small screens.

Every change has met the latest request. Taken together, they give you three controls to explain and several combinations to test. Compare that with a picture followed by a title, two lines of text and a link. Perhaps the original effect was worth the extra work. Make the choice with both versions in front of you.

### The cost of the next change

Look again at the card with the expanding panel. Ask the agent how it would add a second line giving the number of players. If the answer is to add the field to the card and let the text flow, the current solution may be quite serviceable. If it has to adjust the height in three places, change the rule for showing More and recalculate where the title will fit, you have found a cost that the screenshot concealed.

This is a better question than "Is the code too complicated?" The latter invites an opinion about complexity. A realistic change gives you a list of things that have to move together. Have the agent sketch the same change against the proposed replacement. Include the existing requirements in both estimates.

### Repair, tidy or replace

A repair changes behaviour where it is wrong. A refactoring changes the organisation of the code while preserving behaviour. A replacement starts with a different implementation. Keeping those activities distinct makes failures much easier to understand.

Suppose three routes draw a card differently. One has a fault. If the routes are meant to stay different, repair the faulty one. If they are meant to agree, get an example of each on screen, repair the error and use the three examples to check the move to a shared implementation. If the entire premise of the card has gone away because the product now needs a sortable table, sharing card code may be work you will discard tomorrow.

The order can be reversed. Sometimes the existing code is so tangled that making the change safely means first separating two jobs. Give the agent an example of behaviour to preserve, have it separate the jobs, check the example and only then ask for the behaviour change. Keep the two results separately reviewable. A single large change which claims to preserve everything except the thing being fixed makes it difficult to find out which claim failed.

### What to do when the AI proposes another exception

Ask for the rule the exception protects. "On phones put Play above the panel" might really mean "the action must remain reachable when the description expands". The latter can be checked on a large screen with very large text too. Sometimes expressing the reason in general terms reveals that the exception belongs elsewhere.

Conversely, a real exception deserves to be visible. A game with simultaneous controls may genuinely need different instructions. Forcing it through a general system that assumes every game has one player can make the design harder to understand. A named exception with a reason and a test is often easier to maintain than a complicated rule invented solely to conceal it.

### When to start again

Ask "Given what is known about the problem now, how would you approach it from scratch?" Ask for the answer before authorising a rewrite. If the proposed solution is close to the existing one, a local repair may still be the cheapest option.

| Move | When to try it | What to retain |
| --- | --- | --- |
| Repair | The cause is local and understood | A check that exposes the fault |
| Reconsider | Different symptoms keep leading to the same decision | The evidence against the assumption |
| Rewind | The previous version was better in a way you can demonstrate | A saved copy of both versions |
| Replace | The central assumption no longer holds | The brief, examples and checks that still apply |
| Compare | Two plausible designs are cheap to try | The same data and task for both |

### Compare two interpretations of the same brief

Simon Willison [repeated the game experiment from lesson 1 with Codex and GPT-5.6 Sol Ultra](https://simonwillison.net/2026/Aug/7/moonlight-mayhem/) in August 2026. This time the player had to rescue the other members of the gang and use them to reach the prize. Willison preferred that interpretation despite an obvious drawing fault. A single comparison says little about which model will usually do better. It shows how much the two solutions can differ before either has had a round of feedback.

If you want an independent alternative, give a fresh conversation the original brief and the examples it must handle. Leave out the current implementation. Compare both attempts against the most important requirement before spending time polishing either.

## 4. Start again without losing the work that matters

**In plain terms.** You can discard a design, an implementation or a conversation separately. Choose which of the three is getting in the way. **Who should read it:** anyone considering asking the AI for a fresh start.

### Three different fresh starts

| Keep | Change | Why |
| --- | --- | --- |
| Working code and the failing example | The conversation | The investigation keeps returning to an explanation already ruled out |
| The agreed behaviour, examples and constraints | The implementation | The original structure makes every small change expensive |
| The underlying need and the evidence from use | The design | The proposed feature works perfectly and people still struggle |

A new conversation that receives a detailed account of why the old approach was supposed to work may repeat its assumptions. Give it the facts first. In the filter example that means the five observations and the case that works in a fresh tab. Ask for possible explanations and a way to tell them apart. Then supply the earlier attempts so it can avoid repeating them. This is a deliberate trade between independence and the cost of rediscovering information.

### A replacement brief

```brief
Keep the current version available for comparison. In a separate local copy, build the simplest way to compare a game's picture, title and description while keeping Play reachable. Preserve keyboard operation, links to individual games and the ability to return to a filtered list.

You may discard the expanding panel. Use the same six records and window sizes for both versions. Report any behaviour the new version leaves out, including anything the brief failed to mention. Do not replace the original.
```

The original may still win. In particular, find out what happens to the person who has already learnt how to use it. A new design that saves a few seconds for a first visit and forces every regular visitor to learn a new route has a transition cost. Include that in the decision. [Lesson 7](file/c03b8f42-9e17) looks at the larger obligation that comes with software people depend on.

## 5. Decide whether the next attempt is worthwhile

**In plain terms.** Name the improvement you want from another pass. Stop when the remaining changes no longer help the person doing the task. **Who should read it:** anyone who keeps asking for one more round of polish.

### Look at what the last three attempts bought

Keep a few lines of notes on a job that has started to drift. Give each attempt an intended improvement and an observation. For example, the first removed an obstruction to the Play button. The second made it possible to read the description with enlarged text. The third changed the timing of an animation twice and ended up close to the original. The three changes may have taken the agent about the same time. The decisions now need different amounts of your attention.

A useful stopping question is "Whose next action will be different if this change succeeds?" If you can name the player and the action, try the change. If the reason is visual pleasure, look at the two versions together and choose. Some of the work of making something delightful is a matter of taste. Inventing a measurement after you have chosen the version you prefer adds very little.

When there is a fixed delivery date, give the AI the outstanding work in order of consequence. Ask it to leave a working version after each item. That gives you the option to stop. A plan that takes the whole site apart for a tidy-up before repairing the one thing that prevents somebody using it has spent that option.

### A useful final request

"List the changes since the last version that could have been released. For each, give the original problem and the evidence that it improved. Identify anything that exists solely to support an approach that has since been removed."

This often finds leftovers. A temporary switch for comparing designs can remain after one design has gone. Two sets of styles may still be competing to draw a panel nobody uses. Ask for a separate tidy-up, run the behaviour checks again and stop. There is an obvious irony in letting the final tidy-up start another round of design.

### Try it yourself

Choose a feature that has accumulated a succession of fixes. Agree which behaviours matter and let the agent produce a simpler alternative on a separate copy. Give it responsibility for comparing both versions and identifying any losses. Keep the original available until you decide.

Try both with the awkwardest example you have. For the catalogue, enlarge the text, use the longest title and try to open the right game. Pick a winner, or keep the original if the alternative buys you nothing. Record the reason while you can still see it.

### Deep dive (optional): give the new approach a fair trial

The old design has had the benefit of every bug report. The fresh one may look cleaner because it quietly left out keyboard navigation, a loading state or the ability to link to a particular game. Compare them against the same list of behaviours before comparing the amount of code.

That list is one of the most valuable things to keep from the first attempt. It lets you discard the mechanism without having to rediscover the requirements.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Incremental repair | Modify the current implementation to address a specific defect. | Mend the part that's broken. |
| Behavioural comparison | Run the same scenarios against two alternatives. | Can the player still do everything the game requires? |
| Reproduction | Identify inputs and state that reliably expose a failure. | Can somebody else make it go wrong in the same way? |
| Refactoring | Change internal structure while preserving the agreed external behaviour. | Make the next change easier and leave the experience alone. |

## Misconceptions to correct

### "Starting again wastes all the work so far"

**True:** You might discard some useful implementation work.

**Misleading:** You get to keep the understanding and the examples you acquired.

**What to say:** Which parts are worth keeping for another attempt?

### "It passed on the second attempt, so it is fixed"

**True:** A passing attempt shows that success is possible under those conditions.

**Misleading:** The original fault may depend on the order in which two events happen.

**What to say:** What changed between attempts, and can the first conditions be repeated?

### "Fewer lines means a simpler solution"

**True:** Removing redundant code can help.

**Misleading:** A shorter version may have dropped an important case.

**What to say:** Show what each version does with the same awkward example.

## Glossary

| Term | Meaning |
| --- | --- |
| Incremental change | A small alteration to an existing result. |
| Local optimum | A point where small changes stop helping but a different approach might still improve the result. |
| Refactoring | Reorganising an implementation while keeping its observable behaviour the same. |
| Reproduction | A set of conditions and actions that brings out a particular fault. |
| Intermittent failure | A fault that appears on some attempts and is absent on others. |
| State | The information a system has retained that affects what it does next. |
| Transition cost | The effort of moving existing users, data and processes to a new arrangement. |
