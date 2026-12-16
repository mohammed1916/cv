// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: stack removal of pairs. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "stack removes adjacent matches" },
  { number: 1910, title: "Remove All Occurrences of a Substring", relation: "similar_to", pattern: "repeated removal of a fixed pattern" },
  { number: 1544, title: "Make The String Great", relation: "similar_to", pattern: "stack with adjacent removals" },
];

const CODE = "def min_length(s):\n    stack = []\n    for c in s:\n        stack.append(c)\n        if len(stack) >= 2 and ((stack[-2] == 'A' and stack[-1] == 'B') or (stack[-2] == 'C' and stack[-1] == 'D')):\n            stack.pop()\n            stack.pop()\n    return len(stack)\n";

export const template = {
  category: "Stack",
  pattern: "Stack removal of pairs",
  templateName: "stack-removal-pairs",
  title: "Minimum String Length After Removing Substrings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Removable pair", text: "A pair is removable when it is one of the two given words." },
    { name: "Chain", text: "Removing one can create another removable pair." },
    { name: "Length", text: "The answer is the length left after all removals." },
  ],
  patterns: [
    { name: "Stack scan", text: "Push each character and pop when a removable pair forms." },
    { name: "Check the top two", text: "Only the top of the stack can form a new pair." },
  ],
};
