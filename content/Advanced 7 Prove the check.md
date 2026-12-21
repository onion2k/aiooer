# Lesson 7: Prove the check

2026-12-19 · Chris Neale

## 1. A report that passes

The agent has made [the short report](file/c03b8f42-9e21). It has checked that the old and new reports agree. One overdue order, one missing date. Here's what it wants to put in front of the team.

| Action | Order | Owner |
| --- | --- | --- |
| Chase | B24 | Kim |
| Find a date | D08 | Jo |

Kim is about to ring the warehouse about a cancelled order. Jo won't ring about A17. Every figure in the summary is right.

You could correct the two cells and get on with the meeting. If you're going to leave the agent to do this every Monday, there's a more valuable piece of work to give it. Get it to demonstrate a check that would have caught the mistake.

## 2. Give it a bad answer on purpose

Work out the answer yourself once, while the sample is small. Keep it somewhere the process that makes the report can't casually rewrite. If the same formula makes the report and works out what the report ought to say, a mistake in that formula can survive every run.

```assignment
Test the comparison before trusting it

On Monday 14 December, chase open orders due before today and find dates for undated open orders. A17 is open, due 11 December, Jo. B24 is cancelled, due 10 December, Kim. C31 is open, due today, Sam. D08 is open, undated, Jo. E52 is open, due 16 December, Kim.

The agreed answer is to chase A17 with Jo and find a date for D08 with Jo. A draft says to chase B24 with Kim and find a date for D08 with Jo.

Show me a comparison that accepts the draft by mistake. Design a better one and try it on the draft and the agreed answer. Then change only the owner of A17 in a copy of the agreed answer and try again. Report what each test caught and what it missed. Distinguish a worked example from any code you actually ran.
```

Compare the three fields together. For each expected row, cross off one matching row in the draft. Anything left on your list is missing. Anything left in the draft is extra. That little detail about crossing off one row matters. Try giving Jo the same job twice.

| Trial | Expected result |
| --- | --- |
| Original draft | Missing chase A17 with Jo, extra chase B24 with Kim |
| Agreed page in reverse order | Pass |
| A17 assigned to Kim | Missing chase A17 with Jo, extra chase A17 with Kim |
| D08 printed twice | Extra request to find a date for D08 with Jo |

A failure because the agent couldn't open the file tells you nothing about whether it can spot a changed owner. Ask to see the difference it found. Once the check works, let the agent make the repair and run it again. Keep the faulty example alongside the good one.

## 3. When the right answer changes

On Tuesday the check complains about C31. Yesterday it was absent. Today Sam has an order to chase. Do you accept the new answer?

First run Monday's records with Monday's date. If that fails, something else has changed. If it passes, advance just the date to Tuesday 15 December. C31 should appear if it's still open. Check the actual Tuesday records before anyone rings Sam. It might have shipped overnight.

That's a reason to keep Monday's example intact and add a second one. If the team decides to start chasing orders on the day they're due, you've got a different job. Ask the team to agree the new rule and record when it takes effect. Until then the agent has a discrepancy to explain.

The same distinction matters when a website gets slower. Try the old and new versions with the same device, data and conditions. Repeat the measurement. If the difference persists, show what the extra time bought the visitor before deciding whether to accept it.

## 4. Put the check to work

Save [prove-the-check](file/c03b8f42-9e32) as `prove-the-check/SKILL.md` in your agent's skills directory, or paste the instructions into chat. Give it a failure you've actually seen. On the games site in [the checklist](file/c03b8f42-9e1a), try a page where the Touch button stays selected after pressing Back but the list shows every game. Which part of the page does your test inspect?

A check earns the agent freedom over the things it can see. The comparison above would happily accept a page printed in type too small to read. Take the page to the meeting.

## Sources

The [Guardrails project](https://github.com/onion2k/guardrails) applies this approach to software. Its [gate-moved skill](https://github.com/onion2k/guardrails/blob/main/skills/gate-moved/SKILL.md) investigates a change in a measurement before updating the reference value.
