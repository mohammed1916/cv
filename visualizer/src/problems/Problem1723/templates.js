// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Assign jobs to workers with pruning.
import { python } from './algorithm';

export const template = {
  category: 'Backtracking',
  pattern: 'Assign jobs to workers with pruning',
  templateName: 'problem1723-main',
  title: 'Find Minimum Time to Finish All Jobs',
  similarProblems: [
    { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'assign items to k buckets with backtracking' },
    { number: 410, title: 'Split Array Largest Sum', relation: 'general_pattern', pattern: 'minimise the largest bucket' },
    { number: 2305, title: 'Fair Distribution of Cookies', relation: 'variation_of', pattern: 'minimise the largest share among k people' },
  ],
  code: python,
  commonChanges: [
    { name: 'Binary search plus check', text: 'Binary search the answer and test whether the jobs fit.' },
    { name: 'Bitmask DP', text: 'Use a mask of finished jobs for a polynomial alternative.' },
    { name: 'Order', text: 'Sort jobs from large to small so the pruning triggers early.' },
  ],
  patterns: [
    { name: 'Try each worker', text: 'For each job, try placing it with every worker.' },
    { name: 'Prune on the best', text: 'Stop when a worker load is no better than the best answer.' },
    { name: 'Skip equal loads', text: 'Do not try two workers with the same load for one job.' },
  ],
};
