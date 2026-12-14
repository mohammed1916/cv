// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def min_mirror_pair_distance(nums):\n    last = {}\n    best = -1\n    for j, x in enumerate(nums):\n        if x in last:\n            gap = j - last[x]\n            if best == -1 or gap < best:\n                best = gap\n        last[int(str(x)[::-1])] = j\n    return best\n";

export const template = {
  category: "Hash Table",
  pattern: "Hash Table + Math",
  templateName: "minimum-absolute-distance-between-mirror-pairs",
  title: "Minimum Absolute Distance Between Mirror Pairs",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Scan left to right and remember the latest index for each reversed value, so each mirror match gives its closest gap." }],
};
