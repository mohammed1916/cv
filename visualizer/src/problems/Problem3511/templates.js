// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: make a positive array with minimum work. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 189, title: "Rotate Array", relation: "similar_to", pattern: "operations applied across a list" },
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "running sums" },
];

const CODE = "def min_replacements(nums):\n    n = len(nums)\n    bad = []\n    for l in range(n):\n        for r in range(l + 2, n):\n            if sum(nums[l:r + 1]) <= 0:\n                bad.append((r, l))\n    bad.sort()\n    last = -1\n    count = 0\n    for r, l in bad:\n        if last < l:\n            last = r\n            count += 1\n    return count\n";

export const template = {
  category: "Greedy",
  pattern: "Make a positive array with minimum work",
  templateName: "positive-array-minimum",
  title: "Make a Positive Array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Positive", text: "Every value must become positive." },
    { name: "Operation", text: "Each operation adds to a segment." },
    { name: "Minimum", text: "The answer is the fewest operations." },
  ],
  patterns: [
    { name: "Track running sums", text: "Keep a running total of applied changes." },
    { name: "Greedy on negatives", text: "Fix the most negative value first." },
  ],
};
