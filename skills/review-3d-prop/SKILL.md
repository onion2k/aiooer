---
name: review-3d-prop
description: >-
  Turn a visual reference into a brief and acceptance test for a generated 3D prop.
  Use to brief a 3D generator or review a prop after import. Check dimensions, pivot, unseen surfaces and material behaviour in the intended scene.
metadata:
  author: 'Chris Neale'
  version: '1.0.0'
  category: 'Creative'
  source: 'https://github.com/onion2k/aiooer'
  homepage: 'https://ai.ooer.com/'
  language: 'en-GB'
  requirements: 'A reference or asset description. Verification requires the asset and a 3D application that can import it.'
  recommended-model-size: 'medium'
  model-size-reason: 'The assistant must translate visual clues into separate checks for geometry, scale and movement.'
  inputs: 'A reference, real dimensions, intended movement and the application that will import the asset.'
  result: 'A generation brief and checks for scale, geometry and movement, including what still needs testing in the scene.'
  lesson: 'https://ai.ooer.com/generative-media/5-3d/#check-a-generated-3d-prop'
  workflow: 'https://ai.ooer.com/skills/check-a-generated-3d-prop/'
---

# Check a generated 3D prop

Identify the destination application, expected dimensions, viewing angles, movement, format and any actual performance constraints. Separate appearance in a reference image from geometry the user needs in the scene. Flag unseen surfaces that require interpretation.

For a brief, specify shape, scale, pivot, important silhouettes, material boundaries and export needs. Ask for neutral views when a decorative image hides the shape. For generation or repair, use suitable tools only when requested and available. Preserve the original.

Inspect the mesh from relevant directions, including any hidden side that can become visible. Check for holes, detached pieces, shading errors and texture seams. Distinguish intentional open surfaces from defects. Import a copy in the target application if available and verify units, orientation, pivot, materials and motion at intended viewing distance. Apply budgets only when known.

Report which checks passed, what was inferred from previews and what still requires the file or target application. Prioritise the smallest repair that resolves a visible or functional defect. Never certify geometry or performance from a beauty render alone.
