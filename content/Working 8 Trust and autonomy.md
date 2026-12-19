# Part 8: Trust and autonomy

2026-12-19 · Chris Neale

## About this part

My starting point is to trust the AI to do a good job. In much of the work I do, fixing a mistake is trivial. I can spend longer trying to anticipate everything that might go wrong than it would take to put it right.

I'm increasingly prepared to let the AI make decisions. The models I've been using have got better at that. How much freedom I give them still depends on the work.

## 1. Decide where you need to be involved

**In plain terms.** Look at how quickly you'll notice a mistake and what it would take to put it right. Those are separate questions. **Who should read it:** Anyone deciding whether to watch an AI work or go and do something else.

A poor colour choice in a local preview is easy to see and easy to change. A missing game in a catalogue of hundreds is just as easy to restore, once someone notices. A message sent to the wrong people might be obvious immediately and impossible to recall.

| Can you detect a mistake? | Can you undo it? | A sensible starting point |
| --- | --- | --- |
| Easily | Easily | Let the AI decide, then inspect the result |
| With difficulty | Easily | Invest in a comparison or check before leaving it to run |
| Easily | With difficulty | Review the proposed action before it takes effect |
| With difficulty | With difficulty | Keep the work in a trial environment and involve someone able to assess it |

An AI can have considerable freedom to prepare a change and very little freedom to apply it. You can ask it to design, build, test and refine a site locally while keeping the decision to publish entirely yours.

### From my own experience

Sometimes I watch the AI working. Sometimes I leave it to get on with the job. I haven't made a rule of it. One question I find interesting is whether I'd spot something important now that would be expensive to discover at the end.

If we're still trying to get the feel of a game right, I might play the first version as soon as it exists. Once we've agreed how it should feel, the AI can spend some time checking the controls at different screen sizes without my company.

## 2. Put extra effort where it can change the answer

**In plain terms.** Start with a straightforward explanation of the job. Add instructions, tools or another agent when you can say what problem that addition solves. **Who should read it:** Anyone spending longer constructing a prompt than describing the work.

### A habit worth reconsidering

I see people putting a lot of effort into elaborate prompts and assigning the AI a succession of expert personalities. With the models I use now, I rarely see a reason to start there.

Compare "Act as a world-class accessibility expert" with "Starting at the address bar, reach every game using the keyboard. Tell me where focus disappears and which game you couldn't open." The second instruction gives the AI a task and gives you a way to assess the answer.

A perspective can be useful. Ask what a first-time visitor would struggle with. Then watch a first-time visitor. The AI's suggestion gives you something to look for. It doesn't supply the visitor's experience.

### Would another model help?

If the question is whether two lists contain the same games, compare the lists with a program. Ask a second model to suggest ways that comparison might be misleading if you want ideas. Perhaps two games share a title. Once you've decided what makes a game unique, put that rule in the comparison.

Subagents can also do independent pieces of work. [Part 9](file/c03b8f42-9e19) describes how I use them. Giving the same unsupported claim to several models and counting votes is a poor substitute for finding the evidence.

## 3. Recognise the limits of your own judgement

**In plain terms.** Use conversation to understand unfamiliar work. Seek evidence outside that conversation when the cost of misplaced trust is high. **Who should read it:** Anyone depending on a result they can't assess themselves.

In unfamiliar territory I ask more questions. I may end up relying on the AI because I can't check the work myself. There's a difference between being satisfied with the explanation and being able to establish that the answer is right.

Ask it to show a worked example whose answer you already know. Look for an independent source, try the result in a safe setting or ask a qualified colleague to review the consequential decision. If the stakes are high and you still can't check it, keep the result as a proposal.

### Try it yourself

Choose a decision you've always reserved for yourself. Let the AI make it on a copy of the work. Before looking, write down what would cause you to overrule it. Inspect the result and the evidence. Decide whether you want to delegate that choice again. Repeat the experiment when your tools change substantially.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Reversibility | The previous state can be restored at an acceptable cost. | How hard would it be to put back? |
| Independent evidence | A check that doesn't rely on the original assertion being true. | How else could we find out? |

## Misconceptions to correct

### ""A better prompt would have prevented this""

**True:** A clearer instruction might have helped.

**Misleading:** Some mistakes are cheaper to detect and mend than to anticipate.

**What to say:** Can we give it a way to see the failure itself?

### ""Giving it autonomy means letting it do everything""

**True:** Repeated interruptions can slow useful work.

**Misleading:** Preparing a change and putting it into effect can have very different consequences.

**What to say:** Go ahead with the work. Bring the release decision back to me.

## Glossary

| Term | Meaning |
| --- | --- |
| Autonomy | The freedom to make decisions and act within agreed limits. |
| Persona | A role or identity a prompt asks a model to adopt. |
| Subagent | Another agent given a portion of the work by the coordinating agent. |
