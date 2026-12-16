// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'similar_to', pattern: 'balance counter' },
  { number: 763, title: 'Partition Labels', relation: 'similar_to', pattern: 'balance counter' },
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'balance counter' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Balance counter',
  templateName: 'balance-counter',
  title: 'Split a String in Balanced Strings',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Alphabet', text: 'Use any two-symbol alphabet.' },
    { name: 'Counter', text: 'Plus one and minus one steps.' },
  ],
  patterns: [
    { name: 'Zero crossing', text: 'A cut is valid whenever the balance is zero.' },
    { name: 'Greedy count', text: 'Cutting early never reduces the count.' },
  ],
};
