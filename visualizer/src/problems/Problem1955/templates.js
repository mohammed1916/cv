// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps three counts for the zeros, zero-then-one, and zero-one-two prefixes, updating them per character.
import { python } from './algorithm';

const SIMILAR = [
  { number: 115, title: 'Distinct Subsequences', relation: 'similar_to', pattern: 'a running count of matches for each prefix of the pattern' },
  { number: 940, title: 'Distinct Subsequences II', relation: 'similar_to', pattern: 'counts subsequences by their last character' },
  { number: 392, title: 'Is Subsequence', relation: 'similar_to', pattern: 'matches a pattern in order inside a string' },
];

export const template = {
  category: 'Dynamic programming on subsequences',
  pattern: 'Running counts per pattern prefix',
  templateName: 'running-prefix-counts',
  title: 'Count special subsequences',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other pattern', text: 'Change the required letters; the prefix counts are the same idea.' },
    { name: 'Modulo', text: 'Take each count modulo the required prime.' },
    { name: 'Longer pattern', text: 'Add a count for each new prefix.' },
  ],
  patterns: [
    { name: 'Prefix counts', text: 'Each count is the number of subsequences that match a prefix of the pattern.' },
    { name: 'Extend on match', text: 'A matching letter adds the previous count to the next one.' },
    { name: 'One pass', text: 'The counts update once per character.' },
  ],
};
