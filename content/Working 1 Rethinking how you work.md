# Part 1: Rethinking how you work

2026-12-19 · Chris Neale

## About this part

I've always been terrible at finishing things. AI helps in two quite different ways. I can get it to do the bits I find tedious, and I can often get things finished before I lose interest.

It's also changed what I'm prepared to start. Most of the games I've written recently are things I'd never have bothered writing before. I can get something playable fairly quickly and then decide whether it's worth taking any further. I get to make that decision by playing the game.

This module is an account of how I work. Some of it comes from years of writing software. Some of it involves wondering whether the habits I picked up writing software still serve me well. The examples are mine. The exercises are for you to try on your own work.

## 1. Buy an answer cheaply

**In plain terms.** When the cost of trying an idea falls, you can move the decision about whether to pursue it until after you've tried it. **Who should read it:** Anyone with a list of ideas they've never quite got round to.

### From my own experience

If I had to give up several evenings to find out whether a game was any fun, I'd want to be fairly sure of the answer before I started. That's a peculiar position to be in. The thing that would most help me decide is the thing I've just decided against building.

The useful question for an AI conversation is "What's the least we'd have to build for me to find out?"

Suppose you have an idea for a sailing game. You can turn the boat, but you can only see the wind in the movement of the reeds. Is reading the water an enjoyable skill to learn or does the boat just feel unresponsive?

Ask for one bend in a river, a boat you can steer and a patch of reeds. Play it, then ask for a switch that makes the wind visible as an arrow. If steering is still frustrating with the arrow on, improving the reeds is unlikely to help. You've learnt where to look next.

### Keep the expensive uncertainty in the experiment

You could make a beautiful still picture of that bend for very little effort. It would tell you almost nothing about steering. A rough working version with ugly reeds might answer the question in a minute. Equally, if the question is whether people can see the reeds on a small screen, the artwork matters a great deal.

| Idea | Uncertainty | First thing to try |
| --- | --- | --- |
| A weekly report | Will it change a decision? | Take last week's figures to a meeting in the proposed format |
| A new search facility | Can people find things by the names they actually use? | Try ten real queries against a small, representative collection |
| A training course | Can someone apply the advice unaided? | Give one exercise to a colleague and watch where they get stuck |

### A habit worth reconsidering

How often do you dismiss an idea on the basis of what it would have cost you to try it two years ago? Take one of those estimates apart. The implementation might have got cheaper. Recruiting the right people for a trial might still take a month.

## 2. Finish while you still care

**In plain terms.** Decide which loose ends stand between you and someone actually using the work. Give those jobs to the AI while you still have the appetite to judge the result. **Who should read it:** Anyone with a folder full of nearly finished projects.

There's an awkward moment in a personal project when you've solved the interesting problem. You know you can do it. There's rather less incentive to spend Saturday morning getting the instructions to fit on a phone.

Ask the AI to take the route a new player would take. Start with a fresh browser, find the controls, play, lose and try again. Give it permission to mend the things that get in the way. Ask it to leave ideas for extra features on a separate list. A second level can wait. A player who can't start the first one is a reason to keep working.

### Try it yourself

Pick an unfinished project. Complete this sentence before opening the editor. "I'd be happy to give this to someone else if they could ..."

Ask the AI to attempt that task using only what's available to a newcomer. Have it identify the first obstacle, fix it and try again from the beginning. Try it yourself when it reports success. If the sentence is now true, decide whether to share it. Resist the temptation to lengthen the sentence.

### Deep dive (optional): what to keep from a failed experiment

Suppose the arrow made the sailing game trivial and the reeds made it incomprehensible. You might abandon both implementations and keep a single design observation. Players need a clue about the wind before they reach the bend.

That observation is worth carrying into a fresh attempt. Keeping all the code can make you feel obliged to keep the bend, the boat and the reeds as well. The [GOV.UK guide to making prototypes](https://www.gov.uk/service-manual/design/making-prototypes) draws a useful distinction between the value of a prototype and the suitability of its code for a live service.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Experiment | Isolate the uncertainty that determines whether to invest further. | What do we need to try before we decide? |
| Completion criterion | Specify an observable end state. | How will we know we can stop? |

## Misconceptions to correct

### ""A discarded prototype is wasted work""

**True:** You spent time building something no one will use.

**Misleading:** The decision to stop can save all the time you would have spent finishing it.

**What to say:** We built enough to find out. We have our answer.

### ""Faster implementation means we can fit in more features""

**True:** There may be time left over.

**Misleading:** Every extra feature can give you another reason to put off finishing.

**What to say:** Let's use some of the time we've saved to finish this one.

## Glossary

| Term | Meaning |
| --- | --- |
| Prototype | A trial version built to answer a question. |
| Representative data | Examples that include the variations that matter to the decision. |
