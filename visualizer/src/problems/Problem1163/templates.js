// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Candidate elimination',
  templateName: 'problem1163-main',
  title: 'Last Substring in Lexicographical Order',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Keep two pointers for the best start and the current challenger, dropping starts that a later start beats.' },
  ],
  patterns: [
    { name: 'Candidate elimination', text: 'Keep two pointers for the best start and the current challenger, dropping starts that a later start beats.' },
  ],
};
