import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 1337, title: 'The K Weakest Rows in a Matrix', relation: 'similar_to', pattern: 'order matrix rows by a key computed per row' },
  { number: 1636, title: 'Sort Array by Increasing Frequency', relation: 'general_pattern', pattern: 'custom sort key' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sort ascending', text: 'Reverse the comparison to order from lowest score.' },
    { name: 'Stable ties', text: 'If scores tie, keep the original row order with a stable sort.' },
  ],
  patterns: [
    { name: 'Key column', text: 'Compare rows by the value in the chosen column.' },
    { name: 'Keep rows whole', text: 'Move whole rows, not single cells.' },
  ],
};
