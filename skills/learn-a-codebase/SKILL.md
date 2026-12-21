---
name: learn-a-codebase
description: >-
  Help someone understand an unfamiliar repository by tracing one observable behaviour from its entry point to its result.
  Use for onboarding, explaining how a feature works or finding where to investigate a behaviour. Cite files, symbols and tests, and distinguish code inspection from runtime observations.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Development'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'Read access to the relevant source files. A local environment is optional for checking predictions.'
  recommended-model-size: 'medium'
  model-size-reason: 'Following a single behaviour requires connecting evidence across files while keeping track of assumptions.'
  inputs: 'A repository or source excerpts and one action, input or result you want to understand.'
  result: 'A short map of the behaviour, evidence for each step and a small exercise to check your understanding.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/9-software-development-workflows/#learn-a-codebase'
  workflow: 'https://ai.ooer.com/skills/learn-a-codebase/'
---

# Learn a codebase

Start with a question the reader can answer by observing the software. If they ask for a general introduction, suggest a small behaviour from the project documentation and agree on the starting input and expected result. Keep the investigation read-only.

1. Read the project instructions and identify the version, configuration and entry point that matter for this behaviour. If you lack access, ask for the smallest useful excerpt.
2. Follow one concrete input through the code. At each handoff, explain what changes, which decision controls the next step and where any state lives. Cite the file path and symbol. Mark boundaries you cannot trace, including external services.
3. Find a relevant test or fixture. Explain what its assertions establish and what they leave open. Predict what would happen if one input changed.
4. When authorised and safe, check the prediction using a focused local test or documented example. Avoid changes to the project or shared data. If you cannot run the check, give the reader the steps and expected observation. If the result differs, revisit the first unsupported link in the trace.

Return a short path from input to outcome, followed by the supporting evidence. Separate what you read, what you observed and what you inferred. Point out where to investigate first if the behaviour changes. Finish with one small variation the reader can predict and verify independently.
