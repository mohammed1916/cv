// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: digit counts then palindrome. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 9, title: "Palindrome Number", relation: "similar_to", pattern: "mirror of the digits" },
  { number: 266, title: "Palindrome Permutation", relation: "similar_to", pattern: "digit counts decide the middle" },
  { number: 1216, title: "Valid Palindrome III", relation: "similar_to", pattern: "pair matching from both ends" },
];

const CODE = "def largest_palindromic_number(num):\n    counts = [0] * 10\n    for ch in num:\n        counts[int(ch)] += 1\n    half = ''.join(str(d) * (counts[d] // 2) for d in range(9, -1, -1))\n    middle = ''\n    for d in range(9, -1, -1):\n        if counts[d] % 2 == 1:\n            middle = str(d)\n            break\n    if half.strip('0') == '':\n        return middle if middle not in ('', '0') else '0'\n    return half + middle + half[::-1]\n";

export const template = {
  category: "Greedy",
  pattern: "Digit counts then palindrome",
  templateName: "digit-counts-palindrome",
  title: "Largest Palindromic Number",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Leading zero", text: "The result cannot start with zero." },
    { name: "Odd count", text: "One digit with an odd count can sit in the middle." },
    { name: "All zeros", text: "If only zeros remain, the answer is 0." },
  ],
  patterns: [
    { name: "Count digits", text: "Count each digit once, then build from the largest pairs." },
    { name: "Half and middle", text: "Build half the palindrome and place a middle digit." },
  ],
};
