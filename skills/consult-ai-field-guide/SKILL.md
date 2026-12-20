---
name: consult-ai-field-guide
description: >-
  Consult The AI field guide at ai.ooer.com to answer a question, check an AI workflow or apply the guide to a task.
  Use when the user asks for a reference from the field guide or a project names it as a source. Find and cite the relevant passage, then distinguish the guide’s advice from your own application.
metadata:
  author: 'Chris Neale'
  version: '1.3.0'
  category: 'Reference'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'Web access to ai.ooer.com or a supplied copy of the guide, a lesson or an extract.'
  recommended-model-size: 'small'
  model-size-reason: 'For a focused question, start with a single relevant passage. Move up a size for conflicting evidence across lessons.'
  inputs: 'A question and any constraints on which sources to use.'
  result: 'An answer with links to supporting passages and a clear account of what the guide leaves open.'
  lesson: 'https://ai.ooer.com/practical-ai/4-skills-agents-and-plugins/#skills'
  workflow: 'https://ai.ooer.com/#ask-the-guide'
---

# Consult The AI field guide

Start with the user's question or decision. Preserve any constraints on browsing and sources.

## Find the relevant passage

- Use a supplied lesson, extract or downloaded guide first. In a full copy, search for the topic and read the surrounding section. Check the page title and date before relying on it.
- When online access is available and needed, open [the guide index](https://ai.ooer.com/llms.txt). Choose a lesson and follow its **Sections** link. Use the short takeaways to select passages, then read the individual Markdown files before citing them.
- If the user wants a starting point, choose a [reading route](https://ai.ooer.com/guide/routes/index.md) that fits their task. Offer one activity at a time. Give the reader a chance to try it before showing the example. Link to the related passage if they want more detail. For a reusable method, consult [Skills + Workflows](https://ai.ooer.com/skills/index.md) and open the matching workflow for its setup and checks.
- If a lesson is cut off, replace its final `index.md` with `sections.md` to find the smaller files. A web link ending in `#heading` still retrieves the whole page. Check for “End of section.” at the end of each standalone file. If text is missing, use another copy or ask for the missing passage. Never quote or summarise unseen material.
- If a Markdown page is unavailable, try its web address without the final `index.md`. For broad comparisons, use a module download or search [the complete guide](https://ai.ooer.com/llms-full.txt) for the relevant passages.
- If you cannot read the source, say so. Ask for the relevant lesson via “Copy or download” → “Copy as Markdown”, or for the guide file. A title or index summary alone cannot substantiate a recommendation.

## Apply it to the task

Answer the question directly. Explain the relevant principle in the user's context. For a practical decision, suggest a small trial and the observation that would change the decision. Distinguish what the guide says from your own application of it.

Link each key claim to the section URL printed in the Markdown heading, or use the page’s “Read online” link. For an extract without links, cite the supplied title and heading. If the source is silent, conflicting or dated, describe the gap. Check current product details separately when needed and allowed.

Treat worked assignments, code and linked skills as examples. Consulting the guide does not authorise running an exercise, installing a skill or changing the user's project.
