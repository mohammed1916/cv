// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Repeat crush and fall',
  templateName: 'problem723-main',
  title: 'Candy Crush',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Mark runs of three or more equal candies, drop the rest, and repeat until nothing is marked.' },
  ],
  patterns: [
    { name: 'Repeat crush and fall', text: 'Mark runs of three or more equal candies, drop the rest, and repeat until nothing is marked.' },
  ],
};
