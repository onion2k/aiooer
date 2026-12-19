# Part 8: Trust and autonomy

2026-12-19 · Chris Neale

## About this part

This is the eighth of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 7 minutes, excluding the exercise.

Where a mistake is easy to spot and cheap to put right, it can cost more to anticipate it than to let the agent do the work and correct the result. That is a good reason to give the agent considerable freedom on some jobs. It also suggests how to recognise the jobs that deserve closer supervision.

The balance changes as the tools improve. A layout decision that once needed a person to inspect every attempt may be reasonable to delegate once the agent can open a browser and check the result for itself. [Part 5](file/c03b8f42-9e15) gave an example.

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

### When to stay involved

The question to ask before settling down to watch an agent work is what you could usefully notice now that would be expensive to discover at the end.

When the feel of a game is still in question, play the first version as soon as the controls work. Once the behaviour is agreed, the agent can spend time checking those controls at different screen sizes. You can leave it to run and look at the cases that failed.

## 2. Put extra effort where it can change the answer

**In plain terms.** Start with a straightforward explanation of the job. Add instructions, tools or another agent when you can say what problem that addition solves. **Who should read it:** anyone spending longer constructing a prompt than describing the work.

### What a persona adds

An elaborate prompt often survives the problem it was written to solve. If a model once needed detailed instructions to consider accessibility, try a recent task without the elaborate preamble and compare the results against the same checks.

Compare "Act as a world-class accessibility expert" with "Starting at the address bar, reach every game using the keyboard. Record where focus disappears and which game cannot be opened." The second instruction gives the AI a task and gives you a way to assess the answer.

A perspective can be useful. Ask what a first-time visitor would struggle with. Then watch a first-time visitor. The AI's suggestion gives you something to look for. It doesn't supply the visitor's experience.

### Retest instructions when the model changes

[OpenAI's September 2026 guidance on prompts and skills for GPT-6 Astra](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) gives a useful example. A repository may tell every agent to read a long list of documents before making any change. A short note explaining when each document matters can give the model enough information to choose.

Try the same small task in two clean copies of the project, with the old instructions in one and the shorter version in the other. Keep permissions, project constraints and checks the same. Compare the changes and the work needed to get there. Repeat on a harder task before removing guidance shared by a team.

A model upgrade gives you a reason to repeat the trial. In December 2026 [OpenAI reported improvements in GPT-6.3 Astra's handling of project conventions and test failures](https://openai.com/index/introducing-gpt-6-3-astra/). To see whether that helps your project, try a previous task where the agent needed help getting the tests to run. Check that it actually ran them and left the assertions intact.

### Would another model help?

If the question is whether two lists contain the same games, compare the lists with a program. Ask a second model to suggest ways that comparison might be misleading if you want ideas. Perhaps two games share a title. Once you've decided what makes a game unique, put that rule in the comparison.

Subagents can also do independent pieces of work. [Part 9](file/c03b8f42-9e19) describes how to divide a job between them. Giving the same unsupported claim to several models and counting votes is a poor substitute for finding the evidence.

## 3. Recognise the limits of your own judgement

**In plain terms.** Use conversation to understand unfamiliar work. Seek evidence outside that conversation when the cost of misplaced trust is high. **Who should read it:** anyone depending on a result they can't assess themselves.

In unfamiliar territory, a longer conversation can help you understand the alternatives well enough to choose between them. It can also make a mistaken answer sound increasingly persuasive. Identify what you can now establish independently and what still rests on the assistant's account.

Ask it to show a worked example whose answer you already know. Look for an independent source, try the result in a safe setting or ask a qualified colleague to review the consequential decision. If the stakes are high and you still can't check it, keep the result as a proposal.

### Try it yourself

Choose a decision you've always reserved for yourself. Let the AI make it on a copy of the work. Before looking, write down what would cause you to overrule it. Inspect the result and the evidence. Decide whether you want to delegate that choice again. Repeat the experiment when your tools change substantially.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Reversibility | The previous state can be restored at an acceptable cost. | How hard would it be to put back? |
| Independent evidence | A check that doesn't rely on the original assertion being true. | What else would settle the question? |

## Misconceptions to correct

### "A better prompt would have prevented this"

**True:** A clearer instruction might have helped.

**Misleading:** Some mistakes are cheaper to detect and mend than to anticipate.

**What to say:** Could the agent detect the failure itself?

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
