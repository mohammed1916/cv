// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Map of difference counts',
  templateName: 'problem2143-main',
  title: 'Choose Numbers From Two Arrays in Range',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Process one element at a time, keeping how many ways produce each running difference, and add up the counts in range at the end.' },
  ],
  patterns: [
    { name: 'Map of difference counts', text: 'Process one element at a time, keeping how many ways produce each running difference, and add up the counts in range at the end.' },
  ],
};
