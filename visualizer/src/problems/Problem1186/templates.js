// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'two-state kadane' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'two-state kadane' },
  { number: 1746, title: 'Maximum Subarray Sum After One Operation', relation: 'similar_to', pattern: 'two-state kadane' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two-state Kadane',
  templateName: 'kadane-with-delete',
  title: 'Maximum Subarray Sum with One Deletion',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Operations', text: 'Change the allowed operation count.' },
    { name: 'State', text: 'Add a state per extra deletion.' },
  ],
  patterns: [
    { name: 'Two running values', text: 'Keep no-delete and one-delete sums.' },
    { name: 'Take max with current', text: 'Restart when the previous sum hurts.' },
  ],
};
