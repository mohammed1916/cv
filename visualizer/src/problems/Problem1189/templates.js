// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 383, title: 'Ransom Note', relation: 'similar_to', pattern: 'min of count ratios' },
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'min of count ratios' },
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'min of count ratios' },
];

export const template = {
  category: 'Counting',
  pattern: 'Min of count ratios',
  templateName: 'min-count-ratio',
  title: 'Maximum Number of Balloons',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Target', text: 'Change the target word and its multiplicities.' },
    { name: 'Return', text: 'Return counts or a boolean.' },
  ],
  patterns: [
    { name: 'Divide counts', text: 'Integer divide available by needed.' },
    { name: 'Take the minimum', text: 'The tightest letter bounds the answer.' },
  ],
};
