// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 844, title: "Backspace String Compare", relation: "similar_to", pattern: "a stack where a marker removes the last kept item" },
  { number: 71, title: "Simplify Path", relation: "similar_to", pattern: "push and pop on a stack while scanning" },
];

const CODE = "def remove_stars(s):\n    out = []\n    for ch in s:\n        if ch == '*':\n            out.pop()        # the star removes the closest kept letter\n        else:\n            out.append(ch)\n    return ''.join(out)\n";

export const template = {
  category: "Stack",
  pattern: "Stack with delete on star",
  templateName: "stack-star-delete",
  title: "Removing Stars From a String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Star rule", text: "A star deletes the nearest letter to its left that is still kept." },
    { name: "Order", text: "Scanning left to right keeps the nearest letter on top." },
    { name: "Result", text: "Whatever is left on the stack is the answer." },
  ],
  patterns: [
    { name: "Last in first out", text: "The newest kept letter is the one a star removes." },
    { name: "One pass", text: "The stack is updated once for each character." },
    { name: "No index search", text: "Stack top replaces searching backwards." },
  ],
};
