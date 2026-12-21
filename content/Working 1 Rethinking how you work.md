# Lesson 1: Rethinking how you work

2026-12-19 · Chris Neale

## About this lesson

This is the first of ten lessons in the Working with AI module. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 20 minutes, excluding the exercises.

[Practical AI](file/b4e9d0a7-3c81) introduced the tools. This module follows a piece of work from the first discussion of an idea to the point at which somebody else has to maintain it. The question throughout is where a person's judgement makes the most difference.

Consider a game that would take several evenings to write. Before giving up the evenings you would want some confidence that the game would be enjoyable. The best way to find out is to play it, which is precisely what you cannot do until you have written it.

If an AI can produce a playable version in an hour, the decision changes. You can try several ideas, discard most of them and spend the evenings on the one you kept playing after the trial was over.

### How to use this module

Suppose a visitor to a games site cannot find a game played yesterday. You could direct an assistant through adding a search box, adjusting the layout and writing a test. All three changes could be successful and the visitor could still be stuck. They remember a picture. The search box needs a title.

Give an agent the problem, access to the site and a way to try its work. It can investigate what visitors see, suggest a way forward, build a local version and try the journey for itself. You still have to settle what the site may remember about a visitor and judge whether somebody who has forgotten the name can now find the game.

[The checklist](file/c03b8f42-9e1a) follows five stages. Establish a shared understanding, agree the approach, enable the agent to work independently, exercise judgement and preserve what matters. A short job can go through all five in one conversation. On a longer job a discovery during testing may take you back to the original question.

### What lesson 1 gives you

There are three decisions here. Should you try the idea? What would constitute a fair trial? Having got an answer, should you spend any more time on it? They used to be much the same decision for a small piece of software. It often took most of the work of building it to find out whether you wanted it. Separating them changes which projects are worth starting and how many deserve finishing.

## 1. The work that was never commissioned

**In plain terms.** A saving on a job you already do is easy to see. Look also at the jobs you have been doing badly by hand because it never seemed worth writing the software to do them well. **Who should read it:** everyone, particularly people trying to work out what they would use a coding agent for.

### A piece of software with an audience of one

Suppose a team is moving a collection of games to a new site. There are 120 games. Pictures have been saved at different sizes over several years. Some contain the old site name. Some show a menu where a picture of the game in progress would be more useful. A few look identical because the interesting bit of the picture is outside the area the new site displays.

A familiar way to do the job is to open each game, look at the picture, make a note of anything wrong and move to the next one. After twenty games you have a second problem. You cannot remember whether two pictures were as alike as you thought. You go back to find the first one. You discover late in the job that several pictures which looked fine on their own look dreadful in a row.

There is a small piece of software that would help. Give it the folder and have it produce a single local page with the pictures in the order and at the sizes the new site uses. Put the file name under each picture. Add a switch between the original and the crop. You can now see the collection at once. You still have to make the interesting decisions about the pictures.

Before asking for it, consider the alternatives.

| Approach | What it makes easy | Where the work goes |
| --- | --- | --- |
| Open the files in an image browser | Start immediately, compare originals | Someone has to imagine the crop |
| Ask a model to identify bad pictures | Find obvious cases in a large collection | Define bad, then look for the cases it missed |
| Make the local page | Compare what visitors will see | Establish that the page really uses the site's crop |
| Build a review screen into the site | Repeat the exercise whenever a game arrives | Own a feature, its permissions and its maintenance |

For a single move the third approach is attractive. If the image browser already offers the right crop, use it. If a different person has to do this every Friday, the fourth deserves a hearing. The number of pictures has stayed the same throughout. The decision turns on what you need to see and how often you need to see it.

### Give the agent the job behind the job

A request to "review these pictures" invites the model to pass judgement on them. Sometimes the most valuable thing an agent can do is put the evidence in a form in which a person can exercise much better judgement in the same time. Try the following in a project with local sample data.

```brief
Produce a local view in which a reviewer can compare every game picture at the two sizes used by the site. Use the actual cropping rules. Choose the simplest way to do it and check the result against the site.

This is for a single review. Leave the originals and the live site alone. Each picture needs to be traceable to its file. Account for every entry, including the ones whose pictures fail to load.
```

The last sentence is doing more work than it might appear. A page made by finding all the pictures on disk can never show you a game for which there is no picture. A page made by starting with the list of games can. Look for this distinction whenever you ask an AI to find omissions. What is the independent list of things that ought to be there?

### What counts as a saving

