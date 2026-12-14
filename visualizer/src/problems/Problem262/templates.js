// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'SQL',
  pattern: 'Exclude banned parties, then group by day',
  templateName: 'problem262-main',
  title: 'Trips and Users',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Build the ban set, skip any trip touching it, then count total and cancelled trips per day and round the ratio.' },
  ],
  patterns: [
    { name: 'Exclude banned parties, then group by day', text: 'Build the ban set, skip any trip touching it, then count total and cancelled trips per day and round the ratio.' },
  ],
};
