// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Interval DP',
  templateName: 'problem1563-main',
  title: 'Stone Game V',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each segment, try each split and keep the best score for the part Alice keeps.' },
  ],
  patterns: [
    { name: 'Interval DP', text: 'For each segment, try each split and keep the best score for the part Alice keeps.' },
  ],
};
