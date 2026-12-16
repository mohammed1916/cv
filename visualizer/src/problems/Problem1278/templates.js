// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Cost table plus cut DP",
  templateName: "problem1278-main",
  title: "Palindrome Partitioning III",
  similarProblems: [
    {
      "number": 132,
      "title": "Palindrome Partitioning II",
      "relation": "similar_to",
      "pattern": "cuts and palindromes"
    },
    {
      "number": 410,
      "title": "Split Array Largest Sum",
      "relation": "similar_to",
      "pattern": "split into k parts"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Fewest cuts", text: "Remove the k limit and minimize parts instead." },
    { name: "Cost definition", text: "Change the cost of a substring to change what is minimized." },
  ],
  patterns: [
    { name: "Precompute costs", text: "Price every substring once." },
    { name: "Layer by parts", text: "Build the table for 1 part, then 2 parts, up to k." },
  ],
};
