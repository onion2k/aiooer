# Lesson 1: Setting goals for agents

2026-12-19 · Chris Neale

## About this lesson

You've asked an agent to add a Touch filter to a collection of games. It has done the work, tried it on a narrow screen and shown you the tests. You try a game on the bus. At the end of the first round it says "Press Space to play again."

You could go back to the agent and ask it to fix the game. There are forty other games. Are you about to spend the next fortnight trying them all?

[Working with AI](file/c03b8f42-9e1a) took you as far as delegating a whole job. In this module you'll decide what an agent can usefully do while you're away. Follow the games example all the way through, or bring a job where you keep finding yourself saying "Good. Now try this."

## 1. What were you going to ask it to do next?

**In plain terms.** Listen to the decisions you're making between turns. Some of them could be made quite reliably by the agent if you gave it the same evidence. **Who should read it:** anyone who spends more time supervising an agent than they expected.

Here's a shortened version of a conversation about the site.

| What you type | How you knew to ask |
| --- | --- |
| Try it with a game that needs a keyboard. | The example only contained games that should pass. |
| Open one and come back. | The list is rebuilt when you return. |
| Look at the games, the button's fine. | The screenshot shows a keyboard game under Touch. |
| Try clearing it as well. | An earlier repair left the choice stuck on. |
| Hang on. Can we actually call this one a touch game? | You got as far as the replay screen on the bus. |

You could transcribe those five requests into a longer prompt. It would make a decent test of this particular version. Next week someone adds a link that lets you share a filtered list with a friend. Do you want to have to remember to add "Now try opening the link in a fresh browser" to every assignment?

Look for the rule that led to several of your requests. Whenever the site displays a choice, the games someone can see should agree with it, however they got there. Give the agent that rule and let it find the ways someone can get there. Ask to see which ones it found. You'll recognise a missing journey much more easily in a short list than in a long transcript of clicks.

The last entry is different. The team has to decide what promise it makes to a visitor. An agent could find every reference to Space in the source and still have no idea whether you intend to promise a second round.

## 2. Give the goal three different lifetimes

**In plain terms.** Keep the reason for the work, the result you want from this run and the rules that must always hold separate. **Who should read it:** anyone setting a goal likely to outlast one conversation.

The games example separates the three decisions. You can use the same pattern for a report, a design or a research task. For instance, a report may help managers plan next quarter (ambition), arrive as a draft supported by the supplied sales figures (goal), and keep customer details confidential (standing rule).

```mermaid
flowchart TD
  A[Ambition: play a game on a phone] --> G[This run: make the filter accurate]
  G --> E[Evidence: test the list after returning]
  R[Standing rules: preserve classifications and expected results] --> G
```

### The ambition

Someone with five minutes and a phone should be able to find a game, play a round and have another go. This is useful to the agent. It explains why being able to dismiss the results screen matters. It's also useful after the work is finished. You can sit beside a player and see whether it actually happened.

Try giving the ambition alone to an agent. It could make the games easier, remove their introductions, start the first game automatically or hide every game except the one you know works. Some of those ideas might be worth exploring. Each changes a different part of the product. Decide which question you're commissioning it to answer.

### The goal for this run

For the first run, leave the games and the catalogue alone. Given a list of games the team has already classified, make the site's filter tell the truth after a visitor returns. This is something the agent can finish with the tools in a local copy of the site. It can try known games, make a repair and try again without waiting for anyone to play forty games.

Write down a second possible outcome. If the list matches the supplied classifications and one of those classifications is wrong, bring back the smallest example. A useful investigation can end without a change to the code. Otherwise you've given the agent quite a strong incentive to change something until you let it stop.

### The rules that survive the run

A game marked as requiring a keyboard must stay out of Touch. Clearing the filter must still let someone find it. The catalogue owns the classifications. The website may read them. A repair to the website may change neither the catalogue nor the expected answers in the acceptance check.

These rules will be useful on the next job too. Put the durable ones alongside the behaviour they govern. Keep the temporary limit on which files to edit with this assignment. In [lesson 4](file/c03b8f42-9e1e) you're going to ask for a change to the catalogue itself.

## 3. Decide which direction is better

**In plain terms.** A measure is useful to an agent when it can use it to choose between attempts. Try to beat the measure yourself before handing it over. **Who should read it:** people asking for improvements in quality, speed or cost.

Suppose the team has checked twelve games by hand. Eight work with touch throughout. Four require a keyboard. You're comparing three versions of the filter. These are invented results you can use to try the decision.

| Version | Usable games shown | Keyboard games shown | Usable games hidden |
| --- | --- | --- | --- |
| Current | 6 | 2 | 2 |
| Cautious | 3 | 0 | 5 |
| Generous | 8 | 1 | 0 |

"Maximise the proportion of recommendations that work" gives Cautious a perfect score. Ask for as many playable games as possible and Generous wins, although showing the entire catalogue would do just as well on that measure. You can spend a long time optimising either of these before noticing that the person on the bus has lost out.

For this trial, the team decides it would rather show a shorter honest list. It also wants to keep at least the six good games visitors already had. With those two conditions, neither proposal is ready. Ask which games the two versions disagree about. One keyboard game that starts with a tap but needs Space at the end might account for the entire difference between Generous and an acceptable result.

