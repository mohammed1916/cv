import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "chunk-array",
  title: "Chunk Array",
  similarProblems: [
    { number: 2625, title: 'Flatten Deeply Nested Array', relation: 'similar_to', pattern: 'reshape an array into a different nesting' },
    { number: 2631, title: 'Group By', relation: 'similar_to', pattern: 'split one array into several groups' },
  ],
  code: python,
  commonChanges: [
    { name: 'Group by a rule', text: 'Start a new piece when a rule says so, instead of every fixed number of items.' },
    { name: 'Drop the short tail', text: 'Discard a last piece that is shorter than the size if only full pieces count.' },
  ],
  patterns: [
    { name: 'Step by size', text: 'Jump the start index by the size and slice one piece each time.' },
    { name: 'Short last piece', text: 'The final slice may be shorter, and an empty array gives no pieces.' },
  ],
};
