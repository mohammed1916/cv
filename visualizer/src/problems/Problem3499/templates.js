// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def max_active(s):\n    runs = []\n    for ch in s:\n        if runs and runs[-1][0] == ch:\n            runs[-1][1] += 1\n        else:\n            runs.append([ch, 1])\n    ones = s.count('1')\n    best = 0\n    for k in range(1, len(runs) - 1):\n        if runs[k][0] == '1':\n            best = max(best, runs[k - 1][1] + runs[k + 1][1])\n    return ones + best";

export const template = {
  category: "String",
  pattern: "String + Greedy",
  templateName: "maximize-active-section-with-trade-i",
  title: "Maximize Active Section with Trade I",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "In a binary string, make at most one trade: turn a block of ones with zeros on both sides into zeros, then turn a block of zeros with ones on both sides into ones. Treating each end of the string as having an extra uncounted one, return the most ones achievable." }],
};
