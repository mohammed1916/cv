// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template repeatedly removes a contiguous block whose sum is a multiple of k, then keeps the smallest remaining sum.

const SIMILAR = [
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'prefix sums modulo k mark equal remainders' },
  { number: 1425, title: 'Constrained Subsequence Sum', relation: 'similar_to', pattern: 'remove or skip a block under a sum rule' },
];

const CODE = `def min_sum_after_deletions(nums, k):
    def best_from(arr):
        if not arr:
            return 0
        if sum(arr) % k == 0:
            return 0                     # the whole run can be removed
        best = sum(arr)
        n = len(arr)
        for i in range(n):
            for j in range(i + 1, n + 1):
                block = arr[i:j]
                if sum(block) % k == 0:
                    best = min(best, best_from(arr[:i] + arr[j:]))
        return best

    return best_from(list(nums))
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Remove a divisible block, then search',
  templateName: 'divisible-block-removal',
  title: 'Minimum sum after divisible sum deletions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Remainder rule', text: 'Change the divisibility test when the block must have a different remainder.' },
    { name: 'Smaller search', text: 'Memoise the remaining arrays when the input is large.' },
  ],
  patterns: [
    { name: 'Block by sum', text: 'A block is removable when its sum has the right remainder.' },
    { name: 'Smallest remaining', text: 'The answer is the smallest sum over every reachable remainder of the array.' },
  ],
};
