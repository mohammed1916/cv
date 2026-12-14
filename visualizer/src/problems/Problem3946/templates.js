// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a budget table: each item type has a fixed payoff per copy, and a table over the budget chooses the best mix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'a table over amounts with one choice per coin' },
  { number: 518, title: 'Coin Change II', relation: 'similar_to', pattern: 'counting the ways with the same table shape' },
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'a table of reachable sums' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Budget table with item choices',
  templateName: 'budget-table',
  title: 'Maximum number of items from sale',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Unbounded copies', text: 'Allow any number of copies of each type and let the table repeat the same item.' },
    { name: 'Limited copies', text: 'Process each type's copies in a separate inner loop, one copy at a time.' },
    { name: 'Recover the choice', text: 'Store the choice that gave each table entry and walk back to list the mix.' },
  ],
  patterns: [
    { name: 'Table over budget', text: 'Each entry is the best value for one budget, built from smaller budgets.' },
    { name: 'One item per step', text: 'Each type is considered once per row, so the order of types does not change the answer.' },
    { name: 'Max over the choice', text: 'Each entry takes the better of skipping the type or buying one more copy.' },
  ],
};
