// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts subarrays with a given sum using prefix sums and a hash map.

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'variation_of', pattern: 'prefix sums with a count of earlier prefixes' },
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'count earlier prefixes that match the current one' },
];

const CODE = `from collections import Counter

def total_score(values, target):
    seen = Counter({0: 1})            # prefix value -> how many times seen
    prefix = 0
    total = 0
    for v in values:
        prefix += v
        total += seen[prefix - target]
        seen[prefix] += 1
    return total
`;

export const template = {
  category: 'Prefix Hashing',
  pattern: 'Count earlier prefixes',
  templateName: 'prefix-count-map',
  title: 'Total score of dungeon runs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Change how a run adds to the score, and keep the prefix counting step.' },
    { name: 'Target', text: 'Use the target from the statement in place of the fixed value.' },
  ],
  patterns: [
    { name: 'Prefix difference', text: 'A run sums to the target when two prefixes differ by the target.' },
    { name: 'Count map', text: 'A hash map of earlier prefixes gives every match in one pass.' },
  ],
};
