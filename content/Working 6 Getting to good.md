# Part 6: Getting to good

2026-12-19 · Chris Neale

## About this part

My instinct when something goes wrong is to fix it and carry on. If the fix leaves another little problem, I fix that too. It's how I worked when I was a developer. I know there are other ways to approach it. Old habits are hard to break.

There's a small decision hidden in every request to mend something. You're accepting most of what you've already got. That's often sensible. Occasionally the bit you're accepting is the very thing that's making the problem difficult to solve. This part looks at how to spot that happening while a change of direction is still cheap.

## 1. Give the first attempt a job

**In plain terms.** Use the first version to discover something you couldn't express in the original conversation. Describe what happened before prescribing a repair. **Who should read it:** Anyone looking at a result they dislike without quite knowing why.

### From my own experience

I often need to see the result before I can explain what I want. Even a fairly poor first attempt gives me something to work with. The danger is that the shape of the attempt starts to dictate the shape of all the feedback I give.

Take a games catalogue with descriptions that slide up over the pictures. The first reaction might be "Make the panel shorter." Ask yourself what prompted it. Perhaps the panel covered the part of the picture that told you what sort of game it was. On a phone you might have to tap to reveal it, then tap again to play.

Try giving the AI the observation instead. "I want to compare the games. The moment I read about one, I lose the picture. Show me a way to keep both available." That leaves the height of the panel open. It also leaves open whether there's a panel at all.

## 2. Notice what each repair costs

**In plain terms.** Look at the whole result occasionally. A series of sensible small changes can make the next change needlessly difficult. **Who should read it:** Anyone asking for another exception to a rule.

Imagine the shorter panel now clips a long description. The AI adds a More button. The expanded version hides Play, so Play moves above it. That covers the title on small screens. Now there's a separate rule for small screens.

Every change has met the latest request. Taken together, they give you three controls to explain and several combinations to test. Compare that with a picture followed by a title, two lines of text and a link. Perhaps the original effect was worth the extra work. Make the choice with both versions in front of you.

### A habit worth reconsidering

Ask "Knowing what we now know, how would you build this if we were starting today?" Ask for the answer before giving permission to change anything. You might discover that the AI would keep almost everything. That's useful too.

| Move | When to try it | What to retain |
| --- | --- | --- |
| Repair | The cause is local and understood | A check that exposes the fault |
| Reconsider | Different symptoms keep leading to the same decision | The evidence against the assumption |
| Rewind | The previous version was better in a way you can demonstrate | A saved copy of both versions |
| Replace | The central assumption no longer holds | The brief, examples and checks that still apply |
| Compare | Two plausible designs are cheap to try | The same data and task for both |

## 3. Decide whether the next attempt is worthwhile

**In plain terms.** Name the improvement you want from another pass. Stop when the remaining changes no longer help the person doing the task. **Who should read it:** Anyone who keeps asking for one more round of polish.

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
| Behavioural comparison | Run the same scenarios against two alternatives. | Can I still do everything I need to do? |

## Misconceptions to correct

### ""Starting again wastes everything we've done""

**True:** You might discard some useful implementation work.

**Misleading:** You get to keep the understanding and the examples you acquired.

**What to say:** What would we take into another attempt?

### ""Fewer lines means a simpler solution""

**True:** Removing redundant code can help.

**Misleading:** A shorter version may have dropped an important case.

**What to say:** Show me what each version does with the same awkward example.

## Glossary

| Term | Meaning |
| --- | --- |
| Incremental change | A small alteration to an existing result. |
| Local optimum | A point where small changes stop helping but a different approach might still improve the result. |
