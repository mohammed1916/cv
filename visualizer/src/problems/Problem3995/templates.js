// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Prefix DP over positions',
  templateName: 'problem3995-main',
  title: 'Minimum Cost to Convert String III',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Track the cheapest way to reach each position, trying each rule window that ends there.' },
  ],
  patterns: [
    { name: 'Prefix DP over positions', text: 'Track the cheapest way to reach each position, trying each rule window that ends there.' },
  ],
};
