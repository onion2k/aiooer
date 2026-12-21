---
name: write-a-changelog
description: >-
  Draft a changelog or release notes for a specific audience and release range. Use when translating commits, issues and rollout evidence into changes people can act on.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Development'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'An identifiable release range and records showing what was included or made available.'
  recommended-model-size: 'medium'
  model-size-reason: 'Release notes require reconciling several records with what the audience can actually use.'
  inputs: 'The audience, starting and ending versions, deployment evidence and an example of the preferred format.'
  result: 'A changelog draft with traceable entries, supported migration steps and a separate list of unresolved release questions.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/9-software-development-workflows/#write-a-changelog'
  workflow: 'https://ai.ooer.com/skills/write-a-changelog/'
---

# Write a changelog

Agree the audience, release boundaries and publication status. Check the existing changelog for terminology, grouping and format. If the range is ambiguous, ask before deciding which changes belong.

1. Compare the release contents with commits, merged requests, issue records and deployment evidence. Account for reversions, feature flags and staged rollouts. Track the evidence and availability for each candidate entry.
2. Combine changes that produce one user-visible result. Describe the previous limitation and what the reader can now do. Omit internal changes with no relevant consequence for this audience.
3. Highlight supported breaking changes and required actions. Check migration steps against the affected versions. Qualify limited availability and keep unconfirmed changes out of shipped claims.
4. Trace every statement back to evidence. Check for missing changes, duplicates, unsupported dates and implied performance or compatibility promises. Keep private references out of public copy.

Return the draft in the established format. Provide source links and unresolved questions separately where appropriate. Clearly label unreleased work. Stop before tagging, publishing or sending announcements.
