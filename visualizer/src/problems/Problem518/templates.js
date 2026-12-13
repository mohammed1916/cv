// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the unbounded-count table: one 1-D array of counts, one pass per item in the outer loop,
// and the inner loop walks upward so an item can be reused.

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'variation_of', pattern: 'same coins, but the table holds a minimum count instead of a number of ways' },
  { number: 377, title: 'Combination Sum IV', relation: 'similar_to', pattern: 'a counting table over an amount, but order matters so the loops swap roles' },
  { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'an unbounded item set reused freely, filling a table from smaller totals upward' },
];

const CODE = `def change(amount, coins):
    ways = [0] * (amount + 1)
    ways[0] = 1
    for coin in coins:
        for total in range(coin, amount + 1):
            ways[total] += ways[total - coin]
    return ways[amount]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Unbounded counting table, coins as the outer loop',
  templateName: 'unbounded-count-table',
  title: 'Coin change II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count or minimum', text: 'Replace the addition with a minimum (or maximum) over ways[total - coin] + 1 to answer for the fewest items instead of the number of ways.' },
    { name: 'Bounded copies', text: 'When each item may be used a limited number of times, the inner loop must reverse the order or track per-item usage so reuse is capped.' },
    { name: 'Target form', text: 'Change the target (amount, sum, length) and keep the table sized to it; the outer loop still runs once per item.' },
  ],
  patterns: [
    { name: 'Items outside, totals inside', text: 'Processing one item at a time in the outer loop means each combination is counted once, regardless of the order the items appear in.' },
    { name: 'Ascending totals allow reuse', text: 'Walking totals upward lets an item extend a combination that already used it, which is what unbounded reuse requires.' },
    { name: 'Base case of one', text: 'The empty selection is the single way to make zero, and every other entry is built from it.' },
  ],
};
