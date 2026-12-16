// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Base height from overlaps.
import { python } from './algorithm';

const SIMILAR = [
  { number: 218, title: 'The Skyline Problem', relation: 'similar_to', pattern: 'tracks the height over intervals' },
  { number: 715, title: 'Range Module', relation: 'similar_to', pattern: 'stores and updates ranges' },
  { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'updates and queries a range' },
];

export const template = {
  category: 'Intervals',
  pattern: 'Base height from overlaps',
  templateName: 'base-from-overlaps',
  title: 'Falling Squares',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Segment tree', text: 'Use a segment tree for fast range maximum and updates.' },
    { name: 'Compress coordinates', text: 'Compress coordinates to shrink large values.' },
  ],
  patterns: [
    { name: 'Check overlaps', text: 'Compare each new square with every earlier one.' },
    { name: 'Base then top', text: 'Height is the tallest overlapped top plus the side.' },
  ],
};
