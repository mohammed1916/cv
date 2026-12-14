// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template compares each window with a pattern one position at a time, and counts the windows that match in full.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'a pattern is slid over the text and compared one position at a time' },
  { number: 1392, title: 'Longest Happy Prefix', relation: 'variation_of', pattern: 'prefix and suffix matches, which the same comparison of shifted sequences finds' },
];

export const template = {
  category: 'Pattern Matching',
  pattern: 'Slide a pattern, compare step by step',
  templateName: 'slide-pattern-compare',
  title: 'Count subarrays that match a shape',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different step alphabet', text: 'Change which steps count as up, down or equal; the comparison loop stays.' },
    { name: 'Faster matching', text: 'Encode the pattern as a sequence of differences and search it with a linear method.' },
    { name: 'Return value', text: 'Return the start indices of the matches instead of their count.' },
  ],
  patterns: [
    { name: 'Compare the differences', text: 'A window matches when each consecutive difference has the sign the pattern asks for.' },
    { name: 'Stop at the first mismatch', text: 'The window is abandoned as soon as one step disagrees with the pattern.' },
    { name: 'Windows overlap', text: 'Every start is checked, so windows that share values are each counted.' },
  ],
};
