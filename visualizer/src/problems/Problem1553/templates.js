// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is memoised recursion on the count: only a few distinct counts are reached, so each count is solved once.
import { python } from './algorithm';

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'memoise the best answer for each remaining amount, then try each option from that amount' },
  { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'a small recurrence whose repeated subproblems are cached on first use' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'count or minimise over a few step choices from each position' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Memoised recursion over reachable counts',
  templateName: 'memo-over-reachable-states',
  title: 'Fewest days to eat a number of items',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More moves', text: 'Adding a third option means one more recursive call per state; the memo still bounds the work by the number of reachable counts.' },
    { name: 'Dividing evenly', text: 'Options that need divisibility are only tried when the count allows them, which keeps the reachable set small.' },
    { name: 'Bounded input', text: 'A small cap on the count makes a plain table possible, with the same recurrence filled from the bottom up.' },
  ],
  patterns: [
    { name: 'Few distinct counts', text: 'Halving and dividing by three from n reach only about log n different counts, so a memo table stays small.' },
    { name: 'Remainder first', text: 'Taking one item first can make the count divisible, which is why the recurrence adds the remainder before the division.' },
    { name: 'Store each answer once', text: 'Each count is stored the first time it is solved, and later visits read the stored value.' },
  ],
};
