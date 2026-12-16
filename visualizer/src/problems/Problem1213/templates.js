// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'pointers on sorted arrays' },
  { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'pointers on sorted arrays' },
  { number: 88, title: 'Merge Sorted Array', relation: 'similar_to', pattern: 'pointers on sorted arrays' },
];

export const template = {
  category: 'Two Pointers',
  pattern: 'Pointers on sorted arrays',
  templateName: 'three-pointer-sorted',
  title: 'Intersection of Three Sorted Arrays',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Arrays', text: 'Generalise to k arrays.' },
    { name: 'Duplicates', text: 'Skip repeats if values may repeat.' },
  ],
  patterns: [
    { name: 'Advance minimum', text: 'Only the smallest pointer can improve.' },
    { name: 'Stop at the end', text: 'Finish when any array is exhausted.' },
  ],
};
