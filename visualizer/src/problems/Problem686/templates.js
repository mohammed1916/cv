// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Repeat then search.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'searches a string for a substring' },
  { number: 459, title: 'Repeated Substring Pattern', relation: 'similar_to', pattern: 'tests a repeated string pattern' },
  { number: 214, title: 'Shortest Palindrome', relation: 'similar_to', pattern: 'uses string matching on a built string' },
];

export const template = {
  category: 'String',
  pattern: 'Repeat then search',
  templateName: 'repeat-then-search',
  title: 'Repeated String Match',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Use KMP', text: 'Use a prefix table for a linear time search.' },
    { name: 'Cyclic shift', text: 'Use the doubled string to test rotations.' },
  ],
  patterns: [
    { name: 'Length bound', text: 'The needed copies are at most ceil(|b| / |a|) + 1.' },
    { name: 'Search each size', text: 'Check each candidate repeat count with a substring test.' },
  ],
};
