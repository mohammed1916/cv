// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "import bisect\n\ndef min_time(s, order, k):\n    stars = [-1, len(s)]\n    valid = 0\n    for t, i in enumerate(order):\n        slot = bisect.bisect_left(stars, i)\n        left, right = stars[slot - 1], stars[slot]\n        gain = (i - left) * (right - i)\n        valid += gain\n        stars.insert(slot, i)\n        if valid >= k:\n            return t\n    return -1";

export const template = {
  category: "String",
  pattern: "String + Greedy",
  templateName: "minimum-time-to-activate-string",
  title: "Minimum Time to Activate String",
  similarProblems: [
    { number: 1482, title: 'Minimum Number of Days to Make m Bouquets', relation: 'similar_to', pattern: 'binary search on time' },
    { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'monotone yes or no check' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Count rule', text: 'Change the count rule.' },
    { name: 'Never reached', text: 'Return -1 when the full order does not reach k.' },
    { name: 'Direct scan', text: 'Use a sweep instead of binary search.' },
  ],
  patterns: [{ name: 'Core idea', text: "At each time t, the character at index order[t] becomes a star. Find the earliest t at which at least k substrings contain a star, or -1 if that never happens." }],
};
