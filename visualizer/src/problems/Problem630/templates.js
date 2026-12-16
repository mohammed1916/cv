// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Sort by deadline and drop the longest.
import { python } from './algorithm';

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sorts by an end time and greedily keeps what fits' },
  { number: 1353, title: 'Maximum Number of Events That Can Be Attended', relation: 'similar_to', pattern: 'takes events in order of deadline with a heap' },
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'uses a heap over sorted intervals' },
];

export const template = {
  category: 'Greedy with heap',
  pattern: 'Sort by deadline and drop the longest',
  templateName: 'deadline-sort-max-heap',
  title: 'Course Schedule III',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Maximize time', text: 'Replace the count goal with the total duration taken, and adjust the drop rule.' },
    { name: 'Return courses', text: 'Keep the chosen courses in the heap and return them.' },
  ],
  patterns: [
    { name: 'Sort by deadline', text: 'Handle the earliest deadline first so later courses cannot break it.' },
    { name: 'Undo the worst', text: 'When the total goes over, remove the longest course taken so far.' },
  ],
};
