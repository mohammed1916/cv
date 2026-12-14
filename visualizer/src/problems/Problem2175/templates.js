// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the scores, reads each player's rank from the sorted order, and compares the ranks before and after the updates.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1331, title: 'Rank Transform of an Array', relation: 'similar_to', pattern: 'ranks values by their sorted order' },
  { number: 506, title: 'Relative Ranks', relation: 'similar_to', pattern: 'assigns ranks from sorted scores' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'uses the order of scores to find positions' },
];

export const template = {
  category: 'Sorting and ranks',
  pattern: 'Sorted scores, rank before and after',
  templateName: 'sorted-rank-delta',
  title: 'Change in global rank after score updates',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Ties', text: 'Give tied players the same rank.' },
    { name: 'Other updates', text: 'Apply the updates in a different order.' },
    { name: 'Top only', text: 'Report only the players in the top group.' },
  ],
  patterns: [
    { name: 'Rank from order', text: 'A player rank is the count of players with a higher score.' },
    { name: 'Compare before and after', text: 'The change is the difference between the two ranks.' },
    { name: 'Sort once per state', text: 'Each state is sorted once.' },
  ],
};
