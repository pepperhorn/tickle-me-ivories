# Handoff 0003 — MusicXML repeat playback (lead → sol)

2026-12-20 · quick · open · orch/0003-repeats · T3 worktree · port 5230 if needed
Base 425501dc50f46b6139691dcd7873ffef003c99ab · draft PR pending

## Goal
Fix BeCreative S90 in the Ivories MusicXML importer. Falling notes currently skips repeated music. User requested “Fix repeats in ivories”.

## Scope
Own packages/ivories/src/core/io/parseMusicXml.ts, its tests, optional adjacent repeat helper and tests, this ack and your return handoff. Keep public APIs, MIDI, source scores, dependencies, release and deployment unchanged. No navigation jumps like D.C. or D.S.

## Acceptance criteria
- Play forward/backward barline repeats, default twice, explicit times, implicit start, adjacent sections and ordinary first/second endings in performance order. Bound malformed or excessive expansion safely.
- Keep all parts aligned using actual bar lengths including pickups and partial finals. Keep note IDs unique, ties, tempo and meter changes coherent across jumps. Preserve straight scores.
- Prove failure on base and pass on candidate with automated regression tests checking timing/order. Also run parser against cached public pages under /home/t3box/tmp/pickup/html (HTML-escaped inline MusicXML). Rain Rain Go Away 4→8 measures, Mountain King 8→12, Hava Nagila 16→24, Star-Spangled Banner 26→35 including pickup 0 through 8 twice. Check exact durations and note sequences against written sections. Do not commit songs.

## Verify with
npm run lint && npm test && npm run check && npm run build
Record outcomes, gaps, files and decisions in return handoff. Open draft PR against pepperhorn/tickle-me-ivories master.

## Known gotchas
GBrain projects/tickle-me-ivories. Package guide absent on master, recovered from origin/orch/0001-fretboard-baseline:packages/ivories/AGENTS.md. Preserve explicit pitch spellings, prefer Bb for generated names. Read docs/worktree-setup.md. Local /tmp/pepperscore-pack/pepperscore-0.3.0.tgz is missing. Published pepperscore@0.3.0 has a different checksum. For verification only use an isolated temporary copy of manifests/lock with that same version from npm and corrected integrity in the copy, install there and use dependencies for testing. Record this limitation. Never edit tracked manifests or lock, bypass integrity or substitute another version. No credentials needed.

## Open questions
None.

## Receiver ack

Acknowledged by Sol, 2026-12-21. I will expand MusicXML barline repeats in
performance order, preserve source-measure timing and part alignment, and
verify automated regressions plus the four published First Songs scores on
MAKE WSL. The fetched origin/master is fd972af and contains 852bb34. I will
open a draft PR and return the verification evidence to the lead.
