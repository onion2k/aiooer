---
name: compare-agent-runs
description: >-
  Evaluate a change to a skill, model or agent workflow on paired tasks.
  Use when deciding whether to adopt a new model, prompt or review skill. Compare matched runs, account for human effort and flag regressions that an average could hide.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Agentic'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'Comparable tasks, run evidence and a measure of review effort or quality.'
  recommended-model-size: 'medium'
  model-size-reason: 'The comparison needs to separate changes in the work from changes in the model or skill.'
  inputs: 'Matched tasks, results from both versions and the human effort each took.'
  result: 'A recommendation on where to use the change, which failures matter most and what would change the recommendation.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/5-improving-the-way-agents-work/#compare-agent-runs'
  workflow: 'https://ai.ooer.com/skills/compare-agent-runs/'
---

# Compare agent runs

Name the change under test and the outcome that would justify keeping it. Include a result that would cause rejection regardless of the average. Ask for missing evidence only when it changes the decision.

1. Choose representative cases, a known failure and a case the proposed intervention should leave alone. Reserve an unseen case. Write expected decisions before examining outputs and keep these separate from the agent being evaluated.
2. Compare candidates on the same inputs in fresh working states. Hold other variables constant where possible. Record versions, tools, budget and any differences that confound the comparison. Run only authorised trials.
3. Compare decisions case by case, including improvements, regressions and unverified results. Separate waiting time, human review effort and metered cost. If frequencies are available, weight by expected workload and show the arithmetic.
4. Recommend adoption, narrower use, another trial or retirement. Identify the next observation that would change the decision. Distinguish observed runs from projections and never invent missing measurements.
