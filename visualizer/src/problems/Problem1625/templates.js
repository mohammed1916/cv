// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Breadth-first search over strings.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Breadth-first search over strings',
  templateName: 'lexicographically-smallest-string-after-applying-operations',
  title: 'Lexicographically Smallest String After Applying Operations',
  similarProblems: [
    { number: 752, title: 'Open the Lock', relation: 'similar_to', pattern: 'breadth-first search over string states' },
    { number: 773, title: 'Sliding Puzzle', relation: 'similar_to', pattern: 'search over board states with a visited set' },
    { number: 796, title: 'Rotate String', relation: 'general_pattern', pattern: 'rotation of a string' },
  ],
  code: python,
  commonChanges: [
    { name: 'Add digits', text: 'Change the amount added to the odd positions.' },
    { name: 'Rotation size', text: 'Replace the rotation step with another size.' },
    { name: 'Bounded depth', text: 'Stop the search after a fixed number of moves if the rules limit them.' },
  ],
  patterns: [
    { name: 'State is a string', text: 'Each state is one string; each move produces a neighbouring string.' },
    { name: 'Visited set', text: 'Skip strings already seen so the search ends.' },
    { name: 'Track the minimum', text: 'Compare each new string with the best found and keep the smallest.' },
  ],
};
