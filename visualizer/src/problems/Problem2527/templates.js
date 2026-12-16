// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

const SIMILAR = [
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR cancels equal values' },
  { number: 1486, title: 'XOR Operation in an Array', relation: 'similar_to', pattern: 'fold a list with XOR' },
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'prefix XOR gives range answers' },
];

export const template = {
  category: "Array",
  pattern: "Closed form",
  templateName: "find-xor-beauty-of-array",
  title: "Find Xor-Beauty of Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Pairs only', text: 'If only pairs mattered, the cancellation changes and a different formula applies.' },
    { name: 'Other operator', text: 'AND or OR in place of XOR would break the cancelling argument.' },
  ],
  patterns: [
    { name: 'Cancelling pairs', text: 'Every triple counted other than the matching ones cancels in XOR.' },
    { name: 'One pass', text: 'The answer is the XOR of all elements.' },
  ],
};
