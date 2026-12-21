# Lesson 8: Trust and autonomy

2026-12-19 · Chris Neale

## About this lesson

This is the eighth of ten lessons in the Working with AI module. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 20 minutes, excluding the exercises.

Where a mistake is easy to spot and cheap to put right, it can cost more to anticipate it than to let the agent do the work and correct the result. That is a good reason to give the agent considerable freedom on some jobs. It also suggests how to recognise the jobs that deserve closer supervision.

The balance changes as the tools improve. A layout decision that once needed a person to inspect every attempt may be reasonable to delegate once the agent can open a browser and check the result for itself. [Lesson 5](file/c03b8f42-9e15) gave an example.

### What lesson 8 gives you

"Do you trust AI?" is difficult to answer in the abstract. "Would you let this agent correct the links in a local copy of the guide, using a checker that reports every broken destination?" is quite easy. Change the last part to "publish the corrections and send an email to every reader" and most people will want to know considerably more.

This lesson takes the question apart. It considers what the model can do, what the agent is allowed to do, how a person would find out that something had gone wrong and who would be affected. It also examines three common responses to a disappointing result, a longer prompt, a more expert sounding role and another agent.

## 1. Decide where you need to be involved

**In plain terms.** Look at how quickly you'll notice a mistake and what it would take to put it right. Those are separate questions. **Who should read it:** anyone deciding whether to watch an AI work or go and do something else.

A poor colour choice in a local preview is easy to see and easy to change. A missing game in a catalogue of hundreds is just as easy to restore, once someone notices. A message sent to the wrong people might be obvious immediately and impossible to recall.

| Can you detect a mistake? | Can you undo it? | A sensible starting point |
| --- | --- | --- |
| Easily | Easily | Let the AI decide, then inspect the result |
| With difficulty | Easily | Invest in a comparison or check before leaving it to run |
| Easily | With difficulty | Review the proposed action before it takes effect |
| With difficulty | With difficulty | Keep the work in a trial environment and involve someone able to assess it |

An AI can have considerable freedom to prepare a change and very little freedom to apply it. You can ask it to design, build, test and refine a site locally while keeping the decision to publish entirely yours.

### What exactly are you trusting?

A check of the guide's links finds a reference to lesson 1 that opens lesson 3. The address is valid. The destination is wrong. A program that checks for missing pages will report success. The model may notice the discrepancy by reading the sentence and the title of the destination together.

It is tempting to conclude either that automated link checks are inadequate or that the AI can be trusted with the links. Ask a more precise question. Which decisions in fixing a link are routine?

- Finding every link and establishing whether the destination exists is a good job for a program.
- Comparing the words in the sentence with the title and subject of the destination is a useful job for a model.
- Deciding whether a mistaken reference should be corrected by changing the link or by changing what the sentence says may need the author.
- Applying the same agreed correction in six places and repeating the check is a good job for an agent.

A particularly useful class of answer is "these two pages both look plausible". The agent has reduced the cost of deciding by finding the candidates. If it is told that every item must be marked resolved, it has an incentive to choose between them without enough evidence. Make reporting uncertainty a legitimate way to complete the investigation.

### The area affected by a mistake

Suppose a designer gives the agent permission to adjust the spacing on a game card. It changes a shared style and improves the card. The same style controls a row of buttons on a different page, where the last button now falls off the edge. The change can be undone in seconds. The difficult bit is finding out which other pages to check.

Ask the agent to find the other uses before deciding whether to change the shared rule. If they all represent the same component, keeping them consistent may be a substantial benefit. If the rule happens to be shared by accident, a local change may be safer. If the list of uses is incomplete, a set of screenshots across the site might be worth the cost this once. A rule to "always make the smallest change" would decide too little. The smallest edit can have the widest effect.

### A practical way of buying more freedom

