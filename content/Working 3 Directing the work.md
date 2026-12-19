# Part 3: Directing the work

2026-12-19 · Chris Neale

## About this part

As a developer I often have a solution in mind before I open the conversation. One of the harder habits to break is telling the AI what it is. I try to get its suggestion first. I can always introduce mine afterwards.

Here's a useful distinction to make while you're reading a plan. Which details describe something you need, and which describe the first way you thought of getting it? In the example below, the need is to help visitors find games they can play. Whether the site needs a filter at all is an open question.

## 1. Get a second approach

**In plain terms.** Share the facts that constrain the solution. Give the AI a chance to form an opinion before it sees yours. **Who should read it:** Anyone who can already see one good way of doing the work.

### From my own experience

I almost always ask for a plan. It's much easier to find out that we disagree about the approach while it's still a few paragraphs on a screen. It's also a good moment to ask why the AI has chosen to do something differently from the way I'd have done it.

Suppose your idea is to put a filter panel down the side of a games catalogue. Start one step earlier.

"Visitors on phones keep opening games that need a keyboard. Read the catalogue and the way a game declares its controls. Suggest an approach. I'd like to understand the options before we change anything."

The AI might suggest showing the controls beside each title. Now introduce the filter. Compare the two on a phone with six games, then with sixty. A label helps someone decide whether they can play a particular game. A filter saves someone looking through fifty games they can't play. The size and make-up of the catalogue matter.

### A habit worth reconsidering

Withholding your proposed solution is useful. Withholding the fact that the catalogue must work without JavaScript would waste everyone's time. If you genuinely have to use the existing filter component, say so and explain why.

## 2. Read the plan for decisions

**In plain terms.** Look for the first point at which you'll learn something, the assumptions the plan relies on and the evidence you'll get at the end. **Who should read it:** Anyone reviewing a plan that looks thorough but is hard to assess.

"Update the data, build the filter, test it" tells you the order of the jobs. Read this version instead.

1. Inspect how controls are recorded. Report how many games have no information. Keep those games visible until we've agreed what an unknown value means.
2. Show six representative entries on a narrow screen, including a keyboard game, a touch game, one supporting both and one with no information.
3. Compare the label and filter approaches using the same entries. Let me try them before changing the full catalogue.
4. Apply the agreed design. Check that clearing the filter restores every title in its original order. Run the existing tests.

The detail worth arguing about is the word "unknown" in step one. A player might reasonably understand "works on my phone" to exclude anything we haven't tried. That single decision changes the behaviour of every view.

## 3. Give the model a way to make progress

**In plain terms.** A goal needs a way to tell whether the latest attempt is better. Agree when the AI may keep trying and when it should come back to you. **Who should read it:** Anyone who wants to leave an AI working independently.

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
| Anchoring | An initial proposal can influence which alternatives get considered. | Let me hear your idea before I tell you mine. |
| Acceptance criterion | An observable condition the delivered change must satisfy. | Show me that clearing the filter brings every game back. |

## Misconceptions to correct

### ""The plan should specify every step""

**True:** Some steps really do have to happen in order.

**Misleading:** A plan full of implementation detail can still leave the important choices unresolved.

**What to say:** What decisions am I agreeing to?

### ""Keep going until it works is a complete goal""

**True:** The AI may be able to repair many failures independently.

**Misleading:** It needs to know which result counts and when another attempt would be wasteful.

**What to say:** Here's what to check and when to come back to me.

## Glossary

| Term | Meaning |
| --- | --- |
| Hill climbing | Trying changes and using feedback to move towards a better result. |
| Local optimum | A result that nearby changes fail to improve, although a different approach might do better. |
| Acceptance criterion | A condition used to decide whether a result is acceptable. |
