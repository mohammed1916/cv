// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 705, title: 'Design HashSet', relation: 'similar_to', pattern: 'layered sorted list' },
  { number: 706, title: 'Design HashMap', relation: 'similar_to', pattern: 'layered sorted list' },
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'layered sorted list' },
];

export const template = {
  category: 'Design',
  pattern: 'Layered sorted list',
  templateName: 'skiplist-design',
  title: 'Design Skiplist',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Levels', text: 'Use random heights for new nodes.' },
    { name: 'Duplicates', text: 'Allow or reject repeated values.' },
  ],
  patterns: [
    { name: 'Express lanes', text: 'Higher levels skip many nodes.' },
    { name: 'Predecessor array', text: 'Store the node before the target at each level.' },
  ],
};
