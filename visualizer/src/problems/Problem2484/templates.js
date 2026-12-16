// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Every palindrome of length five has a fixed middle, so pair counts on each side of each middle combine into the answer.

const SIMILAR = [
  { number: 516, title: "Longest Palindromic Subsequence", relation: "similar_to", pattern: "a palindrome built from matched outer ends" },
  { number: 730, title: "Count Different Palindromic Subsequences", relation: "similar_to", pattern: "count subsequences by letter" },
  { number: 647, title: "Palindromic Substrings", relation: "general_pattern", pattern: "expand around a centre" },
];

const CODE = `def count_palindromes(s):
    MOD = 1000000007
    n = len(s)
    answer = 0
    for m in range(n):                       # the fixed centre position
        left = [0] * 26
        right = [0] * 26
        for i in range(m):
            left[ord(s[i]) - 97] += 1
        for i in range(m + 1, n):
            right[ord(s[i]) - 97] += 1
        for a in range(26):                  # matching outer letters pair up
            answer += left[a] * right[a]
    return answer % MOD
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Interval counts with fixed centre",
  templateName: "palindrome-count-dp",
  title: "Count palindromic subsequences",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Length", text: "Change the middle structure when the palindrome length is different." },
    { name: "Alphabet", text: "Use a larger table for a wider alphabet." },
    { name: "Modulus", text: "Keep the modulus from the statement." },
  ],
  patterns: [
    { name: "Fixed middle", text: "The centre position is chosen first, then the two sides are counted." },
    { name: "Letter counts", text: "Counts per letter on each side give the number of matching pairs." },
    { name: "Modular total", text: "Reduce the total so it stays in range." },
  ],
};
