// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 295, title: "Find Median from Data Stream", relation: "similar_to", pattern: "two heaps keep the middle values" },
  { number: 381, title: "Insert Delete GetRandom O(1) - Duplicates allowed", relation: "general_pattern", pattern: "a set of values with counts" },
];

const CODE = "class Tracker:\n    def __init__(self):\n        self.values = []\n        self.count = Counter()\n    def add(self, v):\n        insort(self.values, v)\n        self.count[v] += 1\n    def median(self):\n        n = len(self.values)\n        return self.values[n // 2]\n";

export const template = {
  category: "Design",
  pattern: "Median with a two-heap structure",
  templateName: "two-heap-stats",
  title: "Design an Array Statistics Tracker",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Add", text: "Each new value is added to the sorted list." },
    { name: "Mode", text: "The count tracks repeats." },
    { name: "Median", text: "The middle position gives the median." },
  ],
  patterns: [
    { name: "Sorted list", text: "Keep values in order." },
    { name: "Count map", text: "Track repeats." },
    { name: "Position read", text: "Read the middle position." },
  ],
};
