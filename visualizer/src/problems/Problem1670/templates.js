// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the queue as two halves so the middle point can be read or changed in constant time.

const SIMILAR = [
  { number: 622, title: 'Design Circular Queue', relation: 'similar_to', pattern: 'fixed array queue with head and tail indexes' },
  { number: 232, title: 'Implement Queue using Stacks', relation: 'similar_to', pattern: 'two containers that move items between them' },
];

const CODE = `from collections import deque

class FrontMiddleBackQueue:
    def __init__(self):
        self.left = deque()     # front half
        self.right = deque()    # back half, the right half may be one larger

    def _rebalance(self):
        if len(self.left) > len(self.right) + 0:
            self.right.appendleft(self.left.pop())
        elif len(self.right) > len(self.left) + 1:
            self.left.append(self.right.popleft())

    def pushFront(self, val):
        self.left.appendleft(val)
        self._rebalance()

    def pushMiddle(self, val):
        if len(self.left) < len(self.right):
            self.left.append(val)
        else:
            self.right.appendleft(val)
        self._rebalance()

    def pushBack(self, val):
        self.right.append(val)
        self._rebalance()

    def popFront(self):
        if not self.left and not self.right:
            return -1
        if self.left:
            val = self.left.popleft()
        else:
            val = self.right.popleft()
        self._rebalance()
        return val

    def popMiddle(self):
        if not self.left and not self.right:
            return -1
        if len(self.left) == len(self.right):
            val = self.left.pop()
        else:
            val = self.right.popleft()
        self._rebalance()
        return val

    def popBack(self):
        if not self.right and not self.left:
            return -1
        if self.right:
            val = self.right.pop()
        else:
            val = self.left.pop()
        self._rebalance()
        return val
`;

export const template = {
  category: 'Design',
  pattern: 'Two deques that stay balanced',
  templateName: 'two-deque-middle',
  title: 'Design a queue with front, middle and back operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation set', text: 'Add an operation by deciding which half it touches and rebalancing afterwards.' },
    { name: 'Middle rule', text: 'Change which element counts as middle when the statement uses the other rounding.' },
    { name: 'Empty case', text: 'Return the sentinel value when the structure is empty.' },
  ],
  patterns: [
    { name: 'Halves with a balance rule', text: 'Keep the sizes within one of each other so the middle is always at a boundary.' },
    { name: 'One move to rebalance', text: 'Each operation shifts at most one element between halves.' },
    { name: 'Ends are deque ends', text: 'Front and back operations act on the outer ends of the two deques.' },
  ],
};
