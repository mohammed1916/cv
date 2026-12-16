// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Stack",
  pattern: "Mark unmatched brackets",
  templateName: "problem1249-main",
  title: "Minimum Remove to Make Valid Parentheses",
  similarProblems: [
    {
      "number": 20,
      "title": "Valid Parentheses",
      "relation": "similar_to",
      "pattern": "stack of open brackets"
    },
    {
      "number": 921,
      "title": "Minimum Add to Make Parentheses Valid",
      "relation": "similar_to",
      "pattern": "count unmatched brackets"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Add instead of remove", text: "Count the unmatched brackets and add partners instead." },
    { name: "Two pass", text: "Do a left pass then a right pass instead of a stack." },
  ],
  patterns: [
    { name: "Stack of open indices", text: "Remember the position of every open bracket." },
    { name: "Leftovers are removed", text: "Unmatched opens left on the stack are deleted at the end." },
  ],
};
