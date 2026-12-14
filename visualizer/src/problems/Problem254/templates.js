// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds factor lists in nondecreasing order: try each divisor from the last one chosen, and recurse on the quotient.
import { python } from './algorithm';

const SIMILAR = [
  { number: 39, title: 'Combination Sum', relation: 'similar_to', pattern: 'candidates are tried from the last index upward, so each combination is built in one order' },
  { number: 77, title: 'Combinations', relation: 'similar_to', pattern: 'choose items from a start point onward and recurse, so no set is listed twice' },
  { number: 216, title: 'Combination Sum III', relation: 'variation_of', pattern: 'the same ordered search, with a fixed count and a bounded range of values' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Divisor recursion on the quotient',
  templateName: 'ordered-divisor-recursion',
  title: 'Factor combinations',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count only', text: 'Count the factorisations instead of listing them; the recursion is the same without the list append.' },
    { name: 'Bounded factors', text: 'Change the upper limit on each factor to limit the search to smaller values.' },
    { name: 'Unordered', text: 'Allow any order of factors by starting each search from the first candidate instead of the last chosen one.' },
  ],
  patterns: [
    { name: 'Start from the last choice', text: 'Starting at the previous factor keeps the list nondecreasing and stops duplicate orderings.' },
    { name: 'Stop at the square root', text: 'A divisor above the square root of the quotient cannot leave a factor pair that is not already counted.' },
    { name: 'Recurse on the quotient', text: 'After choosing a divisor, the remaining work is the quotient, which is a smaller instance of the same problem.' },
  ],
};
