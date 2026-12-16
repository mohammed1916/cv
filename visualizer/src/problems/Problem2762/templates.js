// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Two pointers with monotonic deques',
  templateName: 'approach-two-pointers-with-monotonic-deques',
  title: 'Continuous Subarrays',
  similarProblems: [
    { number: 1438, title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit', relation: 'similar_to', pattern: 'window kept valid with a max deque and a min deque' },
    { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'monotonic deque holding the window maximum' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Spread limit', text: 'Change the allowed gap between the window maximum and minimum to change when the left edge moves.' },
    { name: 'Longest instead of count', text: 'Keep the largest window length instead of adding every valid start.' },
  ],
  patterns: [
    { name: 'Two monotonic deques', text: 'One deque keeps the window maximum and one the minimum, each in constant amortised time.' },
    { name: 'Count all starts', text: 'Once the window [left, right] is valid, every start from left to right gives a valid subarray, so add the window length.' },
    { name: 'Evict by index', text: 'Pop from the front of a deque when its index falls behind the left edge.' },
  ],
};
