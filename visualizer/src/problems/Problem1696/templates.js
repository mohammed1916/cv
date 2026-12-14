// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a dynamic table where each cell takes the best value in a sliding window, kept with a deque.
import { python } from './algorithm';

const SIMILAR = [
  { number: 55, title: 'Jump Game', relation: 'similar_to', pattern: 'reachability over jumps' },
  { number: 45, title: 'Jump Game II', relation: 'similar_to', pattern: 'jumps counted from the start' },
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'a monotonic deque over a window' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Sliding maximum over a table',
  templateName: 'sliding-max-jump-dp',
  title: 'Jump game VI',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Fixed jump range', text: 'Use a fixed window of allowed jumps.' },
    { name: 'Counts of paths', text: 'Count the best paths rather than the score.' },
    { name: 'Other scores', text: 'Change the score rule for each step.' },
  ],
  patterns: [
    { name: 'Best earlier score', text: 'Each cell takes the best score in the last k cells plus its own value.' },
    { name: 'Deque keeps the best', text: 'A deque keeps the cells that can still be the best.' },
    { name: 'Drop old cells', text: 'Cells outside the window leave the deque.' },
  ],
};
