// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted-insertion method: keep the values sorted and read the k-th largest after each insert.

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'variation_of', pattern: 'k-th largest from a sorted or heap view' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'insert a value, then answer the k-th largest' },
];

const CODE = `import bisect

def power_after_insertions(nums, queries, k):
    arr = sorted(nums)
    out = []
    p = 1
    for value in queries:
        bisect.insort(arr, value)
        kth = arr[-k]
        p = pow(p, kth, 1000000007)
        out.append(p)
    return out
`;

export const template = {
  category: 'Heaps and Sorting',
  pattern: 'k-th largest after each insert',
  templateName: 'sorted-kth-insert',
  title: 'Power update after k-th largest insertion',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Which order', text: 'Use the k-th smallest by indexing from the front instead.' },
    { name: 'Update rule', text: 'Change how the current value combines with the k-th element.' },
    { name: 'Modulus', text: 'Reduce the power with the required modulus after each step.' },
  ],
  patterns: [
    { name: 'Sorted list', text: 'A sorted list keeps the k-th element at a fixed offset from the end.' },
    { name: 'Insert then query', text: 'Each query inserts one value and then asks one question.' },
    { name: 'Modular power', text: 'Use fast modular exponentiation for large exponents.' },
  ],
};
