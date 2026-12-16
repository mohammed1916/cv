// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Count pairs below a limit with a trie.
import { python } from './algorithm';

export const template = {
  category: 'Trie',
  pattern: 'Count pairs below a limit with a trie',
  templateName: 'problem1803-main',
  title: 'Count Pairs With XOR in a Range',
  similarProblems: [
    { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'binary trie over numbers' },
    { number: 1707, title: 'Maximum XOR With an Element From Array', relation: 'similar_to', pattern: 'trie queries with a limit' },
    { number: 1938, title: 'Maximum Genetic Difference Query', relation: 'general_pattern', pattern: 'trie with offline queries' },
  ],
  code: python,
  commonChanges: [
    { name: 'Strictly below', text: 'Count with limit minus one, or use the same function and subtract.' },
    { name: 'Count pairs', text: 'Insert each number after counting so a number pairs only with earlier ones.' },
    { name: 'Larger width', text: 'Use more bits if values grow.' },
  ],
  patterns: [
    { name: 'Count below a limit', text: 'Count pairs with XOR below x, then subtract two such counts for a range.' },
    { name: 'Store counts in nodes', text: 'Each node counts the numbers that pass through it.' },
    { name: 'Walk the bits', text: 'At each bit, add whole branches that are surely below the limit.' },
  ],
};
