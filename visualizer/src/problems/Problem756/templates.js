// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a layer-by-layer backtrack: each row is built from the row below by choosing allowed tops.
import { python } from './algorithm';

const SIMILAR = [
  { number: 79, title: 'Word Search', relation: 'similar_to', pattern: 'a depth-first search that tries a choice and undoes it' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'recursive choices with a rule that prunes branches' },
  { number: 39, title: 'Combination Sum', relation: 'similar_to', pattern: 'choices that build a result level by level' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Search over allowed triples',
  templateName: 'triple-backtrack',
  title: 'Pyramid transition matrix',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Memoise rows', text: 'Cache whether a row can be built, so repeated rows are not searched again.' },
    { name: 'Bitmask of allowed', text: 'Map each pair to a bit mask of allowed tops for a faster lookup.' },
    { name: 'Other sizes', text: 'Change the base row length; the layer recursion stays the same.' },
  ],
  patterns: [
    { name: 'One layer at a time', text: 'Each layer is built from the one below, using allowed triples for each adjacent pair.' },
    { name: 'Try every top', text: 'For each pair the candidate tops are tried in turn.' },
    { name: 'Stop at one element', text: 'A row of one block is a valid pyramid.' },
  ],
};
