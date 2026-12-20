---
name: direct-video-shot
description: >-
  Plan, generate or review a short video shot from a still image or concept.
  Use for image-to-video prompts, motion direction or reviewing a take for continuity. Define the starting frame, action, timing and cut point, then isolate the smallest useful revision.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Creative'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'A video tool to render a shot and access to the frames for visual review. A text assistant can plan the shot.'
  recommended-model-size: 'medium'
  model-size-reason: 'A short shot needs consistent motion, timing and a clear final frame.'
  inputs: 'The starting frame or concept, duration, intended movement and final frame.'
  result: 'A timed shot plan or take, with a specific revision if movement or continuity breaks.'
  lesson: 'https://ai.ooer.com/generative-media/3-video/#direct-a-single-shot'
  workflow: 'https://ai.ooer.com/skills/direct-a-single-shot/'
---

# Direct a single shot

Identify the shot's job, available starting frame, duration, format and intended final frame. Establish which properties must stay consistent with the reference. If an edit depends on a missing still, request it or offer a clearly labelled standalone plan.

Describe one readable action over time. Specify camera motion separately from subject motion, what motivates each movement and what should remain still. Give the shot a usable start and end for editing. For a loop, compare motion and position across the join.

Match the request to the tools. For planning, return a shot prompt, timing and acceptance checks. Generate only when requested and supported within the user's budget. When reviewing a clip, inspect the movement through time as well as the start, middle and end. Check object identity, direction, contacts, shadows, background drift and the cut. Report defects with times only if observed.

Choose a targeted revision. Simplify movement when identity drifts, adjust timing when an action is unreadable, or trim a usable section if that meets the brief. Preserve the chosen still and previously accepted takes. Clearly separate a proposed shot from rendered or reviewed footage.
