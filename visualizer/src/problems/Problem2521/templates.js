// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 204, title: "Count Primes", relation: "similar_to", pattern: "a sieve marks primes up to a limit" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "record each seen value once in a set" },
];

const CODE = "def distinct_primes(nums):\n    seen = set()\n    for x in nums:\n        d = 2\n        while d * d <= x:\n            while x % d == 0:\n                seen.add(d)\n                x //= d\n            d += 1\n        if x > 1:\n            seen.add(x)\n    return len(seen)\n";

export const template = {
  category: "Sieve",
  pattern: "Primes of a product",
  templateName: "sieve-factor-union",
  title: "Distinct Prime Factors of Product of Array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Factor each number", text: "Split every number into prime factors." },
    { name: "Union", text: "The set keeps each prime once." },
    { name: "Result", text: "The answer is the size of the set." },
  ],
  patterns: [
    { name: "Trial division", text: "Divide by candidates up to the square root." },
    { name: "Set union", text: "Repeated primes count once." },
    { name: "Leftover prime", text: "A value left above one is a prime." },
  ],
};
