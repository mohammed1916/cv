// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: swaps to move zeros to end. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 283, title: "Move Zeroes", relation: "similar_to", pattern: "move zeros with a pointer" },
  { number: 905, title: "Sort Array By Parity", relation: "similar_to", pattern: "two-pointer partition" },
];

const CODE = "def min_swaps_zeros_to_end(nums):\n    n = len(nums)\n    zeros = nums.count(0)\n    boundary = n - zeros\n    head = [i for i in range(boundary) if nums[i] == 0]\n    tail = [i for i in range(boundary, n) if nums[i] != 0]\n    arr = nums[:]\n    swaps = 0\n    for left, right in zip(head, tail):\n        arr[left], arr[right] = arr[right], arr[left]\n        swaps += 1\n    return swaps\n";

export const template = {
  category: "Two Pointers",
  pattern: "Swaps to move zeros to end",
  templateName: "zeros-to-end-swaps",
  title: "Minimum Swaps to Move Zeros to End",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Swap", text: "Adjacent or any swap moves a zero." },
    { name: "Order", text: "Non-zero values keep their order." },
    { name: "Minimum", text: "The answer is the fewest swaps." },
  ],
  patterns: [
    { name: "Count distances", text: "Each zero moves to its target slot." },
    { name: "Two pointers", text: "Scan from both ends." },
  ],
};
