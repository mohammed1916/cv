// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Stack',
  pattern: 'Monotonic stack over two passes',
  templateName: 'problem503-main',
  title: 'Next Greater Element II',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Walk the array twice so the wrap-around is covered. Keep indices whose answer is unknown on a stack of decreasing values; a larger value resolves every smaller top it meets.' },
  ],
  patterns: [
    { name: 'Monotonic stack over two passes', text: 'Walk the array twice so the wrap-around is covered. Keep indices whose answer is unknown on a stack of decreasing values; a larger value resolves every smaller top it meets.' },
  ],
};
