// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Count then compare',
  templateName: 'problem2283-main',
  title: 'Check if Number Has Equal Digit Count and Digit Value',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'For each index, count the occurrences of that index digit in the string and compare with the digit at that index.' },
  ],
  patterns: [
    { name: 'Count then compare', text: 'For each index, count the occurrences of that index digit in the string and compare with the digit at that index.' },
  ],
};
