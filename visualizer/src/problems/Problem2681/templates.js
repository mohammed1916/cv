// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort the strengths, then carry a running weighted sum so each hero is the strongest in its group exactly once.

const SIMILAR = [
  { number: 891, title: 'Sum of Subsequence Widths', relation: 'similar_to', pattern: 'sort, then count how many subsets each value is the extreme of' },
  { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'count each value once as the minimum of a group' },
  { number: 2104, title: 'Sum of Subarray Ranges', relation: 'similar_to', pattern: 'sum of maximum and minimum contributions over groups' },
];

const CODE = `def sum_of_power(nums):
    MOD = 10**9 + 7
    nums.sort()
    total = 0
    carry = 0                        # weighted sum of earlier values as group minimums
    for x in nums:
        total += (x * x % MOD) * (x + carry)
        carry = (carry * 2 + x) % MOD
    return total % MOD
`;

export const template = {
  category: 'Array',
  pattern: 'Sorted weighted sum',
  templateName: 'sorted-weighted-sum',
  title: 'Power of Heroes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ordering', text: 'Sort once and reuse the running values.' },
    { name: 'Modulus', text: 'Keep sums under the modulus at each step.' },
    { name: 'Single hero', text: 'One hero contributes its cube-like power.' },
  ],
  patterns: [
    { name: 'Sort then scan', text: 'Sorting makes the strongest value the current one.' },
    { name: 'Running carry', text: 'The carry holds the sum of earlier weights.' },
    { name: 'Each value once', text: 'Every hero is the strongest exactly once.' },
  ],
};
