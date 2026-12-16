# Concept and template generation contract

Written for: the agents generating per-folder files. Keep every file short and original.

## Rules
- Write original text only. Do not copy LeetCode statement text or its examples (docs/statement-sources/WEBSITE-CONTENT-RULES.md).
- Narration: one sentence per concept, plain words, no paragraphs.
- Each concept needs a visual that shows what the sentence says. If no listed visual fits, use `"visual": null` and say why in `"note"`.
- Edit only the files named for your folder. Do not touch shared components, CLAUDE.md or permission settings.
- Do not run builds, tests, the dev server or a browser. Verify by reading only (JSON parses; imports resolve).

## Per folder: `src/problems/<Folder>/concepts.json`
```json
{
  "schemaVersion": 1,
  "goal":      { "text": "one sentence", "visual": "sequence|graph|grid|bars|tree|null", "note": "optional" },
  "next":      { "text": "one sentence", "visual": "...", "note": "optional" },
  "boundaries": [ { "text": "one sentence", "visual": "...", "note": "optional" } ],
  "inputRules": [ { "text": "one sentence, from parseInput's own checks", "visual": "...", "note": "optional" } ]
}
```
- `goal` and `next` are required. `boundaries` and `inputRules` may be empty arrays.
- Input rules come from the folder's `parseInput`/`algorithm.js` checks, not from storyGuide.json (those are often generic).
- Visual ids are the only allowed values: `sequence` (IndexedSequence), `graph` (GraphTraversalView), `grid` (MatrixGrid), `bars` (HistogramBars), `tree` (RootedTreeDiagram), `null`.

## Per folder: `src/problems/<Folder>/templates.js`
Only for folders without one. Copy the shape of `src/problems/Problem3732/templates.js` (read it first). Export `template` with `similarProblems` and the template sections. Use original wording. If a folder's algorithm has no meaningful similar problems, list 2 general patterns instead and say so in a comment at the top.

## Output
Write `docs/guided-migration/finish/gen-<name>.md` with one line per folder: folder | file written | result (done / skipped: reason). Then reply with: done count, skipped list with reasons.
