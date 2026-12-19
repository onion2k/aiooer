# Part 2: Start with a conversation

2026-12-19 · Chris Neale

## About this part

I used to jump straight in and ask AI to build something. These days I usually start by having a conversation. I often have a good idea of what I want. Having to explain it, and having someone ask me questions about it, improves the idea.

Take the word "simple". I might mean that the person using a feature has very few choices to make. You might mean that the person building it has very little code to write. We can agree on a simple solution and still be talking about quite different things. I'd like to find that out before either of us starts work.

## 1. Give the conversation a purpose

**In plain terms.** Explain what you're trying to do, point the AI at the relevant work and say which decisions are still open. **Who should read it:** Anyone who's asked for an opinion and got a completed implementation back.

### From my own experience

This is how I started work on the module you're reading.

"Let's update the documentation on this website to add a new section about working with AI. Read the code first, then we can chat about what to add."

There was a reason to read the code. There's already a part on AI chat, another on agents and another on AI in a team. A perfectly reasonable response to "write a section about working with AI" could have covered all three again.

The AI came back with a choice. Should this be part of Practical AI or a module of its own? I knew the answer as soon as I saw the question. I wanted a standalone module drawing on my own experience. Neither of those things was in the original request.

The more interesting question came a little later. Was I having the conversation to help the AI understand what I wanted, or to work out what I wanted myself? Both. That answer became the subject of this part.

### Ask for a question that matters

"Ask me anything you need to know" can give you a long questionnaire. Try asking which unanswered question would make the biggest difference to the proposed work. Then ask what the AI would do differently depending on your answer.

Suppose the brief is "Make it easier to find a game." Are people returning to a favourite whose name they know, or choosing something new for a five-minute break? The first answer might suggest recent games and search. The second suggests showing playing time and a glimpse of the action. You can now have a useful conversation about who visits the site.

## 2. Make disagreement useful

**In plain terms.** Give the AI room to defend a decision and to change its mind when it finds a good reason. **Who should read it:** Anyone who wants a second opinion.

One of the things I find most frustrating is asking why the AI has done something and watching it immediately undo it. I might have spotted a mistake. I might equally be about to learn something.

Here's an instruction you can adapt.

"When I ask why you did something, explain the decision before making any changes. Tell me what you based it on and which alternatives you considered. If you find a mistake, say so. If you still think you're right, explain why. Challenge my assumptions too."

### A question is not a change request

Imagine you ask why the games are in alphabetical order. A useful reply might be "I assumed people came back looking for a title. Alphabetical order keeps it in the same place when you add a game, apart from titles inserted above it. Do you know whether most visitors have played before?"

Now you can examine the assumption. You might check repeat visits or ask a few readers. You can also ask the AI to point to the passage in the brief that led it to that conclusion. If there isn't one, you've learnt something useful about the brief.

### A habit worth reconsidering

When an explanation sounds convincing, ask what you could look at to establish whether it's right. An explanation offered after the event can be a plausible account of a decision. The change history, a measurement or an example can give you firmer ground.

## 3. Know when to move on

**In plain terms.** End the conversation with a decision about the next step. Leave room for the work itself to answer some questions. **Who should read it:** Anyone who's spent a long time discussing a detail that would be easy to try.

### Try it yourself

Give the AI an idea in two sentences. Ask it to read whatever already exists, without editing it, and ask you one question at a time. After three answers, ask for a short account of what you've agreed, what it has inferred and what you can only settle by trying it.

Compare that account with your original two sentences. Correct one inference. Pick one uncertainty to leave open and ask for a plan that lets you see the effect of that choice early. [Part 3](file/c03b8f42-9e13) takes it from there.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Assumption | An unverified premise behind a design decision. | We've taken something for granted. Is it true? |
| Decision record | Capture the choice, rationale and evidence. | Write down why we did it while we still remember. |

## Misconceptions to correct

### ""A good brief answers every question""

**True:** Clear constraints save wasted work.

**Misleading:** Some of the best questions only occur to you when someone else interprets the brief.

**What to say:** Let's find the questions that would change what we build.

### ""Changing its mind shows the AI listened""

**True:** A correction can be justified.

**Misleading:** Agreement alone tells you very little about the merits of either position.

**What to say:** What did you learn that changed your recommendation?

## Glossary

| Term | Meaning |
| --- | --- |
| Constraint | A limit the solution has to respect. |
| Inference | A conclusion drawn from the information available. |
