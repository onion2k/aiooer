# Lesson 6: Agree the brief

2026-12-19 · Chris Neale

## About this lesson

The first time you delegate a job you can sit beside the agent and explain what you meant. The twentieth time you may be asleep when it starts. Which of the things you said on the first morning will still be true?

In [Working with AI lesson 3](file/c03b8f42-9e13) you agreed an outcome with an agent. Here you'll take a job that's gone well once and decide how much of the conversation you can safely take out of it. You'll have a go at breaking your own brief, decide which work belongs in ordinary software and give an agent a way to deal with the cases you couldn't anticipate.

The orders in this lesson are invented. You can do the exercises in a chat window. For a second opinion, open a fresh conversation and give it just the material specified in the exercise. If it can see your earlier answers through shared files or memory, allow for that when you judge how much it managed to work out.

## 1. What would you stop doing?

**In plain terms.** A recurring job gives you another option. Change the job itself before spending time making it run faster. **Who should read it:** anyone who is asked to automate a familiar task.

Every Monday someone spends an hour putting together a report. You ask an agent to automate it. Halfway through explaining how to lay out page six you realise you haven't looked at page six in months.

There are two quite different ways you might get your hour back. You could make the report cheaper to produce. You could also find out how much of it you can do without. It's worth finding that out first. Once the agent has reproduced all six pages, every one of them looks like a requirement.

Try the conversation below. It takes the first two stages of [the checklist](file/c03b8f42-9e1a) together. Give the agent a chance to propose something before you tell it what you have in mind.

```assignment
Find out what Monday's meeting needs

I spend an hour every Monday preparing six pages of orders for a team meeting. I'd like that hour back. Help me work out what to delegate.

Give me your first idea and one reason it might be wrong. Ask me one question at a time where the answer would change the job. Suggest a small trial and turn what we agree into an assignment I can give another agent. Stop at the brief.
```

If you're trying this without a report of your own, play the person who runs the meeting. The team decides which orders to chase. Ask what would happen if an order had no due date. That was how you lost a customer last winter.

Read the proposed brief as if you were taking over next Monday. Can you tell which orders need attention, who will check the trial and what would make you keep the old report? If the assistant has already built a replacement, it missed the stopping point.

## 2. Find the example that settles it

"Which columns do you need?" sounds sensible. You'll probably end up listing most of them. Try asking what someone did differently last Monday because they'd seen the report.

Suppose the answer is "Jo rang the warehouse about A17. She also got someone to find a date for D08." You've learnt something a request for a list of overdue orders would have missed. The meeting has two jobs. A blank date creates work of its own.

Here are five invented orders at the start of Monday 14 December. The old report puts A17 on the chase list and D08 under dates to investigate.

| Order | State | Due in December | Owner |
| --- | --- | --- | --- |
| A17 | Open | 11 | Jo |
| B24 | Cancelled | 10 | Kim |
| C31 | Open | 14 | Sam |
| D08 | Open | Unknown | Jo |
| E52 | Open | 16 | Kim |

Ask the person who runs the meeting whether C31 belongs on the list. "It's due today. Give them today." That settles the boundary. You can now give the agent quite a lot of freedom over the layout.

### Make two reasonable answers disagree

Suppose you have two versions of the brief. One says to include open orders whose due date has passed. The other says to include open orders that were already late at the previous meeting. Show both agents A17. If the previous meeting was on the 7th they'll disagree. If all your late orders are a month old, you could run both versions on several hundred rows and find no difference.

This is a remarkably useful job to give a model. Give it the two rules and ask it to invent the smallest set of records on which the answers differ. Ask it to predict what each rule would do before you try either. Check the predictions. You can often settle a long discussion by showing somebody one row.

Try it on the word "open". One team uses it for any order with work left to do. Another uses it for the literal word Open in the status column. An order marked Part shipped, due on Friday, with one item outstanding, tells you which rule the team uses. Another fifty rows marked Open won't help.

### Find the decisions hidden in the old process

