# Lesson 4: Research, ambition and expertise

2026-12-19 · Chris Neale

## About this lesson

This is the fourth of ten lessons in the Working with AI module. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 20 minutes, excluding the exercises.

The instruction to research a subject, understand it and build a brilliant example asks for three different things. The last is the easiest to ask for and the hardest to assess. Two people can agree that a game should be exceptional and disagree about whether a difficult first minute is a virtue or a fault.

### What lesson 4 gives you

[Lesson 3](file/c03b8f42-9e13) assumed that someone could describe the desired outcome well enough to recognise a good result. That is a considerable assumption. It is easy to ask for an excellent example of something you have never made. It is quite hard to say what would distinguish a good example from an accomplished imitation of a bad one.

This lesson covers three kinds of research. Research into the work that already exists stops the AI guessing about your circumstances. Research into other people's solutions gives it alternatives to consider. Research into the people who will use the result tells you which of those alternatives deserve much attention.

## 1. What research changes

**In plain terms.** Give the model material that can change the proposed solution. A page of references is of little use if the same proposal would have been made without opening any of them. **Who should read it:** everyone who asks an assistant to research a subject before doing the work.

### What the model has to go on

Ask an assistant to make a good home page for a collection of games. It can produce a plausible answer immediately. It has seen patterns for catalogues, games, navigation, headings and buttons in training. It has no particular reason to know that most visitors to this collection arrive on a link to a game, play it and then use the home page to choose a second one.

Give it that fact and the purpose of the page changes. A large introduction to the collection has less to do for a visitor who has just spent ten minutes playing. A way of finding another short game that uses the same controls may be valuable. If you have no evidence about where visitors arrive, keep both accounts of the visit in contention. It is quite possible to invent a very convincing audience while writing a brief.

[How an LLM works](file/590c1ae1-8bf3) explains why material supplied in the conversation changes the answer. In practice there is an important distinction between the model being familiar with a subject and the agent having examined a particular example for this job. Ask for the relevant detail. Which route into the site did the agent follow? Which version of the page did it see? What did it learn there that affected the proposal?

### Three places to start

| Question | Useful material | Weak substitute |
| --- | --- | --- |
| What can the site already do? | The current build, its source and a working example | A description of what the framework usually supports |
| How have others handled a difficult choice? | Two working examples that take different approaches under comparable conditions | A list of sites shortlisted for design awards |
| What are visitors trying to do? | Observations of visits, support questions and conversations with visitors | The assistant's account of what a typical visitor probably wants |

The order often matters. If the site has no preview footage, an afternoon spent studying film catalogues that rely on moving previews may produce an excellent proposal that you cannot afford to implement. Equally, discovering how much a preview helps might justify making the footage. Which question are you asking? How to use the material you have, or whether to invest in making more?

### When to give the agent the sources

If the question is how to apply an existing design system, supply the system, a page that uses it well and the parts of it relevant to this job. Searching for general advice on component design may actively get in the way. If the question is how to break out of a familiar approach, giving the agent only examples of your own work will tend to keep it there.

For a new problem, consider how much the agent could learn by trying the strongest idea it finds. Research that leads to a working example is often easier to judge than a long survey. Five sites that share a template give you five examples of the same decision. A library catalogue, a collection of short films and a games site might give you three quite different ways of helping a person choose something they cannot name.

```brief
Find out how a visitor could choose an unfamiliar game in under a minute. Study collections that solve a similar problem, including one outside games. Use what you learn to make a working local example with the existing games. Leave the published site alone.

Show the choice a visitor can now make, link to the examples you could inspect and explain which finding changed the design. Identify what still needs trying with a real visitor.
```

One legitimate answer is that the agent cannot inspect any of the examples. A sign-in page is evidence that an account is required. It tells you nothing about the screen beyond it. You can supply an authorised screenshot, look at a public demonstration, choose a different example or leave the question open. Giving the model a more impressive job title will not get it past a sign-in page.

## 2. Find out what makes a good example work

**In plain terms.** Ask the AI to study particular decisions in examples you admire. Look for something you can try in your own work. **Who should read it:** anyone whose first attempts all look much the same.

### What to look for in the research

A first attempt can be useful even when it falls well short of the ambition. It gives you something to compare with the examples the research turned up. In frontend work, build enough of the interface to make that comparison early, while changing the design is still cheap.

