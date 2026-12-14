// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the furthest position lit so far, and counts a step when the lit prefix is exactly the bulbs turned on.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1526, title: 'Minimum Number of Increments on Subarrays to Form a Target Array', relation: 'similar_to', pattern: 'a running maximum that decides when a new action is needed' },
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'tracks a running total as events happen in order' },
  { number: 1109, title: 'Corporate Flight Bookings', relation: 'similar_to', pattern: 'a running total over positions' },
];

export const template = {
  category: 'Prefix tracking',
  pattern: 'Running maximum of positions',
  templateName: 'running-max-prefix-check',
  title: 'Number of times binary string is prefix-aligned',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different test', text: 'Check a different property of the prefix, keeping the running maximum.' },
    { name: 'Count of ones', text: 'Compare the count of ones with the step number instead of the maximum.' },
    { name: 'Return the steps', text: 'List the steps where the test holds, not only the count.' },
  ],
  patterns: [
    { name: 'Prefix is aligned when the max matches', text: 'The lit bulbs form a prefix exactly when the furthest lit position equals the step count.' },
    { name: 'Running maximum', text: 'One number carries the whole state of the prefix.' },
    { name: 'One pass', text: 'Each step updates the maximum once.' },
  ],
};
