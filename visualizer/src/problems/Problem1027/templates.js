// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "DP by index and difference",
  templateName: "problem1027-dp-by-index-and-difference",
  title: "Longest Arithmetic Subsequence",
  similarProblems: [
    { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "longest chain ending here" },
    { number: 1218, title: "Longest Arithmetic Subsequence of Given Difference", relation: 'similar_to', pattern: "chain with a fixed step" },
    { number: 873, title: "Length of Longest Fibonacci Subsequence", relation: 'similar_to', pattern: "chain defined by two values" },
  ],
  code: python,
  commonChanges: [
    { name: "Key", text: "The table key is the pair of index and difference." },
    { name: "Seed", text: "A new pair starts with length 2." },
  ],
  patterns: [
    { name: "Look back", text: "For each pair i < j, extend the chain at i with the same difference." },
    { name: "Maximum", text: "The answer is the largest value in the tables." },
  ],
};
