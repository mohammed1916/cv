import { meta } from './meta';
import { python } from './algorithm';

// Template stub for the guided pipeline: this folder's own Python solution. No similar problems are authored yet,
// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 978, title: 'Longest Turbulent Subarray', relation: 'similar_to', pattern: 'longest run where consecutive differences alternate' },
    { number: 376, title: 'Wiggle Subsequence', relation: 'similar_to', pattern: 'differences that must alternate in sign' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other step size', text: 'Change the fixed difference of 1 to another value in both the rise and the fall test.' },
    { name: 'Count all runs', text: 'Count every alternating run instead of the longest by adding each run length as it ends.' },
  ],
  patterns: [
    { name: 'Start with a rise', text: 'A valid run must begin with an upward step, so only those positions can start one.' },
    { name: 'Extend while it alternates', text: 'Compare each next step with the expected direction, which flips every position.' },
    { name: 'Run of length one', text: 'If no valid pair exists, the answer is the sentinel value for none.' },
  ],
};
