// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Median of a window of ones.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Median of a window of ones',
  templateName: 'problem1703-main',
  title: 'Minimum Adjacent Swaps for K Consecutive Ones',
  similarProblems: [
    { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'the median minimises total distance' },
    { number: 296, title: 'Best Meeting Point', relation: 'similar_to', pattern: 'meeting at the median minimises travel' },
  ],
  code: python,
  commonChanges: [
    { name: 'Weighted positions', text: 'Use a weighted median if some ones are harder to move.' },
    { name: 'Non-adjacent swaps', text: 'Count the distance directly if a swap can move a one farther.' },
    { name: 'Window size', text: 'Slide a window of k ones over the list of positions.' },
  ],
  patterns: [
    { name: 'Positions of ones', text: 'Work on the list of ones, and subtract the index to remove the gaps between them.' },
    { name: 'Median is optimal', text: 'Pull every one toward the median one in the window.' },
    { name: 'Prefix sums', text: 'Use prefix sums so the cost of each window is constant time.' },
  ],
};
