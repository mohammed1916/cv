// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Enumeration',
  pattern: 'Pick four words for the corners',
  templateName: "word-squares-ii",
  title: "Word Squares II",
  similarProblems: [
    { number: 425, title: 'Word Squares', relation: 'similar_to', pattern: 'build a square from words that match at the edges' },
    { number: 1239, title: 'Maximum Length of a Concatenated String with Unique Characters', relation: 'similar_to', pattern: 'backtrack over word combinations' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different size', text: 'For a larger grid, extend the corner matching to more words.' },
    { name: 'Allow reuse', text: 'Allow the same word twice by dropping the distinct check.' },
  ],
  patterns: [
    { name: 'Match the corners', text: 'The first and last letters of the four words must meet around the square.' },
    { name: 'Edge case', text: 'Fewer than four distinct words gives no square.' },
  ],
};
