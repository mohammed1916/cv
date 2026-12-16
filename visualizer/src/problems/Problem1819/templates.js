// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Multiples and running gcd.
const CODE = "def count_different_gcds(nums):\n    from math import gcd\n    present = set(nums)\n    largest = max(nums)\n    count = 0\n    for g in range(1, largest + 1):\n        running = 0\n        for m in range(g, largest + 1, g):\n            if m in present:\n                running = gcd(running, m)\n        if running == g:\n            count += 1\n    return count\n";

export const template = {
  category: 'Math',
  pattern: 'Multiples and running gcd',
  templateName: 'number-of-different-subsequences-gcds',
  title: 'Number of Different Subsequences GCDs',
  similarProblems: [
    { number: 2447, title: 'Number of Subarrays With GCD Equal to K', relation: 'general_pattern', pattern: 'gcd of a selected set equal to a target' },
    { number: 204, title: 'Count Primes', relation: 'general_pattern', pattern: 'walk multiples of each number up to a limit' },
    { number: 1998, title: 'GCD Sort of an Array', relation: 'general_pattern', pattern: 'work with gcd and multiples' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Largest value', text: 'Loop up to the largest value in the array, not a fixed limit.' },
    { name: 'Presence array', text: 'Use a boolean array rather than a set for faster lookups.' },
    { name: 'Subarrays', text: 'If order matters, use a sliding gcd on contiguous parts instead.' },
  ],
  patterns: [
    { name: 'Test each target g', text: 'g is a gcd of some subsequence exactly when the gcd of its multiples in the array equals g.' },
    { name: 'Walk multiples', text: 'Step through g, 2g, 3g and so on, checking presence.' },
    { name: 'Early stop', text: 'Stop when the running gcd equals g.' },
  ],
};
