# Part 10: A short checklist

2026-12-19 · Chris Neale

## 1. Establish shared understanding

Use this checklist to decide where the work needs your attention. One conversation can settle several items. Once the agent has what it needs, let it get on with the job.

- [ ] **Explain the need.** Who is trying to do what, and what gets in the way?
- [ ] **Share the context.** Give the agent the project, examples and evidence behind the request.
- [ ] **Invite a challenge.** Hear the agent's proposal before sharing yours. Resolve any assumption that would change the outcome.

## 2. Agree the approach

- [ ] **Review the plan.** Let the agent investigate. Decide which choices matter enough to settle now and which need a trial.
- [ ] **Define success.** Agree what a person should be able to do, one awkward case and how good the result needs to be.
- [ ] **Set the limits.** Which decisions can the agent make? Which consequences need your approval?

## 3. Enable autonomous execution

- [ ] **Provide a working environment.** Can the agent run the work, inspect the result and repeat the checks safely?
- [ ] **Delegate the outcome.** Leave the agent free to choose the steps, use smaller agents where useful and take responsibility for the combined result.
- [ ] **Agree when to stop.** Let it find faults, fix them and try again. Ask it to come back if it runs out of evidence, makes no progress or needs a decision outside its remit.

## 4. Exercise judgement

- [ ] **Look when it matters.** Try an early version if seeing it could change the direction.
- [ ] **Judge the evidence.** Try the original task. Check what passed, what remains uncertain and what needs independent review.
- [ ] **Decide whether to finish.** If the goal is met, stop. If it falls short, describe the gap and let the agent reconsider its approach.

## 5. Preserve what matters

- [ ] **Keep the reasoning.** Record decisions a future contributor would struggle to reconstruct.
- [ ] **Keep useful checks.** Turn recurring failures into tests that can be run again.
- [ ] **Leave a usable result.** For lasting work, can someone else understand and change it? For an experiment, keep the finding that settles the decision.

## 6. Examples of delegating an outcome

Each example is a complete assignment. The first leaves a design choice to a person, the second gives the agent room to finish a repair, and the third ends when a decision can be made.

```assignment
A games showcase ready to try

Build a local showcase where someone with five minutes to spare can discover a game they can play on their device, play a round and return to choose another.

Look at the games and research how other collections help visitors choose. Recommend a direction and show an early version if there's a design choice worth seeing. Once the direction is agreed, use your judgement to finish and polish the site.

Use the browser and Playwright to try the journeys yourself, including keyboard use and narrow screens. Fix what gets in the way and check again. Bring back a working preview, the evidence and anything that still needs a player to judge. Leave the games and the live site alone.
```

```assignment
A filter that survives the return journey

On the local games site, a visitor who selects Touch, plays a game and uses Back sometimes sees every game even though Touch is still selected. Restore the visitor's choice without changing which games qualify.

Take the repair through to a verified result. Use the existing tests and browser, keep a regression test that fails on the old version and check that clearing the filter still restores the full list. Choose the implementation. If the evidence contradicts the agreed rule, bring the conflicting example back for a decision.

Leave a reviewable change with the cause, the checks run and any remaining uncertainty. Keep publication separate.
```

```assignment
A decision about the weekly report

The team spends Monday morning assembling a report. Establish whether a shorter version would still let the team decide which overdue orders need attention. Use the supplied sample records and last week's report. Keep the originals unchanged.

Choose the format and check the figures independently. Account for cancellations and missing dates. Investigate discrepancies and flag any rule that would change which orders appear.

Bring a one-page example, a comparison showing whether the decisions would change and a recommendation for the next meeting. Stop there. Automating the report can wait until the team has tried it.
```

For a worked example of the whole process, see [the showcase from first conversation to handover](file/c03b8f42-9e19).

## 7. Try a guided workflow

Ready to leave an agent working on its own? Start with [setting goals](file/c03b8f42-9e1b), then [run a local loop](file/c03b8f42-9e1c), [move it to the cloud](file/c03b8f42-9e1d), [work across repositories](file/c03b8f42-9e1e) and [compare the results](file/c03b8f42-9e1f).

For practice in chat, try the report assignment with sample records. Pick the point where you need help. Each workflow has a prompt to copy and a reusable skill.

| Where you are | Workflow | Skill file |
| --- | --- | --- |
| You have an idea and need to agree the job | [Agree the brief](file/c03b8f42-9e21) | [agree-the-brief](file/c03b8f42-9e31) |
| The agent can work on its own if it can tell when it's wrong | [Prove the check](file/c03b8f42-9e22) | [prove-the-check](file/c03b8f42-9e32) |
| You need to judge the result or leave it for someone else | [Resume the work](file/c03b8f42-9e23) | [resume-the-work](file/c03b8f42-9e33) |

For common coding and team tasks, try [Software development workflows](file/c03b8f42-9e24): seven copyable assignments for prototyping, learning a codebase, writing a ticket, adding unit and end-to-end tests, writing a changelog and preparing a weekly update. Each explains what to supply and how to judge the result.
