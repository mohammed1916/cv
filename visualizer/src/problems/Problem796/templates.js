// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a substring test on the string joined with itself, after a length check.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'searching for a pattern inside a longer text' },
  { number: 686, title: 'Repeated String Match', relation: 'similar_to', pattern: 'repetition of the text until a pattern fits' },
  { number: 459, title: 'Repeated Substring Pattern', relation: 'similar_to', pattern: 'a string that equals a shift of itself' },
];

export const template = {
  category: 'String',
  pattern: 'Shift test on a doubled string',
  templateName: 'rotation-doubled-string',
  title: 'Rotate string',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Brute force shifts', text: 'Try every shift and compare; simpler and fine for short strings.' },
    { name: 'Check lengths first', text: 'Return false at once when the lengths differ.' },
    { name: 'Find the offset', text: 'Return the shift that matches instead of a yes or no.' },
  ],
  patterns: [
    { name: 'Rotations sit in the double', text: 'Every rotation of the string appears as a substring of the string joined with itself.' },
    { name: 'Same length required', text: 'The lengths must match first, or a substring could be a longer shift.' },
    { name: 'One search', text: 'A single search is enough once the text is doubled.' },
  ],
};
