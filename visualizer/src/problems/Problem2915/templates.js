// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: longest subsequence reaching target. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "subset sums table" },
  { number: 494, title: "Target Sum", relation: "similar_to", pattern: "sums reached by choices" },
];

const CODE = "def longest_subsequence(nums, target):\n    best = [None] * (target + 1)\n    best[0] = 0\n    for x in nums:\n        for s in range(target, x - 1, -1):\n            if best[s - x] is not None:\n                best[s] = best[s - x] + 1 if best[s] is None else max(best[s], best[s - x] + 1)\n    return -1 if best[target] is None else best[target]\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Longest subsequence reaching target",
  templateName: "longest-subsequence-target",
  title: "Length of the Longest Subsequence That Sums to Target",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Target", text: "The chosen values must sum exactly to the target." },
    { name: "Order", text: "Subsequences keep original order." },
    { name: "Impossible", text: "Return -1 when no subsequence reaches the target." },
  ],
  patterns: [
    { name: "Sum table", text: "Track the longest length for each reachable sum." },
    { name: "Reverse update", text: "Update sums from high to low so each item is used once." },
  ],
};
