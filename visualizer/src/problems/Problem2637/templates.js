import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
const SIMILAR = [
  { number: 2621, title: 'Sleep', relation: 'similar_to', pattern: 'promise resolved by a timer' },
  { number: 2715, title: 'Timeout Cancellation', relation: 'similar_to', pattern: 'timers that can be cancelled' },
];

export const template = {
  category: "JavaScript",
  pattern: "JavaScript approach",
  templateName: "promise-time-limit",
  title: "Promise Time Limit",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Cancel the task', text: 'Also cancel the underlying work when the limit wins.' },
    { name: 'Other timeout rule', text: 'A retry would resubmit the task after the limit passes.' },
  ],
  patterns: [
    { name: 'Race a timer', text: 'Start the task and the limit timer together.' },
    { name: 'First one wins', text: 'The result resolves if it comes first, otherwise the limit rejects.' },
  ],
};
