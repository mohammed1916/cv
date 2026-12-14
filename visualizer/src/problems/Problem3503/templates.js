// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Two-pointer check',
  templateName: 'problem3503-main',
  title: 'Longest Palindrome After Substring Concatenation I',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Test each candidate palindrome with two pointers over the joined pieces, without building the string.' },
  ],
  patterns: [
    { name: 'Two-pointer check', text: 'Test each candidate palindrome with two pointers over the joined pieces, without building the string.' },
  ],
};
