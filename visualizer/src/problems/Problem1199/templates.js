// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1167, title: 'Minimum Cost to Connect Sticks', relation: 'similar_to', pattern: 'huffman style merge' },
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'huffman style merge' },
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'huffman style merge' },
];

export const template = {
  category: 'Heap',
  pattern: 'Huffman style merge',
  templateName: 'huffman-merge',
  title: 'Minimum Time to Build Blocks',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Merge cost', text: 'The cost of merging changes the combined value.' },
    { name: 'Heap order', text: 'Use a min heap.' },
  ],
  patterns: [
    { name: 'Merge two smallest', text: 'Pop two, push their combined time.' },
    { name: 'Greedy reasoning', text: 'Small blocks should be deepest in the tree.' },
  ],
};
