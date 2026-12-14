// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a memoised split: a size is built from smaller sizes, and each size's list is reused.
import { python } from './algorithm';

const SIMILAR = [
  { number: 95, title: 'Unique Binary Search Trees II', relation: 'similar_to', pattern: 'build every root choice by combining all left and right subtree lists' },
  { number: 96, title: 'Unique Binary Search Trees', relation: 'variation_of', pattern: 'the same split over sizes, but only the count of trees is kept' },
  { number: 241, title: 'Different Ways to Add Parentheses', relation: 'similar_to', pattern: 'split an expression at each operator, combine the results of both sides, and memoise by substring' },
];

export const template = {
  category: 'Recursion with Memo',
  pattern: 'Split a size, memoise each size',
  templateName: 'memo-split-build',
  title: 'Build all trees of a size',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count instead of list', text: 'Store a count per size and multiply the left and right counts; the split loop stays the same.' },
    { name: 'Different node rule', text: 'Change which child counts are allowed; the sizes that can be split change with it.' },
    { name: 'Return value', text: 'Return one tree, the count, or a summary; the memo table is still filled once per size.' },
  ],
  patterns: [
    { name: 'Sizes first', text: 'A size is built only after every smaller size it depends on is in the table.' },
    { name: 'Share the lists', text: 'Subtrees are shared by reference, so the output reuses structure instead of copying it.' },
    { name: 'Parity sets the splits', text: 'Only odd sizes can form a full tree, so most candidate splits are skipped before any work is done.' },
  ],
};
