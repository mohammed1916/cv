// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Hash Table',
  pattern: 'Count and compare',
  templateName: 'approach-count-and-compare',
  title: 'Maximum Difference Between Even and Odd Frequency I',
  similarProblems: [
    { number: 3445, title: 'Maximum Difference Between Even and Odd Frequency II', relation: 'similar_to', pattern: 'same idea with a substring limit' },
    { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'count each letter and rank by count' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Substring version', text: 'Use prefix parities to apply the same test to a part of the string.' },
    { name: 'Other parity pair', text: 'Change which parity is maximised or minimised; the counting pass is unchanged.' },
    { name: 'Missing parity', text: 'If no even or odd count exists, the rule gives no answer.' },
  ],
  patterns: [],
};
