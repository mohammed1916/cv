// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: window with bounded counts. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "window with counts" },
  { number: 1358, title: "Number of Substrings Containing All Three Characters", relation: "similar_to", pattern: "counts of letters over a window" },
];

const CODE = "def count_substrings(s, k):\n    count = 0\n    left = 0\n    zeros = 0\n    ones = 0\n    for right, ch in enumerate(s):\n        if ch == '0':\n            zeros += 1\n        else:\n            ones += 1\n        while zeros > k and ones > k:\n            if s[left] == '0':\n                zeros -= 1\n            else:\n                ones -= 1\n            left += 1\n        count += right - left + 1\n    return count\n";

export const template = {
  category: "Sliding Window",
  pattern: "Window with bounded counts",
  templateName: "window-bounded-counts",
  title: "Count Substrings That Satisfy K-Constraint I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "K-constraint", text: "A substring is valid when at most k letters are of one kind." },
    { name: "Count", text: "Count valid substrings." },
    { name: "Length", text: "Substrings keep original order." },
  ],
  patterns: [
    { name: "Two pointers", text: "Expand the right pointer and move the left to keep validity." },
    { name: "Add the window size", text: "Each right end adds the count of valid starts." },
  ],
};
