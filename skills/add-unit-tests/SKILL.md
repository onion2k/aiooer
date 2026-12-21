---
name: add-unit-tests
description: >-
  Design or add focused unit tests for a rule, function or component. Use to cover a boundary, capture a regression or verify that an existing test would catch a plausible implementation mistake.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Development'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'An agreed behaviour and examples of the project’s test conventions. Execution requires an isolated test runner.'
  recommended-model-size: 'medium'
  model-size-reason: 'Choosing inputs that distinguish plausible implementations depends on understanding the rule and its boundaries.'
  inputs: 'The unit, its contract, any known failing example and the permitted changes.'
  result: 'Focused cases or test files, expected outcomes, evidence of what the tests catch and any gaps.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/9-software-development-workflows/#add-unit-tests'
  workflow: 'https://ai.ooer.com/skills/add-unit-tests/'
---

# Add unit tests

Establish whether the request is for a test design or working tests. Read the contract, callers and nearby tests. If they disagree, show a concrete input where the answers differ and ask which outcome is intended.

1. Write down inputs and expected outputs before reading the implementation for coverage gaps. Include a typical case, a contrasting case and a meaningful boundary. For a regression, reduce the failure to the smallest example that still exhibits it.
2. Explain which mistake each case would catch. Derive the expectation from the agreed rule. Avoid copying the implementation into the assertion or checking a private call sequence unless that sequence is part of the contract.
3. When edits are authorised, use the existing test framework. Give each case a clear name and independent setup. Control time, randomness and external dependencies only where needed. Keep changes to production behaviour separate.
4. Run the focused tests. Where safe, demonstrate a relevant failure using a known broken revision or a disposable copy with one plausible fault. Check the intended assertion fails. Run the unchanged subject again and then the relevant suite.

Return the cases, files, commands and observed outcomes. Distinguish a failing assertion from an environment problem. If you cannot execute a check, label it unverified and explain how to run it.
