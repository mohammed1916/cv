// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "best run ending at each value" },
  { number: 1964, title: "Find the Longest Valid Obstacle Course at Each Position", relation: "general_pattern", pattern: "extend the best chain ending at each value" },
];

const CODE = "def min_changes(nums):\n    best = {1: 0, 2: 0, 3: 0}   # best kept run ending in each group value\n    for v in nums:\n        new = dict(best)\n        new[v] = max(best.values()) + 1 if v in best else new[v]\n        best = new\n    return len(nums) - max(best.values())\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Longest kept run as a DP",
  templateName: "longest-kept-run-dp",
  title: "Sorting Three Groups",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Groups", text: "Values one to three form three groups." },
    { name: "Kept run", text: "A kept run is in non-decreasing order." },
    { name: "Changes", text: "Elements outside the kept run must be moved." },
  ],
  patterns: [
    { name: "Run ends", text: "Store the best run ending in each value." },
    { name: "Non-decreasing", text: "A value may follow an equal or smaller one." },
    { name: "Complement", text: "Minimum moves is length minus the kept run." },
  ],
};
