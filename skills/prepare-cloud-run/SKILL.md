---
name: prepare-cloud-run
description: >-
  Prepare or diagnose a remote agent assignment by checking the checkout, environment, access, durable evidence and retry conditions.
  Use when moving a local task to a cloud agent, diagnosing different results across environments or recovering an interrupted job. Compare revisions, permissions, commands and evidence before a retry.
disable-model-invocation: true
metadata:
  author: 'Chris Neale'
  version: '1.1.0'
  category: 'Agentic'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'Local and remote setup details. Inspecting an actual run requires access to its logs or workspace.'
  recommended-model-size: 'medium'
  model-size-reason: 'Compare revisions, dependencies and test discovery before attributing a failure to the code.'
  inputs: 'The revision, setup commands, required access and any local or remote logs you can share.'
  result: 'A launch brief or diagnosis identifying missing prerequisites, evidence to keep and when a retry makes sense.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/3-working-with-cloud-agents/#prepare-a-cloud-run'
  workflow: 'https://ai.ooer.com/skills/prepare-a-cloud-run/'
---

# Prepare a cloud run

Establish whether the request is to plan, inspect or run a remote task. Preparing a brief grants no authority to upload data, provision resources, alter access or start a billable job.

1. Identify the intended revision, uncommitted inputs, runtime, dependencies, sample data and known local observation. Separate what lives only on the user's machine from what a clean worker can retrieve.
2. Check which identity, repositories, network destinations and persistent storage the job requires. Prefer a disposable workspace and non-sensitive fixtures. Never ask for credential values in chat or print environment dumps.
3. Give a read-only rehearsal that reports the actual revision, working directory, runtime and a known check with its exit status and observed cases. If authorised and tools are available, run it. Diagnose mismatches before commissioning a repair.
4. Describe the allowed changes, enforced limits, cancellation path and how to retrieve the patch and evidence outside the workspace. If asked to run, stay within the approved scope and verify the returned change against the intended revision.
5. For a lost run, inspect its job ID, existing branches, reviews and artefacts before retrying. If side effects are uncertain, reconcile them with the destination first.

Return the launch brief or observed run status, missing prerequisites and next safe action. Distinguish local simulation from a verified cloud result.
