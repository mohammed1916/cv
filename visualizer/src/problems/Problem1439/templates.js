// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "import heapq\n\ndef kth_smallest_sum(mat, k):\n    sums = [0]\n    for row in mat:\n        heap = [(sums[i] + row[0], i, 0) for i in range(len(sums))]\n        heapq.heapify(heap)\n        nxt = []\n        while heap and len(nxt) < k:\n            s, i, j = heapq.heappop(heap)\n            nxt.append(s)\n            if j + 1 < len(row):\n                heapq.heappush(heap, (sums[i] + row[j + 1], i, j + 1))\n        sums = nxt\n    return sums[k - 1]\n";

export const template = {
  category: "Array",
  pattern: "Array + Heap",
  templateName: "find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows",
  title: "Find the Kth Smallest Sum of a Matrix With Sorted Rows",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Merge the sorted rows one at a time, keeping only the k smallest sums in a heap of (sum, prefix, column) entries." }],
};
