// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Hash totals then sort',
  templateName: 'problem2363-main',
  title: 'Merge Similar Items',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Add the values for each weight into a map, then sort the keys.' },
  ],
  patterns: [
    { name: 'Hash totals then sort', text: 'Add the values for each weight into a map, then sort the keys.' },
  ],
};
