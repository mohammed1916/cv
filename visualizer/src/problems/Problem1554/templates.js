// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template turns each word into wildcard keys, one per position, so words that differ in one place share a key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'a canonical key per word, so words that match a rule land in the same bucket' },
  { number: 187, title: 'Repeated DNA Sequences', relation: 'similar_to', pattern: 'every fixed-length piece goes into a set, and a repeat is found the second time it appears' },
  { number: 336, title: 'Palindrome Pairs', relation: 'similar_to', pattern: 'a hash lookup of a derived key finds the partner word in one step' },
];

export const template = {
  category: 'Hashing',
  pattern: 'Wildcard keys in a hash set',
  templateName: 'wildcard-key-set',
  title: 'Find two words one letter apart',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Two changes allowed', text: 'Store keys with two wildcards, or with a deletion pattern, and check the same way.' },
    { name: 'Return value', text: 'Return the pair of words, by storing the word with each key instead of a flag.' },
    { name: 'Alphabet size', text: 'The keys depend only on the positions and the letters, so a larger alphabet changes nothing in the method.' },
  ],
  patterns: [
    { name: 'Same key, one difference', text: 'Two words share a wildcard key exactly when they match everywhere except one position.' },
    { name: 'One lookup per position', text: 'Each word costs one insert or lookup per position, so the whole check is linear in the input size.' },
    { name: 'Repeated words are the same', text: 'Identical words share all their keys, so a set of distinct words is assumed by the rule.' },
  ],
};
