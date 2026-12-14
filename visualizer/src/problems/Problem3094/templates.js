// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template uses an exclusive-or identity: bits that cancel leave the value, so a few queries reveal the hidden bits.
import { python } from './algorithm';

const SIMILAR = [
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'exclusive or cancels pairs, so the odd one out remains' },
  { number: 137, title: 'Single Number II', relation: 'similar_to', pattern: 'counting bits modulo three to separate the unique value' },
  { number: 260, title: 'Single Number III', relation: 'variation_of', pattern: 'a bit split that separates two unique values, using the lowest set bit' },
];

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Query one bit position at a time',
  templateName: 'bitwise-oracle-recover',
  title: 'Recover a hidden number by bit queries',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Wider number', text: 'Use more bit positions; the query loop grows linearly with the width.' },
    { name: 'Different oracle', text: 'Change what the oracle reports; the bit-by-bit deduction stays the same.' },
    { name: 'Return value', text: 'Return the hidden value along with the number of queries used.' },
  ],
  patterns: [
    { name: 'One position at a time', text: 'Each query fixes one bit of the answer, so the number of queries matches the width.' },
    { name: 'Cancel what is known', text: 'Known bits are removed from the query, so each answer refers to a single unknown bit.' },
    { name: 'Counts, not values', text: 'The oracle gives counts, and the algorithm uses only those counts.' },
  ],
};
