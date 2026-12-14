// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Sort by efficiency with min-heap',
  templateName: 'problem1383-main',
  title: 'Maximum Performance of a Team',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Walk engineers from highest efficiency and keep the k fastest with a min-heap.' },
  ],
  patterns: [
    { name: 'Sort by efficiency with min-heap', text: 'Walk engineers from highest efficiency and keep the k fastest with a min-heap.' },
  ],
};
