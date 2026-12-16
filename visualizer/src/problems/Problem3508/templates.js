// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a first-in first-out queue with a set for duplicates and sorted timestamps per destination.

const SIMILAR = [
  { number: 933, title: 'Number of Recent Calls', relation: 'similar_to', pattern: 'a queue of timestamps with a window count' },
  { number: 359, title: 'Logger Rate Limiter', relation: 'similar_to', pattern: 'a set of recent keys with timestamps' },
];

const CODE = `from bisect import bisect_left, bisect_right
from collections import deque, defaultdict

class Router:
    def __init__(self, limit):
        self.limit = limit
        self.queue = deque()
        self.seen = set()
        self.times = defaultdict(list)

    def add_packet(self, source, destination, timestamp):
        key = (source, destination, timestamp)
        if key in self.seen:
            return False
        if len(self.queue) == self.limit:
            old = self.queue.popleft()
            self.seen.discard(old[:3])
            self.times[old[1]].pop(0)
        self.queue.append(key)
        self.seen.add(key)
        self.times[destination].append(timestamp)
        return True

    def count(self, destination, lo, hi):
        ts = self.times[destination]
        return bisect_right(ts, hi) - bisect_left(ts, lo)
`;

export const template = {
  category: 'Design',
  pattern: 'Bounded queue with duplicate set',
  templateName: 'bounded-queue-router',
  title: 'Router with a bounded packet queue',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Capacity', text: 'Change the limit when the queue holds a different number of items.' },
    { name: 'Duplicate key', text: 'Change the key used for duplicates when the rule differs.' },
    { name: 'Range query', text: 'Change the count rule when the range is open at one end.' },
  ],
  patterns: [
    { name: 'FIFO eviction', text: 'The oldest packet leaves first when the queue is full.' },
    { name: 'Sorted timestamps', text: 'Binary search counts timestamps inside a range.' },
  ],
};
