// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Check each number',
  templateName: 'problem2843-main',
  title: 'Count Symmetric Integers',
  similarProblems: [
    { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'filter numbers by how many digits they have' },
    { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'compare the two halves of a number' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each number with an even digit count, compare the two halves' },
    { name: 'Mirror instead of sum', text: 'Test that the two halves are reverses of each other instead of having equal digit sums.' },
  ],
  patterns: [
    { name: 'Check each number', text: 'For each number with an even digit count, compare the two halves' },
    { name: 'Odd length is skipped', text: 'A number with an odd digit count has no equal halves, so it never counts.' },
  ],
};
