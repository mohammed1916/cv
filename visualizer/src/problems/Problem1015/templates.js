// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tracks the remainder of the number modulo k after each digit, and stops when the remainder repeats or reaches zero.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1497, title: 'Check If Array Pairs Are Divisible by k', relation: 'similar_to', pattern: 'works with remainders modulo k to decide divisibility' },
  { number: 2261, title: 'K Divisible Elements Subarrays', relation: 'similar_to', pattern: 'counts by remainder classes of prefixes' },
  { number: 202, title: 'Happy Number', relation: 'similar_to', pattern: 'follows a sequence of states until one repeats, which is the cycle test here' },
];

export const template = {
  category: 'Modular arithmetic',
  pattern: 'Track remainder states',
  templateName: 'remainder-state-walk',
  title: 'Smallest integer divisible by K',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other digit', text: 'Build the number from a different digit by changing the appended value.' },
    { name: 'Return the number', text: 'Keep the length of the number as well as its remainder to return the number itself.' },
    { name: 'Other modulus', text: 'Change k; the remainder walk is the same for any modulus.' },
  ],
  patterns: [
    { name: 'Remainder is the state', text: 'Only the remainder matters for divisibility, so the state space has at most k values.' },
    { name: 'Repeat means no answer', text: 'A remainder seen before repeats forever, so a repeat with no zero means no answer.' },
    { name: 'Shortest by breadth', text: 'Trying lengths in order finds the shortest number first.' },
  ],
};
