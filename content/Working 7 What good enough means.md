# Part 7: What good enough means

2026-12-19 · Chris Neale

## About this part

This is the seventh of nine parts in the working with AI module. The aims of the guide, the layout every part follows and suggested reading routes are in [Introduction](file/0a139f54-ef01). Reading time is about 7 minutes, excluding the exercise.

The same piece of software can be adequate for one job and quite unsuitable for another. A script that helps its author find a few missing pictures might be useful for ten minutes. Put it in charge of a public catalogue and a mistake the author would have spotted and corrected by hand can recur every night.

## 1. Say what working means

**In plain terms.** Identify who will rely on the result, for how long and what happens if it fails. Then decide what evidence you need. **Who should read it:** anyone trying to decide how much effort a job deserves.

Suppose you need a list of all the games on your machine that have no preview image. You have a folder per game. The AI writes a short script to print the folders without a file called `preview.png`. You look down the list, spot a couple of games that use JPEGs, and move on. You have enough information to finish the job.

Now suppose that list is used every night to decide which games disappear from a public catalogue. Those two JPEGs matter. So does the difference between a missing image and a folder the script couldn't read.

| Standard | What you're asking | Evidence for the preview job |
| --- | --- | --- |
| Working | Did it solve the immediate problem? | The person preparing the catalogue found the missing pictures and checked the list |
| Correct against a specification | Does it follow the agreed rules over the relevant cases? | Examples cover supported formats, missing files and unreadable folders |
| Ready to operate | Can the team detect trouble and recover? | There is a way to see failures, restore the previous catalogue and change the rules safely |

You could write a perfectly correct implementation of the wrong rule. A test that requires every picture to be a PNG will faithfully reject those JPEGs. Someone still has to ask what the site actually supports.

### The cost of a single mistake

A short life doesn't guarantee a cheap mistake. A script that deletes the only copies of your originals can do a great deal of damage in a second. Ask for a read-only report first. Work on copies and check that you can recover the originals before allowing destructive changes.

## 2. Preserve understandability

**In plain terms.** An engineer may have no reason to read a particular piece of code today. They should be able to make sense of it when they need to change it. **Who should read it:** people who commission, review or maintain software.

### Understanding and understandability

There is a difference between an engineer understanding every line of a program and being able to understand any part of it when the need arises. The first takes a person's time today. The second depends on how the software is written, even if nobody ever has occasion to read some of it.

In the catalogue, an engineer should be able to find the rule about image formats, see which parts of the system depend on it and establish why an unreadable folder is treated differently from an empty one. Those are useful requirements to give the AI before it writes the code.

[Armin Ronacher and Mario Zechner discuss the limits of automated checks](https://www.aihero.dev/armin-ronacher-and-mario-zechner-on-coding-with-agents~fn8vd) in a November 2026 interview with Matt Pocock. Zechner describes an important difference between seeing a large collection of passing tests and seeing a particular reported fault reproduced by a failing test that passes after the repair.

For a consequential change, ask the author to show one such example and explain one failure the checks would miss. In the catalogue, a test can prove that an unreadable folder leaves the last picture in place. It takes a separate check to establish that anyone responsible for restoring access will hear about the failure.

### Give the AI a maintenance task

"The catalogue is to support a new image format. Show a colleague where to make that change, which behaviour to check and how to run the check. Explain what happens to games with a missing picture. Leave the implementation alone."

If the answer involves updating several lists in different places, ask why. Perhaps one list describes files the site can display and another describes formats a conversion tool can read. Combining them just because they're identical today could make the software harder to change.

Useful instructions for long-lived work include following the conventions of the surrounding code, naming the decision in the language the team uses, keeping responsibilities clear and recording surprising constraints. A test called "keeps the last known picture when storage is unavailable" explains a decision a future maintainer might otherwise undo.

## 3. Recognise when the purpose changes

**In plain terms.** Revisit the brief when a personal tool acquires a second user or starts running unattended. **Who should read it:** anyone whose prototype is becoming a service.

### Try it yourself

Find something you built for yourself that someone else now uses. Ask the AI to write down what it assumes about your machine, your data and the things you do by hand when it fails. Circle the assumptions the other person can't reasonably be expected to know.

Pick one. Turn it into a check, an explanation or a change to the software. Ask the other person to use it without you there. Where did they need you?

### Deep dive (optional): what to review now

The ability to understand code later doesn't excuse leaving important decisions unexamined today. In the catalogue, read the part that decides whether to remove an entry. Ask what happens if every image suddenly appears to be missing. Try that failure on a test copy.

Spend review time in proportion to the consequences and the strength of the checks. For the wider question of how a team shares responsibility, see [AI in the team](file/3e89a4fc-a0bc).

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Correctness | Behaviour agrees with the specification over the relevant inputs. | It follows the agreed rules. |
| Maintainability | A future contributor can locate, understand and safely modify behaviour. | Someone else can change it without guessing. |

## Misconceptions to correct

### "It's only going to run once"

**True:** The code may have no future maintenance cost.

**Misleading:** One run can still cause lasting damage.

**What to say:** What can it change? How easily could you undo the change?

### "If nobody has read it all, nobody can own it"

**True:** The team needs to understand consequential decisions.

**Misleading:** Ownership also depends on how readily the team can investigate and change the work later.

**What to say:** Show where the rule lives and how to check it.

## Glossary

| Term | Meaning |
| --- | --- |
| Specification | The behaviour the software is required to exhibit. |
| Read-only | Able to inspect something without changing it. |
| Maintainability | How readily someone can understand, repair and change a system. |
