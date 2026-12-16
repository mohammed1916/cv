// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fills ways[i][j] with the number of ways to split the first i characters into j beautiful parts.

const SIMILAR = [
  { number: 1278, title: 'Palindrome Partitioning III', relation: 'similar_to', pattern: 'partition DP over prefixes and part counts' },
  { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'prefix DP with a bounded piece size' },
];

const CODE = `function beautifulPartitions(s, k, minLength) {
  const MOD = 1000000007n
  const n = s.length
  const prime = c => '2357'.includes(c)
  const ways = Array.from({ length: n + 1 }, () => Array(k + 1).fill(0n))
  ways[0][0] = 1n
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= k; j++) {
      for (let len = minLength; len <= i; len++) {
        const start = i - len
        const endPrime = prime(s[i - 1]) && !prime(s[0])
        if (endPrime && !prime(s[start])) ways[i][j] = (ways[i][j] + ways[start][j - 1]) % MOD
      }
    }
  }
  return ways[n][k]
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Partition DP with prime endpoints',
  templateName: 'partition-dp-prime-ends',
  title: 'Number of beautiful partitions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Part boundary', text: 'A part must end on a prime digit and start on a non-prime digit.' },
    { name: 'Minimum length', text: 'Each part has at least minLength characters, which bounds the inner loop.' },
    { name: 'Impossible', text: 'If no split works, the count is zero.' },
  ],
  patterns: [
    { name: 'Table by parts', text: 'The state tracks how many parts have been placed so far.' },
    { name: 'Boundary rule', text: 'Each cut is checked against the prime and non-prime conditions.' },
    { name: 'Count modulo', text: 'Counts are reduced modulo 1000000007.' },
  ],
};
