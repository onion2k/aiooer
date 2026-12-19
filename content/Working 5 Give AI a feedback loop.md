# Part 5: Give AI a feedback loop

2026-12-19 · Chris Neale

## About this part

This is the fifth of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 10 minutes, excluding the exercise.

[Part 3](file/c03b8f42-9e13) described how a model can improve a result a step at a time. Each step needs feedback. If a person has to open the site, reproduce the problem, describe it to the AI and check the repair on every attempt, the work can proceed only as fast as that person can inspect it.

A website built to showcase a collection of games illustrates how much of that work an agent can take on. Given a broad design brief, access to a browser and a tool such as Playwright, the agent can inspect the layout, try the controls, run accessibility checks and repeat the work at different screen sizes. Where the controls allow it, the agent can play the games too.

## 1. Bring the outcome forward

**In plain terms.** Give yourself and the AI something to inspect while there's still time to change direction. **Who should read it:** anyone who knows what they want as soon as they see it.

### What to build first

For a website, the first useful result may be a working interface with sample data. Much of the work behind it can wait until you have tried the interface. The equivalent for a report is a page with figures in it that the intended reader can use to make a decision before anyone automates the collection of the figures.

For a games site, give the first layout awkward material to work with. Include the longest title, a portrait image among the landscape ones, a game with no picture and a description twice the usual length. Use examples you have permission to use. If you make up the data, label it as such.

A grid of identical cards will flatter almost any design. The awkward row tells you what the design does when a new game arrives.

## 2. Ask for a journey

**In plain terms.** Give the AI a task someone would actually attempt. Ask it to observe the result at each step and repeat the journey after a fix. **Who should read it:** anyone reviewing a demonstration that stops at the home page.

Here's a brief you could use on a local copy of a showcase. The details are illustrative.

"Open the site in a fresh browser. Find a game that works on a phone. Open its instructions, start it, play until you lose and try again. Return to the list. Repeat the journey on a laptop using just the keyboard. Record where the next step was unclear. Fix problems with the site and repeat both journeys. Leave the games themselves alone."

That last sentence matters. If the agent finds a game with broken controls, you want to hear about it. You've given it a boundary on what it may repair.

### Look at the states between pages

A screenshot of the catalogue and another of a running game leave out the moment when the player opens the instructions. Does the text cover the start button? Can you scroll to the bottom? Can you close the instructions and carry on where you were?

Ask for evidence of the awkward moments. If the AI says the game was playable, ask what it did, what changed on screen and how it knew a second round had started. If its browser couldn't deliver input to the game, that's a gap in the test. Record it.

## 3. Turn a failure into a check

**In plain terms.** Once you know what should happen, let a tool compare what happened with the expected result. Keep the check for next time. **Who should read it:** anyone tempted to ask a second AI whether the first one got it right.

Suppose the buttons work with a mouse but, after you close the instructions with Escape, pressing Tab takes you back to the top of the page. You've lost your place. Agree that closing the dialogue should return keyboard focus to the button that opened it.

Playwright can repeat the interaction and check which element has focus. Here's an example for a page that has a single Instructions button and a dialogue named How to play. The test starts with the page already open.

```js
const instructions = page.getByRole('button', { name: 'Instructions' });
const help = page.getByRole('dialog', { name: 'How to play' });

await instructions.focus();
await page.keyboard.press('Enter');
await expect(help).toBeVisible();
await page.keyboard.press('Escape');
await expect(help).toBeHidden();
await expect(instructions).toBeFocused();
```

Run the check against the broken version first. If it passes, you've learnt something about your test. Perhaps the problem only occurs when the player has moved to a link inside the dialogue. Reproduce that sequence before handing over the repair.

This example deliberately puts focus on the button. It says nothing about whether a player can reach it from the top of the page. For that, start with a fresh page and use the keyboard all the way through. A small, precise check and a whole journey answer different questions.

### Choose evidence to suit the question

