// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "count frequencies and keep the top values" },
  { number: 703, title: "Kth Largest Element in a Stream", relation: "general_pattern", pattern: "a heap that keeps only the top items" },
];

const CODE = "def most_frequent_ids(ids, freq):\n    count = Counter()\n    heap = []\n    out = []\n    for id_, delta in zip(ids, freq):\n        count[id_] += delta\n        heappush(heap, (-count[id_], id_))\n        while heap and -heap[0][0] != count[heap[0][1]]:\n            heappop(heap)        # drop stale entries\n        out.append(-heap[0][0] if heap else 0)\n    return out\n";

export const template = {
  category: "Heap",
  pattern: "Running frequency with a heap",
  templateName: "running-frequency-heap",
  title: "Most Frequent IDs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Running count", text: "Counts change after every step." },
    { name: "Stale entries", text: "Old heap entries are removed when they no longer match." },
    { name: "Answer", text: "The top of the heap is the largest count." },
  ],
  patterns: [
    { name: "Lazy heap", text: "Keep stale entries and drop them at the top." },
    { name: "Running state", text: "Update counts in order." },
    { name: "Top value", text: "The maximum is read after each step." },
  ],
};
