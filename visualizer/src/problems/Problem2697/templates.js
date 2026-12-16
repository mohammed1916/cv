import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Two Pointers",
  pattern: "Two Pointers approach",
  templateName: "lexicographically-smallest-palindrome",
  title: "Lexicographically Smallest Palindrome",
  similarProblems: [
    { number: 1328, title: 'Break a Palindrome', relation: 'similar_to', pattern: 'change one mirrored position to get the smallest result' },
    { number: 680, title: 'Valid Palindrome II', relation: 'similar_to', pattern: 'two pointers comparing mirrored characters' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest instead of smallest', text: 'Use max of the two letters to build the largest palindrome with the same number of changes.' },
    { name: 'Count only', text: 'Return the number of mismatched pairs when the string itself is not needed.' },
  ],
  patterns: [
    { name: 'Mirrored pairs', text: 'Compare position i with position n - 1 - i and only walk the first half.' },
    { name: 'Smaller letter wins', text: 'Setting both ends to the smaller letter costs one change and gives the smallest result.' },
    { name: 'Odd middle', text: 'The middle character of an odd-length string has no partner and stays as it is.' },
  ],
};
