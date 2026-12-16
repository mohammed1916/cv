// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Decode then walk paths.
import { python } from './algorithm';

const SIMILAR = [
  { number: 112, title: 'Path Sum', relation: 'similar_to', pattern: 'follows root-to-leaf paths' },
  { number: 437, title: 'Path Sum III', relation: 'similar_to', pattern: 'adds values along tree paths' },
  { number: 129, title: 'Sum Root to Leaf Numbers', relation: 'similar_to', pattern: 'sums numbers formed by root-to-leaf paths' },
];

export const template = {
  category: 'Tree DFS',
  pattern: 'Decode then walk paths',
  templateName: 'decode-codes-walk-paths',
  title: 'Path Sum IV',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sum of values', text: 'Add the values on each path rather than forming a number.' },
    { name: 'Map of codes', text: 'Store codes in a map by depth and position for direct lookup.' },
  ],
  patterns: [
    { name: 'Key by position', text: 'Depth and position together name a node.' },
    { name: 'Leaf test', text: 'A node with no stored children ends a path.' },
  ],
};
