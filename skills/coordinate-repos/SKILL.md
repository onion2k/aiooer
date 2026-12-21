---
name: coordinate-repos
description: >-
  Plan or carry out a change shared by independently versioned repositories.
  Use when a change to an interface, library, build process or shared convention affects other projects. Map ownership, test mixed versions and plan rollout and rollback across repositories.
disable-model-invocation: true
metadata:
  author: 'Chris Neale'
  version: '1.2.0'
  category: 'Agentic'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'A description of the dependency and which versions must work together. Implementation requires access to each affected repository and its checks.'
  recommended-model-size: 'large'
  model-size-reason: 'The agent must track mixed versions, dependencies and recovery across several independent releases.'
  inputs: 'The proposed change, affected repositories, dependency links and supported versions.'
  result: 'A compatibility table, work for each repository and an order for releasing or reversing the changes.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/4-working-across-repositories/#coordinate-a-change-across-repositories'
  workflow: 'https://ai.ooer.com/skills/coordinate-a-change-across-repositories/'
---

# Coordinate a change across repositories

Trace one use of the dependency from the project that defines it to each project that relies on it. Include generated artefacts and indirect consumers. Check local instructions, revision, uncommitted work, permissions and owner in each available repository. Identify inaccessible projects explicitly.

- Describe the old and new behaviour and what happens when a dependency is missing or out of date. Surface any product decision that changes compatibility. Record a minimal shared example and who owns the contract.
- Split work into assignments with a named repository, base, permitted files, expected output and check. Identify which tasks can overlap, which must wait and who integrates. Use separate workspaces for concurrent writers. Delegate or modify repositories only as requested and allowed.
- For implementation, retain separate reviewable changes. Identify each candidate by revision or base plus patch. Test the actual changed dependency with the projects that use it. Test relevant old/new combinations, including the order in which changes can arrive and the outcome if only one is reverted.
- Report each pair with expected result, observed result and evidence. Label predictions, simulations and missing access. A local substitute cannot establish integration.
- Recommend a release order, observation after each step, stop conditions and recovery that preserves the agreed behaviour. Leave merging, publishing and switching live behaviour to explicitly authorised steps.

If planning only, return the assignments, compatibility table and unresolved decisions without editing anything.
