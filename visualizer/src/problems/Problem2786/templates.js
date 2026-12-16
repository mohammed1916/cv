// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: parity house robber. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 198, title: "House Robber", relation: "similar_to", pattern: "choose a non-adjacent subset" },
  { number: 213, title: "House Robber II", relation: "similar_to", pattern: "dynamic programming over a path" },
];

const CODE = "def max_score(nums, x):\n    n = len(nums)\n    best = [0] * n\n    best[0] = nums[0]\n    for i in range(1, n):\n        top = float('-inf')\n        for j in range(i):\n            penalty = x if nums[j] % 2 != nums[i] % 2 else 0\n            top = max(top, best[j] - penalty + nums[i])\n        best[i] = top\n    return max(best)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Parity house robber",
  templateName: "parity-house-robber",
  title: "Visit Array Positions to Maximize Score",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Move", text: "Each move goes to a later index." },
    { name: "Parity penalty", text: "Switching parity costs x." },
    { name: "Score", text: "Each visited value adds to the total." },
  ],
  patterns: [
    { name: "Two states by parity", text: "Track the best score ending on odd and even values." },
    { name: "Max with penalty", text: "A switch subtracts the penalty before the max." },
  ],
};
