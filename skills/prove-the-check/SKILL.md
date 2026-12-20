---
name: prove-the-check
description: >-
  Test whether a proposed check really catches a known failure, or investigate a change against an accepted baseline.
  Use before trusting a passing test, a report comparison or an automated feedback loop. Try a known failure and a good case, explain false positives and preserve the accepted baseline.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Everyday'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'An agreed rule and sample inputs. Running automated checks also needs a test environment.'
  recommended-model-size: 'medium'
  model-size-reason: 'The agent needs to construct a convincing counterexample and distinguish a faulty check from a faulty result.'
  inputs: 'An agreed rule, a correct result and a plausible mistake.'
  result: 'A repeatable test that distinguishes them, with evidence of what it caught and what it missed.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/7-prove-the-check/#give-it-a-bad-answer-on-purpose'
  workflow: 'https://ai.ooer.com/skills/prove-the-check/'
  related-workflows: 'https://ai.ooer.com/skills/add-unit-tests/ https://ai.ooer.com/skills/add-end-to-end-tests/'
---

# Prove the check

Identify the decision the check supports. Find the agreed rule and a concrete case where a plausible wrong answer would pass a weaker check. If the rule is unclear, show the competing outcomes and ask which is wanted.

1. Derive the expected result independently from a source example, a manual calculation or an observed journey. Record the inputs and conditions so someone else can repeat it.
2. Run the check against a known failure and a known good case. Use a fixture, isolated copy or existing failing version. Preserve originals and unrelated work. Verify the failure occurs for the intended reason. A missing tool proves nothing about the behaviour.
3. If both pass or both fail, inspect what the check actually observes. Refine it within scope and repeat. If a required environment is unavailable, give a precise manual check and label it unrun.
4. For a changed baseline, compare like with like. Repeat noisy measurements, isolate changes to inputs or method and identify the affected cases. Keep the existing reference until the change is explained and authorised.
5. If a repair is in scope, fix the cause and repeat the original journey and a neighbouring case. Stop if further attempts add no evidence, a limit is reached or the rule needs a decision.

Return the expected and observed outcomes, evidence locations, what the check misses and the smallest useful repeatable check. Separate an observation from a judgement about whether the change is acceptable.
