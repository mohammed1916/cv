// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Hash counts while scanning',
  templateName: 'problem3583-main',
  title: 'Count Special Triplets',
  similarProblems: [
    { number: 2364, title: 'Count Number of Bad Pairs', relation: 'similar_to', pattern: 'count with a map of earlier values' },
    { number: 1930, title: 'Unique Length-3 Palindromic Subsequences', relation: 'similar_to', pattern: 'fix the middle and count outside it' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different ratio', text: 'Change the target multiple.' },
    { name: 'Right count', text: 'Keep a right-side count and move it as the middle moves.' },
    { name: 'Brute force', text: 'For tiny arrays, three loops work.' },
  ],
  patterns: [
    { name: 'Hash counts while scanning', text: 'Keep counts of values seen to the left and to the right of each middle position, then multiply matching counts.' },
  ],
};
