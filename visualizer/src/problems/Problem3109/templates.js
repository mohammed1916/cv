// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count how many smaller values follow each position, weight each count by a factorial, and add the results modulo the rule.

const SIMILAR = [
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'count orderings by first choice' },
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'factorial number system to pick digits' },
  { number: 31, title: 'Next Permutation', relation: 'similar_to', pattern: 'digit order inside a permutation' },
];

const CODE = `MOD = 1000000007
fact = factorials_mod(n)
rank = 0
for i in range(n):
    smaller = count_smaller_after(perm, i)      # values later in the permutation that are smaller
    rank = (rank + smaller * fact[n - 1 - i]) % MOD
return rank
`;

export const template = {
  category: 'Math',
  pattern: 'Factorial number system ranks',
  templateName: 'permutation-rank',
  title: 'Find the Index of Permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length', text: 'Factorials depend on the permutation length.' },
    { name: 'Modulus', text: 'Keep the rank below the modulus.' },
    { name: 'Smaller later values', text: 'Each position adds its count times a factorial.' },
  ],
  patterns: [
    { name: 'Factorial number system', text: 'Each position contributes a digit in base factorial.' },
    { name: 'Count smaller', text: 'A Fenwick tree or a scan counts smaller later values.' },
    { name: 'Modular sum', text: 'Reduce after each addition.' },
  ],
};
