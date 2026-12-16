// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: prime frequency check. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 204, title: "Count Primes", relation: "similar_to", pattern: "sieve of primes" },
  { number: 1207, title: "Unique Number of Occurrences", relation: "similar_to", pattern: "frequency counts" },
];

const CODE = "def any_element_has_prime_frequency(nums):\n    counts = {}\n    for x in nums:\n        counts[x] = counts.get(x, 0) + 1\n\n    def is_prime(n):\n        if n < 2:\n            return False\n        d = 2\n        while d * d <= n:\n            if n % d == 0:\n                return False\n            d += 1\n        return True\n\n    for c in counts.values():\n        if is_prime(c):\n            return True\n    return False\n";

export const template = {
  category: "Math",
  pattern: "Prime frequency check",
  templateName: "prime-frequency-check",
  title: "Check if Any Element Has Prime Frequency",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Frequency", text: "Count how often each value occurs." },
    { name: "Prime", text: "A frequency is prime when it has no factor other than 1 and itself." },
    { name: "None", text: "If no frequency is prime, the answer is false." },
  ],
  patterns: [
    { name: "Count then test", text: "Count values, then test each count." },
    { name: "Sieve small primes", text: "Small primes are enough for the counts." },
  ],
};
