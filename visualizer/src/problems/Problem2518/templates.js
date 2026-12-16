// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts subsets with sum in the valid range by DP, then multiplies by the permutations of the two groups.

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'subset sum DP over a bounded total' },
  { number: 494, title: 'Target Sum', relation: 'similar_to', pattern: 'count ways to reach a target with a DP table' },
];

const CODE = `function countPartitions(nums, k) {
  const MOD = 1000000007n
  const total = nums.reduce((sum, v) => sum + v, 0)
  if (total < 2 * k) return 0
  const ways = Array(k).fill(0n)
  ways[0] = 1n
  for (const v of nums) {
    for (let s = k - 1; s >= v; s--) ways[s] = (ways[s] + ways[s - v]) % MOD
  }
  let subsetsBad = 0n
  for (let s = 0; s < k; s++) subsetsBad = (subsetsBad + ways[s]) % MOD
  const all = 2n ** BigInt(nums.length)
  return (all - 2n * subsetsBad + MOD * 2n) % MOD
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Subset sums with complement counts',
  templateName: 'subset-sum-complement-count',
  title: 'Number of great partitions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'A partition is great when both sums are at least k; the bad subsets are those below k.' },
    { name: 'Total too small', text: 'If the total is less than twice k, no partition is great and the answer is zero.' },
    { name: 'Ordering', text: 'Ordered partitions are counted, so each valid split counts twice.' },
  ],
  patterns: [
    { name: 'Count bad subsets', text: 'Subsets whose sum is under k are subtracted from all subsets.' },
    { name: 'Subset-sum table', text: 'A one-dimensional table counts subsets for each sum below k.' },
    { name: 'Modular arithmetic', text: 'Every operation is reduced modulo 1000000007.' },
  ],
};
