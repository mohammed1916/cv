// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Prefix ways with weighted transitions.
import { python } from './algorithm';

const SIMILAR = [
  { number: 91, title: 'Decode Ways', relation: 'variation_of', pattern: 'the same prefix count without wildcards' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'a count built from one and two step choices' },
];

export const template = {
  category: 'DP',
  pattern: 'Prefix ways with weighted transitions',
  templateName: 'decode-ways-weighted',
  title: 'Decode Ways II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'No wildcard', text: 'Without wildcards each reading count is zero or one.' },
    { name: 'Rolling values', text: 'Keep only the last two counts.' },
  ],
  patterns: [
    { name: 'One or two characters', text: 'The last one or two characters are the last decoded letter.' },
    { name: 'Weighted counts', text: 'Multiply by the number of readings when a wildcard is present.' },
  ],
};
