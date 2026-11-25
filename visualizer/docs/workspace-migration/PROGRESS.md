# Workspace migration progress

Queue: `queue.txt` (540 folders at start). Live count: `node scripts/audit-workspace-migration.mjs`
(3669 shared / 420 not shared at the last run, after batches 00-05).

Status legend:
- migrated = algorithm.js + algorithm.test.mjs + scene + index.jsx on AlgorithmWorkspace.
- tests = node --test on each folder's algorithm.test.mjs passes for the batch.
- build = `npx vite build` passed on the tree at the time of the batch commit.
- browser = pending for every batch (no browser harness in this environment).

| Batch | Folders | Commit | tests | build | browser |
| --- | --- | --- | --- | --- | --- |
| pilot | Problem17 | b207bee | pass | pass | pending |
| 00 | GameOnGrowingTree, MatrixIterationBasics, Problems 1-7, 9, 10, 14-16, 18-23 | b207bee | 119/119 | pass | pending |
| 02 | Problems 44-64 | c5128ea | 138/138 | pass | pending |
| 01 | Problems 24-43 | f66b7c7 | 116/116 | pass (tree before batch 05) | pending |
| 03 | Problems 65-85 | 410ee00 | 125/125 | pass (tree before batch 05) | pending |
| 04 | Problems 86-118 | 73ad290 | 114/114 | pass (tree before batch 05) | pending |
| 05 | Problems 120-161 | 5b1a2ec | 117/117 | pass (full tree) | pending |

## Known follow-ups (not fixed in these commits)

- `src/data/dedicatedVisualizerRecovery.test.mjs` expects Problem29 and Problem31 index.jsx to re-export the deleted visualizers. Needs a decision: update the test or the data.
- `src/problems/earlyVisualizers.test.mjs` reads the old visualizer source for Problems 4, 5, 9, 10 and 51 (and their old files are kept for it). Repoint it to algorithm.js, then delete those old files.
- `narrativeBatch.test.mjs` already had failures for many problems (including 13, 29, 47, 120); not caused by this work, not yet checked against HEAD.
- Some presets in `src/config/examples` violate official ranges (e.g. permutations, Problem152 "Singleton" at -13, Problem78 values 11 and 16). Fix the presets at source.
- Many official constraints were written from memory and are marked unverified in the code. Verify against `local-reference/leetcode/raw` before relying on them.
- `storyGuide.json` `source` arrays and `src/data/dedicatedVisualizerRecovery.json` still name deleted files in some folders.
- Orphaned files left in place: e.g. Problem47 legacy PermutationStory, Problem84/85 Visualizer.jsx, Problem21/index.js, Problem20 placeholder.
- No scene has been rendered in a browser. Browser acceptance is pending for all migrated folders.

## Batches 07-13 (committed after node tests and vite build passed)

| Batch | Folders | Commit | tests |
| --- | --- | --- | --- |
| 07 | Problems 183-202 | ff5d8ff | 117/117 |
| 08 | Problems 203-223 | f9df1bc | 119/119 |
| 09 | Problems 224-243 | 28cf578 | 120/120 |
| 10 | Problems 244-264 | 57934a7 | 114/114 |
| 11 | Problems 265-284 | 356ca43 | 117/117 |
| 12 | Problems 285-304 | c07e547 | 110/110 |
| 13 | Problems 305-324 | 91cb253 | 107/107 |

Browser acceptance is pending for every batch.

## Partially migrated (stopped by the account rate limit, resets 4:50pm Asia/Calcutta)

These folders were in progress when the subagents hit the five-hour limit. They are NOT committed. Resume each batch by messaging its agent, or relaunch that sub-batch after the reset, and check each folder for an algorithm.test.mjs before committing.

- Batch 14: partly complete on disk (18 of 20 have tests); sub-batch 3 (340-344) stopped at Problem341 done, 342 next.
- Batch 15: partly complete (8 of 20 have tests): 345-349 and 350-356 partial; 357-361 and 362-366 partial (Problem362 done, 363 in progress).
- Batch 16: partly complete (4 of 20): 367-371, 372-376, 377-382, 383-387 partial (383 done, 384 next).
