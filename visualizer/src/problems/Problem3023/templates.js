// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Stream',
  pattern: 'Sliding window compare',
  templateName: 'problem3023-main',
  title: 'Find Pattern in Infinite Stream I',
  similarProblems: [
    { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'find a pattern inside a longer text' },
    { number: 3037, title: 'Find Pattern in Infinite Stream II', relation: 'variation_of', pattern: 'same stream, but with a failure table for speed' },
  ],
  code: python,
  commonChanges: [
    { name: 'Longer patterns', text: 'For long patterns, replace the window compare with a failure table so each bit is read once.' },
    { name: 'Other alphabets', text: 'A stream of letters works the same way; only the symbols change.' },
  ],
  patterns: [
    { name: 'Keep m bits', text: 'Hold only the last m bits and drop the oldest when a new one arrives.' },
    { name: 'Compare once full', text: 'Start comparing only after m bits have arrived.' },
  ],
};
