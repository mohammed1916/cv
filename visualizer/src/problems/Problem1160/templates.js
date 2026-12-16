// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 383, title: 'Ransom Note', relation: 'similar_to', pattern: 'letter-count comparison' },
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'letter-count comparison' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'letter-count comparison' },
];

export const template = {
  category: 'Counting',
  pattern: 'Letter-count comparison',
  templateName: 'letter-count-fit',
  title: 'Find Words That Can Be Formed by Characters',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Alphabet', text: 'Use a 26-slot array when only lowercase letters appear, otherwise a dictionary.' },
    { name: 'Aggregate', text: 'Return the sum, count or list of the words that fit.' },
  ],
  patterns: [
    { name: 'Count then compare', text: 'Build counts once, compare per word.' },
    { name: 'Early exit', text: 'Stop checking a word on the first shortage.' },
  ],
};
