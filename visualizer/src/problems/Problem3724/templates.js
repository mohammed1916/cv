// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Sorted matching with one copy',
  templateName: 'problem3724-main',
  title: 'Minimum Operations to Transform Array',
  similarProblems: [
    { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'match sorted lists greedily' },
    { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'sorted values and absolute distance' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different append rule', text: 'If more than one value can be copied, try each and take the cheapest.' },
    { name: 'Costly appends', text: 'Add the cost of the append as a constant to the total.' },
  ],
  patterns: [
    { name: 'Sort both sides', text: 'Sort the values so the cheapest pairing matches in order.' },
    { name: 'Edge case', text: 'If the arrays already match, the cost is just the append.' },
  ],
};
