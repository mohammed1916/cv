// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Coin dynamic programming',
  templateName: 'problem3183-main',
  title: 'The Number of Ways to Make the Sum',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Add each unlimited coin type to a table of ways, then add the three cases for the 4 coins.' },
  ],
  patterns: [
    { name: 'Coin dynamic programming', text: 'Add each unlimited coin type to a table of ways, then add the three cases for the 4 coins.' },
  ],
};
