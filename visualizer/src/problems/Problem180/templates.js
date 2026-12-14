// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Sort by id and track the run',
  templateName: 'problem180-main',
  title: 'Consecutive Numbers',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Walk the rows in id order and extend a run while the next id matches the same num. Record the num when a run reaches three.' },
  ],
  patterns: [
    { name: 'Sort by id and track the run', text: 'Walk the rows in id order and extend a run while the next id matches the same num. Record the num when a run reaches three.' },
  ],
};
