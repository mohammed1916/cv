// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries each cut point in each string in both orientations, and keeps the largest result.
import { python } from './algorithm';

const SIMILAR = [
  { number: 151, title: 'Reverse Words in a String', relation: 'similar_to', pattern: 'splits a string into parts and rebuilds it in a new order' },
  { number: 186, title: 'Reverse Words in a String II', relation: 'variation_of', pattern: 'the same reversal of parts, done in place' },
  { number: 58, title: 'Length of Last Word', relation: 'similar_to', pattern: 'scans a string from one end and stops at the first boundary' },
];

export const template = {
  category: 'Strings',
  pattern: 'Try each cut in both orientations',
  templateName: 'cut-loop-both-orientations',
  title: 'Split concatenated strings',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Lexicographically smallest', text: 'Take the minimum instead of the maximum when comparing candidates.' },
    { name: 'Fixed starting string', text: 'Restrict the first string to one orientation when the problem fixes it.' },
    { name: 'Circular order', text: 'Keep the loop as it is; the cut loop already covers every rotation.' },
  ],
  patterns: [
    { name: 'Best orientation per string', text: 'Each string that is not cut can be placed in whichever orientation is larger.' },
    { name: 'Cut positions', text: 'Only the string that is cut needs every position tried.' },
    { name: 'Compare full candidates', text: 'Each candidate is compared as a whole string, so the answer is the best of all candidates.' },
  ],
};
