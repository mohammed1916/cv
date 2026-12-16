import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'hash sets to find shared values' },
  { number: 217, title: 'Contains Duplicate', relation: 'general_pattern', pattern: 'set membership test' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three arrays', text: 'With more arrays, intersect all the sets before taking the smallest digit.' },
    { name: 'Largest number', text: 'To form the largest number, flip the choice of digits.' },
  ],
  patterns: [
    { name: 'Shared digit', text: 'If both lists share a digit, the smallest shared digit is the answer.' },
    { name: 'Two smallest', text: 'Otherwise put the smaller of the two minimum digits first.' },
  ],
};
