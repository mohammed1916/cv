// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: minimum changes to equalise. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 453, title: "Minimum Moves to Equal Array Elements", relation: "similar_to", pattern: "moves to a common target" },
  { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: "variation_of", pattern: "target at the median" },
];

const CODE = "from collections import Counter\nfrom math import isqrt\n\n\ndef divisors(x):\n    found = []\n    for d in range(1, isqrt(x) + 1):\n        if x % d == 0:\n            found.append(d)\n            if d != x // d:\n                found.append(x // d)\n    return found\n\n\ndef min_operations(nums):\n    n = len(nums)\n    freq = Counter(nums)\n    above = Counter()\n    below = Counter()\n    for x, count in freq.items():\n        for d in divisors(x):\n            if d in freq:\n                above[d] += count\n                below[x] += freq[d]\n    best = n\n    for v, c in freq.items():\n        if v == 1 and c < n:\n            continue\n        related = above[v] + below[v] - c\n        cost = 2 * n - related - c\n        best = min(best, cost)\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Minimum changes to equalise",
  templateName: "equalise-minimum-changes",
  title: "Minimum Operations to Make Array Equal III",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Equal", text: "Every value must become the same." },
    { name: "Changes", text: "Each change adjusts one value." },
    { name: "Minimum", text: "The answer is the fewest changes." },
  ],
  patterns: [
    { name: "Pick a target", text: "Choose the target that minimises changes." },
    { name: "Sum of differences", text: "Add the distances to the target." },
  ],
};
