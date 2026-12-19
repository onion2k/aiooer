# Part 6: Getting to good

2026-12-19 · Chris Neale

## About this part

This is the sixth of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 6 minutes, excluding the exercise.

[Part 5](file/c03b8f42-9e15) described a way to give the AI feedback on each attempt. There is a decision to make before asking for another attempt. Is the fault in the implementation, in the approach, or in the understanding of the problem?

The distinction matters because each request to mend a detail leaves most of the existing work in place. That is usually economical. It can also preserve the very decision that makes the next change difficult.

## 1. Give the first attempt a job

**In plain terms.** Use the first version to discover something you couldn't express in the original conversation. Describe what happened before prescribing a repair. **Who should read it:** anyone looking at a result they dislike without quite knowing why.

### Describe the difficulty

A first version of an interface gives you something concrete to criticise. It also supplies the vocabulary for the criticism. Once a panel exists it is natural to discuss its height, its position and how to dismiss it. It takes a little more effort to ask what the panel is doing there.

Take a games catalogue with descriptions that slide up over the pictures. The first reaction might be "Make the panel shorter." Ask yourself what prompted it. Perhaps the panel covered the part of the picture that told you what sort of game it was. On a phone you might have to tap to reveal it, then tap again to play.

Give the AI the observation. "Players need to compare the games. Reading the description hides the picture that helps them choose. Show how to keep both available." That leaves the height of the panel open. It also leaves open whether there is a panel at all.

## 2. Notice what each repair costs

**In plain terms.** Look at the whole result occasionally. A series of sensible small changes can make the next change needlessly difficult. **Who should read it:** anyone asking for another exception to a rule.

Imagine the shorter panel now clips a long description. The AI adds a More button. The expanded version hides Play, so Play moves above it. That covers the title on small screens. Now there's a separate rule for small screens.

Every change has met the latest request. Taken together, they give you three controls to explain and several combinations to test. Compare that with a picture followed by a title, two lines of text and a link. Perhaps the original effect was worth the extra work. Make the choice with both versions in front of you.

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

Simon Willison [repeated the game experiment from part 1 with Codex and GPT-5.6 Sol Ultra](https://simonwillison.net/2026/Aug/7/moonlight-mayhem/) in August 2026. This time the player had to rescue the other members of the gang and use them to reach the prize. Willison preferred that interpretation despite an obvious drawing fault. A single comparison says little about which model will usually do better. It shows how much the two solutions can differ before either has had a round of feedback.

If you want an independent alternative, give a fresh conversation the original brief and the examples it must handle. Leave out the current implementation. Compare both attempts against the most important requirement before spending time polishing either.

## 3. Decide whether the next attempt is worthwhile

**In plain terms.** Name the improvement you want from another pass. Stop when the remaining changes no longer help the person doing the task. **Who should read it:** anyone who keeps asking for one more round of polish.

### Try it yourself

On a copy of a project, pick a feature you've amended several times. Ask the AI to list the behaviours each amendment protects. Mark which ones you still need. Save the current version and ask for a simpler alternative in a separate copy.

Try both with the awkwardest example you have. For the catalogue, enlarge the text, use the longest title and try to open the right game. Pick a winner, or keep the original if the alternative buys you nothing. Record the reason while you can still see it.

### Deep dive (optional): give the new approach a fair trial

The old design has had the benefit of every bug report. The fresh one may look cleaner because it quietly left out keyboard navigation, a loading state or the ability to link to a particular game. Compare them against the same list of behaviours before comparing the amount of code.

That list is one of the most valuable things to keep from the first attempt. It lets you discard the mechanism without having to rediscover the requirements.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Incremental repair | Modify the current implementation to address a specific defect. | Mend the part that's broken. |
| Behavioural comparison | Run the same scenarios against two alternatives. | Can the player still do everything the game requires? |

## Misconceptions to correct

### "Starting again wastes all the work so far"

**True:** You might discard some useful implementation work.

**Misleading:** You get to keep the understanding and the examples you acquired.

**What to say:** Which parts are worth keeping for another attempt?

### "Fewer lines means a simpler solution"

**True:** Removing redundant code can help.

**Misleading:** A shorter version may have dropped an important case.

**What to say:** Show what each version does with the same awkward example.

## Glossary

| Term | Meaning |
| --- | --- |
| Incremental change | A small alteration to an existing result. |
| Local optimum | A point where small changes stop helping but a different approach might still improve the result. |
