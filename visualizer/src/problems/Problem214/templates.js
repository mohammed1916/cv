// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix table over the text, a separator, and its reverse; the last table value gives the longest palindromic prefix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'a prefix-matching table over a combined string' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindrome structure around the start of the text' },
  { number: 336, title: 'Palindrome Pairs', relation: 'similar_to', pattern: 'matching a reversed prefix or suffix to decide a palindrome' },
];

export const template = {
  category: 'String',
  pattern: 'Prefix function on reversed text',
  templateName: 'prefix-function-reverse',
  title: 'Shortest palindrome',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Shortest suffix', text: 'Compute the longest palindromic prefix instead, which tells how much of the reversed text to prepend.' },
    { name: 'Count only', text: 'Return the length of the prepended text rather than the palindrome itself.' },
    { name: 'Other alphabets', text: 'The prefix table works for any characters; only the comparison changes.' },
  ],
  patterns: [
    { name: 'Combine with a separator', text: 'A separator between the text and its reverse stops a match from running past the middle.' },
    { name: 'Table of matches', text: 'Each entry records the longest prefix that also ends at the current position, so one pass finds the longest palindromic prefix.' },
    { name: 'Prepend the rest', text: 'The answer is the reversed suffix that lies after the palindromic prefix.' },
  ],
};
