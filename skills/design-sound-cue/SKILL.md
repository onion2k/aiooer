---
name: design-sound-cue
description: >-
  Design or review a short generated sound effect for a game, interface or video.
  Use when a game or interface sound must convey an event, repeat cleanly or remain clear in a mix. Specify timing and texture, then test the cue against nearby sounds.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Creative'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'Audio generation or editing tools to create the cue and playback to check it by ear.'
  recommended-model-size: 'small'
  model-size-reason: 'One event with a known duration and repeat interval gives the assistant a narrow drafting task.'
  inputs: 'The event, playback conditions, repeat interval and sounds that need to stay audible.'
  result: 'A cue brief or take, a listening test and a targeted change for any problem you hear.'
  lesson: 'https://ai.ooer.com/generative-media/4-music-and-audio/#make-a-sound-cue'
  workflow: 'https://ai.ooer.com/skills/make-a-sound-cue/'
---

# Make a sound cue

Identify the event a listener must recognise, its timing, playback context, duration, repetition rate and other sounds that must remain audible. Ask for a reference only if matching or editing it matters.

Write a generator-ready prompt describing the sound source, attack, body, decay, perspective and exclusions. Distinguish a one-shot effect from a seamless loop. For synchronisation, state the intended onset relative to the event.

For a requested render, use available tools within the approved budget. With no audio tool, return a prompt and listening test. If audio is available for review, listen in isolation and in context at the intended spacing. Check onset, tails, unwanted speech or music, clicks, masking and whether a second trigger obscures the first. For a loop, inspect the join over several repetitions.

Recommend one change tied to a heard defect. Keep the accepted take and any timing notes. Distinguish suggested edits from rendered files and observed results. Leave publication and rights decisions to the user.