| Question | Evidence | What remains open |
| --- | --- | --- |
| Did every game appear? | Compare the displayed titles with a known catalogue, including duplicates | Is the order useful? |
| Does the page fit? | Compare the width of the content with the available width at several sizes | Is anything clipped inside a card? |
| Can the player start again? | Lose, restart and check that the score resets and the controls respond | Does the player want another go? |
| Is the help usable? | Run an accessibility scan with help open, then try it with the keyboard | Can different players understand and use it? |

A deterministic check applies a fixed rule to the evidence. The rule about focus can give the same answer to the same question every time. A browser run can still vary with timing, data and the environment. Keep the starting state predictable and wait for an observable change rather than guessing how long it will take.

### Use the old version as a check

When Anthropic [migrated its Messages API to Rust](https://www.anthropic.com/research/migrating-api-to-rust) in November 2026, the team used the running service to check the replacement. Rewriting the tests along with the code risked carrying the same misunderstanding into both.

Try a small version of that comparison on a local copy of the games site. Save the old catalogue's list of game identifiers for each filter. Run the same inputs through the new version. Ask the agent to show added, missing and reordered entries separately. Mark the differences you intended before asking it to investigate the rest. If the change was meant to fix a bug, matching the old behaviour on that case would be a failure.

## 4. Close the loop

**In plain terms.** Give the AI permission to repair failures, repeat the original check and look for damage elsewhere. Ask it to report anything it couldn't verify. **Who should read it:** anyone who still acts as the messenger between an AI and a test runner.

### Who runs the check?

If you're copying error messages out of a terminal and pasting them into a conversation, ask whether the AI could run that check directly in a suitable test environment. Keep the same standard of evidence. You should be able to run the check yourself.

The sequence is simple. Build a small change. Inspect it. Compare it with the goal. Improve it. Repeat the check. Before finishing, run the wider set of tests in case fixing one screen broke another.

### Try it yourself

Choose one interaction you've already had to correct twice. Ask the AI to reproduce it and keep a failing test. Have it make the repair, show that the test passes and run the rest of the relevant checks. Ask for a short report that distinguishes what passed, what failed and what it couldn't try.

Then try the same interaction in a way the test doesn't cover. On the instructions example, close the dialogue using the on-screen button instead of Escape. Does focus still go back?

### Deep dive (optional): the limit of a clean report

A scan can identify an image with no text alternative in many circumstances. A picture described as "screenshot" might still leave a reader with no idea what the game looks like. Deciding what the description should convey requires understanding why the picture is there.

Run checks on the page with the menu open, the filter applied and the empty result showing. Add manual assessment and involve people who use the site in different ways. Browser emulation is useful for trying screen sizes quickly. Leave room for real devices, assistive technology and people. A clean scan alone cannot establish accessibility.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Assertion | A test compares observed state with an expected value. | Did the keyboard land back on Instructions? |
| Regression test | Keep a reproducible check for a previously observed failure. | Will the test catch the same fault next time? |
| Emulation | Run a browser with selected device characteristics. | Try a phone-sized screen on the computer. |

## Misconceptions to correct

### "The AI has seen the page, so it's tested it"

**True:** Looking can reveal layout defects.

**Misleading:** A picture can't establish that a control responds to input.

**What to say:** What happened when you used it?

### "A second AI is the best way to check the first"

**True:** Another model may spot a missing case.

**Misleading:** A repeatable rule can settle a question both models could guess wrong.

**What to say:** Have it write the check and run it.

### "All the accessibility checks passed, so everyone can use it"

**True:** The checks found no failures within their scope.

**Misleading:** Automated rules cover only part of the experience.

**What to say:** Which journeys have people tried?

## Glossary

| Term | Meaning |
| --- | --- |
| Playwright | A tool for controlling browsers and testing how web pages behave. |
| Focus | The place keyboard input is currently directed. |
| Assertion | A condition a test requires to hold. |
| Deterministic check | A rule that gives the same answer for the same inputs. |
| Regression | A failure in behaviour that used to work. |

## Sources

The Playwright guides cover [assertions](https://playwright.dev/docs/test-assertions), [device emulation](https://playwright.dev/docs/emulation) and [accessibility testing](https://playwright.dev/docs/accessibility-testing), including the limits of automated scans.
