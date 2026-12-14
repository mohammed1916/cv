// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is binary search on length with a rolling hash: for a guessed length, look for two equal windows and check each hash hit against the text.
import { python } from './algorithm';

const SIMILAR = [
  { number: 187, title: 'Repeated DNA Sequences', relation: 'similar_to', pattern: 'a set of fixed-length windows finds the repeats' },
  { number: 718, title: 'Maximum Length of Repeated Subarray', relation: 'similar_to', pattern: 'match windows between two sequences' },
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'a rolling hash can locate a pattern' },
];

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search with rolling hash',
  templateName: 'binary-search-rolling-hash',
  title: 'Longest duplicate substring',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Suffix array', text: 'Sort suffixes and compare neighbours; it avoids hash collisions but is more code.' },
    { name: 'Set of windows', text: 'For a fixed length, store each window in a set and stop at the first repeat.' },
    { name: 'Double hash', text: 'Use two moduli to make a false match much less likely.' },
  ],
  patterns: [
    { name: 'Monotone length', text: 'If a duplicate of length k exists, one of length k minus one exists too, so the search can halve the range.' },
    { name: 'Verify hash hits', text: 'A matching hash only suggests a repeat, so the two windows are compared character by character.' },
    { name: 'Roll the window', text: 'Remove the leftmost character and add the next one in constant time.' },
  ],
};
