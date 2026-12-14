// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Greedy with digit counts',
  templateName: 'problem1363-main',
  title: 'Largest Multiple of Three',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Remove the smallest digits needed to make the digit sum divisible by three, then sort the rest.' },
  ],
  patterns: [
    { name: 'Greedy with digit counts', text: 'Remove the smallest digits needed to make the digit sum divisible by three, then sort the rest.' },
  ],
};