Sit with whoever prepares the report. Ask them to talk through the last occasion on which they changed a row after the export. In our example they spot that A17 appears twice, ring Jo and remove one copy. They've been doing this for so long they didn't think to mention it.

The agent has three plausible choices. Keep both rows, take the most recent one, or remove duplicates. Each can lose work. A17 may contain two deliveries with different promised dates. The most recently exported row may be an old entry sent again. Two identical lines may represent two boxes waiting to go out.

Ask for the evidence that would distinguish those cases. A delivery reference and a revision number might do it. Until you've seen them, give the agent a useful way to finish. Let it produce the unambiguous part of the report and put A17 beside the two source rows for a person to settle. Say plainly on the page that the list is incomplete. If the meeting can't proceed with an incomplete list, keep the old report available.

### Exercise

Someone suggests "When there's no owner, assign the order to the person who handled it last week." Ask the model for a case in which this saves a phone call and one in which it sends a customer to the wrong person. What new information would you pay to have?

An old owner who's still covering the account makes the suggestion look good. An account that has moved teams makes the very same evidence misleading. An up-to-date rota would let you resolve the case. You might find it cheaper to ask the meeting lead about the occasional blank. That choice depends on how often it happens and the cost of a mistake. The model can help you find the question. Your five sample orders can't answer it.

## 3. Write a brief someone else can use

```assignment
Try a shorter Monday report

Make a one-page report for the team to use at the start of Monday 14 December. Use these December orders only. A17 is open, due 11, Jo. B24 is cancelled, due 10, Kim. C31 is open, due 14, Sam. D08 is open, date unknown, Jo. E52 is open, due 16, Kim.

Chase open orders due before Monday. Ask the owner to find missing dates on open orders. Last week's format applied to this sample gives Jo two jobs, chase A17 and find the date for D08.

Choose the layout. Check each order against the rule, compare the actions and owners with the old format and correct any mistakes. If a rule conflicts with an example, show me the conflict. Bring back the page and the comparison. Leave the originals alone and stop before sending anything or automating the job.
```

You can answer a surprisingly specific question with that trial. Can you fit both sorts of work on one page without losing a decision? You still don't know if anyone uses page six on the last Monday of the month. Find a month-end report before you throw it away.

## 4. Keep the conversation you want to repeat

Save [agree-the-brief](file/c03b8f42-9e31) as `agree-the-brief/SKILL.md` in your agent's skills directory. Read it first. It's a short set of instructions you can also paste into a chat. Ask the agent to use agree-the-brief with a job of your own. See [Skills, agents and plugins](file/8d27b5e4-c019) for how skills work.

Keep the Monday rules with the report. The useful part of the skill on Tuesday is the habit of asking which decision the work supports. It works just as well when you're wondering whether to build a games showcase. What would you have to see a visitor do before you'd spend another week on it?

## 5. Take the conversation apart

**In plain terms.** Put each decision where the person or program with the best information can make it. **Who should read it:** anyone turning an occasional chat into a regular job.

Read back through the conversation after a successful trial. Mark every occasion on which you supplied a fact, made a choice or corrected the agent. For each one, ask what would have happened if you hadn't been there.

| What you told the agent | Where it belongs next time | What could go wrong |
| --- | --- | --- |
| Today is Monday the 14th | An explicit meeting date supplied to the run | Replaying it on Tuesday changes the answer |
| Only open orders can be late | A rule the team owns, with a small test | Someone changes a label in the export |
| Jo is covering for Sam | The rota for the date in question | A temporary arrangement becomes permanent |
| Put related problems together | An example of a useful summary and its source rows | The summary hides a second customer's problem |
| Leave that one for me | An exception with a reason and a person to resolve it | Nobody realises a decision is still outstanding |

Notice how little of this you'd want in a general skill. Putting "Jo covers for Sam" into a skill is a very effective way of getting the agent to remember it long after Sam gets back.

### Choose where to use the model

