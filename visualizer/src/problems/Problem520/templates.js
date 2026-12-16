// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String check",
  pattern: "Capital count test",
  templateName: "capital-count-test",
  title: "Detect Capital",
  similarProblems: [
    { number: 709, title: "To Lower Case", relation: 'similar_to', pattern: "capital count test" },
    { number: 125, title: "Valid Palindrome", relation: 'similar_to', pattern: "capital count test" },
  ],
  code: python,
  commonChanges: [
    { name: "Allowed patterns", text: "Add or remove a pattern by changing the condition." },
    { name: "Counting", text: "Count capitals and compare with zero, the length, or one at the start." },
  ],
  patterns: [
    { name: "Three shapes", text: "All capitals, none, or only the first letter." },
    { name: "Position check", text: "When there is one capital, it must be the first character." },
  ],
};
