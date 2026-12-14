// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Adjacent pair set',
  templateName: 'problem3083-main',
  title: 'Existence of a Substring in a String and Its Reverse',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Store every adjacent pair and check whether any reversed pair is already stored.' },
  ],
  patterns: [
    { name: 'Adjacent pair set', text: 'Store every adjacent pair and check whether any reversed pair is already stored.' },
  ],
};
