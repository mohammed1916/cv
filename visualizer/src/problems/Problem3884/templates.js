// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Two Pointers',
  pattern: 'Compare each index with its mirror',
  templateName: 'mirror-index-scan',
  title: 'First Index Matching Its Mirror',
  similarProblems: [
    { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'compare a position with its mirror from the other end' },
    { number: 344, title: 'Reverse String', relation: 'similar_to', pattern: 'pair index i with n - 1 - i' },
    { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'mirror comparison around a centre' },
  ],
  code: python,
  commonChanges: [
    { name: 'Stop rule', text: 'Return the first match, or keep scanning and collect every match instead.' },
    { name: 'Half scan', text: 'Because pairs repeat after the middle, stopping at the midpoint halves the work.' },
    { name: 'No match', text: 'Return -1 when the loop ends with no equal pair.' },
  ],
  patterns: [
    { name: 'Mirror index', text: 'The partner of position i in a string of length n is n - 1 - i.' },
    { name: 'Single pass', text: 'One left-to-right scan checks every index once.' },
    { name: 'Middle character', text: 'In an odd-length string the centre pairs with itself, so it always matches.' },
  ],
};
