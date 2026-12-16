// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 380, title: "Insert Delete GetRandom O(1)", relation: "general_pattern", pattern: "a map and a lazy structure for quick lookup" },
  { number: 705, title: "Design HashSet", relation: "general_pattern", pattern: "a design that hides a hash table behind operations" },
];

const CODE = "class NumberContainers:\n    def __init__(self):\n        self.at = {}                 # index -> number\n        self.where = defaultdict(list)  # number -> min-heap of indices\n    def change(self, index, number):\n        self.at[index] = number\n        heappush(self.where[number], index)\n    def find(self, number):\n        heap = self.where[number]\n        while heap and self.at.get(heap[0]) != number:\n            heappop(heap)           # drop stale entries\n        return heap[0] if heap else -1\n";

export const template = {
  category: "Hash Map",
  pattern: "Value to index sets with a heap",
  templateName: "number-container-heaps",
  title: "Design a Number Container System",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Smallest index", text: "The heap top is the smallest valid index." },
    { name: "Stale entries", text: "Old entries are removed when they no longer match." },
    { name: "Missing number", text: "Return minus one when no index is left." },
  ],
  patterns: [
    { name: "Lazy deletion", text: "Stale data is removed only when it reaches the top." },
    { name: "Two maps", text: "One map gives the value; the other gives its positions." },
    { name: "Heap for order", text: "A heap keeps the smallest position first." },
  ],
};
