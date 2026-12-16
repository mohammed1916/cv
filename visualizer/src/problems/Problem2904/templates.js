// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: shortest window with pattern. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 76, title: "Minimum Window Substring", relation: "similar_to", pattern: "shortest window containing required items" },
  { number: 209, title: "Minimum Size Subarray Sum", relation: "similar_to", pattern: "shrink while a condition holds" },
];

const CODE = "def shortestBeautifulSubstring(s, k):\n    best = \"\"\n    left = 0\n    ones = 0\n    for right in range(len(s)):\n";

export const template = {
  category: "Sliding Window",
  pattern: "Shortest window with pattern",
  templateName: "shortest-window-pattern",
  title: "Shortest and Lexicographically Smallest Beautiful String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Beautiful", text: "A string is beautiful when it has the required count of the pattern." },
    { name: "Lexicographic", text: "Among equal lengths the smallest string wins." },
    { name: "None", text: "If no beautiful string exists the answer is empty." },
  ],
  patterns: [
    { name: "Shrink the window", text: "Shrink from the left while the window stays beautiful." },
    { name: "Compare candidates", text: "Keep the shortest and then the smallest string." },
  ],
};
