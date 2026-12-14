// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Pair sorted jobs with sorted workers',
  templateName: 'problem2323-main',
  title: 'Find Minimum Time to Finish All Jobs II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort both lists and pair the largest job with the smallest worker, then take the largest total.' },
  ],
  patterns: [
    { name: 'Pair sorted jobs with sorted workers', text: 'Sort both lists and pair the largest job with the smallest worker, then take the largest total.' },
  ],
};
