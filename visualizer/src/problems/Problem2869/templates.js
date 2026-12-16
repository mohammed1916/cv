// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: collect until all targets seen. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 268, title: "Missing Number", relation: "similar_to", pattern: "set membership checks" },
  { number: 41, title: "First Missing Positive", relation: "similar_to", pattern: "track which values have appeared" },
];

const CODE = "def minOperations(nums, k):\n    need = set(range(1, k + 1))\n    ops = 0\n    for x in reversed(nums):\n        ops += 1\n        need.discard(x)\n        if not need:\n            return ops\n    return ops\n";

export const template = {
  category: "Hash Table",
  pattern: "Collect until all targets seen",
  templateName: "collect-until-targets",
  title: "Minimum Operations to Collect Elements",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Target values", text: "The goal is a set of values from 1 to k." },
    { name: "Collect from end", text: "Operations take the last element." },
    { name: "Count", text: "The answer is the number of operations." },
  ],
  patterns: [
    { name: "Track seen targets", text: "Count how many targets have been collected." },
    { name: "Stop at k", text: "Stop once all targets appear." },
  ],
};