Notice an ambiguity in "keep at least the six". Would you accept six games if two old favourites disappeared and two new ones took their place? If that would upset players, keep the six names. A count threw away the information you needed to make the decision.

### When there isn't a useful number

You'd like the game descriptions to be funnier. Give the agent three descriptions you've kept and two you've rejected, with a sentence about why. Have it offer two genuinely different approaches for the same game. Read them without the agent's explanation. Can you still tell which you'd publish?

If you keep choosing the one that leaves the punchline for the player to discover, you've learnt something you can delegate. If you and a colleague always disagree, having an agent score its own jokes out of ten won't settle it. Give it the job of producing alternatives and checking the facts. Keep the choice.

## 4. Set the cost of finding out

A goal can be perfectly clear and still keep an agent occupied indefinitely. "Find all the ways someone can lose their place" includes every combination of browser, device, connection and history. How much is an answer worth today?

For a first investigation you might allow twenty minutes in a disposable copy, one browser and the supplied examples. Ask for a working comparison as soon as there's enough evidence to identify the fault. End earlier if two successive attempts repeat the same observation without testing a different explanation. These are example limits. Pick yours from the time and money you're prepared to lose.

A time limit in a message is a request. If you have to be sure the job ends, set a limit in whatever runs it. A limit on turns won't help much if the first command waits forever. Give long-running checks a timeout too. If you can't enforce a limit that matters, keep the trial attended.

### Exercise

```assignment
Find a way to meet the goal badly

We're asking a coding agent to improve the Touch filter on a games site. Of twelve games, eight work with touch throughout. The current filter shows six of those eight and two keyboard games. The proposal is to maximise the fraction of visible games that work.

Give me two changes that would improve that figure while making the experience worse. Propose a goal for one local run. Separate what can be measured with the twelve records from what needs a person with a phone. Tell me what decision would change your recommendation. Stop at the proposal.
```

A strong answer should make it possible to reject a proposal that hides a useful game. Ask what the agent would do with an empty catalogue. A run with no usable evidence should be distinguishable from a run that found no mistakes.

## 5. Hand over a decision

Here's the smaller assignment we'll actually run. It deliberately leaves out the question of how to classify a game. We've picked a fault we can reproduce while the team settles that question.

```assignment
Repair the return journey

On a local copy of the games site, a visitor chooses Touch, opens a game and returns with Back. The choice still says Touch but the list sometimes includes keyboard games. Restore agreement between the control and the visible games. Keep the existing eligibility rule and preserve the full list when the visitor clears the filter.

Find a case that shows the fault. Use it to choose and check a repair. Try a neighbouring journey that could have broken. Work in the local site only, with the supplied data. Leave the catalogue, games and release settings alone.

Stop when the journeys pass, when the evidence points outside the site or when two attempts add no new information. Allow twenty minutes at most. Return the example, the change if any, before and after evidence and the part of the player's experience this still leaves open.
```

Try reading that as the person who will come back after lunch. If the agent reports "Fixed, all tests pass", what will you ask next? Keep that question. [Lesson 2](file/c03b8f42-9e1c) gives you a small broken program and a way to watch the answer emerge.

## 6. Set a goal for one run

Suppose a colleague wants to halve the time it takes to find a game. Before delegating the work, decide what counts as finding one. Starting the first game automatically would make a very impressive stopwatch reading.

```assignment
Make the stopwatch hard to fool

Four players tried our game finder. Three picked a suitable game and finished a round. They took 20, 40 and 60 seconds to choose. The fourth gave up after 90 seconds. We want to halve the time it takes to choose.

Propose a goal for one 30-minute local trial. Show how a design could improve the reported time while losing players. Specify which observations to keep, which changes are out of scope and when to stop. Separate what a browser test can establish from what needs another player trial. End with an assignment for the agent. Leave the site unchanged.
```

The median among successful players is 40 seconds. If the two slower players give up, the median falls to 20 seconds. You'd have hit the target and lost two players. Keep the completion count beside the time and decide whether you'd accept a fall in either. Four people give you a useful rehearsal for the measurement.

To repeat this workflow, use the [set-agent-goals skill](file/c03b8f42-9e34).

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Objective | Rank acceptable candidates by a measure. | Of the lists we can use, which offers the most choice? |
| Constraint | Reject a candidate that violates a required property. | Keep every keyboard game out of Touch. |
| Invariant | A property that holds across state changes. | The button and the list agree however you got here. |

## Misconceptions to correct

### "A measurable goal is enough"

**True:** A measure can help an agent decide whether its last attempt was an improvement.

**Misleading:** It may reward a change that defeats the purpose of the work.

**What to say:** How could you get a perfect score and still disappoint the player?

## Glossary

| Term | Meaning |
| --- | --- |
| Proxy | Something you can measure in place of the outcome you care about. |
| Baseline | The result you use as the starting point for a comparison. |
| Budget | The time, money or other resource you're willing to spend finding an answer. |
| Acceptance check | An observation you've agreed to use to judge the result. |
