// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 205, title: 'Isomorphic Strings', relation: 'similar_to', pattern: 'letter mapping with a spare letter' },
  { number: 290, title: 'Word Pattern', relation: 'similar_to', pattern: 'letter mapping with a spare letter' },
  { number: 1061, title: 'Lexicographically Smallest Equivalent String', relation: 'similar_to', pattern: 'letter mapping with a spare letter' },
];

export const template = {
  category: 'Hash Table',
  pattern: 'Letter mapping with a spare letter',
  templateName: 'mapping-with-spare',
  title: 'String Transforms Into Another String',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Mapping type', text: 'One-to-one mapping versus a function that may merge letters.' },
    { name: 'Spare letter', text: 'Check that fewer than 26 distinct target letters exist when cycles occur.' },
  ],
  patterns: [
    { name: 'Function check', text: 'A source letter must always map to one target.' },
    { name: 'Counting distinct targets', text: 'The number of unique letters in the target limits what is possible.' },
  ],
};
