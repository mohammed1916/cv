// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: zero array by range updates. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 370, title: "Range Addition", relation: "similar_to", pattern: "range updates with a difference array" },
  { number: 1094, title: "Car Pooling", relation: "similar_to", pattern: "range updates on a line" },
];

const CODE = "def min_queries_to_zero(nums, queries):\n    if all(x == 0 for x in nums):\n        return 0\n    cap = max(nums)\n    reach = [[False] * (cap + 1) for _ in nums]\n    for row in reach:\n        row[0] = True\n    for k, (l, r, val) in enumerate(queries, start=1):\n        for i in range(l, r + 1):\n            for s in range(cap, val - 1, -1):\n                if reach[i][s - val]:\n                    reach[i][s] = True\n        if all(reach[i][nums[i]] for i in range(len(nums))):\n            return k\n    return -1\n";

export const template = {
  category: "Greedy",
  pattern: "Zero array by range updates",
  templateName: "zero-array-range-updates",
  title: "Zero Array Transformation IV",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Queries", text: "Each query lowers a range by a value." },
    { name: "Zero", text: "The array becomes zero when all values are cleared." },
    { name: "Impossible", text: "If a value cannot be cleared, the answer is -1." },
  ],
  patterns: [
    { name: "Apply greedily", text: "Use queries that reduce the most values first." },
    { name: "Difference array", text: "Track range decrements with a difference array." },
  ],
};
