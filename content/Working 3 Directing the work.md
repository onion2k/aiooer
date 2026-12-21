# Lesson 3: Directing the work

2026-12-19 · Chris Neale

## About this lesson

This is the third of ten lessons in the Working with AI module. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 20 minutes, excluding the exercises.

[Lesson 2](file/c03b8f42-9e12) was about making the outcome clear. There is a good reason to leave the means of achieving it open for a little longer. If you suggest a solution when you describe the problem, the assistant may spend its effort improving that solution before either of you has considered another.

An experienced developer may already know one way to do the work. Keep that proposal to compare with the AI's first suggestion. The comparison is most useful when both proposals have to meet the same constraints.

### What lesson 3 gives you

There are three things to agree, and it helps to keep them separate. The brief says what the work is for. The plan sets out how to tackle the uncertainties in doing it. The acceptance criteria say what evidence will be sufficient to call it done. This lesson goes through a small change to the games catalogue in all three forms. It then looks at what to do when the AI can make several attempts without needing to consult you.

## 1. Get a second approach

**In plain terms.** Share the facts that constrain the solution. Give the AI a chance to form an opinion before it sees yours. **Who should read it:** anyone who can already see one good way of doing the work.

### The effect of suggesting a solution

Ask for a plan before implementation. A disagreement about the approach is usually cheap to resolve while the work amounts to a few paragraphs. Look particularly for decisions that the plan treats as settled simply because they appeared in the request.

Suppose your idea is to put a filter panel down the side of a games catalogue. Start one step earlier.

"Visitors on phones keep opening games that need a keyboard. Read the catalogue and see how each game declares its controls. Suggest an approach and explain the alternatives before changing anything."

The AI might suggest showing the controls beside each title. Now introduce the filter. Compare the two on a phone with six games, then with sixty. A label helps someone decide whether they can play a particular game. A filter saves someone looking through fifty games they can't play. The size and make-up of the catalogue matter.

### Which constraints to disclose

Withholding your proposed solution is useful. Withholding the fact that the catalogue must work without JavaScript would waste everyone's time. If you genuinely have to use the existing filter component, say so and explain why.

### What to do with your own idea

Write it down in a sentence before you see the model's proposal. Add the reason you favour it. That second sentence makes it much easier to spot an alternative that keeps the advantage you cared about while removing a cost you had accepted.

Suppose the proposal is "Put a filter at the top because most people only want games they can play immediately." The word "because" contains a claim about behaviour. The evidence may be three complaints from people who opened the wrong game. Those complaints tell you that failure is frustrating. They tell you very little about how often it happens. Putting a control in everybody's way to prevent a rare mistake deserves some examination.

Compare the proposals before expressing a preference. Give the agent the same three visitors in each case.

| Visitor | Label on each card | Filter above the list |
| --- | --- | --- |
| Knows the game and has a keyboard attached to a tablet | Can check the title immediately | May think a hidden game is missing if a filter is already active |
| Has only a touchscreen and no title in mind | Must scan the cards | Can remove most unsuitable games in one action |
| Wants to send a friend a link for later | Can see all the choices | Needs to understand how to get the full list back |

A third proposal is to sort the games by likely suitability. It saves the initial action. It makes the order less predictable and requires the site to guess which controls the person intends to use. A fourth is to do nothing to the catalogue and fix the games so that more of them work with touch. Expensive perhaps, but it changes the number of games the visitor can actually play. Ask occasionally which solutions have been excluded by the way the problem was framed.

### When to give the solution straight away

If the job is to reproduce an agreed design across twenty screens, a fresh design proposal on every screen is a nuisance. Give the agent the existing example, say which properties must be the same and identify the variation that matters. There is still a useful question to ask. "Find any screen on which following this pattern would make an existing action impossible." You get the benefit of an independent inspection without reopening a settled design decision.

## 2. Choose the first piece of work

**In plain terms.** A plan is worth the time it takes when it lets you catch a consequential mistake early. Sometimes the best first step is a question, a measurement or a small piece of the finished work. **Who should read it:** anyone who routinely asks for a plan or routinely skips one.

### Six reasonable starting points

