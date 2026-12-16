// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 215, title: "Kth Largest Element in an Array", relation: "similar_to", pattern: "a bounded heap keeps the k best" },
  { number: 703, title: "Kth Largest Element in a Stream", relation: "general_pattern", pattern: "an online heap of size k" },
];

const CODE = "def kth_nearest(points, queries):\n    heap = []                        # max-heap of the k closest distances\n    out = []\n    for x, y, k in queries:\n        d = abs(x) + abs(y)\n        heappush(heap, -d)\n        if len(heap) > k:\n            heappop(heap)\n        out.append(-heap[0] if len(heap) == k else -1)\n    return out\n";

export const template = {
  category: "Heap",
  pattern: "Kth nearest with a max-heap",
  templateName: "kth-nearest-max-heap",
  title: "K-th Nearest Obstacle Queries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Distance", text: "Distance here is the Manhattan distance." },
    { name: "Kth", text: "The answer is the kth closest value." },
    { name: "Heap size", text: "The heap keeps only k values." },
  ],
  patterns: [
    { name: "Bounded heap", text: "Keep only the best k items." },
    { name: "Negation", text: "Negate values to turn a min-heap into a max-heap." },
    { name: "Online update", text: "Each new item updates the answer." },
  ],
};
