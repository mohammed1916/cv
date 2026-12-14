// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Data Structure',
  pattern: 'Timestamp queue with eviction',
  templateName: 'problem362-main',
  title: 'Design Hit Counter',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep hits in arrival order. Before counting, pop expired hits from the front, because the queue is sorted by time.' },
  ],
  patterns: [
    { name: 'Timestamp queue with eviction', text: 'Keep hits in arrival order. Before counting, pop expired hits from the front, because the queue is sorted by time.' },
  ],
};
