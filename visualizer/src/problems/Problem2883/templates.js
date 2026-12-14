// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Boolean mask filter',
  templateName: 'problem2883-main',
  title: 'Drop Missing Data',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Build a mask of present names and keep the rows where it is true.' },
  ],
  patterns: [
    { name: 'Boolean mask filter', text: 'Build a mask of present names and keep the rows where it is true.' },
  ],
};
