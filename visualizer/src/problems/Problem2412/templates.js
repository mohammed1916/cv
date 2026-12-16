// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each transaction can be the last one, and every other transaction adds its loss; pick the best last one.

const SIMILAR = [
  { number: 1353, title: 'Maximum Number of Events That Can Be Attended', relation: 'similar_to', pattern: 'greedy order by a key' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'greedy by one key' },
  { number: 1029, title: 'Two City Scheduling', relation: 'similar_to', pattern: 'sort by the difference' },
];

const CODE = `losses = [max(0, cost - cashback) for cost, cashback in transactions]
total = sum(losses)
need = 0
for i, (cost, cashback) in enumerate(transactions):
    # put transaction i last: pay every other loss first, then its full cost
    need = max(need, total - losses[i] + cost)
return need
`;

export const template = {
  category: 'Greedy',
  pattern: 'Worst-case order, then sum',
  templateName: 'worst-order-greedy',
  title: 'Minimum Money Required Before Transactions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Order rule', text: 'Losses are paid first; the last transaction is the one with the largest cost.' },
    { name: 'No loss', text: 'A transaction with cashback above cost adds nothing.' },
    { name: 'Empty list', text: 'Zero money is needed for no transactions.' },
  ],
  patterns: [
    { name: 'Pick the hardest last', text: 'Put the transaction that needs the most money at the end.' },
    { name: 'Pay losses first', text: 'Every other transaction contributes its loss.' },
    { name: 'Exchange argument', text: 'Sorting by cashback minus cost settles the order.' },
  ],
};
