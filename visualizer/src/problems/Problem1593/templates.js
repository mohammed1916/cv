// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: set-guarded cut search. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 131, title: "Palindrome Partitioning", relation: "variation_of", pattern: "try every cut and recurse on the rest" },
  { number: 140, title: "Word Break II", relation: "similar_to", pattern: "recursive cuts with a lookup of used pieces" },
  { number: 93, title: "Restore IP Addresses", relation: "similar_to", pattern: "cut a string into a fixed number of parts" },
];

const CODE = "def max_unique_split(s):\n    best = 0\n    seen = set()\n\n    def split(start, count):\n        nonlocal best\n        if start == len(s):\n            best = max(best, count)\n            return\n        for end in range(start + 1, len(s) + 1):\n            piece = s[start:end]\n            if piece in seen:\n                continue\n            seen.add(piece)\n            split(end, count + 1)\n            seen.remove(piece)\n\n    split(0, 0)\n    return best\n";

export const template = {
  category: "Backtracking",
  pattern: "Set-guarded cut search",
  templateName: "set-guarded-cut-search",
  title: "Split a String Into the Max Number of Unique Substrings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Piece rule", text: "Pieces must be unique, so the set of used pieces is the guard." },
    { name: "Cut count", text: "Each complete split records its piece count." },
    { name: "Undo a piece", text: "After each branch the piece is removed from the set." },
  ],
  patterns: [
    { name: "Try every end", text: "From each start index, try every end index." },
    { name: "Track the best", text: "Keep the largest count seen at the end of a split." },
    { name: "Backtrack cleanly", text: "Add before recursing and remove after returning." },
  ],
};