Take a decision you would currently reserve for yourself. Ask why. If the answer is that the change is hard to reverse, arrange a preview or a copy. If the answer is that a mistake is hard to notice, add an independent comparison. If the answer is that only a particular person can judge the result, arrange a choice that person can make quickly. You have three different ways to delegate more of the work without changing your opinion of the model at all.

### When to stay involved

The question to ask before settling down to watch an agent work is what you could usefully notice now that would be expensive to discover at the end.

When the feel of a game is still in question, play the first version as soon as the controls work. Once the behaviour is agreed, the agent can spend time checking those controls at different screen sizes. You can leave it to run and look at the cases that failed.

## 2. Choose the point of intervention

**In plain terms.** Put a human decision immediately before the work that depends on it. Let the agent get on with the jobs that are useful whichever way the decision goes. **Who should read it:** people who find themselves approving a succession of small actions or discovering major decisions after the event.

### Five possible agreements

You can ask for any of these arrangements in ordinary language. An agent's actual access depends on the tools and permissions it has. Set those separately. A sentence in a conversation tells the agent what you want it to do. Where an action must be impossible, arrange the environment accordingly. [Practical AI lesson 9](file/7a3f2c68-91de) covers those controls.

| Agreement | Example instruction | Evidence to expect |
| --- | --- | --- |
| Investigate | Find the cause and leave the work unchanged | Steps to reproduce, evidence and remaining doubt |
| Recommend | Compare the available remedies and explain the choice | Trade-offs and a reason to prefer one |
| Implement an agreed change | Apply the agreed rule to the local catalogue | A reviewable change and the result on the agreed examples |
| Choose within limits | Decide how to present the controls, keeping every game reachable | A demonstration, the significant choices and any omissions |
| Pursue a result | Continue until the agreed journeys work or one of the stopping conditions applies | Evidence from each journey and a clear account of any exception |

These are arrangements for individual decisions. You might ask an agent to pursue a working layout, implement exactly the agreed rule for unknown controls and only investigate why one game is slow. Applying a single degree of autonomy to the whole project would either interrupt the layout work repeatedly or give away a decision about the data that you meant to keep.

![An assistant can draft a reply, check the order number and prepare an attachment while you decide whether to offer a refund. If only you can make that promise, let it prepare both replies. Keep the decision and the send button together.](illustration/approval)

### A brief that lets the agent get on with it

```brief
Use the local showcase. Improve the way a visitor chooses a game on a phone. You can change the presentation, the copy describing controls and the order in which information appears. Use your judgement and inspect the result in a browser.

Keep every game available, preserve existing addresses and leave the games themselves alone. Use the checks already in the project. Do not publish.

If you find two plausible interpretations of the controls, bring one example and a recommendation. Continue with the layout wherever the answer would make no difference. At the end show the narrow and wide versions, the checks run and any remaining uncertainty.
```

Consider three possible interruptions. The agent asks whether to use eight or twelve pixels between two labels. In a project with an existing spacing convention, point it to the convention once and let it choose. It asks whether a game requiring a Bluetooth keyboard counts as playable on a phone. Answer that one. It asks whether to replace a missing picture with an illustration generated from the game's name. The answer depends on whether the picture is intended to be evidence of what the game looks like. Ask for the affected entries and see whether a clearly marked placeholder would do.

### Where supervision helps and where it becomes ceremony

Watching a demonstration of the first interaction can settle an important question about how the site should feel. Watching the agent apply the same change to forty entries may mean that by the fortieth you are reading little more than the first line of each request. The value of an approval depends on whether you have the time, the information and the authority to make a different decision.

For a batch, review the rule on a small sample that includes an awkward case. Ask for a summary of the proposed changes grouped by reason. Inspect exceptional entries individually. Have the agent reconcile the total with the starting list. If the batch is genuinely uniform, this can give you better evidence than forty separate requests to carry on.

The alternative is to inspect every item. That is reasonable for a short list where each decision is different and a mistake affects somebody else. A system that puts a button in front of you for each action has solved the problem of asking. It still needs to present enough information for the answer to be meaningful.

