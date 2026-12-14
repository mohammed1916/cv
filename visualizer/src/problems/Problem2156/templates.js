// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a rolling hash over windows, scanned from the end so each window updates in constant time.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'a window search over the text' },
  { number: 187, title: 'Repeated DNA Sequences', relation: 'similar_to', pattern: 'a sliding window over the text' },
  { number: 1044, title: 'Longest Duplicate Substring', relation: 'similar_to', pattern: 'rolling hashes over substring lengths' },
];

export const template = {
  category: 'String',
  pattern: 'Rolling hash over windows',
  templateName: 'rolling-hash-window',
  title: 'Find substring with given hash value',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other modulus', text: 'Change the modulus and the hash base.' },
    { name: 'Search from the end', text: 'Scan from the right end of the text.' },
    { name: 'Compare directly', text: 'Check the actual characters after a hash match.' },
  ],
  patterns: [
    { name: 'Hash from the end', text: 'The hash of each window is built from the last window with a power of the base.' },
    { name: 'Slide one character', text: 'Removing the leaving character and adding the entering one updates the hash.' },
    { name: 'Check the first match', text: 'The first window with the wanted hash is the answer.' },
  ],
};
