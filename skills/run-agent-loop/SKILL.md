---
name: run-agent-loop
description: Carry an authorised repair through reproduction, diagnosis, bounded attempts and independent verification. Use when a runnable task needs repeated tool feedback or a stalled agent needs a change of approach.
---

# Run a repair loop

Read the goal, permitted changes, environment, budget and acceptance check. Keep the original check and a way to compare with the starting state. Preserve unrelated work. If tools are unavailable, give a reproducible next step and mark the task unverified.

- Reproduce the failure. Distinguish a check that could not run from a check that observed the fault. If the baseline passes, inspect the reported conditions before proposing a change.
- Choose the smallest observation that distinguishes plausible causes. Predict what would change. Make a reversible change within scope, run the focused check and inspect the actual output.
- After each attempt record the change, result and new evidence. Compare regressions with the previous state. If the same failure recurs, test a different explanation before another edit. Avoid resetting the user's files.
- Stop on a verified result, exhaustion of the agreed budget, lack of a useful new observation or a decision outside scope. Count retries across restarts. Where no budget is supplied, propose a small limit appropriate to the cost before any open-ended run.
- Verify against the original check and a neighbouring case. Use a clean copy when practical. Report the actual commands, evidence, remaining uncertainty and any unrun checks. Keep release or shared writes within explicit authorisation.
