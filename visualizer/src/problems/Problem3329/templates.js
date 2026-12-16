// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: two-pointer frequency window. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3258, title: "Count Substrings That Satisfy K-Constraint I", relation: "similar_to", pattern: "window with frequency checks" },
  { number: 340, title: "Longest Substring with At Most K Distinct Characters", relation: "similar_to", pattern: "window with a count per letter" },
];

const CODE = "def count_k_frequency(s, k):\n    n = len(s)\n    counts = {}\n    left = 0\n    bad = 0\n    for right in range(n):\n        counts[s[right]] = counts.get(s[right], 0) + 1\n        while counts[s[right]] >= k:\n            counts[s[left]] -= 1\n            left += 1\n        bad += right - left + 1\n    return n * (n + 1) // 2 - bad\n";

export const template = {
  category: "Sliding Window",
  pattern: "Two-pointer frequency window",
  templateName: "frequency-window-two-pointers",
  title: "Count Substrings With K-Frequency Characters II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "K frequency", text: "A letter must appear at least k times in the substring." },
    { name: "Count", text: "Count substrings that satisfy the rule." },
    { name: "Long input", text: "The answer uses linear windows." },
  ],
  patterns: [
    { name: "Shrink and count", text: "Shrink the window and add the starts that work." },
    { name: "Frequency map", text: "Track letter counts inside the window." },
  ],
};
