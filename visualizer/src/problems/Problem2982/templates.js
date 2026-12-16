import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'String',
  pattern: 'Run lengths per letter',
  templateName: 'approach-run-lengths-per-letter',
  title: 'Find Longest Special Substring That Occurs Thrice II',
  similarProblems: [
    { number: 2981, title: "Find Longest Special Substring That Occurs Thrice I", relation: "variation_of", pattern: "same task, smaller input" },
    { number: 1156, title: "Swap For Longest Repeated Character Substring", relation: "similar_to", pattern: "longest run of one repeated letter" },
    { number: 1446, title: "Consecutive Characters", relation: "similar_to", pattern: "run lengths in a string" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Occurs k times", text: "Use a larger top-k list per letter." },
    { name: "Any letter", text: "Drop the per-letter grouping if all runs may combine, which changes the answer." },
  ],
  patterns: [
    { name: "Top three per letter", text: "Keep the three longest run lengths for each letter." },
    { name: "Candidate lengths", text: "Check the largest run minus 2, the top two when tied, and the third run." },
  ],
};
