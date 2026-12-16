// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'stack of counts' },
  { number: 1544, title: 'Make The String Great', relation: 'similar_to', pattern: 'stack of counts' },
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'stack of counts' },
];

export const template = {
  category: 'Stack',
  pattern: 'Stack of counts',
  templateName: 'stack-run-counts',
  title: 'Remove All Adjacent Duplicates in String II',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Run length', text: 'k equals 2 reduces to the easier problem.' },
    { name: 'Output', text: 'Rebuild the string from counts.' },
  ],
  patterns: [
    { name: 'Pair stack', text: 'Store the letter and its run count.' },
    { name: 'Pop at threshold', text: 'Drop the entry when the count hits k.' },
  ],
};
