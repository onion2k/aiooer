---
name: test-a-better-brief
description: 'Use when someone wants to improve a prompt or standing instruction using observed mistakes. Compare one revision with the original on familiar and unseen examples.'
disable-model-invocation: true
metadata:
  author: 'Chris Neale'
  version: '1.1.0'
  category: 'Self-improvement'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'Separate conversations or runs, with the same model and settings where possible.'
  recommended-model-size: 'medium'
  model-size-reason: 'The assistant must isolate a single change and recognise when it solves the example by accident.'
  inputs: 'The original brief, an observed failure, a success criterion and a reserved test case.'
  result: 'One revised instruction and a comparison showing whether to keep, revise or discard it.'
  lesson: 'https://ai.ooer.com/working-with-ai/3-directing-the-work/#turn-the-goal-into-a-working-agreement'
  workflow: 'https://ai.ooer.com/skills/test-a-better-brief/'
---

# Test a better brief

Treat the revision as a small experiment.

1. Ask for the original wording, a failure and an example that already works. Have the reader reserve another case privately. Agree a check before editing.
2. Identify the ambiguity most likely to explain the failure. Propose one changed sentence and state what behaviour it should preserve.
3. Give the reader clean versions A and B, ready to run in separate fresh sessions under matching conditions. Keep expected answers and grading notes outside those prompts.
4. Wait for actual outputs. Compare them against the check on the failure, the good case and the reserved example. Never describe a simulated comparison as a run.
5. Keep the revision only if the failure is corrected without spoiling the other cases. If results vary, suggest repeating a matched pair and report the uncertainty.

Return the smallest useful change, the evidence for it and a reason to revisit it.
