# Lesson 2: Using It: The Basics

2026-09-20 · Chris Neale

## About this lesson

This is the second of three lessons in the intro to AI module, which is optional and written for readers without much experience of AI. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 15 minutes.

[Lesson 1](file/a7f20c15-9d3e) said what these tools are. This lesson is about sitting down with one. It covers what a conversation is, how to ask for what you want, how to check what you get, and what should never be typed in. The [practical AI module](file/f3a91c20-6d4e) takes every one of these further.

### What lesson 2 gives you

A capable new colleague can ask a question that changes your mind about the job. Give the assistant that opportunity too. Explain the problem, show it the material and find out what is unclear. You can settle the details together. Keep control of what goes out under your name.

## 1. A conversation, not a search box

**In plain terms.** You can start with a problem you have yet to work out how to solve. Say what is happening and who is affected. The assistant can help you discover which question to ask. **Who should read it:** everyone new to this.

### What it remembers

The assistant can draw on earlier exchanges in the same conversation. The amount it can keep in view is limited. If you open another conversation, what carries over depends on the product's memory and the files you share with it.

![Ask for a picnic list for four people. In the same chat, ask for a version without dairy. Check that the new list still feeds four.](illustration/picnic)

Try sending just the second message in a fresh chat. What does the assistant need to ask you before it can make a useful list?

Two practical consequences follow.

- **Stay with the subject while the history helps.** If you have just agreed which customers a policy applies to, keep that discussion to hand when you write to them.
- **Change conversations when the subject changes.** If the assistant keeps applying an old rule you have corrected, check the document it is reading. A new conversation with the same out-of-date policy will have the same problem.

### Give it the material

It does not know your document, your email thread, your spreadsheet or your code. Describing them is a poor substitute for supplying them. Paste the text in, or attach the file, and then ask. The difference in quality is large, and it is the single most common thing beginners leave out.

## 2. Asking well

**In plain terms.** Give the assistant what you know about the job. Say where you are unsure and let it ask questions. By the time the two of you agree what is needed, you may have a different job in mind. **Who should read it:** everyone.

### What the assistant may need to know

- **The task.** What someone should be able to do afterwards.
- **The situation.** Who it is for and why. "A summary" is vague. "A summary for our finance director, who has five minutes and cares about cost and risk" is not.
- **The material.** The thing to work from, pasted or attached.
- **Constraints.** Length, tone, what to leave out, what must not change.
- **The shape of the answer.** A table, three bullet points, an email, a list of questions.
- **Open questions.** Which gaps could it settle by looking at the material? Which would it need to ask you about?

Compare two requests for the same thing.

```prompt
Write about our new returns policy.
```

```prompt
Below is our new returns policy. Write an email to customers who bought
in the last 30 days, telling them what has changed and what, if anything,
they need to do. Friendly and plain, under 150 words, no legal language.
If anything in the policy is unclear, list your questions first and do
not guess.

[the policy, pasted here]
```

The second request assumes that customers who bought within the last 30 days need an email. If all you know is that customers keep ringing to ask which policy applies, use the conversation to check that assumption first.

### Work out who needs to hear from you

Give the assistant the old and new policies and a few examples of the questions customers ask, with identifying details removed. Ask it to find a purchase where the answer depends on which policy applies. It may turn out that the important date is the day the goods arrived. An email based on purchase dates could miss precisely the people who need it.

If the policies leave the date open to interpretation, settle it with the person responsible. Follow the same four steps for a draft email, a meeting summary or a plan.

```mermaid
flowchart LR
  A[Explain the problem and share the material] --> B[Agree what would help]
  B --> C[Draft and try it on examples]
  C --> D[Read and check before using it]
  D --> A
```

Can each customer tell what to do? If a check reveals another gap, return to the brief. [Working with AI lesson 2](file/c03b8f42-9e12) explores how questions like these improve the original idea.

[Lesson 3 of the practical AI module](file/f3a91c20-6d4e) turns this into a method, under the name context engineering.

## 3. Checking what you get

**In plain terms.** The reply will be fluent, well organised and confident whether or not it is right. So the polish tells you nothing. You are responsible for what you send, sign or ship, and a quick check in proportion to the stakes is part of the job. **Who should read it:** everyone. This is the habit that separates people who get value from AI from people who get embarrassed by it.

### What to check, and how hard

