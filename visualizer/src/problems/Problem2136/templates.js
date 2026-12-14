// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy order: plant the seeds with the longest growth first, and take the largest finish time.
import { python } from './algorithm';

const SIMILAR = [
  { number: 630, title: 'Course Schedule III', relation: 'similar_to', pattern: 'a greedy schedule with a heap of chosen tasks' },
  { number: 1353, title: 'Maximum Number of Events That Can Be Attended', relation: 'similar_to', pattern: 'a greedy choice of the earliest finishing item' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sorting by a key to make the best choice' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Sort by growth and schedule',
  templateName: 'heap-greedy-schedule',
  title: 'Earliest possible day of full bloom',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Latest finish', text: 'Compute the answer from the latest finish time.' },
    { name: 'Heap version', text: 'Use a heap when the order of events changes.' },
    { name: 'Other cost', text: 'Change the cost of each seed.' },
  ],
  patterns: [
    { name: 'Plant the slow growing seeds first', text: 'Seeds that take longer to grow are planted early.' },
    { name: 'Running planting time', text: 'Each seed finishes after the planting time so far plus its grow time.' },
    { name: 'Maximum finish', text: 'The answer is the largest finish time.' },
  ],
};
