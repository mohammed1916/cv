// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template sorts the values, then takes them in adjacent pairs, so each round removes the next two smallest.
import { python } from './algorithm';

const SIMILAR = [
  { number: 561, title: 'Array Partition', relation: 'similar_to', pattern: 'after sorting, adjacent pairs make the best grouping' },
  { number: 1561, title: 'Maximum Number of Coins You Can Get', relation: 'similar_to', pattern: 'sorted values taken in fixed positions from the top' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Sort, then take adjacent pairs',
  templateName: 'sort-adjacent-pairs',
  title: 'Alternating removal game',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different turn order', text: 'Change which value of the pair is output first; the sorted pairing stays.' },
    { name: 'Groups of three', text: 'Take triples from the sorted list; the grouping changes, not the sort.' },
    { name: 'Return value', text: 'Return the final array as a list of pairs.' },
  ],
  patterns: [
    { name: 'Sorting fixes the rounds', text: 'Once sorted, the two smallest left are always the next round, so the rounds are known in advance.' },
    { name: 'Swap inside the pair', text: 'Appending the second value first swaps each pair in the output.' },
    { name: 'Linear after the sort', text: 'The game itself is one pass over the sorted values.' },
  ],
};
