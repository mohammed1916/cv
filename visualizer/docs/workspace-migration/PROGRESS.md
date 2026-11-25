# Workspace migration progress

Queue: `queue.txt` (540 folders not yet reaching the shared shell at start; re-run
`node scripts/audit-workspace-migration.mjs` for the live count).

Status legend: migrated = algorithm.js + tests + scene + AlgorithmWorkspace; verified = node tests
and `vite build` passed for the batch; browser = pending (no browser harness in this environment).

| Batch | Folders | Status | Commit |
| --- | --- | --- | --- |
| pilot | Problem17 | migrated, tests pass, vite build passes; browser pending | pending |
| 00 | GameOnGrowingTree..Problem23 (20) | in progress (4 agents) | pending |

Live count after pilot: 3549 shared / 540 not shared.
