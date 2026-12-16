// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: suffix choice under a value bound. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1404, title: "Number of Steps to Reduce a Number in Binary Form to One", relation: "similar_to", pattern: "binary digits read from the low end" },
  { number: 2165, title: "Smallest Value of the Rearranged Number", relation: "similar_to", pattern: "digit choice under an ordering rule" },
  { number: 1980, title: "Find Unique Binary String", relation: "similar_to", pattern: "binary strings built digit by digit" },
];

const CODE = "def longest_binary_subsequence(s, k):\n    value = 0\n    length = 0\n    for i in range(len(s) - 1, -1, -1):\n        if s[i] == '1':\n            if value + (1 << length) > k:\n                return length + s[:i].count('0')\n            value += 1 << length\n        length += 1\n    return length\n";

export const template = {
  category: "Greedy",
  pattern: "Suffix choice under a value bound",
  templateName: "greedy-suffix-bound",
  title: "Longest Binary Subsequence Less Than or Equal to K",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Zeros are free", text: "Leading zeros add nothing to the value, so they can be kept." },
    { name: "Bound k", text: "Only a suffix that stays at most k is allowed." },
    { name: "Long string", text: "The suffix is at most about 30 bits before the value exceeds k." },
  ],
  patterns: [
    { name: "Take from the end", text: "Build the longest suffix from the low bits." },
    { name: "Check the value", text: "Compare the built value with k at each step." },
  ],
};
