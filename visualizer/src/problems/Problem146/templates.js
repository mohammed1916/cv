// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a hash map that points into a doubly linked list: the map gives O(1) access to a node, and the list keeps usage order so the least recent node is always at one end.

const SIMILAR = [
  { number: 460, title: 'LFU Cache', relation: 'variation_of', pattern: 'same map-plus-list design, but entries are ranked by frequency instead of recency' },
  { number: 432, title: 'All O`one Data Structure', relation: 'similar_to', pattern: 'a map plus an ordered chain of buckets, where each bucket groups keys with the same count' },
  { number: 706, title: 'Design HashMap', relation: 'similar_to', pattern: 'a design task that wraps a hash table, so the O(1) lookup idea carries over without the ordering' },
];

const CODE = `class Node:
    def __init__(self, key=0, value=0):
        self.key = key
        self.value = value
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.lookup = {}
        self.head = Node()
        self.tail = Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _detach(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _push_front(self, node):
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        node = self.lookup.get(key)
        if node is None:
            return -1
        self._detach(node)
        self._push_front(node)
        return node.value

    def put(self, key, value):
        node = self.lookup.get(key)
        if node is not None:
            node.value = value
            self._detach(node)
            self._push_front(node)
            return
        if len(self.lookup) == self.capacity:
            oldest = self.tail.prev
            self._detach(oldest)
            del self.lookup[oldest.key]
        node = Node(key, value)
        self.lookup[key] = node
        self._push_front(node)

if __name__ == "__main__":
    cache = LRUCache(2)
    cache.put(1, 1)
    cache.put(2, 2)
    print(cache.get(1))
    cache.put(3, 3)
    print(cache.get(2))
    cache.put(4, 4)
    print(cache.get(1), cache.get(3), cache.get(4))
`;

export const template = {
  category: 'Design',
  pattern: 'Hash map into a doubly linked list',
  templateName: 'hash-map-doubly-linked-list',
  title: 'LRU cache',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Eviction rule', text: 'Change how the victim is chosen, such as lowest frequency or oldest insertion, and keep the map lookup unchanged.' },
    { name: 'Capacity limits', text: 'Track an additional size or weight per entry, and evict until the new entry fits instead of evicting exactly one node.' },
    { name: 'Expiry on access', text: 'Store a timestamp in each node, and treat entries past their lifetime as missing during get and put.' },
  ],
  patterns: [
    { name: 'Map plus ordered list', text: 'The map answers where a key is in constant time, and the list answers which entry is oldest in constant time.' },
    { name: 'Sentinel ends', text: 'Dummy head and tail nodes remove the empty-list and edge cases, so every link change follows the same two steps.' },
    { name: 'Move on every use', text: 'Both a read and an overwrite count as a use, so each one detaches the node and reattaches it at the front.' },
  ],
};
