// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Hash Table',
  pattern: 'Try removing each letter',
  templateName: 'problem2423-main',
  title: 'Remove Letter To Equalize Frequency',
  similarProblems: [
    { number: 1941, title: "Check if All Characters Have Equal Number of Occurrences", relation: "similar_to", pattern: "compare letter counts" },
    { number: 680, title: "Valid Palindrome II", relation: "similar_to", pattern: "try one deletion" },
  ],
  code: python,
  commonChanges: [
    { name: "Remove one only", text: "Exactly one removal is required, even if counts are already equal." },
    { name: "Faster check", text: "Use counts of counts to avoid rebuilding for each letter." },
  ],
  patterns: [
    { name: "Try each letter", text: "Subtract one from each letter and check the rest." },
    { name: "Zero counts ignored", text: "Ignore letters whose count dropped to zero." },
  ],
};
