# Per-problem similar / patterns data — progress checkpoint (2026-12-17)

## Contract
- `src/problems/Problem<N>/similar.json`: `{ schemaVersion: 1, number, similar: [{ number, title, relation: variation_of|similar_to, pattern }] }`. 1–4 strong links; no filler. Missing file = no confident match.
- `src/problems/Problem<N>/patterns.json`: `{ schemaVersion: 1, number, patterns: [{ name, text, subpatterns: [{ name, text }] }], mastery: [{ name, text }] }`. 2–4 patterns, mastery 2–5 steps naive → final (Word Break: recursion tree → memoised tree → bottom-up table).
- Loaded automatically by `src/problemData/loadProblemData.js` (import.meta.glob) and merged into the template in `GuidedProblemWorkspace.jsx`; rendered by `TemplateStage.jsx` (pattern tiles, subpattern chips, mastery steps).
- Original wording only; no statement text or examples.

## Checker
`python3 -I scripts/check-problem-data.py [--quality]` — JSON shape, number = folder, similar titles vs our meta.js titles (mismatches so far are all shortened meta titles), and quality flags (patterns<2, thin-pattern, no-mastery, thin-mastery).

## State at checkpoint
- 4,073 folders; 2,625 have patterns.json; 2,584 have similar.json; 0 shape/JSON errors.
- Missing first fill: 2251–2350, 2401–2450, 2776–4073 (2751–2775 partially). Problem1619 folder has no problem.
- Quality upgrade needed: 1,848 patterns files flagged. Lists of 25: `scratchpad/q_chunks.txt` (38 chunks; chunks 1–8 were started, interrupted by the usage limit — rerun them, the agents skip nothing so rerunning is safe) and `scratchpad/q_chunks2.txt` (40 chunks, not started). Regenerate from the checker if the scratchpad is cleared.
- Removed filler: 59 padded links in 1351–1450; 2613 → 2604 link. Accuracy to review: mastery for 2589, 2612, 2613.

## Lessons
- 25 folders per agent; 100 per agent produced thin text in the second half.
- Each agent must use its own script name in the scratchpad.
- Tell agents never to pad similar links (no Two Sum / generic SQL / neighbouring numbers).

## Remaining order
1. First fill 2251–2350, 2401–2450, 2751–4073 at 25 per agent.
2. Upgrade passes from `--quality` lists until the checker reports none.
3. Weak-link review pass on similar.json (agent reports list them per range).
4. Nothing is committed yet; commit when asked.