| What you asked for | What can go wrong | A sensible check |
| --- | --- | --- |
| Rewording, tidying, shortening your own text | Little. It may drop a nuance or change your meaning | Read it through |
| A summary of something you supplied | It can miss the point, or add something that was not there | Skim the original for the main points. Spot-check anything surprising |
| Facts, figures, dates, names | It may invent them | Verify each one that matters against a real source |
| Quotations and references | It can produce quotes nobody said, and papers, cases or links that do not exist | Open every one. Never pass on a reference you have not seen |
| Calculations | It can make arithmetic slips, especially without tools | Redo them, or ask it to show the working and use a calculator or code |
| Code | It may run successfully and still do the wrong thing | Try it on a known example in a safe place. Have the assistant run the tests if it can. Review changes that could cause harm |
| Advice on law, health, money or safety | It may be out of date, wrong for your country, or simply wrong | Treat it as a starting point for a conversation with someone qualified |

### Useful habits

- **Ask where it came from.** If the assistant can search, ask for sources and open them. If it cannot, treat facts as unverified.
- **Look for a missed case.** Ask which customer might misunderstand the email. Check the answer against the policy. The assistant's confidence tells you little about whether it has found them all.
- **Do not lead the witness.** Ask "is this right?" and it will tend to say yes. Ask "what is wrong with this?" and you will learn more.
- **Be careful where it matters.** The effort should follow the consequences. A brainstorm needs no checking. A figure in a board paper needs a source.

## 4. What not to put in

**In plain terms.** If you use an online assistant, the material you give it may go to the provider’s computers. A properly approved work tool will have terms covering how that material is handled. Know which tools your organisation has approved, and keep confidential material, personal data and passwords out of everything else. **Who should read it:** everyone.

### The short list

- **Use the tools your organisation has approved**, signed in with your work account. The protections usually depend on it. If you do not know what is approved, ask before you paste.
- **Never paste passwords, keys or credentials.** Not into any AI tool, approved or not.
- **Personal data about customers, colleagues or candidates** is covered by data protection law wherever it goes. Leave it out unless you know the tool is approved for it.
- **Confidential business material**, such as unreleased figures, contracts, source code and security details, belongs only in tools cleared for it.
- **What comes out is your responsibility.** If you send it, publish it or merge it, it is yours, whoever drafted it.

[Lesson 3 of the AI in the organisation module](file/bbb9efdd-e221) covers the contracts, the law and the policy behind this list.

### The whiteboard version

Explain the problem and supply the material. Use the conversation to work out what would help. Check important claims against their sources and try the result on a real example. Read what you send under your name. Use approved tools and keep secrets and personal data out of everything else.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Conversation | Earlier exchanges form part of the context available to the model, within a limit | You can build on an earlier decision. Check what carries over when you start a new chat |
| Prompt | The text supplied to the model, including instructions, material and earlier turns | What you ask, plus everything you give it to work from |
| Supplying material | Placing the source text in the context, so that the answer is grounded in it | Paste the document in. Do not describe it |
| Verification | Checking outputs against an independent source, in proportion to the cost of an error | Read it before you use it, and check what matters against something real |
| Approved tool | A product covered by terms on data retention, training and access | The ones work has a contract with, which say what happens to what you type |

## Misconceptions to correct

### "There is a trick to getting good answers"

**True:** how you ask makes a very large difference, and people who are good at it get much more from the same tool.

**Misleading:** the skill is not secret phrases. It is being clear about what you want and giving it what it needs, which is the same skill as briefing a person well.

**What to say:** "There are no magic words. I say what I want, who it is for and why, and I give it the material."

### "It sounded confident, so it is probably right"

**True:** most of what a good assistant says is right, most of the time.

**Misleading:** it sounds equally confident when it is wrong. Fluency and accuracy are unrelated, and the mistakes are often the specific details: a number, a name, a reference.

**What to say:** "The tone tells me nothing. I check the details that matter, every time."

### "It is just a chat, so it does not matter what I type"

**True:** with an approved tool under a proper agreement, ordinary work material is usually fine.

**Misleading:** what you type is sent to and may be kept by another company. In the wrong tool, a pasted contract or a customer list is a data breach.

**What to say:** "I use the tools we have approved, and I keep credentials, personal data and anything confidential out of the rest."

## Glossary

Terms introduced in this lesson, in plain language and in alphabetical order. Earlier terms are defined in lesson 1.

| Term | Meaning |
| --- | --- |
| Approved tool | An AI product your organisation has agreed terms with and cleared for work use |
| Attachment | A file given to the assistant to work from |
| Brief | A request that says what is wanted, for whom, why, and in what shape |
| Conversation | An exchange in which the assistant can draw on earlier replies |
| Memory feature | A product feature that stores notes between conversations and shows them to the model again |
| Personal data | Information about an identifiable person, which data protection law covers wherever it is sent |
| Prompt | What you give the model: your request and any material with it |
| Source | Where a fact came from, which you can open and read for yourself |
