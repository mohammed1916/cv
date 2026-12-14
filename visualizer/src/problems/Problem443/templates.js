// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Two pointers in place',
  templateName: 'problem443-main',
  title: 'String Compression',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Read scans a run while write places the character and then its digits behind it; write never overtakes read.' },
  ],
  patterns: [
    { name: 'Two pointers in place', text: 'Read scans a run while write places the character and then its digits behind it; write never overtakes read.' },
  ],
};
