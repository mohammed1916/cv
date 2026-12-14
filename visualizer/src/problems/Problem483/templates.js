// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Digit count, then binary search',
  templateName: 'problem483-main',
  title: 'Smallest Good Base',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Try the largest digit count first, because more digits force a smaller base. For each count, binary search the base whose all-ones sum equals n. Fall back to n - 1 when no longer form fits.' },
  ],
  patterns: [
    { name: 'Digit count, then binary search', text: 'Try the largest digit count first, because more digits force a smaller base. For each count, binary search the base whose all-ones sum equals n. Fall back to n - 1 when no longer form fits.' },
  ],
};
