// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Check each start',
  templateName: 'problem3303-main',
  title: 'Find the Occurrence of First Almost Equal Substring',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each start position, compare the pattern and count mismatches, stopping after the second one.' },
  ],
  patterns: [
    { name: 'Check each start', text: 'For each start position, compare the pattern and count mismatches, stopping after the second one.' },
  ],
};
