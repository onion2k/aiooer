# Part 2: Start with a conversation

2026-12-19 · Chris Neale

## About this part

This is the second of ten parts in the Working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 20 minutes, excluding the exercises.

[Part 1](file/c03b8f42-9e11) used a prototype to answer a question about an idea. An even cheaper way to discover what needs settling is to explain the idea to someone else. An AI assistant can ask about the parts you have left out, including the ones you had not realised needed a decision.

Take the word "simple". A designer may mean that the person using a feature has very few choices to make. A developer may mean that the feature takes very little code to implement. Both can agree on a simple solution and discover only when they see it that they meant different things.

### What part 2 gives you

The useful result of a conversation can be a better question, a decision, an example or a piece of work small enough to try. This part shows how to recognise which one is missing. It uses an example that recurs through the module, a site on which people choose a game to play. The conversations are worked examples. The questions a reader asks of the answers matter more than the exact words of the prompts.

## 1. Give the conversation a purpose

**In plain terms.** Explain what you're trying to do, point the AI at the relevant work and say which decisions are still open. **Who should read it:** anyone who's asked for an opinion and got a completed implementation back.

### Why a short request can go a long way in the wrong direction

Take a request to add recent games to a home page. A competent agent can look up the date each game was published, sort the list and put the latest six first. It may find that the site already stores dates, that the list has a suitable component and that all the tests pass. The result can be entirely consistent with the request.

The person who asked may have meant the games a particular visitor played most recently. The work now involves deciding what constitutes a play, whether to remember it between visits, what happens on a shared computer and whether the feature works across devices. None of those questions arose during the first implementation. The agent had a perfectly workable interpretation of the word "recent".

People working together acquire a great deal of common knowledge incidentally. Somebody who heard the complaint that led to the request knows it was about a child trying to get back to a game played yesterday. An agent that sees only the ticket title cannot recover that conversation by reading more code. In fact, finding a publication date already available makes the wrong interpretation particularly easy to implement.

Give the agent the observation which occasioned the request. "A returning visitor remembers playing a game yesterday, has forgotten the title and cannot find it again." That one sentence rules out a great deal of work. It also leaves open whether to store a history at all. Perhaps the visitor remembers the picture and could pick it out of a gallery.

### Who has the missing information?

| Uncertainty | Where to look first | Why |
| --- | --- | --- |
| Does each game have a stable identifier? | The catalogue and the code that reads it | The agent can establish this without interrupting anyone |
| Is the site meant to recognise people across devices? | The person responsible for the service | A capability can be technically easy and still be outside the purpose of the service |
| Can a child recognise the game from a picture? | A trial with someone who has played it | Neither the author nor the model can settle this by assertion |
| Does opening the instructions count as playing? | The reason for offering a way back | That is a decision about the meaning of the feature |
| How many entries fit on a small screen? | A rendered example with real titles | The answer depends on the design, the words and the reader's settings |

Ask the AI to make this distinction itself. "Look up the things the project can tell you. Bring back the decisions that need an owner. Suggest a cheap trial for anything neither of those can settle." This avoids two common wastes of time. The agent asks you for facts it could have found, or it spends a very long time looking for a decision nobody has made.

### An example from this guide

The request that started this module can be paraphrased in two sentences.

"Add a section about working with AI to this guide. Read the code first, then discuss what the section should cover before making changes."

Reading the existing material matters. The guide already has parts on [AI chat](file/b4e9d0a7-3c81), [agentic work](file/1d8f42a6-b93e) and [AI in a team](file/3e89a4fc-a0bc). A reasonable interpretation of the request would have covered all three again.

The first question was whether the new material belonged in Practical AI or in a module of its own. The answer settled both the scope and the approach. The new module would draw on experience of doing the work, leaving the explanations of the tools to Practical AI.

A second question exposed a distinction worth teaching. Is the purpose of the conversation to help the AI understand what you want, or to help you work it out? Both happen. Explaining an idea makes you put it into words. The questions that follow show which of those words leave room for different interpretations.

