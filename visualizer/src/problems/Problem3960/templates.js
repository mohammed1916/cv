// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: balanced frequency subarray. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 340, title: "Longest Substring with At Most K Distinct Characters", relation: "similar_to", pattern: "window with count limits" },
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "window with counts" },
];

const CODE = "def frequency_balance_subarray(a):\n    best = 0\n    for l in range(len(a)):\n        counts = {}\n        for r in range(l, len(a)):\n            counts[a[r]] = counts.get(a[r], 0) + 1\n            levels = sorted(set(counts.values()))\n            single = len(counts) == 1\n            paired = len(levels) == 2 and levels[1] == 2 * levels[0]\n            if single or paired:\n                best = max(best, r - l + 1)\n    return best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Balanced frequency subarray",
  templateName: "frequency-balance-window",
  title: "Frequency Balance Subarray",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Balance", text: "A subarray is balanced when frequencies match a rule." },
    { name: "Count", text: "Count the balanced subarrays." },
    { name: "Window", text: "Windows slide across the array." },
  ],
  patterns: [
    { name: "Frequency map", text: "Track counts inside the window." },
    { name: "Count matches", text: "Count windows that stay balanced." },
  ],
};
