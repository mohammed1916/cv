// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Promise',
  pattern: 'Promise.all then sum',
  templateName: 'problem2723-main',
  title: 'Add Two Promises',
  similarProblems: [
    { number: 2721, title: 'Execute Asynchronous Functions in Parallel', relation: 'similar_to', pattern: 'wait for several promises and combine their results' },
    { number: 2621, title: 'Sleep', relation: 'similar_to', pattern: 'build an async function around a promise' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Wait for both promises together and add their results.' },
    { name: 'Many promises', text: 'Take a list and reduce the resolved array with a sum instead of adding exactly two.' },
  ],
  patterns: [
    { name: 'Promise.all then sum', text: 'Wait for both promises together and add their results.' },
    { name: 'Both must resolve', text: 'If either promise rejects, the combined promise rejects, so no sum is produced.' },
  ],
};
