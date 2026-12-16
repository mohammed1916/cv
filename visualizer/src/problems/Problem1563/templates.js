// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Interval DP with split scoring.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval DP with split scoring',
  templateName: 'problem1563-main',
  title: 'Stone Game V',
  similarProblems: [
    { number: 312, title: 'Burst Balloons', relation: 'similar_to', pattern: 'interval DP trying every split point' },
    { number: 1547, title: 'Minimum Cost to Cut a Stick', relation: 'similar_to', pattern: 'best value for each interval from smaller intervals' },
    { number: 877, title: 'Stone Game', relation: 'general_pattern', pattern: 'two-player game over a row of piles' },
  ],
  code: python,
  commonChanges: [
    { name: 'Equal halves', text: 'When the two sums are equal, the player may choose; take the better of both sides.' },
    { name: 'Prefix sums', text: 'Use prefix sums so each half sum is constant time.' },
    { name: 'Faster version', text: 'Keep monotone pointers for the split so the cost drops below cubic.' },
  ],
  patterns: [
    { name: 'Split each segment', text: 'For each segment, try every cut point and compare the left and right sums.' },
    { name: 'Smaller sum is kept', text: 'Bob throws away the larger half, so Alice scores the smaller half.' },
    { name: 'Work from short to long', text: 'Short segments are solved first, so the table is ready for longer ones.' },
  ],
};
