// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'DP over days',
  templateName: 'problem983-main',
  title: 'Problem983',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'The cost up to a travel day is the cheapest of the three pass types that end on that day, using earlier best costs.' },
  ],
  patterns: [
    { name: 'DP over days', text: 'The cost up to a travel day is the cheapest of the three pass types that end on that day, using earlier best costs.' },
  ],
};
