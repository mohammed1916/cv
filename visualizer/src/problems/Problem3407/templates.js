// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Split on the wildcard and search",
  templateName: "substring-matching-pattern",
  title: "Substring Matching Pattern",
  similarProblems: [
    { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'find where a piece starts' },
    { number: 44, title: 'Wildcard Matching', relation: 'similar_to', pattern: 'a star matches any run of characters' },
  ],
  code: python,
  commonChanges: [
    { name: 'Two stars', text: 'With more than one star, match each piece in order, always taking the earliest place.' },
    { name: 'Single character wildcard', text: 'If the wildcard matches exactly one character, match by position instead.' },
    { name: 'Empty prefix or suffix', text: 'If the star is at an end, that side is empty and always matches.' },
  ],
  patterns: [
    { name: "Split on the wildcard and search", text: "Split the pattern at the wildcard and check that both parts appear in order in the string." },
  ],
};
