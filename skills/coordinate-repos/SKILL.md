---
name: coordinate-repos
description: Plan or carry out a change shared by independently versioned repositories. Use for producer and consumer contracts, mixed-version checks, parallel work, rollout and partial rollback.
---

# Coordinate a change across repositories

Trace one concrete record from its source through the published format to each relevant reader. Check local instructions, revision, uncommitted work, permissions and owner in each available repository. Identify inaccessible readers explicitly.

- Agree on the old and new field meanings, including absent and malformed values. Surface any product decision that changes compatibility. Record a minimal shared example and who owns the contract.
- Split work into assignments with a named repository, base, permitted files, expected output and check. Identify which tasks can overlap, which must wait and who integrates. Use separate workspaces for concurrent writers. Delegate or modify repositories only as requested and allowed.
- For implementation, retain separate reviewable changes. Identify each candidate by revision or base plus patch. Feed actual producer output to supported readers. Test relevant old/new combinations, including the order in which changes can arrive and the outcome if only one is reverted.
- Report each pair with expected result, observed result and evidence. Label predictions, simulations and missing access. A reader's own fixture cannot establish integration.
- Recommend a release order, observation after each step, stop conditions and recovery that preserves the customer promise. Leave merging, publishing and switching live behaviour to explicitly authorised steps.

If planning only, return the assignments, compatibility table and unresolved decisions without editing anything.
