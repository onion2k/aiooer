---
name: set-agent-goals
description: >-
  Turn a broad ambition into a bounded agent goal with a baseline, acceptance checks and stopping rules.
  Use before delegating an open-ended task or optimising a metric. Define a baseline, acceptance checks, limits and stopping rules, then test the goal against a misleading improvement.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Agentic'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'A description of the intended outcome and any baseline or constraints available.'
  recommended-model-size: 'medium'
  model-size-reason: 'A useful goal needs a measurable outcome and a way to spot shortcuts that harm users.'
  inputs: 'The change you want, how things work today and what must stay true.'
  result: 'An assignment for one run and a counterexample that meets the target while letting the user down.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/1-setting-goals-for-agents/#set-a-goal-for-one-run'
  workflow: 'https://ai.ooer.com/skills/set-a-goal-for-one-run/'
---

# Set a goal for one run

Separate the long-term benefit for the user from the change this run can demonstrate. Start from the existing brief, evidence and limits. If there is no trustworthy baseline, make measuring it the first step. Label any suggested thresholds as proposals.

1. Identify what the agent may change, what must stay true and which trade-offs belong to the user. Ask about an unsettled choice only if it changes the work.
2. Try to beat the proposed measure in a way that makes the user's experience worse. Include an empty or missing input where relevant. Add a check that rejects the shortcut. Keep named examples when an aggregate could conceal a loss.
3. Describe how to compare a candidate with the baseline under the same conditions. State which evidence can be obtained automatically and which needs a person.
4. Choose an end condition for success, exhausted budget, stalled progress and a decision outside scope. Distinguish a requested time or cost limit from one the runner can enforce.

Return a paste-ready assignment and one example of a result it should reject. If execution was also requested, carry out the agreed work within the available limits. Never treat a target as authority to weaken its check.
