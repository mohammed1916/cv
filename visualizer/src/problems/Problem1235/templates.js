// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the jobs by end time, then for each job takes the better of skipping it or taking it with the latest compatible job before it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'chooses intervals that do not overlap, using the sorted ends' },
  { number: 2054, title: 'Two Best Non-Overlapping Events', relation: 'similar_to', pattern: 'a best value over non-overlapping events, found with a sorted end list' },
  { number: 1751, title: 'Maximum Number of Events That Can Be Attended II', relation: 'variation_of', pattern: 'the same weighted interval choice, limited to a number of events' },
];

export const template = {
  category: 'Dynamic programming on intervals',
  pattern: 'Weighted interval DP',
  templateName: 'weighted-interval-dp',
  title: 'Maximum profit in job scheduling',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Limited count', text: 'Add a dimension for the number of jobs taken; the choice stays the same.' },
    { name: 'Minimum cost', text: 'Replace the profit with a cost and take the minimum.' },
    { name: 'Return the jobs', text: 'Store the choice at each job to rebuild the chosen set.' },
  ],
  patterns: [
    { name: 'Latest compatible job', text: 'Sorting by end time means the last compatible job is found by a binary search.' },
    { name: 'Skip or take', text: 'Each job is either skipped, or taken with the best result for the jobs that end before it starts.' },
    { name: 'Sorted order', text: 'Sorting once makes every later lookup a search in a sorted list.' },
  ],
};
