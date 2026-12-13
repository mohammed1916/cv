// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the state-machine DP over days: track the best value while holding a share and the best value just after a sale, then move between the states each day.

const SIMILAR = [
  { number: 121, title: 'Best Time to Buy and Sell Stock', relation: 'variation_of', pattern: 'one transaction only, so the state is the lowest price seen so far' },
  { number: 122, title: 'Best Time to Buy and Sell Stock II', relation: 'variation_of', pattern: 'unlimited transactions with no cooldown, so holding and cash are the two states' },
  { number: 714, title: 'Best Time to Buy and Sell Stock with Transaction Fee', relation: 'similar_to', pattern: 'a fee on each sale changes the sell transition but keeps the same two states' },
];

const CODE = `def maxProfit(prices):
    if len(prices) <= 1:
        return 0
    hold = -prices[0]
    sold = 0
    before_yesterday_sold = 0
    for price in prices[1:]:
        new_hold = max(hold, before_yesterday_sold - price)
        new_sold = max(sold, hold + price)
        before_yesterday_sold = sold
        hold, sold = new_hold, new_sold
    return sold
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'State machine DP over days',
  templateName: 'state-machine-dp',
  title: 'Best time to buy and sell stock with cooldown',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cooldown length', text: 'Change how many days a sale blocks the next buy; the buy transition reads the sold value from that many days back.' },
    { name: 'Transaction fee', text: 'Subtract the fee when a sale is made; the states and the loop stay the same and only the sell transition changes.' },
    { name: 'Transaction limit', text: 'Add a count of completed transactions as an extra state dimension when at most k sales are allowed.' },
  ],
  patterns: [
    { name: 'Name the states', text: 'Each day the best value is kept for every state the trader can be in, such as holding a share or having just sold, which makes the transitions explicit.' },
    { name: 'Keep only what is read', text: 'The next day reads only yesterday and the day before, so two rolling values replace full arrays without changing the answer.' },
    { name: 'Compute the new states first', text: 'New values are calculated from the old ones before they overwrite them, so each day uses the previous day\'s states only.' },
  ],
};