### Ask for a question that matters

"Ask about anything unclear in the brief" can give you a long questionnaire. Try asking which unanswered question would make the biggest difference to the proposed work. Then ask what the AI would do differently depending on your answer.

Suppose the brief is "Make it easier to find a game." Are people returning to a favourite whose name they know, or choosing something new for a five-minute break? The first answer might suggest recent games and search. The second suggests showing playing time and a glimpse of the action. You can now have a useful conversation about who visits the site.

In [Matt Pocock's walkthrough of a feature from discussion to review](https://www.aihero.dev/watch-me-ship-a-21-000-line-feature-with-mattpocock-skills~ez95n) in November 2026, a question about a thumbnail editor comes down to whether it contains a diagram or a copy of the diagram at a particular moment. One way to settle that distinction is to ask what should happen to yesterday's thumbnail when somebody changes the diagram today.

Try this with a term in your own brief.

"Find a word in the brief that could mean two different things. Give an example where the two meanings would lead to different behaviour. Ask which behaviour is wanted before choosing how to store the data."

## 2. Work through an example together

**In plain terms.** A concrete case gives both parties something to disagree about. Change one detail at a time until you can say which differences matter. **Who should read it:** anyone who regularly discovers missing requirements after the first demonstration.

### The first exchange

**Reader.** "People have trouble finding games they enjoyed on an earlier visit. Read how the site opens a game and how it records progress. Leave the files alone. What decision would most affect the amount of work involved?"

**Assistant.** "Should a game played on a laptop appear when the visitor comes back on a phone? The site has no accounts. If the answer is yes, there has to be some way of connecting the two visits."

**Reader.** "The complaint came from people using the same tablet on successive days. Limit this to that tablet."

**Assistant.** "Two people share the tablet. Should each see what the other played?"

That last question changes the conversation. "Same tablet" settled the engineering question about synchronisation and exposed a different question about who the feature is for. A second person might welcome a row of games recently played by the family. They might be surprised by a heading that says "Your games". If the history is private, showing it to the next person is a much more serious error than choosing a poor heading.

### Use an answer to reduce the scope

**Reader.** "Assume the device is shared. Don't keep an automatic record of what anybody plays. Could visitors choose a game to keep?"

**Assistant.** "Offer a way to save the game on this device and remove it again. The list would be visible to anyone using this browser. That leaves the original problem unsolved for visitors who don't think to save a game."

Here the assistant has earned its keep by pointing out the consequence of the proposed solution. It is easy to agree on a good design for saving favourites and forget that the request came from people who had already forgotten a title. Go back to the complaint.

**Reader.** "Show two ways back. Try a gallery with large, distinctive pictures and a small set of saved games above it. Explain that saved games are visible on this device. Use sample data only. The question for the trial is whether someone who saved nothing can still find yesterday's game."

Notice what has happened to the original request. It has become a test of the ordinary catalogue, with a possible additional convenience for returning visitors. Asking the assistant to "implement recent games following best practice" would have concealed almost all of this.

### Ask for examples at the boundary

Once a word has an agreed meaning, look for the nearest case where it ceases to apply. A saved game could mean a bookmark or a saved position in a game. Have the agent write three short examples in the language a visitor would use. Include an example the feature deliberately does not support.

| Action | What the visitor can expect in this trial |
| --- | --- |
| Choose to keep a game, close the page and return in the same browser | The title is easy to find while the browser still holds the list |
| Reach level four and keep the game | The title is kept. Progress is a separate feature |
| Open the same address in another browser | The list does not travel with the address |

A team may decide that the second row makes the word "save" unusable. Good. Changing the wording now costs a few seconds. Having users discover the distinction by losing a position they thought they had saved is considerably worse.

### One question at a time or all at once?

A sequence of questions is useful when the second question depends on the first answer. Had the answer about the phone been yes, the conversation about the shared tablet would have gone differently. Asking twenty questions up front would have made the reader design several features that were about to disappear.

A list works better when the answers are independent and already available. If a release note needs the version, the release date, the name of the owner and the support address, ask for them together. A third possibility is to let the agent proceed on stated assumptions. Use that when changing the answer is cheap. Let it pick illustrative game titles. Do not let it assume permission to retain a visitor's history.

The easiest way to see whether a question is worth answering is to ask for the two courses of action that depend on the answer. If both courses are the same, postpone the question.

## 3. Make disagreement useful

**In plain terms.** Give the AI room to defend a decision and to change its mind when it finds a good reason. **Who should read it:** anyone who wants a second opinion.

Ask an assistant why it made a particular change and it may immediately offer to undo it. The question could mean that you suspect a mistake. It could equally mean that the assistant has found an approach you had not considered and you want to understand it.

Where this happens repeatedly, put a short instruction in the project guidance.

"Treat a question about a decision as a request for an explanation. Leave the work as it stands. Explain the evidence, the alternatives and the trade-offs. Acknowledge any mistake you find. If the original choice still makes sense, defend it."

### A question is not a change request

Suppose you ask why the games are in alphabetical order. A useful answer would explain that alphabetical order helps returning visitors find a familiar title, then ask what proportion of visitors have played before. Reordering the games by date would have answered neither question.

Check the assumption against repeat visits or ask a few readers. You can also ask which passage in the brief suggested that most players were returning visitors. If there isn't one, you have found a decision the AI took on your behalf.

### Check the explanation

When an explanation sounds convincing, ask what you could look at to establish whether it's right. An explanation offered after the event can be a plausible account of a decision. The change history, a measurement or an example can give you firmer ground.

### Agreement, disagreement and the evidence for either

A model that agrees too readily with the position suggested by the user is often described as sycophantic. The effect is particularly unhelpful when you want a second opinion. "Wouldn't a search box be better?" supplies the assistant with both an option and a fairly strong indication of which way you hope the answer will go.

Try an exchange that obliges both proposals to meet the same test.

```brief
Compare search with a gallery for two visitors. One knows the exact title. The other remembers only a red boat in a river. Describe the steps each would take with each design. Identify the case where your preferred design does worst. Leave the files as they are.
```

The assistant may recommend both. That is a reasonable suggestion if there is room on the page and both functions already exist. Ask which one it would keep if only one could ship and what information would change the choice. You now have a prediction you can investigate. How many people who cannot find a game know its title?

Asking the AI always to disagree has much the same defect as asking it to confirm an idea. You have decided which answer you want before the evidence arrives. Reward a justified change of mind by following up the evidence. If it maintains its position, ask what test would distinguish the two accounts.

### Deep dive (optional): three different meanings of why

Suppose a new filter removes games whose controls are unknown. "Why did you hide them?" can ask three different questions.

- **What made it happen?** Follow one entry through the code. Does it have a controls field? Which comparison excluded it? Ask for a reproducible example.
- **Where was the decision made?** Look for the agreed behaviour in the brief, a test, a design note or the discussion. If it cannot be found, record the assumption as an assumption.
- **What is the case for keeping it?** Compare the errors a visitor would experience with each rule. A filter promising games known to work ought to exclude unknowns. A catalogue of all games ought to include them.

The same fluent paragraph can sound as if it answers all three. A persuasive argument for the rule tells you nothing about whether anyone agreed it. A line of code explains what executed and tells you very little about whether it was a good idea. Ask for the sort of evidence appropriate to the question. An assistant's account of why it produced an answer is itself another answer. You cannot use it as a recording of the computation that produced the first one.

There is a practical consequence for long discussions. When the reason matters, record it at the time of the decision, with the example that settled it. Later readers can challenge the example. They need never guess which of several retrospective explanations was the one that mattered.

## 4. Know when to move on

**In plain terms.** End the conversation with a decision about the next step. Leave room for the work itself to answer some questions. **Who should read it:** anyone who's spent a long time discussing a detail that would be easy to try.

### Decide what still needs a conversation

The useful test of shared understanding is whether the agent can handle a case you did not discuss. In the tablet example a visitor removes a title from the saved list. Should it disappear from the gallery too? If the agent understands that the gallery lets anyone rediscover a game, it has enough information to keep the title there. If it proposes deleting the game, go back to what the two lists mean.

Now imagine the agent discovers a way to recognise visitors across devices. The team explicitly limited the work to a shared tablet. That decision remains yours. Give the agent room to settle the first question and a reason to bring the second one back. This is how a conversation saves interruptions later.

### Read the conversation back as a short brief

An assistant can repeat your words accurately and attach quite different meanings to them. Ask it to describe what a person will be able to do tomorrow that they cannot do today. Then ask what the person might reasonably expect to do that will still be impossible. Read the second answer as carefully as the first.

A useful handover from the tablet conversation might read as follows.

```file
Problem
A returning visitor remembers the appearance of a game and has forgotten its title.

Agreed for the trial
Show a gallery on the shared tablet. Give visitors a way to mark a title for later. Use invented entries. Keep the trial local.

Outside the trial
No account, automatic play history, saved position or exchange of data between devices.

Still to find out
Can a person who did nothing special yesterday recognise the game today? Compare the current list with the gallery using the same titles.
```

A transcript is useful if the next person needs to see the alternatives. A brief is better if they need to act. Keep the decision about the shared tablet in both. Leave out the lengthy discussion about how many items a history should hold once the decision is to keep no history.

### When to skip the discussion

If the request is to correct a misspelt title in one known place, give the correct spelling and ask for the change. If the misspelling is also in a public address that readers have bookmarked, a question about preserving the old address is worth asking. It is the consequence of the ambiguity that justifies the interruption. Counting the number of lines to change will miss this distinction.

A good reason to end a discussion is that the next disagreement can be settled more cheaply by seeing a result. Once the tablet and the trial are agreed, further speculation about the size of the pictures is unlikely to help. Ask for one row at actual size, including the longest title. The next conversation will be about something both parties can see.

### Try it yourself

Describe a recent complaint in two sentences. Give the agent access to the current work and leave it to establish the facts. Discuss the choice that would make the greatest difference to the result. Let it challenge the proposed solution.

Ask the agent to describe the outcome, a case it can resolve independently and a decision it would bring back. If its account surprises you, look for the missing fact or disagreement. When you can both recognise success, [part 3](file/c03b8f42-9e13) shows how to agree the approach.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Assumption | An unverified premise behind a design decision. | What has been taken for granted? Is it true? |
| Decision record | Capture the choice, rationale and evidence. | Write down the reason while it is fresh in your mind. |
| Boundary case | Vary one condition until the expected behaviour changes. | What happens if somebody else uses the same tablet? |
| Sycophancy | A model favours the user's stated position over a better supported answer. | Did the evidence change or did the question give away the answer you wanted? |

## Misconceptions to correct

### "A good brief answers every question"

**True:** Clear constraints save wasted work.

**Misleading:** Some of the best questions only occur to you when someone else interprets the brief.

**What to say:** Which answers would change the design?

### "A more detailed request would have prevented the misunderstanding"

**True:** A missing fact can make the answer wrong.

**Misleading:** Five paragraphs about the layout of a list can leave it entirely unclear whose list it is.

**What to say:** Give the example that made someone ask for the feature.

### "Changing its mind shows the AI listened"

**True:** A correction can be justified.

**Misleading:** Agreement alone tells you very little about the merits of either position.

**What to say:** What did you learn that changed your recommendation?

## Glossary

| Term | Meaning |
| --- | --- |
| Constraint | A limit the solution has to respect. |
| Inference | A conclusion drawn from the information available. |
| Sycophancy | A tendency to agree with the user even when the evidence points elsewhere. |
| Boundary case | An example close to the point where the correct behaviour changes. |
| Synchronisation | Keeping copies of information in step as they change. |
| Brief | A short statement of the problem, the intended outcome and the constraints. |
