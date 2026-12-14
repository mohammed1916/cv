// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Prefix letter counts per query',
  templateName: 'problem2983-main',
  title: 'Palindrome Rearrangement Queries',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Use prefix counts for each letter to check whether the mismatched parts of each half can be matched.' },
  ],
  patterns: [
    { name: 'Prefix letter counts per query', text: 'Use prefix counts for each letter to check whether the mismatched parts of each half can be matched.' },
  ],
};
