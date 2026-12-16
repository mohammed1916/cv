// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps orders in a dictionary and a heap so each operation stays fast.

const SIMILAR = [
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a design class that combines a map with an ordering structure' },
];

const CODE = `import heapq

class OrderManager:
    def __init__(self):
        self.orders = {}              # order id -> (priority, item)
        self.heap = []                # lazy min-heap by priority

    def add(self, oid, priority, item):
        self.orders[oid] = (priority, item)
        heapq.heappush(self.heap, (priority, oid))

    def next_order(self):
        while self.heap:
            pr, oid = self.heap[0]
            if oid in self.orders and self.orders[oid][0] == pr:
                return oid
            heapq.heappop(self.heap)  # stale entry
        return None
`;

export const template = {
  category: 'Design',
  pattern: 'Map with lazy heap',
  templateName: 'design-map-heap',
  title: 'Design order management system',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operations', text: 'Add the operations the statement lists, each with a matching structure.' },
    { name: 'Priority', text: 'Change the heap key to the ordering the statement uses.' },
  ],
  patterns: [
    { name: 'Map for lookup', text: 'A map finds an order by id.' },
    { name: 'Lazy removal', text: 'Stale heap entries are discarded when they reach the top.' },
  ],
};
