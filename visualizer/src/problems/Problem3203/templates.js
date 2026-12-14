// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Combine the two diameters',
  templateName: 'problem3203-main',
  title: 'Find Minimum Diameter After Merging Two Trees',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'The new diameter is the larger original diameter or the path through the new edge, which is half of each diameter plus one.' },
  ],
  patterns: [
    { name: 'Combine the two diameters', text: 'The new diameter is the larger original diameter or the path through the new edge, which is half of each diameter plus one.' },
  ],
};
