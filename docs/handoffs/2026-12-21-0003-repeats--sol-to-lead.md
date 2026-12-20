# Handoff 0003 — MusicXML repeat playback (Sol → lead)

- **Date** 2026-12-21
- **Type** Return for review
- **Ledger** 0003 · [Dispatch and receiver acknowledgement](2026-12-20-0003-repeats--lead-to-sol.md)
- **Branch** `orch/0003-repeats` · **Worktree** T3 on MAKE WSL
- **Base** `fd972af645f95d949780d76d52f6a723a554816f`, fetched `origin/master`, contains `852bb3443afd997fc5bd436833e6dd938b7767ff`
- **Commits** `98fda58` acknowledgement and `7b5dcaf` implementation
- **PR** Draft against `master`. Its body links this return.

## Goal and outcome

Fix BeCreative S90 so Ivories falling notes replay repeats from MusicXML scores. The importer now performs barline repeats and ordinary first and second endings using one measure sequence for the whole score. It handles implicit starts, adjacent sections, explicit pass counts, and nested repeats.

## Scope

- **Files** `packages/ivories/src/core/io/{parseMusicXml.ts,musicXmlRepeats.ts,parseMusicXml.test.ts}` and the two 0003 handoffs.
- **Out of scope** Navigation jumps such as D.C. and D.S., mid-measure barlines, public API and MIDI changes, source score edits, and release or deployment.

## Acceptance and verification

The updated parser suite passes all 54 tests, including exact note timing through multi-part repeats, endings, ties, meter and tempo changes, and malformed expansion. The same tests against `fd972af` fail 10 assertions covering repeat playback and pass 44. The MuseScore fixture expectations now include both passes and their downbeat accents.

The four public First Songs pages were fetched on MAKE WSL. An independent pass over the inline MusicXML read written bar lengths, pitches, onsets, durations and local tie chains. It used explicit written measure orders to build the expected performances. Both the base and candidate parser matched their respective grids, exact note events, tempo-derived durations, and unique note IDs. The Star-Spangled Banner played written pickup 0 through bar 8 twice before continuing at bar 9. The source scores and temporary verifier stayed outside the branch.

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
       Tests 1376 passed | 1 skipped (1377)
check  geometry all passed; public-entry imports and hosting config ok
       9 script tests passed; CSS scope passed
build  Ivories and Studio built successfully; Vite reported large Studio chunks
scope  git diff --check passed; only the five owned files changed
```

## Decisions made

- Collect barlines at the same measure boundary across parts and use the earliest part's repeat or ending marker when copies conflict. Compute the written bar length from the longest content across parts, then reuse that length on each performance visit.
- Restore the inherited tempo on a backward repeat, replay score tempo events on later visits, and retain the meter for each written measure. Clear open ties on backward jumps. A marked, contiguous tie can still carry from the repeat body into the alternate ending that actually plays.
- Cap explicit repeat counts at 32. If expansion would add more than 100,000 visits and timed events over the written workload, play the written order in full.
- GBrain project context was checked at `projects/tickle-me-ivories`. Repo scope and verification criteria came from the dispatch.

## Known gotchas and follow-ups

- The [worktree setup](../worktree-setup.md) calls for the original PepperScore 0.3.0 tarball. The worktree resolves its manifest entry to `/home/shaun/.t3/tmp/pepperscore-pack/pepperscore-0.3.0.tgz` and the lock entry to `/tmp/pepperscore-pack/pepperscore-0.3.0.tgz`. Both were absent. As authorized in the dispatch, I used the published PepperScore 0.3.0 and its registry integrity in a temporary archive of the checkout for verification. The branch uses its original manifest and lockfile.
- Cross-model review is the next gate. Live BeCreative falling-note playback and audio hardware were outside this parser verification.
