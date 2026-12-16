// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pairwise middle counting. The code is the folder's own Python reference.

const CODE = "def countIncreasingQuadruplets(nums):\n    n = len(nums)\n    total = 0\n    for j in range(1, n - 2):\n        for k in range(j + 1, n - 1):\n            if nums[j] > nums[k]:\n                left = sum(1 for i in range(j) if nums[i] < nums[k])\n                right = sum(1 for l in range(k + 1, n) if nums[l] > nums[j])\n                total += left * right\n    return total\n";

const SIMILAR = [
  { number: 456, title: '132 Pattern', relation: 'similar_to', pattern: 'order pattern across four positions via middle values' },
  { number: 334, title: 'Increasing Triplet Subsequence', relation: 'similar_to', pattern: 'increasing order across several positions' },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Pairwise middle counting",
  templateName: "pairwise-middle-counting",
  title: "Count Increasing Quadruplets",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Quadruplet order", text: "Positions must be increasing and values must follow the pattern." },
    { name: "Fixed middle pair", text: "Two middle positions are fixed and outside counts are multiplied." },
    { name: "Small input", text: "Lists shorter than four have zero quadruplets." },
  ],
  patterns: [
    { name: "Fix a middle pair", text: "Count smaller values to the left and larger values to the right." },
    { name: "Multiply counts", text: "A pair contributes the product of its left and right counts." },
  ],
};
