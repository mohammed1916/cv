// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Heap merge of sorted rows.
const CODE = "import heapq\n\ndef kth_smallest_sum(mat, k):\n    sums = [0]\n    for row in mat:\n        heap = [(sums[i] + row[0], i, 0) for i in range(len(sums))]\n        heapq.heapify(heap)\n        nxt = []\n        while heap and len(nxt) < k:\n            s, i, j = heapq.heappop(heap)\n            nxt.append(s)\n            if j + 1 < len(row):\n                heapq.heappush(heap, (sums[i] + row[j + 1], i, j + 1))\n        sums = nxt\n    return sums[k - 1]\n";

export const template = {
  category: 'Array',
  pattern: 'Heap merge of sorted rows',
  templateName: 'find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows',
  title: 'Find the Kth Smallest Sum of a Matrix With Sorted Rows',
  similarProblems: [
    { number: 373, title: 'Find K Pairs with Smallest Sums', relation: 'variation_of', pattern: 'merge two sorted lists with a heap, advancing one column at a time' },
    { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'heap over sorted rows to reach the kth value' },
    { number: 786, title: 'K-th Smallest Prime Fraction', relation: 'general_pattern', pattern: 'heap of candidates that each have a next candidate' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Largest instead of smallest', text: 'Use a max-heap, or negate the values, to find the kth largest sum.' },
    { name: 'Cap per row', text: 'Keep at most k sums after every row; more can never reach the kth place.' },
    { name: 'Different row choice', text: 'If rows are not sorted, sort each row first so the next column is always the next larger value.' },
  ],
  patterns: [
    { name: 'One row at a time', text: 'Merge the sums so far with the next row, then keep only the k smallest results.' },
    { name: 'Heap entries remember position', text: 'Each entry stores its sum, the prefix it came from, and its column, so the next candidate is one push away.' },
    { name: 'Duplicates are fine', text: 'Equal sums from different choices count separately, because each is a different selection.' },
  ],
};
