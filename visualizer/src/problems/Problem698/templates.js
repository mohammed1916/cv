// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Fill buckets with pruning.
import { python } from './algorithm';

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'splits numbers into equal sums' },
  { number: 473, title: 'Matchsticks to Square', relation: 'similar_to', pattern: 'splits sticks into equal groups' },
  { number: 2305, title: 'Fair Distribution of Cookies', relation: 'similar_to', pattern: 'assigns items to groups with a balancing goal' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Fill buckets with pruning',
  templateName: 'fill-buckets-prune',
  title: 'Partition to K Equal Sum Subsets',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Bitmask DP', text: 'Use a bitmask over used numbers for a faster solution.' },
    { name: 'Other target', text: 'Change the group sum rule.' },
  ],
  patterns: [
    { name: 'Target sum', text: 'Each group must hit total divided by k.' },
    { name: 'Largest first', text: 'Placing large numbers first prunes failures early.' },
  ],
};
