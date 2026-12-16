// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: delete budget with run memo. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 680, title: "Valid Palindrome II", relation: "variation_of", pattern: "one allowed deletion, decided position by position" },
  { number: 712, title: "Minimum ASCII Delete Sum for Two Strings", relation: "similar_to", pattern: "choose which characters to delete under a cost" },
  { number: 443, title: "String Compression", relation: "similar_to", pattern: "run lengths written as digits" },
];

const CODE = "def min_length(s, k):\n    def encoded(x):\n        if x == 0:\n            return 0\n        if x == 1:\n            return 1\n        return 1 + len(str(x))\n\n    n = len(s)\n    memo = {}\n\n    def best(i, letter, run, left):\n        if i >= n:\n            return 0\n        key = (i, letter, run, left)\n        if key in memo:\n            return memo[key]\n        delete = best(i + 1, letter, run, left - 1) if left > 0 else float('inf')\n        same = s[i] == letter\n        extra = encoded(run + 1) - encoded(run) if same else 1\n        keep = extra + best(i + 1, s[i], run + 1 if same else 1, left)\n        memo[key] = min(delete, keep)\n        return memo[key]\n\n    return best(0, '', 0, k)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Delete budget with run memo",
  templateName: "delete-budget-run-memo",
  title: "String Compression II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Deletion budget", text: "Track how many deletions remain as a state value." },
    { name: "Run length", text: "The cost of a run depends on its digit count, so memoise on the run length." },
    { name: "Keep or delete", text: "Each character is either kept, which can extend a run, or deleted from the budget." },
  ],
  patterns: [
    { name: "State key", text: "The memo key is position, last letter, run length and budget left." },
    { name: "Price a run once", text: "Encoded length changes only at 1, 2 and 10 boundaries, so the price is looked up." },
    { name: "Minimum of two choices", text: "Each state takes the cheaper of delete and keep." },
  ],
};
