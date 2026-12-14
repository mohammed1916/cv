// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Three-way join',
  templateName: 'problem1623-main',
  title: 'All Valid Triplets That Can Represent a Country',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Join the three school tables and keep rows where all three values are present.' },
  ],
  patterns: [
    { name: 'Three-way join', text: 'Join the three school tables and keep rows where all three values are present.' },
  ],
};