| Start with | Use it when | What would make you choose differently |
| --- | --- | --- |
| A direct change | The desired result is clear, local and easily reversed | The same change turns out to affect a public contract |
| An investigation | You know the symptom and have several plausible causes | A failing example already isolates the cause |
| A plan | Several people, systems or decisions depend on the order of the work | The first decision cannot be made until somebody has seen a result |
| A prototype | The important question is one of use or appearance | The doubt concerns the reliability of a system the prototype would imitate |
| Independent alternatives | The cost of choosing badly exceeds the cost of comparing attempts | Judging the alternatives will take longer than trying the obvious one |
| A goal with automatic checks | The outcome is settled and there is reliable feedback on progress | The agent would have to choose the standard by which it passes |

These can follow one another. A sensible beginning for the catalogue is an investigation lasting a few minutes. How many entries have controls recorded at all? If the answer is six out of six hundred, an afternoon designing the filter is premature. If the answer is six hundred, the next useful thing might be a demonstration on a phone.

### Why making a plan can improve the result

The agent has to choose an order in which to do the work whether it shows you the order or keeps it to itself. Seeing the plan changes who can correct it and when. The colleague who knows that a second site consumes the catalogue can spot a proposal to rename a field. The designer can see that the first chance to try the controls comes after the data has been converted. Neither has to wait for the implementation to discover the problem.

Planning can also expose a dependency that is invisible in a list of files. The agent proposes to remember the filter across visits. That requires a decision about what a visitor should see on a shared device. The decision belongs before implementation. Which of two equivalent functions to call when reading the saved value can usually wait.

There are costs. A highly detailed plan takes time to inspect. It can make an early guess look like an agreed requirement. The model may follow an obsolete instruction faithfully even after finding a better route. Ask it to label the points at which new evidence would change the plan.

```brief
Investigate how a visitor using touch alone could find a game they can finish. Recommend a plan that lets someone try the important choice early. Explain any assumption that would make you change course. Leave implementation until the direction is agreed.
```

If the answer is a dozen implementation steps, ask which three you need to decide anything about. Let the agent keep its own working list for the rest.

## 3. Read the plan for decisions

**In plain terms.** Look for the first point at which you'll learn something, the assumptions the plan relies on and the evidence you'll get at the end. **Who should read it:** anyone reviewing a plan that looks thorough but is hard to assess.

"Update the data, build the filter, test it" tells you the order of the jobs. Read this version instead.

1. Inspect how controls are recorded. Report how many games have no information. Keep those games visible until the treatment of unknown controls has been agreed.
2. Show six representative entries on a narrow screen, including a keyboard game, a touch game, one supporting both and one with no information.
3. Compare the label and filter approaches using the same entries. Make both available to try before changing the full catalogue.
4. Apply the agreed design. Check that clearing the filter restores every title in its original order. Run the existing tests.

The word "unknown" in step one deserves attention. A player selecting "works on this phone" might reasonably expect to see only games known to work. Including games with no information would make the list more complete and the claim less reliable. Settle which promise the filter makes before implementing it.

### Read a plan backwards

Start with the promised demonstration. Imagine that the demonstration succeeds exactly as described. Could the original complaint still be true? A demonstration in which the filter hides a keyboard game can succeed while every touch game disappears with it. A demonstration in which a touch game remains can succeed while the filter does nothing. Ask to see one of each, plus the awkward case.

Work back to the inputs. Who decided which games really support touch? If the check reads the same field as the filter, it can prove that the filter follows the field. It cannot tell you whether the game works. You may need two plans, one to make the filter faithful to the data and another to establish the quality of the data. They deserve different estimates.

### Agree the first small delivery

One way of splitting the job is by layer. Add the data, then the logic, then the interface, then the tests. This lets specialists work in familiar areas. It also leaves the first complete journey until the end. A problem at the join between the layers can then invalidate a considerable amount of work.

Another is to take a few examples all the way through. Record the controls for six games, show the filter, apply it from a keyboard and demonstrate the resulting list. This is sometimes called a vertical slice. It gives you a working example of how the pieces fit. It can be wasteful if each example requires a separate expensive conversion of the whole data set. In that case try the slice on a copy and do the full conversion once.

The distinction from the prototype in [lesson 1](file/c03b8f42-9e11) is the promise about what survives. A prototype can use a pretend list to answer a question about appearance. A slice intended to become part of the product must take the real route from the catalogue to the page. If it bypasses the difficult join, say so.

### Change the plan when a premise fails

Suppose the investigation finds two fields for controls. One describes the hardware needed to start the game. The other lists the ways to play it. A game starts with a tap but needs the arrow keys after that. The plan assumed a single field. This is a good reason to interrupt.

