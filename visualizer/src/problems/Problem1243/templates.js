// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Round-by-round simulation',
  templateName: 'problem1243-main',
  title: 'Array Transformation',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Compute each round from the previous round, updating all interior values at once.' },
  ],
  patterns: [
    { name: 'Round-by-round simulation', text: 'Compute each round from the previous round, updating all interior values at once.' },
  ],
};
