// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def check_distances(s, distance):\n    first = {}\n    for i, c in enumerate(s):\n        if c in first:\n            gap = i - first[c] - 1\n            if distance[ord(c) - ord('a')] != gap:\n                return False\n        else:\n            first[c] = i\n    return True\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "check-distances-between-same-letters",
  title: "Check Distances Between Same Letters",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Remember the first index of each letter, then compare the gap at its second occurrence with the given distance." }],
};
