// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Design',
  pattern: 'Scan the active map',
  templateName: 'problem3885-main',
  title: 'Design Event Manager',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Each poll scans every active event for the highest priority, breaking ties by the smaller id.' },
  ],
  patterns: [
    { name: 'Scan the active map', text: 'Each poll scans every active event for the highest priority, breaking ties by the smaller id.' },
  ],
};
