---
name: add-end-to-end-tests
description: >-
  Design or implement an end-to-end browser test for a user journey. Use to verify behaviour across components, reproduce a regression or check a visible outcome after navigation or a state change.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Development'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'A defined journey and expected outcome. Execution requires an isolated application, controlled data and browser tooling.'
  recommended-model-size: 'large'
  model-size-reason: 'Tracing failures across browser state, application services and fixtures can require several competing explanations.'
  inputs: 'The journey, starting state, visible success condition, permitted environment and existing test conventions.'
  result: 'A repeatable test or design, setup and run instructions, failure evidence and remaining limits.'
  lesson: 'https://ai.ooer.com/working-with-ai-advanced/9-software-development-workflows/#add-end-to-end-tests'
  workflow: 'https://ai.ooer.com/skills/add-end-to-end-tests/'
---

# Add end-to-end tests

Identify the outcome a user needs and the failure the test should expose. Read nearby tests and the project's setup instructions. Use a local or isolated test environment with disposable data. Stop at a design if implementation was not requested or a safe environment is unavailable.

1. Define an independent starting state, including identity, storage and test records. Include contrasting data so the wrong result cannot look correct. Plan cleanup limited to the test's own records.
2. Follow the user's actions through the interface. Prefer accessible roles and names or stable project test hooks. Wait for observable changes. Avoid fixed delays and dependencies on test order.
3. Assert the consequence of the action. If the interface reports success, also check the affected result. Where persistence matters, verify it after a reload, navigation or a fresh session as appropriate.
4. When authorised, use the existing runner. Try a known failing version if available and identify the exact assertion that catches the fault. Check the repaired version independently. Repeat from clean state to detect accidental reliance on earlier runs.

Report the test file or design, local and CI commands, observed results and untested conditions. Separate setup failures from product failures. Use sanitised traces or screenshots for diagnosis. Keep product fixes outside the test change unless requested.
