// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds a table of how many ways each total can be reached with the dice rolled so far.
import { python } from './algorithm';

const SIMILAR = [
  { number: 518, title: 'Coin Change II', relation: 'similar_to', pattern: 'counts ways to reach a sum with a fixed set of items, one table row at a time' },
  { number: 377, title: 'Combination Sum IV', relation: 'similar_to', pattern: 'counts sums built from items in a table' },
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'a table over totals, filled from smaller totals' },
];

export const template = {
  category: 'Dynamic programming on sums',
  pattern: 'Dice-by-sum table',
  templateName: 'dice-sum-table',
  title: 'Number of dice rolls with target sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different faces', text: 'Change the number of faces; the table for each die is the same.' },
    { name: 'Modulo', text: 'Take the count modulo the required prime at each step.' },
    { name: 'Distinct faces', text: 'Use a set of face values instead of a range.' },
  ],
  patterns: [
    { name: 'One die at a time', text: 'Each row adds one die to the ways found for the dice before it.' },
    { name: 'Sum of faces', text: 'A total is reached from every total within one face value of it.' },
    { name: 'Bounded table', text: 'Only totals up to the target are needed, so the table stays small.' },
  ],
};