### Deep dive (optional): detection and recovery have a time dimension

Imagine that a wrong entry in a catalogue can be put back in a minute. The check runs on Sunday. The error is introduced on Monday morning. Almost a week of people may encounter it before anyone gets to spend the minute. If another site copies the catalogue on Tuesday, correcting the original may leave a second version in circulation.

There are at least four intervals to consider. How long before the fault is detectable? How long before someone sees the evidence? How long before they can act? How long before the effect of the repair reaches the people affected? A fast way of undoing the edit helps with only part of that sequence.

A small investment in a check before publication can do more for delegation than a much faster way of rolling back afterwards. Conversely, where no automatic check can recognise poor wording, showing the revised paragraph to a person in its final context may be the most effective intervention. Ask what the earliest useful evidence would look like.

## 3. Put extra effort where it can change the answer

**In plain terms.** Start with a straightforward explanation of the job. Add instructions, tools or another agent when you can say what problem that addition solves. **Who should read it:** anyone spending longer constructing a prompt than describing the work.

### Decide what to change after a disappointing result

Suppose the agent reports that the site works on a phone, but Play is out of reach. Before rewriting the brief, find out what the agent could see and do. If it never opened the site, give it a working preview and a way to use the controls. If it opened the site but checked only the first card, make the awkward case part of the acceptance test. If it found the fault but had no authority to change the layout, reconsider the boundary.

Only one of those problems concerns the description of the desired result. Repeating the request more emphatically will do little for the other two. The useful change is the one that lets the agent complete the next attempt without the same intervention.

### What a persona adds

An elaborate prompt often survives the problem it was written to solve. If a model once needed detailed instructions to consider accessibility, try a recent task without the elaborate preamble and compare the results against the same checks.

Compare "Act as a world-class accessibility expert" with "Starting at the address bar, reach every game using the keyboard. Record where focus disappears and which game cannot be opened." The second instruction gives the AI a task and gives you a way to assess the answer.

A perspective can be useful. Ask what a first-time visitor would struggle with. Then watch a first-time visitor. The AI's suggestion gives you something to look for. It doesn't supply the visitor's experience.

### What a longer prompt buys you

There is useful detail and there is detail that specifies a method the agent could have chosen for itself. Compare three ways of asking for the same work.

**"Make the site accessible."** The purpose is clear enough. The scope, starting point and evidence expected are open. It is a reasonable opening to a discussion and a poor way of deciding that a job is complete.

**"Act as a senior accessibility consultant with twenty years of experience. Think carefully and work step by step. Produce a thorough audit."** This might improve the organisation of the answer. The agent still lacks the journey, the environment and the evidence you expect. It may produce an impressive report without opening the site.

**"On the local build, try to find and launch each game using only a keyboard. Repeat with the help open. Record the first action that fails in each journey, with a way to reproduce it. Leave changes for a separate pass."** This is narrower. It also makes the result useful to someone who has to fix the problem. A broader assessment is still needed before making a claim about accessibility.

Keep details a competent colleague could not infer. Include the old address a partner still uses, the fixture with the rare failure and the part of the site that must stay unchanged. Remove ceremony first. If the tool repeatedly makes the same avoidable mistake, add the smallest instruction or check that would prevent it and try the task again.

### Retest instructions when the model changes

