// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: flip windows left to right. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 995, title: "Minimum Number of K Consecutive Bit Flips", relation: "similar_to", pattern: "greedy flips across a window" },
  { number: 926, title: "Flip String to Monotone Increasing", relation: "similar_to", pattern: "greedy count of changes" },
];

const CODE = "def min_operations(nums):\n    arr = list(nums)\n    ops = 0\n    for i in range(len(arr) - 2):\n        if arr[i] == 0:\n            for j in range(i, i + 3):\n                arr[j] ^= 1\n            ops += 1\n    if 0 in arr:\n        return -1\n    return ops\n";

export const template = {
  category: "Greedy",
  pattern: "Flip windows left to right",
  templateName: "flip-window-greedy",
  title: "Minimum Operations to Make Binary Array Elements Equal to One I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Flip window", text: "A flip changes three consecutive values." },
    { name: "Target", text: "All values must become one." },
    { name: "Impossible", text: "If a flip cannot fit, the answer is -1." },
  ],
  patterns: [
    { name: "Scan left to right", text: "Flip when the first value is zero." },
    { name: "Track active flips", text: "A running count tracks which flips still apply." },
  ],
};
