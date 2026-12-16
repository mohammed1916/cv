// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def maximum_prime_difference(nums):
    top = max(nums)
    is_prime = [False, False] + [True] * (top - 1)
    for p in range(2, int(top ** 0.5) + 1):
        if is_prime[p]:
            for m in range(p * p, top + 1, p):
                is_prime[m] = False
    indices = [i for i, v in enumerate(nums) if is_prime[v]]
    return indices[-1] - indices[0] if indices else 0
`;

export const template = {
  category: 'Number Theory',
  pattern: 'Sieve then first and last hit',
  templateName: 'sieve-first-last',
  title: 'Maximum prime difference',
  similarProblems: [
    { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve of Eratosthenes up to a bound' },
    { number: 2523, title: 'Closest Prime Numbers in Range', relation: 'similar_to', pattern: 'scan prime positions in a range' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Bound', text: 'Use a sieve up to the largest value.' },
    { name: 'Count not index', text: 'Return the number of primes between the ends instead of their distance.' },
  ],
  patterns: [
    { name: 'Mark primes', text: 'Build a prime table once.' },
    { name: 'First and last', text: 'The answer is the last prime index minus the first.' },
  ],
};
