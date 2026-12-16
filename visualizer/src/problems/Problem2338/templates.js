// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts chains of divisors with a bounded number of steps, then turns each chain into a binomial coefficient.

const SIMILAR = [
  { number: 1643, title: 'Kth Smallest Instructions', relation: 'similar_to', pattern: 'count paths with combinations' },
  { number: 1359, title: 'Count All Valid Pick-Up and Delivery Options', relation: 'similar_to', pattern: 'combinatorial counting with a formula' },
];

const CODE = `function countIdealArrays(n, maxValue) {
  const MOD = 1000000007n
  const chains = Array.from({ length: maxValue + 1 }, () => Array(16).fill(0n))
  chains[1][1] = 1n
  for (let v = 2; v <= maxValue; v++) {
    for (let u = 1; u < v; u++) {
      if (v % u !== 0) continue
      for (let k = 1; k < 15; k++) chains[v][k + 1] = (chains[v][k + 1] + chains[u][k]) % MOD
    }
  }
  let total = 0n
  for (let v = 1; v <= maxValue; v++) {
    for (let k = 1; k < 16; k++) total = (total + chains[v][k] * binomial(n - 1, k - 1, MOD)) % MOD
  }
  return total
}`;

export const template = {
  category: 'Math',
  pattern: 'Divisor chains and binomials',
  templateName: 'divisor-chains-binomial',
  title: 'Count the number of ideal arrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length', text: 'The array length n sets the binomial top; the chain length is capped at a small constant.' },
    { name: 'Max value', text: 'The bound on values sets how many chains are built.' },
    { name: 'Modulus', text: 'BigInt arithmetic keeps the modular sums exact.' },
  ],
  patterns: [
    { name: 'Divisor chains', text: 'Each value is reached from a divisor, so chains follow the divisibility order.' },
    { name: 'Stars and bars', text: 'Placing the chain positions among n values is a binomial coefficient.' },
    { name: 'Capped length', text: 'The number of distinct prime factors bounds the useful chain length.' },
  ],
};
