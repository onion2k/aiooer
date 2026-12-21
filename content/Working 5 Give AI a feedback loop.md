# Lesson 5: Give AI a feedback loop

2026-12-19 · Chris Neale

## About this lesson

This is the fifth of ten lessons in the Working with AI module. The aims of the guide, the layout every lesson follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 25 minutes, excluding the exercises.

[Lesson 3](file/c03b8f42-9e13) described how a model can improve a result a step at a time. Each step needs feedback. If a person has to open the site, reproduce the problem, describe it to the AI and check the repair on every attempt, the work can proceed only as fast as that person can inspect it.

A website built to showcase a collection of games illustrates how much of that work an agent can take on. Given a broad design brief, access to a browser and a tool such as Playwright, the agent can inspect the layout, try the controls, run accessibility checks and repeat the work at different screen sizes. Where the controls allow it, the agent can play the games too.

### What lesson 5 gives you

Checking a change involves four jobs. Agree the expected result, observe the actual result, compare the two and act on the difference. A small check that reproduces a single failure in a second can change how the agent approaches the whole job.

The examples use a browser. The same decisions arise when an assistant can run a spreadsheet, query a collection of records or inspect a document it has laid out. Wherever there is a gap between what the agent can produce and what it can inspect, somebody has to carry the result across it.

## 1. Bring the outcome forward

**In plain terms.** Give yourself and the AI something to inspect while there's still time to change direction. **Who should read it:** anyone who knows what they want as soon as they see it.

### What to build first

For a website, the first useful result may be a working interface with sample data. Much of the work behind it can wait until you have tried the interface. The equivalent for a report is a page with figures in it that the intended reader can use to make a decision before anyone automates the collection of the figures.

For a games site, give the first layout awkward material to work with. Include the longest title, a portrait image among the landscape ones, a game with no picture and a description twice the usual length. Use examples you have permission to use. If you make up the data, label it as such.

A grid of identical cards will flatter almost any design. The awkward row tells you what the design does when a new game arrives.

### What the agent can see

There are several different meanings of "look at the site". Ask which one the agent used before relying on the answer.

| Evidence available | A question it can answer | Something it can easily miss |
| --- | --- | --- |
| The source files | Is there code to create a Play button? | The page failed before reaching it |
| The structure of the running page | Does the browser expose a button with the right name? | Another element covers it |
| A picture of the screen | Can the player see the whole button? | It does nothing when pressed |
| An interaction in the browser | Does pressing it start the game? | The person playing did not realise it was a button |
| Somebody trying it for the first time | Where did that person hesitate? | A failure on a different device or with different data |

The temptation is to ask for the last and most expensive kind of evidence for everything. A person playing games all afternoon is a particularly poor way of finding one broken link among six hundred. Have a program check the destinations. Spend the person's time finding out whether the words on a small number of links give a fair idea of where they lead.

### Give the agent a working environment

Before asking for a substantial change, try a small request. "Start the current site locally. Open the catalogue in a browser. Find the title of the first game, run the existing checks and report any failure. Leave the code unchanged." If the agent cannot do this on the unmodified project, the first job is to find out why.

This establishes a baseline. A missing font, an empty test database and a browser that cannot start are three quite different problems. They can all produce a disappointing screenshot. Ask the agent to show which page it reached, which data was loaded and which checks actually ran. It may need an example file or the command the team already uses to set up a test copy. Give it those before asking it to invent an alternative environment.

Keep the test copy separate from live activity. Trying a game may submit a score. Trying a contact form may send a message. An instruction to try every control is reasonable only when you know where each action ends up. Use a local substitute for an external service and inspect what it would have received. Record the fact that delivery has yet to be tried.

### Choose the first useful display

Suppose the catalogue gets its pictures from a service that is still being written. Waiting for it delays the first judgement of the design. A page with hard-coded cards lets you see the design today, but the real service may omit a picture or return a title in a different form.

