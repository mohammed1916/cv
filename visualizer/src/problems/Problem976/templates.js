// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted scan from the largest side that stops at the first valid triple.
import { python } from './algorithm';

const SIMILAR = [
  { number: 611, title: 'Valid Triangle Number', relation: 'similar_to', pattern: 'the same triangle test over sorted sides' },
  { number: 16, title: '3Sum Closest', relation: 'similar_to', pattern: 'sorted values with two pointers' },
  { number: 15, title: '3Sum', relation: 'similar_to', pattern: 'sorted triples with two pointers' },
];

export const template = {
  category: 'Two pointers',
  pattern: 'Sorted triple check',
  templateName: 'sorted-triple-check',
  title: 'Largest perimeter triangle',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Largest first', text: 'Scan from the largest value down and stop at the first valid triple.' },
    { name: 'Count triangles', text: 'Count valid triples with the same sorted test.' },
    { name: 'Other shapes', text: 'Change the inequality for a different polygon rule.' },
  ],
  patterns: [
    { name: 'Sort the sides', text: 'Sorting makes the triangle test a check on the two smaller sides.' },
    { name: 'Stop at first valid', text: 'In sorted order, the first valid triple gives the largest perimeter.' },
    { name: 'Sum of two smaller', text: 'A triangle needs the two smaller sides to add to more than the largest.' },
  ],
};
