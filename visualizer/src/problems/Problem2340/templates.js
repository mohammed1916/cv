// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: target positions and adjacent swaps. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2134, title: "Minimum Swaps to Group All 1's Together II", relation: "similar_to", pattern: "adjacent moves counted on a circle" },
  { number: 281, title: "Zigzag Iterator", relation: "similar_to", pattern: "alternate positions in order" },
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "scan with a lookup" },
];

const CODE = "def min_swaps(nums):\n    nums = list(nums)\n    n = len(nums)\n    lo, hi = min(nums), max(nums)\n    swaps = 0\n    p = nums.index(lo)\n    for k in range(p, 0, -1):\n        nums[k - 1], nums[k] = nums[k], nums[k - 1]\n        swaps += 1\n    q = max(i for i in range(n) if nums[i] == hi)\n    for k in range(q, n - 1):\n        nums[k], nums[k + 1] = nums[k + 1], nums[k]\n        swaps += 1\n    return swaps\n";

export const template = {
  category: "Greedy",
  pattern: "Target positions and adjacent swaps",
  templateName: "target-positions-swaps",
  title: "Minimum Adjacent Swaps to Make a Valid Array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Valid array", text: "The valid array has its maximum at the end and its minimum at the start." },
    { name: "Duplicates", text: "Equal values move in their original order." },
    { name: "No arrangement", text: "A value that cannot fit gives an impossible case." },
  ],
  patterns: [
    { name: "Move extremes", text: "Compare the cost of moving the min left and the max right." },
    { name: "Count adjacent swaps", text: "Each swap moves one element by one index." },
  ],
};
