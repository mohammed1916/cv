import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Running total over smaller values",
  templateName: "monotone-state-dp",
  title: "Count non decreasing arrays with given digit sums",
  similarProblems: [
    { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "DP over positions with a smaller-value condition" },
    { number: 940, title: "Distinct Subsequences II", relation: "similar_to", pattern: "count sequences with a running total modulo a prime" },
  ],
  code: python,
  commonChanges: [
    { name: "Strictly increasing", text: "Use the running total before adding the current value." },
    { name: "Value limit", text: "Change the cap on the array values and the table length with it." },
    { name: "Prefix sums", text: "Keep a prefix sum of ways so each value reads its running total in constant time." },
  ],
  patterns: [
    { name: "Table of ways per value", text: "Ways[v] counts arrays ending in value v with the right digit sum at each position." },
    { name: "Running total", text: "A value inherits the sum of ways for all smaller or equal values." },
  ],
};
