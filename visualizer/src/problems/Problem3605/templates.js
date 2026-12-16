import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 2447, title: 'Number of Subarrays With GCD Equal to K', relation: 'similar_to', pattern: 'gcd over windows' },
    { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'binary search on the answer' },
  ],
  code: python,
  commonChanges: [
    { name: 'No changes', text: 'With no replacements allowed, find the longest stable subarray.' },
    { name: 'Different threshold', text: 'Change the gcd threshold.' },
    { name: 'Larger input', text: 'A sparse table speeds up gcd queries.' },
  ],
  patterns: [
    { name: 'Binary search', text: 'Guess the longest allowed stable length.' },
    { name: 'Greedy cover', text: 'Count the edits needed to cover all longer stable subarrays.' },
  ],
};
