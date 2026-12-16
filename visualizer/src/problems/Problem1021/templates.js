// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Stack",
  pattern: "Depth counter",
  templateName: "problem1021-depth-counter",
  title: "Remove Outermost Parentheses",
  similarProblems: [
    { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "stack matching" },
    { number: 856, title: "Score of Parentheses", relation: 'similar_to', pattern: "track depth" },
    { number: 1249, title: "Minimum Remove to Make Valid Parentheses", relation: 'similar_to', pattern: "depth tracking" },
  ],
  code: python,
  commonChanges: [
    { name: "Skip rule", text: "Skip an open at depth 0 and a close that returns to depth 0." },
    { name: "Output", text: "Append every other character." },
  ],
  patterns: [
    { name: "Depth before and after", text: "The outer pair is where depth is 0 before an open or 0 after a close." },
    { name: "No stack needed", text: "A counter is enough." },
  ],
};
