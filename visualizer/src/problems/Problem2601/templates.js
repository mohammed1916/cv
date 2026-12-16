// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: prime gaps from the left. The code is the folder's own Python reference.

const CODE = "def prime_subtraction_possible(nums):\n    def is_prime(x):\n        if x < 2:\n            return False\n        d = 2\n        while d * d <= x:\n            if x % d == 0:\n                return False\n            d += 1\n        return True\n\n    previous = 0\n    for original in nums:\n        limit = original - previous - 1\n        if limit >= 2:\n            p = limit\n            while not is_prime(p):\n                p -= 1\n            value = original - p\n        elif original > previous:\n            value = original\n        else:\n            return False\n        previous = value\n    return True\n";

const SIMILAR = [
  { number: 665, title: 'Non-decreasing Array', relation: 'similar_to', pattern: 'make each value as small as allowed while staying ordered' },
  { number: 204, title: 'Count Primes', relation: 'general_pattern', pattern: 'prime lookup for a bound' },
];

export const template = {
  category: "Math",
  pattern: "Prime gaps from the left",
  templateName: "prime-gaps-left",
  title: "Prime Subtraction Operation",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Strictly increasing", text: "Each value must be less than the next after subtracting one prime." },
    { name: "Smallest prime", text: "Choose the largest prime below the gap." },
    { name: "Already sorted", text: "A list that is already increasing needs no change." },
  ],
  patterns: [
    { name: "Sieve once", text: "Precompute primes up to the largest value." },
    { name: "Left to right", text: "Each choice depends only on the value before it." },
  ],
};
