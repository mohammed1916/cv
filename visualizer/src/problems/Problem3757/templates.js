// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the values and counts valid pairs with two pointers.

const SIMILAR = [
  { number: 1498, title: 'Number of Subsequences That Satisfy the Given Sum Condition', relation: 'similar_to', pattern: 'sort, then two pointers with powers of two for each safe window' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'two pointers on sorted values against a sum limit' },
];

const CODE = `MOD = 10**9 + 7

def count_effective(nums, limit):
    nums = sorted(nums)
    pow2 = [1] * (len(nums) + 1)
    for i in range(1, len(pow2)):
        pow2[i] = pow2[i - 1] * 2 % MOD
    lo, hi = 0, len(nums) - 1
    total = 0
    while lo <= hi:
        if nums[lo] + nums[hi] <= limit:
            total = (total + pow2[hi - lo]) % MOD
            lo += 1
        else:
            hi -= 1
    return total
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Sorted pairs with a sum limit',
  templateName: 'sorted-two-pointer-count',
  title: 'Number of effective subsequences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Condition', text: 'Change the sum test to the condition in the statement, keeping the sorted order.' },
    { name: 'Counting weight', text: 'Replace the power of two with the number of valid choices for the window.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'After sorting, the smallest and largest ends decide each window.' },
    { name: 'Counting per window', text: 'A valid left end adds every subset of the inner window at once.' },
  ],
};
