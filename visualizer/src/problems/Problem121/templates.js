// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass running-minimum method: track the cheapest price seen so far, and at each day compare the profit from selling today.

const SIMILAR = [
  { number: 122, title: 'Best Time to Buy and Sell Stock II', relation: 'variation_of', pattern: 'multiple trades are allowed, so every rising step is collected instead of tracking one minimum' },
  { number: 309, title: 'Best Time to Buy and Sell Stock with Cooldown', relation: 'variation_of', pattern: 'a state machine tracks holding, sold, and resting days alongside the running best' },
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a running value is carried forward and the best value seen so far is kept separately' },
];

const CODE = `def maxProfit(prices):
    min_price = float('inf')
    best = 0
    for price in prices:
        if price < min_price:
            min_price = price
        else:
            best = max(best, price - min_price)
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Running minimum with best difference in one pass',
  templateName: 'running-minimum-best-difference',
  title: 'Best time to buy and sell stock',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Trade count', text: 'Allow several buy and sell rounds and add every rising step; the single running minimum is replaced by a sum of gains.' },
    { name: 'Cooldown or fee', text: 'Add a rest day or a per-trade fee and keep one extra state for each situation; the comparison with the running minimum stays as the core check.' },
    { name: 'Return form', text: 'Return the buy and sell days instead of the profit by storing the index of the running minimum alongside its value.' },
  ],
  patterns: [
    { name: 'Track the cheapest so far', text: 'Only the lowest earlier price matters for a sale today, so one stored value replaces a search over all earlier days.' },
    { name: 'Update the minimum first', text: 'When today is a new low, it becomes the buy candidate and cannot also be a sale, which keeps the profit from being negative.' },
    { name: 'Best value kept separately', text: 'The best profit is a separate running answer, so it only grows when a sale beats every earlier sale.' },
  ],
};
