// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: alternating subarray with one deletion. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1186, title: "Maximum Subarray Sum with One Deletion", relation: "variation_of", pattern: "states with one allowed deletion" },
  { number: 53, title: "Maximum Subarray", relation: "similar_to", pattern: "best subarray ending at each index" },
];

const CODE = "def max_alternating_sum_one_deletion(nums):\n    NEG = float('-inf')\n    plus = []\n    minus = []\n    best = NEG\n    for i, x in enumerate(nums):\n        p = [x, NEG]\n        m = [NEG, NEG]\n        for g in (0, 1):\n            if i >= 1 and minus[i - 1][g] > NEG:\n                p[g] = max(p[g], minus[i - 1][g] + x)\n            if i >= 1 and plus[i - 1][g] > NEG:\n                m[g] = max(m[g], plus[i - 1][g] - x)\n        if i >= 2 and minus[i - 2][0] > NEG:\n            p[1] = max(p[1], minus[i - 2][0] + x)\n        if i >= 2 and plus[i - 2][0] > NEG:\n            m[1] = max(m[1], plus[i - 2][0] - x)\n        plus.append(p)\n        minus.append(m)\n        best = max(best, p[0], p[1], m[0], m[1])\n    return best\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Alternating subarray with one deletion",
  templateName: "alternating-subarray-deletion",
  title: "Maximum Alternating Subarray Sum With One Deletion",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Alternating", text: "Signs alternate along the subarray." },
    { name: "Deletion", text: "One element may be deleted." },
    { name: "Maximum", text: "The answer is the largest sum." },
  ],
  patterns: [
    { name: "Two states", text: "Track with and without the deletion." },
    { name: "Keep the best", text: "Take the larger state at each step." },
  ],
};
