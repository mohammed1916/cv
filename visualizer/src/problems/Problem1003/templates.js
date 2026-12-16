// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Stack",
  pattern: "Delete a pattern on top",
  templateName: "problem1003-delete-a-pattern-on-top",
  title: "Check If Word Is Valid After Substitutions",
  similarProblems: [
    { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "stack matching" },
    { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: 'similar_to', pattern: "remove from the top" },
  ],
  code: python,
  commonChanges: [
    { name: "Pattern", text: "A longer pattern checks a longer suffix of the stack." },
    { name: "Result", text: "Valid means the stack is empty at the end." },
  ],
  patterns: [
    { name: "Push letters", text: "Add each letter to the stack." },
    { name: "Trim the top", text: "When the stack ends with the pattern, remove it." },
  ],
};
