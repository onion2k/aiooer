---
name: run-agent-loop
description: >-
  Use a repair loop when an observed result differs from the intended behaviour and you can check the effect of a change.
  Reproduce the gap, test one explanation at a time and stop when the evidence or agreed limits tell you to. Use for code, data, documents or repeatable processes.
disable-model-invocation: true
metadata:
  author: 'Chris Neale'
  version: '1.2.0'
  category: 'Agentic'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'A safe starting state, a repeatable check and permission for any changes.'
  recommended-model-size: 'large'
  model-size-reason: 'A repair can require several rounds of diagnosis while preserving earlier evidence and constraints.'
  inputs: 'What happened, what you expected, how to check it, what may change and the attempt or cost limit.'
  result: 'A record of the starting fault, what each attempt established, the final checks and why the loop stopped.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/2-running-an-agentic-loop/#run-a-repair-loop'
  workflow: 'https://ai.ooer.com/skills/run-a-repair-loop/'
---

# Run a repair loop

Agree what counts as fixed, what must keep working and which changes are authorised. Establish a limit on attempts, time or cost. If none is supplied, propose a small limit before starting. For advice alone, describe the next test and wait.

## Establish the starting point

Preserve the original work, inputs and acceptance check. Reproduce the reported result and record the difference from the expected outcome. Choose a nearby case that already works. If the fault does not appear, investigate the conditions that differ. If you cannot run the check, give the user the smallest useful test and mark the repair unverified.

## Repeat while the evidence improves

1. Choose a possible cause. Predict an observation that would distinguish it from another explanation.
2. Make one reversible change within scope. Work on a copy where possible. Preserve unrelated work and keep the success criteria fixed.
3. Repeat the same check under comparable conditions. Record the prediction, change, actual result and what it rules out. Include commands or other steps needed to repeat the observation.
4. If the fault persists, use the new evidence to choose a different test. Undo your own unsuccessful change when safe. If the check passes, move to verification.

Stop if there is no useful next test, the agreed limit is reached or the next step needs a decision outside scope. Count attempts across restarts. Never weaken a check to get a pass.

## Verify and hand back

Repeat the original check independently where possible and recheck the nearby case. If either fails, count any further attempt against the same limit. Explain what changed, what remains uncertain, why you stopped and which checks you could not run. Keep publication, release and shared writes within explicit authorisation.
