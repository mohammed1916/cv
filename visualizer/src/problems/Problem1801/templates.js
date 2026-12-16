// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps two heaps: buy orders with the highest price on top, sell orders with the lowest price on top.

const SIMILAR = [
  { number: 1834, title: 'Single-Threaded CPU', relation: 'similar_to', pattern: 'heap picks the next item from a queue' },
  { number: 295, title: 'Find Median from Data Stream', relation: 'similar_to', pattern: 'two heaps track the two halves' },
];

const CODE = `import heapq

def get_number_of_backlog_orders(orders):
    buy = []    # max-heap by price, stored as negatives
    sell = []   # min-heap by price
    for price, amount, side in orders:
        if side == 0:
            while amount and sell and sell[0][0] <= price:
                p, a = heapq.heappop(sell)
                take = min(a, amount)
                amount -= take
                a -= take
                if a:
                    heapq.heappush(sell, (p, a))
            if amount:
                heapq.heappush(buy, (-price, amount))
        else:
            while amount and buy and -buy[0][0] >= price:
                p, a = heapq.heappop(buy)
                take = min(a, amount)
                amount -= take
                a -= take
                if a:
                    heapq.heappush(buy, (p, a))
            if amount:
                heapq.heappush(sell, (price, amount))
    MOD = 10**9 + 7
    return sum(a for _, a in buy + sell) % MOD
`;

export const template = {
  category: 'Heaps',
  pattern: 'Two priority queues that match',
  templateName: 'two-heaps-match',
  title: 'Number of orders left in the backlog',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Side labels', text: 'Swap the meaning of the side flag when the statement encodes buy and sell differently.' },
    { name: 'Partial fills', text: 'Keep the leftover amount on the heap top when an order is only partly matched.' },
    { name: 'Return value', text: 'Apply the modulus to the final sum.' },
  ],
  patterns: [
    { name: 'Best price on top', text: 'The best buy is the highest price; the best sell is the lowest.' },
    { name: 'Match while crossing', text: 'An incoming order consumes the opposite heap while prices cross.' },
    { name: 'Leftovers rest in the heap', text: 'Unmatched amounts wait in the heap of their own side.' },
  ],
};
