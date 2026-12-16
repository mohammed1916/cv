// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: split for distinct primes. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 204, title: "Count Primes", relation: "similar_to", pattern: "sieve of primes" },
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of values" },
];

const CODE = "def max_distinct_primes_after_split(nums, queries):\n    def is_prime(x):\n        if x < 2:\n            return False\n        d = 2\n        while d * d <= x:\n            if x % d == 0:\n                return False\n            d += 1\n        return True\n\n    nums = list(nums)\n    n = len(nums)\n    answers = []\n    for idx, val in queries:\n        nums[idx] = val\n        best = 0\n        for k in range(1, n):\n            left = {x for x in nums[:k] if is_prime(x)}\n            right = {x for x in nums[k:] if is_prime(x)}\n            best = max(best, len(left) + len(right))\n        answers.append(best)\n    return answers\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Split for distinct primes",
  templateName: "split-distinct-primes",
  title: "Maximize Count of Distinct Primes After Split",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Split", text: "The array is cut at one point." },
    { name: "Primes", text: "Count distinct prime values on each side." },
    { name: "Maximum", text: "The answer is the largest count." },
  ],
  patterns: [
    { name: "Prefix counts", text: "Track distinct primes from the left." },
    { name: "Suffix counts", text: "Track distinct primes from the right." },
  ],
};