Ask for one small file of representative records in the agreed format. Make the preview read that file through the same code that will display the real response. Include a missing picture and a title long enough to wrap. When the service arrives, compare one real response with the examples before drawing conclusions from the preview. This gives the early version a useful life as a test case.

## 2. Ask for a journey

**In plain terms.** Give the AI a task someone would actually attempt. Ask it to observe the result at each step and repeat the journey after a fix. **Who should read it:** anyone reviewing a demonstration that stops at the home page.

Here's a brief you could use on a local copy of a showcase. The details are illustrative.

"Open the site in a fresh browser. Find a game that works on a phone. Open its instructions, start it, play until you lose and try again. Return to the list. Repeat the journey on a laptop using just the keyboard. Record where the next step was unclear. Fix problems with the site and repeat both journeys. Leave the games themselves alone."

That last sentence matters. If the agent finds a game with broken controls, you want to hear about it. You've given it a boundary on what it may repair.

### Look at the states between pages

A screenshot of the catalogue and another of a running game leave out the moment when the player opens the instructions. Does the text cover the start button? Can you scroll to the bottom? Can you close the instructions and carry on where you were?

Ask for evidence of the awkward moments. If the AI says the game was playable, ask what it did, what changed on screen and how it knew a second round had started. If its browser couldn't deliver input to the game, that's a gap in the test. Record it.

### A worked example of a responsive layout

The first report says that the site has been checked on mobile and desktop. Ask for the widths. Suppose they were 390 and 1440 pixels. Now suppose the layout switches from two columns to three at 800 pixels. Each card can have less room at 800 than at 799. Testing the smallest and largest screens missed the most interesting pair.

```brief
Make the catalogue usable across the widths it supports, including when the text is enlarged. Card titles, control requirements and Play must remain available. Use the browser to find and fix the awkward cases, particularly where the column count changes.

Leave the game data alone. Demonstrate the result with the longest title, a missing image and a game with two types of control. Preserve a repeatable check for any fault you find and report anything you could not verify.
```

There is no special virtue in checking every pixel. Looking on either side of a rule is useful because something changes there. If the layout fits as many cards as there is room for, ask the browser to record how many cards share the first row as the width changes. Inspect the points at which the count changes. Take the same approach to a navigation bar that turns into a menu.

Imagine the agent reports that there is now no horizontal scrolling. Look at the longest title. Hiding the overflow can make the measurement pass by cutting off the words. Measure the thing a person needs as directly as you can. Where a narrow layout deliberately shortens a title, establish how the visitor can get the full title before choosing.

### Play the game twice

For the first run give the agent the instructions that appear on the page. Ask it to start, make a deliberate mistake, recover and finish. For the second, give it the rules and ask it to reach an awkward state quickly. These are different tests. The first may reveal an instruction missing from the page. The second may reveal a failure that takes a new player hours to encounter.

A game drawn into a single canvas illustrates why the means of inspection matters. The browser may expose one drawing area where a person sees a fleet of boats. A check for the presence of the canvas will pass while the screen is blank. A screenshot will show the boat. Two screenshots either side of a key press can show movement. They still leave the question of whether the key caused it. Repeat the run without the key press from the same starting state.

For difficult cases, give the test version a way to start one move before the event of interest. Put the boat immediately before the finish with a known score. Cross the line, start again and check the score. Then play one complete round from the normal start. The shortcut made the failure cheap to reproduce. The full round checks that the normal route reaches the same state.

### Deep dive (optional): making a variable game repeatable

If the wind changes at random, a repair can appear to work because the wind was favourable on the next attempt. Give the test a way to select a fixed sequence of changes. One common technique is to start a repeatable random number generator with a recorded value, called a seed. The same seed produces the same sequence when the same generator is called in the same order.

A seed alone may be insufficient. A change in the drawing code might ask for an extra random number to draw a ripple. The next number used for the wind then changes. Separating the sequence that governs play from the one used for decoration makes the test less dependent on the drawing code. Recording the wind itself is sometimes simpler.

