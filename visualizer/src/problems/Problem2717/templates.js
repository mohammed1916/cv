import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "semi-ordered-permutation",
  title: "Semi-Ordered Permutation",
  similarProblems: [
    { number: 2340, title: 'Minimum Adjacent Swaps to Make a Valid Array', relation: 'similar_to', pattern: 'move the smallest to the front and the largest to the back by adjacent swaps' },
    { number: 1536, title: 'Minimum Swaps to Arrange a Binary Grid', relation: 'similar_to', pattern: 'count adjacent swaps needed to move values into place' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other target positions', text: 'Move different values to the two ends by changing which values and which ends are measured.' },
    { name: 'Shared swap', text: 'If the two moves cross paths, one swap serves both, so subtract it once.' },
  ],
  patterns: [{ name: "Semi-Ordered Permutation", text: "Move 1 to the front and n to the back with adjacent swaps, sharing one swap when 1 sits after n." }],
};
