---
name: write-a-ticket
description: >-
  Draft a reviewable development ticket from a bug report, feature request or investigation. Use when a team needs a clear problem, scope and observable acceptance criteria before implementation.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Development'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'An issue or request and access to the evidence the reporter can share.'
  recommended-model-size: 'medium'
  model-size-reason: 'The work involves separating observed facts, possible causes and product decisions that affect acceptance.'
  inputs: 'The affected user, reported situation, intended outcome and any team template or supporting evidence.'
  result: 'A draft ticket with scope, evidence, testable acceptance criteria and open decisions.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/9-software-development-workflows/#write-a-ticket'
  workflow: 'https://ai.ooer.com/skills/write-a-ticket/'
---

# Write a ticket

Use the team's issue template if supplied. Identify who is affected, what they are trying to do and the impact of the current behaviour. Ask about any missing decision that changes the scope. Mark other gaps explicitly.

1. For a defect, capture the affected version, environment, preconditions, smallest known reproduction, expected behaviour and actual result. Distinguish a reported symptom from one you reproduced. For a feature, explain the current limitation and the outcome the user needs.
2. Cite supporting reports, tests or code where available. Keep suspected causes in a separate hypothesis section. Remove secrets and personal details from examples.
3. Define what is in scope and what must remain unchanged. Write acceptance criteria as starting conditions, actions and observable outcomes. Include a relevant edge case and a neighbouring behaviour that must keep working.
4. Read the ticket as someone unfamiliar with the discussion. Check that a teammate could verify each criterion without knowing your proposed implementation. Flag conflicting expectations for a decision.

Return a concise title and draft ready for review. Leave unsupported priority, ownership, frequency and estimates unset. Stop before implementation or posting to an issue tracker.
