import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'left sum equals right sum at one position' },
  { number: 1991, title: 'Find the Middle Index in Array', relation: 'similar_to', pattern: 'compare the sum before with the sum after' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Closed form', text: 'Solve left = right with the total sum: x squared must equal n(n+1)/2, so test for a perfect square.' },
    { name: 'Other target', text: 'If the pivot compared a weighted sum, keep the same running left sum but change the right side.' },
  ],
  patterns: [
    { name: 'Running left sum', text: 'Keep the sum from 1 to x and derive the right side from the total.' },
    { name: 'No pivot', text: 'Return -1 after the scan when no x matches, and n = 1 gives 1.' },
  ],
};
