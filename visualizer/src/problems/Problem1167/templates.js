// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'merge two smallest' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'merge two smallest' },
  { number: 23, title: 'Merge k Sorted Lists', relation: 'similar_to', pattern: 'merge two smallest' },
];

export const template = {
  category: 'Heap',
  pattern: 'Merge two smallest',
  templateName: 'merge-two-smallest',
  title: 'Minimum Cost to Connect Sticks',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Merge cost', text: 'Change the cost of a join to sum, max or product.' },
    { name: 'Heap order', text: 'Use a max heap when the largest pair is merged.' },
  ],
  patterns: [
    { name: 'Priority queue', text: 'Pop two, push one.' },
    { name: 'Greedy huffman idea', text: 'Smaller items are merged earlier so they are counted more times.' },
  ],
};
