import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'include or skip each element' },
  { number: 2044, title: 'Count Number of Maximum Bitwise-OR Subsets', relation: 'similar_to', pattern: 'enumerate subsets with a pruning rule' },
];

export const template = {
  category: "Backtracking",
  pattern: "Backtracking approach",
  templateName: "the-number-of-beautiful-subsets",
  title: "The Number of Beautiful Subsets",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different gap', text: 'Changing k changes which pairs are blocked.' },
    { name: 'Count by value', text: 'With many repeats, group values and count chain by chain.' },
  ],
  patterns: [
    { name: 'Include or skip', text: 'Branch on each number, and skip when a value k away is chosen.' },
    { name: 'Empty set excluded', text: 'Subtract the empty subset from the final count.' },
  ],
};
