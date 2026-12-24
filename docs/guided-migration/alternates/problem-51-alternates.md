# Problem 51 (N-Queens): alternates check during guided migration

Question: did the original folder have 3 alternate solutions or only 1?

## Findings
- HEAD `definition.approaches` (index.jsx) had 1 entry: "Row-by-row backtracking with sets" (O(n!) time, O(n) space) with its intuition text. The migrated file keeps that entry unchanged.
- HEAD `storyGuide.json` has an `alternatives` section with 3 scenes:
  1. `alt-all-placements` - "Try every placement of n queens"
  2. `alt-permutations` - "Try every column order"
  3. `alt-backtracking` - "Place row by row and back up"
- The migrated index.jsx no longer imports `storyGuide.json`, so those three alternative scenes and their narration are no longer fed to the workspace.
- `LearningScenes.jsx` and `learningSteps.js` carry the scene narration for those scenes; not ported in this migration.

## Dropped data (to restore later)
- Alternate approach A: brute force over all placements of n queens (`alt-all-placements`). Intuition text not in definition; only the scene title survives in storyGuide.json.
- Alternate approach B: try every column order (permutations) (`alt-permutations`). Same status.
- Approach C (`alt-backtracking`) is the same family as the kept approach, so it can be merged into the kept entry.

## Action for later
- Add entries for A and B to `definition.approaches` in `src/problems/Problem51/index.jsx`, with independently written intuition text (no LeetCode statement text).
- Restore the `alternatives` scene narration from `LearningScenes.jsx` / `learningSteps.js` if the guided pipeline needs it.
