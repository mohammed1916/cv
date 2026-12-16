// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: greedy zeroing with window. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 995, title: "Minimum Number of K Consecutive Bit Flips", relation: "similar_to", pattern: "left-to-right greedy with a running count of active windows" },
  { number: 1109, title: "Corporate Flight Bookings", relation: "similar_to", pattern: "range updates tracked with a difference array" },
];

const CODE = "def can_zero(nums, k):\n    n = len(nums)\n    ended = [0] * (n + 1)\n    active = 0\n    for i in range(n):\n        active -= ended[i]\n        need = nums[i] - active\n        if need < 0:\n            return False\n        if need > 0:\n            if i + k > n:\n                return False\n            active += need\n            ended[i + k] += need\n    return True\n";

export const template = {
  category: "Array",
  pattern: "Greedy zeroing with window",
  templateName: "greedy-zero-window",
  title: "Apply Operations to Make All Array Elements Equal to Zero",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Window", text: "Each operation zeroes a window of fixed length." },
    { name: "Feasibility", text: "The array can be zeroed only if each value can be cleared." },
    { name: "Impossible", text: "Any leftover value that cannot be cleared makes the answer false." },
  ],
  patterns: [
    { name: "Scan left to right", text: "Clear each value as soon as it is first seen." },
    { name: "Track applied windows", text: "A running count tracks active windows." },
  ],
};
