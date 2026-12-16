// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pairwise scan with gcd: score each pair by the gcd of its values and keep the best.

const SIMILAR = [
  { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'gcd of values in an array' },
  { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'gcd values over subsets' },
];

const CODE = `from math import gcd

def max_pair_strength(nums):
    best = None
    for i in range(len(nums) - 1):
        for j in range(i + 1, len(nums)):
            g = gcd(nums[i], nums[j])
            if best is None or g > best:
                best = g
    return best
`;

export const template = {
  category: 'Number Theory',
  pattern: 'Best pair by gcd',
  templateName: 'pair-gcd-best',
  title: 'Maximize pair strength using gcd',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Strength', text: 'Change the strength to a different function of the pair.' },
    { name: 'Lcm', text: 'Swap gcd for lcm when the task asks for it.' },
    { name: 'Subsets', text: 'Extend the pair scan to larger groups when the task needs them.' },
  ],
  patterns: [
    { name: 'Pair scan', text: 'Check each pair and keep the best value.' },
    { name: 'gcd', text: 'The greatest common divisor measures shared factors.' },
    { name: 'Empty best', text: 'Start with no answer so the first pair sets the best.' },
  ],
};
