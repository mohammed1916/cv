// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'pairwise merge on shared word' },
  { number: 1002, title: 'Find Common Characters', relation: 'similar_to', pattern: 'pairwise merge on shared word' },
  { number: 17, title: 'Letter Combinations of a Phone Number', relation: 'similar_to', pattern: 'pairwise merge on shared word' },
];

export const template = {
  category: 'String',
  pattern: 'Pairwise merge on shared word',
  templateName: 'pairwise-merge',
  title: 'Before and After Puzzle',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Match', text: 'Merge on the last word, first word, or both.' },
    { name: 'Output', text: 'Sort or keep input order.' },
  ],
  patterns: [
    { name: 'Index first and last words', text: 'Hash lookup avoids quadratic scans.' },
    { name: 'Set for uniqueness', text: 'Store merged phrases in a set.' },
  ],
};
