// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Track each corner direction',
  templateName: 'problem3443-main',
  title: 'Maximum Manhattan Distance After K Changes',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each of the four diagonal directions, spend changes greedily and track the best distance.' },
  ],
  patterns: [
    { name: 'Track each corner direction', text: 'For each of the four diagonal directions, spend changes greedily and track the best distance.' },
  ],
};
