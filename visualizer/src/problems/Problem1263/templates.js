// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: '0-1 breadth-first search',
  templateName: 'problem1263-main',
  title: 'Minimum Moves to Move a Box to Their Target Location',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Walking costs nothing and pushing costs one, so use a deque to keep the fewest pushes first.' },
  ],
  patterns: [
    { name: '0-1 breadth-first search', text: 'Walking costs nothing and pushing costs one, so use a deque to keep the fewest pushes first.' },
  ],
};
