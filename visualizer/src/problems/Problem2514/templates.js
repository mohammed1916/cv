// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template counts arrangements of each word from its letter counts, using factorials, then multiplies the results.
import { python } from './algorithm';

const SIMILAR = [
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'letter counts decide whether two words are rearrangements of each other' },
  { number: 567, title: 'Permutation in String', relation: 'similar_to', pattern: 'a window of letter counts compared with a fixed count table' },
];

export const template = {
  category: 'Counting',
  pattern: 'Arrangements from letter counts',
  templateName: 'factorial-over-repeats',
  title: 'Count rearrangements of a sentence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different modulus', text: 'Change the prime; the inverse factorials are recomputed under the new modulus.' },
    { name: 'Words kept in order', text: 'Multiply per word as this problem does, or treat the whole sentence as one multiset.' },
    { name: 'Return value', text: 'Return the count per word instead of the product.' },
  ],
  patterns: [
    { name: 'Identical letters divide out', text: 'Swapping two equal letters gives the same string, so each repeat is divided out by its factorial.' },
    { name: 'Words are independent', text: 'Rearranging one word does not change the choices for another, so the counts multiply.' },
    { name: 'Modular inverse', text: 'Division is done with a modular inverse, which exists because the modulus is prime.' },
  ],
};
