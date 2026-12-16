// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 902, title: "Numbers At Most N Given Digit Set", relation: "similar_to", pattern: "count numbers with digits from a set" },
  { number: 1012, title: "Numbers With Repeated Digits", relation: "similar_to", pattern: "count with a digit mask and permutations" },
];

const CODE = "def count_special(n):\n    digits = str(n)\n    L = len(digits)\n    total = 0\n    for length in range(1, L):          # shorter numbers: first digit 1-9\n        total += 9 * falling(9, length - 1)\n    used = 0                           # bitmask of digits already in the prefix\n    for i, ch in enumerate(digits):\n        d = int(ch)\n        low = 1 if i == 0 else 0\n        for c in range(low, d):\n            if not used >> c & 1:      # place a smaller free digit\n                total += falling(10 - popcount(used) - 1, L - i - 1)\n        if used >> d & 1:\n            return total\n        used |= 1 << d\n    return total + 1                   # n itself has distinct digits\n";

export const template = {
  category: "Digit DP",
  pattern: "Count numbers by allowed digits",
  templateName: "digit-dp-count-special",
  title: "Count Special Integers",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Length", text: "Shorter numbers are counted as a whole block." },
    { name: "Prefix", text: "The same length is built digit by digit with a prefix." },
    { name: "Used digits", text: "A mask records digits that are already taken." },
  ],
  patterns: [
    { name: "Prefix count", text: "Fix a prefix and count the completions." },
    { name: "Mask of used digits", text: "A bitmask prevents repeats." },
    { name: "Permutation count", text: "Remaining slots use a falling product." },
  ],
};
