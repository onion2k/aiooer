# Part 3: Directing the work

2026-12-19 · Chris Neale

## About this part

This is the third of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 7 minutes, excluding the exercise.

[Part 2](file/c03b8f42-9e12) was about making the outcome clear. There is a good reason to leave the means of achieving it open for a little longer. If you suggest a solution when you describe the problem, the assistant may spend its effort improving that solution before either of you has considered another.

An experienced developer may already know one way to do the work. Keep that proposal to compare with the AI's first suggestion. The comparison is most useful when both proposals have to meet the same constraints.

## 1. Get a second approach

**In plain terms.** Share the facts that constrain the solution. Give the AI a chance to form an opinion before it sees yours. **Who should read it:** anyone who can already see one good way of doing the work.

### The effect of suggesting a solution

Ask for a plan before implementation. A disagreement about the approach is usually cheap to resolve while the work amounts to a few paragraphs. Look particularly for decisions that the plan treats as settled simply because they appeared in the request.

Suppose your idea is to put a filter panel down the side of a games catalogue. Start one step earlier.

"Visitors on phones keep opening games that need a keyboard. Read the catalogue and see how each game declares its controls. Suggest an approach and explain the alternatives before changing anything."

The AI might suggest showing the controls beside each title. Now introduce the filter. Compare the two on a phone with six games, then with sixty. A label helps someone decide whether they can play a particular game. A filter saves someone looking through fifty games they can't play. The size and make-up of the catalogue matter.

### Which constraints to disclose

Withholding your proposed solution is useful. Withholding the fact that the catalogue must work without JavaScript would waste everyone's time. If you genuinely have to use the existing filter component, say so and explain why.

## 2. Read the plan for decisions

**In plain terms.** Look for the first point at which you'll learn something, the assumptions the plan relies on and the evidence you'll get at the end. **Who should read it:** anyone reviewing a plan that looks thorough but is hard to assess.

"Update the data, build the filter, test it" tells you the order of the jobs. Read this version instead.

1. Inspect how controls are recorded. Report how many games have no information. Keep those games visible until the treatment of unknown controls has been agreed.
2. Show six representative entries on a narrow screen, including a keyboard game, a touch game, one supporting both and one with no information.
3. Compare the label and filter approaches using the same entries. Make both available to try before changing the full catalogue.
4. Apply the agreed design. Check that clearing the filter restores every title in its original order. Run the existing tests.

The word "unknown" in step one deserves attention. A player selecting "works on this phone" might reasonably expect to see only games known to work. Including games with no information would make the list more complete and the claim less reliable. Settle which promise the filter makes before implementing it.

## 3. Give the model a way to make progress

**In plain terms.** A goal needs a way to tell whether the latest attempt is better. Agree when the AI may keep trying and when it should come back to you. **Who should read it:** anyone who wants to leave an AI working independently.

### Separate the plan from the goal

[OpenAI's June 2026 guide to directing Codex remotely](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) distinguishes agreeing the approach from setting the conditions for finishing. Try writing the two separately. If you can change your mind about the approach without rewriting the goal, the agent has room to manoeuvre.

**Plan.** Compare labels with a filter on a small sample of the catalogue. Try the preferred version with the full list.

**Goal.** A visitor can find every game known to support touch. No game with unknown controls is described as touch compatible. A visitor can get back to the full list in its original order. Demonstrate all three on a narrow screen.

### Hill climbing

Imagine trying to climb a hill in fog. You can tell which way slopes up under your feet. Take a step, check the slope and try again. You can make progress without knowing the shape of the whole hill.

On a website the slope might be the number of catalogue entries whose controls are incorrectly labelled against a set of known examples. Let the AI inspect the failures, change the implementation and run the same checks again. Protect the examples from casual revision. Otherwise the easiest way to get a better score might be to change the answers.

### Try it yourself

Write down your preferred solution privately. Ask for a plan with an early demonstration and a final check. Introduce your solution and ask the AI to compare both against the same examples. Agree what it can change. Ask it to stop if it needs to change the goal, loses access to the check or makes two attempts with no improvement.

### Deep dive (optional): when the slope points the wrong way

An easy way to eliminate incorrect labels is to hide all the games with uncertain controls. If your check counts only visible errors, that looks like progress. Add a second check that every title remains discoverable in the unfiltered catalogue. Then try finding one as a visitor. [Part 5](file/c03b8f42-9e15) shows how to turn that journey into a repeatable check.

There's a second way the climb can go wrong even when the checks are sound. Suppose you measure how long it takes to find a playable game. You can spend several attempts shaving a second off the time it takes to open the filter. You won't discover the benefit of showing the controls on each card unless you try a version without the filter.

Keep the best version so far. Ask for one alternative that changes the underlying assumption and give it the same trial. With a handful of games, the labels may win easily. Run the trial again with sixty entries before deciding which result to act on.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Anchoring | An initial proposal can influence which alternatives get considered. | Ask for a proposal before you offer one. |
| Acceptance criterion | An observable condition the delivered change must satisfy. | Show that clearing the filter brings every game back. |

## Misconceptions to correct

### "The plan should specify every step"

**True:** Some steps really do have to happen in order.

**Misleading:** A plan full of implementation detail can still leave the important choices unresolved.

**What to say:** Which decisions does this plan settle?

### "Keep going until it works is a complete goal"

**True:** The AI may be able to repair many failures independently.

**Misleading:** It needs to know which result counts and when another attempt would be wasteful.

**What to say:** Agree what to check and when to stop for advice.

## Glossary

| Term | Meaning |
| --- | --- |
| Hill climbing | Trying changes and using feedback to move towards a better result. |
| Local optimum | A result that nearby changes fail to improve, although a different approach might do better. |
| Acceptance criterion | A condition used to decide whether a result is acceptable. |
