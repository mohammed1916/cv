// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a DP over prefixes: dp[i] is the fewest subarrays for the first i values, linked when adjacent values share a factor above one.

const SIMILAR = [
  { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'gcd checks over a list of values' },
  { number: 2344, title: 'Minimum Deletions to Make Array Divisible', relation: 'similar_to', pattern: 'gcd of a whole array' },
];

const CODE = `function minSubarrays(nums) {
  const n = nums.length
  const dp = [0, ...Array(n).fill(Infinity)]
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (gcd(nums[j], nums[i - 1]) > 1 && dp[j] + 1 < dp[i]) dp[i] = dp[j] + 1
    }
  }
  return dp[n] === Infinity ? -1 : dp[n]
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix DP with a gcd link',
  templateName: 'prefix-dp-gcd-link',
  title: 'Minimum subarrays with a shared factor',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'No split', text: 'If the whole array is valid as one piece, the answer is one.' },
    { name: 'Link rule', text: 'Two values link when their gcd is greater than one.' },
    { name: 'Impossible', text: 'When no split reaches the end, the answer is -1.' },
  ],
  patterns: [
    { name: 'Prefix states', text: 'dp[i] is the answer for the first i values.' },
    { name: 'Transition by segment', text: 'A piece ending at value i starts after some earlier prefix j.' },
    { name: 'Gcd filter', text: 'A transition is allowed only when the link test passes.' },
  ],
};
