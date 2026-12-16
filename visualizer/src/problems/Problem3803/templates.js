// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts prefixes by remainder, and a repeated remainder marks a prefix with the same residue.

const SIMILAR = [
  { number: 523, title: 'Continuous Subarray Sum', relation: 'similar_to', pattern: 'prefix remainders with the first index of each remainder' },
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'prefix remainders counted in a hash map' },
];

const CODE = `from collections import Counter

def count_residue_prefixes(nums, m):
    counts = Counter()
    prefix = 0
    result = 0
    for x in nums:
        prefix = (prefix + x) % m
        counts[prefix] += 1
        result += counts[prefix]
    return result
`;

export const template = {
  category: 'Prefix Hashing',
  pattern: 'Residue counts',
  templateName: 'prefix-residue-count',
  title: 'Count residue prefixes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modulus', text: 'Change m to the modulus in the statement.' },
    { name: 'Counted set', text: 'Count only the prefixes that meet the extra rule.' },
  ],
  patterns: [
    { name: 'Remainder buckets', text: 'Prefixes with equal remainders form buckets that can be counted.' },
    { name: 'Running count', text: 'Each new prefix adds the number of earlier prefixes in its bucket.' },
  ],
};
