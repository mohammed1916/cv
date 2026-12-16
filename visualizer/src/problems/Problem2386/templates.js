// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts absolute values, then pops the k-th largest subset sum from a min heap of candidate sums; the answer is total minus that sum.

const SIMILAR = [
  { number: 1439, title: 'Find the K-th Smallest Sum of a Matrix', relation: 'similar_to', pattern: 'k-th sum from a heap of candidate sums' },
  { number: 373, title: 'Find K Pairs with Smallest Sums', relation: 'similar_to', pattern: 'a heap expands the next smallest candidate' },
];

const CODE = `function kSum(nums, k) {
  const b = nums.map(x => Math.abs(x)).sort((x, y) => x - y)
  const total = b.reduce((sum, x) => sum + x, 0)
  const heap = new MinHeap()
  heap.push({ sum: 0, last: -1 })
  let top = null
  for (let step = 1; step <= k; step++) {
    top = heap.pop()
    const next = top.last + 1
    if (next < b.length) {
      heap.push({ sum: top.sum + b[next], last: next })
      if (top.last >= 0) heap.push({ sum: top.sum - b[top.last] + b[next], last: next })
    }
  }
  return total - top.sum
}`;

export const template = {
  category: 'Heap',
  pattern: 'k-th subset sum from a heap',
  templateName: 'heap-kth-subset-sum',
  title: 'Find the K-sum of an array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sign', text: 'Taking absolute values lets the k-th largest sum be read from the smallest-sum side.' },
    { name: 'k equals one', text: 'The first popped candidate is the empty choice, so the answer is the total of absolute values.' },
    { name: 'Ties', text: 'Equal sums are still distinct subsets, so each pop counts once.' },
  ],
  patterns: [
    { name: 'Sorted absolute values', text: 'Sorting makes each candidate extend only to larger indices.' },
    { name: 'Heap of candidates', text: 'Each pop produces at most two new candidates.' },
    { name: 'Complement', text: 'The k-th largest sum is the total minus the k-th smallest subset sum of absolute values.' },
  ],
};
