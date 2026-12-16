// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the open bids in a heap so the best bid is always at the top.

const SIMILAR = [
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a design class that keeps the operations fast with supporting structures' },
  { number: 2353, title: 'Design a Food Rating System', relation: 'similar_to', pattern: 'heap with lazy deletion to keep a best item per group' },
];

const CODE = `import heapq

class AuctionSystem:
    def __init__(self):
        self.best = {}                 # item -> (bid, bidder) currently leading
        self.heap = []                 # max-heap by bid, with lazy deletion

    def bid(self, item, bidder, amount):
        current = self.best.get(item)
        if current is None or amount > current[0]:
            self.best[item] = (amount, bidder)
            heapq.heappush(self.heap, (-amount, item, bidder))

    def leader(self, item):
        cur = self.best.get(item)
        return cur[1] if cur else None
`;

export const template = {
  category: 'Design',
  pattern: 'Heap with lazy deletion',
  templateName: 'design-heap-leader',
  title: 'Design auction system',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operations', text: 'Add the operations the statement lists, each with its own structure.' },
    { name: 'Tie rule', text: 'Change the comparison when equal bids need a tie break.' },
  ],
  patterns: [
    { name: 'Leader map', text: 'A map gives the current leader of each item in constant time.' },
    { name: 'Lazy heap', text: 'Old heap entries are skipped when they no longer match the leader.' },
  ],
};
