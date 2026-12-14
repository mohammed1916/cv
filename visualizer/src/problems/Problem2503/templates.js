// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Min heap expansion',
  templateName: 'problem2503-main',
  title: 'Maximum Number of Points From Grid Queries',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Process queries in increasing order and grow the reachable region with a min heap of cell values.' },
  ],
  patterns: [
    { name: 'Min heap expansion', text: 'Process queries in increasing order and grow the reachable region with a min heap of cell values.' },
  ],
};