Time matters too. Holding a key down for half a second may cause a different number of updates on a busy machine. For a precise test of the rules, advance the simulation by a known number of steps. For a test of the experience, run it in the browser at normal speed. A game can get the first exactly right and still feel dreadful on the second.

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

### Decide who supplies the expected answer

Return to the five games in [lesson 3](file/c03b8f42-9e13). There is a particularly easy test to write. Ask the catalogue code which games support touch, select Touch in the browser and check that the names agree. This will find a problem displaying the answer. It cannot find a misunderstanding in the catalogue code if both sides use it.

Write the expected names into the example independently. A person can work out by inspection that River and Harbour should appear. Now change the implementation temporarily in a disposable copy so that it includes Bridge. The check ought to fail and name Bridge. This is a small instance of testing the test itself.

There are other ways of getting an expected answer.

| Source of the answer | Example | Limitation |
| --- | --- | --- |
| A worked case | River and Harbour, in that order | Covers only the cases chosen |
| A rule that must always hold | Applying the same filter twice leaves the result unchanged | An empty list every time also obeys the rule |
| A relationship between two runs | Adding one keyboard-only title leaves the touch list unchanged | It might already have been wrong |
| A separate calculation | Add the totals by hand for a small report | The two calculations may share a mistaken definition |
| A known working version | Compare the old and new catalogues on the same records | Preserves old defects unless you identify the intended differences |

Combine examples with general rules. A worked example catches the always-empty result. An ordering check over many lists catches a sort that happens to give the right answer for River and Harbour. A second model might think of the sort problem. Once somebody has thought of it, the program can check it on every change.

### When a picture makes a good test

Save a reference image once somebody has agreed that it is right. Compare later pictures taken with the same browser, typeface, data and window size. Decide what to do about clocks, moving pictures and other things that should change. Freezing an animation at an agreed point is often more useful than ignoring the whole area it occupies.

A difference between the pictures means that something visible changed. It takes another decision to say whether that was intended. If the change to the site was a new design, accepting every new picture automatically would throw away the opportunity to inspect it. Ask for the differences grouped by cause. One new line height can account for a hundred changed pages. Check the common cause once, then look for the pages where it pushed something important out of view.

For a frequently changing list, a picture of every possible ordering is expensive to maintain. Keep a few representative pictures and check the order as text. This is a useful division of labour between visual judgement and a deterministic check.

### Use the old version as a check