Use some illustrative figures. At a minute per game the manual review takes two hours. It takes fifteen minutes of your time to explain the job and check the page, and half an hour to review the pictures. The agent also spends ten minutes working. If you wait for it, the job takes 55 minutes. If you can do useful work during those ten minutes, it still takes 55 minutes from start to finish but it occupies 45 minutes of your time. Neither figure is the time the agent took to write the code.

Now change the collection to twelve games. At the same rate the manual job takes twelve minutes. The fifteen minutes of explanation and checking already exceed that. There might still be a case for the page if seeing the pictures together changes the quality of the review. Make that case explicitly. Otherwise open the twelve files.

This calculation is useful even if the estimates are poor. It tells you which figure is worth finding out. If the agent takes an extra minute it makes little difference. If you spend the afternoon correcting the crop, it changes the answer entirely. Try two awkward pictures before committing to the rest.

## 2. What a prototype has to tell you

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

## 3. Design the trial before asking for the work

**In plain terms.** Decide what you would do differently after seeing the result. If every possible result leads to the same next step, you may be building a demonstration when you meant to run an experiment. **Who should read it:** anyone using a prototype to decide what to build.

### Three questions about the same boat

"Is it any good?" is a reasonable question at the end of an evening playing a game. It is quite a difficult one to give an agent as a brief. Consider three reasons for being disappointed with the sailing game.

1. Players cannot see the movement of the reeds.
2. They can see it but do not connect it with what the boat does.
3. They understand the connection and find making the correction uninteresting.

Increasing the contrast might help the first group. A short demonstration might help the second. Neither is likely to persuade the third group to play a second time. Ask for changes one at a time so that you can find out which difficulty you have.

Start with a stretch of water where the wind always changes at the same point. A repeatable change lets you compare attempts. Give the player one run without explaining the reeds. Afterwards ask what made the boat turn. Asking beforehand would have told them there was something to look for. Next make the wind explicit, perhaps with the arrow. Watch when the player begins to steer. Finally give them a choice of routes where knowing the wind affects which route to take.

Notice how the person doing the testing changes. An agent can establish that the wind changes, the reeds move in the right direction and a timely correction gets the boat round the bend. An agent given the game rules and the source code makes a poor substitute for a person seeing the bend for the first time. It already knows the answer to the question you are asking.

### Work backwards from the possible results

| Observation | A plausible explanation | Next decision |
| --- | --- | --- |
| The boat misses the bend even with the correct input at the earliest possible moment | The course cannot be sailed at that speed | Fix the course before testing the clue |
| People can explain the arrow but have never noticed the reeds | The clue is too easy to miss | Try a more conspicuous movement |
| People steer correctly only on the second run | They may be remembering the course | Change the direction of the wind on the next run |
| People steer correctly and choose to stop | The activity may offer too little choice | Try a different decision before adding more scenery |

These are possible explanations. In the last row, the player may simply have had to catch a train. The point of the table is to stop a single observation turning straight into a week of implementation.

### Deciding how real to make it

A prototype can be crude in one respect and exact in another. If you are choosing the controls, use the intended input device. Dragging with a mouse says little about whether a thumb obscures the next bend. If you are deciding whether the game deserves music, it is reasonable to play the same saved run twice with different soundtracks. You may learn more by preventing the player steering because the two runs then contain the same events.

The equivalent decision comes up in business software. An AI can produce a convincing dashboard with invented figures. It can answer the question "Can the manager find the overdue orders?" It cannot establish that the data held by three departments can be joined reliably. For that, take a small set of authorised records through the real joins, including a cancellation and a change of order number. A table of ten rows may tell you more than a complete dashboard.

### A brief for an experiment

```brief
The decision is whether to keep wind as something the player has to infer. Build one bend with a repeatable change of wind. Include a way to show its direction explicitly without changing the physics. Make it possible to restart at once.

Demonstrate a run that gets round the bend and one that misses it. Leave scoring, menus and further levels until after the trial. Say which conclusions require somebody to play it.
```

The brief constrains the comparison quite tightly. It leaves the implementation open. You might give much less direction if the question were "What interesting things could happen on a river?" In that case the value lies in seeing ideas you would never have specified. Ask for several short descriptions, then have the agent build the two whose play differs most. Three variations of the same drawing make for a poor exploration of three ways to play.

### Deep dive (optional): putting a value on the option to stop

Suppose finishing the game will take another ten hours of your time. A trial costs one hour and, for the sake of the example, has an even chance of revealing something that makes you drop the idea. If you would otherwise have built it regardless, running the trial takes an hour in every case and saves ten hours in half the cases. Over many such decisions you spend six hours on average instead of ten.