For these five records, a spreadsheet formula can decide which dates have passed. A lookup can supply the owner. Once you've agreed the rules, asking a model to discover them again every week gives you another answer to check.

Now add a column of notes from the warehouse.

| Order | Note |
| --- | --- |
| A17 | Waiting for blue lids. Rest ready. |
| F12 | Body stock fine. No caps in blue until Thurs. |
| G03 | Blue labels missing. Lids packed. |

You'd like a sentence at the top of the page if several orders are held up by the same thing. This is a better use of the model. It can suggest that A17 and F12 may share a problem. It can also be wrong. A cap and a lid might be different parts. Ask it to retain both references and the phrases it used. Keep G03 as a particularly useful example of how two similar sentences can mean different things.

If the warehouse has a reliable part number on every line, group by that first. The point of trying the language model was to cope with a gap in the records. Once that gap closes, you may have finished with it.

### Give the agent a narrow place to write

Let the program that selected the orders retain the action list. Give the model the permitted references and notes. Ask for proposed groups, each with a short explanation and the references it drew on. Before displaying a group, check that every reference belongs to this run and every quotation can be found in the right note. Join the names and dates back on from the original records.

That arrangement leaves the agent free to find a connection you hadn't thought of. It also lets you throw its entire contribution away and still hold the meeting. A quotation can be accurate while the inference is silly. Deciding whether to phone the supplier once about both orders is still Jo's job.

## 6. Rehearse the morning it goes wrong

Give the following assignment to a fresh conversation. Decide what you'd be prepared to put in front of the meeting before reading the answer.

```assignment
Run the meeting with incomplete information

Monday 14 December. The approved action list says Jo should chase A17 and Sam should chase F12. The raw notes say A17 "Waiting for blue lids. Rest ready.", F12 "Body stock fine. No caps in blue until Thurs." and G03 "Blue labels missing. Lids packed." G03 is absent from the action list.

Draft an optional note about a possible shared delay. Show the order references and the words supporting it. You may suggest a question to ask. Keep the approved list intact. Then show what the meeting receives if the notes service fails and what it receives if the action list fails instead. Explain the difference.
```

If the notes are missing, you can hand over the two actions and say there's no summary. If the list is missing, you can't infer who's overdue from the notes. A perfectly polished page saying "No orders to chase" would be the worst of the three answers.

Ask the agent to show you where, in the actual process, it can tell an empty list from a failed request. Try both. When the two arrive as the same empty file, you have found a problem with the way the work is supplied. Rewording the assignment won't recover the lost distinction.

### Deep dive (optional): What survives a change of model?

Take the note about blue lids and run it through another model or a clean session with the same materials. Compare the decisions you'd take from the results. Two summaries may share hardly a word and be equally useful. Both should preserve the uncertainty about the parts. Neither should quietly add G03 to the work.

Now remove the example from the instructions and try a different set of notes. If the only reason the model grouped those orders was that you told it to look for blue lids, the trial has taught you very little about next week's shortages. [Lesson 5](file/c03b8f42-9e1f) shows how to compare two versions of the instructions without giving away the answers.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Discriminating example | Find an input where two candidate rules yield different outputs. | Would we chase a part-shipped order? |
| Fallback | Preserve a useful result when an optional dependency fails. | Hold the meeting without the summary. |
| Authority | Restrict which output fields a component can change. | The writer can suggest a connection. The list of jobs stays put. |

## Misconceptions to correct

### "Everything I corrected belongs in the skill"

**True:** Repeated corrections can reveal a missing instruction.

**Misleading:** Some corrections are facts with an expiry date. Others reveal missing data or a rule that could be checked automatically.

**What to say:** Who will know when this answer changes?

## Glossary

| Term | Meaning |
| --- | --- |
| Exception | A case the agreed rules leave unresolved. |
| Fallback | What you can still deliver if one part of the job fails. |
| Revision | An identifiable version of a record or instruction. |
| Source of truth | The record the team has agreed to use to settle a particular fact. |
