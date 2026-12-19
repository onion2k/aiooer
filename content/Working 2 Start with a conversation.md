# Part 2: Start with a conversation

2026-12-19 · Chris Neale

## About this part

This is the second of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 6 minutes, excluding the exercise.

[Part 1](file/c03b8f42-9e11) used a prototype to answer a question about an idea. An even cheaper way to discover what needs settling is to explain the idea to someone else. An AI assistant can ask about the parts you have left out, including the ones you had not realised needed a decision.

Take the word "simple". A designer may mean that the person using a feature has very few choices to make. A developer may mean that the feature takes very little code to implement. Both can agree on a simple solution and discover only when they see it that they meant different things.

## 1. Give the conversation a purpose

**In plain terms.** Explain what you're trying to do, point the AI at the relevant work and say which decisions are still open. **Who should read it:** anyone who's asked for an opinion and got a completed implementation back.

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

## 2. Make disagreement useful

**In plain terms.** Give the AI room to defend a decision and to change its mind when it finds a good reason. **Who should read it:** anyone who wants a second opinion.

Ask an assistant why it made a particular change and it may immediately offer to undo it. The question could mean that you suspect a mistake. It could equally mean that the assistant has found an approach you had not considered and you want to understand it.

Where this happens repeatedly, put a short instruction in the project guidance.

"Treat a question about a decision as a request for an explanation. Leave the work as it stands. Explain the evidence, the alternatives and the trade-offs. Acknowledge any mistake you find. If the original choice still makes sense, defend it."

### A question is not a change request

Suppose you ask why the games are in alphabetical order. A useful answer would explain that alphabetical order helps returning visitors find a familiar title, then ask what proportion of visitors have played before. Reordering the games by date would have answered neither question.

Check the assumption against repeat visits or ask a few readers. You can also ask which passage in the brief suggested that most players were returning visitors. If there isn't one, you have found a decision the AI took on your behalf.

### Check the explanation

When an explanation sounds convincing, ask what you could look at to establish whether it's right. An explanation offered after the event can be a plausible account of a decision. The change history, a measurement or an example can give you firmer ground.

## 3. Know when to move on

**In plain terms.** End the conversation with a decision about the next step. Leave room for the work itself to answer some questions. **Who should read it:** anyone who's spent a long time discussing a detail that would be easy to try.

### Try it yourself

Give the AI an idea in two sentences. Ask it to read whatever already exists, without editing it, and ask you one question at a time. After three answers, ask for a short account of what you've agreed, what it has inferred and what you can only settle by trying it.

Compare that account with your original two sentences. Correct one inference. Pick one uncertainty to leave open and ask for a plan that lets you see the effect of that choice early. [Part 3](file/c03b8f42-9e13) takes it from there.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Assumption | An unverified premise behind a design decision. | What has been taken for granted? Is it true? |
| Decision record | Capture the choice, rationale and evidence. | Write down the reason while it is fresh in your mind. |

## Misconceptions to correct

### "A good brief answers every question"

**True:** Clear constraints save wasted work.

**Misleading:** Some of the best questions only occur to you when someone else interprets the brief.

**What to say:** Which answers would change the design?

### "Changing its mind shows the AI listened"

**True:** A correction can be justified.

**Misleading:** Agreement alone tells you very little about the merits of either position.

**What to say:** What did you learn that changed your recommendation?

## Glossary

| Term | Meaning |
| --- | --- |
| Constraint | A limit the solution has to respect. |
| Inference | A conclusion drawn from the information available. |
