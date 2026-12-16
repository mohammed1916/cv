// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Reverse each decreasing run",
  templateName: "reverse-each-decreasing-run",
  title: "Find Permutation",
  similarProblems: [
    { number: 942, title: "DI String Match", relation: 'similar_to', pattern: "reverse each decreasing run" },
    { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "reverse each decreasing run" },
  ],
  code: python,
  commonChanges: [
    { name: "Largest instead of smallest", text: "Choose from the high end to get the largest permutation." },
    { name: "Run detection", text: "Mark where each D run starts and ends before reversing." },
  ],
  patterns: [
    { name: "Reverse a run", text: "A run of D marks is the numbers in descending order of that block." },
    { name: "Start from sorted", text: "Begin with 1 to n and only disturb the decreasing blocks." },
  ],
};
