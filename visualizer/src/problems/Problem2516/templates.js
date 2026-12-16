// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: shrink middle window. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "window with counts" },
  { number: 209, title: "Minimum Size Subarray Sum", relation: "similar_to", pattern: "window shrinks when the sum is large" },
  { number: 1004, title: "Max Consecutive Ones III", relation: "similar_to", pattern: "window with a budget of changes" },
];

const CODE = "def take_characters(s, k):\n    total = {ch: s.count(ch) for ch in 'abc'}\n    if any(total[ch] < k for ch in 'abc'):\n        return -1\n    win = {ch: 0 for ch in 'abc'}\n    left = 0\n    longest = 0\n    for right, ch in enumerate(s):\n        win[ch] += 1\n        while any(win[c] > total[c] - k for c in 'abc'):\n            win[s[left]] -= 1\n            left += 1\n        longest = max(longest, right - left + 1)\n    return len(s) - longest\n";

export const template = {
  category: "Sliding Window",
  pattern: "Shrink middle window",
  templateName: "shrink-middle-window",
  title: "Take K of Each Character From Left and Right",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Counts", text: "Each letter needs at least k of its kind." },
    { name: "Left and right", text: "Taking from both ends keeps a middle window." },
    { name: "Impossible", text: "If a letter has fewer than k, return -1." },
  ],
  patterns: [
    { name: "Middle window", text: "The kept part is a window that excludes the taken prefix and suffix." },
    { name: "Maximise the window", text: "Find the longest middle window that leaves enough of each letter." },
  ],
};
