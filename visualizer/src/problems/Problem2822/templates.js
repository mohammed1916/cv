// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Hash Table',
  pattern: 'Single pass grouping',
  templateName: 'approach-single-pass-grouping',
  title: 'Inversion of Object',
  similarProblems: [
    { number: 2631, title: 'Group By', relation: 'similar_to', pattern: 'collect items into lists under a shared key' },
    { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'group items that share a key in one pass' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Always lists', text: 'Return a list even for a value that has only one key, by always appending instead of switching shape.' },
    { name: 'Last key wins', text: 'Overwrite instead of grouping when only one key per value is wanted.' },
  ],
  patterns: [
    { name: 'One pass grouping', text: 'Visit each key once and add it under its value in the result.' },
    { name: 'Single stays a string', text: 'A value seen once keeps its single key; a second key turns it into a list.' },
    { name: 'Values become keys', text: 'Every value is turned into a string when it becomes a key.' },
  ],
};
