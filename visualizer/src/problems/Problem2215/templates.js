// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template puts each array in a set, then keeps the values of one set that the other does not contain.
import { python } from './algorithm';

const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'uses sets to compare two arrays' },
  { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'compares arrays by their values' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set of seen values' },
];

export const template = {
  category: 'Sets',
  pattern: 'Set difference both ways',
  templateName: 'set-difference-two-way',
  title: 'Find the difference of two arrays',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Symmetric difference', text: 'Keep the values that appear in exactly one array.' },
    { name: 'Keep order', text: 'List the values in the order they first appear.' },
    { name: 'Counts', text: 'Keep the counts of the values that differ.' },
  ],
  patterns: [
    { name: 'Membership test', text: 'Each value is tested against the other set.' },
    { name: 'Distinct output', text: 'Each value appears once in each answer list.' },
    { name: 'Two lists', text: 'The two answers are computed the same way with the arrays swapped.' },
  ],
};