![Suppose you want someone to recognise an apple at a glance. The reference painting has a fine red wash and a distinctive outline. Shrink it to the size of a game icon, then take away the colour. Which decision still helps the player?](illustration/reference)

Imagine asking for research into how a game teaches someone to play without a page of instructions. A list of highly rated games tells you where to look. "They all have intuitive controls" tells you very little. Ask for an account of the first thirty seconds of play.

- What can the player see before they touch anything?
- Which action are they likely to try first? What happens if they do?
- When does the first decision with consequences arrive?
- How quickly can they try again if they get it wrong?

Ask which examples the AI could play, which it saw in recordings and which it only read about. A recording can tell you that an object flashed when the player pressed a key. It won't tell you how the controls felt to the person pressing it.

### Follow one claim back to the evidence

Suppose the research comes back with "short previews increase engagement". Ask which measure increased. More people opening a game, more people finishing a round and more people starting another one are quite different results. A preview might reduce the number of games opened because it helps people avoid games they would have abandoned quickly. That could be an improvement.

Work through one source in order.

1. **Find the claim.** Can the agent point to a passage, a table or an action in a recording that you can find yourself?
2. **Establish what was compared.** Was there an earlier version of the same site? Did the pictures and the order of the games change at the same time?
3. **Identify the people and the circumstances.** A finding about subscribers on a television may transfer poorly to visitors using a phone on a train.
4. **Write down the inference.** What extra assumption is needed to turn the observation into advice for this site?
5. **Find a cheap way to be wrong.** What could you try that would make you drop the proposal?

If the source turns out to be a product announcement saying that previews have been introduced, keep the narrower finding. A team considered them worth building. You still have a candidate design to try. You have lost the claim that they work.

### Independent sources

An article about a study, a newsletter quoting the article and a conference slide quoting the newsletter make three search results. They supply one observation. Follow the links until you reach the study or until the trail stops. If an article adds a worked example, keep it for the additional value it supplies. Counting the links overstates the evidence.

The same distinction applies to this guide. A model maker's report can tell you what it tested and which model it used. A practitioner can show you the brief, the output and what went wrong on a particular job. Neither can establish how much time your team will save next month. To answer that, keep a record of comparable jobs of your own, including the attempts you dropped.

### Who chooses what to try?

If the trial takes minutes on a local copy, the agent can select an approach, try it, discard it and bring back the comparison that proved useful. If trying it requires a week of somebody else's time or a change to the service people use, give the agent the investigation and recommendation as its whole assignment. The person who can make the commitment then has evidence on which to decide. The point at which research ends is determined by the cost of acting on it.

### What the research leaves for you to decide

