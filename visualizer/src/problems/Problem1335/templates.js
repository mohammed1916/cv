// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fills a table of the best split for each prefix and each number of days, taking the largest value in each day.
import { python } from './algorithm';

const SIMILAR = [
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'splits a sequence into parts, minimising the largest part' },
  { number: 1278, title: 'Palindrome Partitioning III', relation: 'similar_to', pattern: 'splits a sequence into a fixed number of parts with a table of costs' },
  { number: 813, title: 'Largest Sum of Averages', relation: 'similar_to', pattern: 'a partition table over prefixes and number of groups' },
];

export const template = {
  category: 'Dynamic programming on partitions',
  pattern: 'Day-by-day partition DP',
  templateName: 'partition-day-table',
  title: 'Minimum difficulty of a job schedule',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sum instead of max', text: 'Replace the day maximum with a sum to minimise total cost.' },
    { name: 'Return the split', text: 'Store the chosen split point to list each day.' },
    { name: 'Binary search', text: 'Search on the answer value when the table is too large.' },
  ],
  patterns: [
    { name: 'Last day takes the rest', text: 'The last day of a partition covers the jobs from its start to the end.' },
    { name: 'Max over a day', text: 'A day costs its hardest job, so the cost of a split is the maximum in its last segment.' },
    { name: 'Impossible when too few jobs', text: 'If there are fewer jobs than days, no schedule exists.' },
  ],
};
