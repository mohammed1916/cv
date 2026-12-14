// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a round-robin queue: the front source gives one item, then goes to the back if it has more.

const SIMILAR = [
  { number: 251, title: "Flatten 2D Vector", relation: 'similar_to', pattern: "an iterator over a grouped sequence that keeps a cursor per group" },
  { number: 341, title: "Flatten Nested List Iterator", relation: 'variation_of', pattern: "a stack or queue of pending items, expanded lazily when a value is asked for" },
  { number: 622, title: "Design Circular Queue", relation: 'similar_to', pattern: "a queue whose front and back move as items come and go" },
];

const CODE = `from collections import deque

class ZigzagIterator:
    def __init__(self, v1, v2):
        self.queue = deque((v, 0) for v in (v1, v2) if v)

    def hasNext(self):
        return bool(self.queue)

    def next(self):
        vector, i = self.queue.popleft()
        if i + 1 < len(vector):
            self.queue.append((vector, i + 1))
        return vector[i]
`;

export const template = {
  category: "Design",
  pattern: "Queue of non-empty sources, rotated after each take",
  templateName: "round-robin-queue",
  title: "Zigzag iterator",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Three or more vectors", text: "Keep the same queue; it already holds one entry per non-empty source." },
    { name: "Skip a source by rule", text: "Remove or delay an entry when a condition on its value fails." },
    { name: "Stop early", text: "Check hasNext before each take, and stop once every source is empty." },
  ],
  patterns: [
    { name: "Rotate the front", text: "Take from the front, then send that source to the back when it still has values." },
    { name: "One entry per source", text: "The queue never holds more than the number of non-empty vectors, so memory is O(k)." },
  ],
};
