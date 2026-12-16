// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Budget knapsack with bonus copies',
  templateName: 'budget-knapsack-bonus',
  title: 'Maximum Total With Free Copies',
  similarProblems: [
    { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'table over spent amount where each item can be reused' },
    { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'budget table over items, each item decided once' },
    { number: 474, title: 'Ones and Zeroes', relation: 'similar_to', pattern: '0/1 knapsack where taking an item uses up budget' },
  ],
  code: python,
  commonChanges: [
    { name: 'Bonus rule', text: 'The free-copy rule only changes how many items one purchase yields; the budget table stays the same.' },
    { name: 'Reuse limit', text: 'Allow unlimited copies by sweeping the budget upward, or one copy by sweeping it downward.' },
    { name: 'Budget cap', text: 'A larger budget only lengthens the table; the loop shape is unchanged.' },
  ],
  patterns: [
    { name: 'Budget table', text: 'Index the table by money spent and store the best total reachable with that much.' },
    { name: 'Per-item update', text: 'For each type, try buying one more copy and compare against the old best.' },
    { name: 'Zero budget', text: 'With no money, nothing can be bought, so the answer is the starting value.' },
  ],
};
