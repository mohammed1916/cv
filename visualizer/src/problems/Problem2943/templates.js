// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Longest consecutive bar run',
  templateName: 'problem2943-main',
  title: 'Maximize Area of Square Hole in Grid',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Sort each set of bars and take the longest run of consecutive positions; the side is the smaller run plus one.' },
  ],
  patterns: [
    { name: 'Longest consecutive bar run', text: 'Sort each set of bars and take the longest run of consecutive positions; the side is the smaller run plus one.' },
  ],
};
