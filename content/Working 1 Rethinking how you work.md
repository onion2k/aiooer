# Part 1: Rethinking how you work

2026-12-19 · Chris Neale

## About this part

This is the first of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 6 minutes, excluding the exercise.

[Practical AI](file/b4e9d0a7-3c81) introduced the tools. This module follows a piece of work from the first discussion of an idea to the point at which somebody else has to maintain it. The question throughout is where a person's judgement makes the most difference.

Consider a game that would take several evenings to write. Before giving up the evenings you would want some confidence that the game would be enjoyable. The best way to find out is to play it, which is precisely what you cannot do until you have written it.

If an AI can produce a playable version in an hour, the decision changes. You can try several ideas, discard most of them and spend the evenings on the one you kept playing after the trial was over.

## 1. What a prototype has to tell you

**In plain terms.** When the cost of trying an idea falls, you can move the decision about whether to pursue it until after you've tried it. **Who should read it:** anyone with a list of ideas they've never quite got round to.

### The cost of finding out

Separate the cost of answering a question from the cost of finishing the product. A game needs rules, controls, artwork, instructions and a way of starting again. Which of those have to work before you can tell whether the idea is worth pursuing?

Ask the AI to identify the smallest working example that would settle the question. Pay particular attention to what it proposes to leave out.

Suppose you have an idea for a sailing game. You can turn the boat, but you can only see the wind in the movement of the reeds. Is reading the water an enjoyable skill to learn or does the boat just feel unresponsive?

Ask for one bend in a river, a boat you can steer and a patch of reeds. Play it, then ask for a switch that makes the wind visible as an arrow. If steering is still frustrating with the arrow on, improving the reeds is unlikely to help. You've learnt where to look next.

### What to leave in

You could make a beautiful still picture of that bend for very little effort. It would tell you almost nothing about steering. A rough working version with ugly reeds might answer the question in a minute. Equally, if the question is whether people can see the reeds on a small screen, the artwork matters a great deal.

| Idea | Uncertainty | First thing to try |
| --- | --- | --- |
| A weekly report | Will it change a decision? | Take last week's figures to a meeting in the proposed format |
| A new search facility | Can people find things by the names they actually use? | Try ten real queries against a small, representative collection |
| A training course | Can someone apply the advice unaided? | Give one exercise to a colleague and watch where they get stuck |

### What a playable version reveals

In August 2026 Simon Willison gave Claude Fable 5 an old game idea and some pictures. His [account of building Raccoon Heist](https://simonwillison.net/2026/Aug/5/raccoon-heist/) includes the agent's browser tests. It produced a working game. It also left out much of what made the original idea a heist.

Before trying a prototype, write down the one decision you want the player to have to make. Play a round. If you can finish without ever making that decision, the prototype has yet to test the idea.

### Which costs have changed?

How often do you dismiss an idea on the basis of what it would have cost you to try it two years ago? Take one of those estimates apart. The implementation might have got cheaper. Recruiting the right people for a trial might still take a month.

## 2. Finish while you still care

**In plain terms.** Decide which loose ends stand between you and someone actually using the work. Give those jobs to the AI while you still have the appetite to judge the result. **Who should read it:** anyone with a folder full of nearly finished projects.

There's an awkward moment in a personal project when you've solved the interesting problem. You know you can do it. There's rather less incentive to spend Saturday morning getting the instructions to fit on a phone.

Ask the AI to take the route a new player would take. Start with a fresh browser, find the controls, play, lose and try again. Give it permission to mend the things that get in the way. Ask it to leave ideas for extra features on a separate list. A second level can wait. A player who can't start the first one is a reason to keep working.

### Try it yourself

Pick an unfinished project. Before opening the editor, complete the sentence "Someone using this for the first time should be able to ...".

Ask the AI to attempt that task with only the information available to a newcomer. Have it identify the first obstacle, fix it and start again. When it reports success, try the task yourself. If the newcomer can now complete it, decide whether the work is ready to share. Keep any new ambitions for a separate decision.

### Deep dive (optional): what to keep from a failed experiment

Suppose the arrow made the sailing game trivial and the reeds made it incomprehensible. You might abandon both implementations and keep a single design observation. Players need a clue about the wind before they reach the bend.

That observation is worth carrying into a fresh attempt. Keeping all the code can make you feel obliged to keep the bend, the boat and the reeds as well. The [GOV.UK guide to making prototypes](https://www.gov.uk/service-manual/design/making-prototypes) draws a useful distinction between the value of a prototype and the suitability of its code for a live service.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Experiment | Isolate the uncertainty that determines whether to invest further. | What would settle the question? |
| Completion criterion | Specify an observable end state. | How will you know when to stop? |

## Misconceptions to correct

### "A discarded prototype is wasted work"

**True:** You spent time building something no one will use.

**Misleading:** The decision to stop can save all the time you would have spent finishing it.

**What to say:** The prototype answered the question. That was its job.

### "Faster development leaves room for more features"

**True:** There may be time left over.

**Misleading:** Every extra feature can give you another reason to put off finishing.

**What to say:** Use some of the time saved to finish the features already started.

## Glossary

| Term | Meaning |
| --- | --- |
| Prototype | A trial version built to answer a question. |
| Representative data | Examples that include the variations that matter to the decision. |
