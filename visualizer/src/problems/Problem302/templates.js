// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Binary Search',
  pattern: 'Four binary searches from the known pixel',
  templateName: 'problem302-main',
  title: 'Smallest Rectangle Enclosing Black Pixels',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Connectivity makes the black columns and rows contiguous, so each edge is the boundary of a monotone predicate.' },
  ],
  patterns: [
    { name: 'Four binary searches from the known pixel', text: 'Connectivity makes the black columns and rows contiguous, so each edge is the boundary of a monotone predicate.' },
  ],
};
