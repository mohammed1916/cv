// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Offline queries with a binary trie.
import { python } from './algorithm';

export const template = {
  category: 'Trie',
  pattern: 'Offline queries with a binary trie',
  templateName: 'maximum-xor-with-an-element-from-array',
  title: 'Maximum XOR With an Element From Array',
  similarProblems: [
    { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'binary trie to maximise xor' },
    { number: 1938, title: 'Maximum Genetic Difference Query', relation: 'similar_to', pattern: 'offline queries and a trie that gets updated' },
    { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'general_pattern', pattern: 'trie structure' },
  ],
  code: python,
  commonChanges: [
    { name: 'Online queries', text: 'Store the minimum value under each node so a query can skip branches too large.' },
    { name: 'Sort the numbers', text: 'Sort by value so numbers enter the trie as the limit grows.' },
    { name: 'Different limit', text: 'Replace the less-than-or-equal test with another condition on each node.' },
  ],
  patterns: [
    { name: 'Insert as the limit grows', text: 'Add numbers up to the query limit before answering it.' },
    { name: 'Greedy bit choice', text: 'At each bit, prefer the branch opposite to the query bit.' },
    { name: 'No numbers yet', text: 'If the trie is empty, the answer is -1.' },
  ],
};
