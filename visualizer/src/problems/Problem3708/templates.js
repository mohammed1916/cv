// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Extend or restart',
  templateName: "longest-fibonacci-subarray",
  title: "Longest Fibonacci Subarray",
  similarProblems: [
    { number: 873, title: 'Length of Longest Fibonacci Subsequence', relation: 'similar_to', pattern: 'a sequence where each item is the sum of two before' },
    { number: 978, title: 'Longest Turbulent Subarray', relation: 'similar_to', pattern: 'extend the current run or restart' },
    { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'run length reset when a rule fails' },
  ],
  code: python,
  commonChanges: [
    { name: 'Minimum run length', text: 'Runs of any two values count, so the answer is at least two, or one for a single element.' },
    { name: 'Subsequence', text: 'If items need not be adjacent, track pairs of last values in a map.' },
  ],
  patterns: [
    { name: 'Compare with two earlier', text: 'Extend the run when nums[i] equals the sum of the previous two.' },
    { name: 'Edge case', text: 'Restart at length two, not one, because any adjacent pair starts a run.' },
  ],
};