A useful report from the agent would give one affected game, the number of similar cases, the choice it recommends and the work that can continue either way. "There are two fields. What should happen?" hands the investigation back to the reader. "Combined them" silently settles what the site promises. Between the two lies the useful delegation of gathering evidence and recommending a decision.

### Deep dive (optional): a test of the plan itself

Keep the first version of the plan for a few substantial jobs. At the end, mark the decisions changed during review, the surprises discovered during implementation and the parts of the plan nobody used. Account for time spent reviewing the plans as well as time saved.

If the reviews repeatedly catch changes to interfaces but never alter file-by-file instructions, shorten the next plan to the proposed interfaces, a worked example and a route back. If the surprises all appear when a real record reaches a screen, move that event earlier. If a certain class of work produces neither useful decisions nor surprises, try giving one such job directly to the agent with its acceptance test.

A plan can still be valuable as a means of coordination when no decision changes. A support team may need to know when an old address will cease to work. Keep that part even if the developer could have implemented the change without writing it down.

## 4. Give the model a way to make progress

**In plain terms.** A goal needs a way to tell whether the latest attempt is better. Agree when the AI may keep trying and when it should come back to you. **Who should read it:** anyone who wants to leave an AI working independently.

### Separate the plan from the goal

[OpenAI's June 2026 guide to directing Codex remotely](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) distinguishes agreeing the approach from setting the conditions for finishing. Try writing the two separately. If you can change your mind about the approach without rewriting the goal, the agent has room to manoeuvre.

**Plan.** Compare labels with a filter on a small sample of the catalogue. Try the preferred version with the full list.

**Goal.** A visitor can find every game known to support touch. No game with unknown controls is described as touch compatible. A visitor can get back to the full list in its original order. Demonstrate all three on a narrow screen.

### Hill climbing

Imagine trying to climb a hill in fog. You can tell which way slopes up under your feet. Take a step, check the slope and try again. You can make progress without knowing the shape of the whole hill.

On a website the slope might be the number of catalogue entries whose controls are incorrectly labelled against a set of known examples. Let the AI inspect the failures, change the implementation and run the same checks again. Protect the examples from casual revision. Otherwise the easiest way to get a better score might be to change the answers.

## 5. Turn the goal into a working agreement

**In plain terms.** Tell the agent which results count, what it may change to get there and when to stop. A useful failure report can save more time than another unsuccessful attempt. **Who should read it:** anyone leaving an agent to work while they do something else.

### An example the agent can check

Agree the answer to a very small case by hand. Here is a catalogue in its original order. In this example "touch" means that a person can finish a round using touch alone. Either control is sufficient for River. The controls for Beacon have yet to be checked.

| Game | Controls | In the touch list? | Why |
| --- | --- | --- | --- |
| River | Keyboard or touch | Yes | Touch alone is enough |
| Tower | Keyboard | No | Cannot play using touch |
| Beacon | Unknown | No | The site cannot promise it works |
| Harbour | Touch | Yes | Touch alone is enough |
| Bridge | Touch and keyboard together | No | The keyboard is still required |

A simple test for the presence of the word "touch" fails on Bridge. The example has identified a distinction the brief did not express. The team may decide it never intends to list games requiring two devices. If so, make that an explicit condition on the data and have the catalogue reject such an entry with an explanation.

```brief
Make the local catalogue reliable for visitors using touch alone. With Touch selected, River and Harbour should appear in that order, including after returning from a game. Clearing the filter should restore all five titles. The same journeys must work from the keyboard.

You may change the catalogue display and its tests. Keep the example answers fixed. Leave the game code, published data and deployment alone. If the data cannot express the distinction between River and Bridge, show the problem before changing the format.

Choose the implementation and keep testing and correcting it until you can demonstrate both journeys. Report any gap in the checks. If two different attempts leave the same failure, explain what each ruled out and where you need a decision.
```

There is a reason for specifying two different attempts. Repeating the same command after a delayed service starts can be sensible. Repeating it after a wrong answer on fixed data usually adds no information. The limit is an example for a small job. Use elapsed time, cost or the need for a decision where those are better measures.

### What agreement gives the agent permission to change

A plan to label each card may assume the control information fits beside the title. On a narrow screen the agent discovers the label obscures the picture. If the goal is to keep both visible, it can move the label, try the result and keep the better arrangement. Waiting for permission to move it would put you back in charge of the layout a line at a time.

The same investigation might establish that the only way to label half the catalogue is to guess. That alters the promise to visitors. The agent should show an affected game, explain the choice and recommend what to do with the uncertain cases. Meanwhile it can finish the work on the known ones. Agree which decisions are settled, which choices belong to the agent and which findings would reopen the plan.

### Read the sequence of attempts

| Attempt | Result | What the next attempt should learn |
| --- | --- | --- |
| Select every game mentioning touch | River, Harbour, Bridge | Does the data distinguish a choice of inputs from a requirement for both? |
| Select games whose only input is touch | Harbour | Can the rule express that one of several possible inputs suffices? |
| Represent each complete way to play separately | River, Harbour | Does the representation also work for the rest of the catalogue? |

After the second attempt an agent following the example brief should stop if the format needs changing. It can suggest the third row and show a sample representation. Permission to fix the page did not include permission to change a format used by other programs.

### When a score is useful

A pass or fail is enough to recognise the end. It may give very little help in getting there. If the only message is "catalogue incorrect", ask for the names present in one list and missing from the other, then for the first point at which the order differs. Those details suggest different repairs. A count of failures helps judge progress, but the identity of the failures matters too. One test going green and another going red leaves the count unchanged.

Keep some examples out of the working conversation. At the end try an entry with a long title, two games with the same display name and a catalogue with no touch games. These are checks on whether the agent has learnt the rule you intended. When a new case fails, decide whether the rule was incomplete or its implementation wrong before changing either.

### Try it yourself

Keep your preferred solution to one side while the agent proposes a plan. Compare the two on the same awkward example. Agree what the agent can change and give it the whole job, including verification. When it returns, identify a decision it made differently from you. Did that difference affect the result?

### Deep dive (optional): when the slope points the wrong way

An easy way to eliminate incorrect labels is to hide all the games with uncertain controls. If your check counts only visible errors, that looks like progress. Add a second check that every title remains discoverable in the unfiltered catalogue. Then try finding one as a visitor. [Lesson 5](file/c03b8f42-9e15) shows how to turn that journey into a repeatable check.

There's a second way the climb can go wrong even when the checks are sound. Suppose you measure how long it takes to find a playable game. You can spend several attempts shaving a second off the time it takes to open the filter. You won't discover the benefit of showing the controls on each card unless you try a version without the filter.

Keep the best version so far. Ask for one alternative that changes the underlying assumption and give it the same trial. With a handful of games, the labels may win easily. Run the trial again with sixty entries before deciding which result to act on.
### Test a better brief

```assignment
Keep proposals out of decisions

My current brief is “Summarise the meeting decisions.” The notes say “Sam proposed Tuesday. We agreed to keep Friday.” The assistant reported both dates as decisions.

Help me change just one sentence. Give me the old and new briefs to try in separate chats. I will keep a second set of notes private until the briefs are ready. Wait for the actual results before recommending a version.
```

Try both briefs on “We agreed to keep Friday” as well as the original notes. Then use a fresh case such as “We discussed moving to the library. Nobody agreed to move.” A good revision keeps Friday, omits the proposal and recognises that the last case has no decision.

[OpenAI’s evaluation guidance](https://developers.openai.com/api/docs/guides/evaluation-best-practices) recommends checks tied to the actual task and examples drawn from experience. Three cases can expose a regression. They cannot tell you how often the brief will fail.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Anchoring | An initial proposal can influence which alternatives get considered. | Ask for a proposal before you offer one. |
| Acceptance criterion | An observable condition the delivered change must satisfy. | Show that clearing the filter brings every game back. |
| Vertical slice | Exercise the full path through the system for a small set of inputs. | Take five games all the way from the file to the screen. |
| Stopping condition | Identify success, lack of progress and changes that exceed authority. | When should the agent finish or come back for a decision? |

## Misconceptions to correct

### "The plan should specify every step"

**True:** Some steps really do have to happen in order.

**Misleading:** A plan full of implementation detail can still leave the important choices unresolved.

**What to say:** Which decisions does this plan settle?

### "A longer plan gives more control"

**True:** A missing dependency can be expensive.

**Misleading:** The one decision you need to see can be buried in pages of routine implementation detail.

**What to say:** Which part of this plan would be expensive to reverse?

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
| Vertical slice | A small working part of a feature that goes through the real layers of the system. |
| Anchoring | The influence an initial suggestion has on subsequent judgements. |
| Stopping condition | An agreed reason to end an attempt or return a decision to a person. |
| Interface | The agreed way in which two parts of a system interact. |