[OpenAI's September 2026 guidance on prompts and skills for GPT-6 Astra](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) gives a useful example. A repository may tell every agent to read a long list of documents before making any change. A short note explaining when each document matters can give the model enough information to choose.

Try the same small task in two clean copies of the project, with the old instructions in one and the shorter version in the other. Keep permissions, project constraints and checks the same. Compare the changes and the work needed to get there. Repeat on a harder task before removing guidance shared by a team.

A model upgrade gives you a reason to repeat the trial. In December 2026 [OpenAI reported improvements in GPT-6.3 Astra's handling of project conventions and test failures](https://openai.com/index/introducing-gpt-6-3-astra/). To see whether that helps your project, try a previous task where the agent needed help getting the tests to run. Check that it actually ran them and left the assertions intact.

### Would another model help?

If the question is whether two lists contain the same games, compare the lists with a program. Ask a second model to suggest ways that comparison might be misleading if you want ideas. Perhaps two games share a title. Once you've decided what makes a game unique, put that rule in the comparison.

Subagents can also do independent pieces of work. [Lesson 9](file/c03b8f42-9e19) describes how to divide a job between them. Giving the same unsupported claim to several models and counting votes is a poor substitute for finding the evidence.

### What to ask of a second opinion

There is a way to waste two good models on the same faulty assumption. Give both a specification that describes the title as the unique key. Ask one to implement the filter and another to verify the implementation against the specification. They may agree perfectly. Neither was asked whether two games can have the same title.

Give the second agent a different question. "Inspect the catalogue for assumptions in this proposal which the data contradicts. Give a counterexample for each, or say which data you could not inspect." If independence matters, give it the evidence before the first recommendation. Ask it to propose a test that would fail if its concern were justified. Have the original agent run the test.

| Difficulty | First thing to add | Why it helps |
| --- | --- | --- |
| A calculation is suspect | A known example or separate calculation | The answer can be compared directly |
| A design appears to miss a use | An independent account of the visitor's task | It can expose an assumption common to the brief and the implementation |
| A system is unfamiliar | The relevant documentation and a working example | Both agents would otherwise have to guess |
| A change covers many independent areas | Separate investigations with named outputs | Each can inspect its own area thoroughly |
| The team disagrees about what to promise | A decision by the owner with the trade-offs in view | Additional opinions cannot confer authority |

Reading a second review costs time. If you get a long list of possible concerns, ask for the three most consequential ones, the conditions in which each would occur and the evidence for it. A review that identifies one reproducible error is often worth more than a catalogue of things that might be worth looking into.

## 4. Recognise the limits of your own judgement

**In plain terms.** Use conversation to understand unfamiliar work. Seek evidence outside that conversation when the cost of misplaced trust is high. **Who should read it:** anyone depending on a result they can't assess themselves.

In unfamiliar territory, a longer conversation can help you understand the alternatives well enough to choose between them. It can also make a mistaken answer sound increasingly persuasive. Identify what you can now establish independently and what still rests on the assistant's account.

Ask it to show a worked example whose answer you already know. Look for an independent source, try the result in a safe setting or ask a qualified colleague to review the consequential decision. If the stakes are high and you still can't check it, keep the result as a proposal.

### Build confidence on cases whose answers you know

A manager unfamiliar with the implementation can still construct useful cases. Take a past release where one entry vanished, one appeared twice and two were omitted deliberately. Give the agent the two published lists and the agreed exclusions. Keep the known explanation back. Ask which changes require investigation and what it cannot establish from the lists alone.

Look at both kinds of error. If it misses the duplicate, give it a check on counts as well as membership. If it reports the deliberate omissions as urgent failures, inspect whether the rule for exclusions was available in a form it could use. If it invents a reason for the missing entry, ask it to distinguish the evidence of absence from the explanation for it. The remedy depends on which failure you found.

A successful run buys confidence in a limited activity. Next time you may let it produce the initial comparison unattended. It says very little about whether it should decide that a game can be withdrawn. Write down the particular decision you are now willing to delegate. It is much easier to reconsider later than a general impression that the system has got quite good.

### Keep some chances to discover a mistake

If a person only looks at the cases the agent flags, they will learn a great deal about false alarms and almost nothing about mistakes the agent lets through. Periodically take a sample from the ordinary cases. Include one or two close to a boundary. Keep the sample small enough to examine properly.

Suppose a check labels 990 pictures good and ten suspect. A reviewer finds eight real problems among the ten. It would be a mistake to conclude that the check catches eight out of every ten faulty pictures. You know the fraction of its warnings that proved useful. You have yet to establish how many faults were present in the first place. Looking through some of the 990, or trying a collection with known faults, starts to answer the other question.

### When to take a decision back

A model can improve while the evidence for delegation weakens. An agent that used to run a browser now has access only to the source. A team has changed the catalogue format. A local tool is about to be used by another department. Or the work has moved from fixing a known problem to deciding whether a reported behaviour is a problem at all.

In each case keep the parts of the arrangement that still work. The agent can prepare a local repair even if it cannot demonstrate it. Ask someone with a browser to try the journey before accepting it. Giving a decision back to a person need not return all the work around it as well.

### A record worth keeping

For the next few jobs, note where you intervened and what changed as a result. Separate information the model could have found, a choice the model could reasonably have made, a decision that genuinely needed you and an error discovered only after the job ended. Each suggests a different improvement to the working arrangement.

Put the missing fact within reach. Delegate the reversible choice. Arrange the genuine decision earlier. For the late discovery, ask whether a repeatable check could have found it. This is a practical way of adapting to new models without rewriting the entire way you work each time one appears.

### Try it yourself

Choose a decision you usually reserve for yourself. Give the agent a complete job on a copy of the work, including authority to make that decision. Before it starts, write down the circumstances in which it should interrupt you. Compare those with the interruptions you actually received. Would a better check, a clearer limit or a different division of responsibility let the next job run further?
### Make your own call

```assignment
Decide who gets a seat

I have written down my answer. A hall has 40 seats. We have 36 confirmed guests and four staff who each need a seat. Two more people are on standby. Can we promise either of them a seat?

Give me your answer and the assumption it depends on. Then ask for my reasoning. Wait for my reply before you change one condition and ask me to decide again.
```

Account for all 40 seats. If an answer offers four places, find the group it overlooked. Now release two guest reservations. Can you explain why the decision changes without quoting the assistant?

In [Lee and colleagues’ survey of 319 knowledge workers](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/), greater confidence in AI was associated with less self-reported critical thinking. The survey cannot establish cause. Keeping your first answer gives you a way to notice when you defer to the assistant.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Reversibility | The previous state can be restored at an acceptable cost. | How hard would it be to put back? |
| Independent evidence | A check that doesn't rely on the original assertion being true. | What else would settle the question? |
| Scope of a change | Identify everything that depends on the altered behaviour. | What else uses this button style? |
| Missed case | A faulty item is accepted by the check. | What happens to the mistakes nobody points out? |
| Calibration | Adjust the responsibility delegated in response to observed performance. | Which decision has the agent earned the right to make next time? |

## Misconceptions to correct

### "A better prompt would have prevented this"

**True:** A clearer instruction might have helped.

**Misleading:** Some mistakes are cheaper to detect and mend than to anticipate.

**What to say:** Could the agent detect the failure itself?

### "A second opinion makes the answer independent"

**True:** Another model can notice a case the first overlooked.

**Misleading:** Both may share the same mistaken premise or rely on the same incomplete data.

**What to say:** Give the reviewer a way to find evidence against the proposal.

### "Giving it autonomy means letting it do everything"

**True:** Repeated interruptions can slow useful work.

**Misleading:** Preparing a change and putting it into effect can have very different consequences.

**What to say:** Prepare the change and wait for approval before releasing it.

## Glossary

| Term | Meaning |
| --- | --- |
| Autonomy | The freedom to make decisions and act within agreed limits. |
| Persona | A role or identity a prompt asks a model to adopt. |
| Subagent | Another agent given a portion of the work by the coordinating agent. |
| Reversibility | How far and how readily the effects of an action can be undone. |
| False alarm | A warning about a case that is actually acceptable. |
| Missed case | A failure that a check should have detected and let through. |
| Calibration | Matching confidence in a system to the evidence available for a particular use. |
