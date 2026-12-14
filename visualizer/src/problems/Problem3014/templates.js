// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template counts letter frequencies, ranks them, and assigns the most frequent letters to the cheapest press positions.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3016, title: 'Minimum Number of Pushes to Type Word II', relation: 'variation_of', pattern: 'the same frequency ranking, with the key layout changed to a different number of letters per key' },
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'a frequency count, then an order of the letters by that count' },
];

export const template = {
  category: 'Frequency and Greedy',
  pattern: 'Rank by frequency, cheapest slots first',
  templateName: 'frequency-rank-slots',
  title: 'Fewest key presses for a word',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More letters per key', text: 'Change the block size; the rank-then-assign step stays.' },
    { name: 'Costs per position', text: 'Give each press position a cost; the ranked letters go to the cheapest slots.' },
    { name: 'Return value', text: 'Return the key assignment for each letter.' },
  ],
  patterns: [
    { name: 'Frequent letters get cheap slots', text: 'The most frequent letter should use the cheapest position, which is what ranking achieves.' },
    { name: 'Blocks set the cost', text: 'Each block of letters adds one press to the letters that come after it.' },
    { name: 'Only distinct letters matter', text: 'Letters that never appear need no slot, so the ranking uses only the distinct letters.' },
  ],
};
