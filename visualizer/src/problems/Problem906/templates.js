// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the palindromic root generator: build palindromes up to the square root bound, square them and test the result.
import { python as CODE } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Generate palindromic roots, square and test',
  templateName: 'palindromic-root-square-test',
  title: 'Super palindromes',
  similarProblems: [
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'test whether a number reads the same reversed' },
  { number: 479, title: 'Largest Palindrome Product', relation: 'similar_to', pattern: 'build palindromes from their first half and test a product' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'expand from a centre to find palindromic substructures' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'Change the bounds and the root generator limit moves with the square root of the upper bound.' },
    { name: 'Power', text: 'Test cubes or other powers instead of squares and only the transform step changes.' },
    { name: 'Condition', text: 'Require the root to be prime, and add a primality check after the palindrome test.' },
  ],
  patterns: [
    { name: 'Search the smaller space', text: 'The roots are far fewer than the squares, so enumerating roots beats enumerating the range.' },
    { name: 'Transform then test', text: 'Generate a candidate, transform it, and test the transformed value against the property.' },
    { name: 'Stop at the bound', text: 'Stop generating once the square passes the upper bound, which keeps the search finite.' },
  ],
};
