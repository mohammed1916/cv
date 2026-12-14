// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Problem',
  pattern: 'DP over prefixes',
  templateName: 'problem1043-main',
  title: 'Problem1043',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each prefix, try every length of the last piece up to k and add that piece' },
  ],
  patterns: [
    { name: 'DP over prefixes', text: 'For each prefix, try every length of the last piece up to k and add that piece' },
  ],
};