In a [September 2026 conversation at the Computer History Museum](https://computerhistory.org/blog/in-conversation-with-boris-cherny-creator-of-claude-code/), Claude Code creator Boris Cherny discusses why engineers benefit from exploring design and other disciplines. A useful way to bring that curiosity to a brief is to ask the same question from two disciplines.

For the sailing game, ask what a graphic designer would change to make the wind easier to see. Then ask what a game designer would lose if the wind were always obvious. Take a prediction from each answer into the first trial. The designer's title in the question gives you a perspective to investigate. Watching a player tells you whether the prediction holds.

### Turn an observation into an experiment

Return to the sailing game in [lesson 1](file/c03b8f42-9e11). Suppose the research suggests that beginners need time to connect their first action with its effect. One way to try that idea is to start the boat on open water with the bend well ahead. Another is to keep the bend where it is and let the player steer before the boat starts moving.

Ask for both versions, with the same boat speed once under way. Watch a new player. Do they turn the wheel back and forth to see what happens? Do they realise they have control before they hit the bank? Their first few seconds will tell you more than a long debate about which introduction is more intuitive.

### Deep dive (optional): why a successful example can be poor evidence for a rule

Suppose every popular game in a small sample has a long introduction. There are at least three explanations. The introduction helps players. Players put up with it because they already know the series. Or the kind of game that attracts those players also happens to require a long introduction. Counting more examples selected for popularity may do very little to distinguish them.

Look for variation within the same example. Can a returning player skip the introduction? Does the game teach a second control differently from the first? Does the version on a small screen introduce the controls at a different point? These comparisons hold more of the surrounding design still. They suggest what the designers thought mattered. They still leave the effect on your players to be tried.

A particularly useful comparison is the point at which a technique fails. A caption above a boat works well on open water. Put the same caption over reeds blowing in the wind and it can obscure the very movement the player is meant to notice. If your proposed rule is "label the important thing", the exception may tell you where the label belongs. That is a more useful result than another example of a successful caption.

## 3. Use your expertise where it counts

**In plain terms.** Turn your reaction to an early attempt into a specific observation the AI can investigate. **Who should read it:** anyone who can tell something is wrong before they can explain why.

"The boat handles badly" tells the AI where to look. "When the player releases the key the boat stops turning so abruptly that it feels like a cursor" identifies the action, the effect and the reason it matters. The second account is much easier to investigate.

You've described the experience and given the AI room to investigate how the controls work. Ask it to explain the effect of a change before tuning ten things at once. If the result improves, you'll have an idea which change was responsible.

### What to do with "make it brilliant"

It is reasonable to set a high ambition at the beginning. It gives the agent licence to consider work beyond the minimum needed to satisfy a list of functions. The difficulty comes in deciding whether the second attempt is better than the first. Supply a comparison where two desirable qualities pull in different directions.

For the games site, imagine two proposals. One fills the first screen with a moving preview of the featured game. The other fits eight still pictures into the same space. The first conveys the pace of a particular game. The second lets a returning visitor recognise a title without scrolling. "More polished" will not settle the choice.

Ask the AI to make the strongest version of each proposal using the same titles and pictures. Start with a reason to prefer each one. Try the two tasks in turn. In the first, find yesterday's game. In the second, choose a game to play with a friend and explain what each person will be doing. Record where the visitor had to open a game just to find out what it was.

This is where much of the value of visual experience lies. An experienced designer may notice that all eight pictures have attracted attention equally, so that no title is particularly easy to find. The remedy might be to give the titles a fixed position. It might be to remove information. An instruction to make the pictures more striking could easily have the opposite effect.

### Give criticism in a form another person could act on

| First reaction | Observation worth passing on | A change worth trying |
| --- | --- | --- |
| The page is busy | When the pictures move, the eye keeps leaving the title being read | Hold the images still until the visitor chooses a preview |
| The game feels slow | The first visible response comes after the boat has turned a long way | Show the rudder moving on the first input |
| The design feels generic | With the name covered, the opening screen could belong to any catalogue | Use a still from an actual game to demonstrate the kind of play |
| The instructions are too long | The first action appears after three paragraphs about scoring | Let the player perform that action before explaining the score |

The middle column is often the most valuable contribution you can make. An agent can suggest several ways of addressing an observation. Once you give it only the remedy, it has very little reason to investigate whether something else is responsible. [Lesson 6](file/c03b8f42-9e16) follows the consequences of repeatedly prescribing a repair.

### Develop a judgement you can use again

Keep pairs of examples where a small difference changed your mind. Describe the difference in one sentence and keep the circumstances with it. "Show the rudder immediately, even if the boat takes a while to turn" separates feedback from physical movement. It is a principle you can try on a volume control that takes time to affect a remote speaker. "Make the boat faster" is of little use on the next job.

There is a limit to how much can be put into words. When two layouts both meet the requirements and you simply prefer one, choose it. Label it as a preference. Otherwise a model maintaining an instruction file may turn an aesthetic choice for one page into a rule applied to every future page.

### Look for a counterexample

It can be tempting to accept the AI's list of best practices as the research. Ask for one example that breaks the proposed rule successfully. A game about mastering difficult controls might quite deliberately put you into trouble immediately. What promise did it make to its players that your game didn't?

## 4. Work outside your discipline

**In plain terms.** When you can't judge the result directly, use the conversation to learn which questions to ask and where to find independent evidence. **Who should read it:** anyone relying on AI to do something they couldn't do alone.

The less familiar the subject, the more time it is worth spending on the conversation. Ask what the alternatives are, what could go wrong and how a practitioner would tell. Identify the decisions on which you still have to take the assistant's word. Those are the ones for which independent evidence is most useful.

### Learn enough to commission a small piece of the work

Suppose the game needs sound and the person directing it has never designed sound for a game. A long introduction to audio production is one possible use of the next hour. Another is to identify the first decision that cannot safely be left to the AI.

Ask for three versions of one event, the boat striking the bank. One should tell the player to change direction. One should make the impact amusing. One should make the boat feel heavy. Listen with the picture hidden, then with the game running. If all three are convincing in isolation but one is intolerable after five collisions, playing the game has exposed a requirement that the brief omitted.

Ask the AI for the words a sound designer would use to describe the differences you can hear. This gives you a vocabulary tied to an experience. It also gives you questions to take to a specialist. For example, how should the sound change when several impacts happen in quick succession? You can ask that without knowing how the sound is produced.

### Know what the trial cannot settle

You can judge whether a repeated sound becomes irritating. You may be unable to judge whether it will behave consistently across the devices the game supports. Make a list of the devices tried. Decide which untried case matters enough to borrow a device or ask someone else to try it. Where the unanswered question concerns somebody else's ability to use the product, include that person in the trial.

The same approach works for a report in a discipline you barely know. Ask for one worked row with a trace from the source to the displayed result. Change an input whose effect you understand. Have a practitioner inspect an example where the answer surprised you. Understanding one row does not qualify you to endorse the report. It makes the next conversation much more productive.

### When to stop researching

Stop when another example is unlikely to change the next experiment. If the last three sources all suggest showing a response as soon as the key goes down, try it. If two credible sources disagree because one assumes a physical keyboard and the other a touchscreen, try both devices. If they disagree about a fact that determines whether the work is feasible, settle the fact before building.

A short research note can be enough to carry the decision into implementation.

```file
Observed
A player can press the key again before seeing any change of direction.

Possible explanations
Input is lost, the response is delayed, or the early movement is too small to see.

Next trial
Record the key press and the first change of heading. Show the rudder moving as soon as input is accepted. Keep the turning speed fixed.

Still open
Does an immediate visual response help someone playing for the first time? Try the game with the indicator hidden and visible.
```

Notice what the note leaves out. There is no verdict that the input system is slow. The first measurement may show that the game had responded as quickly as it could and the only problem was that the player could not tell.

### Try it yourself

Choose one claim from a research summary. Ask for the original source, the passage or demonstration that supports it, and the inference the AI drew. Open the source. Write down the narrowest claim you can defend yourself. Then choose one change you can try on the strength of it.

If you can't inspect the evidence, mark the idea as a suggestion. For a reversible experiment that may be enough. [Lesson 8](file/c03b8f42-9e18) looks at decisions where a mistake would be harder to put right.
### Learn with hints

```assignment
Fix a formula you can explain

I have quantities in column A, unit prices in B and a discount rate of 10% in E1. I tried =A2*B2*(1-E1). It works in row 2 but copying it down gives a different discount.

Ask me what I think changed. Give one hint at a time and wait. Once I can explain the repair, give me a new problem with a fixed exchange rate. Keep the answer back until I have tried it.
```

Use a quantity of 2 and a price of 10 in two rows. Both totals should be 18. Change the discount to 20% and check that both become 16. Explain which reference must stay fixed. Close the chat before you try the exchange-rate example.

[Anthropic’s study of developers learning a new library](https://www.anthropic.com/research/AI-assistance-coding-skills) found lower immediate quiz scores in the group with AI assistance. This spreadsheet exercise borrows the idea of checking understanding separately from task completion. The study did not test this exercise.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Observation | Record behaviour under specified conditions. | What actually happened? |
| Hypothesis | Propose an explanation that makes a testable prediction. | If that's the reason, what should change on the next attempt? |
| Transfer | Check whether a finding depends on conditions that differ in the proposed use. | Would this still work on a phone? |
| Confounding | Two factors change together and either might account for the result. | Was it the preview that helped, or did the best games move to the top? |

## Misconceptions to correct

### "An ambitious brief guarantees an ambitious result"

**True:** It communicates your expectations.

**Misleading:** It leaves the AI to guess which qualities matter to you.

**What to say:** Show what makes a good example work.

### "Several sources recommend it, so the question is settled"

**True:** Similar results obtained independently deserve attention.

**Misleading:** Several articles may be repeating the same claim, or answering a different question.

**What to say:** How many separate observations are there, and what did they measure?

### "Only someone who could build it can judge it"

**True:** Practical knowledge can help diagnose a problem.

**Misleading:** Recognising the wrong feel and describing when it occurs can be just as valuable.

**What to say:** Describe what happens when you try it.

## Glossary

| Term | Meaning |
| --- | --- |
| Primary source | The original material behind a claim, such as a study, design record or the game itself. |
| Hypothesis | A possible explanation you can put to a test. |
| Inference | The conclusion drawn from an observation, including any assumptions needed to reach it. |
| Confounding | A difficulty in attributing an effect to one factor when another varies with it. |
| Counterexample | A case in which a proposed general rule gives the wrong answer. |
| Frontend | The part of an application a person sees and interacts with. |
