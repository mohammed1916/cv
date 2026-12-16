// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Grow from each start',
  templateName: 'approach-grow-from-each-start',
  title: 'Number of Centered Subarrays',
  similarProblems: [
    { number: 713, title: 'Subarray Product Less Than K', relation: 'similar_to', pattern: 'extend a subarray from every start while a rule holds' },
    { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'track the running sum of subarrays' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Faster counting', text: 'Use prefix sums and a map of earlier prefixes to avoid growing every subarray.' },
    { name: 'Product instead', text: 'Replace the running sum with a running product and handle zeros.' },
  ],
  patterns: [
    { name: 'Running sum', text: 'Keep a running sum from each start and compare it with the elements seen so far.' },
    { name: 'Edge case', text: 'A single element is a subarray whose sum equals itself.' },
  ],
};
