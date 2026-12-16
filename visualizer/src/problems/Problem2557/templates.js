import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 2554, title: 'Maximum Number of Integers to Choose From a Range I', relation: 'variation_of', pattern: 'pick the smallest allowed numbers within a budget' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'general_pattern', pattern: 'binary search on a monotone budget' },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "maximum-number-of-integers-to-choose-from-a-range-ii",
  title: "Maximum Number of Integers to Choose From a Range II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'No limit on picks', text: 'Without a pick limit, only the sum budget stops the walk.' },
    { name: 'Largest instead', text: 'To take the largest numbers first, walk the ranges from the top.' },
  ],
  patterns: [
    { name: 'Gaps between bans', text: 'Between banned values, the free numbers form a run you can sum in closed form.' },
    { name: 'Binary search a gap', text: 'Inside a gap, binary search how many numbers fit the remaining budget.' },
  ],
};
