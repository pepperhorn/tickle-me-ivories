# Handoff 0003 — MusicXML repeat playback (Sol → lead)

- **Date** 2026-12-21
- **Type** Return for review
- **Ledger** 0003 · [Dispatch and receiver acknowledgement](2026-12-20-0003-repeats--lead-to-sol.md)
- **Branch** `orch/0003-repeats` · **Worktree** T3 on MAKE WSL
- **Base** `fd972af645f95d949780d76d52f6a723a554816f`, fetched `origin/master`, contains `852bb3443afd997fc5bd436833e6dd938b7767ff`
- **Commits** `98fda58` acknowledgement, `7b5dcaf` implementation, and `56a7c60` third-ending correction
- **PR** [Draft #6](https://github.com/pepperhorn/tickle-me-ivories/pull/6) against `master`

## Goal and outcome

Fix BeCreative S90 so Ivories falling notes replay repeats from MusicXML scores. The importer now performs barline repeats and numbered endings using one measure sequence for the whole score. It handles implicit starts, adjacent sections, explicit pass counts, and nested repeats.

## Scope

- **Files** `packages/ivories/src/core/io/{parseMusicXml.ts,musicXmlRepeats.ts,parseMusicXml.test.ts}` and the two 0003 handoffs.
- **Out of scope** Navigation jumps such as D.C. and D.S., mid-measure barlines, public API and MIDI changes, source score edits, and release or deployment.

## Acceptance and verification

The initial 54-test parser suite failed 10 tests on `fd972af` and passed on the implementation. The updated suite passes all 60 tests, including exact note timing through multi-part repeats, endings, ties, meter and tempo changes, and malformed expansion. The MuseScore fixture expectations include both passes and their downbeat accents.

The [independent review on `7d12c7b`](https://github.com/pepperhorn/tickle-me-ivories/pull/6#pullrequestreview-6432511057) reproduced a dropped third ending and an isolated repeat of the second ending. The six new tests all failed on that head and pass on `56a7c60`. They verify `C D C E C F` for three separate endings, `C D C D C E` for an ending shared by passes 1 and 2, nested repeat ownership, and written-order fallback for unreachable endings.

The four public First Songs pages were fetched again on MAKE WSL. Their inline MusicXML matched the original verification inputs byte for byte. An independent pass over that XML read written bar lengths, pitches, onsets, durations and local tie chains. It used explicit written measure orders to build the expected performances. Both the base and corrected parser matched their respective grids, exact note events, tempo-derived durations, and unique note IDs. The Star-Spangled Banner played written pickup 0 through bar 8 twice before continuing at bar 9. The source scores and temporary verifier stayed outside the branch.

| Score | Bars, base → candidate | Notes, base → candidate | End ticks, base → candidate | Playback seconds, base → candidate |
|---|---:|---:|---:|---:|
| [Rain Rain Go Away](https://be.creativeranges.org/library/series/first-songs/rain-rain-go-away) | 4 → 8 | 12 → 24 | 7,680 → 15,360 | 5.217391304 → 10.434782609 |
| [In the Hall of the Mountain King (theme)](https://be.creativeranges.org/library/series/first-songs/in-the-hall-of-the-mountain-king-theme) | 8 → 12 | 50 → 76 | 30,720 → 46,080 | 19.2 → 28.8 |
| [Hava Nagila](https://be.creativeranges.org/library/series/first-songs/hava-nagila) | 16 → 24 | 92 → 133 | 61,440 → 92,160 | 32 → 48 |
| [The Star-Spangled Banner](https://be.creativeranges.org/library/series/first-songs/the-star-spangled-banner) | 26 → 35 | 76 → 101 | 70,080 → 93,120 | 48.666666667 → 64.666666667 |

### Commands

```bash
npm ci
npm run build -w packages/ivories
npm test -- packages/ivories/src/core/io/parseMusicXml.test.ts
npm run lint && npm test && npm run check && npm run build
git diff --check origin/master...HEAD
git diff --name-status origin/master...HEAD
```

```text
lint   exit 0 (11 warnings in files outside the change)
test   Test Files 115 passed (115)
       Tests 1382 passed | 1 skipped (1383)
       Focused parser and public score verification: 64 passed
check  geometry all passed; public-entry imports and hosting config ok
       9 script tests passed; CSS scope passed
build  Ivories and Studio built successfully; Vite reported large Studio chunks
scope  git diff --check passed; only the five owned files changed
```

## Decisions made

- Collect barlines at the same measure boundary across parts and use the earliest part's repeat or ending marker when copies conflict. Compute the written bar length from the longest content across parts, then reuse that length on each performance visit.
- Restore the inherited tempo on a backward repeat, replay score tempo events on later visits, and retain the meter for each written measure. Clear open ties on backward jumps. A marked, contiguous tie can still carry from the repeat body into the alternate ending that actually plays.
- Consecutive complete endings share a repeat body. Extra backward barlines at the ends of those endings return to that body. An explicit count takes precedence. Otherwise the highest bound ending number sets the count, with a minimum of two. A backward barline in a skipped ending has no effect. If any bound ending cannot finish on every declared pass, use written order.
- Cap repeat counts at 32. If expansion would add more than 100,000 visits and timed events over the written workload, play the written order in full.
- GBrain project context was checked at `projects/tickle-me-ivories`. Repo scope and verification criteria came from the dispatch.

## Known gotchas and follow-ups

- The [worktree setup](../worktree-setup.md) calls for the original PepperScore 0.3.0 tarball. The worktree resolves its manifest entry to `/home/shaun/.t3/tmp/pepperscore-pack/pepperscore-0.3.0.tgz` and the lock entry to `/tmp/pepperscore-pack/pepperscore-0.3.0.tgz`. Both were absent. As authorized in the dispatch, I used the published PepperScore 0.3.0 and its registry integrity in a temporary archive of the checkout for verification. The branch uses its original manifest and lockfile.
- Cross-model re-review is the next gate. Notation cursor parity for PepperScore's 2–16 limit and D.C./D.S. navigation are deferred follow-ups. Live BeCreative falling-note playback and audio hardware were outside this parser verification.
