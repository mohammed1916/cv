// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def minimum_distance(nums):\n    positions = {}\n    for idx, value in enumerate(nums):\n        positions.setdefault(value, []).append(idx)\n    best = -1\n    for idxs in positions.values():\n        for t in range(len(idxs) - 2):\n            dist = 2 * (idxs[t + 2] - idxs[t])\n            if best == -1 or dist < best:\n                best = dist\n    return best\n";

export const template = {
  category: "Array",
  pattern: "Array + Hash Table",
  templateName: "minimum-distance-between-three-equal-elements-ii",
  title: "Minimum Distance Between Three Equal Elements II",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Pick three equal values at indices i < j < k and minimize the sum of their pairwise index distances. Return -1 when no triple exists." }],
};
