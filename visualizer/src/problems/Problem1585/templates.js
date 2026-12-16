// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Digit queues and blocking check.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Digit queues and blocking check',
  templateName: 'check-if-string-is-transformable-with-substring-sort-operations',
  title: 'Check If String Is Transformable With Substring Sort Operations',
  similarProblems: [
    { number: 1505, title: 'Minimum Possible Integer After at Most K Adjacent Swaps On Digits', relation: 'similar_to', pattern: 'track positions of each digit and move one forward' },
    { number: 1536, title: 'Minimum Swaps to Arrange a Binary Grid', relation: 'general_pattern', pattern: 'greedy placement with adjacent swaps' },
    { number: 402, title: 'Remove K Digits', relation: 'general_pattern', pattern: 'greedy choice that depends on digits ahead' },
  ],
  code: python,
  commonChanges: [
    { name: 'Descending sort', text: 'Flip the comparison so only larger digits may not be in front.' },
    { name: 'Letters', text: 'Replace the ten digit queues with a queue per letter.' },
    { name: 'Counts only', text: 'If only the counts matter, compare sorted strings instead.' },
  ],
  patterns: [
    { name: 'Positions per digit', text: 'Keep a queue of source positions for every digit.' },
    { name: 'Take the next needed digit', text: 'For each target digit, use the earliest unused position.' },
    { name: 'Block check', text: 'If any smaller digit still sits before that position, the move is blocked.' },
  ],
};
