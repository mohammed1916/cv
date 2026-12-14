// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a check of every start and half length, storing each equal pair of halves once.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1044, title: 'Longest Duplicate Substring', relation: 'similar_to', pattern: 'substring equality checked with rolling hashes' },
  { number: 187, title: 'Repeated DNA Sequences', relation: 'similar_to', pattern: 'a set of windows that repeat' },
  { number: 459, title: 'Repeated Substring Pattern', relation: 'similar_to', pattern: 'a string built from a repeated block' },
];

export const template = {
  category: 'String',
  pattern: 'Hash of repeated halves',
  templateName: 'repeat-echo-hash',
  title: 'Distinct echo substrings',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Fixed length', text: 'Check only echoes of one length when the question limits it.' },
    { name: 'Count of pairs', text: 'Count the repeated pairs rather than distinct echoes.' },
    { name: 'Set of results', text: 'Store each echo in a set so repeats count once.' },
  ],
  patterns: [
    { name: 'Split into two equal halves', text: 'An echo is a block followed by the same block.' },
    { name: 'Compare with a set', text: 'Each distinct block is stored once.' },
    { name: 'Start and length', text: 'Every start and half length pair is tested.' },
  ],
};
