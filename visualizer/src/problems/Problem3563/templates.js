// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Interval table',
  templateName: 'problem3563-main',
  title: 'Lexicographically Smallest String After Adjacent Removals',
  similarProblems: [
    { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'erase neighbouring pairs' },
    { number: 312, title: 'Burst Balloons', relation: 'similar_to', pattern: 'interval DP over erasable ranges' },
  ],
  code: python,
  commonChanges: [
    { name: 'Choose largest', text: 'For the largest result, flip the comparison.' },
    { name: 'Other removal rule', text: 'Change which pairs may be erased.' },
    { name: 'Length only', text: 'For the shortest length, a stack is enough.' },
  ],
  patterns: [
    { name: 'Interval table', text: 'Mark which substrings can be removed completely, then choose removals from left to right.' },
  ],
};
