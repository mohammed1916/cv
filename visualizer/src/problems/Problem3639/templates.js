// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "import bisect\n\ndef min_time(s, order, k):\n    stars = [-1, len(s)]\n    valid = 0\n    for t, i in enumerate(order):\n        slot = bisect.bisect_left(stars, i)\n        left, right = stars[slot - 1], stars[slot]\n        gain = (i - left) * (right - i)\n        valid += gain\n        stars.insert(slot, i)\n        if valid >= k:\n            return t\n    return -1";

export const template = {
  category: "String",
  pattern: "String + Greedy",
  templateName: "minimum-time-to-activate-string",
  title: "Minimum Time to Activate String",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "At each time t, the character at index order[t] becomes a star. Find the earliest t at which at least k substrings contain a star, or -1 if that never happens." }],
};
