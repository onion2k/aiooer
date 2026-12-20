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

Choose a workflow to jump to a worked exercise and copy its assignment. To reuse the method on your own work, open the skill file, read it and save it as `SKILL.md` inside a folder named after the skill in your agent's skills directory. You can also paste the instructions into chat. [How skills work](file/8d27b5e4-c019) explains what an agent loads.

### Everyday workflows

Try the weekly report in chat or bring a job of your own.

| Where you are | Workflow | Skill file |
| --- | --- | --- |
| You have an idea and need to agree the job | [Agree the brief](file/c03b8f42-9e21) | [agree-the-brief](file/c03b8f42-9e31) |
| The agent can work on its own if it can tell when it's wrong | [Prove the check](file/c03b8f42-9e22) | [prove-the-check](file/c03b8f42-9e32) |
| You need to judge the result or leave it for someone else | [Resume the work](file/c03b8f42-9e23) | [resume-the-work](file/c03b8f42-9e33) |

For common coding and team tasks, try [Software development workflows](file/c03b8f42-9e24): seven copyable assignments for prototyping, learning a codebase, writing a ticket, adding unit and end-to-end tests, writing a changelog and preparing a weekly update. Each explains what to supply and how to judge the result.

### Advanced agent workflows

Start with [setting goals](file/c03b8f42-9e1b) for the full course. For a particular job, go straight to the exercise.

| Workflow | Skill file |
| --- | --- |
| [Set a goal for one run](file/c03b8f42-9e1b#set-a-goal-for-one-run) | [set-agent-goals](file/c03b8f42-9e34) |
| [Run a repair loop](file/c03b8f42-9e1c#run-a-repair-loop) | [run-agent-loop](file/c03b8f42-9e35) |
| [Prepare a cloud run](file/c03b8f42-9e1d#prepare-a-cloud-run) | [prepare-cloud-run](file/c03b8f42-9e36) |
| [Coordinate a change across repositories](file/c03b8f42-9e1e#coordinate-a-change-across-repositories) | [coordinate-repos](file/c03b8f42-9e37) |
| [Compare agent runs](file/c03b8f42-9e1f#compare-agent-runs) | [compare-agent-runs](file/c03b8f42-9e38) |

### Image, video, audio and 3D workflows

Use one paper boat to try four kinds of generation. A text assistant can prepare the prompts and checks. To judge the result, take them to a tool that can make or inspect the asset.

| Workflow | Skill file |
| --- | --- |
| [Direct an image from brief to final crop](file/4b1e90c7-3d28#direct-an-image-from-brief-to-final-crop) | [direct-image-generation](file/c03b8f42-9e39) |
| [Direct a single shot](file/9a63f5d1-7c40#direct-a-single-shot) | [direct-video-shot](file/c03b8f42-9e3a) |
| [Make a sound cue](file/c5d82e16-0f9b#make-a-sound-cue) | [design-sound-cue](file/c03b8f42-9e3b) |
| [Check a generated 3D prop](file/1f7a3b94-e652#check-a-generated-3d-prop) | [review-3d-prop](file/c03b8f42-9e3c) |
