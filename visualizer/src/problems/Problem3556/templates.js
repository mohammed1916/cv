// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a set of substrings read as numbers, keeping distinct primes, then taking the three largest.

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'a primality check on each candidate' },
  { number: 866, title: 'Prime Palindrome', relation: 'similar_to', pattern: 'test whether a number is prime' },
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

def sum_of_largest_primes(s):
    primes = set()
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            if s[i] != "0":
                v = int(s[i:j])
                if is_prime(v):
                    primes.add(v)
    return sum(sorted(primes, reverse=True)[:3])
`;

export const template = {
  category: 'Math',
  pattern: 'Distinct primes from substrings',
  templateName: 'substring-primes-top',
  title: 'Sum of the largest distinct prime substrings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count', text: 'Change the number of top values when the question asks for a different count.' },
    { name: 'Leading zero', text: 'Keep the leading zero rule when substrings may not start with zero.' },
    { name: 'Speed', text: 'Use a sieve when the numbers are small enough to precompute.' },
  ],
  patterns: [
    { name: 'Distinct set', text: 'A set keeps each prime once even when it appears in several substrings.' },
    { name: 'Top few', text: 'Sorting the set gives the largest values at the front.' },
  ],
};
