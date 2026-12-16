// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Choose letter by letter with binomial counts.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Choose letter by letter with binomial counts',
  templateName: 'problem1643-main',
  title: 'Kth Smallest Instructions',
  similarProblems: [
    { number: 62, title: 'Unique Paths', relation: 'general_pattern', pattern: 'count lattice paths with a binomial coefficient' },
    { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'pick each position by counting what comes after' },
    { number: 440, title: 'K-th Smallest in Lexicographical Order', relation: 'general_pattern', pattern: 'count to skip whole branches' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other letters', text: 'Replace H and V with any two moves; the count stays the same.' },
    { name: 'Rank of a path', text: 'Reverse the process to find the position of a given path.' },
    { name: 'Blocked cells', text: 'Use a table of counts if cells block the way.' },
  ],
  patterns: [
    { name: 'Count paths starting with H', text: 'If k is within that count, take H; otherwise take V and reduce k by the count.' },
    { name: 'Binomial table', text: 'Precompute C(n, r) once for the steps left.' },
    { name: 'One letter at a time', text: 'Each choice reduces the remaining grid.' },
  ],
};
