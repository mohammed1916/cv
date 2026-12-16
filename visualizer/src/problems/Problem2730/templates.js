// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "a sliding window with a last-seen map" },
  { number: 1839, title: "Longest Substring Of All Vowels in Order", relation: "general_pattern", pattern: "track a valid window while scanning" },
];

const CODE = "def longest_semi_repetitive(s):\n    best = 1\n    left = 0\n    repeats = 0\n    for right in range(1, len(s)):\n        if s[right] == s[right - 1]:\n            repeats += 1\n        while repeats > 1:\n            if s[left + 1] == s[left]:\n                repeats -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Longest window with at most one repeat",
  templateName: "window-one-repeat",
  title: "Find the Longest Semi-Repetitive Substring",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Adjacent pair", text: "A repeat means two equal neighbours." },
    { name: "One allowed", text: "At most one adjacent equal pair is allowed." },
    { name: "Shrink", text: "The window moves left until it is valid again." },
  ],
  patterns: [
    { name: "Two pointers", text: "The window grows right and shrinks left." },
    { name: "Count the bad pairs", text: "Track how many violations are inside." },
    { name: "Keep the best", text: "The maximum length is recorded at each step." },
  ],
};
