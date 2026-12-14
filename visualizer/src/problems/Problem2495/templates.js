// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts all subarrays, then subtracts the ones made only of odd values, which are the runs of odd numbers.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'counts subarrays by a parity condition' },
  { number: 713, title: 'Subarray Product Less Than K', relation: 'similar_to', pattern: 'counts subarrays with a running condition' },
  { number: 2302, title: 'Count Subarrays With Score Less Than K', relation: 'similar_to', pattern: 'counts subarrays by a total' },
];

export const template = {
  category: 'Counting subarrays',
  pattern: 'Total minus all-odd runs',
  templateName: 'total-minus-bad-runs',
  title: 'Count subarrays with an even product',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Odd product', text: 'Count the runs of odd values directly.' },
    { name: 'Other parity', text: 'Change the property of the runs.' },
    { name: 'Windows', text: 'Count with a window instead.' },
  ],
  patterns: [
    { name: 'Complement counting', text: 'Subarrays without an even value are the odd runs.' },
    { name: 'Run lengths', text: 'Each run of length m holds m times m plus one over two subarrays.' },
    { name: 'One pass', text: 'Runs are measured in one scan.' },
  ],
};
