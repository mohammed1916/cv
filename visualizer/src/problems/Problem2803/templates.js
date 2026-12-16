// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Generator',
  pattern: 'Running product generator',
  templateName: 'problem2803-main',
  title: 'Factorial Generator',
  similarProblems: [
    { number: 2649, title: 'Nested Array Generator', relation: 'similar_to', pattern: 'a generator that yields values one at a time' },
    { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'each term is built from the previous state' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep a running product and yield after each multiplication.' },
    { name: 'Other sequences', text: 'Swap the multiplication for an addition or another recurrence to generate triangular numbers or powers.' },
  ],
  patterns: [
    { name: 'Running product generator', text: 'Keep a running product and yield after each multiplication.' },
    { name: 'Start at one', text: 'The first yield is 1, because the empty product is one, before any multiplication happens.' },
  ],
};
