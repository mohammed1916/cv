// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Shrinking boundaries',
  templateName: 'problem59-main',
  title: 'Spiral Matrix II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep top, bottom, left and right. Fill one side at a time, then move that boundary inward. Stop when the rectangle is empty.' },
  ],
  patterns: [
    { name: 'Shrinking boundaries', text: 'Keep top, bottom, left and right. Fill one side at a time, then move that boundary inward. Stop when the rectangle is empty.' },
  ],
};
