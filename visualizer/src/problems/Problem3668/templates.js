// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Hash Table',
  pattern: 'Single pass with a set',
  templateName: "restore-finishing-order",
  title: "Restore Finishing Order",
  similarProblems: [
    { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'keep items that appear in a set' },
    { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'filter one list by membership in another' },
  ],
  code: python,
  commonChanges: [
    { name: 'Order of the output', text: 'Keep the finishing order, not the friend list order, because the scan follows the finishing list.' },
    { name: 'Repeats', text: 'If an ID can repeat, add each to the answer once or use a counter instead of a set.' },
  ],
  patterns: [
    { name: 'Set lookup', text: 'Put the friends into a set so each check is constant time.' },
    { name: 'Edge case', text: 'An empty friend list gives an empty answer.' },
  ],
};
