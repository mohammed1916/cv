// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1396, title: 'Design Underground System', relation: 'similar_to', pattern: 'hash map keyed by path' },
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'hash map keyed by path' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'hash map keyed by path' },
];

export const template = {
  category: 'Design',
  pattern: 'Hash map keyed by path',
  templateName: 'path-hash-map',
  title: 'Design File System',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Storage', text: 'Use a trie when you need prefix queries.' },
    { name: 'Creation rule', text: 'Require or skip the parent check.' },
  ],
  patterns: [
    { name: 'Parent lookup', text: 'Slice the string at the last slash.' },
    { name: 'Constant-time map', text: 'Both create and get touch the dictionary a bounded number of times.' },
  ],
};
