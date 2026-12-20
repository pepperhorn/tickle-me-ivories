# WIP Ledger

> Single writer: the **lead**, on the main branch only. Implementers report status through their return handoff.
> Status: proposed · specced · planned · dispatched · in-review · changes-requested · ready · merged · closed · blocked · parked

Next ID: 0004

## Active

| K | Title | Status | Owner (provider/model) | Branch | PR | Worktree | T3 task/thread | Spec | Plan | Latest handoff | Updated |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0001 | Guitar/bass fretboard template and Tele artwork (existing WIP) | in-review | lead / Codex; earlier Astra and ClaudeCRF work | orch/0001-fretboard-baseline | [draft #5](https://github.com/pepperhorn/tickle-me-ivories/pull/5) | /home/shaun/tickle-me-ivorys | prior shared-checkout tasks ended; no active dispatch | [existing design](../superpowers/specs/2026-10-26-fretted-instrument-views-design.md) | — | — | 2026-10-26 |
| 0002 | More realistic Tele artwork | proposed | lead / Codex (design) | master (docs only) | — | /home/shaun/tickle-me-ivorys | — | [spec](../specs/0002-realistic-tele-artwork.md) | [draft plan](../plans/0002-realistic-tele-artwork.md) | — | 2026-10-26 |

Item 0001 tracks work that predates orchestration. The visual template, CSS
skins, scene integration, B-flat preference, and partial ClaudeCRF Tele artwork
with lead CSS integration are preserved on orch/0001-fretboard-baseline at
9591a659cb3b39c92af26b4a6045206c485d31dd and pushed as draft PR #5. No new
orchestration implementation plan exists for this inherited baseline. The earlier visual-template proposal and unfinished arrangement
design are separate scopes; do not treat this ledger row as implementation
approval for the arrangement optimiser. Final artwork acceptance is pending.
The owner authorised preserving the existing WIP as a feature-branch baseline
on 2026-10-26. Review it before merging; it has not become approved artwork or
a merged release. Future worktrees that need it must start from this branch's
commit or a later merged baseline, rather than master alone.

PR #5 is a work-in-progress preservation PR. It has not received cross-model
review or final visual acceptance; do not merge until those gates are met.

## Done / closed

| K | Title | PR | Merged | Notes |
|---|---|---|---|---|
| 0003 | MusicXML repeat playback | [#6](https://github.com/pepperhorn/tickle-me-ivories/pull/6) | 480ee9b | Source merged. No package release. |

## Log
<!-- One line per status change, newest first: YYYY-MM-DD NNNN old→new — note -->
2026-12-20 0003 ready→merged→closed — Direct owner instruction “Keep merging if green” following approval request. Reviewed c263014, full local gates green, no hosted checks, merged 480ee9b identical outside docs.
2026-12-20 0003 in-review→ready — [Review approved](https://github.com/pepperhorn/tickle-me-ivories/pull/6#pullrequestreview-6432584630) c263014b337848f68e6916866d9d972224feb6ef. Four scores confirmed, 1382 tests passed, one skipped, lint/check/build passed with published PepperScore 0.3.0. No GitHub checks. Browser/audio not tested. 546 changed lines, waiting on human merge approval.
2026-12-20 0003 changes-requested→in-review — c263014 third endings fixed, 1382 passed, 1 skipped, all four scores passed. claudeAgent_claudecrf claude-opus-5-5 high task node:delegated-task:command%3Amcp%3A43e37c63-fadf-4768-8d32-ce6aebd4da2c%3Aremote-delegate%3A0003-review-r2-wsl child mcp:launch:718f66ccb8caf10eeed15b9dde19f8032f3531e76ff10d468f3dc3f7ee19e7f9.
2026-12-20 0003 in-review→changes-requested — [Review](https://github.com/pepperhorn/tickle-me-ivories/pull/6#pullrequestreview-6432511057) confirmed all four scores but third endings can disappear. Fix both shapes with regression tests and written fallback. Cursor limits and D.C./D.S. deferred. mcp:launch:a0a2ea580ba5e87f6ffed1be6b32267b529e63b46afb0b62b48edeeb2b68532d run:thread:mcp%3Alaunch%3Aa0a2ea580ba5e87f6ffed1be6b32267b529e63b46afb0b62b48edeeb2b68532d:ordinal:2 node:delegated-task:command%3Aremote-followup%3Amcp%253A13a3f421-9cab-4a77-9678-1cb6981e2797%3Ad5eb867a-765b-4096-974a-d6cff09b8fe8%3Amessage%253Amcp%253Aclient%25253A6ede3875-f22f-4681-9c6c-ee4fc001c5fd%253Athread-send%253Afwd%25253A3023106df90ba5b72af094df96b2ff55ba6888abb2f5fc87cd7872003edaf2c4
2026-12-20 0003 dispatched→in-review — #6 @ 7d12c7b. Four scores passed. 1376 tests passed, one skipped. Published PepperScore 0.3.0 in temporary checkout only. claudeAgent_claudecrf claude-opus-5-5 high task node:delegated-task:command%3Amcp%3Ab904528f-338a-4010-8073-7a2fb4d8d3c8%3Aremote-delegate%3A0003-review-r1-wsl child mcp:launch:1e2be094c1c43ca474499e9a6d4a170646bf191d4e629e089f11263342626e37.
2026-12-20 0003 dispatched — T3 requires linked environment for cross-project work. MAKE WSL task node:delegated-task:command%3Amcp%3Ab904528f-338a-4010-8073-7a2fb4d8d3c8%3Aremote-delegate%3A0003-impl-r1-wsl child mcp:launch:a0a2ea580ba5e87f6ffed1be6b32267b529e63b46afb0b62b48edeeb2b68532d. Use original archive there if available and public pages for verification.
2026-12-20 0003 proposed→dispatched — User requested repeat fix (BeCreative S90). Pinned 6.1-sol unavailable, nearest 6.2-sol high per §2. No release authorised.
2026-10-26 0001 proposed→in-review — Owner requested WIP PR; branch pushed and draft #5 opened at 9591a65, linked to T3. Review not yet dispatched.
2026-12-20 0003 ready→merged→closed — Direct owner instruction “Keep merging if green” following approval request. Reviewed c263014, full local gates green, no hosted checks, merged 480ee9b identical outside docs.
2026-12-20 0003 in-review→ready — [Review approved](https://github.com/pepperhorn/tickle-me-ivories/pull/6#pullrequestreview-6432584630) c263014b337848f68e6916866d9d972224feb6ef. Four scores confirmed, 1382 tests passed, one skipped, lint/check/build passed with published PepperScore 0.3.0. No GitHub checks. Browser/audio not tested. 546 changed lines, waiting on human merge approval.
2026-12-20 0003 changes-requested→in-review — c263014 third endings fixed, 1382 passed, 1 skipped, all four scores passed. claudeAgent_claudecrf claude-opus-5-5 high task node:delegated-task:command%3Amcp%3A43e37c63-fadf-4768-8d32-ce6aebd4da2c%3Aremote-delegate%3A0003-review-r2-wsl child mcp:launch:718f66ccb8caf10eeed15b9dde19f8032f3531e76ff10d468f3dc3f7ee19e7f9.
2026-12-20 0003 in-review→changes-requested — [Review](https://github.com/pepperhorn/tickle-me-ivories/pull/6#pullrequestreview-6432511057) confirmed all four scores but third endings can disappear. Fix both shapes with regression tests and written fallback. Cursor limits and D.C./D.S. deferred. mcp:launch:a0a2ea580ba5e87f6ffed1be6b32267b529e63b46afb0b62b48edeeb2b68532d run:thread:mcp%3Alaunch%3Aa0a2ea580ba5e87f6ffed1be6b32267b529e63b46afb0b62b48edeeb2b68532d:ordinal:2 node:delegated-task:command%3Aremote-followup%3Amcp%253A13a3f421-9cab-4a77-9678-1cb6981e2797%3Ad5eb867a-765b-4096-974a-d6cff09b8fe8%3Amessage%253Amcp%253Aclient%25253A6ede3875-f22f-4681-9c6c-ee4fc001c5fd%253Athread-send%253Afwd%25253A3023106df90ba5b72af094df96b2ff55ba6888abb2f5fc87cd7872003edaf2c4
2026-12-20 0003 dispatched→in-review — #6 @ 7d12c7b. Four scores passed. 1376 tests passed, one skipped. Published PepperScore 0.3.0 in temporary checkout only. claudeAgent_claudecrf claude-opus-5-5 high task node:delegated-task:command%3Amcp%3Ab904528f-338a-4010-8073-7a2fb4d8d3c8%3Aremote-delegate%3A0003-review-r1-wsl child mcp:launch:1e2be094c1c43ca474499e9a6d4a170646bf191d4e629e089f11263342626e37.
2026-12-20 0003 dispatched — T3 requires linked environment for cross-project work. MAKE WSL task node:delegated-task:command%3Amcp%3Ab904528f-338a-4010-8073-7a2fb4d8d3c8%3Aremote-delegate%3A0003-impl-r1-wsl child mcp:launch:a0a2ea580ba5e87f6ffed1be6b32267b529e63b46afb0b62b48edeeb2b68532d. Use original archive there if available and public pages for verification.
2026-12-20 0003 proposed→dispatched — User requested repeat fix (BeCreative S90). Pinned 6.1-sol unavailable, nearest 6.2-sol high per §2. No release authorised.
2026-10-26 0001 proposed→proposed — Owner authorised baseline commit on orch/0001-fretboard-baseline; no code pushed to master or PR opened by this preservation step.
2026-10-26 0002 —→proposed — Original SVG design study and draft spec/plan prepared after request for realism; live app unchanged, no implementation dispatched.
2026-10-26 0001 —→proposed — Adopted existing uncommitted fretboard WIP for tracking; not dispatched or approved through the new workflow.

## Suggestions

| Follow-up | Evidence | Effort and value |
|---|---|---|
| Test nested repeats closing on a second ending and an implicit start after endings | [Review #6](https://github.com/pepperhorn/tickle-me-ivories/pull/6#pullrequestreview-6432584630) found a skipped outer loop and a jump into a previous ending | Medium effort, prevents wrong playback in rare scores |
| Limit written-order fallback to the unreachable ending's repeat group | [Review #6](https://github.com/pepperhorn/tickle-me-ivories/pull/6#pullrequestreview-6432584630) confirmed unrelated repeats are skipped too | Medium effort, preserves valid sections in malformed scores |
