// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 921, title: "Minimum Add to Make Parentheses Valid", relation: "similar_to", pattern: "count unmatched openers and closers" },
  { number: 1963, title: "Minimum Number of Swaps to Make the String Balanced", relation: "similar_to", pattern: "track the running balance and fix the first violation" },
  { number: 32, title: "Longest Valid Parentheses", relation: "general_pattern", pattern: "a stack or balance counter marks matched pairs" },
];

const CODE = "def min_insertions(s):\n    need = 0      # closers still needed for a pair of ')' \n    add = 0       # single ')' inserted\n    for ch in s:\n        if ch == '(':\n            if need % 2:  # one ')' was owed\n                add += 1\n                need -= 1\n            need += 2\n        else:\n            need -= 1\n            if need < 0:  # extra ')' needs an opener\n                add += 1\n                need = 1\n    return add + need\n";

export const template = {
  category: "Stack",
  pattern: "Greedy count of missing closers",
  templateName: "balance-parentheses-greedy",
  title: "Minimum Insertions to Balance a Parentheses String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pairs of closers", text: "Each opener needs two closers, so the count is kept in halves." },
    { name: "Odd leftover", text: "An odd count of owed closers needs one extra insertion." },
    { name: "End of string", text: "Any owed closers at the end are inserted at the back." },
  ],
  patterns: [
    { name: "Greedy balance", text: "Track what is still owed instead of building the string." },
    { name: "Insert when forced", text: "An insertion happens only at the moment a rule breaks." },
    { name: "Two-character unit", text: "Work in pairs of \")\" when counting." },
  ],
};
