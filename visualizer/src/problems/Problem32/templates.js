// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the index stack: push open brackets, pop on a close, and measure the gap to the new top.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'the same stack of open brackets, but only checks whether the whole string matches' },
  { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'similar_to', pattern: 'count the unmatched closes and opens instead of storing their positions' },
  { number: 301, title: 'Remove Invalid Parentheses', relation: 'variation_of', pattern: 'track unmatched brackets from both ends to decide what must be removed' },
];

export const template = {
  category: 'Stack',
  pattern: 'Index stack with a base marker',
  templateName: 'index-stack-gap',
  title: 'Longest valid parentheses',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Two bracket types', text: 'Store the bracket character with its index, and pop only when the types match.' },
    { name: 'Count only', text: 'Replace the index stack with a running balance when only the number of matched pairs is needed.' },
    { name: 'Return the substring', text: 'Keep the start index with the best gap so the matching substring can be returned, not only its length.' },
  ],
  patterns: [
    { name: 'Base marker', text: 'Seed the stack with -1 so that a gap measured from the stack top is always the length of a valid span.' },
    { name: 'Pop then measure', text: 'Each close bracket pops one open index; the length is the distance from the new stack top.' },
    { name: 'Reset on unmatched close', text: 'When the stack empties on a close, that position becomes the new base for later spans.' },
  ],
};
