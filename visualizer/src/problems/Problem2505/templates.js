import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'mark every sum that a subset can reach' },
  { number: 2044, title: 'Count Number of Maximum Bitwise-OR Subsets', relation: 'similar_to', pattern: 'combine subsets with bitwise OR' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Counts needed', text: 'If you needed the number of sums, keep a count table rather than a yes or no mark.' },
    { name: 'Smarter OR', text: 'Sums can grow large, so track reachable totals in a set or a bit mask rather than listing subsets.' },
  ],
  patterns: [
    { name: 'Mark reachable sums', text: 'Extend the set of reachable sums with each number.' },
    { name: 'Fold with OR', text: 'Combine the reachable sums into one value with bitwise OR.' },
  ],
};