Change the starting position. You would otherwise have dropped the idea. The trial now costs you an hour and occasionally commits you to an enjoyable ten hours building something you would have missed. Calling that a loss of productivity because the time spent went up would be odd.

The option to wait for evidence before spending the rest has value only if you can exercise it. Promising the release, commissioning all the artwork or giving a customer a date before the trial can make stopping very difficult. Protect the decision in the way you describe the work to other people. Tell them what the trial will settle and when they will get an answer.

There is a cost on the other side. A crude implementation may persuade you to abandon a sound idea. A trial of a rhythm game with badly delayed sound is an expensive way of learning that timing matters. Ask which defect in the prototype could cause you to reject the very thing you are trying to assess. Fix that defect first.

## 4. Finish while you still care

**In plain terms.** Decide which loose ends stand between you and someone actually using the work. Give those jobs to the AI while you still have the appetite to judge the result. **Who should read it:** anyone with a folder full of nearly finished projects.

There's an awkward moment in a personal project when you've solved the interesting problem. You know you can do it. There's rather less incentive to spend Saturday morning getting the instructions to fit on a phone.

Ask the AI to take the route a new player would take. Start with a fresh browser, find the controls, play, lose and try again. Give it permission to mend the things that get in the way. Ask it to leave ideas for extra features on a separate list. A second level can wait. A player who can't start the first one is a reason to keep working.

### Separate the tedious work from the unfinished decisions

Make a short list of what remains on a project that has stalled. A useful test for each entry is whether someone else could recognise a satisfactory result without asking you anything. "Make all the links work" looks straightforward until one of the destinations has ceased to exist. "Write the instructions" looks subjective until you give the agent the controls and a player who has never used them.

| Outstanding job | Give the AI | Keep for a person |
| --- | --- | --- |
| Broken links | Check every destination, repair incorrect relative paths and list missing pages | Decide where to send readers when a page has been withdrawn |
| Instructions | Get from a fresh start to a second round using only the published instructions | Watch a newcomer try the same thing |
| Small screens | Find the first width at which each control becomes unusable and repair it | Decide whether the design still makes sense at that size |
| New ideas | Record what the suggestion would let a player do | Decide whether it belongs in this release |

This is one way AI helps people finish. Another is simply shortening the interval between having an idea and seeing the result. The person who can still remember exactly why a detail mattered on Friday evening may have to spend half of the following Saturday reconstructing the decision. A ten-minute task done while that knowledge is fresh can be worth considerably more than ten minutes saved later.

### When to leave it alone

A finished experiment and a finished product have different endings. For the experiment, write down the question, the answer and any doubt that would justify another trial. For the product, leave something another person can use and a way to find out when it stops working. For the local page of pictures, you may need only the list of games to fix. Decide which ending applies before the agent proposes the next round of work.

Time already spent has gone whichever choice you make. A nearly finished game can be worth abandoning if the remaining work is greater than the enjoyment you expect from it. Equally, an ugly prototype that friends keep asking to play may deserve considerably more effort than the polished one beside it. Ask what the next evening would buy in each case. That is the opportunity cost of continuing.

### Try it yourself

Pick an unfinished project. Before opening the editor, complete the sentence "Someone using this for the first time should be able to ...".

Give the agent that sentence, a working copy and the means to try the job. Leave it free to find and remove obstacles until it can demonstrate the whole journey. Reserve the decision to share the result. When it comes back, try the journey yourself. Did it solve the original problem? Which decisions, if any, needed you?

### Deep dive (optional): what to keep from a failed experiment

Suppose the arrow made the sailing game trivial and the reeds made it incomprehensible. You might abandon both implementations and keep a single design observation. Players need a clue about the wind before they reach the bend.

That observation is worth carrying into a fresh attempt. Keeping all the code can make you feel obliged to keep the bend, the boat and the reeds as well. The [GOV.UK guide to making prototypes](https://www.gov.uk/service-manual/design/making-prototypes) draws a useful distinction between the value of a prototype and the suitability of its code for a live service.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Experiment | Isolate the uncertainty that determines whether to invest further. | What would settle the question? |
| Completion criterion | Specify an observable end state. | How will you know when to stop? |
| Opportunity cost | Compare the expected benefit with the best alternative use of the same resource. | What else could you do with the evening? |
| Fidelity | Preserve the behaviour the experiment depends on. | Get the steering right. The trees can wait. |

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
| Opportunity cost | The value of the best alternative you give up by making a choice. |
| Sunk cost | Time or money already spent that the next decision cannot recover. |
| Fidelity | How closely a trial reproduces the relevant part of the real experience. |
| Option value | The benefit of retaining a choice until more is known. |
