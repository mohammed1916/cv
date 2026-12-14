// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a one-pass dynamic table with two states for the sign at the end of the subarray.
import { python } from './algorithm';

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a running best ending at each position' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'two running states that track the best and worst' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'a running best with a second pass' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Two running states for alternating signs',
  templateName: 'alternating-two-states',
  title: 'Maximum alternating subarray sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other pattern', text: 'Change the sign pattern of the subarray.' },
    { name: 'Print the subarray', text: 'Track the start index with each state.' },
    { name: 'Count of subarrays', text: 'Count the subarrays that reach the best sum.' },
  ],
  patterns: [
    { name: 'Extend or restart', text: 'Each position either extends the running subarray with the sign flipped or starts a new one.' },
    { name: 'Two states', text: 'One state ends with a plus sign and one with a minus sign.' },
    { name: 'Best over all ends', text: 'The answer is the largest state seen at any position.' },
  ],
};