When Anthropic [migrated its Messages API to Rust](https://www.anthropic.com/research/migrating-api-to-rust) in November 2026, the team used the running service to check the replacement. Rewriting the tests along with the code risked carrying the same misunderstanding into both.

Try a small version of that comparison on a local copy of the games site. Save the old catalogue's list of game identifiers for each filter. Run the same inputs through the new version. Ask the agent to show added, missing and reordered entries separately. Mark the differences you intended before asking it to investigate the rest. If the change was meant to fix a bug, matching the old behaviour on that case would be a failure.

## 4. Close the loop

**In plain terms.** Give the AI permission to repair failures, repeat the original check and look for damage elsewhere. Ask it to report anything it couldn't verify. **Who should read it:** anyone who still acts as the messenger between an AI and a test runner.

### Who runs the check?

If you're copying error messages out of a terminal and pasting them into a conversation, ask whether the AI could run that check directly in a suitable test environment. Keep the same standard of evidence. You should be able to run the check yourself.

Once the goal is agreed, the agent can carry out and repeat the checks.

```mermaid
flowchart LR
  A[Make a change] --> B[Run the agreed check]
  B --> C[Compare with the expected result]
  C --> D[Record the evidence]
  D --> A
```

If the check fails, use the evidence to make the next change. When it passes, run the wider checks before presenting the result. Bring a decision back to the person directing the work if the goal or agreed limits need to change.

### How to tell whether the agent can work unattended

Suppose a layout check fails. Can the agent see the failing size and the picture, change the local layout and repeat the same check? If the answer to all three is yes, there is little reason for the failure to land in your queue. If only you can see the picture, closing that gap may be the most valuable work you do today.

Now suppose the layout only fits if the description of the controls is removed. The agent can try another arrangement. If the choice really is between omitting information and changing an agreed design, it should show the alternatives. You are needed because the goal is in question, even though the tools are working perfectly.

### Read a failure report

A good report lets the next person take one decision without rerunning the whole investigation. Here is an illustrative result from a catalogue repair.

```file
Before
At 800 pixels the third card dropped its Play link below a fixed-height panel. The link still received keyboard focus. At 799 and 801 it was visible with the same title.

Change
Cards now grow with their contents. The number of columns is unchanged.

Repeated
The original example at all three widths, then the same case with enlarged text. The focused link was visible. The existing keyboard tests passed.

Open
The new height moves the following row down on pages with long titles. A comparison is ready. No physical phone was available.
```

The open item is worth retaining even if the agent believes the change is an improvement. The person choosing between an even grid and extra space now has the comparison. The developer investigating another report can see exactly which conditions were tried.

### What to do when the check will not run

A failure to run and a failure of the behaviour are different outcomes. Ask the agent to run the smallest part that does work. If the browser is unavailable, the filtering rule may still be testable. If the data service is unavailable, a recorded example may be enough to reproduce a layout problem. Name the untried interaction in the report and leave the corresponding acceptance criterion open.

When a check fails intermittently, ask for the evidence from the first failure before allowing retries to obscure it. Repeat in a fresh session and then immediately after another test. A difference between those results suggests that state survives from one test to the next. A longer wait might conceal the symptom. Waiting for the page to reach the state the test actually needs is a better first remedy when timing is the cause.

### When to pay for a permanent check

Keep a short check for behaviour that matters, can fail again and is cheap to exercise. For an experiment due to be discarded this afternoon, a recording and a list of steps may suffice. For the control used to start every game on a site, the same broken interaction affects every visitor. It deserves a repeatable check even if the repair took one line.

Consider the cost of a false alarm. If the only check of a button compares the whole home page as a picture, a new game added on Friday may break the test every week. People soon learn to approve the new picture without looking. A small check that activates the button and observes the result is more likely to retain their attention. Use the picture for the layout it was intended to protect.

### Beyond the browser

Suppose an AI has prepared a weekly spreadsheet. Ask it to change one quantity on a copy and predict the effect on the relevant subtotal and grand total before recalculating. Try a blank entry, a zero and a return. A formula can give the expected total on the current figures while entirely omitting a row that happens to be zero. The changed input exposes the omission.

Now ask for the printed version. An entirely correct calculation may arrive at the meeting with the final column on a page of its own. The calculation and the print preview are the spreadsheet equivalents of the filtering rule and the visit to the site. An agent that can check both gives you back the time you would have spent carrying information from one tool to another.

### Try it yourself

Delegate a repair to an interaction you have already had to correct twice. Give the agent a way to reproduce it and the means to run the checks. Leave it responsible for demonstrating the repair and retaining a test that would catch a recurrence. Review what it could not try.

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
| Baseline | Observe the unmodified system under the same conditions. | Was it already broken? |
| Independent expected result | Determine the answer without calling the function being checked. | Work out the five answers by hand. |
| Repeatability | Control the data, initial state and relevant sources of variation. | Can the next attempt start with the same wind? |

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
| Baseline | The result before the change, used for comparison. |
| Seed | A starting value for a repeatable sequence of apparently random numbers. |
| Canvas | An area of a web page in which a program can draw, for example, a game. |
| Regression test | A check retained to detect the return of a previously observed fault. |
| False alarm | A check reporting a problem when the intended behaviour is intact. |

## Sources

The Playwright guides cover [assertions](https://playwright.dev/docs/test-assertions), [device emulation](https://playwright.dev/docs/emulation) and [accessibility testing](https://playwright.dev/docs/accessibility-testing), including the limits of automated scans.
