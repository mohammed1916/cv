// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Pick smallest reachable digit.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Pick smallest reachable digit',
  templateName: 'minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits',
  title: 'Minimum Possible Integer After at Most K Adjacent Swaps On Digits',
  similarProblems: [
    { number: 402, title: 'Remove K Digits', relation: 'similar_to', pattern: 'build the smallest number by choosing digits greedily under a budget' },
    { number: 670, title: 'Maximum Swap', relation: 'similar_to', pattern: 'greedy digit swap to improve a number' },
    { number: 316, title: 'Remove Duplicate Letters', relation: 'general_pattern', pattern: 'greedy choice with a stack and a look-ahead rule' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest number instead', text: 'Pick the largest reachable digit at each position.' },
    { name: 'Distinct-swap budget', text: 'If any swap costs one, not only adjacent ones, the choice rule changes to a single swap per step.' },
    { name: 'Fast version', text: 'Replace the window scan with a Fenwick tree that counts removed digits to run in n log n.' },
  ],
  patterns: [
    { name: 'Window of reach', text: 'The digit at distance d costs d swaps, so only digits within k steps are candidates.' },
    { name: 'Earliest of the smallest', text: 'Among equal smallest digits, take the nearest to spend the fewest swaps.' },
    { name: 'Reduce the budget', text: 'Subtract the swaps used before moving on to the next position.' },
  ],
};
