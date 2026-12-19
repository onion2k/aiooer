# Part 4: Research, ambition and expertise

2026-12-19 · Chris Neale

## About this part

This is the fourth of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 6 minutes, excluding the exercise.

The instruction to research a subject, understand it and build a brilliant example asks for three different things. The last is the easiest to ask for and the hardest to assess. Two people can agree that a game should be exceptional and disagree about whether a difficult first minute is a virtue or a fault.

## 1. Find out what makes a good example work

**In plain terms.** Ask the AI to study particular decisions in examples you admire. Look for something you can try in your own work. **Who should read it:** anyone whose first attempts all look much the same.

### What to look for in the research

A first attempt can be useful even when it falls well short of the ambition. It gives you something to compare with the examples the research turned up. In frontend work, build enough of the interface to make that comparison early, while changing the design is still cheap.

Imagine asking for research into how a game teaches someone to play without a page of instructions. A list of highly rated games tells you where to look. "They all have intuitive controls" tells you very little. Ask for an account of the first thirty seconds of play.

- What can the player see before they touch anything?
- Which action are they likely to try first? What happens if they do?
- When does the first decision with consequences arrive?
- How quickly can they try again if they get it wrong?

Ask which examples the AI could play, which it saw in recordings and which it only read about. A recording can tell you that an object flashed when the player pressed a key. It won't tell you how the controls felt to the person pressing it.

### What the research leaves for you to decide

In a [September 2026 conversation at the Computer History Museum](https://computerhistory.org/blog/in-conversation-with-boris-cherny-creator-of-claude-code/), Claude Code creator Boris Cherny discusses why engineers benefit from exploring design and other disciplines. A useful way to bring that curiosity to a brief is to ask the same question from two disciplines.

For the sailing game, ask what a graphic designer would change to make the wind easier to see. Then ask what a game designer would lose if the wind were always obvious. Take a prediction from each answer into the first trial. The designer's title in the question gives you a perspective to investigate. Watching a player tells you whether the prediction holds.

### Turn an observation into an experiment

Return to the sailing game in [part 1](file/c03b8f42-9e11). Suppose the research suggests that beginners need time to connect their first action with its effect. One way to try that idea is to start the boat on open water with the bend well ahead. Another is to keep the bend where it is and let the player steer before the boat starts moving.

Ask for both versions, with the same boat speed once under way. Watch a new player. Do they turn the wheel back and forth to see what happens? Do they realise they have control before they hit the bank? Their first few seconds will tell you more than a long debate about which introduction is more intuitive.

## 2. Use your expertise where it counts

**In plain terms.** Turn your reaction to an early attempt into a specific observation the AI can investigate. **Who should read it:** anyone who can tell something is wrong before they can explain why.

"The boat handles badly" tells the AI where to look. "When the player releases the key the boat stops turning so abruptly that it feels like a cursor" identifies the action, the effect and the reason it matters. The second account is much easier to investigate.

You've described the experience and given the AI room to investigate how the controls work. Ask it to explain the effect of a change before tuning ten things at once. If the result improves, you'll have an idea which change was responsible.

### Look for a counterexample

It can be tempting to accept the AI's list of best practices as the research. Ask for one example that breaks the proposed rule successfully. A game about mastering difficult controls might quite deliberately put you into trouble immediately. What promise did it make to its players that your game didn't?

## 3. Work outside your discipline

**In plain terms.** When you can't judge the result directly, use the conversation to learn which questions to ask and where to find independent evidence. **Who should read it:** anyone relying on AI to do something they couldn't do alone.

The less familiar the subject, the more time it is worth spending on the conversation. Ask what the alternatives are, what could go wrong and how a practitioner would tell. Identify the decisions on which you still have to take the assistant's word. Those are the ones for which independent evidence is most useful.

### Try it yourself

Choose one claim from a research summary. Ask for the original source, the passage or demonstration that supports it, and the inference the AI drew. Open the source. Write down the narrowest claim you can defend yourself. Then choose one change you can try on the strength of it.

If you can't inspect the evidence, mark the idea as a suggestion. For a reversible experiment that may be enough. [Part 8](file/c03b8f42-9e18) looks at decisions where a mistake would be harder to put right.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Observation | Record behaviour under specified conditions. | What actually happened? |
| Hypothesis | Propose an explanation that makes a testable prediction. | If that's the reason, what should change on the next attempt? |

## Misconceptions to correct

### "An ambitious brief guarantees an ambitious result"

**True:** It communicates your expectations.

**Misleading:** It leaves the AI to guess which qualities matter to you.

**What to say:** Show what makes a good example work.

### "Only someone who could build it can judge it"

**True:** Practical knowledge can help diagnose a problem.

**Misleading:** Recognising the wrong feel and describing when it occurs can be just as valuable.

**What to say:** Describe what happens when you try it.

## Glossary

| Term | Meaning |
| --- | --- |
| Primary source | The original material behind a claim, such as a study, design record or the game itself. |
| Hypothesis | A possible explanation you can put to a test. |
