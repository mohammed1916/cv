// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: apply then shift zeros. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 283, title: "Move Zeroes", relation: "similar_to", pattern: "shift non-zero values to the front" },
  { number: 2161, title: "Partition Array According to Given Pivot", relation: "similar_to", pattern: "stable partition of a list" },
  { number: 905, title: "Sort Array By Parity", relation: "similar_to", pattern: "two-pointer partition" },
];

const CODE = "def apply_operations(nums):\n    n = len(nums)\n    for i in range(n - 1):\n        if nums[i] == nums[i + 1]:\n            nums[i] *= 2\n            nums[i + 1] = 0\n    nonzero = [x for x in nums if x != 0]\n    return nonzero + [0] * (n - len(nonzero))\n";

export const template = {
  category: "Array",
  pattern: "Apply then shift zeros",
  templateName: "apply-then-shift-zeros",
  title: "Apply Operations to an Array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pair rule", text: "When two neighbours are equal, the first doubles and the second becomes zero." },
    { name: "Single pass", text: "Each operation looks at one pair." },
    { name: "Zeros last", text: "Zeros are moved to the end in order." },
  ],
  patterns: [
    { name: "Apply in order", text: "Each pair is processed left to right." },
    { name: "Stable compaction", text: "Non-zero values keep their relative order." },
  ],
};
