// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'DP over reachable totals',
  templateName: 'problem3543-main',
  title: 'Maximum Weighted K-Edge Path',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Track reachable total weights for each node and step count.' },
  ],
  patterns: [
    { name: 'DP over reachable totals', text: 'Track reachable total weights for each node and step count.' },
  ],
};
