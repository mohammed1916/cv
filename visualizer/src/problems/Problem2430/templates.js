// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fills dp from the end: dp[i] is the most deletions from suffix i, and a block of length len can be removed when its two halves match.

const SIMILAR = [
  { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'suffix DP over block lengths' },
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'interval DP on a string' },
];

const CODE = `function maxDeletions(s) {
  const n = s.length
  const dp = Array(n + 1).fill(1)
  dp[n] = 0
  for (let i = n - 1; i >= 0; i--) {
    dp[i] = 1
    for (let len = 1; 2 * len <= n - i; len++) {
      if (s.slice(i, i + len) === s.slice(i + len, i + 2 * len)) {
        dp[i] = Math.max(dp[i], 1 + dp[i + len])
      }
    }
  }
  return dp[0]
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Suffix DP with equal-half blocks',
  templateName: 'suffix-dp-equal-halves',
  title: 'Maximum deletions on a string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Equal halves', text: 'A block can be deleted only when its first half equals its second half.' },
    { name: 'Single character', text: 'Any one character can always be deleted, which sets dp[i] to at least 1.' },
    { name: 'Whole remainder', text: 'When the remainder has length one, the answer is 1 for that suffix.' },
  ],
  patterns: [
    { name: 'Fill from the end', text: 'Each suffix is solved before the suffix that starts before it.' },
    { name: 'Block by length', text: 'A deletion removes a prefix block of a given length, so the loop tries each length.' },
    { name: 'Compare halves', text: 'The equality check is a direct substring comparison.' },
  ],
};
