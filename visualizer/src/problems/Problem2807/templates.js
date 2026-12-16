// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Single pass insertion",
  templateName: "insert-greatest-common-divisors-in-linked-list",
  title: "Insert Greatest Common Divisors in Linked List",
  similarProblems: [
    { number: 24, title: 'Swap Nodes in Pairs', relation: 'similar_to', pattern: 'work on each pair of neighbouring nodes in one pass' },
    { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'apply gcd to two values' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other inserted value', text: 'Insert the sum or the larger value of each pair by changing what is computed.' },
    { name: 'Copy instead of edit', text: 'Build a new list when the original must stay unchanged.' },
  ],
  patterns: [
    { name: "Single pass insertion", text: "Walk the list, and insert the gcd between each node and its successor." },
  ],
};
