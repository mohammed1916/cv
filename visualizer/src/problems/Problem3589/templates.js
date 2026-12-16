// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a fixed-start scan: grow each subarray and track its smallest and largest prime.

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'a primality test over a range' },
  { number: 762, title: 'Prime Number of Set Bits in Binary Representation', relation: 'similar_to', pattern: 'test whether a count is prime' },
];

const CODE = `def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True

def count_balanced(nums, k):
    total = 0
    for start in range(len(nums)):
        primes = []
        for end in range(start, len(nums)):
            if is_prime(nums[end]):
                primes.append(nums[end])
            if len(primes) >= 2 and max(primes) - min(primes) <= k:
                total += 1
    return total
`;

export const template = {
  category: 'Array',
  pattern: 'Grow from a fixed start',
  templateName: 'grow-from-start-primes',
  title: 'Count subarrays whose prime pair is close',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap rule', text: 'Change the gap test when the closeness rule differs.' },
    { name: 'Prime count', text: 'Change the required prime count when more or fewer primes are needed.' },
    { name: 'Speed', text: 'Precompute primes with a sieve when values are small enough.' },
  ],
  patterns: [
    { name: 'Grow from start', text: 'Each start extends its subarray one element at a time.' },
    { name: 'Running extremes', text: 'The smallest and largest prime are tracked as the subarray grows.' },
  ],
};
