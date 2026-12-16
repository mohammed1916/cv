// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def check_distances(s, distance):\n    first = {}\n    for i, c in enumerate(s):\n        if c in first:\n            gap = i - first[c] - 1\n            if distance[ord(c) - ord('a')] != gap:\n                return False\n        else:\n            first[c] = i\n    return True\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "check-distances-between-same-letters",
  title: "Check Distances Between Same Letters",
  similarProblems: [
    { number: 219, title: "Contains Duplicate II", relation: "similar_to", pattern: "compare the gap between equal values" },
    { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "remember the last index of a letter" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Unused letters", text: "Letters not in the string are ignored by the check." },
    { name: "Wrong gap", text: "Compare gap as second index minus first index minus one." },
  ],
  patterns: [
    { name: "First index store", text: "Save the first index of each letter in an array." },
    { name: "Compare at second", text: "When the letter appears again, the gap must equal its distance value." },
  ],
};
