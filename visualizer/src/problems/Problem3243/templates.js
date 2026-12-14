// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Breadth-first search per query',
  templateName: 'problem3243-main',
  title: 'Shortest Distance After Road Addition Queries I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Each query runs a breadth-first search over all roads added so far.' },
  ],
  patterns: [
    { name: 'Breadth-first search per query', text: 'Each query runs a breadth-first search over all roads added so far.' },
  ],
};
